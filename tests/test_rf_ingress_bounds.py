from __future__ import annotations

import ast
import json
import unittest
from pathlib import Path
from typing import Any


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "rf_bridge" / "services.py"


def _load_normalizer():
    tree = ast.parse(SOURCE.read_text(encoding="utf-8"))
    selected = []
    wanted = {
        "MAX_INGEST_FRAMES",
        "MAX_INGEST_PAYLOAD_BYTES",
        "MAX_INGEST_FRAME_BYTES",
        "MAX_INGEST_DEVICE_LENGTH",
    }
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            isinstance(target, ast.Name) and target.id in wanted
            for target in node.targets
        ):
            selected.append(node)
        elif isinstance(node, ast.FunctionDef) and node.name == "_normalize_ingest_payload":
            selected.append(node)
    namespace = {"json": json, "Any": Any}
    exec(compile(ast.Module(body=selected, type_ignores=[]), str(SOURCE), "exec"), namespace)
    return namespace


rf = _load_normalizer()


class RFIngressBoundsTests(unittest.TestCase):
    def test_persisted_burst_retention_is_clamped_at_ingress(self):
        source = SOURCE.read_text(encoding="utf-8")
        self.assertIn(
            "max(1, min(MAX_STORED_BURSTS, configured_burst_limit))",
            source,
        )
        self.assertIn("except (TypeError, ValueError)", source)

    def test_valid_json_payload_is_parsed(self):
        payload = rf["_normalize_ingest_payload"]('[{"v":"123456:0","bits":24}]')
        self.assertEqual(payload, [{"v": "123456:0", "t": 0}])

    def test_frames_are_canonicalized_and_invalid_values_are_rejected(self):
        self.assertEqual(
            rf["_normalize_ingest_payload"]([
                {"v": 123456, "t": 17, "bits": 24, "secret": "discard"},
            ]),
            [{"v": "123456", "t": 17}],
        )
        for frame, error in (
            ({}, "rf_frame_value_invalid"),
            ({"v": ""}, "rf_frame_value_missing"),
            ({"v": []}, "rf_frame_value_invalid"),
            ({"v": "1", "t": "later"}, "rf_frame_time_invalid"),
            ({"v": "1", "t": -1}, "rf_frame_time_invalid"),
            ({"v": "1", "t": 1.5}, "rf_frame_time_invalid"),
            ({"v": "1", "t": float("nan")}, "rf_frame_time_invalid"),
            ({"v": "1", "t": float("inf")}, "rf_frame_time_invalid"),
        ):
            with self.subTest(frame=frame):
                with self.assertRaisesRegex(ValueError, error):
                    rf["_normalize_ingest_payload"]([frame])

    def test_payload_requires_a_list_of_objects(self):
        for payload, error in (
            ({"v": "1"}, "rf_payload_must_be_list"),
            (["not-an-object"], "rf_frame_must_be_object"),
            ("not json", "rf_payload_invalid_json"),
        ):
            with self.assertRaisesRegex(ValueError, error):
                rf["_normalize_ingest_payload"](payload)

    def test_frame_count_and_individual_frame_size_are_bounded(self):
        with self.assertRaisesRegex(ValueError, "rf_payload_too_many_frames"):
            rf["_normalize_ingest_payload"](
                [{}] * (rf["MAX_INGEST_FRAMES"] + 1)
            )
        with self.assertRaisesRegex(ValueError, "rf_frame_too_large"):
            rf["_normalize_ingest_payload"]([
                {"v": "x" * (rf["MAX_INGEST_FRAME_BYTES"] + 1)}
            ])

    def test_raw_total_size_and_json_serializability_are_bounded(self):
        with self.assertRaisesRegex(ValueError, "rf_payload_too_large"):
            rf["_normalize_ingest_payload"](
                " " * (rf["MAX_INGEST_PAYLOAD_BYTES"] + 1)
            )
        with self.assertRaisesRegex(ValueError, "rf_frame_not_json_serializable"):
            rf["_normalize_ingest_payload"]([{"value": object()}])


if __name__ == "__main__":
    unittest.main()
