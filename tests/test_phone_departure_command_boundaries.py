"""Phone Departure evidence through real notification and alarm boundaries."""
from __future__ import annotations

import asyncio
import importlib.util
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_companion_action_authorization as companion

_SPEC = importlib.util.spec_from_file_location(
    "_departure_command_fixtures", Path(__file__).with_name("test_phone_departure_household_guard.py")
)
_FIXTURE = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_FIXTURE)
smart_arm = _FIXTURE.smart_arm


class DepartureCommandBoundaryTests(_FIXTURE._DepartureHarness, unittest.IsolatedAsyncioTestCase):
    async def fixture(self, *, policy="secure_device", quick=False, mode="wifi_only", native=False):
        real = companion.CompanionActionAuthorizationTests().fixture(policy=policy, native=native)
        real.alarm._state = real.storage.data["state"] = "disarmed"
        real.storage.data["modes"] = {"armed_away": {"enabled": True, "exit_delay": 0}}
        real.alarm.async_write_ha_state = lambda: None
        extra = {"notification_target": {"devices": [real.target_id]}}
        if quick:
            extra = {
                "behavior": "quick_arm_prompt", "quick_arm_device_id": real.target_id,
                "quick_arm_authentication": "no_pin" if policy == "trusted" else "pin_required",
                "assigned_user_id": "resident", "no_pin_acknowledged": True,
                "notification_target": {"devices": [real.target_id]},
            }
        profile = _FIXTURE._owned("p", "device_tracker.phone", mode, **extra)
        manager, _ = self._manager(
            {"device_tracker.phone": ("not_home" if mode == "wifi_and_location" else "home",)}, [profile]
        )
        manager._storage.data["notifications"] = real.storage.data["notifications"]
        manager._alarm_entity = real.alarm
        manager._hass.data = {"home_alarm": {"smart_arm_triggers": manager, "alarm_entity": real.alarm}}
        manager._send_location_notification = AsyncMock(return_value={real.target_id})
        manager._send_location_confirmation = AsyncMock(return_value=set())
        real.hass.data["home_alarm"]["smart_arm_triggers"] = manager
        self.addAsyncCleanup(real.alarm.async_will_remove_from_hass)
        self.addAsyncCleanup(manager.async_teardown)
        await manager.async_setup()
        return manager, real

    async def invalidate(self, manager, authority, change):
        if change in {"returned", "newer_left"}:
            await manager.async_handle_wifi_evidence("p", _FIXTURE._evidence(
                kind="returned" if change == "returned" else "left", minutes_ago=0, request_id="change",
            ))
        elif change == "revoked":
            authority["allowed"] = False
        elif change == "disabled":
            manager._location_config()["profiles"][0]["enabled"] = False
        elif change == "target_changed":
            manager._location_config()["profiles"][0]["target_action"] = "arm_home"
        elif change == "conditions_changed":
            manager._location_conditions_allow = lambda _: {"ok": False, "reason": "condition_failed"}
        elif change == "household_returned":
            manager._household_guard_check = lambda *_: {"ok": False, "reason": "location_household_home"}
        elif change == "teardown":
            await manager.async_teardown()
        elif change == "replacement":
            manager._hass.data.setdefault("home_alarm", {})["smart_arm_triggers"] = object()

    async def test_auto_arm_rechecks_at_reconciliation_and_real_transition_lock(self):
        changes = ("returned", "revoked", "newer_left", "disabled", "target_changed",
                   "conditions_changed", "household_returned", "teardown", "replacement")
        for stage in ("reconciliation", "transition_lock"):
            for change in changes:
                with self.subTest(stage=stage, change=change):
                    manager, real = await self.fixture()
                    entered, release = asyncio.Event(), asyncio.Event()
                    authority = {"allowed": True}
                    if stage == "reconciliation":
                        original = real.alarm.async_reconcile_alarm_transition

                        async def blocked(*args, **kwargs):
                            if kwargs.get("reason") == "before_card_command":
                                entered.set()
                                await release.wait()
                            return await original(*args, **kwargs)

                        real.alarm.async_reconcile_alarm_transition = blocked
                    else:
                        real.alarm.async_reconcile_alarm_transition = AsyncMock()
                        original = real.alarm._execute_action_with_context

                        async def signalled(*args, **kwargs):
                            entered.set()
                            return await original(*args, **kwargs)

                        real.alarm._execute_action_with_context = signalled
                        await real.alarm._transition_lock.acquire()
                    task = asyncio.create_task(manager.async_handle_wifi_evidence(
                        "p", _FIXTURE._evidence(), authorization_check=lambda: authority["allowed"],
                    ))
                    try:
                        await asyncio.wait_for(entered.wait(), 2)
                        await self.invalidate(manager, authority, change)
                    finally:
                        release.set()
                        if stage == "transition_lock":
                            real.alarm._transition_lock.release()
                    result = await asyncio.wait_for(task, 2)
                    self.assertFalse(result["ok"])
                    self.assertEqual(real.alarm._state, "disarmed")
                    self.assertFalse(any(call.kwargs.get("event_type") == "phone_departure_arm_success"
                                         for call in manager._send_location_confirmation.await_args_list))
                    self.assertIsNone(manager._household_claim)

    async def test_valid_auto_arm_still_commits_and_confirms_once(self):
        for mode in ("wifi_only", "wifi_and_location", "wifi_or_location"):
            with self.subTest(mode=mode):
                manager, real = await self.fixture(mode=mode)
                evidence = _FIXTURE._evidence()
                result = await manager.async_handle_wifi_evidence("p", evidence)
                self.assertTrue(result["ok"])
                self.assertEqual(real.alarm._state, "armed_away")
                self.assertEqual((await manager.async_handle_wifi_evidence("p", evidence)), result)
                successes = [call for call in manager._send_location_confirmation.await_args_list
                             if call.kwargs.get("event_type") == "phone_departure_arm_success"]
                self.assertEqual(len(successes), 1)

    async def test_valid_auto_arm_keeps_exit_delay_behavior(self):
        manager, real = await self.fixture()
        real.storage.data["modes"]["armed_away"]["exit_delay"] = 30
        result = await manager.async_handle_wifi_evidence("p", _FIXTURE._evidence())
        self.assertTrue(result["ok"])
        self.assertEqual(real.alarm._state, "arming_away")
        self.assertIsNotNone(real.alarm._transition)

    async def issue_quick_arm(self, manager, real, *, policy="secure_device"):
        authority = {"allowed": True}
        result = await manager.async_handle_wifi_evidence(
            "p", _FIXTURE._evidence(), authorization_check=lambda: authority["allowed"],
        )
        self.assertTrue(result["prompt_sent"])
        episode = manager._location_runtime_for("p")["episode"]
        action = companion.CompanionActionAuthorizationTests().issue(
            real, event_type="phone_departure_quick_arm_prompt", extra_context={
                "profile_id": "p", "episode_id": episode["id"], "target_action": "arm_away",
                "quick_arm_authentication": "no_pin" if policy == "trusted" else "pin_required",
                "assigned_user_id": "resident",
            },
        )
        return action, authority

    async def tap(self, real, action, *, policy):
        data = {"device_id": real.target_id}
        if policy == "rubise_pin":
            data["reply_text"] = "0012"
        await companion.CompanionActionAuthorizationTests().tap(real, action, **data)

    async def test_wifi_only_quick_arm_all_notification_paths_accept_lagging_tracker(self):
        for policy in ("secure_device", "rubise_pin", "trusted"):
            with self.subTest(policy=policy):
                manager, real = await self.fixture(quick=True, policy=policy)
                if policy == "rubise_pin":
                    real.user["pin_hash"] = companion.storage_module.hash_pin("0012")
                action, _ = await self.issue_quick_arm(manager, real, policy=policy)
                self.assertEqual(manager._presence_state_value("device_tracker.phone"), "home")
                await self.tap(real, action, policy=policy)
                self.assertEqual(real.alarm._state, "armed_away")

    async def test_native_quick_arm_keeps_profile_authority_requirement(self):
        manager, real = await self.fixture(quick=True, native=True)
        real.device["rubise_device_secure"] = True
        authority = SimpleNamespace(has_device_authority=lambda _: True)
        real.hass.data["home_alarm"]["profile_auth"] = authority
        action, _ = await self.issue_quick_arm(manager, real)
        grant = real.registry.inspect(action["action"])
        self.assertIsNotNone(grant)
        validator = real.manager.secure_notification_action_validator({})
        self.assertIsNone(validator(grant))
        authority.has_device_authority = lambda _: False
        self.assertEqual(validator(grant), "profile_login_required")

    async def test_quick_arm_paths_recheck_departure_after_tap_while_queued(self):
        for policy in ("secure_device", "rubise_pin", "trusted"):
            for change in ("returned", "revoked", "newer_left", "disabled"):
                with self.subTest(policy=policy, change=change):
                    manager, real = await self.fixture(quick=True, policy=policy)
                    if policy == "rubise_pin":
                        real.user["pin_hash"] = companion.storage_module.hash_pin("0012")
                    action, authority = await self.issue_quick_arm(manager, real, policy=policy)
                    entered = asyncio.Event()
                    if policy == "rubise_pin":
                        real.alarm.async_reconcile_alarm_transition = AsyncMock()
                    original = real.alarm._execute_action_with_context

                    async def signalled(*args, **kwargs):
                        entered.set()
                        return await original(*args, **kwargs)

                    real.alarm._execute_action_with_context = signalled
                    async with real.alarm._transition_lock:
                        task = asyncio.create_task(self.tap(real, action, policy=policy))
                        await asyncio.wait_for(entered.wait(), 3)
                        await self.invalidate(manager, authority, change)
                    await asyncio.wait_for(task, 3)
                    self.assertEqual(real.alarm._state, "disarmed")

    async def test_wifi_only_quick_arm_rejects_stale_evidence_and_wrong_action(self):
        manager, real = await self.fixture(quick=True)
        action, _ = await self.issue_quick_arm(manager, real)
        episode = manager._location_runtime_for("p")["episode"]
        status = lambda target="arm_away": manager.location_quick_arm_status("p", episode["id"], target_action=target)
        self.assertTrue(status()["ok"])
        self.assertFalse(status("arm_home")["ok"])
        now = smart_arm.dt_util.utcnow()
        with patch.object(smart_arm.dt_util, "utcnow", return_value=now + smart_arm.timedelta(hours=2)):
            self.assertFalse(status()["ok"])
            await self.tap(real, action, policy="secure_device")
        self.assertEqual(real.alarm._state, "disarmed")

    async def test_quick_arm_cannot_reuse_another_target_or_weaker_authorization_policy(self):
        manager, real = await self.fixture(quick=True)
        await self.issue_quick_arm(manager, real)
        episode = manager._location_runtime_for("p")["episode"]
        check = lambda **kwargs: manager.location_quick_arm_status(
            "p", episode["id"], target_action="arm_away", **kwargs,
        )
        self.assertTrue(check(target_device_id=real.target_id, authentication="pin_required")["ok"])
        self.assertFalse(check(target_device_id="another-phone", authentication="pin_required")["ok"])
        self.assertFalse(check(target_device_id=real.target_id, authentication="no_pin")["ok"])

    async def test_unbound_legacy_quick_arm_action_is_rejected(self):
        manager, real = await self.fixture(quick=True, policy="trusted")
        action, _ = await self.issue_quick_arm(manager, real, policy="trusted")
        record = real.storage.data["notifications"]["actionable"]["runtime"]["actions"][action["action"]]
        record["metadata"].pop("episode_id")
        await self.tap(real, action, policy="trusted")
        self.assertEqual(real.alarm._state, "disarmed")
        self.assertEqual(record["result_reason"], "stale_departure_episode")

    async def test_location_only_departure_still_arms_and_rechecks_return_at_commit(self):
        for returned in (False, True):
            with self.subTest(returned=returned):
                manager, real = await self.fixture()
                profile = manager._location_config()["profiles"][0]
                profile["wifi_arming"]["enabled"] = False
                manager._hass.states["device_tracker.phone"] = _FIXTURE.FakeState("device_tracker.phone", "not_home")
                entered = asyncio.Event()
                real.alarm.async_reconcile_alarm_transition = AsyncMock()
                original = real.alarm._execute_action_with_context

                async def signalled(*args, **kwargs):
                    entered.set()
                    return await original(*args, **kwargs)

                real.alarm._execute_action_with_context = signalled
                async with real.alarm._transition_lock:
                    task = asyncio.create_task(manager._start_location_episode(
                        manager._get_location_profile("p"), "device_tracker.phone", grace_seconds_override=0,
                    ))
                    await asyncio.wait_for(entered.wait(), 2)
                    if returned:
                        manager._hass.states["device_tracker.phone"] = _FIXTURE.FakeState("device_tracker.phone", "home")
                result = await asyncio.wait_for(task, 2)
                self.assertEqual(result["ok"], not returned)
                self.assertEqual(real.alarm._state, "disarmed" if returned else "armed_away")

    async def test_sixty_minute_wifi_only_grace_is_not_rejected_by_combined_pairing_window(self):
        manager, real = await self.fixture(quick=True)
        manager._location_config()["profiles"][0]["wifi_arming"]["grace_minutes"] = 60
        result = await manager.async_handle_wifi_evidence("p", _FIXTURE._evidence(minutes_ago=61, grace_seconds=3600))
        self.assertTrue(result["prompt_sent"])
        episode = manager._location_runtime_for("p")["episode"]
        self.assertTrue(manager.location_quick_arm_status("p", episode["id"], target_action="arm_away")["ok"])

    async def test_combined_quick_arm_still_requires_location_and_both_evidence_halves(self):
        manager, real = await self.fixture(quick=True, mode="wifi_and_location")
        action, _ = await self.issue_quick_arm(manager, real)
        episode = manager._location_runtime_for("p")["episode"]
        status = lambda: manager.location_quick_arm_status("p", episode["id"], target_action="arm_away")
        self.assertTrue(status()["ok"])
        manager._hass.states["device_tracker.phone"] = _FIXTURE.FakeState("device_tracker.phone", "home")
        self.assertFalse(status()["ok"])
        await self.tap(real, action, policy="secure_device")
        self.assertEqual(real.alarm._state, "disarmed")


if __name__ == "__main__":
    unittest.main()
