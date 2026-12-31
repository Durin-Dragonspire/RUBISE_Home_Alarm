from __future__ import annotations

import ast
import asyncio
import copy
import time
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.esphome_manager_contract import manager_contract


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MANAGER_PATH = ROOT / "esphome_manager.py"
MANAGER_SOURCE = MANAGER_PATH.read_text(encoding="utf-8")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
MANAGER_UI_SOURCE = (
    ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"
).read_text(encoding="utf-8")


async def _trusted(_hass, _call, _action):
    return None


def _class_methods(*names: str) -> dict:
    tree = ast.parse(MANAGER_SOURCE, filename=str(MANAGER_PATH))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    selected = [
        copy.deepcopy(node) for node in manager.body
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
        and node.name in names
    ]
    namespace = {
        "Event": object,
        "ServiceCall": object,
        "asyncio": asyncio,
        **manager_contract(),
        "HomeAssistantError": RuntimeError,
        "datetime": datetime,
        "time": time,
        "timezone": timezone,
        "ESPHOME_DEVICE_ROLES": (
            "relay", "state_checker", "alarm_panel", "credential_reader"
        ),
        "ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS": 70.0,
        "utcnow": lambda: datetime(2026, 9, 5, tzinfo=timezone.utc),
        "async_require_trusted_service_caller": _trusted,
    }
    module = ast.Module(body=selected, type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(MANAGER_PATH), "exec"), namespace)
    return namespace


class _Services:
    def __init__(self, available: set[tuple[str, str]]):
        self.available = available

    def has_service(self, domain: str, service: str) -> bool:
        return (domain, service) in self.available


class NonRelayTransportProbeTests(unittest.IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()
        cls.methods = _class_methods(
            "_record_transport_probe",
            "_handle_transport_probe",
            "_runtime_observation_is_fresh",
            "_resolve_device_connection",
            "_schedule_system_health_refresh",
            "_start_connection_observation_window",
            "_schedule_connection_expiry_refresh",
            "_critical_outgoing_keys",
            "_record_service_removed",
            "_on_service_removed",
        )

    def _yaml(self, role: str) -> str:
        module = make_module(self.builder, role, f"Probe {role}")
        sensors = None
        if role == "state_checker":
            module["config"]["led_count"] = 1
            module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
            sensors = {"front_door"}
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](
            module, managed_sensor_ids=sensors
        )
        self.assertTrue(validation["ok"], validation)
        return yaml_text

    def test_all_nonrelay_roles_use_the_shared_bounded_probe(self):
        for role in ("state_checker", "alarm_panel", "credential_reader"):
            with self.subTest(role=role):
                yaml_text = self._yaml(role)
                node = f"probe_{role}"
                self.assertIn("RUBISE YAML version: v5", yaml_text)
                self.assertIn("min_version: 2026.9.0", yaml_text)
                self.assertIn(f"action: home_alarm.{node}_transport_probe", yaml_text)
                self.assertIn("capture_response: false", yaml_text)
                self.assertIn("state_subscription_only: true", yaml_text)
                self.assertIn("id(rubise_api).is_connected_with_state_subscription()", yaml_text)
                self.assertIn("API_SETTLE_MS = 5UL * 1000UL", yaml_text)
                self.assertIn("PROBE_INTERVAL_MS = 60UL * 1000UL", yaml_text)
                self.assertIn("RESPONSE_TIMEOUT_MS = 30UL * 1000UL", yaml_text)
                self.assertIn("TRANSPORT_RECOVERY_MS = 90UL * 1000UL", yaml_text)
                self.assertIn("WIFI_RECOVERY_MS = 15UL * 60UL * 1000UL", yaml_text)
                self.assertIn("HEALTHY_RESET_MS = 30UL * 60UL * 1000UL", yaml_text)
                self.assertIn("ACTIVITY_DEFERRAL_CAP_MS = 10UL * 60UL * 1000UL", yaml_text)
                self.assertIn("!id(transport_probe_pending)", yaml_text)
                self.assertIn("id: guarded_transport_reboot", yaml_text)
                self.assertIn("global_preferences->sync();", yaml_text)
                self.assertIn("delay: 1500ms", yaml_text)
                self.assertIn("id(guarded_transport_reboot).execute();", yaml_text)
                self.assertIn("transport_backoff_incremented", yaml_text)
                self.assertIn("id(transport_backoff_level)--", yaml_text)
                timeout = yaml_text.split(
                    "id(transport_probe_pending)\n                &&", 1
                )[1].split("bool settled", 1)[0]
                self.assertNotIn("id(transport_probe_pending) = false", timeout)
                error = yaml_text.split("  - id: run_transport_probe", 1)[1].split(
                    "on_error:", 1
                )[1].split("id(transport_probe_state) = 3;", 1)[0]
                self.assertNotIn("reboot_button", error)
                announcement = yaml_text.split(
                    "  - id: announce_transport_boot", 1
                )[1].split("  - id: run_transport_probe", 1)[0]
                self.assertNotIn("id(transport_probe_state) =", announcement)
                self.assertNotIn("on_success:", announcement)
                self.assertNotIn("on_error:", announcement)
                self.assertNotIn("capture_response:", announcement)
                self.assertIn("boot_id:", announcement)
                self.assertNotIn("transport_boot_announcement_in_flight", yaml_text)
                self.assertNotIn("homeassistant.service:", yaml_text)

    def test_boot_payload_is_sent_once_after_a_successful_probe(self):
        expected = {
            "state_checker": "status_ping",
            "alarm_panel": "status_ping",
            "credential_reader": "reader_status",
        }
        for role, action in expected.items():
            with self.subTest(role=role):
                yaml_text = self._yaml(role)
                node = f"probe_{role}"
                self.assertEqual(
                    1, yaml_text.count(f"action: home_alarm.{node}_{action}")
                )
                self.assertIn('source: "boot_announcement"', yaml_text)

    def test_security_inputs_are_not_queued_or_replayed(self):
        alarm = self._yaml("alarm_panel")
        reader = self._yaml("credential_reader")
        self.assertIn("!id(entered_pin).empty()", alarm)
        self.assertIn("id(command_in_flight)", alarm)
        self.assertIn("id(pairing_active)", alarm)
        self.assertIn('id(last_reader_result) == "processing"', reader)
        for yaml_text in (alarm, reader):
            self.assertNotIn("pending_credential", yaml_text)
            self.assertNotIn("replay_credential", yaml_text)

    async def test_handler_records_health_and_schedules_state_sync(self):
        device = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "enabled": True,
            "esphome_node_name": "alarm_panel",
            "ha_device_id": "ha-panel",
            "owner_incarnation_id": "owner-1",
            "services": {"outgoing": [
                "alarm_state_update", "command_result", "command_policy_update"
            ]},
        }
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: device
            ),
            hass=types.SimpleNamespace(services=_Services({
                ("esphome", "alarm_panel_alarm_state_update"),
                ("esphome", "alarm_panel_command_result"),
                ("esphome", "alarm_panel_command_policy_update"),
            })),
            _transport_runtime={},
            _record_transport_probe=None,
            _cancel_node_recovery=lambda _device: None,
            _schedule_transport_sync=lambda _device: setattr(fake, "sync_scheduled", True),
            sync_scheduled=False,
        )
        fake._record_transport_probe = types.MethodType(
            self.methods["_record_transport_probe"], fake
        )
        call = types.SimpleNamespace(data={
            "recovery_level": "2", "pending_reboot_reason": "0"
        })

        await self.methods["_handle_transport_probe"](fake, device, call)

        runtime = fake._transport_runtime["panel-1"]
        self.assertEqual("healthy", runtime["status"])
        self.assertEqual(2, runtime["recovery_level"])
        self.assertEqual("", runtime["pending_reboot_reason"])
        self.assertTrue(fake.sync_scheduled)

        fake.sync_scheduled = False
        await self.methods["_handle_transport_probe"](fake, device, call)
        self.assertFalse(fake.sync_scheduled)

        runtime["synchronization"] = "unavailable"
        await self.methods["_handle_transport_probe"](fake, device, call)
        self.assertTrue(fake.sync_scheduled)

    async def test_first_reader_probe_requests_a_correlated_manifest_once(self):
        device = {
            "managed_id": "reader-1",
            "role": "credential_reader",
            "enabled": True,
            "esphome_node_name": "reader",
            "ha_device_id": "ha-reader",
            "owner_incarnation_id": "owner-1",
            "services": {"outgoing": ["reader_feedback", "fingerprint_status_request"]},
        }
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: device
            ),
            hass=types.SimpleNamespace(services=_Services({
                ("esphome", "reader_reader_feedback"),
            })),
            _transport_runtime={},
            _record_transport_probe=None,
            _cancel_node_recovery=lambda _device: None,
            _may_have_fingerprint_reader=lambda _device: True,
            _schedule_fingerprint_status_refresh=lambda _device: setattr(
                fake, "refresh_count", fake.refresh_count + 1
            ),
            refresh_count=0,
        )
        fake._record_transport_probe = types.MethodType(
            self.methods["_record_transport_probe"], fake
        )
        call = types.SimpleNamespace(data={})

        await self.methods["_handle_transport_probe"](fake, device, call)
        self.assertEqual(1, fake.refresh_count)

        fake._transport_runtime["reader-1"]["synchronization"] = "ready"
        await self.methods["_handle_transport_probe"](fake, device, call)
        self.assertEqual(1, fake.refresh_count)

    async def test_handler_rejects_stale_identity_and_missing_actions(self):
        captured = {
            "managed_id": "checker-1",
            "role": "state_checker",
            "enabled": True,
            "esphome_node_name": "checker",
            "ha_device_id": "ha-old",
            "owner_incarnation_id": "owner-1",
            "services": {"outgoing": ["alarm_state_update"]},
        }
        cases = (
            ({**captured, "ha_device_id": "ha-new"}, set(), "device_identity_changed"),
            (captured, set(), "required_action_unavailable"),
        )
        for current, available, expected in cases:
            with self.subTest(expected=expected):
                fake = types.SimpleNamespace(
                    storage=types.SimpleNamespace(
                        find_managed_esphome_device=lambda _managed_id, row=current: row
                    ),
                    hass=types.SimpleNamespace(services=_Services(available)),
                    _transport_runtime={},
                    _record_transport_probe=None,
                    _cancel_node_recovery=lambda _device: None,
                )
                fake._record_transport_probe = types.MethodType(
                    self.methods["_record_transport_probe"], fake
                )
                with self.assertRaisesRegex(RuntimeError, expected):
                    await self.methods["_handle_transport_probe"](
                        fake, captured, types.SimpleNamespace(data={})
                    )
                self.assertEqual(
                    "application_error",
                    fake._transport_runtime["checker-1"]["status"],
                )

    async def test_handler_requires_complete_role_action_contract(self):
        captured = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "enabled": True,
            "esphome_node_name": "panel",
            "ha_device_id": "ha-panel",
            "owner_incarnation_id": "owner-1",
            "services": {"outgoing": ["alarm_state_update"]},
        }
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: captured
            ),
            hass=types.SimpleNamespace(services=_Services({
                ("esphome", "panel_alarm_state_update"),
            })),
            _transport_runtime={},
            _record_transport_probe=None,
            _cancel_node_recovery=lambda _device: None,
        )
        fake._record_transport_probe = types.MethodType(
            self.methods["_record_transport_probe"], fake
        )

        with self.assertRaisesRegex(RuntimeError, "required_action_unavailable"):
            await self.methods["_handle_transport_probe"](
                fake, captured, types.SimpleNamespace(data={})
            )

    def test_runtime_diagnostics_reach_the_device_drawer(self):
        self.assertIn('payload["transport_diagnostics"]', API_SOURCE)
        self.assertIn('payload["connection_diagnostics"]', API_SOURCE)
        self.assertIn('delivery.get("device_transports", {})', API_SOURCE)
        self.assertIn("_transportRuntime(device)", MANAGER_UI_SOURCE)
        self.assertIn("transport.synchronization", MANAGER_UI_SOURCE)
        self.assertIn("transportHealthySyncUnavailable", MANAGER_UI_SOURCE)
        self.assertIn('_schedule_system_health_refresh', MANAGER_SOURCE)
        self.assertIn('_schedule_connection_expiry_refresh', MANAGER_SOURCE)

    def test_fresh_probe_overrides_unavailable_nonrelay_entities(self):
        now = datetime.now(timezone.utc).isoformat(timespec="seconds")
        device = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "entity_ids": ["button.panel_reboot", "sensor.panel_status"],
        }
        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(states=types.SimpleNamespace(
                get=lambda _entity_id: types.SimpleNamespace(state="unavailable")
            )),
            _inbound_activity={},
            _observed_firmware=lambda _device: {},
            _relay_runtime={},
            _transport_runtime={"panel-1": {
                "status": "healthy", "reason": "ready", "last_probe_at": now,
            }},
            _esphome_ha_action_permission=lambda _device: {
                "status": "enabled", "allowed": True, "entry_state": "loaded",
            },
        )
        fake._runtime_observation_is_fresh = self.methods[
            "_runtime_observation_is_fresh"
        ]
        row = self.methods["_resolve_device_connection"](fake, device)
        self.assertEqual("online", row["connection_state"])
        self.assertEqual("available", row["availability"])
        self.assertEqual("transport_probe", row["connection_evidence"])

    def test_unavailable_entities_wait_for_the_first_full_probe_cycle(self):
        device = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "entity_ids": ["button.panel_reboot", "sensor.panel_status"],
        }
        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(states=types.SimpleNamespace(
                get=lambda _entity_id: types.SimpleNamespace(state="unavailable")
            )),
            _inbound_activity={},
            _observed_firmware=lambda _device: {},
            _relay_runtime={},
            _transport_runtime={},
            _connection_fallback_not_before=time.monotonic() + 70.0,
            _esphome_ha_action_permission=lambda _device: {
                "status": "enabled", "allowed": True, "entry_state": "loaded",
            },
        )
        fake._runtime_observation_is_fresh = self.methods[
            "_runtime_observation_is_fresh"
        ]

        waiting = self.methods["_resolve_device_connection"](fake, device)
        self.assertEqual("waiting", waiting["connection_state"])
        self.assertEqual("unknown", waiting["availability"])
        self.assertEqual("awaiting_transport_probe", waiting["connection_evidence"])

        fake._connection_fallback_not_before = time.monotonic() - 1.0
        disconnected = self.methods["_resolve_device_connection"](fake, device)
        self.assertEqual("disconnected", disconnected["connection_state"])
        self.assertEqual("unavailable", disconnected["availability"])
        self.assertEqual("unavailable_entity", disconnected["connection_evidence"])

    def test_missing_probe_and_entities_becomes_visible_after_grace(self):
        device = {
            "managed_id": "panel-1",
            "role": "alarm_panel",
            "entity_ids": [],
        }
        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(states=types.SimpleNamespace(get=lambda _id: None)),
            _inbound_activity={},
            _observed_firmware=lambda _device: {},
            _relay_runtime={},
            _transport_runtime={},
            _connection_fallback_not_before=time.monotonic() - 1.0,
            _esphome_ha_action_permission=lambda _device: {
                "status": "enabled", "allowed": True, "entry_state": "loaded",
            },
        )
        fake._runtime_observation_is_fresh = self.methods[
            "_runtime_observation_is_fresh"
        ]

        result = self.methods["_resolve_device_connection"](fake, device)

        self.assertEqual("transport_unconfirmed", result["connection_state"])
        self.assertEqual("unavailable", result["availability"])
        self.assertEqual("no_transport_observation", result["connection_evidence"])
        self.assertFalse(result["ready"])

    def test_removed_critical_action_degrades_transport_immediately(self):
        events = []
        device = {
            "managed_id": "panel-1",
            "esphome_node_name": "hall_panel",
            "role": "alarm_panel",
        }
        fake = types.SimpleNamespace(
            _delivery_health={},
            _transport_runtime={},
            _relay_runtime={},
            _recovery_key=lambda row: row["managed_id"],
            _emit_delivery_health_event=lambda *args, **kwargs: events.append(
                (args, kwargs)
            ),
        )
        fake._critical_outgoing_keys = self.methods["_critical_outgoing_keys"]

        self.methods["_record_service_removed"](
            fake, device, "alarm_state_update"
        )

        runtime = fake._transport_runtime["panel-1"]
        self.assertEqual("disconnected", runtime["status"])
        self.assertEqual("service_removed", runtime["reason"])
        self.assertFalse(
            fake._delivery_health["hall_panel_alarm_state_update"]["available"]
        )
        self.assertEqual(1, len(events))

    async def test_service_removal_repairs_callback_and_starts_recovery(self):
        device = {
            "managed_id": "panel-1",
            "enabled": True,
            "esphome_node_name": "hall_panel",
            "role": "alarm_panel",
        }
        registered = []
        degraded = []
        recovery = []

        async def register(current):
            registered.append(current)

        fake = types.SimpleNamespace(
            _tearing_down=False,
            _started=True,
            _generation=4,
            _registered_services={"hall_panel_transport_probe"},
            _incoming_service_owners={"hall_panel_transport_probe": "panel-1"},
            _incoming_service_conflicts={
                "hall_panel_transport_probe": {"managed_id": "panel-1"}
            },
            _managed_service_bindings=lambda service: (
                [(device, "transport_probe", "incoming")]
                if service == "hall_panel_transport_probe"
                else [(device, "alarm_state_update", "outgoing")]
            ),
            _current_device_for_snapshot=lambda row, generation=None: (
                row if generation == 4 else None
            ),
            _register_incoming_services=register,
            _record_service_removed=lambda row, key: degraded.append((row, key)),
            _schedule_node_recovery=lambda row: recovery.append(row),
            _schedule_system_health_refresh=lambda: None,
        )
        method = self.methods["_on_service_removed"]

        await method(fake, types.SimpleNamespace(data={
            "domain": "home_alarm", "service": "hall_panel_transport_probe",
        }))
        await method(fake, types.SimpleNamespace(data={
            "domain": "esphome", "service": "hall_panel_alarm_state_update",
        }))

        self.assertEqual([device], registered)
        self.assertEqual([(device, "alarm_state_update")], degraded)
        self.assertEqual([device], recovery)
        self.assertNotIn("hall_panel_transport_probe", fake._registered_services)
        self.assertNotIn(
            "hall_panel_transport_probe", fake._incoming_service_conflicts
        )

    async def test_observation_window_schedules_a_targeted_expiry_refresh(self):
        calls = []
        fake = types.SimpleNamespace(
            _connection_fallback_refresh_handle=None,
            _connection_fallback_not_before=0.0,
            _schedule_system_health_refresh=lambda: calls.append("refresh"),
        )
        start = types.MethodType(
            self.methods["_start_connection_observation_window"], fake
        )
        globals_ = self.methods["_start_connection_observation_window"].__globals__
        previous_delay = globals_[
            "ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS"
        ]
        try:
            globals_["ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS"] = 0.1
            start()
            first = fake._connection_fallback_refresh_handle
            self.assertIsNotNone(first)
            self.assertGreater(fake._connection_fallback_not_before, 0.0)
            start()
            self.assertTrue(first.cancelled())
            self.assertIsNot(first, fake._connection_fallback_refresh_handle)
            await asyncio.sleep(0.15)
            self.assertEqual(["refresh"], calls)
            self.assertEqual(0.0, fake._connection_fallback_not_before)
            self.assertIsNone(fake._connection_fallback_refresh_handle)
        finally:
            globals_[
                "ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS"
            ] = previous_delay

    def test_frontend_does_not_override_server_connection_with_entity_state(self):
        transport = MANAGER_UI_SOURCE.split("  _transportRuntime(device)", 1)[1].split(
            "  _credentialReaderId", 1
        )[0]
        self.assertIn("_connectionRuntime(device)", transport)
        self.assertNotIn("this.hass?.states", transport)
        self.assertNotIn("Date.now()", transport)

    async def test_probe_expiry_refresh_is_targeted_and_single_flight(self):
        calls = []
        registry = types.SimpleNamespace(schedule_refresh=lambda storage, **kwargs: calls.append(
            (storage, kwargs)
        ))
        storage = object()
        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(data={"home_alarm": {
                "system_health_registry": registry,
            }}),
            storage=storage,
            _connection_expiry_handles={},
            _update_firmware_issues=lambda: calls.append("firmware notices"),
        )
        fake._schedule_system_health_refresh = types.MethodType(
            self.methods["_schedule_system_health_refresh"], fake
        )
        schedule_expiry = types.MethodType(
            self.methods["_schedule_connection_expiry_refresh"], fake
        )

        fake._schedule_system_health_refresh()
        self.assertIn("firmware notices", calls)
        self.assertEqual((storage, {"provider_ids": {"esphome"}}), calls[-1])
        schedule_expiry("panel-1")
        first = fake._connection_expiry_handles["panel-1"]
        schedule_expiry("panel-1")
        self.assertTrue(first.cancelled())
        self.assertEqual(1, len(fake._connection_expiry_handles))
        fake._connection_expiry_handles["panel-1"].cancel()

    def test_probe_expiry_starts_recovery_for_current_device(self):
        callbacks = []
        recovered = []
        refreshed = []
        device = {
            "managed_id": "panel-1",
            "enabled": True,
            "role": "alarm_panel",
        }

        class Handle:
            def cancel(self):
                return None

        loop = types.SimpleNamespace(
            call_later=lambda delay, callback: (
                callbacks.append((delay, callback)) or Handle()
            )
        )
        fake = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda managed_id: (
                    device if managed_id == "panel-1" else None
                )
            ),
            _connection_expiry_handles={},
            _schedule_system_health_refresh=lambda: refreshed.append(True),
            _schedule_node_recovery=lambda row: recovered.append(row),
        )
        method = self.methods["_schedule_connection_expiry_refresh"]
        globals_ = method.__globals__
        real_asyncio = globals_["asyncio"]
        globals_["asyncio"] = types.SimpleNamespace(get_running_loop=lambda: loop)
        try:
            method(fake, "panel-1")
            self.assertEqual(91.0, callbacks[0][0])
            callbacks[0][1]()
        finally:
            globals_["asyncio"] = real_asyncio

        self.assertEqual([True], refreshed)
        self.assertEqual([device], recovered)
        self.assertNotIn("panel-1", fake._connection_expiry_handles)


if __name__ == "__main__":
    unittest.main()
