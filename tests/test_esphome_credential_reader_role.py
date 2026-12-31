"""Regression coverage for the dedicated ESPHome credential-reader role."""

from __future__ import annotations

import ast
import unittest
from pathlib import Path

from tests.esphome_builder_harness import load_builder_namespace, make_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MANAGER = ROOT / "esphome_manager.py"
BUILDER_UI = ROOT / "www" / "home_alarm" / "components" / "esphome_builder.js"
MANAGER_UI = ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"


class ESPHomeCredentialReaderRoleTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.builder = load_builder_namespace()

    def _generate(self, **config):
        module = make_module(
            self.builder,
            "credential_reader",
            "Credential Reader 1",
            config=config,
        )
        return module, self.builder["_generate_esphome_yaml"](module)

    def test_default_reader_is_real_nfc_only_definition(self) -> None:
        module, (yaml_text, _secrets, validation) = self._generate()
        self.assertTrue(validation["ok"], validation)
        self.assertTrue(module["config"]["rc522_enabled"])
        self.assertFalse(module["config"]["keypad_enabled"])
        self.assertFalse(module["config"]["action_buttons_enabled"])
        self.assertIn("rc522_spi:", yaml_text)
        self.assertIn("_credential_scan", yaml_text)
        self.assertNotIn("_arm_home", yaml_text)
        self.assertNotIn("_disarm", yaml_text)
        self.assertNotIn("matrix_keypad:", yaml_text)

    def test_pn532_and_fingerprint_use_same_canonical_ingress(self) -> None:
        for config, component in (
            ({"rc522_enabled": False, "pn532_enabled": True}, "pn532_spi:"),
            ({"rc522_enabled": False, "fingerprint_enabled": True}, "fingerprint_grow:"),
        ):
            with self.subTest(component=component):
                _module, (yaml_text, _secrets, validation) = self._generate(**config)
                self.assertTrue(validation["ok"], validation)
                self.assertIn(component, yaml_text)
                self.assertIn("_credential_scan", yaml_text)
                self.assertIn("sequence_id", yaml_text)

    def test_fingerprint_uart_wiring_diagnostics_and_health_are_explicit(self) -> None:
        _module, (yaml_text, _secrets, validation) = self._generate(
            rc522_enabled=False,
            fingerprint_enabled=True,
            fingerprint_uart_tx_gpio="GPIO18",
            fingerprint_uart_rx_gpio="GPIO19",
            fingerprint_baud_rate=38400,
            fingerprint_diagnostics_enabled=True,
            logger_level="DEBUG",
        )
        self.assertTrue(validation["ok"], validation)
        self.assertIn("id: credential_fingerprint_uart", yaml_text)
        self.assertIn("uart_id: credential_fingerprint_uart", yaml_text)
        self.assertIn("baud_rate: 38400", yaml_text)
        self.assertIn("fingerprint_grow: DEBUG", yaml_text)
        self.assertIn("baud_rate: 115200\n  level: DEBUG", yaml_text)
        self.assertIn('name: "Fingerprint Reader Status"', yaml_text)
        self.assertIn('name: "Fingerprint Reader Capacity"', yaml_text)

    def test_fingerprint_enrollment_reports_each_capture_and_terminal_result(self) -> None:
        _module, (yaml_text, _secrets, validation) = self._generate(
            rc522_enabled=False,
            fingerprint_enabled=True,
        )
        self.assertTrue(validation["ok"], validation)
        progress = yaml_text.split("on_enrollment_scan:", 1)[1].split(
            "on_enrollment_done:", 1
        )[0]
        self.assertIn("finger_id: !lambda 'return std::to_string(finger_id);'", progress)
        self.assertIn("scan: !lambda 'return std::to_string(scan_num);'", progress)
        self.assertIn("homeassistant.action:", progress)
        self.assertIn("fingerprint_enrollment_progress", progress)
        self.assertIn('result: "done"', yaml_text)
        self.assertIn('result: "failed"', yaml_text)

    def test_fingerprint_sensing_pin_warns_that_wakeup_is_required(self) -> None:
        _module, (_yaml_text, _secrets, validation) = self._generate(
            rc522_enabled=False,
            fingerprint_enabled=True,
            fingerprint_sensing_gpio="GPIO22",
        )
        self.assertTrue(validation["ok"], validation)
        self.assertTrue(any("WAKEUP" in row for row in validation["warnings"]))

    def test_fingerprint_ui_explains_crossed_uart_and_optional_sensing(self) -> None:
        source = BUILDER_UI.read_text(encoding="utf-8")
        self.assertIn('ui("uartLinesCrossEsp32Tx")', source)
        self.assertIn('ui("optionalConnectReaderPinExplicitly")', source)
        # The wording itself lives in the English panel catalog.
        source = (BUILDER_UI.parents[1] / "i18n" / "en.js").read_text(encoding="utf-8")
        self.assertIn("ESP32 TX → reader RX", source)
        self.assertIn("reader TX → ESP32 RX", source)
        self.assertIn("WAKEUP, TOUCH, or finger-detect", source)

    def test_reader_yaml_is_correlated_and_fails_closed_offline(self) -> None:
        _module, (yaml_text, _secrets, validation) = self._generate(
            fingerprint_enabled=True,
        )
        self.assertTrue(validation["ok"], validation)
        self.assertIn('credential_value: !lambda \'return std::string{"slot:"}', yaml_text)
        self.assertIn("api.connected:", yaml_text)
        self.assertIn('last_reader_result) = "offline"', yaml_text)
        for field in ("sequence_id", "action", "reason", "display_message", "feedback_profile"):
            self.assertIn(f"{field}: string", yaml_text)

    def test_reader_service_strings_compile_with_stringref_or_std_string_contracts(self) -> None:
        """ESPHome has exposed API string variables as both types across releases."""
        _module, (yaml_text, _secrets, validation) = self._generate(
            led_enabled=True,
        )
        self.assertTrue(validation["ok"], validation)
        self.assertNotIn(".str()", yaml_text)
        for value in ("status", "sequence_id", "result", "message", "display_message"):
            self.assertIn(f"std::string({value})", yaml_text)

    def test_discovery_signature_logic_is_reachable(self) -> None:
        tree = ast.parse(MANAGER.read_text(encoding="utf-8"), filename=str(MANAGER))
        infer_node = next(
            node for node in tree.body
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name == "infer_esphome_role"
        )
        namespace = {"Any": object, "_CONTROL_SERVICE_MAP": {"arm_home": "alarm_arm_home"}}
        exec(compile(ast.Module(body=[infer_node], type_ignores=[]), str(MANAGER), "exec"), namespace)
        infer = namespace["infer_esphome_role"]
        self.assertEqual(
            infer({"service_keys": ["credential_scan"]})["role"],
            "credential_reader",
        )
        self.assertEqual(
            infer({"service_keys": ["credential_scan", "arm_home"]})["role"],
            "alarm_panel",
        )

    def test_capability_profile_hides_absent_fingerprint_services(self) -> None:
        tree = ast.parse(MANAGER.read_text(encoding="utf-8"), filename=str(MANAGER))
        node = next(
            item for item in tree.body
            if isinstance(item, ast.FunctionDef) and item.name == "service_profile_for_device"
        )
        from fingerprint_component_release import (
            FINGERPRINT_SECURITY_METHODS,
            uses_enhanced_fingerprint_component,
        )
        base = {
            "outgoing": [
                "reader_feedback", "fingerprint_enroll", "fingerprint_delete",
                "fingerprint_module_control", "fingerprint_status_request",
            ],
            "incoming": [
                "credential_scan", "fingerprint_enrollment_result",
                "fingerprint_module_result",
            ],
        }
        namespace = {
            "service_profile_for_role": lambda _role: {key: list(values) for key, values in base.items()},
            "FINGERPRINT_SECURITY_METHODS": FINGERPRINT_SECURITY_METHODS,
            "uses_enhanced_fingerprint_component": uses_enhanced_fingerprint_component,
        }
        exec(compile(ast.Module(body=[node], type_ignores=[]), str(MANAGER), "exec"), namespace)
        profile = namespace["service_profile_for_device"](
            "credential_reader", {"credential_inputs": ["rc522"]}
        )
        self.assertEqual(profile["outgoing"], ["reader_feedback"])
        self.assertEqual(profile["incoming"], ["credential_scan"])
        panel = namespace["service_profile_for_device"](
            "alarm_panel", {"credential_inputs": ["pn532"]}
        )
        self.assertNotIn("fingerprint_module_control", panel["outgoing"])
        self.assertNotIn("fingerprint_status_request", panel["outgoing"])
        native = namespace["service_profile_for_device"](
            "credential_reader",
            {
                "credential_inputs": ["fingerprint"],
                "expected_fingerprint_security_method": "unprotected_native",
            },
        )
        self.assertNotIn("fingerprint_module_control", native["outgoing"])
        self.assertNotIn("fingerprint_module_result", native["incoming"])

    def test_reader_requires_a_credential_input(self) -> None:
        _module, (yaml_text, _secrets, validation) = self._generate(
            rc522_enabled=False,
            pn532_enabled=False,
            fingerprint_enabled=False,
        )
        self.assertFalse(validation["ok"])
        self.assertIsNone(yaml_text)
        self.assertTrue(any("requires at least one" in row for row in validation["errors"]))

    def test_manager_and_frontend_expose_role_and_canonical_adapter(self) -> None:
        source = MANAGER.read_text(encoding="utf-8")
        ast.parse(source)
        self.assertIn('"credential_reader"', source)
        self.assertIn('elif key == "credential_scan"', source)
        self.assertIn('"home_alarm_esphome_keypad_intent"', source)
        self.assertIn("credential_reader", BUILDER_UI.read_text(encoding="utf-8"))
        self.assertIn("credential_reader", MANAGER_UI.read_text(encoding="utf-8"))

    def test_manager_ui_exposes_physical_fingerprint_readiness(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        for marker in (
            "_renderFingerprintStatus(device)",
            "fingerprint_readiness",
            "expected_fingerprint_security_method",
            "observed_firmware",
            "ha_action_permission",
            "openFingerprintWorkflow",
            "this._readerOperations",
            "_openFingerprintOperation",
            "_confirmFingerprintOperation",
            '"home_alarm/credentials/fingerprint_status"',
            '"home_alarm/credentials/fingerprint_module"',
            "primarySecurityAction",
            'role="status"',
            'aria-live="polite"',
            "enhanced_github",
            "enhanced_local_copy",
            "native_two_flash",
            "unprotected_native",
        ):
            self.assertIn(marker, source)

    def test_manager_ui_does_not_overlay_stale_detection_on_ready_reader(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        self.assertIn("this._fingerprintDetectionEpoch += 1", source)
        self.assertIn("detectionEpoch !== this._fingerprintDetectionEpoch", source)
        self.assertIn("const detection = ready\n      ? null", source)
        self.assertIn("const recommendedAction = ready\n      ? \"\"", source)
        self.assertIn("delete detections[id]", source)
        self.assertIn("this._managerReloadQueued = true", source)
        self.assertIn("while (this._managerReloadQueued)", source)
        self.assertIn("ready && storedOperation.error", source)
        self.assertIn("!operation.message && !ready && reconciliation.classification", source)

    def test_manager_ui_is_health_first_grouped_and_contained(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        panel = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
        for marker in (
            "_managedDeviceGroups(devices)",
            "_deviceHealthModel(device)",
            'class="role-groups"',
            'class="device-list"',
            'class="device-drawer"',
            'role="dialog"',
            'aria-modal="true"',
            'role="tablist"',
            'class="bounded-list technical"',
            "overflow-wrap: anywhere",
            "text-overflow: ellipsis",
            "ModalFocusController",
            "_onMenuKeydown(event)",
            "_onDrawerTabKeydown(event)",
            "_onSectionTabKeydown(event)",
            'role="tabpanel"',
            'aria-controls="esphome-device-drawer-panel"',
            'aria-controls="esphome-manager-view"',
            'class="drawer-notice"',
            "_fingerprintNeedsBuilder(device)",
            "_credentialInputLabel(input)",
            "_deviceMutations",
        ):
            self.assertIn(marker, source)
        self.assertNotIn("this._renderManagedCard(device)", source)
        self.assertIn('this._openDeviceDrawer(device)', source)
        self.assertIn('["esphome_manager", "history"].includes(this._tab) ? "tab-content--wide"', panel)

    def test_manager_workflows_keep_context_and_avoid_unsafe_fallbacks(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        managed = source.split("_renderManagedDevices()", 1)[1].split(
            "\n  _renderDiscovery() {", 1
        )[0]
        self.assertLess(managed.index("${this._renderDiscovery()}"), managed.index("${removed.length"))
        self.assertIn("this._openReaderTest(device)", source)
        self.assertIn('readerId: device ? this._credentialReaderId(device) : ""', source)
        primary = source.split("_fingerprintPrimarySecurityAction(device)", 1)[1].split(
            "_fingerprintBuilderModuleId(device)", 1
        )[0]
        self.assertIn('if (protectionState === "unprotected") return "provision"', primary)
        self.assertIn('return ""', primary)
        self.assertNotIn('return "provision";\n  }', primary)
        remove = source.split("async _deleteDevice(device)", 1)[1].split(
            "async _applyRemovedDevice", 1
        )[0]
        self.assertLess(remove.index("rubiseConfirm("), remove.index('action: "lifecycle_preview"'))
        self.assertIn('.disabled=${Boolean(this._deviceMutations[device.managed_id])}', source)
        self.assertIn('@click=${() => this._deleteDevice(device)}', source)

    def test_manager_default_inventory_does_not_render_raw_entities(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        managed = source.split("_renderManagedDevices()", 1)[1].split(
            "_renderDiscovery()", 1
        )[0]
        self.assertNotIn("device.entity_ids", managed)
        self.assertNotIn("device.ha_device_id", managed)
        self.assertNotIn("ROLE_HELP[device.role]", managed)
        self.assertIn("_renderManagedRow(device)", source)

    def test_saved_slot_view_drops_operation_preview_warnings(self) -> None:
        source = MANAGER_UI.read_text(encoding="utf-8")
        completed_result = source.split("${dialog.completed ? html`", 1)[1].split(
            "` : html`", 1
        )[0]
        self.assertIn('action: "slots"', completed_result)
        self.assertIn("preview: undefined", completed_result)

    def test_reader_provisioning_requires_a_live_managed_owner(self) -> None:
        source = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        ensure = source.split("async def async_ensure_esphome_reader", 1)[1].split(
            "async def async_setup", 1
        )[0]
        self.assertIn("find_managed_esphome_device(managed_id)", ensure)
        self.assertIn('{"alarm_panel", "credential_reader"}', ensure)
        self.assertIn("or not managed_device.get(\"enabled\", True)", ensure)


if __name__ == "__main__":
    unittest.main()
