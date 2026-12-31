"""Regression coverage for the ESPHome Manager reliability audit."""

from __future__ import annotations

import ast
import asyncio
import copy
import hashlib
import hmac
import logging
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MANAGER_PATH = ROOT / "esphome_manager.py"
MANAGER_SOURCE = MANAGER_PATH.read_text(encoding="utf-8")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
STORAGE_SOURCE = (ROOT / "storage.py").read_text(encoding="utf-8")
ALARM_SOURCE = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
UI_SOURCE = (
    ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"
).read_text(encoding="utf-8")


def _manager_methods(*names: str) -> dict[str, Any]:
    tree = ast.parse(MANAGER_SOURCE, filename=str(MANAGER_PATH))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    selected = [
        copy.deepcopy(node) for node in manager.body
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
        and node.name in names
    ]
    namespace = {
        "Any": Any,
        "asyncio": asyncio,
        "copy": copy,
        "datetime": datetime,
        "hashlib": hashlib,
        "hmac": hmac,
        "timezone": timezone,
        "timedelta": timedelta,
        "ESPHOME_COMMAND_LEDGER_LIMIT": 2,
        "ESPHOME_COMMAND_MAX_FUTURE_SECONDS": 60,
        "ESPHOME_COMMAND_RETENTION_SECONDS": 300,
        "_RETRYABLE_CODE_REASONS": frozenset({"invalid_code", "missing_code"}),
        "_LOGGER": logging.getLogger(__name__),
    }
    module = ast.Module(body=selected, type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(MANAGER_PATH), "exec"), namespace)
    return namespace


class _Storage:
    def __init__(self) -> None:
        self.manager = {"command_ledger": {}}
        self.fail_save = False
        self.save_count = 0

    def get_esphome_manager(self):
        return self.manager

    async def save(self, **_kwargs):
        self.save_count += 1
        if self.fail_save:
            raise RuntimeError("disk unavailable")


class ESPHomeProtectedCommandTests(unittest.IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.methods = _manager_methods(
            "_parse_command_expiry",
            "_claim_control_command",
            "_control_command_code",
            "_complete_control_command",
            "_current_device_for_snapshot",
        )

    def setUp(self) -> None:
        self.storage = _Storage()
        self.device = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "enabled": True,
            "esphome_node_name": "panel",
            "ha_device_id": "ha-panel",
            "owner_incarnation_id": "owner-1",
        }
        self.fake = types.SimpleNamespace(
            storage=self.storage,
            _command_lock=asyncio.Lock(),
            _generation=7,
            _command_code_key=b"k" * 32,
            _command_code_digests={},
            _control_command_code=self.methods["_control_command_code"],
        )
        self.fake._parse_command_expiry = self.methods["_parse_command_expiry"]

    def _payload(self, request_id="request-1", seconds=30):
        return {
            "pending_action_id": request_id,
            "source": "panel-keypad",
            "expires_at": (
                datetime.now(timezone.utc) + timedelta(seconds=seconds)
            ).isoformat(),
            "code": "0012",
        }

    async def test_claim_requires_bounded_id_and_aware_short_deadline(self):
        claim = self.methods["_claim_control_command"]
        for payload, reason in (
            ({"expires_at": self._payload()["expires_at"]}, "command_id_required"),
            ({**self._payload(), "expires_at": "2026-09-08T12:00:00"}, "expires_at_invalid"),
            (self._payload(seconds=-1), "command_expired"),
            (self._payload(seconds=61), "expires_at_invalid"),
            (self._payload(request_id="x" * 129), "command_id_required"),
        ):
            with self.subTest(reason=reason), self.assertRaisesRegex(ValueError, reason):
                await claim(self.fake, self.device, "disarm", payload)

    async def test_claim_is_durable_deduplicated_and_contains_no_pin(self):
        claim = self.methods["_claim_control_command"]
        complete = self.methods["_complete_control_command"]
        payload = self._payload()
        request_id, source, _expiry, previous = await claim(
            self.fake, self.device, "disarm", payload
        )
        self.assertIsNone(previous)
        self.assertEqual(1, self.storage.save_count)
        self.assertNotIn("0012", repr(self.storage.manager))
        self.assertNotIn("request-1", repr(self.storage.manager))
        self.assertNotIn("panel-keypad", repr(self.storage.manager))

        outcome = {"accepted": True, "message": "Disarmed"}
        await complete(self.fake, source, request_id, outcome)
        _request_id, _source, _expiry, previous = await claim(
            self.fake, self.device, "disarm", payload
        )
        self.assertTrue(previous["accepted"])

        with self.assertRaisesRegex(ValueError, "command_id_conflict"):
            await claim(self.fake, self.device, "arm_home", payload)
        replacement = {**self.device, "managed_id": "panel-2"}
        with self.assertRaisesRegex(ValueError, "command_id_conflict"):
            await claim(self.fake, replacement, "disarm", payload)

    async def test_failed_claim_and_completion_writes_remain_unresolved(self):
        claim = self.methods["_claim_control_command"]
        complete = self.methods["_complete_control_command"]
        self.storage.fail_save = True
        with self.assertRaisesRegex(ValueError, "command_persistence_unavailable"):
            await claim(self.fake, self.device, "disarm", self._payload())
        self.assertEqual({}, self.storage.manager["command_ledger"])

        self.storage.fail_save = False
        payload = self._payload()
        request_id, source, _expiry, _previous = await claim(
            self.fake, self.device, "disarm", payload
        )
        self.storage.fail_save = True
        await complete(self.fake, source, request_id, {"accepted": True})
        record = next(iter(self.storage.manager["command_ledger"].values()))
        self.assertEqual("claimed", record["status"])
        self.storage.fail_save = False
        with self.assertRaisesRegex(ValueError, "outcome_unknown"):
            await claim(self.fake, self.device, "disarm", payload)

    async def test_ledger_capacity_rejects_new_execution_claims(self):
        claim = self.methods["_claim_control_command"]
        await claim(self.fake, self.device, "disarm", self._payload("one"))
        await claim(self.fake, self.device, "disarm", self._payload("two"))
        with self.assertRaisesRegex(ValueError, "command_ledger_full"):
            await claim(self.fake, self.device, "disarm", self._payload("three"))

    async def test_completed_retry_replays_during_retention_after_deadline(self):
        claim = self.methods["_claim_control_command"]
        complete = self.methods["_complete_control_command"]
        payload = self._payload("replay-after-expiry")
        request_id, source, _expiry, _previous = await claim(
            self.fake, self.device, "disarm", payload
        )
        await complete(self.fake, source, request_id, {"accepted": True})
        expired = (datetime.now(timezone.utc) - timedelta(seconds=1)).isoformat()
        record = next(iter(self.storage.manager["command_ledger"].values()))
        record["expires_at"] = expired
        record["retain_until"] = (
            datetime.now(timezone.utc) + timedelta(seconds=60)
        ).isoformat()
        payload["expires_at"] = expired

        _request_id, _source, _expiry, previous = await claim(
            self.fake, self.device, "disarm", payload
        )
        self.assertTrue(previous["accepted"])

    def test_lifecycle_snapshot_requires_every_identity_dimension(self):
        current = copy.deepcopy(self.device)
        self.storage.find_managed_esphome_device = lambda _managed_id: current
        resolve = self.methods["_current_device_for_snapshot"]
        self.assertIs(current, resolve(self.fake, self.device, generation=7))
        for field, value in (
            ("role", "relay"),
            ("owner_incarnation_id", "owner-2"),
            ("esphome_node_name", "replacement"),
            ("ha_device_id", "ha-replacement"),
            ("enabled", False),
        ):
            with self.subTest(field=field):
                current[field] = value
                self.assertIsNone(resolve(self.fake, self.device, generation=7))
                current[field] = self.device[field]
        self.assertIsNone(resolve(self.fake, self.device, generation=6))


class ESPHomeAuditContractTests(unittest.TestCase):
    def test_runtime_and_cleanup_paths_are_lifecycle_guarded(self):
        self.assertIn("self._generation += 1", MANAGER_SOURCE)
        self.assertIn("_current_device_for_snapshot", MANAGER_SOURCE)
        self.assertIn(
            'async_listen("service_removed", self._on_service_removed)',
            MANAGER_SOURCE,
        )
        self.assertIn("_incoming_service_conflicts", MANAGER_SOURCE)
        self.assertIn("async_call_retired_fingerprint_service", MANAGER_SOURCE)
        self.assertIn("async_ensure_retired_fingerprint_callback", MANAGER_SOURCE)
        collision = MANAGER_SOURCE.split("callback service collision", 1)[1][:300]
        self.assertIn("continue", collision)
        self.assertNotIn("async_remove", collision)

    def test_lifecycle_identity_and_persistence_contracts_are_explicit(self):
        uniqueness = API_SOURCE.split("def _validate_unique_esphome_device", 1)[1].split(
            "class AlarmESPHomeManagerDevicesView", 1
        )[0]
        for collection in ("devices", "excluded_devices", "suppression_tombstones"):
            self.assertIn(f'"{collection}"', uniqueness)
        self.assertIn("_save_specialized_mutation(storage, original", API_SOURCE)
        config_lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn('payload["result"] = "partial_failure"', config_lock)
        self.assertIn('"response_patch": {', API_SOURCE)
        self.assertIn('manager["command_ledger"] = {}', STORAGE_SOURCE)

    def test_frontend_never_blindly_announces_mutation_success(self):
        self.assertIn("_applyMutationResponse(response, successKey)", UI_SOURCE)
        self.assertIn('result === "partial_failure"', UI_SOURCE)
        self.assertIn("this._viewEpoch += 1", UI_SOURCE)
        self.assertIn("this._startManagerPolling()", UI_SOURCE)
        self.assertIn("this._stopManagerPolling()", UI_SOURCE)
        self.assertIn("if (this._loading)", UI_SOURCE)
        self.assertNotIn('this._status = "Managed ESPHome device saved', UI_SOURCE)
        self.assertNotIn('this._status = "ESPHome lifecycle action completed', UI_SOURCE)

    def test_frontend_manager_load_survives_routine_hass_replacement(self):
        load = UI_SOURCE.split("async _loadManager()", 1)[1].split(
            "requestPanelRefresh()", 1
        )[0]
        self.assertIn('const loadToken = Symbol("manager-load")', load)
        self.assertIn("this._managerLoadToken !== loadToken", load)
        self.assertIn("this._isViewCurrent(viewEpoch)", load)
        self.assertNotIn("hass !== this.hass", load)
        updated = UI_SOURCE.split("updated(changedProperties)", 1)[1].split(
            "disconnectedCallback()", 1
        )[0]
        self.assertIn("const wasConnected = previousHass?.connected !== false", updated)
        self.assertIn("!wasConnected", updated)
        self.assertNotIn("hass !== this.hass", updated)

    def test_frontend_disconnect_invalidates_pending_work_and_secrets(self):
        disconnect = UI_SOURCE.split("disconnectedCallback()", 1)[1].split(
            "_startManagerPolling()", 1
        )[0]
        for expected in (
            "this._managerLoadToken = null",
            "this._managerLoadPromise = null",
            "this._fingerprintDialogEpoch += 1",
            "this._fingerprintDialog = null",
            "this._readerOperations = {}",
        ):
            self.assertIn(expected, disconnect)

    def test_frontend_mutations_and_fingerprint_dialogs_are_view_owned(self):
        self.assertIn("_isContextCurrent(context)", UI_SOURCE)
        self.assertGreaterEqual(UI_SOURCE.count("this._viewContext()"), 10)
        self.assertIn("dialogEpoch !== this._fingerprintDialogEpoch", UI_SOURCE)
        self.assertGreaterEqual(
            UI_SOURCE.count("dialogEpoch !== this._fingerprintDialogEpoch"), 6
        )

    def test_alarm_actions_have_one_precommit_lifecycle_guard(self):
        disarm = ALARM_SOURCE.split("async def _perform_disarm_locked", 1)[1].split(
            "async def ", 1
        )[0]
        arming = ALARM_SOURCE.split("async def _begin_arming", 1)[1].split(
            "async def ", 1
        )[0]
        for action in (disarm, arming):
            self.assertEqual(1, action.count("execution_guard()"))
            guard_offset = action.index("execution_guard()")
            commit_offset = action.index("await self._cancel_all_timers")
            self.assertLess(guard_offset, commit_offset)


if __name__ == "__main__":
    unittest.main()
