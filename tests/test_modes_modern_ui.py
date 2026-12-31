"""Static regression checks for the modern Modes configuration surface."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MODES = (ROOT / "www/home_alarm/components/modes.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
CONST = (ROOT / "const.py").read_text(encoding="utf-8")
STORAGE = (ROOT / "storage.py").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")


class ModesModernUiTests(unittest.TestCase):
    def test_feature_header_summary_and_expandable_cards_are_present(self):
        for marker in (
            'class="feature-header"',
            'class="summary-strip"',
            'class="mode-card',
            'class="modern-card-head"',
            'class="modern-mode-detail"',
            'class="editor-section"',
        ):
            self.assertIn(marker, MODES)

    def test_collapsed_cards_keep_comparison_and_direct_enable_controls(self):
        for marker in (
            "_modeIcon",
            "_delaySummary(modeData)",
            "formatTriggerType",
            't("modes.card.zoneCount"',
            '<ha-switch',
            't("common.edit")',
        ):
            self.assertIn(marker, MODES)
        self.assertNotIn(".disabled-overlay", MODES)

    def test_expansion_is_accessible_and_local_only(self):
        self.assertIn("this._expanded", MODES)
        self.assertIn("aria-expanded=", MODES)
        self.assertIn("aria-controls=", MODES)
        toggle = MODES.split("_toggleExpanded(key)", 1)[1].split("_getModeData", 1)[0]
        self.assertNotIn("config-update", toggle)

    def test_existing_mode_storage_contract_is_preserved(self):
        for marker in (
            'detail: { section: "modes", data: { [key]: patch }, reload: false }',
            "zone_trigger_delays",
            "excluded_sensors",
            'trigger_type: event.target.value',
            'label_source: "translated_default"',
            "notification_severity",
        ):
            self.assertIn(marker, MODES)
        self.assertIn('if (num === 0) return "instant"', MODES)
        self.assertIn('if (isNaN(num) || num < 0) return "default"', MODES)
        self.assertIn("Math.max(-1, Math.min(3600, num))", MODES)

    def test_alarm_notification_severity_is_visible_and_editable(self):
        for marker in (
            't("modes.notificationSeverity.label")',
            't("modes.notificationSeverity.description")',
            't("modes.notificationSeverity.cardSummary"',
            '["device_default", "info", "warning", "critical", "emergency"]',
            '<option value=${value}',
        ):
            self.assertIn(marker, MODES)

    def test_alarm_notification_severity_storage_and_api_contract(self):
        for value in (
            '"device_default"',
            '"info"',
            '"warning"',
            '"critical"',
            '"emergency"',
        ):
            self.assertIn(value, CONST)
        self.assertIn(
            '_m.setdefault("notification_severity", "device_default")',
            STORAGE,
        )
        self.assertIn('"notification_severity": "device_default"', STORAGE)
        self.assertIn('"notification_severity"', API)
        self.assertIn("MODE_NOTIFICATION_SEVERITIES", API)
        self.assertIn("notification severity must be one of", API)

    def test_protection_exceptions_and_impact_are_derived(self):
        for marker in (
            "_zoneSensorIds",
            "_activeSensorIds",
            "_sensorGroups",
            "_modeImpact",
            "redundantException",
            "potentiallyProtected",
            "includesUnassigned",
        ):
            self.assertIn(marker, MODES)

    def test_responsive_layout_prevents_horizontal_overflow(self):
        self.assertIn("overflow-x: hidden", MODES)
        self.assertIn("min-width: 0", MODES)
        self.assertIn("@media (max-width: 760px)", MODES)
        self.assertIn("overflow-wrap: anywhere", MODES)

    def test_cache_version_covers_modern_modes(self):
        self.assertIn('components/modes.js?v=55', PANEL)

    def test_completed_mode_edits_dispatch_immediately_without_local_save_state(self):
        patch = MODES.split("_patchMode(key, patch)", 1)[1].split(
            "_allZoneKeys()", 1
        )[0]
        self.assertIn('new CustomEvent("config-update"', patch)
        self.assertNotIn("setTimeout", patch)
        self.assertNotIn("flushPendingChanges", MODES)
        self.assertNotIn("_timers", MODES)
        self.assertNotIn("_patches", MODES)

    def test_backend_uses_strict_integral_delay_parser(self):
        self.assertIn("def _parse_integral_config_value", API)
        self.assertIn("mode_data.get(field),", API)
        self.assertIn("delay,", API)

    def test_mode_save_path_enforces_shared_delay_validation(self):
        mode_validation = API.split('if section == "modes":', 1)[1].split(
            'if section == "zones":', 1
        )[0]
        self.assertIn(
            "zone_overlap_delay_conflicts(candidate_zones, candidate_modes)",
            mode_validation,
        )
        self.assertIn("_zone_overlap_conflict_error", mode_validation)


if __name__ == "__main__":
    unittest.main()
