from __future__ import annotations

import ast
from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class AlarmEntityTimerLifecycleTests(unittest.TestCase):
    def test_constructor_does_not_register_recurring_callbacks(self) -> None:
        tree = ast.parse((ROOT / "alarm_control_panel.py").read_text(encoding="utf-8"))
        home_alarm = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "HomeAlarm"
        )
        constructor = next(
            node for node in home_alarm.body
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
            and node.name == "__init__"
        )
        added = next(
            node for node in home_alarm.body
            if isinstance(node, ast.AsyncFunctionDef)
            and node.name == "async_added_to_hass"
        )

        constructor_calls = {
            node.func.id
            for node in ast.walk(constructor)
            if isinstance(node, ast.Call) and isinstance(node.func, ast.Name)
        }
        added_calls = {
            node.func.id
            for node in ast.walk(added)
            if isinstance(node, ast.Call) and isinstance(node.func, ast.Name)
        }

        self.assertNotIn("async_track_time_interval", constructor_calls)
        self.assertIn("async_track_time_interval", added_calls)


if __name__ == "__main__":
    unittest.main()
