"""Behavioral tests for automatic ESPHome node recovery supervision."""

from __future__ import annotations

import ast
import asyncio
import copy
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

import sos_event_privacy


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "esphome_manager.py"


def _load_methods():
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
    manager = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager")
    names = {
        "_recovery_key", "_cancel_node_recovery", "_current_recovery_device",
        "_async_recover_node", "_async_sync_current_security_state",
        "_current_alarm_trigger_payload", "_current_sos_payload",
        "_record_recovery_supervisor_error", "_observe_node_connected",
    }
    nodes = [copy.deepcopy(node) for node in manager.body if getattr(node, "name", None) in names]
    clock = types.SimpleNamespace(sleeps=[])

    async def no_wait(delay):
        clock.sleeps.append(delay)

    namespace = {
        "Any": object,
        "public_node_sos_payload": sos_event_privacy.public_node_sos_payload,
        "withhold_duress_from_node": sos_event_privacy.withhold_duress_from_node,
        "asyncio": types.SimpleNamespace(
            sleep=no_wait,
            CancelledError=asyncio.CancelledError,
            current_task=asyncio.current_task,
        ),
        "ESPHOME_DELIVERY_RETRY_BASE_SECONDS": 15.0,
        "ESPHOME_DELIVERY_RETRY_MAX_SECONDS": 300.0,
        "utcnow": lambda: datetime(2026, 8, 13, tzinfo=timezone.utc),
        "time": types.SimpleNamespace(monotonic=lambda: 1000.0),
        "_LOGGER": types.SimpleNamespace(
            error=lambda *args, **kwargs: None,
            exception=lambda *args, **kwargs: None,
        ),
    }
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(SOURCE), "exec"), namespace)
    return {name: namespace[name] for name in names}, clock


class ESPHomeRecoverySupervisorTests(unittest.TestCase):
    def test_recovery_supervisor_is_background_owned_and_does_not_block_startup(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
        )
        method = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.FunctionDef) and node.name == "_schedule_node_recovery"
        ))
        namespace = {
            "Any": object,
            "asyncio": asyncio,
            "copy": copy,
            "inspect": __import__("inspect"),
            "utcnow": lambda: datetime(2026, 8, 13, tzinfo=timezone.utc),
            "_LOGGER": types.SimpleNamespace(warning=lambda *args, **kwargs: None),
        }
        exec(
            compile(ast.Module(body=[method], type_ignores=[]), str(SOURCE), "exec"),
            namespace,
        )

        async def scenario():
            calls = []
            release = asyncio.Event()

            def create_background(coro, name, *, eager_start):
                calls.append((name, eager_start))
                return asyncio.create_task(coro, name=name)

            async def recover(_key, _snapshot):
                await release.wait()

            hass = types.SimpleNamespace(
                async_create_background_task=create_background,
                async_create_task=lambda _coro: self.fail(
                    "long-lived recovery must not join the HA startup barrier"
                ),
            )
            manager = types.SimpleNamespace(
                hass=hass,
                _tearing_down=False,
                _recovery_tasks={},
                _recovery_state={},
                _recovery_key=lambda row: row["managed_id"],
                _async_recover_node=recover,
            )
            namespace["_schedule_node_recovery"](
                manager,
                {"managed_id": "panel_1"},
            )
            self.assertEqual(
                calls,
                [("home_alarm_esphome_recovery_panel_1", True)],
            )
            task = manager._recovery_tasks["panel_1"]
            task.cancel()
            await asyncio.gather(task, return_exceptions=True)

        asyncio.run(scenario())

    def test_stale_registered_handler_rejects_inactive_device(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
        )
        handler = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "_handle_incoming"
        ))
        trusted_calls = []

        async def require_trusted(_hass, _call, purpose):
            trusted_calls.append(purpose)

        namespace = {
            "Any": object,
            "ServiceCall": object,
            "async_require_trusted_service_caller": require_trusted,
            "_LOGGER": types.SimpleNamespace(warning=lambda *args, **kwargs: None),
        }
        exec(
            compile(ast.Module(body=[handler], type_ignores=[]), str(SOURCE), "exec"),
            namespace,
        )
        bus_events = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                bus=types.SimpleNamespace(
                    async_fire=lambda *args, **kwargs: bus_events.append((args, kwargs))
                )
            ),
            _recovery_key=lambda row: str(row.get("managed_id") or ""),
            _current_recovery_device=lambda _key, _fallback: None,
        )
        snapshot = {
            "managed_id": "removed_panel",
            "enabled": True,
            "esphome_node_name": "removed_panel",
        }
        asyncio.run(namespace["_handle_incoming"](
            manager,
            snapshot,
            "status_ping",
            types.SimpleNamespace(data={"status": "online"}),
        ))

        self.assertEqual(len(trusted_calls), 1)
        self.assertEqual(bus_events, [])

    def test_stale_registered_handler_rejects_replaced_node_identity(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
        )
        handler = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "_handle_incoming"
        ))

        async def require_trusted(_hass, _call, _purpose):
            return None

        namespace = {
            "Any": object,
            "ServiceCall": object,
            "async_require_trusted_service_caller": require_trusted,
            "_LOGGER": types.SimpleNamespace(warning=lambda *args, **kwargs: None),
        }
        exec(
            compile(ast.Module(body=[handler], type_ignores=[]), str(SOURCE), "exec"),
            namespace,
        )
        bus_events = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                bus=types.SimpleNamespace(
                    async_fire=lambda *args, **kwargs: bus_events.append((args, kwargs))
                )
            ),
            _recovery_key=lambda row: str(row.get("managed_id") or ""),
            _current_recovery_device=lambda _key, _fallback: {
                "managed_id": "panel_1",
                "enabled": True,
                "esphome_node_name": "new_panel",
                "ha_device_id": "ha_new",
            },
        )
        snapshot = {
            "managed_id": "panel_1",
            "enabled": True,
            "esphome_node_name": "old_panel",
            "ha_device_id": "ha_old",
        }
        asyncio.run(namespace["_handle_incoming"](
            manager,
            snapshot,
            "status_ping",
            types.SimpleNamespace(data={"status": "online"}),
        ))

        self.assertEqual(bus_events, [])

    def test_offline_node_retries_and_resynchronizes_fresh_state(self):
        methods, clock = _load_methods()
        device = {
            "managed_id": "panel_1",
            "enabled": True,
            "services": {"outgoing": ["alarm_state_update", "command_policy_update"]},
        }
        calls = []

        async def call(_self, _device, key, payload, **kwargs):
            calls.append((key, payload, kwargs))
            return len([row for row in calls if row[0] == "alarm_state_update"]) >= 2

        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _enabled_devices=lambda: [device],
            _current_alarm_state_payload=lambda: {"alarm_state": "armed_away", "update_kind": "sync"},
            _current_command_policy_payload=lambda: {"pin_policy": "always_require_pin"},
            _command_policy_fingerprint=lambda payload: tuple(payload.items()),
            _current_alarm_trigger_payload=lambda: None,
            _current_sos_payload=lambda: ("sos_cleared", {}),
        )
        manager._call_device_service = types.MethodType(call, manager)
        for name, value in methods.items():
            if name in {"_current_alarm_trigger_payload", "_current_sos_payload"}:
                continue
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))
        asyncio.run(manager._async_recover_node("panel_1", device))
        self.assertEqual(clock.sleeps, [15.0, 30.0])
        self.assertEqual([row[0] for row in calls], ["alarm_state_update", "alarm_state_update", "command_policy_update"])
        self.assertTrue(all(row[2]["force_probe"] for row in calls))
        self.assertTrue(all(row[2]["schedule_recovery"] is False for row in calls))
        self.assertEqual(calls[1][1]["alarm_state"], "armed_away")

    def test_disabled_or_removed_device_stops_recovery_without_probe(self):
        methods, clock = _load_methods()
        calls = []
        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _enabled_devices=lambda: [],
            _call_device_service=lambda *args, **kwargs: calls.append(args),
            _current_alarm_trigger_payload=lambda: None,
            _current_sos_payload=lambda: ("sos_cleared", {}),
        )
        for name, value in methods.items():
            if name in {"_current_alarm_trigger_payload", "_current_sos_payload"}:
                continue
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))
        asyncio.run(manager._async_recover_node("panel_1", {"managed_id": "panel_1"}))
        self.assertEqual(clock.sleeps, [])
        self.assertEqual(calls, [])

    def test_device_removed_while_retry_sleeps_is_not_contacted(self):
        methods, clock = _load_methods()
        device = {
            "managed_id": "panel_1",
            "enabled": True,
            "services": {"outgoing": ["alarm_state_update"]},
        }
        inventories = iter(([device], []))
        calls = []
        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _enabled_devices=lambda: next(inventories, []),
            _call_device_service=lambda *args, **kwargs: calls.append(args),
            _current_alarm_trigger_payload=lambda: None,
            _current_sos_payload=lambda: ("sos_cleared", {}),
        )
        for name, value in methods.items():
            if name in {"_current_alarm_trigger_payload", "_current_sos_payload"}:
                continue
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))
        asyncio.run(manager._async_recover_node("panel_1", device))
        self.assertEqual(clock.sleeps, [15.0])
        self.assertEqual(calls, [])

    def test_partial_security_sync_keeps_retrying_until_every_channel_succeeds(self):
        methods, clock = _load_methods()
        device = {
            "managed_id": "panel_1",
            "enabled": True,
            "services": {"outgoing": [
                "alarm_state_update", "command_policy_update", "alarm_triggered", "sos_triggered",
            ]},
        }
        calls = []
        policy_attempts = 0

        async def call(_self, _device, key, payload, **kwargs):
            nonlocal policy_attempts
            calls.append((key, payload, kwargs))
            if key == "command_policy_update":
                policy_attempts += 1
                return policy_attempts > 1
            return True

        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _enabled_devices=lambda: [device],
            _current_alarm_state_payload=lambda: {"alarm_state": "triggered", "update_kind": "sync"},
            _current_command_policy_payload=lambda: {"pin_policy": "always_require_pin"},
            _command_policy_fingerprint=lambda payload: tuple(payload.items()),
            _current_alarm_trigger_payload=lambda: {"initial_sensor": "Door"},
            _current_sos_payload=lambda: ("sos_triggered", {"incident_id": "sos_1"}),
            _device_offers_action=lambda _device, _key: True,
        )
        manager._call_device_service = types.MethodType(call, manager)
        for name, value in methods.items():
            if name in {"_current_alarm_trigger_payload", "_current_sos_payload"}:
                continue
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))
        asyncio.run(manager._async_recover_node("panel_1", device))
        self.assertEqual(clock.sleeps, [15.0, 30.0])
        self.assertEqual(
            [row[0] for row in calls],
            [
                "alarm_state_update", "command_policy_update", "alarm_triggered", "sos_triggered",
                "alarm_state_update", "command_policy_update", "alarm_triggered", "sos_triggered",
            ],
        )
        self.assertTrue(all(row[2]["schedule_recovery"] is False for row in calls))

    def test_unexpected_sync_error_does_not_require_restart_to_recover(self):
        methods, clock = _load_methods()
        device = {
            "managed_id": "panel_1",
            "esphome_node_name": "panel",
            "enabled": True,
            "services": {"outgoing": ["alarm_state_update"]},
        }
        attempts = 0

        async def sync(_self, _device):
            nonlocal attempts
            attempts += 1
            if attempts == 1:
                raise RuntimeError("temporary compatibility failure")
            return True

        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _delivery_health={},
            _enabled_devices=lambda: [device],
        )
        for name, value in methods.items():
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))
        manager._async_sync_current_security_state = types.MethodType(sync, manager)

        asyncio.run(manager._async_recover_node("panel_1", device))

        self.assertEqual(attempts, 2)
        self.assertEqual(clock.sleeps, [15.0, 30.0])
        state = manager._recovery_state["panel_1"]
        self.assertEqual(state["last_supervisor_error_type"], "RuntimeError")
        self.assertEqual(state["last_recovered_at"], "2026-08-13T00:00:00+00:00")

    def test_transient_device_inventory_error_keeps_same_supervisor_alive(self):
        methods, clock = _load_methods()
        device = {
            "managed_id": "panel_1",
            "esphome_node_name": "panel",
            "enabled": True,
            "services": {"outgoing": ["alarm_state_update"]},
        }
        inventories = iter((RuntimeError("storage projection replacing"), [device], [device]))

        def enabled_devices():
            value = next(inventories)
            if isinstance(value, BaseException):
                raise value
            return value

        manager = types.SimpleNamespace(
            _tearing_down=False,
            _recovery_tasks={},
            _recovery_state={},
            _delivery_health={},
            _enabled_devices=enabled_devices,
        )
        for name, value in methods.items():
            setattr(manager, name, value if name == "_recovery_key" else types.MethodType(value, manager))

        async def sync(_self, _device):
            return True

        manager._async_sync_current_security_state = types.MethodType(sync, manager)
        asyncio.run(manager._async_recover_node("panel_1", device))

        self.assertEqual(clock.sleeps, [15.0, 30.0])
        state = manager._recovery_state["panel_1"]
        self.assertEqual(state["supervisor_errors"], 1)
        self.assertEqual(state["last_supervisor_error_type"], "RuntimeError")
        self.assertEqual(state["last_recovered_at"], "2026-08-13T00:00:00+00:00")

    def test_recovery_reopens_but_does_not_fake_sibling_service_health(self):
        methods, _clock = _load_methods()
        device = {"managed_id": "panel_1", "esphome_node_name": "panel"}
        manager = types.SimpleNamespace(
            _recovery_tasks={},
            _recovery_state={},
            _delivery_health={
                "panel_alarm_state_update": {
                    "available": True,
                    "retry_after_monotonic": 0.0,
                },
                "panel_sensor_activity": {
                    "available": False,
                    "consecutive_failures": 4,
                    "last_error_reason": "device_unavailable",
                    "retry_after_monotonic": 9999.0,
                },
            },
        )
        manager._recovery_key = methods["_recovery_key"]

        async def scenario():
            methods["_cancel_node_recovery"](manager, device, recovered=True)

        asyncio.run(scenario())
        sibling = manager._delivery_health["panel_sensor_activity"]
        self.assertFalse(sibling["available"])
        self.assertEqual(sibling["consecutive_failures"], 4)
        self.assertEqual(sibling["last_error_reason"], "device_unavailable")
        self.assertEqual(sibling["retry_after_monotonic"], 0.0)

    def test_trusted_inbound_activity_reopens_breaker_without_faking_health(self):
        methods, _clock = _load_methods()
        manager = types.SimpleNamespace(
            _fingerprint_readiness_attempted={"reader_1"},
            _recovery_state={},
            _delivery_health={
                "reader_reader_feedback": {
                    "available": False,
                    "consecutive_failures": 3,
                    "retry_after_monotonic": 9999.0,
                },
            },
        )
        manager._recovery_key = methods["_recovery_key"]
        manager._observe_node_connected = types.MethodType(
            methods["_observe_node_connected"], manager
        )
        manager._observe_node_connected(
            {"managed_id": "reader_1", "esphome_node_name": "reader"},
            source="reader_status",
        )

        health = manager._delivery_health["reader_reader_feedback"]
        self.assertFalse(health["available"])
        self.assertEqual(health["consecutive_failures"], 3)
        self.assertEqual(health["retry_after_monotonic"], 0.0)
        self.assertNotIn("reader_1", manager._fingerprint_readiness_attempted)
        manager._fingerprint_readiness_attempted.add("reader_1")
        self.assertFalse(manager._observe_node_connected(
            {"managed_id": "reader_1", "esphome_node_name": "reader"}, source="reader_status",
        ))
        self.assertIn("reader_1", manager._fingerprint_readiness_attempted)
        self.assertEqual(
            manager._recovery_state["reader_1"]["last_observed_source"],
            "reader_status",
        )

    def test_current_security_payloads_use_runtime_truth(self):
        methods, _clock = _load_methods()
        storage = types.SimpleNamespace(
            data={
                "trigger_runtime": {
                    "mode": "armed_night",
                    "triggered_at": "2026-08-13T01:02:03+00:00",
                    "initial_sensor": {"sensor_id": "door", "sensor_name": "Door", "zone_name": "Entry"},
                }
            },
            get_sos_runtime=lambda: {
                "sos_active": True,
                "sos_incident_id": "sos_1",
                "sos_trigger_type": "button",
                "sos_behavior": "silent_duress",
                "sos_last_alarm_state": "armed_night",
                "sos_triggered_at": "2026-08-13T01:03:00+00:00",
            },
        )
        manager = types.SimpleNamespace(
            storage=storage,
            _current_alarm_state_payload=lambda: {"alarm_state": "triggered", "armed_mode": "armed_night"},
        )
        trigger = methods["_current_alarm_trigger_payload"](manager)
        key, sos = methods["_current_sos_payload"](manager)
        self.assertEqual(trigger["initial_sensor_id"], "door")
        self.assertEqual(trigger["zone"], "Entry")
        self.assertEqual(key, "sos_triggered")
        self.assertEqual(sos["incident_id"], "sos_1")


if __name__ == "__main__":
    unittest.main()
