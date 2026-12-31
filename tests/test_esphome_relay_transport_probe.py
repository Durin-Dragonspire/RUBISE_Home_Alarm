from __future__ import annotations

import ast
import copy
import time
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

from tests.esphome_manager_contract import manager_contract
from tests.esphome_builder_harness import load_builder_namespace, make_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
MANAGER_PATH = ROOT / "esphome_manager.py"
MANAGER_SOURCE = MANAGER_PATH.read_text(encoding="utf-8")
MANAGER_UI_SOURCE = (
    ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"
).read_text(encoding="utf-8")
STORAGE_PATH = ROOT / "storage.py"


def _class_methods(*names: str) -> dict:
    tree = ast.parse(MANAGER_SOURCE, filename=str(MANAGER_PATH))
    manager = next(
        node
        for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    selected = [
        copy.deepcopy(node)
        for node in manager.body
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
        and node.name in names
    ]
    namespace = {
        "ServiceCall": object,
        **manager_contract(),
        "time": time,
        "HomeAssistantError": RuntimeError,
        "datetime": datetime,
        "timezone": timezone,
        "utcnow": lambda: datetime(2026, 9, 4, tzinfo=timezone.utc),
        "async_require_trusted_service_caller": _trusted,
    }
    module = ast.Module(body=selected, type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(MANAGER_PATH), "exec"), namespace)
    return namespace


def _storage_builder_schema_method():
    tree = ast.parse(STORAGE_PATH.read_text(encoding="utf-8"), filename=str(STORAGE_PATH))
    storage_class = next(
        node
        for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "AlarmStorage"
    )
    method = copy.deepcopy(next(
        node
        for node in storage_class.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "_ensure_esphome_builder_schema"
    ))
    namespace = {
        "copy": copy,
        "utcnow": lambda: datetime(2026, 9, 4, tzinfo=timezone.utc),
    }
    module = ast.Module(body=[method], type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(STORAGE_PATH), "exec"), namespace)
    return namespace["_ensure_esphome_builder_schema"]


async def _trusted(_hass, _call, _action):
    return None


class _Services:
    def __init__(self, available: set[tuple[str, str]]):
        self.available = available

    def has_service(self, domain: str, service: str) -> bool:
        return (domain, service) in self.available


class RelayTransportProbeTests(unittest.IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()
        cls.methods = _class_methods(
            "_record_relay_transport_probe",
            "_handle_relay_transport_probe",
            "_runtime_observation_is_fresh",
            "_resolve_device_connection",
            "async_relay_diagnostics",
        )

    def test_generated_probe_is_bounded_and_not_per_frame(self):
        module = make_module(self.builder, "relay", "Alarm Relay")
        yaml_text, _, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        self.assertIn("RUBISE YAML version: v4", yaml_text)
        self.assertIn("version: \"v4\"", yaml_text)
        self.assertIn("action: home_alarm.alarm_relay_relay_transport_probe", yaml_text)
        self.assertIn("capture_response: false", yaml_text)
        self.assertIn("on_success:", yaml_text)
        self.assertIn("on_error:", yaml_text)
        self.assertIn("!id(relay_probe_pending)", yaml_text)
        self.assertIn("PROBE_RESPONSE_TIMEOUT_MS = 30UL * 1000UL", yaml_text)
        self.assertIn("TRANSPORT_RECOVERY_MS = 90UL * 1000UL", yaml_text)
        self.assertIn("WIFI_RECOVERY_MS = 15UL * 60UL * 1000UL", yaml_text)
        self.assertIn("MAX_PENDING_RF_BURSTS = 4", yaml_text)
        self.assertIn("MAX_PENDING_AGE_MS = 30UL * 1000UL", yaml_text)
        self.assertIn("Dropped stale RF burst while transport was unavailable", yaml_text)
        self.assertIn("delay: 1500ms", yaml_text)
        self.assertIn("connectivity_reboot_reason", yaml_text)
        self.assertIn("connectivity_backoff_incremented", yaml_text)
        self.assertIn("Connectivity recovered before reboot; guarded recovery cancelled", yaml_text)
        persistence_delay = yaml_text.index("      - delay: 1500ms")
        recovery_recheck = yaml_text.index("if (id(connectivity_reboot_reason) == 1)")
        reboot = yaml_text.index("            - button.press: reboot_button", recovery_recheck)
        self.assertLess(persistence_delay, recovery_recheck)
        self.assertLess(recovery_recheck, reboot)
        self.assertIn(
            "if (id(connectivity_backoff_incremented) && id(recovery_backoff_level) > 0)",
            yaml_text,
        )
        self.assertIn("id(rubise_api).is_connected_with_state_subscription()", yaml_text)
        self.assertNotIn("id(rubise_api).is_connected()", yaml_text)
        self.assertNotIn("id(transport_unconfirmed_since_ms) = now;\n            }\n\n            if (\n              id(relay_probe_pending)", yaml_text)
        self.assertNotIn("ha_connected", yaml_text)
        self.assertNotIn("service: alarm_state_update", yaml_text)
        self.assertNotIn("rf_delivery_ack", yaml_text)

        frame_send = yaml_text.split("  - id: send_to_rf_bridge", 1)[1].split(
            "  # One status-only round trip", 1
        )[0]
        self.assertIn("homeassistant.action:", frame_send)
        self.assertNotIn("homeassistant.service:", yaml_text)
        self.assertNotIn("on_success:", frame_send)
        self.assertNotIn("on_error:", frame_send)

        probe_action = yaml_text.split("  - id: run_relay_transport_probe", 1)[1].split(
            "  # Flush queued RF bursts", 1
        )[0]
        application_error = probe_action.split("on_error:", 1)[1]
        self.assertNotIn("guarded_connectivity_reboot", application_error)
        self.assertNotIn("button.press", application_error)

        timeout_block = yaml_text.split("id(relay_probe_pending)\n              &&", 1)[1].split(
            "bool settled", 1
        )[0]
        self.assertNotIn("id(relay_probe_pending) = false", timeout_block)
        self.assertIn("id(relay_probe_state) = 1", timeout_block)

        supervisor = yaml_text.split("  - interval: 1s", 1)[1].split(
            "  - interval: 100ms", 1
        )[0]
        self.assertIn("WIFI_RECOVERY_MS", supervisor)
        self.assertIn("!api_ready", supervisor)
        self.assertIn("id(api_stable_since_ms) = 0", supervisor)
        self.assertNotIn("id(transport_unconfirmed_since_ms) = now;\n            }\n\n            if", supervisor)
        for minutes in (5, 10, 20, 40, 60):
            self.assertIn(f"{minutes}UL * 60UL * 1000UL", supervisor)
        self.assertIn("HEALTHY_BACKOFF_RESET_MS = 30UL * 60UL * 1000UL", supervisor)
        self.assertIn("id(recovery_backoff_level) = 0", supervisor)

    async def test_handler_is_side_effect_free_when_route_is_ready(self):
        device = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
            "ha_device_id": "ha-relay",
        }
        runtime = types.SimpleNamespace(active=True, ingest_handler=lambda *_: None)
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: device
            ),
            hass=types.SimpleNamespace(
                services=_Services({("home_alarm", "alarm_relay_rf_sensor_event")}),
                data={"home_alarm": {"rf_bridge_manager": types.SimpleNamespace(
                    integrated_runtime=runtime
                )}},
            ),
            _registered_services={"alarm_relay_rf_sensor_event"},
            _relay_runtime={},
        )
        fake._record_relay_transport_probe = types.MethodType(
            self.methods["_record_relay_transport_probe"], fake
        )

        await self.methods["_handle_relay_transport_probe"](fake, device, object())

        self.assertEqual("healthy", fake._relay_runtime["relay-1"]["status"])
        self.assertEqual("ready", fake._relay_runtime["relay-1"]["reason"])

    async def test_handler_returns_stable_application_errors(self):
        device = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
        }
        cases = (
            (False, None, "rf_ingress_unavailable"),
            (True, None, "rf_bridge_disabled"),
        )
        for service_ready, runtime, expected in cases:
            with self.subTest(expected=expected):
                services = ({("home_alarm", "alarm_relay_rf_sensor_event")}
                            if service_ready else set())
                fake = types.SimpleNamespace(
                    storage=types.SimpleNamespace(
                        find_managed_esphome_device=lambda _managed_id: device
                    ),
                    hass=types.SimpleNamespace(
                        services=_Services(services),
                        data={"home_alarm": {"rf_bridge_manager": types.SimpleNamespace(
                            integrated_runtime=runtime
                        )}},
                    ),
                    _registered_services=(
                        {"alarm_relay_rf_sensor_event"} if service_ready else set()
                    ),
                    _relay_runtime={},
                )
                fake._record_relay_transport_probe = types.MethodType(
                    self.methods["_record_relay_transport_probe"], fake
                )
                with self.assertRaisesRegex(RuntimeError, expected):
                    await self.methods["_handle_relay_transport_probe"](
                        fake, device, object()
                    )
                self.assertEqual(
                    "application_error", fake._relay_runtime["relay-1"]["status"]
                )
                self.assertEqual(expected, fake._relay_runtime["relay-1"]["reason"])

    async def test_disabled_or_replaced_relay_is_rejected(self):
        captured = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
            "ha_device_id": "old-device",
        }
        current = {**captured, "enabled": False}
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: current
            ),
            hass=types.SimpleNamespace(services=_Services(set()), data={}),
            _registered_services=set(),
            _relay_runtime={},
        )
        fake._record_relay_transport_probe = types.MethodType(
            self.methods["_record_relay_transport_probe"], fake
        )

        with self.assertRaisesRegex(RuntimeError, "relay_inactive"):
            await self.methods["_handle_relay_transport_probe"](
                fake, captured, object()
            )
        self.assertEqual("application_error", fake._relay_runtime["relay-1"]["status"])

    async def test_stale_relay_identity_is_rejected_on_any_boundary_change(self):
        captured = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
            "ha_device_id": "old-device",
            "owner_incarnation_id": "old-owner",
        }
        for patch in (
            {"ha_device_id": None},
            {"owner_incarnation_id": "new-owner"},
            {"esphome_node_name": "replacement_relay"},
        ):
            with self.subTest(patch=patch):
                current = {**captured, **patch}
                fake = types.SimpleNamespace(
                    storage=types.SimpleNamespace(
                        find_managed_esphome_device=lambda _managed_id, row=current: row
                    ),
                    hass=types.SimpleNamespace(services=_Services(set()), data={}),
                    _registered_services=set(),
                    _relay_runtime={},
                )
                fake._record_relay_transport_probe = types.MethodType(
                    self.methods["_record_relay_transport_probe"], fake
                )
                with self.assertRaisesRegex(RuntimeError, "relay_inactive"):
                    await self.methods["_handle_relay_transport_probe"](
                        fake, captured, object()
                    )

    def test_current_relay_profile_has_no_alarm_state_output(self):
        profiles = self.builder["_RELAY_SERVICE_PROFILE"]
        self.assertEqual([], profiles["outgoing"])
        self.assertIn("relay_transport_probe", profiles["incoming"])

    def test_redacted_runtime_probe_result_reaches_relay_diagnostics_drawer(self):
        self.assertIn('payload["relay_transport_diagnostics"]', API_SOURCE)
        self.assertIn("runtime_manager.async_relay_diagnostics", API_SOURCE)
        self.assertIn("_relayTransportRuntime(device)", MANAGER_UI_SOURCE)
        self.assertIn("relayTransport.last_probe_at", MANAGER_UI_SOURCE)
        for forbidden in ("api_key", "password", "payload", "delivery_id"):
            self.assertNotIn(
                f'relayTransport.{forbidden}',
                MANAGER_UI_SOURCE,
            )

    async def test_healthy_probe_overrides_unknown_reboot_button(self):
        now = datetime.now(timezone.utc).isoformat(timespec="seconds")
        device = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
            "entity_ids": ["button.alarm_relay_reboot"],
        }
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                get_esphome_manager=lambda: {"devices": {"relay-1": device}}
            ),
            hass=types.SimpleNamespace(
                states=types.SimpleNamespace(
                    get=lambda _entity_id: types.SimpleNamespace(state="unknown")
                ),
                services=_Services({("home_alarm", "alarm_relay_rf_sensor_event")}),
            ),
            _registered_services={"alarm_relay_rf_sensor_event"},
            _inbound_activity={},
            _observed_firmware=lambda _device: {
                "project_name": "rubise.home_alarm_relay",
                "project_version": "v4",
                "esphome_version": "2026.12.2",
            },
        )
        fake.delivery_diagnostics = lambda: {
            "relay_transports": {
                "relay-1": {
                    "status": "healthy",
                    "reason": "ready",
                    "last_probe_at": now,
                }
            }
        }
        fake._runtime_observation_is_fresh = self.methods[
            "_runtime_observation_is_fresh"
        ]
        fake._resolve_device_connection = types.MethodType(
            self.methods["_resolve_device_connection"], fake
        )
        fake._esphome_ha_action_permission = lambda _device: {
            "status": "enabled",
            "allowed": True,
            "entry_state": "loaded",
            "entry_id": "entry-1",
        }

        diagnostics = await self.methods["async_relay_diagnostics"](
            fake,
            expected_generator_version="v4",
        )

        row = diagnostics["relay-1"]
        self.assertEqual("online", row["connection_state"])
        self.assertEqual("relay_transport_probe", row["connection_evidence"])
        self.assertEqual("compatible", row["firmware_status"])
        self.assertTrue(row["action_registered"])

    async def test_stale_probe_and_unknown_button_are_transport_unconfirmed(self):
        device = {
            "managed_id": "relay-1",
            "role": "relay",
            "enabled": True,
            "esphome_node_name": "alarm_relay",
            "entity_ids": ["button.alarm_relay_reboot"],
        }
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                get_esphome_manager=lambda: {"devices": {"relay-1": device}}
            ),
            hass=types.SimpleNamespace(
                states=types.SimpleNamespace(
                    get=lambda _entity_id: types.SimpleNamespace(state="unknown")
                ),
                services=_Services(set()),
            ),
            _registered_services=set(),
            _inbound_activity={},
            _observed_firmware=lambda _device: {},
        )
        fake.delivery_diagnostics = lambda: {
            "relay_transports": {
                "relay-1": {
                    "status": "healthy",
                    "reason": "ready",
                    "last_probe_at": "2020-01-01T00:00:00+00:00",
                }
            }
        }
        fake._runtime_observation_is_fresh = self.methods[
            "_runtime_observation_is_fresh"
        ]
        fake._resolve_device_connection = types.MethodType(
            self.methods["_resolve_device_connection"], fake
        )
        fake._esphome_ha_action_permission = lambda _device: {
            "status": "enabled",
            "allowed": True,
            "entry_state": "loaded",
        }

        diagnostics = await self.methods["async_relay_diagnostics"](
            fake,
            expected_generator_version="v4",
        )

        row = diagnostics["relay-1"]
        self.assertEqual("transport_unconfirmed", row["connection_state"])
        self.assertEqual(
            "stale_relay_transport_probe",
            row["connection_evidence"],
        )
        self.assertEqual("unknown", row["firmware_status"])

    def test_frontend_keeps_server_resolved_relay_state_authoritative(self):
        start = MANAGER_UI_SOURCE.index("_relayTransportRuntime(device)")
        end = MANAGER_UI_SOURCE.index("_transportRuntime(device)", start)
        resolver = MANAGER_UI_SOURCE[start:end]
        self.assertIn("relay_transport_diagnostics", resolver)
        self.assertNotIn("this.hass?.states", resolver)
        self.assertNotIn("disconnected", resolver)

    def test_relay_diagnostics_do_not_preserve_stale_success(self):
        runtime = MANAGER_SOURCE.split("    def _resolve_device_connection(", 1)[1].split(
            "    def connection_diagnostics", 1
        )[0]
        self.assertIn("_runtime_observation_is_fresh", runtime)
        self.assertIn('connection_state = "disconnected"', runtime)
        self.assertIn('connection_state = "transport_unconfirmed"', runtime)
        self.assertIn('"stale_relay_transport_probe"', runtime)

    def test_help_advertises_current_generator_versions(self):
        help_view = API_SOURCE.split("class AlarmESPHomeManagerHelpView", 1)[1].split(
            "class AlarmESPHomeManagerDiscoverView", 1
        )[0]
        self.assertIn("_ESPHOME_YAML_GENERATOR_VERSION", help_view)
        self.assertIn("_ESPHOME_RELAY_YAML_GENERATOR_VERSION", help_view)

    def test_standalone_definition_is_archived_once_with_identity_preserved(self):
        definition = {
            "id": "relay-definition",
            "type": "relay",
            "label": "Alarm Relay",
            "board": {"preset": "esp32dev", "framework": "esp-idf"},
            "config": {
                "device_slug": "alarm-relay",
                "rf_bridge_target": "standalone",
                "rf_gpio": "GPIO4",
                "api_key_value": "secret-api-key",
            },
            "yaml_generated": "old yaml",
        }
        fake = types.SimpleNamespace(data={
            "esphome_builder": {"modules": [copy.deepcopy(definition)]}
        })
        migrate = _storage_builder_schema_method()

        first = migrate(fake)
        second = migrate(fake)

        self.assertEqual(1, len(second["archived_modules"]))
        archived = second["archived_modules"][0]
        replacement = second["modules"][0]
        self.assertEqual("standalone", archived["config"]["rf_bridge_target"])
        self.assertEqual("relay-definition", archived["replacement_module_id"])
        self.assertEqual("integrated", replacement["config"]["rf_bridge_target"])
        self.assertEqual("alarm-relay", replacement["config"]["device_slug"])
        self.assertEqual("secret-api-key", replacement["config"]["api_key_value"])
        self.assertEqual("inactive_draft", replacement["lifecycle_state"])
        self.assertIsNone(replacement["yaml_generated"])
        self.assertIs(first, second)

    def test_archived_module_api_shape_never_exposes_credentials_or_yaml(self):
        public = self.builder["_public_archived_esphome_module"]({
            "id": "archived-relay",
            "type": "relay",
            "label": "Relay",
            "config": {
                "device_slug": "alarm-relay",
                "rf_bridge_target": "standalone",
                "api_key_value": "secret-api-key",
                "ota_password_value": "secret-ota-password",
            },
            "yaml_generated": "contains credentials",
            "secrets_generated": "also secret",
            "archived_reason": "standalone_rf_bridge_retired",
        })

        self.assertEqual("alarm-relay", public["device_slug"])
        self.assertEqual("standalone_rf_bridge_retired", public["archive_reason"])
        serialized = repr(public)
        for forbidden in (
            "secret-api-key",
            "secret-ota-password",
            "contains credentials",
            "also secret",
        ):
            self.assertNotIn(forbidden, serialized)


if __name__ == "__main__":
    unittest.main()
