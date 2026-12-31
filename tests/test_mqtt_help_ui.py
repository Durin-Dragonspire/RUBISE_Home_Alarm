from __future__ import annotations

import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MQTT_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "mqtt_manager.js"


class MqttHelpUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.component = MQTT_COMPONENT.read_text(encoding="utf-8")

    def test_help_tab_and_dynamic_topic_context_are_registered(self):
        self.assertIn('{ id: "help", icon: "mdi:help-circle-outline"', self.component)
        self.assertIn('case "help": return this._renderHelp()', self.component)
        self.assertIn("_topicContext()", self.component)
        self.assertIn("const topicRows = this._topicContext();", self.component)

    def test_help_examples_are_copy_ready_and_do_not_embed_a_real_pin(self):
        self.assertIn("_copyHelpText", self.component)
        self.assertIn("navigator.clipboard?.writeText", self.component)
        self.assertIn('payload.code = "<YOUR_PIN>"', self.component)
        self.assertIn('const host = "<BROKER_HOST>"', self.component)
        self.assertNotIn('code = "9999"', self.component)

    def test_all_supported_commands_are_listed(self):
        for command in (
            "PING",
            "STATUS",
            "ARM_HOME",
            "ARM_AWAY",
            "ARM_NIGHT",
            "ARM_VACATION",
            "ARM_CUSTOM_BYPASS",
            "DISARM",
        ):
            self.assertIn(f'"{command}"', self.component)

    def test_tag_reader_and_sensor_binding_examples_use_live_configuration(self):
        for token in (
            "_mqttTagReaders()",
            "_mqttBindings()",
            "_selectedHelpReader()",
            "_selectedHelpBinding()",
            "_bindingPayload",
            "json_state_path",
            "json_sensor_id_path",
            "json_event_path",
            "json_name_path",
            "match_sensor_id",
            "retained_message_ignored",
            "payload_not_mapped",
            "sensor_id_mismatch",
        ):
            self.assertIn(token, self.component)

    def test_documentation_covers_broker_location_and_binding_rejections(self):
        docs = private("docs/reference/mqtt.md").read_text(encoding="utf-8")
        for text in (
            "`127.0.0.1` means the same machine",
            "Binding rejection and subscription diagnostics",
            "MQTT_SENSOR_EVENT_REJECTED",
            "Never retain a tag scan",
        ):
            self.assertIn(text, docs)


if __name__ == "__main__":
    unittest.main()
