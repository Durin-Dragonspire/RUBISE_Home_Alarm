"""Adding a sensor reloads the runtimes it belongs to, after the whole request ran."""

from __future__ import annotations

import ast
import asyncio
from pathlib import Path
import unittest

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
DOMAIN = "home_alarm"


def _post_commit_branches() -> list[ast.stmt]:
    """Return the MQTT and Sensor Alert reload branches, in source order."""
    tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
    view = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "AlarmConfigUpdateView"
    )
    wanted = {"reload_mqtt_runtime", "async_reload_sensor_alerts"}
    return sorted(
        (
            node for node in ast.walk(view)
            if isinstance(node, ast.If)
            and "sensor_manager_add" in ast.unparse(node.test)
            and any(name in ast.unparse(node) for name in wanted)
        ),
        key=lambda node: node.lineno,
    )


class _MqttManager:
    def __init__(self) -> None:
        self.reloads = 0

    async def async_reload(self) -> None:
        self.reloads += 1

    def get_status(self) -> dict:
        return {}


class _NotificationManager:
    def __init__(self) -> None:
        self.reloads = 0

    async def async_reload_sensor_alerts(self) -> None:
        self.reloads += 1


class SensorAddRuntimeReloadTests(unittest.TestCase):
    def _run(self, operation_result: dict) -> tuple[_MqttManager, _NotificationManager, list]:
        mqtt, notifications, statuses, deferred = _MqttManager(), _NotificationManager(), [], []
        branches = _post_commit_branches()
        self.assertEqual(len(branches), 2)
        handler = ast.parse(
            "async def handler(hass, request, section, data, operation_result):\n    pass"
        )
        handler.body[0].body = branches
        namespace = {
            "DOMAIN": DOMAIN,
            "_get_mqtt_manager": lambda hass: mqtt,
            "defer_post_commit": lambda request, callback, **kwargs: deferred.append(callback),
            "mark_runtime_status": statuses.append,
        }
        exec(compile(ast.fix_missing_locations(handler), "api.py", "exec"), namespace)
        hass = type("Hass", (), {"data": {DOMAIN: {"notification_manager": notifications}}})()

        async def run() -> None:
            await namespace["handler"](hass, {}, "sensor_manager_add", {}, operation_result)
            for callback in deferred:
                await callback()

        asyncio.run(run())
        return mqtt, notifications, statuses

    def test_a_sensor_with_a_zone_reloads_mqtt_only(self) -> None:
        mqtt, notifications, statuses = self._run({"alert_rule_id": None})
        self.assertEqual((mqtt.reloads, notifications.reloads, statuses), (1, 0, []))

    def test_an_alert_only_sensor_reloads_both_managers(self) -> None:
        mqtt, notifications, statuses = self._run({"alert_rule_id": "rule_1"})
        self.assertEqual((mqtt.reloads, notifications.reloads, statuses), (1, 1, []))


if __name__ == "__main__":
    unittest.main()
