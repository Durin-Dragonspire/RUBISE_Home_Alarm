"""Security audit batch 1: PIN lockout budget and the sibling PIN gates.

Covers the audit findings C2/C6 (admin PIN guessing during a lockout and
counter resets by other users' PINs), C8 (disarm PIN policy), V11 (role
changes) and V20 (SOS alert rule and turning notifications off).
"""
from __future__ import annotations

import asyncio
import copy
import threading
import time
import unittest
from datetime import timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests.rf_backup_test_support import definitions
from tests.test_setup_wizard_storage import storage_module


class _Hass:
    pass


def _storage():
    storage = storage_module.AlarmStorage(_Hass())
    storage.data = {
        "users": [{"id": "admin", "name": "Admin", "role": "admin", "enabled": True}],
        "security": {
            "failed_attempts": 0,
            "lockout_count": 0,
            "users": {},
            "pin_lockout": {
                "enabled": True,
                "max_failures": 5,
                "initial_lockout_seconds": 30,
                "multiplier": 2.0,
            },
        },
    }
    storage.save = AsyncMock()
    storage.schedule_save = lambda **_kwargs: None
    storage.count_recent_failures = lambda **_kwargs: 0
    return storage


def _run(coro):
    return asyncio.run(coro)


class AdminOverrideBudgetTests(unittest.TestCase):
    def test_wrong_pins_during_a_lockout_spend_the_override_budget(self):
        storage = _storage()
        for _ in range(5):
            _run(storage.record_failed_attempt())
        self.assertTrue(storage.get_lockout_state()["locked"])
        lock_until = storage.data["security"]["lock_until"]

        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES - 1):
            self.assertTrue(storage.admin_pin_override_available())
            self.assertEqual(_run(storage.record_failed_attempt()), (False, 0))
        self.assertTrue(storage.admin_pin_override_available())
        _run(storage.record_failed_attempt())

        # The budget is spent: no PIN is checked until the lockout ends, and
        # the guesses neither extended nor reset the current lock.
        self.assertFalse(storage.admin_pin_override_available())
        self.assertEqual(storage.data["security"]["lock_until"], lock_until)

    def test_override_budget_returns_with_a_new_lockout_episode(self):
        storage = _storage()
        for _ in range(5):
            _run(storage.record_failed_attempt())
        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            _run(storage.record_failed_attempt())
        self.assertFalse(storage.admin_pin_override_available())

        # The lock expires; a fresh episode starts with a fresh budget.
        storage.data["security"]["lock_until"] = (
            storage_module.utcnow() - timedelta(seconds=1)
        ).isoformat(timespec="seconds")
        self.assertTrue(storage.admin_pin_override_available())
        self.assertFalse(storage.get_lockout_state()["locked"])

    def test_admin_success_during_a_lockout_clears_it(self):
        storage = _storage()
        for _ in range(5):
            _run(storage.record_failed_attempt())
        _run(storage.record_successful_auth(storage.data["users"][0]))
        self.assertFalse(storage.get_lockout_state()["locked"])
        self.assertTrue(storage.admin_pin_override_available())

    def test_valid_pins_between_guesses_do_not_reset_the_rolling_window(self):
        storage = _storage()
        user = {"id": "member", "role": "user"}
        locked = False
        attempts = 0
        # Four wrong guesses, then the guesser's own valid PIN, repeated. The
        # per-episode counter never reaches five, but the rolling window does.
        while not locked and attempts < 40:
            for _ in range(4):
                attempts += 1
                triggered, _duration = _run(storage.record_failed_attempt())
                locked = locked or triggered
                if locked:
                    break
            if not locked:
                _run(storage.record_successful_auth(user))
        self.assertTrue(locked)
        self.assertEqual(attempts, storage_module.PIN_ROLLING_MAX_FAILURES)

    def test_old_failures_leave_the_rolling_window(self):
        storage = _storage()
        old = storage_module.utcnow() - timedelta(
            seconds=storage_module.PIN_ROLLING_WINDOW_SECONDS + 5
        )
        storage._recent_pin_failure_times = [old] * 40
        triggered, _duration = _run(storage.record_failed_attempt())
        self.assertFalse(triggered)


class EmergencyPinBudgetTests(unittest.IsolatedAsyncioTestCase):
    """A locked keypad must not be an unlimited oracle for the duress PIN."""

    async def asyncSetUp(self):
        self.storage = _storage()
        hash_pin = storage_module.hash_pin
        self.storage.data["users"][0]["pin_hash"] = hash_pin("7890")
        self.storage.data["security"]["sos"] = {
            "enabled": True, "duress_pin_enabled": True, "duress_pin_hash": hash_pin("4444"),
            "sos_pin_enabled": False, "allow_lockout_bypass": True,
        }

    async def lock(self):
        for _ in range(5):
            await self.storage.record_failed_attempt()
        self.assertTrue(self.storage.get_lockout_state()["locked"])

    async def spend_budget(self):
        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            await self.storage.record_failed_attempt()

    async def test_duress_pin_works_in_a_lockout_until_the_budget_is_spent(self):
        await self.lock()
        self.assertEqual(self.storage.match_emergency_pin("4444")["profile"], "duress")
        await self.spend_budget()
        self.assertIsNone(self.storage.match_emergency_pin("4444"))

    async def test_a_primed_match_does_not_outlive_the_budget(self):
        await self.lock()
        await self.storage.async_prime_pin("4444", "emergency")
        await self.spend_budget()
        self.assertIsNone(self.storage.match_emergency_pin("4444"))

    async def test_setting_off_refuses_the_duress_pin_in_a_lockout(self):
        self.storage.data["security"]["sos"]["allow_lockout_bypass"] = False
        self.assertIsNotNone(self.storage.match_emergency_pin("4444"))
        await self.lock()
        self.assertIsNone(self.storage.match_emergency_pin("4444"))

    async def test_unknown_pin_on_a_refused_request_is_counted_but_a_household_pin_is_not(self):
        await self.storage.async_count_unknown_pin("7890")
        self.assertEqual(self.storage.get_lockout_state()["failed_attempts"], 0)
        await self.storage.async_count_unknown_pin("1234")
        self.assertEqual(self.storage.get_lockout_state()["failed_attempts"], 1)


class PinHashingOffLoopTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = _storage()
        self.storage.data["users"] = [
            {"id": name, "name": name, "role": role, "enabled": True, "pin_hash": stored}
            for name, role, stored in (
                ("ann", "user", "hash-1111"), ("bob", "user", "hash-2222"),
                ("cat", "user", "hash-3333"), ("admin", "admin", "hash-9999"),
            )
        ]
        self.storage.get_sos_config()  # its default-PIN check is hashed once, then cached
        self.loop_thread = threading.get_ident()
        self.calls = []
        self.active = self.peak = 0

        def verify(pin, stored):
            self.calls.append((stored, threading.get_ident()))
            self.active += 1
            self.peak = max(self.peak, self.active)
            time.sleep(0.01)
            self.active -= 1
            return stored == f"hash-{pin}"

        for name, value in (("verify_pin", verify), ("pin_hash_needs_upgrade", lambda _stored: False)):
            patcher = patch.object(storage_module, name, value)
            patcher.start()
            self.addCleanup(patcher.stop)

    def on_loop(self):
        return [stored for stored, thread in self.calls if thread == self.loop_thread]

    async def test_wrong_and_right_pins_are_hashed_only_in_a_worker(self):
        for pin, expected in (("0000", None), ("2222", "bob"), ("9999", "admin")):
            await self.storage.async_prime_pin(pin, "users")
            found = self.storage.find_user_by_pin(pin, include_disabled=True)
            admin = self.storage.find_admin_by_pin(pin, include_disabled=True)
            self.assertEqual(found and found["id"], expected)
            self.assertEqual(admin and admin["id"], "admin" if expected == "admin" else None)
        self.assertEqual(self.on_loop(), [])

    async def test_saving_a_new_pin_hashes_only_in_a_worker(self):
        threads = []

        def hashed(pin):
            threads.append(threading.get_ident())
            return f"hash-{pin}"

        with patch.object(storage_module, "hash_pin", hashed):
            for pin, unique in (("5555", True), ("2222", False)):
                await self.storage.async_prime_new_pin(pin)
                self.assertEqual(self.storage.is_pin_unique(pin), unique)
                self.assertFalse(self.storage.is_emergency_pin(pin))
            await self.storage.async_prime_new_pin("5555")
            self.storage.set_user_pin(self.storage.data["users"][0], "5555")
            await self.storage.async_prime_new_pin("666666")
            self.storage.set_sos_pin("666666", pin_type="duress")
            self.assertFalse(self.storage.is_sos_pin_default("duress"))
            await self.storage.async_prime_new_pin("a password", compare=False)
            self.storage.set_config_lock_password("a password")
        self.assertEqual(self.on_loop(), [])
        self.assertNotIn(self.loop_thread, threads)
        self.assertEqual(self.storage.data["users"][0]["pin_hash"], "hash-5555")

    async def test_a_primed_hash_is_used_once_and_only_for_its_own_pin(self):
        with patch.object(storage_module, "hash_pin", side_effect=["first", "second", "third"]):
            await self.storage.async_prime_new_pin("5555", compare=False)
            self.assertEqual(self.storage.hash_new_pin("7777"), "second")
            self.assertEqual(self.storage.hash_new_pin("5555"), "third")

    async def test_reading_sos_settings_again_hashes_nothing(self):
        for _ in range(3):
            self.storage.get_sos_config()
            self.storage.get_sos_runtime()
        self.assertEqual(self.calls, [])

    async def test_an_admin_check_does_not_touch_the_sos_settings(self):
        self.storage.data["security"].pop("sos")
        before = copy.deepcopy(self.storage.data)
        await self.storage.async_prime_pin("9999", "admins", "config_lock", ignore_lockout=True)
        before.setdefault("config_lock", self.storage.data.get("config_lock"))
        self.assertEqual(before, self.storage.data)

    async def test_a_changed_pin_is_never_answered_from_an_earlier_check(self):
        await self.storage.async_prime_pin("1111", "users")
        self.storage.data["users"][0]["pin_hash"] = "hash-5555"
        self.assertIsNone(self.storage.find_user_by_pin("1111"))

    async def test_only_one_attempt_is_hashed_at_a_time(self):
        await asyncio.gather(*(self.storage.async_prime_pin(pin, "users") for pin in ("0001", "0002", "0003")))
        self.assertEqual(self.peak, 1)

    async def test_nothing_is_hashed_once_the_budget_is_spent(self):
        for _ in range(5 + storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            await self.storage.record_failed_attempt()
        await self.storage.async_prime_pin("2222", "users")
        self.assertEqual(self.calls, [])

    async def test_results_expire_and_no_raw_pin_is_kept(self):
        await self.storage.async_prime_pin("2222", "users")
        _key, results = self.storage._pin_check_memo()
        self.assertNotIn(b"2222", b"".join(results))
        with patch.object(storage_module, "PIN_CHECK_MEMO_SECONDS", -1.0):
            await self.storage.async_prime_pin("0000", "users")
        self.storage.find_user_by_pin("0000")
        self.assertTrue(self.on_loop())


def _gate_namespace():
    def normalize_policy(value):
        policy = str(value or "arm_without_pin").strip()
        return policy if policy in {"arm_without_pin", "always_require_pin", "no_pin_required"} else "arm_without_pin"

    def deep_update(dst, src):
        for key, value in src.items():
            if isinstance(value, dict) and isinstance(dst.get(key), dict):
                deep_update(dst[key], value)
            else:
                dst[key] = value

    namespace = {
        "copy": copy,
        "normalize_external_platform_pin_policy": normalize_policy,
        "_deep_update": deep_update,
    }
    return definitions("api.py", {"_lowers_alarm_authorization"}, namespace)["_lowers_alarm_authorization"]


class _GateStorage:
    def __init__(self):
        self.data = {
            "users": [
                {"id": "u1", "role": "user", "enabled": True},
                {"id": "a2", "role": "admin", "enabled": False},
            ],
            "notifications": {
                "enabled": True,
                "rules": {"sos_triggered": {"enabled": True, "target": {"groups": ["all"], "devices": []}}},
            },
        }
        self.compatibility = {"external_platforms": {"pin_policy": "arm_without_pin"}}

    def get_compatibility(self):
        return self.compatibility


class SiblingPinGateTests(unittest.TestCase):
    def setUp(self):
        self.gate = _gate_namespace()
        self.storage = _GateStorage()

    def test_disarm_pin_policy_change_needs_the_pin(self):
        change = {"external_platforms": {"pin_policy": "no_pin_required"}}
        self.assertTrue(self.gate(self.storage, "compatibility", change))
        same = {"external_platforms": {"pin_policy": "arm_without_pin"}}
        self.assertFalse(self.gate(self.storage, "compatibility", same))
        self.assertFalse(self.gate(self.storage, "compatibility", {}))

    def test_role_change_and_reenabling_an_admin_need_the_pin(self):
        self.assertTrue(self.gate(self.storage, "users_edit", {"id": "u1", "role": "admin"}))
        self.assertTrue(self.gate(self.storage, "users_edit", {"id": "a2", "enabled": True}))
        self.assertFalse(self.gate(self.storage, "users_edit", {"id": "u1", "name": "New name"}))
        self.assertFalse(self.gate(self.storage, "users_edit", {"id": "u1", "role": "user"}))

    def test_sos_rule_and_global_off_need_the_pin(self):
        off = {"rules": {"sos_triggered": {"enabled": False}}}
        self.assertTrue(self.gate(self.storage, "notifications", off))
        retarget = {"rules": {"sos_triggered": {"target": {"groups": [], "devices": ["phone"]}}}}
        self.assertTrue(self.gate(self.storage, "notifications", retarget))
        unchanged = {"rules": {"sos_triggered": {"enabled": True}}}
        self.assertFalse(self.gate(self.storage, "notifications", unchanged))
        self.assertTrue(self.gate(self.storage, "notifications", {"enabled": False}))
        other_rule = {"rules": {"alarm_armed": {"enabled": True}}}
        self.assertFalse(self.gate(self.storage, "notifications", other_rule))


if __name__ == "__main__":
    unittest.main()


class DefaultEmergencyPinTests(unittest.TestCase):
    def test_a_default_pin_can_never_be_switched_into_a_disarming_role(self):
        from const import default_emergency_pin_would_disarm as blocked

        base = dict(enabled=True, was_enabled=False, behavior="silent_disarm",
                    previous_behavior="silent_disarm", is_default=True)
        self.assertTrue(blocked(**base))
        self.assertTrue(blocked(**{**base, "behavior": "silent_duress"}))
        # Switching an enabled default PIN from panic to a disarming role.
        self.assertTrue(blocked(**{**base, "was_enabled": True, "previous_behavior": "loud_panic"}))
        # Changed PIN, non-disarming role, or PIN off: allowed.
        self.assertFalse(blocked(**{**base, "is_default": False}))
        self.assertFalse(blocked(**{**base, "behavior": "loud_panic"}))
        self.assertFalse(blocked(**{**base, "enabled": False}))
        # An existing saved setup is not locked out of unrelated edits.
        self.assertFalse(blocked(**{**base, "was_enabled": True}))

    def test_both_settings_paths_use_the_shared_rule(self):
        from pathlib import Path

        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
        for name in ("api.py", "options_flow.py"):
            source = (root / name).read_text(encoding="utf-8")
            self.assertIn("default_emergency_pin_would_disarm(", source)
            self.assertIn("default_pin_disarms", source)


class WeakPinHashNoticeTests(unittest.TestCase):
    def test_old_format_pins_are_named_until_upgraded(self):
        import hashlib

        from const import hash_pin

        storage = _storage()
        storage.data["users"] = [
            {"id": "a", "name": "Alice", "pin_hash": hashlib.sha256(b"1234").hexdigest()},
            {"id": "b", "name": "Bob", "pin_hash": "00" * 16 + ":" + "11" * 32},
            {"id": "c", "name": "Carol", "pin_hash": hash_pin("5678")},
            {"id": "d", "name": "Dan"},
        ]
        storage.data["security"]["sos"] = {
            "duress_pin_hash": hashlib.sha256(b"000000").hexdigest(),
            "sos_pin_hash": hash_pin("111111"),
            "incident_control_pin": {"pin_hash": hash_pin("222222")},
        }
        self.assertEqual(["Alice", "Bob", "Duress PIN"], storage.weak_pin_hash_holders())

        # Using a PIN upgrades its hash, and the notice no longer names it.
        self.assertEqual("a", storage.find_user_by_pin("1234")["id"])
        self.assertEqual(["Bob", "Duress PIN"], storage.weak_pin_hash_holders())
        # Refreshing without Home Assistant's registry never raises.
        storage.refresh_weak_pin_hash_issue()
