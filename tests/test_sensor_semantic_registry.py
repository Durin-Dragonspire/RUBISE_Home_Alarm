"""Regression coverage for the shared normalized sensor semantic registry."""

from __future__ import annotations

import ast
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class SensorSemanticRegistryTests(unittest.TestCase):
    def test_remote_semantics_are_canonical(self):
        tree = ast.parse((ROOT / "const.py").read_text(encoding="utf-8"))
        registry = None
        for node in tree.body:
            if (
                isinstance(node, ast.AnnAssign)
                and isinstance(node.target, ast.Name)
                and node.target.id == "SENSOR_TYPE_EVENT_LABELS"
            ):
                registry = ast.literal_eval(node.value)
                break
        self.assertIsNotNone(registry)
        self.assertEqual(registry["remote"], "remote_press")

    def test_all_three_consumers_import_the_shared_registry(self):
        for relative in ("alarm_control_panel.py", "api.py", "event_adapters.py"):
            source = (ROOT / relative).read_text(encoding="utf-8")
            self.assertIn(
                "SENSOR_TYPE_EVENT_LABELS as _SENSOR_TYPE_EVENTS",
                source,
                relative,
            )
            self.assertNotIn("_SENSOR_TYPE_EVENTS: dict", source, relative)


if __name__ == "__main__":
    unittest.main()
