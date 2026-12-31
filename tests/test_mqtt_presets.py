"""MQTT ecosystem presets, Zigbee2MQTT import and the binding builder."""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

import mqtt_presets as presets
from mqtt_diagnostics import evaluate_binding_payload

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")

Z2M_DEVICES = [
    {"type": "Coordinator", "friendly_name": "Coordinator"},
    {
        "friendly_name": "Front Door", "ieee_address": "0x00158d0001", "type": "EndDevice",
        "definition": {"model": "MCCGQ11LM", "vendor": "Aqara", "description": "Door sensor", "exposes": [
            {"type": "binary", "property": "contact", "value_on": False, "value_off": True},
            {"type": "numeric", "property": "battery"},
            {"type": "numeric", "property": "linkquality"},
        ]},
    },
    {
        "friendly_name": "hall/motion", "type": "EndDevice",
        "definition": {"model": "RTCGQ11LM", "vendor": "Aqara", "exposes": [
            {"type": "binary", "property": "occupancy"},
            {"type": "binary", "property": "tamper"},
        ]},
    },
    {
        "friendly_name": "Keyfob", "type": "EndDevice",
        "definition": {"model": "WXKG01LM", "exposes": [
            {"type": "enum", "property": "action", "values": ["single", "double", "hold"]},
        ]},
    },
    {
        "friendly_name": "Plug", "type": "Router",
        "definition": {"model": "ZNCZ02LM", "exposes": [
            {"type": "switch", "features": [{"type": "binary", "property": "state"}]},
        ]},
    },
]


class PresetTests(unittest.TestCase):
    def test_catalog_lists_every_preset(self):
        ids = {row["id"] for row in presets.preset_catalog()}
        self.assertEqual(ids, set(presets.PRESETS))
        self.assertTrue(next(row for row in presets.preset_catalog() if row["id"] == "zigbee2mqtt")["import"])

    def test_learn_topics(self):
        self.assertEqual(presets.learn_topics("zigbee2mqtt", base_topic="z2m"), ["z2m/#"])
        self.assertIn("tele/+/RESULT", presets.learn_topics("tasmota_rf"))
        with self.assertRaisesRegex(ValueError, "topic_required"):
            presets.learn_topics("generic")
        with self.assertRaisesRegex(ValueError, "invalid_base_topic"):
            presets.learn_topics("zigbee2mqtt", base_topic="z2m/#")
        with self.assertRaisesRegex(ValueError, "unknown_preset"):
            presets.learn_topics("nope")

    def test_zigbee2mqtt_skips_bridge_and_command_topics(self):
        self.assertTrue(presets.skip_topic("zigbee2mqtt", "zigbee2mqtt/bridge/devices"))
        self.assertTrue(presets.skip_topic("zigbee2mqtt", "zigbee2mqtt/Front Door/set"))
        self.assertTrue(presets.skip_topic("zigbee2mqtt", "zigbee2mqtt/Front Door/availability"))
        self.assertFalse(presets.skip_topic("zigbee2mqtt", "zigbee2mqtt/Front Door"))

    def test_availability_templates(self):
        z2m = presets.availability_for("zigbee2mqtt", "zigbee2mqtt/hall/motion")
        self.assertEqual(z2m["topic"], "zigbee2mqtt/hall/motion/availability")
        self.assertEqual(z2m["json_path"], "state")
        self.assertEqual(presets.availability_for("tasmota", "stat/sonoff1/POWER")["topic"], "tele/sonoff1/LWT")
        self.assertEqual(presets.availability_for("esphome", "garage/binary_sensor/door/state")["topic"], "garage/status")
        self.assertEqual(presets.availability_for("shelly", "shellies/shellydw2-1/sensor/state")["topic"], "shellies/shellydw2-1/online")
        self.assertEqual(presets.availability_for("shelly", "shellyplus1-ab/status/input:0")["topic"], "shellyplus1-ab/online")
        self.assertIsNone(presets.availability_for("rtl_433", "rtl_433/host/events"))

    def test_zigbee2mqtt_import_maps_exposes(self):
        rows = presets.zigbee2mqtt_devices(Z2M_DEVICES, bound_topics={"zigbee2mqtt/Keyfob"})
        by_name = {row["friendly_name"]: row for row in rows}
        self.assertEqual(set(by_name), {"Front Door", "hall/motion", "Keyfob"})
        door = by_name["Front Door"]
        self.assertEqual(door["sensor_type"], "door")
        self.assertEqual(door["proposal"]["active_values"], ["false"])
        self.assertEqual(door["proposal"]["battery_path"], "battery")
        self.assertEqual(door["proposal"]["signal_path"], "linkquality")
        motion = by_name["hall/motion"]
        self.assertEqual(motion["proposal"]["topic"], "zigbee2mqtt/hall/motion")
        self.assertEqual(motion["proposal"]["tamper_path"], "tamper")
        self.assertEqual(by_name["Keyfob"]["proposal"]["active_values"], ["single", "double", "hold"])
        self.assertTrue(by_name["Keyfob"]["already_bound"])

    def test_zigbee2mqtt_contact_true_means_closed_end_to_end(self):
        door = presets.zigbee2mqtt_devices(Z2M_DEVICES)[0]
        cfg = presets.binding_config(door["proposal"], door["sensor_type"])
        self.assertEqual(cfg["open_payloads"], ["false"])
        self.assertEqual(cfg["closed_payloads"], ["true"])
        self.assertEqual(cfg["retained_policy"], "state_only")
        sensor = {"sensor_type": "door"}
        self.assertEqual(evaluate_binding_payload(json.dumps({"contact": True, "battery": 91}), sensor, cfg)["mapped_state"], "closed")
        self.assertEqual(evaluate_binding_payload(json.dumps({"contact": False}), sensor, cfg)["mapped_state"], "open")

    def test_binding_config_per_type_and_code_gateways(self):
        proposal = {"topic": "tele/rf/RESULT", "payload_format": "json", "json_state_path": "RfReceived.Data",
                    "json_sensor_id_path": "RfReceived.Data", "match_sensor_id": "A1B2C3",
                    "active_values": ["A1B2C3"], "retrigger_seconds": 2, "auto_clear_seconds": 5, "preset": "tasmota_rf"}
        cfg = presets.binding_config(proposal, "pir")
        self.assertEqual(cfg["active_payloads"], ["A1B2C3"])
        self.assertEqual(cfg["auto_clear_seconds"], 5)
        self.assertEqual(cfg["retained_policy"], "ignore")
        payload = json.dumps({"RfReceived": {"Data": "A1B2C3"}})
        self.assertTrue(evaluate_binding_payload(payload, {"sensor_type": "pir"}, cfg)["accepted"])
        other = json.dumps({"RfReceived": {"Data": "FFFFFF"}})
        self.assertEqual(evaluate_binding_payload(other, {"sensor_type": "pir"}, cfg)["reason"], "sensor_id_mismatch")
        water = presets.binding_config({"topic": "t", "active_values": ["1"], "inactive_values": ["0"]}, "water")
        self.assertEqual((water["wet_payloads"], water["dry_payloads"]), (["1"], ["0"]))

    def test_two_code_door_matches_both_codes(self):
        proposal = {"topic": "home/gw/433toMQTT", "payload_format": "json", "json_state_path": "value",
                    "json_sensor_id_path": "value", "match_sensor_id": ["1111", "2222"],
                    "active_values": ["1111"], "inactive_values": ["2222"], "auto_clear_seconds": 5}
        cfg = presets.binding_config(proposal, "door")
        self.assertNotIn("auto_clear_seconds", cfg)
        sensor = {"sensor_type": "door"}
        self.assertEqual(evaluate_binding_payload('{"value": 1111}', sensor, cfg)["mapped_state"], "open")
        self.assertEqual(evaluate_binding_payload('{"value": 2222}', sensor, cfg)["mapped_state"], "closed")
        self.assertEqual(evaluate_binding_payload('{"value": 3333}', sensor, cfg)["reason"], "sensor_id_mismatch")

    def test_suggested_sensor_ids_are_unique_and_valid(self):
        first = presets.suggested_sensor_id("Front Door", {"front_door"})
        self.assertEqual(first, "front_door_2")
        self.assertRegex(presets.suggested_sensor_id("Ñ!!", set()), r"^[a-z0-9_]+$")

    def test_panel_mapping_fields_match_server(self):
        source = (ROOT / "www/home_alarm/components/sensors.js").read_text(encoding="utf-8")
        body = source[source.index("_mappingListsForType(sensorType"):]
        body = body[:body.index("return result;")]
        self.assertIn('["door", "contact", "window"]', body)
        self.assertIn('type === "water"', body)
        self.assertIn('["smoke", "co", "vibration"]', body)
        for sensor_type, fields in presets.TYPE_MAPPING_FIELDS.items():
            self.assertIn(sensor_type, body)
            for field in fields:
                self.assertIn(f"result.{field}", body)


class OverlapTests(unittest.TestCase):
    def test_list_ids_overlap_only_when_they_share_a_code(self):
        from mqtt_runtime import binding_filters_overlap
        base = {"payload_format": "json", "json_sensor_id_path": "value"}
        self.assertFalse(binding_filters_overlap({**base, "match_sensor_id": ["1", "2"]}, {**base, "match_sensor_id": "3"}))
        self.assertTrue(binding_filters_overlap({**base, "match_sensor_id": ["1", "2"]}, {**base, "match_sensor_id": ["2", "4"]}))


if __name__ == "__main__":
    unittest.main()
