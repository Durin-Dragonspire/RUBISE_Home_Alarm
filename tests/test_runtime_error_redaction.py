"""Regression coverage for runtime exception redaction at public boundaries."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class RuntimeErrorRedactionTests(unittest.TestCase):
    def test_automation_results_never_persist_raw_exception_text(self):
        for relative in ("recipe_engine.py", "smart_arm_triggers.py"):
            source = (ROOT / relative).read_text(encoding="utf-8")
            with self.subTest(relative=relative):
                self.assertNotIn('"message": str(exc)', source)
                self.assertIn('"error_type": type(exc).__name__', source)

    def test_action_tests_and_rf_diagnostics_are_reason_coded(self):
        capabilities = (ROOT / "device_capabilities.py").read_text(encoding="utf-8")
        rf_views = (ROOT / "rf_bridge" / "views.py").read_text(encoding="utf-8")
        self.assertNotIn('"errors": [str(exc)', capabilities)
        self.assertIn('"errors": ["service_call_failed"]', capabilities)
        self.assertNotIn('"exception": repr(err)', rf_views)
        self.assertIn('"error_type": type(err).__name__', rf_views)

    def test_transport_failures_do_not_persist_or_log_raw_exception_text(self):
        mqtt = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        esphome = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")

        self.assertNotIn("self._last_error = str(exc)", mqtt)
        self.assertIn("_mqtt_failure_code(\"publish\", exc)", mqtt)
        self.assertNotIn("MQTT publish failed for topic %s: %s", mqtt)
        self.assertNotIn("exc_info=(type(error), error, error.__traceback__)", mqtt)
        self.assertNotIn("callback for topic %s", mqtt)
        self.assertNotIn("plain notification was already sent. actions=%s error=%s: %s", notifications)
        self.assertNotIn("failed to send notification to %s (%s): %s", notifications)
        self.assertNotIn('last_error_message"] = safe_error', esphome)
        self.assertIn('health["last_error_reason"] = failure_reason', esphome)
        escalation = (ROOT / "escalation_manager.py").read_text(encoding="utf-8")
        self.assertNotIn("escalation task failed for %s: %s", escalation)

    def test_esphome_failure_reasons_are_bounded_codes(self):
        source = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn('return "action_not_subscribed"', source)
        self.assertIn('return "device_unavailable"', source)
        self.assertIn('return "service_call_failed"', source)

    def test_alarm_card_setup_never_returns_raw_storage_exceptions(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("def _smart_card_failure", source)
        self.assertNotIn('"status": "manual_required", "message": str(exc)', source)
        self.assertNotIn('"status": "not_supported", "message": str(exc)', source)
        self.assertNotIn('"status": "not_supported", "warnings": [str(exc)]', source)

    def test_optional_system_health_startup_cannot_fail_alarm_setup(self):
        source = (ROOT / "__init__.py").read_text(encoding="utf-8")
        start = source.index("await get_system_health_registry(hass).async_start")
        surrounding = source[max(0, start - 80):start + 700]
        self.assertIn("except asyncio.CancelledError", surrounding)
        self.assertIn("optional system health startup failed error_type=%s", surrounding)


if __name__ == "__main__":
    unittest.main()
