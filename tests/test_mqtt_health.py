"""MQTT sensor health: battery, tamper, availability, silence and persistence."""
from __future__ import annotations

import ast
import asyncio
import json
import types
import unittest
from pathlib import Path
from unittest.mock import AsyncMock, Mock

from mqtt_runtime import MQTTRuntime
from open_sensors import find_open_sensors
from test_mqtt_protocol_fixes import FakeLoop
from test_mqtt_reliability import Broker, MemoryStore, manager_class

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")

DOOR = {
    "topic": "zigbee2mqtt/Front Door", "payload_format": "json", "json_state_path": "contact",
    "open_payloads": ["false"], "closed_payloads": ["true"],
    "battery_path": "battery", "battery_low_path": "battery_low", "tamper_path": "tamper",
    "signal_path": "linkquality",
    "availability": {"topic": "zigbee2mqtt/Front Door/availability", "online_payloads": ["online"],
                     "offline_payloads": ["offline"], "json_path": "state"},
}


class HealthTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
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
        self.sensor = {
            "sensor_type": "door", "sensor_name": "Front Door", "sensor_instance_id": "i1", "enabled": True,
            "bindings": [{"id": "b1", "kind": "mqtt_state", "config": json.loads(json.dumps(DOOR))}],
        }
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": {"front_door": self.sensor}}, "modes": {}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        self.alarm = types.SimpleNamespace(alarm_state="disarmed", _process_normalized_sensor_event=AsyncMock())
        self.store = MemoryStore()
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.manager._runtime = MQTTRuntime(self.store)
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.manager.async_unload()

    async def test_mqtt_is_unavailable_when_nobody_can_tell(self):
        self.assertTrue(self.manager._mqtt_available())
        self.hass.data["mqtt"] = object()  # Theirs, and it says nothing about working.
        for entries in (lambda domain: [], Mock(side_effect=RuntimeError("changed"))):
            self.hass.config_entries.async_loaded_entries = entries
            self.assertFalse(self.manager._mqtt_available())

    async def send(self, payload):
        msg = types.SimpleNamespace(topic=DOOR["topic"], payload=json.dumps(payload), retain=False, qos=0)
        await self.manager._handle_binding_topic_message(msg, DOOR["topic"])

    def availability(self, payload):
        for topic, callback in list(self.broker.subscriptions):
            if topic == DOOR["availability"]["topic"]:
                callback(types.SimpleNamespace(topic=topic, payload=payload, retain=True, qos=0))

    async def drain(self):
        for _ in range(10):
            await asyncio.sleep(0)

    def health(self):
        return self.manager.binding_health("front_door", self.sensor, self.sensor["bindings"][0])

    def issues(self):
        return [(data["issue"], data["active"], data["notify"]) for event, data in self.bus_events if event == "home_alarm_sensor_health"]

    async def test_battery_tamper_and_signal_from_state_messages(self):
        await self.send({"contact": True, "battery": 87, "linkquality": 120, "battery_low": False, "tamper": False})
        health = self.health()
        self.assertEqual((health["battery"], health["signal"], health["battery_low"], health["tamper"]), (87, 120, False, False))
        self.assertEqual(health["live_state"], "closed")
        self.assertIsNotNone(health["last_seen"])
        self.assertEqual(self.issues(), [])
        await self.send({"contact": True, "battery_low": True})
        await self.send({"contact": True, "battery_low": True, "tamper": True})
        self.assertEqual(self.issues(), [("battery_low", True, True), ("tamper", True, True)])

    async def test_attribute_only_message_still_counts_as_seen(self):
        await self.send({"battery": 15})
        health = self.health()
        self.assertEqual(health["battery"], 15)
        self.assertIsNotNone(health["last_seen"])

    async def reconnect(self, contact):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        self.broker.retained[DOOR["topic"]] = json.dumps({"contact": contact, "battery": 90})
        await self.manager.async_reload()
        await self.drain()

    def forwarded(self):
        return [call.args[0]["state"] for call in self.alarm._process_normalized_sensor_event.await_args_list]

    async def test_door_opened_during_a_broker_outage_is_an_event(self):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        await self.send({"contact": True})
        await self.reconnect(False)
        self.assertEqual(self.forwarded(), ["closed", "open"])
        # Its repeats, live or stored again, are not new openings.
        await self.send({"contact": False})
        await self.reconnect(False)
        self.assertEqual(self.forwarded(), ["closed", "open"])

    async def test_stored_close_then_stored_open_is_an_event(self):
        await self.reconnect(True)
        self.assertEqual(self.forwarded(), [])
        await self.reconnect(False)
        self.assertEqual(self.forwarded(), ["open"])

    async def test_stored_open_without_an_earlier_close_is_only_shown(self):
        await self.reconnect(False)
        self.assertEqual(self.forwarded(), [])
        self.assertEqual(self.health()["live_state"], "open")

    async def test_changed_mapping_does_not_turn_a_stored_state_into_an_event(self):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        await self.send({"contact": True})
        self.sensor["bindings"][0]["config"].update(open_payloads=["true"], closed_payloads=["false"])
        await self.reconnect(True)
        self.assertEqual(self.forwarded(), ["closed"])

    async def test_only_a_sensor_that_holds_and_reports_its_state_counts_after_an_outage(self):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        key = self.manager._binding_state_key("front_door", self.sensor, self.sensor["bindings"][0])
        for sensor_type, own_report, expected in (
            ("water", True, 1),
            ("water", False, 0),  # cleared by the auto-clear timer, not by the device
            ("pir", True, 0),  # a stored motion is an old moment, not a held state
        ):
            with self.subTest(sensor_type=sensor_type, own_report=own_report):
                self.sensor["sensor_type"] = sensor_type
                await self.send({"contact": True})
                self.manager._binding_states[key]["device_report"] = own_report
                self.alarm._process_normalized_sensor_event.reset_mock()
                await self.reconnect(False)
                self.assertEqual(self.alarm._process_normalized_sensor_event.await_count, expected)

    async def test_a_live_repeat_after_a_binding_edit_still_guards_the_next_outage(self):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        await self.send({"contact": True})
        self.sensor["bindings"][0]["config"]["battery_low_threshold"] = 30
        await self.send({"contact": True})
        await self.reconnect(False)
        self.assertEqual(self.forwarded(), ["closed", "open"])

    async def ignored_reconnect(self, contact):
        self.broker.retained[DOOR["topic"]] = json.dumps({"contact": contact})
        await self.manager.async_reload()
        await self.drain()

    async def test_ignored_readings_still_report_a_door_opened_during_an_outage(self):
        await self.ignored_reconnect(True)
        self.assertEqual(self.forwarded(), [])
        self.assertIsNone(self.health()["live_state"])
        await self.send({"contact": True})
        await self.ignored_reconnect(False)
        self.assertEqual(self.forwarded(), ["closed", "open"])
        await self.ignored_reconnect(False)
        self.assertEqual(self.forwarded(), ["closed", "open"])

    async def test_an_old_open_the_broker_never_cleared_stays_ignored(self):
        await self.ignored_reconnect(False)
        await self.send({"contact": True})
        await self.ignored_reconnect(False)
        self.assertEqual(self.forwarded(), ["closed"])

    async def restart(self, contact, *, crash=False):
        if not crash:
            await self.manager.async_unload()
        elif self.store.delayed:
            await self.store.run_delayed()
        if contact is not None:
            self.broker.retained[DOOR["topic"]] = json.dumps({"contact": contact})
        self.broker.subscriptions.clear()
        cls, cfg = manager_class(self.broker)
        cfg.update(self.cfg)
        self.cfg = cfg
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.manager._runtime = MQTTRuntime(self.store)
        await self.manager.async_setup()
        await self.drain()

    async def test_door_opened_while_home_assistant_was_down_is_an_event(self):
        for policy in ("state_only", "ignore"):
            for crash in (False, True):
                with self.subTest(policy=policy, crash=crash):
                    self.sensor["bindings"][0]["config"]["retained_policy"] = policy
                    await self.ignored_reconnect(True)
                    await self.send({"contact": True})
                    self.alarm._process_normalized_sensor_event.reset_mock()
                    await self.restart(False, crash=crash)
                    self.assertEqual(self.forwarded(), ["open"])
                    # It was reported once; the next restart adds nothing.
                    await self.restart(False, crash=crash)
                    self.assertEqual(self.forwarded(), ["open"])

    async def test_a_reading_from_before_a_restart_is_never_shown_as_current(self):
        await self.send({"contact": True})
        await self.restart(None)
        self.assertIsNone(self.health()["live_state"])
        self.assertIsNone(self.manager.contact_state("front_door", self.sensor))
        await self.send({"contact": True})
        self.assertEqual(self.forwarded(), ["closed", "closed"])

    async def test_mapping_changed_across_a_restart_is_not_an_event(self):
        await self.reconnect(True)
        await self.send({"contact": True})
        self.sensor["bindings"][0]["config"].update(open_payloads=["true"], closed_payloads=["false"])
        self.alarm._process_normalized_sensor_event.reset_mock()
        await self.restart(True)
        self.assertEqual(self.forwarded(), [])

    async def test_a_disabled_sensor_forgets_its_earlier_reading(self):
        await self.reconnect(True)
        await self.send({"contact": True})
        self.sensor["enabled"] = False
        await self.manager.async_reload()
        self.sensor["enabled"] = True
        self.alarm._process_normalized_sensor_event.reset_mock()
        await self.restart(False)
        self.assertEqual(self.forwarded(), [])

    async def test_moment_sensors_are_not_written_for_the_next_restart(self):
        self.sensor["sensor_type"] = "pir"
        await self.send({"contact": True})
        self.assertEqual(self.manager._runtime.data["readings"], {})

    async def test_stored_message_does_not_revive_a_silent_sensor(self):
        key = self.manager._binding_state_key("front_door", self.sensor, self.sensor["bindings"][0])
        self.manager._health_record(key).update(silent=True, last_seen="2026-12-01T00:00:00Z")
        await self.reconnect(True)
        health = self.health()
        self.assertEqual((health["silent"], health["last_seen"], health["battery"]), (True, "2026-12-01T00:00:00Z", 90))
        await self.send({"contact": True})
        self.assertFalse(self.health()["silent"])

    async def test_shared_topic_fills_in_the_saved_name_and_type(self):
        self.sensor["sensor_type"] = "smoke"
        topic = self.manager._topics()["sensor_event"]
        await self.manager._process_external_sensor_payload({"sensor_id": "front_door", "state": "detected"}, topic=topic)
        await self.manager._process_external_sensor_payload(
            {"sensor_id": "front_door", "state": "open", "sensor_type": "door", "sensor_name": "Sent"}, topic=topic)
        sent = [call.args[0] for call in self.alarm._process_normalized_sensor_event.await_args_list]
        self.assertEqual([(p["sensor_name"], p["sensor_type"]) for p in sent], [("Front Door", "smoke"), ("Sent", "door")])
        self.assertEqual(sent[0]["event"], "smoke")

    async def test_battery_threshold_without_low_flag(self):
        self.sensor["bindings"][0]["config"].pop("battery_low_path")
        self.sensor["bindings"][0]["config"]["battery_low_threshold"] = 30
        await self.send({"contact": True, "battery": 25})
        self.assertTrue(self.health()["battery_low"])
        self.assertEqual(self.issues(), [("battery_low", True, True)])

    async def test_battery_ok_path_is_inverted(self):
        cfg = self.sensor["bindings"][0]["config"]
        cfg.pop("battery_low_path")
        cfg["battery_ok_path"] = "battery_ok"
        await self.send({"contact": True, "battery_ok": 0})
        self.assertTrue(self.health()["battery_low"])

    async def test_availability_json_and_plain_payloads(self):
        self.assertIn(DOOR["availability"]["topic"], [topic for topic, _cb in self.broker.subscriptions])
        self.availability(json.dumps({"state": "online"}))
        await self.drain()
        self.assertTrue(self.health()["online"])
        self.availability("offline")
        await self.drain()
        self.assertFalse(self.health()["online"])
        self.availability("online")
        await self.drain()
        self.assertEqual(self.issues(), [("offline", True, True), ("offline", False, False)])
        self.assertEqual(self.manager.health_summary()["online"], 1)

    async def test_arming_can_read_retained_contact_and_explicit_outage(self):
        binding = self.sensor["bindings"][0]
        binding["config"]["retained_policy"] = "state_only"
        self.broker.retained[DOOR["topic"]] = json.dumps({"contact": False})
        await self.manager.async_reload()
        await self.drain()

        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "open")
        self.alarm._process_normalized_sensor_event.assert_not_awaited()

        self.availability(json.dumps({"state": "offline"}))
        await self.drain()
        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "unavailable")

        self.availability(json.dumps({"state": "online"}))
        await self.drain()
        await self.send({"contact": True})
        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "closed")

    async def test_retained_close_reconciles_protection_without_forwarding_activity(self):
        closed = self.alarm.reconcile_mqtt_contact_close = Mock()
        binding = self.sensor["bindings"][0]
        binding["config"]["retained_policy"] = "state_only"
        self.broker.retained[DOOR["topic"]] = json.dumps({"contact": False})
        await self.manager.async_reload()
        await self.drain()
        closed.assert_not_called()

        self.availability("offline")
        await self.drain()
        self.broker.retained[DOOR["topic"]] = json.dumps({"contact": True})
        await self.manager.async_reload()
        await self.drain()
        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "unavailable")
        closed.assert_not_called()

        self.availability("online")
        await self.drain()
        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "closed")
        closed.assert_called_once_with("front_door", self.sensor)
        self.alarm._process_normalized_sensor_event.assert_not_awaited()

    async def test_state_only_json_contact_does_not_need_a_close_in_history(self):
        cfg = self.sensor["bindings"][0]["config"]
        cfg.update(json_state_path="state", open_payloads=["opened"], retained_policy="state_only")
        cfg.pop("closed_payloads")
        self.broker.retained[DOOR["topic"]] = json.dumps({"state": "opened"})
        await self.manager.async_reload()
        await self.drain()
        result = find_open_sensors(
            self.storage.data, "armed_home",
            is_active=lambda *_: True, zone_name=lambda _: "Entrance",
            get_mqtt_contact_state=self.manager.contact_state,
        )
        self.assertEqual(["front_door"], [row["sensor_id"] for row in result["open"]])
        self.alarm._process_normalized_sensor_event.assert_not_awaited()

    async def test_live_json_contact_keeps_close_evidence_without_history(self):
        cfg = self.sensor["bindings"][0]["config"]
        cfg.update(json_state_path="state", open_payloads=["opened"])
        cfg.pop("closed_payloads")
        await self.send({"state": "opened"})
        self.assertIsNone(self.manager.contact_state("front_door", self.sensor))
        await self.send({"state": "closed"})
        await self.send({"state": "opened"})
        self.assertEqual(self.manager.contact_state("front_door", self.sensor), "open")

    async def test_offline_notifications_have_a_cooldown(self):
        for payload in ("offline", "online", "offline"):
            self.availability(payload)
            await self.drain()
        offline = [notify for issue, active, notify in self.issues() if issue == "offline" and active]
        # Both drops are announced, but only the first one notifies.
        self.assertEqual(offline, [True, False])

    async def test_supervision_marks_silent_and_a_message_clears_it(self):
        self.sensor["bindings"][0]["config"]["supervision_hours"] = 2
        self.manager._check_supervision(now=1000.0)
        self.manager._check_supervision(now=1000.0 + 2 * 3600 + 1)
        self.assertTrue(self.health()["silent"])
        self.assertEqual(self.manager.health_summary()["silent"], 1)
        await self.send({"contact": True})
        self.assertFalse(self.health()["silent"])
        self.assertEqual(self.issues(), [("silent", True, True), ("silent", False, False)])

    async def test_health_is_persisted_and_restored(self):
        await self.send({"contact": True, "battery": 64})
        await self.manager._persist_health()
        saved = self.store.saved["health"]
        self.assertEqual(saved["front_door|b1|i1"]["battery"], 64)
        fresh_cls, _cfg = manager_class(self.broker)
        fresh = fresh_cls(self.hass, self.storage, self.alarm)
        fresh._runtime = MQTTRuntime(self.store)
        await fresh._runtime.load()
        fresh._load_health()
        self.assertEqual(fresh.binding_health("front_door", self.sensor, self.sensor["bindings"][0])["battery"], 64)

    async def test_binding_rows_and_status_carry_health(self):
        await self.send({"contact": False, "battery": 50})
        row = next(row for row in self.manager.get_diagnostic_bindings() if row["binding_id"] == "b1")
        self.assertEqual(row["device_health"]["battery"], 50)
        self.assertEqual(row["device_health"]["live_state"], "open")
        self.assertEqual(self.manager.get_status()["sensor_health"]["sensors"], 1)

    async def test_unload_cancels_health_timers(self):
        timers = [timer for timer in self.fake_loop.timers if timer.delay in (300,)]
        self.assertTrue(timers)
        await self.manager.async_unload()
        self.assertTrue(all(timer.cancelled for timer in timers))


class NotificationWiringTests(unittest.TestCase):
    def test_every_health_issue_has_a_notification_event_and_template(self):
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        tree = ast.parse(notifications)
        mapping = next(
            ast.literal_eval(node.value) for node in tree.body
            if isinstance(node, ast.AnnAssign) and getattr(node.target, "id", "") == "_SENSOR_HEALTH_NOTIFICATION_EVENTS"
        )
        manager = ast.parse((ROOT / "mqtt_manager.py").read_text(encoding="utf-8"))
        issues = next(
            ast.literal_eval(node.value) for node in manager.body
            if isinstance(node, ast.Assign) and getattr(node.targets[0], "id", "") == "HEALTH_ISSUES"
        )
        self.assertEqual(set(mapping), set(issues))
        templates = (ROOT / "notification_templates.py").read_text(encoding="utf-8")
        english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        for event in set(mapping.values()):
            self.assertIn(f'"{event}": {{', templates)
            self.assertIn(f'"{event}": {{', english)
        self.assertIn('("home_alarm_sensor_health", self._on_sensor_health)', notifications)


if __name__ == "__main__":
    unittest.main()
