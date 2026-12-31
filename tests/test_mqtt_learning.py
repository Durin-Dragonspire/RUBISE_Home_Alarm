"""MQTT learn mode: capture while the user triggers a sensor, then propose."""
from __future__ import annotations

import asyncio
import json
import types
import unittest
from unittest.mock import AsyncMock

import mqtt_learning
from mqtt_learning import MQTTLearnSession, pair_codes, validate_learn_topic
from mqtt_runtime import MQTTRuntime
from test_mqtt_reliability import Broker, MemoryStore, manager_class


class Clock:
    def __init__(self):
        self.now = 1000.0

    def __call__(self):
        return self.now


def session(preset_id="zigbee2mqtt", **kwargs):
    clock = Clock()
    return MQTTLearnSession(preset_id, clock=clock, **kwargs), clock


class LearnSessionTests(unittest.TestCase):
    def test_zigbee2mqtt_door_is_ranked_first_and_uses_hint(self):
        learn, clock = session()
        learn.observe("zigbee2mqtt/Kitchen Temp", json.dumps({"temperature": 21.5, "humidity": 40}))
        clock.now += 1
        learn.observe("zigbee2mqtt/Front Door", json.dumps({"contact": False, "battery": 90, "linkquality": 120}))
        clock.now += 1
        learn.observe("zigbee2mqtt/Kitchen Temp", json.dumps({"temperature": 21.6, "humidity": 41}))
        clock.now += 1
        learn.observe("zigbee2mqtt/Front Door", json.dumps({"contact": True, "battery": 90, "linkquality": 110}))
        snapshot = learn.snapshot()
        first = snapshot["candidates"][0]
        self.assertEqual(first["device"], "Front Door")
        proposal = first["proposal"]
        self.assertEqual(proposal["json_state_path"], "contact")
        self.assertEqual(proposal["sensor_type"], "door")
        self.assertEqual((proposal["active_values"], proposal["inactive_values"]), (["false"], ["true"]))
        self.assertTrue(proposal["confirmed"])
        self.assertEqual(proposal["battery_path"], "battery")
        self.assertEqual(proposal["availability"]["topic"], "zigbee2mqtt/Front Door/availability")
        temp = next(item for item in snapshot["candidates"] if item["device"] == "Kitchen Temp")
        self.assertIsNone(temp["proposal"])

    def test_learned_polarity_without_retained_state(self):
        learn, clock = session("esphome")
        learn.observe("garage/binary_sensor/side_door/state", "ON")
        clock.now += 2
        learn.observe("garage/binary_sensor/side_door/state", "OFF")
        proposal = learn.snapshot()["candidates"][0]["proposal"]
        self.assertEqual((proposal["active_values"], proposal["inactive_values"]), (["ON"], ["OFF"]))
        self.assertTrue(proposal["confirmed"])
        self.assertEqual(proposal["availability"]["topic"], "garage/status")

    def test_retained_value_is_the_resting_state(self):
        learn, clock = session("tasmota")
        learn.observe("stat/sonoff/POWER", "OFF", retained=True)
        clock.now += 1
        learn.observe("stat/sonoff/POWER", "ON")
        proposal = learn.snapshot()["candidates"][0]["proposal"]
        self.assertEqual((proposal["active_values"], proposal["inactive_values"]), (["ON"], ["OFF"]))
        self.assertFalse(proposal["confirmed"])
        learn.observe("stat/sonoff/POWER", "OFF")
        self.assertTrue(learn.snapshot()["candidates"][0]["proposal"]["confirmed"])

    def test_shelly_open_close_text(self):
        learn, clock = session("shelly")
        learn.observe("shellies/dw2/sensor/state", "close")
        clock.now += 1
        learn.observe("shellies/dw2/sensor/state", "open")
        proposal = learn.snapshot()["candidates"][0]["proposal"]
        self.assertEqual(proposal["sensor_type"], "door")
        self.assertEqual((proposal["active_values"], proposal["inactive_values"]), (["open"], ["close"]))

    def test_rf_codes_become_candidates_with_next_code(self):
        learn, clock = session("tasmota_rf")
        for _ in range(4):
            learn.observe("tele/rfbridge/RESULT", json.dumps({"RfReceived": {"Sync": 9000, "Data": "AAA111"}}))
        clock.now += 3
        learn.observe("tele/rfbridge/RESULT", json.dumps({"RfReceived": {"Sync": 9000, "Data": "AAA222"}}))
        learn.observe("tele/rfbridge/STATE", json.dumps({"Uptime": "1T"}))
        candidates = learn.snapshot()["candidates"]
        by_code = {item["id_value"]: item for item in candidates}
        self.assertEqual(set(by_code), {"AAA111", "AAA222"})
        first = by_code["AAA111"]["proposal"]
        self.assertEqual(first["match_sensor_id"], "AAA111")
        self.assertEqual(first["next_code"], "AAA222")
        self.assertEqual(first["auto_clear_seconds"], 5)
        door = pair_codes(first, first["next_code"])
        self.assertEqual(door["match_sensor_id"], ["AAA111", "AAA222"])
        self.assertEqual(door["inactive_values"], ["AAA222"])
        self.assertFalse(door["event_only"])

    def test_rtl_433_state_field_beats_code_only(self):
        learn, clock = session("rtl_433")
        learn.observe("rtl_433/pi/events", json.dumps({"model": "Honeywell-Security", "id": 123, "contact_open": 1, "battery_ok": 1}))
        clock.now += 1
        learn.observe("rtl_433/pi/events", json.dumps({"model": "Honeywell-Security", "id": 123, "contact_open": 0, "battery_ok": 1}))
        proposal = learn.snapshot()["candidates"][0]["proposal"]
        self.assertEqual(proposal["json_state_path"], "contact_open")
        self.assertEqual((proposal["active_values"], proposal["inactive_values"]), (["1"], ["0"]))
        self.assertEqual(proposal["match_sensor_id"], "123")
        self.assertEqual(proposal["battery_ok_path"], "battery_ok")

    def test_limits_expiry_and_exclusions(self):
        learn, clock = session("generic", topic="house/#", excluded=lambda topic: topic.endswith("/pin"))
        learn.observe("house/keypad/pin", "1234")
        self.assertEqual(learn.snapshot()["candidates"], [])
        for index in range(mqtt_learning.MAX_CANDIDATES + 5):
            learn.observe(f"house/device{index}", "ON")
        self.assertEqual(learn.snapshot()["candidate_count"], mqtt_learning.MAX_CANDIDATES)
        self.assertGreater(learn.dropped, 0)
        clock.now += learn.duration + 1
        self.assertFalse(learn.active())
        learn.observe("house/late", "ON")
        self.assertNotIn("house/late", learn.candidates)

    def test_oversized_and_garbage_payloads_never_raise(self):
        learn, _clock = session("generic", topic="house/#")
        learn.observe("house/big", b"x" * (mqtt_learning.MAX_MQTT_PAYLOAD_BYTES + 1))
        learn.observe("house/bin", b"\xff\xfe")
        learn.observe("house/obj", object())
        self.assertNotIn("house/big", learn.candidates)

    def test_learn_topic_validation(self):
        for bad in ("#", "+/#", "+/+", "a/#/b", "a/b+", ""):
            with self.assertRaises(ValueError, msg=bad):
                validate_learn_topic(bad)
        self.assertEqual(validate_learn_topic("home/+/433toMQTT"), "home/+/433toMQTT")


class ManagerLearnTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.broker = Broker()
        cls, self.cfg = manager_class(self.broker)
        self.cfg["enabled"] = True
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {}}, loop=asyncio.get_running_loop(), async_create_task=asyncio.create_task,
            config_entries=types.SimpleNamespace(async_loaded_entries=lambda domain: [object()]),
            bus=types.SimpleNamespace(async_listen=lambda name, callback: (lambda: None)),
        )
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": {"front_door": {"sensor_id": "front_door", "bindings": []}}}, "modes": {}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        alarm = types.SimpleNamespace(alarm_state="disarmed", _process_normalized_sensor_event=AsyncMock())
        self.manager = cls(self.hass, self.storage, alarm)
        self.manager._runtime = MQTTRuntime(MemoryStore())
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.manager.async_unload()

    def deliver(self, topic, payload, retain=False):
        for subscribed, callback in list(self.broker.subscriptions):
            if subscribed == "zigbee2mqtt/#" and topic.startswith("zigbee2mqtt/"):
                callback(types.SimpleNamespace(topic=topic, payload=payload, retain=retain, qos=0))

    async def test_learning_subscribes_records_and_unsubscribes(self):
        status = await self.manager.async_start_learning("zigbee2mqtt", duration_seconds=60)
        self.assertTrue(status["active"])
        self.assertIn("zigbee2mqtt/#", [topic for topic, _cb in self.broker.subscriptions])
        self.deliver("zigbee2mqtt/Front Door", json.dumps({"contact": False}))
        self.deliver("home_alarm/state", "disarmed")
        candidates = self.manager.learning_status()["candidates"]
        self.assertEqual([item["device"] for item in candidates], ["Front Door"])
        stopped = await self.manager.async_stop_learning()
        self.assertFalse(stopped["active"])
        self.assertNotIn("zigbee2mqtt/#", [topic for topic, _cb in self.broker.subscriptions])
        self.assertEqual(len(stopped["candidates"]), 1)

    async def test_learning_explains_what_is_not_ready(self):
        self.cfg["enabled"] = False
        with self.assertRaisesRegex(ValueError, "mqtt_bridge_off"):
            await self.manager.async_start_learning("zigbee2mqtt")
        self.cfg["enabled"] = True
        self.broker.connected = False
        with self.assertRaisesRegex(ValueError, "broker_disconnected"):
            await self.manager.async_start_learning("zigbee2mqtt")
        with self.assertRaisesRegex(ValueError, "broker_disconnected"):
            await self.manager.async_zigbee2mqtt_devices("zigbee2mqtt")
        self.broker.connected = True
        self.hass.config_entries = types.SimpleNamespace(async_loaded_entries=lambda domain: [])
        with self.assertRaisesRegex(ValueError, "ha_mqtt_not_set_up"):
            await self.manager.async_start_learning("zigbee2mqtt")

    async def test_zigbee2mqtt_device_list_is_read_once(self):
        self.broker.retained["zigbee2mqtt/bridge/devices"] = json.dumps([
            {"friendly_name": "Front Door", "definition": {"exposes": [{"type": "binary", "property": "contact"}]}},
        ])
        rows = await self.manager.async_zigbee2mqtt_devices("zigbee2mqtt")
        self.assertEqual(rows[0]["suggested_sensor_id"], "front_door_2")
        self.assertNotIn("zigbee2mqtt/bridge/devices", [topic for topic, _cb in self.broker.subscriptions])

    async def test_zigbee2mqtt_missing_device_list_times_out(self):
        with self.assertRaisesRegex(ValueError, "zigbee2mqtt_devices_unavailable"):
            await self.manager.async_zigbee2mqtt_devices("zigbee2mqtt", timeout=0.01)


if __name__ == "__main__":
    unittest.main()
