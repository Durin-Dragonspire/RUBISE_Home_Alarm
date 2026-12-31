import ast
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _functions(relative_path: str, names: set[str]) -> dict:
    tree = ast.parse((ROOT / relative_path).read_text(encoding="utf-8"))
    module = ast.Module(
        body=[node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name in names],
        type_ignores=[],
    )
    namespace: dict = {}
    exec(compile(module, relative_path, "exec"), namespace)  # noqa: S102 - trusted repo source
    return namespace


class RFSensorIdReuseTests(unittest.TestCase):
    def test_new_ids_skip_excluded_and_tombstoned_sensors(self):
        data = {
            "paired_sensors": {"sensor_1": {}},
            "excluded_sensors": {"sensor_2": {}},
            "suppression_tombstones": {"sensor_3": {}, "rf_patio": {}},
        }
        for path in ("rf_bridge/views.py", "rf_bridge/services.py"):
            with self.subTest(path=path):
                ns = _functions(path, {"_next_sensor_id", "_reserved_sensor_ids"})
                reserved = ns["_reserved_sensor_ids"](data)
                self.assertEqual(reserved, {"sensor_1", "sensor_2", "sensor_3", "rf_patio"})
                self.assertEqual(ns["_next_sensor_id"](reserved), "sensor_4")

    def test_missing_collections_are_tolerated(self):
        ns = _functions("rf_bridge/views.py", {"_reserved_sensor_ids"})
        self.assertEqual(ns["_reserved_sensor_ids"]({"paired_sensors": {"a": {}}}), {"a"})


if __name__ == "__main__":
    unittest.main()
