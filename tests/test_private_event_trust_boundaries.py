from __future__ import annotations

from pathlib import Path
import importlib.util
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class PrivateEventTrustBoundaryTests(unittest.TestCase):
    def test_custom_outputs_cannot_impersonate_trusted_internal_events(self):
        spec = importlib.util.spec_from_file_location(
            "_home_alarm_external_event_contract",
            ROOT / "external_event_contract.py",
        )
        contract = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(contract)

        for event_type in (
            "home_alarm_sos_triggered",
            "home_alarm_esphome_keypad_intent",
            "rf_bridge_sensor",
            "state_changed",
            "tag_scanned",
            "mobile_app_notification_action",
            "html5_notification.clicked",
            "core_config_updated",
        ):
            self.assertFalse(
                contract.custom_output_event_type_is_safe(event_type),
                event_type,
            )
        self.assertTrue(
            contract.custom_output_event_type_is_safe("home_alarm_notification")
        )
        self.assertTrue(contract.custom_output_event_type_is_safe("my_safe_event"))

    def test_recipe_and_notification_dispatch_revalidate_event_boundary(self):
        recipe = (ROOT / "recipe_engine.py").read_text(encoding="utf-8")
        targets = (ROOT / "notification_targets.py").read_text(encoding="utf-8")
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("validate_custom_output_event_type(event_type)", recipe)
        self.assertIn("validate_custom_output_event_type(event_type)", targets)
        self.assertIn("custom_output_event_type_is_safe(event_type)", api)

    def test_rf_compat_has_no_external_ingress_listeners(self):
        source = (ROOT / "rf_bridge" / "compat.py").read_text(encoding="utf-8")
        self.assertNotIn("async_listen", source)
        self.assertNotIn("_on_sensor_event", source)
        self.assertNotIn("_on_low_battery_event", source)
        self.assertIn("output-only", source)

    def test_private_mirrors_reject_user_originated_events(self):
        mqtt = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        listeners = mqtt.split("def _register_event_listeners", 1)[1].split(
            "async def _subscribe_configured_topics", 1
        )[0]
        self.assertIn('getattr(event, "context", None)', listeners)
        self.assertLess(listeners.index("user_id"), listeners.index("_handler(event)"))

        esphome = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn("def _accept_private_event", esphome)
        for method in (
            "_on_config_changed",
            "_on_alarm_state_update",
            "_on_alarm_triggered",
            "_on_sensor_activity",
            "_on_sos_triggered",
            "_on_sos_cleared",
            "_on_pairing_event",
        ):
            body = esphome.split(f"async def {method}", 1)[1].split("async def ", 1)[0]
            self.assertIn("_accept_private_event(event)", body)

    def test_rf_binary_sensor_rejects_user_context(self):
        source = (ROOT / "rf_bridge" / "binary_sensor.py").read_text(encoding="utf-8")
        body = source.split("def handle_sensor_event", 1)[1].split(
            "def handle_sensor_paired", 1
        )[0]
        self.assertIn('getattr(event, "context", None)', body)
        self.assertLess(body.index("user_id"), body.index("event.data"))


if __name__ == "__main__":
    unittest.main()
