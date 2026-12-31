"""Behavioral coverage for persistent MQTT late-load recovery."""

from __future__ import annotations

import ast
import asyncio
import copy
import inspect
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "mqtt_manager.py"


def _load_methods():
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "HomeAlarmMQTTManager"
    )
    names = {"_schedule_recovery", "_cancel_recovery", "_async_recovery_loop"}
    nodes = [
        copy.deepcopy(node) for node in manager.body
        if getattr(node, "name", None) in names
    ]
    clock = types.SimpleNamespace(sleeps=[])

    async def no_wait(delay):
        clock.sleeps.append(delay)

    namespace = {
        "asyncio": types.SimpleNamespace(
            sleep=no_wait,
            CancelledError=asyncio.CancelledError,
            current_task=asyncio.current_task,
            create_task=asyncio.create_task,
            gather=asyncio.gather,
        ),
        "inspect": inspect,
        "MQTT_RECOVERY_BASE_SECONDS": 15.0,
        "MQTT_RECOVERY_MAX_SECONDS": 300.0,
        "_utc_iso": lambda: "2026-08-13T00:00:00Z",
        "_LOGGER": types.SimpleNamespace(
            warning=lambda *args, **kwargs: None,
            error=lambda *args, **kwargs: None,
        ),
    }
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(SOURCE), "exec"), namespace)
    return {name: namespace[name] for name in names}, clock


class MQTTRecoverySupervisorTests(unittest.TestCase):
    def test_unavailable_at_setup_retries_until_dependency_loads(self):
        methods, clock = _load_methods()
        results = iter((False, False, True))
        manager = types.SimpleNamespace(
            _unloading=False,
            _recovery_task=None,
            _recovery_attempts=0,
            _last_recovery_attempt_at=None,
            _lifecycle_lock=asyncio.Lock(),
            _cfg=lambda: {"enabled": True},
        )

        async def reload_locked():
            return next(results)

        manager._async_reload_locked = reload_locked
        for name, value in methods.items():
            setattr(manager, name, types.MethodType(value, manager))

        asyncio.run(manager._async_recovery_loop())
        self.assertEqual(clock.sleeps, [15.0, 30.0, 60.0])
        self.assertEqual(manager._recovery_attempts, 3)
        self.assertEqual(manager._last_recovery_attempt_at, "2026-08-13T00:00:00Z")

    def test_disable_stops_retry_without_touching_mqtt(self):
        methods, clock = _load_methods()
        enabled = iter((True, False))
        calls = []
        manager = types.SimpleNamespace(
            _unloading=False,
            _recovery_task=None,
            _recovery_attempts=0,
            _last_recovery_attempt_at=None,
            _lifecycle_lock=asyncio.Lock(),
            _cfg=lambda: {"enabled": next(enabled, False)},
            _async_reload_locked=lambda: calls.append(True),
        )
        for name, value in methods.items():
            setattr(manager, name, types.MethodType(value, manager))

        asyncio.run(manager._async_recovery_loop())
        self.assertEqual(clock.sleeps, [15.0])
        self.assertEqual(calls, [])


if __name__ == "__main__":
    unittest.main()
