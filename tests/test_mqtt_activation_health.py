"""Executable MQTT activation-health contract tests."""

from __future__ import annotations

import ast
import asyncio
import copy
import types
import unittest
from unittest.mock import patch
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "mqtt_manager.py"


def _method(name: str, namespace: dict):
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"), filename=str(SOURCE))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "HomeAlarmMQTTManager"
    )
    node = copy.deepcopy(next(
        node for node in manager.body
        if getattr(node, "name", None) == name
    ))
    exec(compile(ast.Module(body=[node], type_ignores=[]), str(SOURCE), "exec"), namespace)
    return namespace[name]


class MQTTActivationHealthTests(unittest.TestCase):
    def test_an_outage_is_logged_once(self):
        records = []
        log_failure = _method("_log_recovery_failure", {
            "_LOGGER": types.SimpleNamespace(
                debug=lambda *args: None, warning=lambda *args: records.append(args[1])
            ),
        })
        manager = types.SimpleNamespace(_logged_outage=None)
        for reason in ("mqtt_unavailable", "mqtt_unavailable", "RuntimeError", "TimeoutError", "mqtt_unavailable"):
            log_failure(manager, reason)
        # A broker that answers but still refuses is worth a second line.
        self.assertEqual(records, ["mqtt_unavailable", "RuntimeError"])

    def test_failed_initial_publish_keeps_bridge_degraded_for_retry(self):
        namespace = {
            "asyncio": asyncio,
            "MQTT_SUBSCRIPTION_SETUP_TIMEOUT_SECONDS": 15.0,
            "_mqtt_failure_code": lambda operation, exc: f"mqtt_{operation}_failed:{type(exc).__name__}",
            "_utc_iso": lambda: "2026-08-13T00:00:00Z",
        }
        reload_locked = _method("_async_reload_locked", namespace)
        calls = []

        async def true(*_args, **_kwargs):
            return True

        async def state_publish():
            calls.append("state")
            return False

        manager = types.SimpleNamespace(
            _cfg=lambda: {
                "enabled": True,
                "publish": {"availability": True, "state": True, "status": True},
                "discovery": {"enabled": False},
            },
            _mqtt_available=lambda: True,
            _mqtt_loaded=False,
            _subscription_count=0,
            _last_error=None,
            _binding_topics={},
            _tag_reader_topics={},
            _last_discovery_warning=None,
            _last_discovery_publish_count=0,
            _last_discovery_clear_count=0,
            _recovery_attempts=0,
            _last_recovered_at=None,
            _logged_outage=None,
            diagnostics=types.SimpleNamespace(reset_runtime=lambda: None),
            async_stop_diagnostics_listener=true,
            _clear_unsubs=true,
            _cancel_owned_tasks=true,
            _register_event_listeners=lambda: None,
            _subscribe_configured_topics=true,
            async_publish_availability=true,
            async_publish_state=state_publish,
            async_publish_status=true,
            _log_recovery_failure=lambda reason: calls.append(reason),
        )

        self.assertFalse(asyncio.run(reload_locked(manager)))
        self.assertFalse(manager._mqtt_loaded)
        self.assertIn("state", calls)
        self.assertIn("RuntimeError", calls)

    def test_subscription_without_unsubscriber_is_not_accepted(self):
        class MQTT:
            @staticmethod
            async def async_subscribe(*_args, **_kwargs):
                return None

        async def maybe_await(value):
            return await value if hasattr(value, "__await__") else value

        subscribe = _method("_subscribe", {
            "ha_callback": lambda fn: fn,
            "ha_mqtt": MQTT,
            "_maybe_await": maybe_await,
            "_LOGGER": types.SimpleNamespace(error=lambda *args, **kwargs: None),
        })
        manager = types.SimpleNamespace(
            hass=object(),
            _topics=lambda: {"command": "command"},
            _tag_reader_topics={},
            _unsubs=[],
            _sensor_receivers={},
            _subscription_count=0,
            _schedule_callback_result=lambda _result: None,
        )

        with self.assertRaisesRegex(RuntimeError, "mqtt_subscription_not_established"):
            asyncio.run(subscribe(manager, "rubise/test", lambda _msg: None, 1))
        self.assertEqual(manager._subscription_count, 0)


if __name__ == "__main__":
    unittest.main()
