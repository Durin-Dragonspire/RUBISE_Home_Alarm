"""MQTT binding protocol fixes: JSON values, attribute-only messages,
duplicate states, retrigger bursts and auto-clear."""
from __future__ import annotations

import ast
import asyncio
import json
import types
import unittest
from pathlib import Path
from unittest.mock import AsyncMock

import mqtt_diagnostics
import sensor_states
from mqtt_diagnostics import evaluate_binding_payload
from mqtt_runtime import MQTTRuntime
from test_mqtt_reliability import Broker, MemoryStore, manager_class

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")

Z2M_DOOR = {
    "payload_format": "json",
    "json_state_path": "contact",
    # Zigbee2MQTT: contact true means the magnet is touching, i.e. closed.
    "open_payloads": ["false"],
    "closed_payloads": ["true"],
}


class EvaluatorTests(unittest.TestCase):
    def test_json_booleans_match_lowercase_mappings(self):
        door = {"sensor_type": "door"}
        opened = evaluate_binding_payload(json.dumps({"contact": False}), door, Z2M_DOOR)
        closed = evaluate_binding_payload(json.dumps({"contact": True}), door, Z2M_DOOR)
        self.assertTrue(opened["accepted"])
        self.assertEqual(opened["mapped_state"], "open")
        self.assertEqual(closed["mapped_state"], "closed")

    def test_json_booleans_match_any_case_even_when_case_sensitive(self):
        cfg = {"payload_format": "json", "json_state_path": "occupancy",
               "active_payloads": ["True"], "inactive_payloads": ["FALSE"], "case_sensitive": True}
        pir = {"sensor_type": "pir"}
        self.assertEqual(evaluate_binding_payload('{"occupancy": true}', pir, cfg)["interpreted_state"], "active")
        self.assertEqual(evaluate_binding_payload('{"occupancy": false}', pir, cfg)["interpreted_state"], "inactive")

    def test_text_payloads_stay_case_sensitive(self):
        cfg = {"payload_format": "text", "active_payloads": ["ON"], "inactive_payloads": ["OFF"]}
        self.assertFalse(evaluate_binding_payload(b"on", {"sensor_type": "pir"}, cfg)["accepted"])

    def test_whole_floats_and_nested_paths(self):
        cfg = {"payload_format": "json", "json_state_path": "sensor.value",
               "active_payloads": ["1"], "inactive_payloads": ["0"]}
        result = evaluate_binding_payload('{"sensor": {"value": 1.0}}', {"sensor_type": "pir"}, cfg)
        self.assertTrue(result["accepted"])
        self.assertEqual(result["normalized_payload"], "1")

    def test_missing_state_field_is_ignored_not_rejected(self):
        result = evaluate_binding_payload('{"battery": 87, "linkquality": 120}', {"sensor_type": "door"}, Z2M_DOOR)
        self.assertFalse(result["accepted"])
        self.assertTrue(result["ignored"])
        self.assertEqual(result["reason"], "state_field_absent")
        self.assertEqual(result["raw_object"]["battery"], 87)

    def test_null_state_is_present_but_unmapped(self):
        result = evaluate_binding_payload('{"contact": null}', {"sensor_type": "door"}, Z2M_DOOR)
        self.assertEqual(result["reason"], "payload_not_mapped")

    def test_retrigger_and_auto_clear_defaults(self):
        self.assertEqual(mqtt_diagnostics.binding_retrigger_seconds({}, "remote"), 2)
        self.assertEqual(mqtt_diagnostics.binding_retrigger_seconds({}, "pir"), 0)
        self.assertEqual(mqtt_diagnostics.binding_retrigger_seconds({"retrigger_seconds": "9999"}, "pir"), 3600)
        self.assertEqual(mqtt_diagnostics.binding_auto_clear_seconds({"auto_clear_seconds": 5, "detected_payloads": ["X"]}, "pir"), 5)
        # A sensor that reports its own clear state is never cleared by a timer.
        self.assertEqual(mqtt_diagnostics.binding_auto_clear_seconds(
            {"auto_clear_seconds": 5, "active_payloads": ["ON"], "inactive_payloads": ["OFF"]}, "pir"), 0)
        self.assertEqual(mqtt_diagnostics.opposite_state("wet"), "dry")
        self.assertEqual(mqtt_diagnostics.opposite_state("detected"), "clear")


class AlarmGateTests(unittest.TestCase):
    def test_dry_is_an_inactive_state(self):
        tree = ast.parse((ROOT / "alarm_control_panel.py").read_text(encoding="utf-8"))
        aliases = {
            node.target.id: node.value.id
            for node in tree.body
            if isinstance(node, ast.AnnAssign) and getattr(node.target, "id", "") in {"_ACTIVE_SENSOR_STATES", "_INACTIVE_SENSOR_STATES"}
        }
        self.assertEqual(aliases, {"_ACTIVE_SENSOR_STATES": "ACTIVE_SENSOR_STATES",
                                   "_INACTIVE_SENSOR_STATES": "INACTIVE_SENSOR_STATES"})
        self.assertIn("dry", sensor_states.INACTIVE_SENSOR_STATES)
        self.assertIn("wet", sensor_states.ACTIVE_SENSOR_STATES)

    def test_active_and_clear_words_never_overlap(self):
        self.assertFalse(sensor_states.ACTIVE_SENSOR_STATES & sensor_states.INACTIVE_SENSOR_STATES)
        self.assertFalse(sensor_states.PRESENCE_ACTIVE_STATES & sensor_states.INACTIVE_SENSOR_STATES)

    def test_mqtt_direct_states_are_the_shared_words(self):
        self.assertEqual(mqtt_diagnostics._DIRECT_JSON_STATES,
                         sensor_states.ACTIVE_SENSOR_STATES | sensor_states.INACTIVE_SENSOR_STATES)
        for word in sensor_states.ACTIVE_SENSOR_STATES:
            result = evaluate_binding_payload(json.dumps({"state": word}), {"sensor_type": "unknown"},
                                              {"payload_format": "json", "active_payloads": ["x"]})
            self.assertEqual(result["interpreted_state"], "active", word)


class FakeLoop:
    def __init__(self, loop):
        self._loop = loop
        self.timers = []

    def call_later(self, delay, callback, *args):
        handle = types.SimpleNamespace(delay=delay, callback=callback, cancelled=False)
        handle.cancel = lambda: setattr(handle, "cancelled", True)
        self.timers.append(handle)
        return handle

    def __getattr__(self, name):
        return getattr(self._loop, name)


class BindingRuntimeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.broker = Broker()
        cls, self.cfg = manager_class(self.broker)
        self.cfg["enabled"] = True
        self.cfg["sensor_bindings"]["enabled"] = True
        self.fake_loop = FakeLoop(asyncio.get_running_loop())
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {}}, loop=self.fake_loop, async_create_task=asyncio.create_task,
            config_entries=types.SimpleNamespace(async_loaded_entries=lambda domain: [object()]),
            bus=types.SimpleNamespace(async_listen=lambda name, callback: (lambda: None)),
        )
        self.sensors = {}
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": self.sensors}, "modes": {}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        self.alarm = types.SimpleNamespace(alarm_state="disarmed", _process_normalized_sensor_event=AsyncMock())
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.manager._runtime = MQTTRuntime(MemoryStore())
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.manager.async_unload()

    def add_sensor(self, sensor_id, sensor_type, config):
        sensor = {
            "sensor_type": sensor_type, "sensor_name": sensor_id, "sensor_instance_id": f"i-{sensor_id}",
            "enabled": True, "bindings": [{"id": f"b-{sensor_id}", "kind": "mqtt_state", "config": config}],
        }
        self.sensors[sensor_id] = sensor
        return sensor

    async def send(self, sensor_id, payload):
        sensor = self.sensors[sensor_id]
        binding = sensor["bindings"][0]
        msg = types.SimpleNamespace(topic=binding["config"]["topic"], payload=payload, retain=False, qos=0)
        await self.manager._handle_binding_topic_message(msg, binding["config"]["topic"])

    def forwarded(self):
        return [call.args[0]["state"] for call in self.alarm._process_normalized_sensor_event.await_args_list]

    def rejection_events(self):
        return [
            json.loads(payload) for topic, payload, _retain in self.broker.messages
            if topic.endswith("/event") and "MQTT_SENSOR_EVENT_REJECTED" in str(payload)
        ]

    async def test_repeated_door_state_is_forwarded_once(self):
        self.add_sensor("door", "door", {**Z2M_DOOR, "topic": "zigbee2mqtt/front_door"})
        await self.manager.async_reload()
        for payload in ({"contact": True}, {"contact": True, "battery": 90}, {"contact": False},
                        {"contact": False, "linkquality": 80}, {"contact": True}):
            await self.send("door", json.dumps(payload))
        self.assertEqual(self.forwarded(), ["closed", "open", "closed"])
        reasons = [event["reason"] for event in self.manager.diagnostics.events()]
        self.assertIn("duplicate_state", reasons)

    async def test_invalidated_message_does_not_mask_the_next_report(self):
        self.add_sensor("door", "door", {**Z2M_DOOR, "topic": "zigbee2mqtt/front_door"})
        await self.manager.async_reload()

        async def disable_during_processing(payload, execution_guard=None):
            self.cfg["sensor_bindings"]["enabled"] = False

        self.alarm._process_normalized_sensor_event.side_effect = disable_during_processing
        await self.send("door", json.dumps({"contact": False}))
        self.alarm._process_normalized_sensor_event.side_effect = None
        self.cfg["sensor_bindings"]["enabled"] = True
        await self.send("door", json.dumps({"contact": False}))
        self.assertEqual(self.forwarded(), ["open", "open"])

    async def test_attribute_only_message_is_not_a_rejection(self):
        self.add_sensor("door", "door", {**Z2M_DOOR, "topic": "zigbee2mqtt/front_door"})
        await self.manager.async_reload()
        await self.send("door", json.dumps({"battery": 50}))
        self.assertEqual(self.forwarded(), [])
        self.assertEqual(self.rejection_events(), [])
        event = self.manager.diagnostics.events()[0]
        self.assertEqual((event["result"], event["reason"]), ("ignored", "state_field_absent"))

    async def test_unmapped_payload_is_still_rejected(self):
        self.add_sensor("door", "door", {**Z2M_DOOR, "topic": "zigbee2mqtt/front_door"})
        await self.manager.async_reload()
        await self.send("door", json.dumps({"contact": "maybe"}))
        self.assertEqual(self.manager.diagnostics.events()[0]["result"], "rejected")

    async def test_motion_repeats_follow_retrigger_window(self):
        self.add_sensor("hall", "pir", {"topic": "house/hall", "payload_format": "text",
                                        "active_payloads": ["ON"], "inactive_payloads": ["OFF"]})
        await self.manager.async_reload()
        for payload in ("ON", "ON", "OFF", "OFF"):
            await self.send("hall", payload)
        # No window: each motion report is new; a repeated clear is not.
        self.assertEqual(self.forwarded(), ["active", "active", "inactive"])
        self.alarm._process_normalized_sensor_event.reset_mock()
        self.sensors["hall"]["bindings"][0]["config"]["retrigger_seconds"] = 30
        for payload in ("ON", "ON", "ON"):
            await self.send("hall", payload)
        self.assertEqual(self.forwarded(), ["active"])

    def occupancy_sensor(self, **config):
        self.add_sensor("hall", "pir", {
            "topic": "zigbee2mqtt/hall", "payload_format": "json", "json_state_path": "occupancy",
            "active_payloads": ["true"], "inactive_payloads": ["false"], **config,
        })

    async def reports(self, sensor_id, *payloads):
        for payload in payloads:
            await self.send(sensor_id, json.dumps(payload))

    async def test_battery_report_on_held_motion_is_not_a_new_activation(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": True, "battery": 90}, {"occupancy": False, "battery": 90},
                           {"occupancy": True, "battery": 90}, {"occupancy": True, "battery": 89})
        self.assertEqual(self.forwarded(), ["active", "inactive", "active"])
        reasons = [event["reason"] for event in self.manager.diagnostics.events()]
        self.assertIn("duplicate_state", reasons)
        self.assertEqual(self.rejection_events(), [])

    async def test_battery_and_signal_report_together_is_not_an_activation(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "battery": 90, "linkquality": 100},
                           {"occupancy": True, "battery": 90, "linkquality": 100},
                           {"occupancy": True, "battery": 89, "voltage": 2900, "linkquality": 70})
        await self.reports("hall", {"occupancy": True, "battery": 88, "voltage": 2900, "linkquality": 60})
        self.assertEqual(self.forwarded(), ["inactive", "active"])

    async def test_identical_repeat_after_a_battery_report_still_counts(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "battery": 90}, {"occupancy": True, "battery": 90},
                           {"occupancy": True, "battery": 89}, {"occupancy": True, "battery": 89})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_battery_report_does_not_extend_the_retrigger_window(self):
        self.occupancy_sensor(retrigger_seconds=30)
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "battery": 90}, {"occupancy": True, "battery": 90})
        key = next(iter(self.manager._binding_states))
        self.manager._binding_states[key]["seen_at"] -= 31
        seen = self.manager._binding_states[key]["seen_at"]
        await self.reports("hall", {"occupancy": True, "battery": 89})
        self.assertEqual(seen, self.manager._binding_states[key]["seen_at"])
        await self.reports("hall", {"occupancy": True, "battery": 89})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_motion_that_never_reports_clear_keeps_triggering(self):
        # With no clear report this may be the only signal a PIR ever sends.
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": True, "battery": 90}, {"occupancy": True, "battery": 89},
                           {"occupancy": True, "battery": 88})
        self.assertEqual(self.forwarded(), ["active", "active", "active"])

    async def test_timer_clear_is_not_proof_the_sensor_reports_clear(self):
        self.add_sensor("hall", "pir", {
            "topic": "rtl/hall", "payload_format": "json", "json_state_path": "event",
            "detected_payloads": ["motion"], "auto_clear_seconds": 5,
        })
        await self.manager.async_reload()
        await self.reports("hall", {"event": "motion", "battery": 90})
        timer = [timer for timer in self.fake_loop.timers if timer.delay == 5][-1]
        timer.callback()
        for _ in range(5):
            await asyncio.sleep(0)
        await self.reports("hall", {"event": "motion", "battery": 90}, {"event": "motion", "battery": 89})
        self.assertEqual(self.forwarded(), ["detected", "clear", "detected", "detected"])

    async def test_changed_reading_beside_battery_keeps_triggering(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "battery": 90, "illuminance": 5},
                           {"occupancy": True, "battery": 90, "illuminance": 5},
                           {"occupancy": True, "battery": 89, "illuminance": 40})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_signal_only_change_keeps_triggering(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "battery": 90, "linkquality": 100},
                           {"occupancy": True, "battery": 90, "linkquality": 100},
                           {"occupancy": True, "battery": 90, "linkquality": 72})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_report_that_drops_or_adds_battery_keeps_triggering(self):
        self.occupancy_sensor()
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False}, {"occupancy": True, "battery": 90},
                           {"occupancy": True}, {"occupancy": True, "battery": 90})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active", "active"])

    async def test_configured_battery_path_is_a_health_field(self):
        self.occupancy_sensor(battery_path="device.charge")
        await self.manager.async_reload()
        await self.reports("hall", {"occupancy": False, "device": {"charge": 90}},
                           {"occupancy": True, "device": {"charge": 90}},
                           {"occupancy": True, "device": {"charge": 89}})
        self.assertEqual(self.forwarded(), ["inactive", "active"])

    async def test_button_with_changed_battery_is_still_a_press(self):
        self.add_sensor("fob", "remote", {
            "topic": "zigbee2mqtt/fob", "payload_format": "json", "json_state_path": "action",
            "active_payloads": ["single"], "inactive_payloads": ["release"], "retrigger_seconds": 0,
        })
        await self.manager.async_reload()
        await self.reports("fob", {"action": "release", "battery": 90}, {"action": "single", "battery": 90},
                           {"action": "single", "battery": 89})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_one_way_door_with_changed_battery_is_still_an_opening(self):
        self.add_sensor("door", "door", {
            "topic": "rf/door", "payload_format": "json", "json_state_path": "code",
            "json_sensor_id_path": "code", "match_sensor_id": ["A1"],
            "open_payloads": ["A1"], "retrigger_seconds": 0,
        })
        await self.manager.async_reload()
        await self.reports("door", {"code": "A1", "battery": 90}, {"code": "A1", "battery": 89})
        self.assertEqual(self.forwarded(), ["open", "open"])

    async def test_rf_code_with_changed_battery_is_still_a_press(self):
        self.add_sensor("rf", "rf", {
            "topic": "rf/code", "payload_format": "json", "json_state_path": "code",
            "active_payloads": ["A1"], "inactive_payloads": ["A0"], "retrigger_seconds": 0,
        })
        await self.manager.async_reload()
        await self.reports("rf", {"code": "A0", "battery": 90}, {"code": "A1", "battery": 90},
                           {"code": "A1", "battery": 89})
        self.assertEqual(self.forwarded(), ["inactive", "active", "active"])

    async def test_rf_burst_is_one_press_and_auto_clears(self):
        self.add_sensor("fob", "remote", {
            "topic": "tele/rfbridge/RESULT", "payload_format": "json",
            "json_state_path": "RfReceived.Data", "active_payloads": ["0xA1B2C3"],
            "auto_clear_seconds": 5,
        })
        await self.manager.async_reload()
        for _ in range(6):
            await self.send("fob", json.dumps({"RfReceived": {"Data": "0xA1B2C3", "Sync": 9000}}))
        self.assertEqual(self.forwarded(), ["active"])
        timers = [timer for timer in self.fake_loop.timers if timer.delay == 5]
        self.assertEqual(len(timers), 1)
        timers[0].callback()
        for _ in range(5):
            await asyncio.sleep(0)
        submitted = self.alarm._process_normalized_sensor_event.await_args_list[-1].args[0]
        self.assertEqual(submitted["state"], "inactive")
        self.assertTrue(submitted["suppress_alarm_trigger"])
        self.assertTrue(submitted["mqtt_auto_clear"])
        # After the clear, the next press is a new event straight away.
        await self.send("fob", json.dumps({"RfReceived": {"Data": "0xA1B2C3"}}))
        self.assertEqual(self.forwarded(), ["active", "inactive", "active"])

    async def test_one_way_door_repeat_opening_is_not_dropped(self):
        self.add_sensor("door", "door", {
            "topic": "rf/door", "payload_format": "text", "open_payloads": ["A1"], "retrigger_seconds": 0,
        })
        await self.manager.async_reload()
        for _ in range(3):
            await self.send("door", "A1")
        self.assertEqual(self.forwarded(), ["open", "open", "open"])

    async def test_one_way_door_burst_is_one_opening_then_next_opening_counts(self):
        self.add_sensor("door", "door", {"topic": "rf/door", "payload_format": "text", "open_payloads": ["A1"]})
        await self.manager.async_reload()
        for _ in range(5):
            await self.send("door", "A1")
        self.assertEqual(self.forwarded(), ["open"])
        for record in self.manager._binding_states.values():
            record["seen_at"] -= 3
        await self.send("door", "A1")
        self.assertEqual(self.forwarded(), ["open", "open"])

    async def test_two_way_door_repeat_is_still_a_duplicate(self):
        self.add_sensor("door", "door", {
            "topic": "rf/door", "payload_format": "text",
            "open_payloads": ["A1"], "closed_payloads": ["A2"], "retrigger_seconds": 0,
        })
        await self.manager.async_reload()
        for payload in ("A1", "A1", "A2", "A1"):
            await self.send("door", payload)
        self.assertEqual(self.forwarded(), ["open", "closed", "open"])

    async def test_auto_clear_is_dropped_when_binding_is_removed(self):
        sensor = self.add_sensor("pir", "pir", {
            "topic": "rtl_433/host/events", "payload_format": "json", "json_state_path": "event",
            "detected_payloads": ["motion"], "auto_clear_seconds": 5,
        })
        await self.manager.async_reload()
        await self.send("pir", json.dumps({"event": "motion"}))
        timer = [timer for timer in self.fake_loop.timers if timer.delay == 5][-1]
        sensor["bindings"] = []
        timer.callback()
        for _ in range(5):
            await asyncio.sleep(0)
        self.assertEqual(self.forwarded(), ["detected"])

    async def test_unload_cancels_pending_auto_clear(self):
        self.add_sensor("pir", "pir", {
            "topic": "rtl_433/host/events", "payload_format": "json", "json_state_path": "event",
            "detected_payloads": ["motion"], "auto_clear_seconds": 5,
        })
        await self.manager.async_reload()
        await self.send("pir", json.dumps({"event": "motion"}))
        timer = [timer for timer in self.fake_loop.timers if timer.delay == 5][-1]
        await self.manager.async_unload()
        self.assertTrue(timer.cancelled)


if __name__ == "__main__":
    unittest.main()
