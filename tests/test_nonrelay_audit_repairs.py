from __future__ import annotations

import ast
import logging
import unittest
from datetime import datetime, timezone
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

import yaml

from event_privacy import public_device_event, redact_event_secrets
from private_files import private
from tests.esphome_builder_harness import load_builder_namespace, make_module, _literal_assignment
from tests.test_esphome_delivery_backoff import _load_delivery_method
from tests.test_esphome_nonrelay_transport_probe import _class_methods, _Services
from tests.test_pn532_spi_builder import ESPHomeSafeLoader

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class NonRelayAuditRepairsTests(unittest.IsolatedAsyncioTestCase):
    async def test_production_service_paths(self):
        private("scripts/reproduce_nonrelay_findings.py")
        from scripts.reproduce_nonrelay_findings import main as exercise_service_paths

        await exercise_service_paths()

    def test_recursive_privacy_preserves_metadata_not_credential_material(self):
        secret = {"code": "1234", "PIN": "5678", "tag_uid": "ABCDEF", "ndef_hex": "cafe"}
        raw = {"managed_id": "panel", "payload": {"intent": "disarm", **secret,
               "payload": [secret], "sequence_id": "UID-in-old-firmware"}}
        public = public_device_event(raw)
        self.assertEqual(public, {"managed_id": "panel", "payload": {"intent": "disarm", "payload": [{}]}})
        redacted = redact_event_secrets(raw)
        self.assertEqual(redacted["payload"]["payload"], [{}])
        self.assertEqual(raw["payload"]["code"], "1234")
        self.assertEqual(public_device_event({"payload": '{"code":"1234"}'}), {})
        self.assertEqual(public_device_event({"payload": ["1234", {"pin": "5678"}]}), {"payload": [{}]})

    async def test_versioned_result_delivery_and_legacy_payload_filter(self):
        method, _clock = _load_delivery_method()
        source = ROOT / "esphome_manager.py"
        tree = ast.parse(source.read_text(encoding="utf-8"))
        function = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "outgoing_payload_for_device")
        namespace = {"Any": object, "_LOGGER": logging.getLogger(__name__),
                     "_OUTGOING_SERVICE_FIELDS_BY_ROLE": _literal_assignment(source, "_OUTGOING_SERVICE_FIELDS_BY_ROLE")}
        exec(compile(ast.Module(body=[function], type_ignores=[]), str(source), "exec"), namespace)
        method.__globals__["outgoing_payload_for_device"] = namespace["outgoing_payload_for_device"]
        for versioned in (False, True):
            with self.subTest(versioned=versioned):
                services = SimpleNamespace(
                    has_service=lambda _domain, key: not key.endswith("_v2") or versioned,
                    async_call=AsyncMock(),
                )
                manager = SimpleNamespace(hass=SimpleNamespace(services=services), _delivery_health={})
                device = {"role": "alarm_panel", "esphome_node_name": "panel"}
                payload = {"result": "accepted", "action": "arm_home", "reason": "", "message": "", "lockout_seconds": 0, "ts": "now", "request_id": "A"}
                self.assertTrue(await method(manager, device, "command_result", payload, blocking=True))
                domain, action, sent = services.async_call.call_args.args
                self.assertEqual(domain, "esphome")
                self.assertEqual(action, "panel_command_result_v2" if versioned else "panel_command_result")
                self.assertEqual("request_id" in sent, versioned)
                if versioned:
                    self.assertEqual(sent["request_id"], "A")

    async def test_new_boot_restarts_sync_but_same_session_does_not(self):
        methods = _class_methods("_record_transport_probe", "_handle_transport_probe")
        device = {"managed_id": "checker", "role": "state_checker", "enabled": True,
                  "esphome_node_name": "checker", "services": {"outgoing": ["alarm_state_update"]}}
        scheduled = []
        manager = SimpleNamespace(
            hass=SimpleNamespace(services=_Services({("esphome", "checker_alarm_state_update")})),
            storage=SimpleNamespace(find_managed_esphome_device=lambda _key: device),
            _transport_runtime={}, _record_inbound_activity=lambda _managed_id: None,
            _cancel_node_recovery=lambda _device: None,
            _schedule_transport_sync=lambda _device: scheduled.append(True),
        )
        manager._record_transport_probe = methods["_record_transport_probe"].__get__(manager)
        probe = methods["_handle_transport_probe"]
        await probe(manager, device, SimpleNamespace(data={"boot_id": "A"}))
        manager._transport_runtime["checker"]["synchronization"] = "ready"
        await probe(manager, device, SimpleNamespace(data={"boot_id": "A"}))
        self.assertEqual(len(scheduled), 1)
        await probe(manager, device, SimpleNamespace(data={"boot_id": "B"}))
        self.assertEqual(len(scheduled), 2)

    async def test_tag_plus_pin_prompt_preserves_scan_and_command_identity(self):
        path = ROOT / "credential_manager.py"
        tree = ast.parse(path.read_text(encoding="utf-8"))
        wanted = {
            "_send_command_result", "_send_keypad_action_result",
            "_send_reader_feedback", "_announce_credential_pin_required",
        }
        methods = [n for cls in tree.body if isinstance(cls, ast.ClassDef)
                   for n in cls.body if isinstance(n, ast.AsyncFunctionDef) and n.name in wanted]
        namespace = {"Any": object, "utcnow": lambda: datetime.now(timezone.utc),
                     "CREDENTIAL_PIN_SESSION_SECONDS": 60, "_LOGGER": logging.getLogger(__name__)}
        exec(compile(ast.Module(body=methods, type_ignores=[]), str(path), "exec"), namespace)
        for role in ("alarm_panel", "credential_reader"):
            with self.subTest(role=role):
                manager = SimpleNamespace(
                    storage=SimpleNamespace(find_managed_esphome_device=lambda _key: {"role": role}),
                    hass=SimpleNamespace(bus=SimpleNamespace(async_fire=lambda *args: None)),
                    _reader_feedback_results={},
                    _log_credential_audit_best_effort=AsyncMock(),
                    _call_panel_service=AsyncMock(return_value=True),
                )
                for name in wanted:
                    setattr(manager, name, namespace[name].__get__(manager))
                await manager._announce_credential_pin_required(
                    {"credential_type": "tag_identity", "reader_id": "reader",
                     "source_device_id": "device", "expires_at": "later"},
                    identity={}, alias={}, requested_action="arm_home",
                    pending_action_id="command-A", sequence_id="scan-A",
                )
                manager._call_panel_service.assert_awaited_once()
                _, key, payload = manager._call_panel_service.call_args.args
                self.assertEqual(payload["result"], "pin_required")
                if role == "alarm_panel":
                    self.assertEqual(key, "command_result")
                    self.assertEqual(payload["request_id"], "command-A")
                else:
                    self.assertEqual(key, "reader_feedback")
                    self.assertEqual(payload["sequence_id"], "scan-A")
                    expected = _literal_assignment(ROOT / "esphome_manager.py", "_OUTGOING_SERVICE_FIELDS_BY_ROLE")
                    self.assertEqual(set(payload), set(expected[role][key]))

    async def test_fingerprint_sync_failure_remains_retryable_after_reboot(self):
        namespace = _class_methods("_schedule_fingerprint_status_refresh")
        namespace.update(Any=object, _LOGGER=logging.getLogger(__name__))
        transport = {"boot_id": "A"}

        async def failed_refresh(_managed_id):
            transport["boot_id"] = "B"
            raise RuntimeError("response_lost")

        manager = SimpleNamespace(
            _fingerprint_status_tasks={}, _fingerprint_status_schedule_tasks={},
            _transport_runtime={"reader": transport},
            _may_have_fingerprint_reader=lambda _device: True,
            async_refresh_fingerprint_runtime=failed_refresh,
        )
        with patch.object(namespace["asyncio"], "sleep", new=AsyncMock()):
            namespace["_schedule_fingerprint_status_refresh"](manager, {"managed_id": "reader", "role": "credential_reader"})
            task = manager._fingerprint_status_schedule_tasks["reader"]
            with self.assertRaisesRegex(RuntimeError, "response_lost"):
                await task
        self.assertEqual(transport["synchronization"], "unavailable")

    def test_reader_scan_and_enrollment_cancel_previous_reset(self):
        builder = load_builder_namespace()
        firmware, _, validation = builder["_generate_esphome_yaml"](make_module(builder, "credential_reader", "Reader"))
        self.assertTrue(validation["ok"])
        config = yaml.load(firmware, Loader=ESPHomeSafeLoader)
        scripts = {s["id"]: s for s in config["script"]}
        self.assertEqual(scripts["begin_reader_scan"]["then"][0], {"script.execute": "cancel_reader_feedback"})
        self.assertEqual(scripts["cancel_reader_feedback"]["then"][0], {"script.stop": "clear_reader_feedback"})
        actions = {a["action"]: a for a in config["api"]["actions"]}
        enrollment = actions["credential_enrollment_update"]["then"]
        self.assertEqual(enrollment[0], {"script.execute": "cancel_reader_feedback"})
        self.assertIn("id(reader_scan_pending) = false", enrollment[1]["lambda"])
        identify = actions["reader_identify"]["then"][0]["lambda"]
        self.assertNotIn("id(last_sequence_id) =", identify)
        self.assertIn("if (id(reader_scan_pending)", identify)
        for script in config["script"]:
            if script["id"] == "announce_transport_boot":
                action = script["then"][1]["homeassistant.action"]
                self.assertNotIn("on_success", action)
                self.assertNotIn("on_error", action)
                self.assertNotIn("capture_response", action)

    def test_fingerprint_script_references_are_role_scoped(self):
        private("scripts/audit_nonrelay_contracts.py")
        from scripts.audit_nonrelay_contracts import walk
        from scripts.verify_fingerprint_firmware_matrix import variants

        builder = load_builder_namespace()
        for role, method, stage in variants(None, None, None):
            with self.subTest(role=role, method=method, stage=stage):
                module = make_module(builder, role, "Script Check", config={
                    "fingerprint_enabled": True,
                    "fingerprint_module_security_method": method,
                    "fingerprint_native_stage": stage,
                    "fingerprint_native_password_value": "0x12345678",
                })
                firmware, _, validation = builder["_generate_esphome_yaml"](module)
                self.assertTrue(validation["ok"])
                config = yaml.load(firmware, Loader=ESPHomeSafeLoader)
                scripts = {s["id"] for s in config["script"]}
                for item in walk(config):
                    for key in ("script.execute", "script.stop"):
                        if key in item:
                            value = item[key]
                            self.assertIn(value["id"] if isinstance(value, dict) else value, scripts)


if __name__ == "__main__":
    unittest.main()
