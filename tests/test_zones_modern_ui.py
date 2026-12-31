"""Static regression checks for the modern Zones configuration surface."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
ZONES = (ROOT / "www/home_alarm/components/zones.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")


class ZonesModernUiTests(unittest.TestCase):
    def test_feature_header_summary_and_zone_cards_are_present(self):
        for marker in (
            'class="feature-header"',
            'class="summary-strip"',
            'class="modern-zone',
            'class="zone-detail"',
            "unassigned-panel",
            'class="empty-state"',
        ):
            self.assertIn(marker, ZONES)

    def test_zone_details_derive_sensor_and_mode_context(self):
        for marker in (
            "_renderModernSensor",
            "_renderModeImpact",
            "formatModeLabel",
            "formatSensorSource",
            "formatSensorType",
            "_zoneImpact",
        ):
            self.assertIn(marker, ZONES)
        self.assertIn('(mode.trigger_type ?? "instant") === "entry"', ZONES)
        self.assertNotIn('mode.trigger_type === "entry_delay"', ZONES)
        self.assertIn("Mode impact is temporarily unavailable", ZONES)

    def test_expand_controls_are_accessible_and_local_only(self):
        self.assertIn("aria-expanded=", ZONES)
        self.assertIn("aria-controls=", ZONES)
        self.assertIn("this._expanded", ZONES)
        self.assertNotIn('this._openEdit("_unassigned")', ZONES)

    def test_responsive_layout_guards_against_horizontal_overflow(self):
        self.assertIn("min-width: 0", ZONES)
        self.assertIn("overflow-x: hidden", ZONES)
        self.assertIn("@media (max-width: 760px)", ZONES)
        self.assertIn("overflow-wrap: anywhere", ZONES)

    def test_existing_storage_contract_is_preserved(self):
        self.assertIn('this._dispatch("zones", { [zoneKey]:', ZONES)
        self.assertIn('this._dispatch("zones", { [editedKey]:', ZONES)
        self.assertIn('this._dispatch("zones_delete"', ZONES)
        self.assertIn('case "zones":', PANEL)
        self.assertIn('elif section == "zones_delete":', API)
        self.assertIn("storage.delete_zone(zone_key)", API)
        self.assertNotIn("window.location.reload", ZONES)

    def test_new_overlaps_are_confirmed_without_stealing_membership(self):
        self.assertIn("_buildOverlapReview", ZONES)
        self.assertIn("_renderOverlapReview", ZONES)
        self.assertIn('t("zones.alsoBelongsTo"', ZONES)
        self.assertNotIn("Remove newly claimed sensors", ZONES)
        self.assertNotIn("filter(s => !newSensors.includes(s))", ZONES)

    def test_existing_overlap_does_not_prompt_on_unrelated_edit(self):
        self.assertIn("if (previous.has(sensorId)) return [];", ZONES)

    def test_delay_conflict_blocks_overlap_confirmation(self):
        self.assertIn("_effectiveDelay", ZONES)
        self.assertIn("delayConflictTitle", ZONES)
        self.assertIn("review.conflicts.length > 0", ZONES)

    def test_zone_save_path_enforces_shared_delay_validation(self):
        zone_validation = API.split('if section == "zones":', 1)[1].split(
            'if section == "ui":', 1
        )[0]
        self.assertIn(
            "zone_overlap_delay_conflicts(candidate_zones, candidate_modes)",
            zone_validation,
        )
        self.assertIn("_zone_overlap_conflict_error", zone_validation)
        self.assertIn("reserved_zone_membership_conflict", zone_validation)

    def test_cache_versions_cover_the_new_surface(self):
        self.assertIn('components/zones.js?v=49', PANEL)

    def test_dialog_saves_close_immediately_and_reopen_on_failure(self):
        self.assertIn("flushNow: true", ZONES)
        self.assertEqual(3, ZONES.count("submitDialogMutation({"))
        self.assertEqual(2, ZONES.count("close: () => { this._closeDialog(); }"))
        self.assertIn("close: () => { this._closeDelete(); }", ZONES)
        close = ZONES.split("  _closeDialog() {", 1)[1].split("  _openDelete(", 1)[0]
        self.assertIn("this._saving = false", close)
        delete_close = ZONES.split("  _closeDelete() {", 1)[1].split("  _patchForm(", 1)[0]
        self.assertIn("this._saving = false", delete_close)
        self.assertEqual(3, ZONES.count("this._saveFailed();"))
        self.assertIn('this._error = t("errors.saveFailed")', ZONES)
        self.assertNotIn("onSuccess: () => this._closeDialog()", ZONES)
        self.assertNotIn('this._dispatch("zones", updates);\\n    this._closeDialog();', ZONES)


if __name__ == "__main__":
    unittest.main()
