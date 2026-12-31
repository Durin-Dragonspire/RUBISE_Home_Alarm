from __future__ import annotations

import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
SENSORS = (COMPONENTS / "sensors.js").read_text(encoding="utf-8")
HELP = (COMPONENTS / "context_help_dialog.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class SensorsContextualHelpUiTests(unittest.TestCase):
    def test_header_help_and_source_links_open_shared_dialog(self):
        self.assertIn('import "./context_help_dialog.js?v=16"', SENSORS)
        self.assertIn('import "./context_help_button.js?v=6"', SENSORS)
        self.assertIn('class="feature-header"', SENSORS)
        self.assertIn('label=${t("sensors.help.openAria")}', SENSORS)
        self.assertIn('section="sensors"', SENSORS)
        self.assertIn('.initialTopic=${this._helpTopic}', SENSORS)
        for topic in ("rf", "mqtt", "ha", "custom", "unmanaged", "externalEvents"):
            self.assertIn(f'_helpLink("{topic}"', SENSORS)

    def test_complete_sensors_reference_is_registered(self):
        required = (
            "overview", "pipeline", "identity", "sources", "controls", "states",
            "rf", "mqtt", "ha", "custom", "unmanaged", "externalEvents",
            "zonesModes", "alerts", "sosRecipes", "history", "testing", "useCases",
            "bestPractices", "edgeCases", "troubleshooting", "security",
        )
        for section in required:
            self.assertIn(f'"{section}"', HELP)
            self.assertIn(f'"{section}": {{', ENGLISH)

    def test_snapshot_is_safe_and_derived_from_loaded_config(self):
        for needle in (
            "sensor_manager?.sensors", "sensor_stats", "external_event_sources",
            "help.sensors.snapshot.managed", "help.sensors.snapshot.enabled",
            "help.sensors.snapshot.alertOnly", "help.sensors.snapshot.unassigned",
            "help.sensors.snapshot.unmanaged", "help.sensors.snapshot.externalMappings",
        ):
            self.assertIn(needle, SENSORS if not needle.startswith("help.") else HELP)
        self.assertNotIn("callApi", SENSORS[SENSORS.index("_helpContext()") : SENSORS.index("_defaultBindingForm")])

    def test_source_ownership_and_runtime_boundaries_are_documented(self):
        for copy in (
            "The source sections are views over the same managed records, not separate sensor databases.",
            "RF Bridge owns pairing and radio metadata",
            "Text mappings are exact and case-sensitive by default.",
            "Retained security messages are rejected by default",
            "The hidden alert-only zone keeps a sensor available to Sensor Alerts",
            "Manual injection is an operational test and can trigger the alarm",
            "Deleting and recreating an ID represents a new sensor instance",
        ):
            self.assertIn(copy, ENGLISH)

    def test_related_navigation_covers_owners_and_policy_pages(self):
        for needle in (
            'tab: "devices", section: "inputs"', 'tab: "rf_bridge"',
            'tab: "mqtt_manager", section: "sensors"',
            'tab: "mqtt_manager", section: "diagnostics"',
            'tab: "zones"', 'tab: "modes"', 'tab: "sensor_alerts"',
            'tab: "sos"', 'tab: "recipes", section: "smart_arm"',
            'path: "/alarm-history"',
        ):
            self.assertIn(needle, HELP)

    def test_dialog_remains_accessible_responsive_and_save_safe(self):
        for needle in (
            'role="dialog"', 'aria-modal="true"', 'event.key === "Escape"',
            "overflow-y: auto", "overflow-x: hidden", "@media (max-width: 720px)",
        ):
            self.assertIn(needle, HELP)
        self.assertIn('window.scrollTo({ top: scrollY, behavior: "auto" })', SENSORS)
        self.assertIn("target?.focus?.()", SENSORS)
        self.assertNotIn("background settings saves", ENGLISH)
        sensor_docs = private("docs/panels/sensors.md").read_text(encoding="utf-8")
        self.assertIn("does not submit or delay configuration edits", sensor_docs)

    def test_cache_versions_and_documentation_are_current(self):
        self.assertIn('sensors.js?v=113', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)
        for path in (
            "docs/panels/sensors.md",
            "docs/manual.md",
            "docs/troubleshooting.md",
        ):
            source = private(path).read_text(encoding="utf-8")
            self.assertIn("Sensors", source)
            self.assertIn("Help", source)


if __name__ == "__main__":
    unittest.main()
