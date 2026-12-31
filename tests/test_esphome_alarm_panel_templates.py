from __future__ import annotations

import ast
import re
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
MANAGER_SOURCE = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
BUILDER_SOURCE = (ROOT / "www" / "home_alarm" / "components" / "esphome_builder.js").read_text(encoding="utf-8")


def _literal_module_value(source: str, name: str):
    module = ast.parse(source)
    for node in module.body:
        if isinstance(node, ast.Assign):
            targets = node.targets
        elif isinstance(node, ast.AnnAssign):
            targets = [node.target]
        else:
            continue
        if any(isinstance(target, ast.Name) and target.id == name for target in targets):
            return ast.literal_eval(node.value)
    raise AssertionError(f"{name} was not found")


def _slice_between(source: str, start: str, end: str) -> str:
    start_index = source.index(start)
    end_index = source.index(end, start_index)
    return source[start_index:end_index]


class ESPHomeAlarmPanelTemplateTests(unittest.TestCase):
    def test_incoming_services_verify_user_origin_before_firing_intents(self):
        incoming = _slice_between(
            MANAGER_SOURCE,
            "    async def _handle_incoming(",
            "    async def _handle_control_intent(",
        )
        authorization = incoming.index("async_require_trusted_service_caller")
        event_fire = incoming.index('self.hass.bus.async_fire("home_alarm_esphome_intent"')
        self.assertLess(authorization, event_fire)

    def test_delivery_failures_are_awaited_rate_limited_and_diagnostic(self):
        call_section = _slice_between(
            MANAGER_SOURCE,
            "    async def _call_device_service(",
            "    async def _dispatch_outgoing(",
        )
        self.assertIn("blocking=True", call_section)
        self.assertIn("now_mono - last_log >= 300.0", call_section)
        self.assertIn('health["available"] = False', call_section)
        self.assertIn("suppressed_errors", call_section)
        self.assertIn("def delivery_diagnostics", MANAGER_SOURCE)

    def test_interactive_esphome_actions_wait_briefly_for_ha_registration(self):
        section = _slice_between(
            MANAGER_SOURCE,
            "    async def async_call_managed_device_service(",
            "    def _current_alarm_state_payload(",
        )
        self.assertIn("deadline = time.monotonic() + 2.0", section)
        self.assertIn("await asyncio.sleep(0.1)", section)

    def test_fingerprint_log_override_is_scoped_to_alarm_panel_template(self):
        relay_template = _slice_between(
            API_SOURCE,
            "_RELAY_YAML_TEMPLATE = Template(",
            "def _alarm_panel_display_messages(",
        )
        self.assertNotIn("fingerprint_grow", relay_template)
        alarm_generator = _slice_between(
            API_SOURCE,
            "def _generate_alarm_panel_yaml(",
            "def _generate_esphome_yaml(",
        )
        self.assertIn("fingerprint_grow: $fingerprint_log_level", alarm_generator)
        self.assertIn("level: $global_logger_level", alarm_generator)
        self.assertIn("global_logger_level=generated_logger_level", alarm_generator)

    def test_status_ping_sends_immediate_state_and_policy_snapshots(self):
        incoming = _slice_between(
            MANAGER_SOURCE,
            "    async def _handle_incoming(",
            "    async def _handle_control_intent(",
        )
        status_ping = incoming.split('elif key == "status_ping":', 1)[1]
        self.assertIn('"alarm_state_update"', status_ping)
        self.assertIn("_async_sync_current_security_state(device)", status_ping)
        self.assertIn("_schedule_node_recovery(device)", status_ping)
        self.assertNotIn("append(", status_ping)

    def test_non_relay_connectivity_uses_round_trip_probe_and_state_subscription(self):
        sections = {
            "state_checker": _slice_between(
                API_SOURCE,
                "def _generate_state_checker_yaml(",
                "def _generate_alarm_panel_yaml(",
            ),
            "alarm_panel": _slice_between(
                API_SOURCE,
                "def _generate_alarm_panel_yaml(",
                "def _generate_esphome_yaml(",
            ),
        }

        for role, section in sections.items():
            with self.subTest(role=role):
                connected = _slice_between(
                    section,
                    "  on_client_connected:",
                    "  on_client_disconnected:",
                )
                disconnected = _slice_between(
                    section,
                    "  on_client_disconnected:",
                    "  actions:",
                )
                self.assertIn("state_subscription_only: true", connected)
                self.assertNotIn("ha_down_since_ms", disconnected)
                self.assertIn("state_subscription_only: true", disconnected)
                self.assertIn("_nonrelay_transport_sections(", section)
                self.assertNotIn("HA_RECOVERY_REBOOT_MS", section)

    def test_relay_round_trip_probe_bounds_memory_and_recovery(self):
        relay = _slice_between(
            API_SOURCE,
            "_RELAY_YAML_TEMPLATE = Template(",
            "def _alarm_panel_display_messages(",
        )
        connected = _slice_between(
            relay,
            "  on_client_connected:",
            "  on_client_disconnected:",
        )
        disconnected = _slice_between(
            relay,
            "  on_client_disconnected:",
            "\n$ota_block",
        )
        backlog = _slice_between(
            relay,
            "  # Flush queued RF bursts",
            "  # Daily randomized reboot",
        )

        self.assertIn("min_version: $esphome_min_version", relay)
        self.assertIn("id: rubise_api", relay)
        self.assertIn("reboot_timeout: 0s", relay)
        self.assertIn("max_send_queue: 8", relay)
        wifi = _slice_between(relay, "wifi:", "captive_portal:")
        self.assertIn("reboot_timeout: 0s", wifi)
        self.assertNotIn("status_ping", connected)
        self.assertIn("api.connected:", disconnected)
        self.assertIn("state_subscription_only: true", disconnected)
        self.assertIn("A non-HA API client disconnected", disconnected)
        self.assertIn("state_subscription_only: true", relay)
        self.assertNotIn("ha_connected", relay)
        self.assertNotIn("alarm_state_update", relay)
        self.assertIn("relay_transport_probe", relay)
        self.assertIn("capture_response: false", relay)
        self.assertIn("relay_probe_pending", relay)
        self.assertIn("!id(relay_probe_pending)", relay)
        self.assertIn("PROBE_RESPONSE_TIMEOUT_MS = 30UL * 1000UL", relay)
        self.assertIn("TRANSPORT_RECOVERY_MS = 90UL * 1000UL", relay)
        self.assertIn("WIFI_RECOVERY_MS = 15UL * 60UL * 1000UL", relay)
        self.assertIn("HEALTHY_BACKOFF_RESET_MS = 30UL * 60UL * 1000UL", relay)
        self.assertIn("recovery_backoff_level", relay)

        self.assertIn("MAX_RF_BURST_BYTES = 2048", relay)
        self.assertIn("MAX_PENDING_RF_BURSTS = 4", relay)
        self.assertNotIn("MAX_PENDING_RF_BURSTS = 100", relay)
        self.assertIn("pending_payload_times", relay)
        self.assertIn("MAX_PENDING_AGE_MS = 30UL * 1000UL", backlog)
        self.assertIn("count: 4", backlog)
        self.assertIn("delay: 250ms", backlog)
        self.assertNotIn("for (auto &p : id(pending_payloads))", backlog)

    def test_alarm_panel_declares_command_result_service(self):
        self.assertIn('"command_result"', API_SOURCE)
        self.assertIn('service_key="command_result_v2" if correlated else "command_result"', API_SOURCE)
        self.assertIn('"command_result"', MANAGER_SOURCE)
        self.assertIn('"command_result"', BUILDER_SOURCE)

    def test_alarm_panel_declares_live_command_policy_service(self):
        self.assertIn('"command_policy_update"', MANAGER_SOURCE)
        self.assertIn("- action: command_policy_update", API_SOURCE)
        self.assertIn('"command_policy_update"', BUILDER_SOURCE)
        self.assertIn("action_pin_requirements", (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8"))

    def test_status_ping_sync_uses_normalized_sync_kind(self):
        self.assertIn('"update_kind": "sync"', MANAGER_SOURCE)
        self.assertNotIn("status_sync", MANAGER_SOURCE)

    def test_generated_template_avoids_dead_boolean_branches(self):
        for pattern in (r"if \(0UL > 0\)", r"if \(true &&", r"if \(false &&"):
            self.assertIsNone(re.search(pattern, API_SOURCE))

    def test_alarm_state_service_compiles_with_stringref_and_std_string(self):
        """Keep generated lambdas compatible across ESPHome's string API transition."""
        alarm_panel_generator = _slice_between(
            API_SOURCE,
            "def _generate_alarm_panel_yaml(",
            "def _generate_esphome_yaml(",
        )
        alarm_state_service = _slice_between(
            alarm_panel_generator,
            "    - action: alarm_state_update",
            "    - action: alarm_triggered",
        )

        self.assertIn('? std::string("state_changed")', alarm_state_service)
        self.assertIn(": std::string(update_kind);", alarm_state_service)
        self.assertIn('alarm_state.find("armed") == 0', alarm_state_service)
        self.assertNotIn("update_kind.str()", alarm_state_service)
        self.assertNotIn("alarm_state.rfind", alarm_state_service)

    def test_rfid_and_fingerprint_keep_pending_context_until_ha_result(self):
        rfid_section = _slice_between(
            API_SOURCE,
            "def _shared_rc522_section",
            "def _shared_pn532_section",
        )
        fingerprint_section = _slice_between(
            API_SOURCE,
            "def _shared_fingerprint_section",
            "def _state_checker_active_slots",
        )

        self.assertIn('intent: \\"rfid_tag\\"', rfid_section)
        self.assertIn('intent: "fingerprint_matched"', fingerprint_section)
        self.assertNotIn("id(pending_action).clear();", rfid_section)
        self.assertNotIn("id(pending_action).clear();", fingerprint_section)

    def test_pin_policy_and_clock_format_are_configurable(self):
        for key in ("pin_required_for_arm", "pin_required_for_disarm", "require_confirmation_for_pinless", "clock_format"):
            self.assertIn(key, API_SOURCE)
            self.assertIn(key, BUILDER_SOURCE)
        self.assertIn("_alarm_panel_clock_strftime", API_SOURCE)
        self.assertIn("%I:%M", API_SOURCE)
        self.assertIn("%H:%M", API_SOURCE)

    def test_keypad_dispatch_has_single_send_and_trigger_guards(self):
        self.assertIn("id(command_in_flight)", API_SOURCE)
        self.assertIn("id(pending_action_requires_pin)", API_SOURCE)
        self.assertIn("Press # to send", API_SOURCE)
        self.assertIn('id(current_alarm_state) == "triggered"', API_SOURCE)
        self.assertIn("DISARM FIRST", API_SOURCE)
        self.assertIn("disarm_required_while_triggered", MANAGER_SOURCE)

    def test_status_ping_sends_state_and_policy_sync(self):
        status_handler = _slice_between(MANAGER_SOURCE, 'elif key == "status_ping":', 'elif key == "keypad_intent":')
        self.assertIn('"alarm_state_update"', status_handler)
        self.assertIn("_async_sync_current_security_state(device)", status_handler)
        sync_handler = _slice_between(
            MANAGER_SOURCE,
            "    async def _async_sync_current_security_state(",
            "    @staticmethod\n    def _command_policy_fingerprint(",
        )
        self.assertIn('"command_policy_update"', sync_handler)
        self.assertIn('"alarm_triggered"', sync_handler)
        self.assertIn("_current_sos_payload()", sync_handler)
        self.assertIn("home_alarm_config_changed", MANAGER_SOURCE)

    def test_outgoing_payload_fields_match_generated_service_schemas(self):
        service_fields = _literal_module_value(MANAGER_SOURCE, "_OUTGOING_SERVICE_FIELDS_BY_ROLE")

        relay_alarm_fields = service_fields["relay"]["alarm_state_update"]
        self.assertEqual(
            relay_alarm_fields,
            ("alarm_state", "armed_mode", "phase", "remaining_seconds"),
        )
        self.assertNotIn("update_kind", relay_alarm_fields)
        self.assertNotIn("ts", relay_alarm_fields)

        for role in ("state_checker", "alarm_panel"):
            self.assertEqual(service_fields[role]["pairing_started"], ("expires_in",))
            self.assertEqual(service_fields[role]["pairing_result"], ("result", "sensor_id"))

        self.assertIn("outgoing_payload_for_device", MANAGER_SOURCE)


if __name__ == "__main__":
    unittest.main()
