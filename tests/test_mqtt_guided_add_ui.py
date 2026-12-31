"""Panel contract for the guided MQTT sensor setup, MQTT health and command format."""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import mqtt_presets

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www/home_alarm/components"
WIZARD = (COMPONENTS / "mqtt_sensor_wizard.js").read_text(encoding="utf-8")
SENSORS = (COMPONENTS / "sensors.js").read_text(encoding="utf-8")
MANAGER = (COMPONENTS / "mqtt_manager.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")


def wizard_builder_source() -> str:
    """The wizard's pure binding builder, runnable without Lit."""
    start = WIZARD.index("const TYPE_MAPPING_FIELDS")
    end = WIZARD.index("const POLL_MS")
    builder_start = WIZARD.index("export function mqttBindingConfig")
    builder_end = WIZARD.index("function slug(")
    return WIZARD[start:end] + WIZARD[builder_start:builder_end].replace("export function", "function")


class WizardParityTests(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node is required")
    def test_wizard_builds_bindings_like_the_server(self):
        proposals = [
            ({"preset": "zigbee2mqtt", "topic": "zigbee2mqtt/Front Door", "payload_format": "json", "json_state_path": "contact",
              "active_values": ["false"], "inactive_values": ["true"], "battery_path": "battery", "signal_path": "linkquality",
              "availability": {"topic": "zigbee2mqtt/Front Door/availability", "online_payloads": ["online"], "offline_payloads": ["offline"], "json_path": "state"}}, "door"),
            ({"preset": "tasmota_rf", "topic": "tele/rf/RESULT", "payload_format": "json", "json_state_path": "RfReceived.Data",
              "json_sensor_id_path": "RfReceived.Data", "match_sensor_id": "A1B2C3", "active_values": ["A1B2C3"],
              "event_only": True, "retrigger_seconds": 2, "auto_clear_seconds": 5}, "pir"),
            ({"preset": "openmqttgateway", "topic": "home/gw/433toMQTT", "payload_format": "json", "json_state_path": "value",
              "json_sensor_id_path": "value", "match_sensor_id": ["1", "2"], "active_values": ["1"], "inactive_values": ["2"],
              "auto_clear_seconds": 5}, "door"),
            ({"preset": "esphome", "topic": "garage/binary_sensor/door/state", "payload_format": "text",
              "active_values": ["ON"], "inactive_values": ["OFF"]}, "water"),
            ({"preset": "rtl_433", "topic": "rtl_433/pi/events", "payload_format": "json", "json_state_path": "alarm",
              "json_sensor_id_path": "id", "match_sensor_id": "77", "active_values": ["1"], "inactive_values": ["0"],
              "battery_ok_path": "battery_ok", "tamper_path": "tamper"}, "smoke"),
        ]
        script = wizard_builder_source() + "\nconst cases = " + json.dumps(proposals) + ";\n" + (
            "process.stdout.write(JSON.stringify(cases.map(([p, t]) => mqttBindingConfig(p, t))));"
        )
        result = subprocess.run(["node", "-e", script], capture_output=True, text=True, check=True)
        from_js = json.loads(result.stdout)
        from_py = [mqtt_presets.binding_config(proposal, sensor_type) for proposal, sensor_type in proposals]
        self.assertEqual(from_js, from_py)


class GuidedSetupUiTests(unittest.TestCase):
    def test_sensors_page_opens_the_wizard(self):
        self.assertIn('import "./mqtt_sensor_wizard.js?v=', SENSORS)
        self.assertIn("<rubise-mqtt-sensor-wizard", SENSORS)
        header = SENSORS[SENSORS.index("_renderModernHeader()"):SENSORS.index("_renderModernSummary(sensors)")]
        self.assertIn("this._openMqttWizard()", header)
        self.assertNotIn('this._openAdd("mqtt")', header)
        toolbar = SENSORS[SENSORS.index("_renderModernGroupToolbar(key)"):SENSORS.index("async _splitCameraChannel")]
        self.assertIn('this._openMqttWizard("zigbee2mqtt_import")', toolbar)
        self.assertIn("_turnOnMqttInput", toolbar)
        # The classic form stays reachable from the wizard.
        self.assertIn('this._openAdd("mqtt");', SENSORS[SENSORS.index("openManualMqtt()"):])

    def test_manual_setup_from_mqtt_manager_opens_the_form(self):
        leave = MANAGER[MANAGER.index("  _mqttWizardAdvanced() {"):]
        self.assertIn('detail: { tab: "sensors", action: "add_mqtt" }', leave[:leave.index("\n  }")])
        route = PANEL[PANEL.index('e?.detail?.action === "add_mqtt"'):]
        self.assertIn("openManualMqtt?.()", route[:route.index("return;")])

    def test_mqtt_input_needs_both_switches(self):
        self.assertIn("mqtt.enabled && mqtt.sensor_bindings?.enabled", SENSORS)
        self.assertIn("mqttCfg.enabled && mqttCfg.sensor_bindings?.enabled", SENSORS)
        self.assertIn("mqtt.enabled && mqtt.sensor_bindings?.enabled", WIZARD)

    def test_json_add_form_does_not_require_an_id_match_by_default(self):
        self.assertIn('mqtt_json_sensor_id_path: "",', SENSORS)
        self.assertNotIn('mqtt_json_sensor_id_path: "id",', SENSORS)

    def test_editing_a_binding_keeps_fields_the_form_does_not_show(self):
        body = SENSORS[SENSORS.index("  _saveBinding() {"):SENSORS.index("  _removeBinding(idx)")]
        self.assertIn("...previousConfig", body)
        self.assertIn("binding.config.match_sensor_id = matchIds", body)
        self.assertIn('["supervision_hours", 720]', body)
        opener = SENSORS[SENSORS.index("  _openEditBinding("):SENSORS.index("  _closeBindingDialog()")]
        self.assertIn("config.match_sensor_id.join", opener)

    def test_mqtt_cards_show_health_and_recent_messages(self):
        card = SENSORS[SENSORS.index("  _renderModernSensorCard("):SENSORS.index("  _renderModernManagedGroup(")]
        self.assertIn('source === "mqtt" ? this._mqttHealthChips(sensor)', card)
        self.assertIn('source === "mqtt" ? this._renderMqttHealthPanel(sensor)', card)
        self.assertIn('"home_alarm/mqtt/diagnostics/bindings"', SENSORS)
        self.assertIn('scope: "selected_binding"', SENSORS)
        self.assertIn("deviceIssue", SENSORS[SENSORS.index("  _sensorHealth("):])

    def test_wizard_uses_the_guided_endpoints(self):
        for path in ("home_alarm/mqtt/presets", "home_alarm/mqtt/learn", "home_alarm/mqtt/zigbee2mqtt/devices",
                     "home_alarm/mqtt/sensors/import"):
            self.assertIn(path, WIZARD)
        self.assertIn("enable_input: !this._mqttInputReady()", WIZARD)
        self.assertIn("_stopLearning()", WIZARD[WIZARD.index("  _close() {"):])

    def test_learn_and_preview_are_panel_commands(self):
        self.assertIn("/^home_alarm\\/mqtt\\/(?:learn|bindings\\/preview)$/", PANEL)

    def test_mqtt_manager_sensors_commands_and_diagnostics(self):
        self.assertIn("<rubise-mqtt-sensor-wizard", MANAGER)
        self.assertIn("_renderMqttSensorRow(row)", MANAGER)
        self.assertIn("mqttManager.sensorsTab.importZigbee2mqtt", MANAGER)
        self.assertIn('<details class="advanced-block">', MANAGER)
        self.assertIn("this._renderCommandProtocol(mqtt, commands, topics)", MANAGER)
        self.assertIn('{ protocol: value, allow_disarm_without_code: false }', MANAGER)
        self.assertIn('commands.protocol === "compatible" ? html`', MANAGER)
        self.assertIn('value="selected_topic"', MANAGER)
        self.assertIn('body.topic = String(this._diagTopic || "").trim()', MANAGER)
        self.assertIn("status.sensor_health?.offline", MANAGER)

    def test_every_wizard_key_exists_in_english(self):
        english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        catalog = json.loads(english[english.index("{"):english.rstrip().rstrip(";").rindex("}") + 1])["panel"]
        def get(key):
            node = catalog
            for part in key.split("."):
                if not isinstance(node, dict) or part not in node:
                    return None
                node = node[part]
            return node
        keys = {f"mqttWizard.{key}" for key in re.findall(r'_tr\("([^"$]+)"', WIZARD)}
        for preset_id in mqtt_presets.PRESETS:
            keys |= {f"mqttWizard.presets.{preset_id}.name", f"mqttWizard.presets.{preset_id}.description", f"mqttWizard.triggerNow.{preset_id}"}
        missing = sorted(key for key in keys if get(key) is None)
        self.assertEqual(missing, [])



class SetupJourneyUiTests(unittest.TestCase):
    def test_listening_waits_for_a_ready_broker(self):
        self.assertIn('"home_alarm/mqtt/diagnostics/status"', WIZARD)
        ecosystem = WIZARD[WIZARD.index("  _renderEcosystem() {"):WIZARD.index("  _renderReadiness() {")]
        self.assertIn("const ready = this._ready();", ecosystem)
        self.assertIn("!ready", ecosystem.split("actions.listen")[0].rsplit("<rubise-button", 1)[1])
        self.assertIn("/config/integrations/dashboard/add?domain=mqtt", WIZARD)
        for code in ("ha_mqtt_not_set_up", "broker_disconnected", "mqtt_bridge_off"):
            self.assertIn(code, WIZARD)

    def test_protect_step_suggests_and_sends_a_placement(self):
        self.assertIn("_renderProtect()", WIZARD)
        self.assertIn("this._toProtect", WIZARD)
        self.assertIn("suggestedPlacementKey(this.config, this._sensorType, this._name)", WIZARD)
        self.assertIn("suggestedPlacementKey(this.config, device.sensor_type, device.friendly_name)", WIZARD)
        self.assertIn("protection: protectionPayload(this._placement)", WIZARD)
        self.assertIn("protection: protectionPayload(this._importPlacements[device.friendly_name]", WIZARD)

    def test_test_step_watches_the_new_sensor(self):
        self.assertIn('this._step = "test";', WIZARD)
        poll = WIZARD[WIZARD.index("  async _pollTest() {"):WIZARD.index("  _seenAfterSave(")]
        self.assertIn('"home_alarm/mqtt/diagnostics/bindings"', poll)
        self.assertIn("mqtt-wizard-walk-test", WIZARD)
        self.assertIn('@mqtt-wizard-walk-test=${() => this.openGuidedTest("setup")}', SENSORS)
        self.assertIn("@mqtt-wizard-walk-test=${this._openWalkTest}", MANAGER)

    def test_wrong_zone_advice_is_gone(self):
        self.assertNotIn("zoneNote", WIZARD)
        english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertNotIn("zoneNote", english)

    def test_sensor_id_is_advanced(self):
        details = WIZARD[WIZARD.index("  _renderDetails() {"):WIZARD.index("  _healthSummary(")]
        self.assertLess(details.index('<details class="advanced"'), details.index("fields.sensorId"))

    def test_sensor_cards_explain_each_mode(self):
        self.assertIn('from "./zone_policy.js?v=', SENSORS)
        card = SENSORS[SENSORS.index("  _renderModernSensorCard("):SENSORS.index("  _renderModernManagedGroup(")]
        self.assertIn("sensorModePolicy(this.config, sensor.sensor_id)", card)
        self.assertIn("zonePolicy.unassignedWarning", card)

    def test_mqtt_manager_get_started_and_status_reasons(self):
        self.assertIn("${this._renderGetStarted()}", MANAGER)
        self.assertIn("_unavailableReason(status)", MANAGER)
        checks = MANAGER[MANAGER.index("  _getStartedChecks() {"):MANAGER.index("  _renderGetStartedFix(")]
        for key in ("haMqtt", "broker", "input", "sensors", "zones"):
            self.assertIn(f'key: "{key}"', checks)


if __name__ == "__main__":
    unittest.main()
