"""Static regression coverage for the modern Sensors surface."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SENSORS = (ROOT / "www/home_alarm/components/sensors.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")


class SensorsModernUiTests(unittest.TestCase):
    def test_header_summary_search_and_filters_are_present(self):
        for marker in (
            'class="feature-header"',
            'class="summary-strip"',
            'class="sensor-tools"',
            'type="search"',
            "_sensorSearch",
            "_sourceFilter",
            "_statusFilter",
        ):
            self.assertIn(marker, SENSORS)

    def test_system_zone_sensors_are_not_counted_as_unassigned(self):
        # Alert-only and SOS sensors sit in hidden system zones, which the
        # Zones tab does not count as unassigned; the Sensors tab must agree.
        zone = SENSORS[SENSORS.index("  _sensorZone(sensorId) {"):SENSORS.index("  _modeLabelsForSensor(")]
        self.assertIn("isHiddenZone(key, zone)", zone)
        self.assertIn("label: formatZoneLabel(systemKey, systemZone, this.t)", zone)
        self.assertIn("system: true", zone)
        health = SENSORS[SENSORS.index("  _sensorHealth(sensor"):SENSORS.index("  _sensorSearchValue(")]
        self.assertIn("const unassigned = zone.memberships.length === 0 && !zone.system;", health)

    def test_source_groups_use_the_canonical_classifier(self):
        self.assertIn("classifyManagedSensorSource", SENSORS)
        for source in (
            "integrated_rf_bridge",
            "mqtt",
            "ha_entity",
            "camera",
            "custom",
            "unmanaged",
            "event_mappings",
        ):
            self.assertIn(source, SENSORS)
        self.assertIn("_renderModernManagedGroup", SENSORS)

    def test_cards_expose_read_only_context_and_accessible_expansion(self):
        for marker in (
            "_renderModernSensorCard",
            "_sensorHealth",
            "_modeLabelsForSensor",
            "aria-expanded=",
            "sensors.modern.details.identity",
            "sensors.modern.details.sourceBinding",
            "sensors.modern.details.zoneModes",
        ):
            self.assertIn(marker, SENSORS)

    def test_existing_management_handlers_remain_reachable(self):
        for handler in (
            "_openEdit(sensor)",
            "_openInject(sensor)",
            "_openResetStats(sensor)",
            "_openClearHistory(sensor)",
            "_openDelete(sensor)",
            "_openPromote(id, stat",
            "_openEditExtSource(source)",
            "_deleteExtSource(source)",
        ):
            self.assertIn(handler, SENSORS)

    def test_modern_view_replaces_only_the_legacy_presentation(self):
        render = SENSORS[SENSORS.index("  render() {"):]
        self.assertIn("this._renderModernSensorManager()", render)
        self.assertNotIn("this._renderSensorList()", render)
        self.assertNotIn("this._renderUnmanaged()", render)
        self.assertNotIn("this._renderExtSourcesSection()", render)

    def test_layout_is_responsive_without_horizontal_scrolling(self):
        self.assertIn("overflow-x: clip", SENSORS)
        self.assertIn("overflow-wrap: anywhere", SENSORS)
        self.assertIn("@media (max-width: 700px)", SENSORS)
        self.assertIn("@media (max-width: 480px)", SENSORS)
        self.assertNotIn("overflow-x: auto", SENSORS)

    def test_cache_versions_cover_the_new_surface(self):
        self.assertIn('sensors.js?v=113', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)

    def test_manual_injection_acknowledges_scheduling_without_waiting_for_pipeline(self):
        self.assertIn('"status": "accepted"', API)
        self.assertIn('creator(coroutine)', API)
        self.assertNotIn(
            'await alarm_entity._process_normalized_sensor_event(payload)\n'
            '        return _no_cache_json({"result": "ok"})',
            API,
        )
        self.assertIn('result?.status !== "accepted"', SENSORS)
        self.assertIn('this._notifyToast(t("sensors.actions.injectAccepted"', SENSORS)

    def test_camera_split_waits_for_refreshed_channel_ownership(self):
        split = SENSORS[SENSORS.index("  async _splitCameraChannel("):
                        SENSORS.index("  _renderModernSensorCard(")]
        self.assertIn('this.hass.callApi("GET", "home_alarm/cameras")', split)
        self.assertIn("if (persisted !== owner)", split)
        self.assertLess(split.index("if (persisted !== owner)"), split.index("this._notifyToast("))


if __name__ == "__main__":
    unittest.main()
