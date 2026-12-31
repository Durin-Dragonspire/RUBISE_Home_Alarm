from __future__ import annotations

import ast
import asyncio
import copy
import json
import re
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from tests.esphome_builder_harness import load_builder_namespace, make_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SERVICES_PATH = ROOT / "rf_bridge" / "services.py"
RF_MANAGER_PATH = ROOT / "rf_bridge" / "__init__.py"
ESPHOME_MANAGER_PATH = ROOT / "esphome_manager.py"
BRIDGE_PATH = ROOT / "rf_bridge" / "bridge.py"

COMPAT_FORWARD_MAP = {
    "home_alarm_rf_bridge_burst": "rf_bridge_burst",
    "home_alarm_rf_bridge_frame": "rf_bridge_frame",
    "home_alarm_rf_bridge_sensor_event": "rf_bridge_sensor_event",
    "home_alarm_rf_bridge_sensor_low_battery": "rf_bridge_sensor_low_battery",
    "home_alarm_rf_bridge_pairing_started": "rf_bridge_pairing_started",
    "home_alarm_rf_bridge_pairing_succeeded": "rf_bridge_pairing_succeeded",
    "home_alarm_rf_bridge_pairing_failed": "rf_bridge_pairing_failed",
    "home_alarm_rf_bridge_pairing_failed_duplicate": "rf_bridge_pairing_failed_duplicate",
}
COMPAT_MARKERS = {
    "rf_bridge_origin": "home_alarm_integrated",
    "rf_bridge_source_mode": "integrated",
    "home_alarm_rf_bridge": True,
}


def _top_level_function(
    path: Path,
    name: str,
    namespace: dict[str, Any],
    *,
    constants: set[str] | None = None,
):
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    constant_nodes = [
        copy.deepcopy(item)
        for item in tree.body
        if isinstance(item, ast.Assign)
        and any(
            isinstance(target, ast.Name)
            and target.id in (constants or set())
            for target in item.targets
        )
    ]
    node = copy.deepcopy(next(
        item for item in tree.body
        if isinstance(item, (ast.FunctionDef, ast.AsyncFunctionDef)) and item.name == name
    ))
    module = ast.Module(body=[*constant_nodes, node], type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(path), "exec"), namespace)
    return namespace[name]


def _class_methods(path: Path, class_name: str, names: set[str], namespace: dict[str, Any]):
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    cls = next(item for item in tree.body if isinstance(item, ast.ClassDef) and item.name == class_name)
    nodes = [
        copy.deepcopy(item) for item in cls.body
        if isinstance(item, (ast.FunctionDef, ast.AsyncFunctionDef)) and item.name in names
    ]
    for node in nodes:
        ast.fix_missing_locations(node)
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(path), "exec"), namespace)
    return {name: namespace[name] for name in names}


class RelayV3IngressContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        service_namespace = {"json": json, "Any": Any}
        normalize = _top_level_function(
            SERVICES_PATH,
            "_normalize_ingest_payload",
            service_namespace,
            constants={
                "MAX_INGEST_FRAMES",
                "MAX_INGEST_PAYLOAD_BYTES",
                "MAX_INGEST_FRAME_BYTES",
            },
        )
        cls.normalize = staticmethod(normalize)
        rf_namespace = {
            "Any": Any,
            "rf_services": types.SimpleNamespace(
                _normalize_ingest_payload=normalize
            ),
        }
        cls.rf_method = _class_methods(
            RF_MANAGER_PATH,
            "HomeAlarmRFBridgeManager",
            {"async_handle_relay_ingress"},
            rf_namespace,
        )["async_handle_relay_ingress"]
        esphome_namespace = {
            "Any": Any,
            "DOMAIN": "home_alarm",
            "HomeAssistantError": RuntimeError,
            "json": json,
            "re": re,
            "utcnow": lambda: datetime(2026, 9, 5, tzinfo=timezone.utc),
        }
        cls.esphome_methods = _class_methods(
            ESPHOME_MANAGER_PATH,
            "ESPHomeManager",
            {
                "_extract_first_payload_object",
                "_record_relay_ingress",
                "_handle_rf_sensor_ingress",
            },
            esphome_namespace,
        )
        cls.compat_method = _class_methods(
            BRIDGE_PATH,
            "RFBridgeNormalizedBridge",
            {"maybe_forward_compat_event"},
            {
                "_COMPAT_FORWARD_MAP": COMPAT_FORWARD_MAP,
                "FORWARDED_COMPAT_MARKERS": COMPAT_MARKERS,
            },
        )["maybe_forward_compat_event"]

    def _runtime(self):
        envelopes = []

        async def ingest(envelope):
            envelopes.append(copy.deepcopy(envelope))

        rf_manager = types.SimpleNamespace(
            integrated_runtime=types.SimpleNamespace(
                active=True,
                ingest_handler=ingest,
            )
        )
        rf_manager.async_handle_relay_ingress = types.MethodType(
            type(self).rf_method, rf_manager
        )
        esphome = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                data={"home_alarm": {"rf_bridge_manager": rf_manager}}
            ),
            _relay_runtime={},
        )
        for name, method in self.esphome_methods.items():
            setattr(esphome, name, types.MethodType(method, esphome))
        return esphome, envelopes

    def test_generated_action_shape_reaches_one_canonical_envelope(self):
        builder = load_builder_namespace()
        yaml_text, _secrets, validation = builder["_generate_esphome_yaml"](
            make_module(builder, "relay", "Alarm Relay")
        )
        self.assertTrue(validation["ok"], validation)
        self.assertIn("homeassistant.action:", yaml_text)
        self.assertNotIn("homeassistant.service:", yaml_text)
        self.assertIn("device: ${device_name}", yaml_text)
        self.assertIn("payload: !lambda 'return payload;'", yaml_text)

        manager, envelopes = self._runtime()
        data = {
            "device": "alarm-relay",
            "payload": json.dumps([{"v": "123456:1", "bits": 24}]),
        }
        asyncio.run(manager._handle_rf_sensor_ingress(
            {"managed_id": "relay-1", "esphome_node_name": "alarm_relay"},
            data,
        ))

        self.assertEqual([
            {
                "device": "alarm-relay",
                "frames": [{"v": "123456:1", "t": 0}],
            }
        ], envelopes)
        diagnostics = manager._relay_runtime["relay-1"]
        self.assertEqual(1, diagnostics["received_count"])
        self.assertEqual(1, diagnostics["accepted_count"])
        self.assertEqual(0, diagnostics.get("rejected_count", 0))
        self.assertNotIn("payload", diagnostics)

    def test_esphome_protocol_ids_pass_unchanged_at_relay_boundary(self):
        manager, envelopes = self._runtime()
        data = {
            "device": "alarm-relay",
            "payload": json.dumps([
                {"v": "8714854:1", "t": 0},
                {"v": "14747401:4", "t": 49},
                {"v": "opaque-value", "t": 98},
            ]),
        }

        asyncio.run(manager._handle_rf_sensor_ingress(
            {"managed_id": "relay-1", "esphome_node_name": "alarm_relay"},
            data,
        ))

        self.assertEqual([
            {
                "device": "alarm-relay",
                "frames": [
                    {"v": "8714854:1", "t": 0},
                    {"v": "14747401:4", "t": 49},
                    {"v": "opaque-value", "t": 98},
                ],
            }
        ], envelopes)

    def test_direct_ingest_normalizer_keeps_canonical_protocol_suffix(self):
        self.assertEqual(
            [{"v": "8714854:1", "t": 0}],
            self.normalize([{"v": "8714854:1", "t": 0}]),
        )

    def test_malformed_payload_is_rejected_without_semantic_fallback(self):
        manager, envelopes = self._runtime()
        with self.assertRaisesRegex(RuntimeError, "rf_payload_invalid_json"):
            asyncio.run(manager._handle_rf_sensor_ingress(
                {"managed_id": "relay-1", "esphome_node_name": "alarm_relay"},
                {"device": "alarm-relay", "payload": "not json"},
            ))
        self.assertEqual([], envelopes)
        diagnostics = manager._relay_runtime["relay-1"]
        self.assertEqual(1, diagnostics["received_count"])
        self.assertEqual(1, diagnostics["rejected_count"])
        self.assertEqual(
            "rf_payload_invalid_json", diagnostics["last_rejection_reason"]
        )

    def test_external_compatibility_events_are_opt_in_output_only(self):
        events = []
        enabled = {"value": False}
        bridge = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                get_rf_bridge=lambda: {
                    "emit_compat_events": enabled["value"],
                }
            ),
            hass=types.SimpleNamespace(
                bus=types.SimpleNamespace(
                    async_fire=lambda event_type, payload: events.append(
                        (event_type, copy.deepcopy(payload))
                    )
                )
            ),
        )
        bridge.maybe_forward_compat_event = types.MethodType(
            type(self).compat_method,
            bridge,
        )

        for internal_event in COMPAT_FORWARD_MAP:
            bridge.maybe_forward_compat_event(
                internal_event,
                {"sensor_id": "sensor-1"},
            )
        self.assertEqual([], events)

        enabled["value"] = True
        for internal_event in COMPAT_FORWARD_MAP:
            bridge.maybe_forward_compat_event(
                internal_event,
                {"sensor_id": "sensor-1"},
            )

        self.assertEqual(set(COMPAT_FORWARD_MAP.values()), {
            event_type for event_type, _payload in events
        })
        for _event_type, payload in events:
            self.assertEqual("sensor-1", payload["sensor_id"])
            self.assertTrue(COMPAT_MARKERS.items() <= payload.items())


if __name__ == "__main__":
    unittest.main()
