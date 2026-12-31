"""MQTT is the one source that stops listening to a disabled sensor entirely."""
from __future__ import annotations

import asyncio
import json
import types
import unittest
from unittest.mock import AsyncMock

from mqtt_runtime import MQTTRuntime
from test_mqtt_protocol_fixes import FakeLoop
from test_mqtt_reliability import Broker, MemoryStore, manager_class

TOPIC = "zigbee2mqtt/Case"
AVAILABILITY = f"{TOPIC}/availability"


def door_config(**extra):
    return {
        "topic": TOPIC, "payload_format": "json", "json_state_path": "contact",
        "open_payloads": ["false"], "closed_payloads": ["true"],
        "battery_low_path": "battery_low", "tamper_path": "tamper",
        "supervision_hours": 1,
        "availability": {"topic": AVAILABILITY, "online_payloads": ["online"],
                         "offline_payloads": ["offline"]},
        **extra,
    }


def sensor(*, enabled=False, sensor_type="door", config=None, binding_id="b1"):
    return {
        "sensor_type": sensor_type, "sensor_name": "Case", "sensor_instance_id": "i1",
        "enabled": enabled,
        "bindings": [{"id": binding_id, "kind": "mqtt_state", "config": config or door_config()}],
    }


class DisabledMqttTamperTests(unittest.IsolatedAsyncioTestCase):
    async def start(self, sensors):
        self.broker = Broker()
        cls, self.cfg = manager_class(self.broker)
        self.cfg["enabled"] = True
        self.cfg["sensor_bindings"]["enabled"] = True
        self.fake_loop = FakeLoop(asyncio.get_running_loop())
        self.bus_events = []
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {}}, loop=self.fake_loop, async_create_task=asyncio.create_task,
            config_entries=types.SimpleNamespace(async_loaded_entries=lambda domain: [object()]),
            bus=types.SimpleNamespace(
                async_listen=lambda name, callback: (lambda: None),
                async_fire=lambda event_type, data, **kwargs: self.bus_events.append((event_type, dict(data))),
            ),
        )
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": sensors}, "modes": {}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        self.alarm = types.SimpleNamespace(alarm_state="disarmed", _process_normalized_sensor_event=AsyncMock())
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.manager._runtime = MQTTRuntime(MemoryStore())
        await self.manager.async_setup()
        self.addAsyncCleanup(self.manager.async_unload)

    def subscribed(self, topic):
        return [callback for name, callback in self.broker.subscriptions if name == topic]

    async def send(self, payload, *, retain=False):
        msg = types.SimpleNamespace(topic=TOPIC, payload=json.dumps(payload), retain=retain, qos=0)
        for callback in self.subscribed(TOPIC):
            callback(msg)
        for _ in range(20):
            await asyncio.sleep(0)

    def issues(self):
        return [(data["sensor_id"], data["issue"], data["active"], data["notify"])
                for event, data in self.bus_events if event == "home_alarm_sensor_health"]

    def forwarded(self):
        return [call.args[0] for call in self.alarm._process_normalized_sensor_event.await_args_list]

    async def test_tamper_from_a_disabled_sensor_is_reported(self):
        await self.start({"case": sensor()})
        await self.send({"contact": True, "tamper": True})
        self.assertEqual([("case", "tamper", True, True)], self.issues())

    async def test_disabled_sensor_state_never_reaches_the_alarm(self):
        await self.start({"case": sensor()})
        await self.send({"contact": False, "tamper": True})
        self.assertEqual([], self.forwarded())

    async def test_battery_stays_off(self):
        await self.start({"case": sensor()})
        await self.send({"contact": True, "battery_low": True})
        self.assertEqual([], self.issues())

    async def test_offline_and_silence_stay_off(self):
        await self.start({"case": sensor()})
        self.assertEqual([], self.subscribed(AVAILABILITY))
        await self.send({"contact": True, "tamper": False})
        self.manager._check_supervision(now=10 ** 9)
        self.assertEqual([], self.issues())

    async def test_disabled_sensor_is_not_counted_in_health(self):
        await self.start({"case": sensor()})
        await self.send({"contact": True, "tamper": True})
        self.assertEqual(0, self.manager.health_summary()["sensors"])

    async def test_sensor_without_a_tamper_source_is_not_subscribed(self):
        config = door_config()
        config.pop("tamper_path")
        await self.start({"case": sensor(config=config)})
        self.assertEqual([], self.subscribed(TOPIC))

    async def test_tamper_cooldown_and_clear_match_an_enabled_sensor(self):
        await self.start({"case": sensor()})
        await self.send({"tamper": True})
        await self.send({"tamper": True})
        await self.send({"tamper": False})
        await self.send({"tamper": True})
        self.assertEqual(
            [("case", "tamper", True, True), ("case", "tamper", False, False), ("case", "tamper", True, False)],
            self.issues(),
        )

    async def test_message_for_another_device_is_ignored(self):
        config = door_config(match_sensor_id="wanted", json_sensor_id_path="id")
        await self.start({"case": sensor(config=config)})
        await self.send({"id": "other", "contact": True, "tamper": True})
        self.assertEqual([], self.issues())
        await self.send({"id": "wanted", "contact": True, "tamper": True})
        self.assertEqual([("case", "tamper", True, True)], self.issues())

    async def test_retained_message_follows_the_binding_policy(self):
        await self.start({"case": sensor(config=door_config(retained_policy="ignore"))})
        await self.send({"contact": True, "tamper": True}, retain=True)
        self.assertEqual([], self.issues())

    async def test_tamper_type_sensor_forwards_without_alarm_authority(self):
        config = {"topic": TOPIC, "payload_format": "json", "json_state_path": "state",
                  "open_payloads": ["ON"], "closed_payloads": ["OFF"]}
        await self.start({"case": sensor(sensor_type="tamper", config=config)})
        await self.send({"state": "ON"})
        forwarded = self.forwarded()
        self.assertEqual(1, len(forwarded))
        self.assertTrue(forwarded[0]["suppress_alarm_trigger"])
        self.assertEqual("case", forwarded[0]["sensor_id"])

    async def test_topic_shared_with_an_enabled_sensor_serves_both(self):
        enabled_config = door_config(match_sensor_id="live", json_sensor_id_path="id")
        enabled_config.pop("tamper_path")
        disabled_config = door_config(match_sensor_id="dead", json_sensor_id_path="id")
        await self.start({
            "live": sensor(enabled=True, config=enabled_config, binding_id="b2"),
            "case": sensor(config=disabled_config),
        })
        self.assertEqual(1, len(self.subscribed(TOPIC)))
        await self.send({"id": "dead", "contact": False, "tamper": True})
        self.assertEqual([("case", "tamper", True, True)], self.issues())
        self.assertEqual([], self.forwarded())
        await self.send({"id": "live", "contact": False})
        self.assertEqual(["live"], [item["sensor_id"] for item in self.forwarded()])

    async def test_shared_topic_with_a_real_binding_conflict_still_carries_tamper(self):
        first = door_config()
        first.pop("tamper_path")
        second = door_config()
        second.pop("tamper_path")
        await self.start({
            "one": sensor(enabled=True, config=first, binding_id="b2"),
            "two": sensor(enabled=True, config=second, binding_id="b3"),
            "case": sensor(),
        })
        self.assertIn(TOPIC, self.manager._binding_conflict_topics)
        await self.send({"contact": False, "tamper": True})
        self.assertEqual([("case", "tamper", True, True)], self.issues())
        self.assertEqual([], self.forwarded())

    async def test_reserved_topic_is_not_subscribed_for_a_disabled_sensor(self):
        reserved = "home_alarm/command"
        await self.start({"case": sensor(config=door_config(topic=reserved))})
        conflicts = [item for item in self.manager._topic_conflicts if item.get("sensor_id") == "case"]
        self.assertEqual([], conflicts)
        self.assertEqual({}, self.manager._tamper_only_topics)


if __name__ == "__main__":
    unittest.main()
