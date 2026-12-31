import copy
from datetime import datetime, timedelta, timezone
import hashlib
import hmac
import json
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock
import uuid

from tests.rf_backup_test_support import Request, definitions


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API = (ROOT / "api.py").read_text(encoding="utf-8")
COMMON = (ROOT / "resource_lifecycle.py").read_text(encoding="utf-8")
ESPHOME = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
ESPHOME_UI = (ROOT / "www/home_alarm/components/esphome_manager.js").read_text(encoding="utf-8")
RF_CONST = (ROOT / "rf_bridge/const.py").read_text(encoding="utf-8")
RF_VIEWS = (ROOT / "rf_bridge/views.py").read_text(encoding="utf-8")
RF_SERVICES = (ROOT / "rf_bridge/services.py").read_text(encoding="utf-8")
RF_UI = (ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-sensors-view.js").read_text(encoding="utf-8")


class SpecializedLifecycleBoundaryTests(unittest.TestCase):
    def test_common_engine_explicitly_excludes_specialized_owner_types(self):
        self.assertIn('SPECIALIZED_OWNER_TYPES = frozenset({"esphome_manager", "integrated_rf_bridge"})', COMMON)
        self.assertNotIn('"esphome_device"', COMMON.split("RESOURCE_TYPES =", 1)[1].split("}", 1)[0])
        self.assertNotIn('"rf_bridge_sensor"', COMMON.split("RESOURCE_TYPES =", 1)[1].split("}", 1)[0])

    def test_esphome_manager_owns_preview_backed_reversible_lifecycle(self):
        for marker in (
            'manager.setdefault("excluded_devices", {})',
            'manager.setdefault("suppression_tombstones", {})',
            'action == "lifecycle_preview"',
            '"esphome_lifecycle_preview_required"',
            'await _save_specialized_mutation',
        ):
            self.assertIn(marker, API)
        self.assertIn('suppressed_ha_ids', ESPHOME)
        self.assertIn('suppressed_nodes', ESPHOME)
        self.assertIn('lifecycle_action: "exclude"', ESPHOME_UI)
        self.assertIn('"restore"', ESPHOME_UI)
        self.assertIn('"purge"', ESPHOME_UI)
        self.assertIn('"forget"', ESPHOME_UI)

    def test_rf_bridge_owns_preview_backed_reversible_lifecycle(self):
        self.assertIn('"excluded_sensors": {}', RF_CONST)
        self.assertIn('"suppression_tombstones": {}', RF_CONST)
        for marker in (
            'action == "preview"',
            '"rf_lifecycle_preview_stale"',
            '_rf_signature_is_suppressed',
            'manager.delete_integrated_sensor(sensor_id)',
            'manager.sync_managed_sensor(sensor_id, row)',
        ):
            self.assertIn(marker, RF_VIEWS)
        self.assertIn('rf_sensor_suppressed_forget_required', RF_SERVICES)
        self.assertIn('request-sensor-lifecycle', RF_UI)
        self.assertIn('devices.lifecycle.actions.purge', RF_UI)

    def test_specialized_mutations_remain_config_lock_protected(self):
        self.assertIn('register(AlarmESPHomeManagerDeviceView)', API)
        registration = RF_VIEWS.split("def async_register_rf_bridge_api", 1)[1]
        self.assertIn("RFBridgeSensorDeleteView", registration)
        self.assertIn("protect=view not in unprotected", registration)
        unprotected = registration.split("unprotected =", 1)[1].split("}", 1)[0]
        self.assertNotIn("RFBridgeSensorDeleteView", unprotected)


class ESPHomeLifecycleCommitTests(unittest.IsolatedAsyncioTestCase):
    async def test_exclude_returns_committed_result_and_reloads_runtime(self):
        hass = SimpleNamespace(data={})
        devices = {"reader": {"label": "Reader", "enabled": True}}
        manager = {"devices": devices}
        # Something unrelated is saved between looking and confirming.
        revisions = iter(range(100))
        storage = SimpleNamespace(
            data={"esphome_manager": manager},
            get_esphome_manager=lambda: manager,
            get_panel_sync_state=lambda: {"revision": next(revisions)},
            reconcile_credential_reader_source_owners=lambda: {"suspended_reader_ids": ["reader"]},
            append_config_audit=lambda **kwargs: None,
        )
        credential_manager = SimpleNamespace(
            async_invalidate_credential_auth_session_for_readers=AsyncMock(),
        )
        reload_bridge = AsyncMock()
        save = AsyncMock()
        deferred = []

        def unexpected_error(message, status):
            self.fail(f"Unexpected response {status} {message}")

        namespace = {
            "HomeAssistantView": object, "DOMAIN": "home_alarm", "copy": copy,
            "datetime": datetime, "timedelta": timedelta, "hashlib": hashlib,
            "hmac": hmac, "json": json, "uuid": uuid,
            "_require_admin_session": lambda request: None,
            "_get_storage": lambda hass: storage,
            "_request_json_object": lambda request: request.json(),
            "utcnow": lambda: datetime.now(timezone.utc),
            "parse_datetime": datetime.fromisoformat,
            "_error": unexpected_error, "_no_cache_json": lambda payload: payload,
            "audit_snapshot_for_section": lambda *_: {}, "_audit_actor_from_request": lambda *_, **kw: {},
            "_stage_specialized_receipt_outcome": lambda *_: None,
            "_save_specialized_mutation": save,
            "_get_credential_manager": lambda hass: credential_manager,
            "_reload_esphome_manager_bridge": reload_bridge,
            "defer_post_commit": lambda request, effect, **kwargs: deferred.append(effect),
            "esphome_manager_payload": lambda storage: {},
        }
        definitions("api.py", {"AlarmESPHomeManagerDeviceView"}, namespace)
        view = namespace["AlarmESPHomeManagerDeviceView"]()
        request = Request({"action": "lifecycle_preview", "lifecycle_action": "exclude", "id": "reader"})
        request.app = {"hass": hass}
        preview = await view.post(request)
        request.payload = {"action": "exclude", "id": "reader", "preview_token": preview["preview_token"]}
        response = await view.post(request)

        save.assert_awaited_once()
        self.assertIn("reader", manager["excluded_devices"])
        self.assertEqual(response["result"], "ok")
        self.assertEqual(response["hardware_cleanup"]["pending"], 0)
        effect = await deferred[0]()
        self.assertEqual(effect["status"], "ok")
        self.assertTrue(effect["response_patch"]["bridge_reloaded"])
        reload_bridge.assert_awaited_once_with(hass)
        credential_manager.async_invalidate_credential_auth_session_for_readers.assert_awaited_once()

    async def test_a_board_changed_since_the_question_is_not_removed(self):
        manager = {"devices": {"reader": {"label": "Reader", "enabled": True}}}
        storage = SimpleNamespace(
            data={"esphome_manager": manager},
            get_esphome_manager=lambda: manager,
            get_panel_sync_state=lambda: {"revision": 0},
        )
        namespace = {
            "HomeAssistantView": object, "DOMAIN": "home_alarm", "copy": copy,
            "timedelta": timedelta, "hashlib": hashlib, "hmac": hmac, "json": json, "uuid": uuid,
            "_require_admin_session": lambda request: None,
            "_get_storage": lambda hass: storage,
            "_request_json_object": lambda request: request.json(),
            "utcnow": lambda: datetime.now(timezone.utc),
            "parse_datetime": datetime.fromisoformat,
            "_error": lambda message, status: (status, message),
            "_no_cache_json": lambda payload: payload,
        }
        definitions("api.py", {"AlarmESPHomeManagerDeviceView"}, namespace)
        view = namespace["AlarmESPHomeManagerDeviceView"]()
        request = Request({"action": "lifecycle_preview", "lifecycle_action": "exclude", "id": "reader"})
        request.app = {"hass": SimpleNamespace(data={})}
        preview = await view.post(request)
        manager["devices"]["reader"]["label"] = "Front door reader"
        request.payload = {"action": "exclude", "id": "reader", "preview_token": preview["preview_token"]}
        self.assertEqual(await view.post(request), (409, "esphome_lifecycle_preview_stale"))
        self.assertIn("reader", manager["devices"])


if __name__ == "__main__":
    unittest.main()
