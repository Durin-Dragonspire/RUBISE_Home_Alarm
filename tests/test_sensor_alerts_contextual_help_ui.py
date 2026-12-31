from __future__ import annotations

import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
HELP = (COMPONENTS / "context_help_dialog.js").read_text(encoding="utf-8")
SENSOR_ALERTS = (COMPONENTS / "sensor_alerts.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class SensorAlertsContextualHelpUiTests(unittest.TestCase):
    def test_help_is_an_action_beside_existing_tabs(self):
        self.assertIn('import "./context_help_dialog.js?v=16"', SENSOR_ALERTS)
        self.assertIn('import "./context_help_button.js?v=6"', SENSOR_ALERTS)
        self.assertIn('label=${this._t("help.sensorAlerts.openAria")}', SENSOR_ALERTS)
        self.assertIn('section="sensorAlerts"', SENSOR_ALERTS)
        self.assertIn('.context=${this._status}', SENSOR_ALERTS)
        self.assertNotIn('this._activeTab = "help"', SENSOR_ALERTS)

    def test_close_restores_scroll_and_focus(self):
        self.assertIn('this._helpScrollY = window.scrollY', SENSOR_ALERTS)
        self.assertIn('window.scrollTo({ top: scrollY, behavior: "auto" })', SENSOR_ALERTS)
        self.assertIn('this._helpTrigger?.focus?.()', SENSOR_ALERTS)
        self.assertIn('event.key === "Escape"', HELP)

    def test_all_required_sections_are_registered(self):
        required = (
            "overview", "comparison", "sources", "creating", "targets",
            "schedules", "cooldown", "alertOnly", "recent", "settings",
            "events", "tutorials", "uses", "edgeCases", "testing",
            "troubleshooting", "limits",
        )
        for section in required:
            self.assertIn(f'"{section}"', HELP)
            self.assertIn(f'"{section}": {{', ENGLISH)

    def test_dialog_is_responsive_and_autosave_detectable(self):
        for needle in (
            'role="dialog"',
            'aria-modal="true"',
            "width: min(960px, calc(100vw - 48px))",
            "overflow-y: auto",
            "overflow-x: hidden",
            "@media (max-width: 720px)",
        ):
            self.assertIn(needle, HELP)
        self.assertIn("[role='dialog']", PANEL)

    def test_backend_sensitive_help_copy_is_locked_against_drift(self):
        for text in (
            "inactive value to the configured active value",
            "per rule and per triggering source",
            "selected day is the start day",
            "falls back safely to UTC",
            "Clearing Recent alerts does not reset rule cooldown",
            "rubise_home_alarm_sensor_alert",
            "threshold or template binary sensor",
        ):
            self.assertIn(text, ENGLISH)

    def test_current_source_schedule_and_setting_contract_is_documented(self):
        for text in (
            "Managed sensor",
            "Home Assistant binary sensor",
            "Zone",
            "Always",
            "Scheduled",
            "Disabled",
            "default group",
            "severity",
            "cooldown",
            "automatic Home Assistant time",
            "retention",
            "maximum entries",
        ):
            self.assertIn(text.lower(), ENGLISH.lower())

    def test_alert_only_and_test_boundaries_are_explicit(self):
        self.assertIn("managed sensor rules", ENGLISH)
        self.assertIn("does not apply to Home Assistant binary sensor rules", ENGLISH)
        self.assertIn("without simulating a sensor state change", ENGLISH)
        self.assertIn("never arm, disarm, start Entry Delay", ENGLISH)

    def test_related_navigation_supports_local_and_notification_sections(self):
        for local in ("rules", "active", "settings"):
            self.assertIn(f'local: "{local}"', HELP)
        self.assertIn('section: "history"', HELP)
        self.assertIn('section: "messageEditor"', HELP)
        self.assertIn('new CustomEvent("context-help-local"', HELP)
        self.assertIn('tabId === "notifications" && requestedSection', PANEL)

    def test_live_summary_and_cache_versions_are_present(self):
        for needle in (
            "context?.rules",
            "context?.recent_alerts",
            "default_severity",
            "help.sensorAlerts.snapshot.scheduled",
            "help.sensorAlerts.snapshot.disabled",
        ):
            self.assertIn(needle, HELP)
        self.assertIn('sensor_alerts.js?v=63', PANEL)

    def test_admin_rule_mutations_use_transactional_config_coordinator(self):
        self.assertNotIn('home_alarm/sensor_alerts/rule', SENSOR_ALERTS)
        self.assertIn('data: { action: "delete_rule", id: rule.id }', SENSOR_ALERTS)
        self.assertIn('const data = { action: "upsert_rule", rule }', SENSOR_ALERTS)
        self.assertGreaterEqual(SENSOR_ALERTS.count("command: true"), 2)
        self.assertIn('panel.js?v=493', PANEL_PY)

    def test_documentation_covers_contextual_help(self):
        for path in (
            "docs/panels/sensor-alerts.md",
            "docs/manual.md",
        ):
            source = private(path).read_text(encoding="utf-8")
            self.assertIn("Sensor Alert", source)
            self.assertIn("Help", source)


if __name__ == "__main__":
    unittest.main()
