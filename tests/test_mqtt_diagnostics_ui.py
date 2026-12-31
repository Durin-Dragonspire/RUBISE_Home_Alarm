from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class MQTTDiagnosticsUITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mqtt = (ROOT / "www/home_alarm/components/mqtt_manager.js").read_text(encoding="utf-8")
        cls.sensors = (ROOT / "www/home_alarm/components/sensors.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")
        cls.manager = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")

    def test_diagnostics_tab_and_lifecycle_are_wired(self):
        self.assertIn('{ id: "diagnostics", icon: "mdi:stethoscope"', self.mqtt)
        self.assertIn('case "diagnostics": return this._renderDiagnostics()', self.mqtt)
        self.assertIn('@click=${() => this._selectSection(section.id)}', self.mqtt)

    def test_stylesheet_has_no_invalid_tagged_template_unicode_escape(self):
        # A single \25BE escape makes the cooked tagged-template segment undefined,
        # which causes HA's compatibility CSS tag to adopt an empty stylesheet.
        self.assertIn(r'content: "\\25BE";', self.mqtt)
        self.assertNotIn(r'content: "\25BE";', self.mqtt)

    def test_console_exposes_trace_and_safe_payload_views(self):
        for token in (
            "_renderDiagnosticTrace", "payload_escaped_safe", "payload_hex_safe",
            "windowsQuoteWarning", "noPublishNoAlarm", "closest_binding",
        ):
            self.assertIn(token, self.mqtt)

    def test_binding_editor_exposes_normalization_and_editing(self):
        for token in (
            "_openEditBinding", "case_sensitive", "trim_whitespace",
            "normalize_line_endings", "strip_surrounding_quotes",
            "payloadMappingOverlap", "MQTT_DEFAULT_MAPPINGS",
        ):
            self.assertIn(token, self.sensors)

    def test_diagnostics_api_does_not_offer_publish_endpoint(self):
        for route in ("status", "bindings", "events", "listen", "stop", "evaluate_binding", "clear"):
            self.assertIn(f'/api/home_alarm/mqtt/diagnostics/{route}', self.api)
        self.assertNotIn('/api/home_alarm/mqtt/diagnostics/publish', self.api)

    def test_runtime_has_an_independent_fallback_mapper(self):
        self.assertIn("Independent fallback mapper used if diagnostics evaluation fails", self.manager)
        self.assertIn("using isolated legacy mapper", self.manager)


if __name__ == "__main__":
    unittest.main()
