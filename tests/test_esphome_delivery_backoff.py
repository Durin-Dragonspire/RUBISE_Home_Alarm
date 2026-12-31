from __future__ import annotations

import ast
import asyncio
import copy
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "esphome_manager.py"


def _load_delivery_method():
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    method = copy.deepcopy(next(
        node for node in manager.body
        if isinstance(node, ast.AsyncFunctionDef) and node.name == "_call_device_service"
    ))
    helpers = [copy.deepcopy(node) for node in tree.body if isinstance(node, ast.FunctionDef)
               and node.name in {"_log_delivery_failure", "_log_delivery_success"}]
    namespace = {
        "Any": object,
        "ESPHOME_DOMAIN": "esphome",
        "ESPHOME_DELIVERY_RETRY_BASE_SECONDS": 300.0,
        "ESPHOME_DELIVERY_RETRY_MAX_SECONDS": 3600.0,
        "ESPHOME_DELIVERY_CALL_TIMEOUT_SECONDS": 10.0,
        "ESPHOME_FINGERPRINT_DELIVERY_CALL_TIMEOUT_SECONDS": 30.0,
        "_FINGERPRINT_UART_DELIVERY_KEYS": frozenset({"fingerprint_module_control"}),
        "asyncio": asyncio,
        "outgoing_payload_for_device": lambda _device, _key, payload: dict(payload),
        "_service_failure_reason": lambda _error: "device_unavailable",
        "_consume_late_esphome_service_result": lambda _task: None,
        "utcnow": lambda: datetime(2026, 8, 12, tzinfo=timezone.utc),
        "_LOGGER": types.SimpleNamespace(
            debug=lambda *args, **kwargs: None,
            info=lambda *args, **kwargs: None,
            warning=lambda *args, **kwargs: None,
        ),
    }
    fake_time = types.SimpleNamespace(value=1000.0)
    namespace["time"] = types.SimpleNamespace(monotonic=lambda: fake_time.value)
    exec(compile(ast.Module(body=[*helpers, method], type_ignores=[]), str(SOURCE), "exec"), namespace)
    return namespace["_call_device_service"], fake_time


class _Services:
    def __init__(self):
        self.calls = 0
        self.fail = True

    def has_service(self, _domain, _service):
        return True

    async def async_call(self, _domain, _service, _payload, *, blocking):
        self.calls += 1
        if self.fail:
            raise RuntimeError("device unavailable")


class _MissingServices(_Services):
    def has_service(self, _domain, _service):
        return False


class _NeverReturnsServices(_Services):
    async def async_call(self, _domain, _service, _payload, *, blocking):
        self.calls += 1
        await asyncio.Future()


class _TrackedSlowServices(_Services):
    def __init__(self):
        super().__init__()
        self.release = asyncio.Event()
        self.task = None

    async def async_call(self, _domain, _service, _payload, *, blocking):
        self.calls += 1
        self.task = asyncio.current_task()
        await self.release.wait()


class ESPHomeDeliveryBackoffTests(unittest.TestCase):
    def test_unavailable_calls_are_suppressed_until_retry_window(self):
        method, clock = _load_delivery_method()
        services = _Services()
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services), _delivery_health={}
        )
        device = {"esphome_node_name": "panel"}

        self.assertFalse(asyncio.run(method(manager, device, "alarm_state_update", {})))
        self.assertFalse(asyncio.run(method(manager, device, "alarm_state_update", {})))
        self.assertEqual(services.calls, 1)

        clock.value += 300.0
        self.assertFalse(asyncio.run(method(manager, device, "alarm_state_update", {})))
        self.assertEqual(services.calls, 2)
        health = manager._delivery_health["panel_alarm_state_update"]
        self.assertGreaterEqual(health["retry_after_monotonic"], clock.value + 600.0)

    def test_forced_probe_recovers_immediately(self):
        method, _clock = _load_delivery_method()
        services = _Services()
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services), _delivery_health={}
        )
        device = {"esphome_node_name": "panel"}
        self.assertFalse(asyncio.run(method(manager, device, "alarm_state_update", {})))

        services.fail = False
        self.assertTrue(asyncio.run(method(
            manager, device, "alarm_state_update", {}, force_probe=True
        )))
        health = manager._delivery_health["panel_alarm_state_update"]
        self.assertTrue(health["available"])
        self.assertEqual(health["consecutive_failures"], 0)
        self.assertEqual(health["retry_after_monotonic"], 0.0)
        self.assertEqual(health["suppressed_errors"], 0)
        self.assertIsNone(health["logged"])
        self.assertIsNone(health["last_error_reason"])

    def test_optional_health_observer_cannot_break_failure_or_recovery(self):
        method, _clock = _load_delivery_method()
        services = _Services()
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={},
            _emit_delivery_health_event=lambda *_args, **_kwargs: (_ for _ in ()).throw(
                RuntimeError("optional observer unavailable")
            ),
        )
        device = {"esphome_node_name": "panel"}

        self.assertFalse(asyncio.run(method(manager, device, "alarm_state_update", {})))
        services.fail = False
        self.assertTrue(asyncio.run(method(
            manager, device, "alarm_state_update", {}, force_probe=True
        )))
        self.assertTrue(manager._delivery_health["panel_alarm_state_update"]["available"])

    def test_successful_service_probe_does_not_prematurely_clear_sibling_breakers(self):
        method, _clock = _load_delivery_method()
        services = _Services()
        services.fail = False
        recovered = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={
                "panel_sensor_activity": {
                    "available": False,
                    "consecutive_failures": 4,
                    "retry_after_monotonic": 9999.0,
                }
            },
        )

        def recover_node(device, *, recovered=False):
            if not recovered:
                return
            prefix = f"{device['esphome_node_name']}_"
            for service, health in manager._delivery_health.items():
                if service.startswith(prefix):
                    health.update({"available": True, "consecutive_failures": 0, "retry_after_monotonic": 0.0})

        manager._cancel_node_recovery = recover_node
        self.assertTrue(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}, force_probe=True
        )))
        sibling = manager._delivery_health["panel_sensor_activity"]
        self.assertFalse(sibling["available"])
        self.assertEqual(sibling["consecutive_failures"], 4)
        self.assertEqual(sibling["retry_after_monotonic"], 9999.0)
        self.assertEqual(recovered, [])

    def test_non_authoritative_success_does_not_cancel_node_recovery(self):
        method, _clock = _load_delivery_method()
        services = _Services()
        services.fail = False
        recovered = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={},
            _cancel_node_recovery=lambda *_args, **_kwargs: recovered.append(True),
        )
        self.assertTrue(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "sensor_activity", {}
        )))
        self.assertEqual(recovered, [])

    def test_dispatch_is_concurrent_across_managed_nodes(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager")
        dispatch = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "_dispatch_outgoing"
        ))
        namespace = {"Any": object, "asyncio": asyncio}
        exec(compile(ast.Module(body=[dispatch], type_ignores=[]), str(SOURCE), "exec"), namespace)
        release = asyncio.Event()
        completed = []

        async def call(_device, _key, _payload):
            if _device["id"] == "offline":
                await release.wait()
            completed.append(_device["id"])
            return True

        manager = types.SimpleNamespace(
            _devices_for_outgoing=lambda _key: [{"id": "offline"}, {"id": "healthy"}],
            _call_device_service=call,
        )

        async def scenario():
            task = asyncio.create_task(namespace["_dispatch_outgoing"](manager, "alarm_state_update", {}))
            for _ in range(10):
                await asyncio.sleep(0)
                if completed:
                    break
            self.assertEqual(completed, ["healthy"])
            release.set()
            await task

        asyncio.run(scenario())

    def test_stalled_home_assistant_action_is_time_bounded(self):
        method, _clock = _load_delivery_method()
        services = _NeverReturnsServices()
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services), _delivery_health={}
        )
        original_wait_for = asyncio.wait_for

        async def short_wait_for(awaitable, timeout):
            self.assertEqual(timeout, 10.0)
            return await original_wait_for(awaitable, timeout=0.01)

        method.__globals__["asyncio"] = types.SimpleNamespace(
            wait_for=short_wait_for,
            ensure_future=asyncio.ensure_future,
            shield=asyncio.shield,
            TimeoutError=asyncio.TimeoutError,
        )
        try:
            self.assertFalse(asyncio.run(method(manager, {"esphome_node_name": "panel"}, "alarm_state_update", {})))
        finally:
            method.__globals__["asyncio"] = asyncio
        self.assertEqual(
            manager._delivery_health["panel_alarm_state_update"]["last_error_type"],
            "TimeoutError",
        )

    def test_timed_out_action_is_not_cancelled_after_dispatch(self):
        method, _clock = _load_delivery_method()
        services = _TrackedSlowServices()
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services), _delivery_health={}
        )
        original_wait_for = asyncio.wait_for

        async def short_wait_for(awaitable, timeout):
            self.assertEqual(timeout, 10.0)
            return await original_wait_for(awaitable, timeout=0.01)

        method.__globals__["asyncio"] = types.SimpleNamespace(
            wait_for=short_wait_for,
            ensure_future=asyncio.ensure_future,
            shield=asyncio.shield,
            TimeoutError=asyncio.TimeoutError,
        )

        async def scenario():
            self.assertFalse(await method(
                manager,
                {"esphome_node_name": "panel"},
                "alarm_state_update",
                {},
            ))
            self.assertIsNotNone(services.task)
            self.assertFalse(services.task.done())
            self.assertFalse(services.task.cancelled())
            services.release.set()
            await services.task

        try:
            asyncio.run(scenario())
        finally:
            method.__globals__["asyncio"] = asyncio

    def test_fingerprint_module_control_uses_uart_delivery_timeout(self):
        method, _clock = _load_delivery_method()
        seen = []

        async def record_wait_for(awaitable, timeout):
            seen.append(timeout)
            return await awaitable

        method.__globals__["asyncio"] = types.SimpleNamespace(
            wait_for=record_wait_for,
            ensure_future=asyncio.ensure_future,
            shield=asyncio.shield,
            TimeoutError=asyncio.TimeoutError,
        )
        services = _Services()
        services.fail = False
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services), _delivery_health={}
        )
        try:
            self.assertTrue(asyncio.run(method(
                manager,
                {"esphome_node_name": "reader"},
                "fingerprint_module_control",
                {"operation": "provision"},
            )))
            self.assertTrue(asyncio.run(method(
                manager,
                {"esphome_node_name": "reader"},
                "alarm_state_update",
                {},
            )))
        finally:
            method.__globals__["asyncio"] = asyncio
        self.assertEqual(seen, [30.0, 10.0])

    def test_missing_required_action_is_degraded_and_retried(self):
        method, clock = _load_delivery_method()
        services = _MissingServices()
        scheduled = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={},
            _schedule_node_recovery=lambda device: scheduled.append(device["esphome_node_name"]),
        )
        self.assertFalse(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
        )))
        health = manager._delivery_health["panel_alarm_state_update"]
        self.assertFalse(health["available"])
        self.assertEqual(health["consecutive_failures"], 1)
        self.assertEqual(health["last_error_reason"], "service_not_registered")
        self.assertGreater(health["retry_after_monotonic"], clock.value)
        self.assertEqual(scheduled, ["panel"])

    def test_missing_action_is_suppressed_until_retry_window(self):
        method, clock = _load_delivery_method()
        services = _MissingServices()
        scheduled = []
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={},
            _schedule_node_recovery=lambda device: scheduled.append(device["esphome_node_name"]),
        )

        self.assertFalse(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
        )))
        self.assertFalse(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
        )))

        health = manager._delivery_health["panel_alarm_state_update"]
        self.assertEqual(health["consecutive_failures"], 1)
        self.assertEqual(health["suppressed_errors"], 1)
        self.assertEqual(scheduled, ["panel"])

        clock.value = health["retry_after_monotonic"] + 0.01
        self.assertFalse(asyncio.run(method(
            manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
        )))
        self.assertEqual(health["consecutive_failures"], 2)
        self.assertEqual(scheduled, ["panel", "panel"])

    def test_missing_action_is_visible_but_rate_limited(self):
        method, clock = _load_delivery_method()
        services = _MissingServices()
        warnings = []
        original_logger = method.__globals__["_LOGGER"]
        method.__globals__["_LOGGER"] = types.SimpleNamespace(
            debug=lambda *args, **kwargs: None,
            info=lambda *args, **kwargs: None,
            warning=lambda *args, **kwargs: warnings.append((args, kwargs)),
        )
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _delivery_health={},
            _schedule_node_recovery=lambda _device: None,
        )
        try:
            self.assertFalse(asyncio.run(method(
                manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
            )))
            self.assertFalse(asyncio.run(method(
                manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
            )))
            self.assertEqual(len(warnings), 1)
            clock.value += 300.0
            self.assertFalse(asyncio.run(method(
                manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
            )))
            self.assertEqual(len(warnings), 1)
            clock.value += 3600.0
            self.assertFalse(asyncio.run(method(
                manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}
            )))
            self.assertEqual(len(warnings), 1)
        finally:
            method.__globals__["_LOGGER"] = original_logger

    def test_a_device_that_drops_out_is_logged_once_and_again_when_it_is_back(self):
        method, clock = _load_delivery_method()
        services, logged = _Services(), []
        method.__globals__["_LOGGER"] = types.SimpleNamespace(
            debug=lambda *args, **kwargs: None,
            info=lambda *args: logged.append(("info", args[1])),
            warning=lambda *args: logged.append(("warning", args[1])),
        )
        manager = types.SimpleNamespace(hass=types.SimpleNamespace(services=services), _delivery_health={})

        def send(node, *actions):
            for action in actions:
                asyncio.run(method(manager, {"esphome_node_name": node}, action, {}))
            clock.value += 7200.0

        for _hour in range(3):
            send("panel", "alarm_state_update", "sensor_activity", "alarm_triggered")
        self.assertEqual(logged, [("warning", "panel")])
        send("reader", "alarm_state_update")
        self.assertEqual(logged[1:], [("warning", "reader")])

        services.fail = False
        send("panel", "sensor_activity", "alarm_state_update")
        self.assertEqual(logged[2:], [("info", "panel")])
        services.fail = True
        send("panel", "alarm_state_update", "sensor_activity")
        self.assertEqual(logged[3:], [("warning", "panel")])

    def test_one_missing_action_never_hides_that_the_device_drops_out(self):
        method, clock = _load_delivery_method()
        services, logged = _Services(), []
        services.has_service = lambda _domain, service: service != "panel_old_action"
        services.fail = False
        method.__globals__["_LOGGER"] = types.SimpleNamespace(
            debug=lambda *args, **kwargs: None, info=lambda *args: None,
            warning=lambda *args: logged.append(args[1]),
        )
        manager = types.SimpleNamespace(hass=types.SimpleNamespace(services=services), _delivery_health={})
        for _hour in range(3):
            for action in ("old_action", "alarm_state_update"):
                asyncio.run(method(manager, {"esphome_node_name": "panel"}, action, {}))
            clock.value += 7200.0
        self.assertEqual(logged, ["panel_old_action"])
        services.fail = True
        asyncio.run(method(manager, {"esphome_node_name": "panel"}, "alarm_state_update", {}))
        self.assertEqual(logged, ["panel_old_action", "panel"])

    def test_interactive_missing_service_enters_normal_recovery_path(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager")
        call_managed = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "async_call_managed_device_service"
        ))
        clock = types.SimpleNamespace(value=0.0)

        async def advance(_delay):
            clock.value += 0.2

        namespace = {
            "Any": object,
            "ESPHOME_DOMAIN": "esphome",
            "asyncio": types.SimpleNamespace(sleep=advance),
            "time": types.SimpleNamespace(monotonic=lambda: clock.value),
            "service_profile_for_device": lambda _role, _capabilities=None: {"outgoing": []},
        }
        exec(compile(ast.Module(body=[call_managed], type_ignores=[]), str(SOURCE), "exec"), namespace)
        calls = []
        device = {
            "managed_id": "panel_1",
            "enabled": True,
            "esphome_node_name": "panel",
            "services": {"outgoing": ["alarm_state_update"]},
        }
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(get_esphome_manager=lambda: {"devices": {"panel_1": device}}),
            hass=types.SimpleNamespace(services=types.SimpleNamespace(has_service=lambda *_args: False)),
        )

        async def call(_device, key, payload, **kwargs):
            calls.append((key, payload, kwargs))
            return False

        manager._call_device_service = call
        result = asyncio.run(namespace["async_call_managed_device_service"](
            manager, "panel_1", "alarm_state_update", {"probe": True}
        ))
        self.assertFalse(result)
        self.assertEqual(len(calls), 1)
        self.assertTrue(calls[0][2]["force_probe"])
        self.assertGreaterEqual(clock.value, 2.0)

    def test_interactive_service_accepts_current_profile_when_saved_snapshot_is_stale(self):
        tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
        manager_node = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager")
        call_managed = copy.deepcopy(next(
            node for node in manager_node.body
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "async_call_managed_device_service"
        ))
        namespace = {
            "Any": object,
            "ESPHOME_DOMAIN": "esphome",
            "asyncio": types.SimpleNamespace(sleep=lambda _delay: None),
            "time": types.SimpleNamespace(monotonic=lambda: 0.0),
            "service_profile_for_device": lambda _role, _capabilities=None: {
                "outgoing": ["fingerprint_module_control"]
            },
        }
        exec(compile(ast.Module(body=[call_managed], type_ignores=[]), str(SOURCE), "exec"), namespace)
        device = {
            "managed_id": "reader_1",
            "enabled": True,
            "role": "credential_reader",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "esphome_node_name": "reader",
            "services": {"outgoing": ["fingerprint_enroll"]},
        }
        calls = []
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(get_esphome_manager=lambda: {"devices": {"reader_1": device}}),
            hass=types.SimpleNamespace(services=types.SimpleNamespace(has_service=lambda *_args: True)),
        )

        async def call(_device, key, payload, **kwargs):
            calls.append((key, payload, kwargs))
            return True

        manager._call_device_service = call
        result = asyncio.run(namespace["async_call_managed_device_service"](
            manager, "reader_1", "fingerprint_module_control", {"operation": "verify"}
        ))
        self.assertTrue(result)
        self.assertEqual(calls[0][0], "fingerprint_module_control")
        self.assertTrue(calls[0][2]["force_probe"])


if __name__ == "__main__":
    unittest.main()
