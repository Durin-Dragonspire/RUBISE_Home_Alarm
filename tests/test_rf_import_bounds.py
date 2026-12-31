"""Bounds for RF Bridge import data and service backup files."""

import importlib.util
import ast
from pathlib import Path
import sys
import types
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_rf_import_bounds_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT / "rf_bridge")]
sys.modules[PACKAGE] = package


def load(name):
    spec = importlib.util.spec_from_file_location(
        f"{PACKAGE}.{name}", ROOT / "rf_bridge" / f"{name}.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


load("const")
schema = load("schema")


class RFImportBoundsTests(unittest.TestCase):
    def sensor(self, **patch):
        return {"name": "Door", "type": "door", "signature": ["123"], **patch}

    def test_sensor_collection_is_bounded(self):
        sensors = {
            f"sensor_{index}": self.sensor(signature=[str(index)])
            for index in range(schema.MAX_IMPORT_SENSORS + 1)
        }
        valid, error, normalized = schema.validate_import_payload({"paired_sensors": sensors})
        self.assertFalse(valid)
        self.assertEqual(error, "too_many_sensors")
        self.assertIsNone(normalized)

    def test_signature_cardinality_and_code_length_are_bounded(self):
        too_many = self.sensor(signature=[str(index) for index in range(schema.MAX_SIGNATURE_CODES + 1)])
        too_long = self.sensor(signature=["x" * (schema.MAX_SIGNATURE_CODE_LENGTH + 1)])
        self.assertIn("too many signature", schema.validate_sensor_structure("sensor_1", too_many))
        self.assertIn("invalid signature codes", schema.validate_sensor_structure("sensor_1", too_long))

    def test_sensor_booleans_and_confidence_are_strict_and_finite(self):
        for confidence in (True, "0.5", float("nan"), float("inf"), -0.1, 1.1):
            with self.subTest(confidence=confidence):
                self.assertIn(
                    "invalid confidence",
                    schema.validate_sensor_structure(
                        "sensor_1", self.sensor(confidence=confidence)
                    ),
                )
        self.assertIn(
            "invalid battery_reported",
            schema.validate_sensor_structure(
                "sensor_1", self.sensor(battery_reported="false")
            ),
        )
        normalized = schema.normalize_sensor_record(
            "sensor_1",
            self.sensor(confidence=float("nan"), battery_reported="false"),
        )
        self.assertEqual(normalized["confidence"], 0.0)
        self.assertFalse(normalized["battery_reported"])

    def test_service_import_uses_bounded_reader(self):
        source = (ROOT / "rf_bridge" / "services.py").read_text(encoding="utf-8")
        self.assertEqual(schema.MAX_IMPORT_FILE_BYTES, 5 * 1024 * 1024)
        self.assertTrue(any(isinstance(node, ast.ImportFrom) and node.module == "schema"
                            and any(alias.name == "MAX_IMPORT_FILE_BYTES" for alias in node.names)
                            for node in ast.parse(source).body))
        self.assertIn("handle.read(MAX_IMPORT_FILE_BYTES + 1)", source)
        self.assertIn("async_add_executor_job(_read_backup_text, path)", source)
        self.assertNotIn("partial(path.read_text, encoding=\"utf-8\")", source)


if __name__ == "__main__":
    unittest.main()
