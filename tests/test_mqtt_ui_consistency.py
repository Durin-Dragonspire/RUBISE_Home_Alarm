from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MQTT_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "mqtt_manager.js"
PANEL = ROOT / "www" / "home_alarm" / "panel.js"


class MQTTUIConsistencyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.component = MQTT_COMPONENT.read_text(encoding="utf-8")
        cls.panel = PANEL.read_text(encoding="utf-8")

    def test_tag_readers_reuse_settings_rows(self):
        self.assertIn("_renderMqttSettingRow", self.component)
        self.assertIn(".mqtt-reader-card + .mqtt-reader-card", self.component)
        self.assertIn("border-top: 1px solid var(--rubise-border-soft)", self.component)
        self.assertNotIn("border-top: 12px solid var(--primary-background-color)", self.component)

    def test_diagnostics_are_sections_and_rows_not_metric_tiles(self):
        self.assertIn(".diag-panel { border-top:1px solid var(--rubise-border-soft); }", self.component)
        self.assertIn(".diag-health { display:flex; flex-direction:column; }", self.component)
        self.assertIn(".diag-stat { display:grid;", self.component)
        self.assertIn(".diag-control { display:grid;", self.component)
        self.assertNotIn(".diag-panel { border:1px", self.component)

    def test_help_uses_flat_document_sections(self):
        self.assertIn(".help-section {", self.component)
        self.assertIn(".help-note {", self.component)
        self.assertIn("grid-template-columns: minmax(160px, 0.7fr) minmax(0, 1.3fr)", self.component)
        self.assertNotIn(".help-section {\n      border: 1px", self.component)
        help_css = self.component.split(".help-section {", 1)[1].split("}", 1)[0]
        self.assertNotIn("border-radius", help_css)
        self.assertNotIn("overflow: hidden", help_css)

    def test_flat_rows_stack_on_narrow_screens(self):
        self.assertIn(".help-note,", self.component)
        self.assertIn(".diag-stat,", self.component)
        self.assertIn(".diag-control { grid-template-columns: 1fr; gap: 6px; }", self.component)
        self.assertNotIn("overflow-x: auto", self.component)

    def test_tag_reader_choices_use_accessible_visual_option_groups(self):
        tag_readers = self.component.split("_renderTagReaders()", 1)[1].split("_renderDiscovery()", 1)[0]
        self.assertNotIn("<select", tag_readers)
        self.assertGreaterEqual(tag_readers.count("this._renderMqttChoiceGroup("), 6)
        self.assertIn('role="radiogroup"', self.component)
        self.assertIn('role="radio"', self.component)
        self.assertIn("aria-checked", self.component)
        self.assertIn("_handleMqttChoiceKeydown", self.component)
        self.assertIn(".mqtt-choice-option.selected", self.component)
        self.assertIn(".mqtt-choice-option:focus-visible", self.component)
        # A choice group directly in a section must not run past the card.
        self.assertIn(".modern-section-body > .mqtt-choice-group { width: auto;", self.component)

    def test_tag_reader_choices_stack_and_cache_version_is_bumped(self):
        self.assertIn(".mqtt-choice-group.columns-3 { grid-template-columns: 1fr; }", self.component)
        self.assertIn('mqtt_manager.js?v=40', self.panel)


if __name__ == "__main__":
    unittest.main()
