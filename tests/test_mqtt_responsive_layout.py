from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MQTT_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "mqtt_manager.js"
PANEL_COMPONENT = ROOT / "www" / "home_alarm" / "panel.js"


class MQTTResponsiveLayoutTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.component = MQTT_COMPONENT.read_text(encoding="utf-8")
        cls.panel = PANEL_COMPONENT.read_text(encoding="utf-8")

    def test_tabs_wrap_without_horizontal_scrolling(self):
        nav_start = self.component.index(".section-nav {")
        nav_end = self.component.index("}", nav_start)
        nav_css = self.component[nav_start:nav_end]
        self.assertIn("flex-wrap: wrap", nav_css)
        self.assertNotIn("overflow-x", nav_css)
        self.assertIn('@media (max-width: 760px)', self.component)
        self.assertIn('@media (max-width: 420px)', self.component)
        self.assertIn('role="tablist"', self.component)
        self.assertIn('role="tab"', self.component)

    def test_overview_uses_four_two_one_column_breakpoints(self):
        self.assertIn("grid-template-columns: repeat(4, minmax(0, 1fr))", self.component)
        self.assertIn(".overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }", self.component)
        self.assertIn(".overview-grid { grid-template-columns: 1fr; }", self.component)

    def test_controls_and_diagnostics_reflow(self):
        self.assertNotIn("minmax(320px, 1.2fr)", self.component)
        self.assertIn("@media (max-width: 900px)", self.component)
        self.assertIn(".diag-payload { grid-template-columns: 1fr; }", self.component)
        self.assertIn(".diag-trace { grid-template-columns: 1fr;", self.component)
        self.assertNotIn("overflow-x: auto", self.component)

    def test_long_topics_and_code_wrap(self):
        self.assertIn("overflow-wrap: anywhere", self.component)
        self.assertIn("word-break: break-word", self.component)
        self.assertIn("white-space: pre-wrap", self.component)

    def test_cache_version_is_bumped(self):
        self.assertIn('mqtt_manager.js?v=40', self.panel)


if __name__ == "__main__":
    unittest.main()
