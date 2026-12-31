from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class TimeWiringContractTests(unittest.TestCase):
    def test_alarm_card_passes_ha_timezone_to_all_clock_formatters(self):
        source = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        self.assertGreaterEqual(source.count("timeZone: this.hass?.config?.time_zone"), 2)

    def test_sensor_alert_day_boundaries_use_ha_timezone(self):
        source = (ROOT / "www/home_alarm/components/sensor_alerts.js").read_text(encoding="utf-8")
        formatter = source.split("_formatRecentAlertTime(value)", 1)[1].split(
            "_defaultSettings()", 1
        )[0]
        self.assertIn("this.hass?.config?.time_zone", formatter)
        self.assertIn("formatLocalDate", formatter)
        self.assertNotIn("getFullYear()", formatter)

    def test_removed_device_timestamp_does_not_use_browser_default_timezone(self):
        source = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        row = source.split("const removedAt =", 1)[1].split("return html", 1)[0]
        self.assertIn("formatDateTime", row)
        self.assertIn("this.hass?.config?.time_zone", row)
        self.assertNotIn("toLocaleString", row)

    def test_notification_delivery_injects_ha_timezone_and_clock_preference(self):
        source = (ROOT / "notifications.py").read_text(encoding="utf-8")
        block = source.split("delivery_context = dict(context or {})", 1)[1].split(
            "if mode_override is None:", 1
        )[0]
        self.assertIn('getattr(getattr(hass, "config", None), "time_zone"', block)
        self.assertIn('"clock_format"', block)
        self.assertIn('"time",', block)

    def test_state_checker_uses_resolved_clock_format(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        display = source.split("def _state_checker_display_section", 1)[1].split(
            "def _generate_state_checker_yaml", 1
        )[0]
        generator = source.split("def _generate_state_checker_yaml", 1)[1].split(
            "def _generate_alarm_panel_yaml", 1
        )[0]
        self.assertIn("$clock_strftime", display)
        self.assertIn("_alarm_panel_clock_strftime(config)", display)
        self.assertIn("_resolve_alarm_panel_clock_format", generator)

    def test_persisted_alarm_and_smart_arm_runtime_use_canonical_utc_parser(self):
        alarm = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        smart_arm = (ROOT / "smart_arm_triggers.py").read_text(encoding="utf-8")
        self.assertIn("next_dt = parse_utc_timestamp(next_ts)", alarm)
        self.assertIn("_prior_dt = parse_utc_timestamp(_prior_last_seen)", alarm)
        self.assertNotIn("parse_datetime(", smart_arm)
        self.assertGreaterEqual(smart_arm.count("parse_utc_timestamp("), 10)


if __name__ == "__main__":
    unittest.main()
