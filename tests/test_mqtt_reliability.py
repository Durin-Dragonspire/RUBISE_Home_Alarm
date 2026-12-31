"""Executable bridge regressions with HA-shaped callbacks and retained broker state."""
from __future__ import annotations

import ast
import asyncio
import copy
import hashlib
import inspect
import json
import logging
import re
import time
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import AsyncMock, patch

import mqtt_diagnostics
import mqtt_learning
import mqtt_presets
import mqtt_runtime
import open_sensors
import sensor_states
from mqtt_runtime import MQTTIngress, MQTTRuntime, binding_filters_overlap, expiry_timestamp, output_topic_conflict, retained_policy

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class MemoryStore:
    def __init__(self):
        self.saved = None
        self.fail = False
        self.writes = 0
        self.delayed = None

    async def async_load(self):
        return copy.deepcopy(self.saved)

    async def async_save(self, data):
        if self.fail:
            raise OSError("injected failure")
        self.writes += 1
        self.delayed = None
        self.saved = copy.deepcopy(data)

    def async_delay_save(self, data_func, delay=0):
        self.delayed = data_func

    async def run_delayed(self):
        data_func, self.delayed = self.delayed, None
        await self.async_save(data_func())


class Broker:
    def __init__(self):
        self.connected = True
        self.retained = {}
        self.messages = []
        self.subscriptions = []
        self.connection_callbacks = []

    def is_connected(self, hass):
        return self.connected

    def async_subscribe_connection_status(self, hass, callback):
        self.connection_callbacks.append(callback)
        return lambda: self.connection_callbacks.remove(callback)

    async def async_subscribe(self, hass, topic, callback, qos):
        item = (topic, callback)
        self.subscriptions.append(item)
        if topic in self.retained:
            callback(types.SimpleNamespace(topic=topic, payload=self.retained[topic], retain=True, qos=qos))
        return lambda: self.subscriptions.remove(item)

    async def async_publish(self, hass, topic, payload, qos, retain):
        if not self.connected:
            raise OSError("offline")
        self.messages.append((topic, payload, retain))
        if retain:
            if payload:
                self.retained[topic] = payload
            else:
                self.retained.pop(topic, None)
        for subscribed, callback in list(self.subscriptions):
            if subscribed == topic:
                callback(types.SimpleNamespace(topic=topic, payload=payload, retain=False, qos=qos))


class FakeEntityRegistry:
    """Home Assistant's entity registry, reduced to what discovery uses."""

    def __init__(self, entries):
        self.entries = dict(entries)  # (domain, platform, unique_id) -> entity_id
        self.updates = []

    def async_get_entity_id(self, domain, platform, unique_id):
        return self.entries.get((domain, platform, unique_id))

    def async_update_entity(self, entity_id, *, new_unique_id):
        key = next(key for key, value in self.entries.items() if value == entity_id)
        if (key[0], key[1], new_unique_id) in self.entries:
            raise ValueError("unique_id already in use")
        del self.entries[key]
        self.entries[(key[0], key[1], new_unique_id)] = entity_id
        self.updates.append((entity_id, new_unique_id))


def track_states(hass, entity_ids, action):
    """Home Assistant's state listener, for the entities a test sets."""
    item = (frozenset(entity_ids), action)
    hass.state_listeners.append(item)
    return lambda: hass.state_listeners.remove(item)


def manager_class(broker):
    tree = ast.parse((ROOT / "mqtt_manager.py").read_text(encoding="utf-8"))
    const_tree = ast.parse((ROOT / "const.py").read_text(encoding="utf-8"))
    defaults = next(ast.literal_eval(n.value) for n in const_tree.body if isinstance(n, ast.AnnAssign) and getattr(n.target, "id", "") == "DEFAULT_MQTT_CONFIG")
    namespace = dict(vars(mqtt_diagnostics))
    for module in (mqtt_runtime, mqtt_presets, mqtt_learning):
        namespace.update({key: value for key, value in vars(module).items() if not key.startswith("__")})
    namespace.update(
        asyncio=asyncio, copy=copy, hashlib=hashlib, inspect=inspect, json=json,
        logging=logging, re=re, time=time, timezone=timezone, HomeAssistant=object,
        utcnow=lambda: datetime.now(timezone.utc),
        parse_datetime=lambda value: datetime.fromisoformat(value.replace("Z", "+00:00")),
        ha_mqtt=broker, ha_callback=lambda fn: fn, DEFAULT_MQTT_CONFIG=defaults, DOMAIN="home_alarm",
        MQTTRuntime=MQTTRuntime, MQTTIngress=MQTTIngress, retained_policy=retained_policy,
        binding_filters_overlap=binding_filters_overlap, output_topic_conflict=output_topic_conflict,
        expiry_timestamp=expiry_timestamp, redact_event_secrets=lambda data: data,
        public_device_event=lambda data: data, is_integrated_rf_bridge_sensor=lambda sensor: False,
        is_tamper_signal=sensor_states.is_tamper_signal,
        STATE_OPEN=open_sensors.STATE_OPEN, STATE_CLOSED=open_sensors.STATE_CLOSED,
        bound_entity_ids=open_sensors.bound_entity_ids, entity_bound_state=open_sensors.entity_bound_state,
        async_track_state_change_event=track_states,
    )
    body = [ast.ImportFrom(module="__future__", names=[ast.alias(name="annotations")], level=0)]
    body += [node for node in tree.body if isinstance(node, (ast.Assign, ast.AnnAssign, ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef))]
    exec(compile(ast.fix_missing_locations(ast.Module(body=body, type_ignores=[])), str(ROOT / "mqtt_manager.py"), "exec"), namespace)
    return namespace["HomeAlarmMQTTManager"], defaults


class BridgeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.broker = Broker()
        cls, self.cfg = manager_class(self.broker)
        self.cfg["enabled"] = True
        self.cfg["commands"]["enabled"] = True
        self.cfg["sensor_bindings"]["enabled"] = True
        self.cfg["discovery"].update(enabled=True, publish_binary_sensors=True, publish_sensor_activity=True, publish_alarm_control_panel=True)
        self.events = []
        self.listeners = {}
        def listen(name, callback):
            self.listeners.setdefault(name, []).append(callback)
            return lambda: self.listeners[name].remove(callback)
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {}}, loop=asyncio.get_running_loop(), async_create_task=asyncio.create_task,
            config_entries=types.SimpleNamespace(async_loaded_entries=lambda domain: [object()]),
            bus=types.SimpleNamespace(async_listen=listen),
            states=types.SimpleNamespace(get=lambda entity_id: self.entities.get(entity_id)),
            state_listeners=[],
        )
        self.entities = {}
        self.sensor = {"sensor_type": "pir", "sensor_name": "Hall", "sensor_instance_id": "instance1", "enabled": True, "bindings": [{"id": "b1", "kind": "mqtt_state", "config": {"topic": "house/pir", "payload_format": "text"}}]}
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": {"pir": self.sensor}}, "modes": {"armed_home": {"enabled": True}}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        async def execute(action, **kwargs):
            reason = kwargs["execution_guard"]()
            if reason:
                return {"accepted": False, "reason": reason}
            self.events.append((action, kwargs.get("code")))
            return {"accepted": True}
        self.alarm = types.SimpleNamespace(alarm_state="disarmed", async_execute_card_command=execute, _process_normalized_sensor_event=AsyncMock())
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.store = MemoryStore()
        self.manager._runtime = MQTTRuntime(self.store)
        await self.manager.async_setup()

    async def asyncTearDown(self):
        self.broker.connected = True
        await self.manager.async_unload()

    def command(self, **changes):
        data = {"command": "ARM_HOME", "code": "0012", "request_id": "one", "expires_at": (datetime.now(timezone.utc) + timedelta(seconds=30)).isoformat()}
        data.update(changes)
        return types.SimpleNamespace(topic=self.manager._topics()["command"], payload=json.dumps(data), retain=False, qos=1)

    async def test_duplicate_command_and_restart_do_not_repeat_action(self):
        message = self.command()
        await self.manager._handle_command_message(message)
        await self.manager._handle_command_message(message)
        self.assertEqual(self.events, [("arm_home", "0012")])
        self.manager._runtime = MQTTRuntime(self.store)
        await self.manager._runtime.load()
        await self.manager._handle_command_message(message)
        self.assertEqual(len(self.events), 1)
        self.assertNotIn("0012", json.dumps(self.store.saved))

    async def test_corrupt_replay_ledger_fails_closed(self):
        self.store.saved = {
            "version": 1,
            "commands": {"not-a-digest": {"command": "ARM_HOME", "expiry": 1}},
            "discovery": [],
            "identities": {},
            "snapshots": {},
            "cleanup": {},
            "availability": None,
        }
        runtime = MQTTRuntime(self.store)
        with self.assertRaisesRegex(
            RuntimeError, "mqtt_runtime_command_ledger_invalid"
        ):
            await runtime.load()

    async def test_concurrent_duplicate_waits_for_recorded_outcome(self):
        started, release = asyncio.Event(), asyncio.Event()

        async def execute(action, **kwargs):
            started.set()
            await release.wait()
            self.events.append((action, kwargs.get("code")))
            return {"accepted": True}

        self.alarm.async_execute_card_command = execute
        message = self.command(request_id="concurrent")
        first = asyncio.create_task(self.manager._handle_command_message(message))
        await started.wait()
        second = asyncio.create_task(self.manager._handle_command_message(message))
        await asyncio.sleep(0)
        self.assertFalse(second.done())
        release.set()
        await asyncio.gather(first, second)
        self.assertEqual(self.events, [("arm_home", "0012")])
        results = [json.loads(payload) for topic, payload, _retain in self.broker.messages if topic.endswith("command_result")]
        self.assertTrue(results[-1]["accepted"])

    async def test_cancelled_claim_releases_concurrent_duplicate(self):
        started = asyncio.Event()

        async def execute(_action, **_kwargs):
            started.set()
            await asyncio.Event().wait()

        self.alarm.async_execute_card_command = execute
        message = self.command(request_id="cancelled")
        first = asyncio.create_task(self.manager._handle_command_message(message))
        await started.wait()
        second = asyncio.create_task(self.manager._handle_command_message(message))
        await asyncio.sleep(0)
        first.cancel()
        await asyncio.gather(first, return_exceptions=True)
        await asyncio.wait_for(second, 1)
        self.assertFalse(self.manager._runtime.pending)
        results = [json.loads(payload) for topic, payload, _retain in self.broker.messages if topic.endswith("command_result")]
        self.assertEqual(results[-1]["reason"], "outcome_unknown")

    async def test_missing_expired_and_conflicting_commands_do_not_execute(self):
        for changes in ({"request_id": ""}, {"expires_at": None}, {"expires_at": "2000-01-01T00:00:00Z"}, {"expires_at": "2030-01-01T00:00:00"}):
            await self.manager._handle_command_message(self.command(**changes))
        self.assertEqual(self.events, [])
        message = self.command()
        await self.manager._handle_command_message(message)
        data = json.loads(message.payload)
        data["command"] = "DISARM"
        message.payload = json.dumps(data)
        await self.manager._handle_command_message(message)
        self.assertEqual(len(self.events), 1)

    async def test_claim_failure_prevents_action(self):
        self.store.fail = True
        await self.manager._handle_command_message(self.command())
        self.assertEqual(self.events, [])
        self.store.fail = False

    async def test_result_persistence_failure_keeps_accepted_after_commit(self):
        original_complete = self.manager._runtime.complete

        async def fail_complete(*args, **kwargs):
            self.store.fail = True
            try:
                await original_complete(*args, **kwargs)
            finally:
                self.store.fail = False

        self.manager._runtime.complete = fail_complete
        await self.manager._handle_command_message(self.command(request_id="result-save-failure"))
        self.assertEqual(self.events, [("arm_home", "0012")])
        results = [json.loads(payload) for topic, payload, _retain in self.broker.messages if topic.endswith("command_result")]
        self.assertTrue(results[-1]["accepted"])
        self.assertNotEqual(results[-1].get("reason"), "outcome_unknown")

    async def test_disable_while_authentication_waits_invalidates_command(self):
        started, release = asyncio.Event(), asyncio.Event()
        async def execute(action, **kwargs):
            started.set()
            await release.wait()
            reason = kwargs["execution_guard"]()
            self.assertEqual(reason, "command_invalidated")
            return {"accepted": False, "reason": reason}
        self.alarm.async_execute_card_command = execute
        task = asyncio.create_task(self.manager._handle_command_message(self.command()))
        await started.wait()
        self.cfg["enabled"] = False
        await self.manager.async_reload()
        release.set()
        await task
        self.assertEqual(self.events, [])
        self.assertEqual(self.broker.retained["home_alarm/availability"], "offline")

    async def test_reenabled_sensor_binding_resubscribes_and_dispatches(self):
        topic = "house/pir"
        self.sensor["enabled"] = False
        await self.manager.async_reload()
        self.assertNotIn(topic, self.manager._binding_topics)

        self.sensor["enabled"] = True
        self.alarm._process_normalized_sensor_event.reset_mock()
        await self.manager.async_reload()
        self.assertIn(topic, self.manager._binding_topics)
        self.assertIn(topic, [item[0] for item in self.broker.subscriptions])

        await self.manager._handle_binding_topic_message(
            types.SimpleNamespace(topic=topic, payload="ON", retain=False, qos=1),
            topic,
        )

        self.alarm._process_normalized_sensor_event.assert_awaited_once()
        self.assertEqual(
            "pir",
            self.alarm._process_normalized_sensor_event.await_args.args[0]["sensor_id"],
        )
    async def test_command_without_a_code_follows_the_mqtt_policy_only(self):
        for command in ("ARM_HOME", "DISARM"):
            for code in (None, "", " "):
                with self.subTest(command=command, code=code):
                    await self.manager._handle_command_message(
                        self.command(command=command, code=code, request_id=f"{command}{code!r}"))
                    result = [json.loads(p) for t, p, _r in self.broker.messages if t.endswith("command_result")][-1]
                    self.assertEqual((result["accepted"], result.get("reason")), (False, "missing_code"))
        self.assertEqual(self.events, [])

    async def test_a_code_is_checked_even_when_commands_without_one_are_allowed(self):
        self.cfg["commands"].update(
            require_code=False, allow_arm_without_code=True, allow_disarm_without_code=True)
        self.alarm.async_execute_authenticated_action = AsyncMock(return_value=True)
        await self.manager._handle_command_message(self.command(command="DISARM", code="9999", request_id="a"))
        await self.manager._handle_command_message(self.command(command="ARM_HOME", code="9999", request_id="b"))
        self.assertEqual(self.events, [("disarm", "9999"), ("arm_home", "9999")])
        self.alarm.async_execute_authenticated_action.assert_not_awaited()
        await self.manager._handle_command_message(self.command(command="DISARM", code="", request_id="c"))
        self.alarm.async_execute_authenticated_action.assert_awaited_once()

    async def test_discovery_and_snapshots_group_their_writes(self):
        sensors = self.storage.data["sensor_manager"]["sensors"]
        for index in range(50):
            sensors[f"s{index}"] = {**self.sensor, "bindings": [], "sensor_instance_id": f"i{index}"}
        before = self.store.writes
        await self.manager.async_publish_discovery()
        self.assertLess(self.store.writes - before, 6)
        self.assertEqual(len(self.store.saved["identities"]), 51)
        before = self.store.writes
        for state in ("active", "inactive") * 10:
            await self.manager._record_snapshot("s1", state)
        self.assertEqual(self.store.writes, before)
        self.assertEqual(self.manager._runtime.data["snapshots"]["s1"]["state"], "inactive")
        await self.store.run_delayed()
        self.assertEqual(self.store.writes, before + 1)
        self.assertEqual(self.store.saved["snapshots"]["s1"]["state"], "inactive")

    async def test_failed_write_does_not_block_later_snapshot_saves(self):
        await self.manager._record_snapshot("pir", "active")
        self.store.fail = True
        self.store.delayed = None
        with self.assertRaises(OSError):
            await self.manager._runtime.update(availability=None)
        self.store.fail = False
        await self.manager._record_snapshot("pir", "inactive")
        self.assertIsNotNone(self.store.delayed)

    async def test_unload_writes_a_delayed_snapshot(self):
        await self.manager._record_snapshot("pir", "active")
        self.assertIsNotNone(self.store.delayed)
        await self.manager.async_unload()
        self.assertIsNone(self.store.delayed)
        self.assertEqual(self.store.saved["snapshots"]["pir"]["state"], "active")

    async def test_state_only_retained_never_enters_alarm_pipeline(self):
        self.sensor["bindings"][0]["config"]["retained_policy"] = "state_only"
        msg = types.SimpleNamespace(topic="house/pir", payload="ON", retain=True, qos=1)
        await self.manager._handle_binding_message(msg, "pir", self.sensor, self.sensor["bindings"][0])
        self.alarm._process_normalized_sensor_event.assert_not_awaited()
        snapshot = self.manager.get_status()["sensor_snapshots"]["pir"]
        self.assertTrue(snapshot["retained"])
        self.assertEqual(self.broker.retained["home_alarm/sensors/pir/state"], "ON")

    async def test_current_command_policy_rechecked_before_reload_callback(self):
        for update in ({"require_code": False}, {"allowed_sources": ["different-client"]}):
            with self.subTest(update=update):
                original = copy.deepcopy(self.cfg["commands"])
                started, release = asyncio.Event(), asyncio.Event()
                observed = []

                async def execute(action, **kwargs):
                    started.set()
                    await release.wait()
                    reason = kwargs["execution_guard"]()
                    observed.append(reason)
                    return {"accepted": False, "reason": reason}

                self.alarm.async_execute_card_command = execute
                task = asyncio.create_task(self.manager._handle_command_message(
                    self.command(request_id=str(update)),
                ))
                await started.wait()
                self.cfg["commands"].update(update)
                release.set()
                await task
                self.assertEqual(observed, ["command_policy_changed"])
                self.cfg["commands"] = original
        self.assertEqual(self.events, [])

    async def test_falsy_json_name_reaches_runtime_payload(self):
        binding = self.sensor["bindings"][0]
        binding["config"].update({
            "payload_format": "json",
            "json_state_path": "state",
            "json_name_path": "name",
            "inactive_payloads": ["0"],
        })
        for name in (0, False):
            # The same inactive state twice is a duplicate; this test is
            # about the name, so start each message from a fresh state.
            self.manager._binding_states.clear()
            await self.manager._handle_binding_message(
                types.SimpleNamespace(
                    topic="house/pir",
                    payload=json.dumps({"state": 0, "name": name}),
                    retain=False,
                    qos=1,
                ),
                "pir",
                self.sensor,
                binding,
            )
        submitted = [call.args[0]["sensor_name"] for call in self.alarm._process_normalized_sensor_event.await_args_list]
        self.assertEqual(submitted, ["0", "False"])

    async def test_snapshot_recovery_and_replaced_instance(self):
        await self.manager._record_snapshot("pir", "inactive")
        self.broker.retained.clear()
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained["home_alarm/sensors/pir/state"], "OFF")
        self.sensor["sensor_instance_id"] = "replacement"
        self.broker.retained.clear()
        await self.manager.async_reload()
        self.assertNotIn("home_alarm/sensors/pir/state", self.broker.retained)

    def bind_entities(self, *entity_ids, sensor_id="smoke", sensor_type="smoke", extra=(), **config):
        self.storage.data["sensor_manager"]["sensors"][sensor_id] = {
            "sensor_type": sensor_type, "sensor_name": sensor_id, "origin": "ha_entity",
            "sensor_instance_id": f"{sensor_id}-1", "enabled": True,
            "bindings": [
                *({"id": item, "kind": "ha_entity_state", "config": {"entity_id": item, **config}} for item in entity_ids),
                *extra,
            ],
        }
        return f"home_alarm/sensors/{sensor_id}/state"

    async def set_entity(self, entity_id, value):
        self.entities[entity_id] = types.SimpleNamespace(state=value, attributes={})
        for entity_ids, action in list(self.hass.state_listeners):
            if entity_id in entity_ids:
                action(types.SimpleNamespace(data={"entity_id": entity_id}))
        while self.manager._tasks:
            await asyncio.gather(*tuple(self.manager._tasks))

    async def test_copy_shows_an_entity_that_never_changed_and_follows_it(self):
        await self.set_entity("binary_sensor.smoke", "off")
        topic = self.bind_entities("binary_sensor.smoke")
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained[topic], "OFF")
        await self.set_entity("binary_sensor.smoke", "on")
        self.assertEqual(self.broker.retained[topic], "ON")
        # No sensor activity is reported when a smoke detector clears.
        await self.set_entity("binary_sensor.smoke", "off")
        self.assertEqual(self.broker.retained[topic], "OFF")
        sent = len(self.broker.messages)
        await self.set_entity("binary_sensor.smoke", "off")
        await self.set_entity("binary_sensor.smoke", "unavailable")
        self.assertEqual(len(self.broker.messages), sent)

    async def test_copy_uses_the_current_state_and_keeps_the_last_one_while_an_entity_loads(self):
        await self.set_entity("binary_sensor.smoke", "off")
        topic = self.bind_entities("binary_sensor.smoke")
        await self.manager._record_snapshot("smoke", "open")
        await self.manager.async_reload()
        self.assertEqual([m[1] for m in self.broker.messages if m[0] == topic], ["OFF"])
        # After a restart the entity may not be there yet.
        self.entities.clear()
        self.broker.retained.clear()
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained[topic], "OFF")
        await self.set_entity("binary_sensor.smoke", "on")
        self.assertEqual(self.broker.retained[topic], "ON")

    async def test_copy_of_an_entity_without_a_state_publishes_nothing_until_it_has_one(self):
        topic = self.bind_entities("binary_sensor.smoke")
        await self.set_entity("binary_sensor.smoke", "unavailable")
        await self.manager.async_reload()
        self.assertNotIn(topic, self.broker.retained)
        await self.set_entity("binary_sensor.smoke", "off")
        self.assertEqual(self.broker.retained[topic], "OFF")

    async def test_copy_reads_inverted_and_several_entities(self):
        await self.set_entity("binary_sensor.nc", "on")
        inverted = self.bind_entities(
            "binary_sensor.nc", sensor_id="door", sensor_type="door", active_states=["off"], inactive_states=["on"])
        await self.set_entity("binary_sensor.a", "off")
        await self.set_entity("binary_sensor.b", "on")
        several = self.bind_entities("binary_sensor.a", "binary_sensor.b", sensor_id="leak", sensor_type="water")
        await self.manager.async_reload()
        self.assertEqual((self.broker.retained[inverted], self.broker.retained[several]), ("OFF", "ON"))
        await self.set_entity("binary_sensor.nc", "off")
        await self.set_entity("binary_sensor.b", "off")
        self.assertEqual((self.broker.retained[inverted], self.broker.retained[several]), ("ON", "OFF"))

    async def test_copy_with_another_source_only_takes_its_first_state_from_the_entity(self):
        await self.set_entity("binary_sensor.motion", "off")
        topic = self.bind_entities(
            "binary_sensor.motion", sensor_id="mixed", sensor_type="motion",
            extra=[{"id": "m", "kind": "mqtt_state", "config": {"topic": "house/mixed"}}])
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained[topic], "OFF")
        await self.manager._on_sensor_activity(types.SimpleNamespace(data={"sensor_id": "mixed", "state": "active"}))
        self.assertEqual(self.broker.retained[topic], "ON")
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained[topic], "ON")

    async def test_entity_is_not_followed_when_its_copy_is_off(self):
        await self.set_entity("binary_sensor.smoke", "off")
        topic = self.bind_entities("binary_sensor.smoke")
        sensor = self.storage.data["sensor_manager"]["sensors"]["smoke"]
        discovery = self.cfg["discovery"]
        for holder, key, value in (
            (sensor, "enabled", False), (discovery, "enabled", False),
            (discovery, "publish_binary_sensors", False), (discovery, "publish_sensor_activity", False),
            (discovery["sensor_sources"], "ha_entity", False), (self.cfg, "enabled", False),
        ):
            with self.subTest(key=key):
                before = holder.get(key)
                holder[key] = value
                await self.manager.async_reload()
                self.assertEqual(self.hass.state_listeners, [])
                self.assertNotIn(topic, self.broker.retained)
                holder[key] = True if before is None else before
        await self.manager.async_reload()
        self.assertEqual(len(self.hass.state_listeners), 1)
        await self.manager.async_reload()
        self.assertEqual(len(self.hass.state_listeners), 1)
        await self.manager.async_unload()
        self.assertEqual(self.hass.state_listeners, [])

    async def test_failed_copy_is_retried_on_the_next_reload(self):
        await self.set_entity("binary_sensor.smoke", "off")
        topic = self.bind_entities("binary_sensor.smoke")
        publish = self.manager._publish
        async def failing(target, payload, **kwargs):
            return target != topic and await publish(target, payload, **kwargs)
        with patch.object(self.manager, "_publish", failing), self.assertLogs(level="WARNING"):
            await self.manager.async_reload()
        self.assertIsNotNone(self.manager._last_error)
        await self.manager.async_reload()
        self.assertEqual(self.broker.retained[topic], "OFF")

    async def test_discovery_is_cleared_when_disabled_after_restart(self):
        self.assertIn("homeassistant/binary_sensor/rubise_home_alarm_pir/config", self.broker.retained)
        self.manager._runtime = MQTTRuntime(self.store)
        self.cfg["discovery"]["enabled"] = False
        await self.manager.async_reload()
        self.assertNotIn("homeassistant/binary_sensor/rubise_home_alarm_pir/config", self.broker.retained)
        self.assertEqual(self.store.saved["discovery"], [])

    async def test_colliding_ids_are_stable_and_pin_discovery_is_protected(self):
        self.storage.data["sensor_manager"]["sensors"].update({"Door-A": {}, "door_a": {}})
        await self.manager.async_publish_discovery()
        ids = self.store.saved["identities"]
        self.assertNotEqual(ids["Door-A"], ids["door_a"])
        await self.manager.async_publish_discovery()
        self.assertEqual(ids, self.store.saved["identities"])
        panel = json.loads(self.broker.retained["homeassistant/alarm_control_panel/rubise_home_alarm/config"])
        self.assertEqual(panel["code"], "REMOTE_CODE")
        self.assertTrue(panel["code_disarm_required"])
        self.assertIn("expires_at", panel["command_template"])
        self.assertEqual(panel["supported_features"], ["arm_home"])

    async def test_output_binding_is_disabled_and_health_is_degraded(self):
        self.sensor["bindings"][0]["config"]["topic"] = "home_alarm/sensors/pir/state"
        await self.manager.async_reload()
        self.assertNotIn("home_alarm/sensors/pir/state", self.manager._binding_topics)
        self.assertFalse(self.manager.get_status()["ready"])

    async def test_disjoint_shared_bindings_are_not_conflicts(self):
        cfg = {"topic": "house/shared", "payload_format": "json", "match_sensor_id": "a"}
        self.sensor["bindings"][0]["config"] = cfg
        other = copy.deepcopy(self.sensor)
        other["bindings"][0]["id"] = "b2"
        other["bindings"][0]["config"]["match_sensor_id"] = "b"
        self.storage.data["sensor_manager"]["sensors"]["other"] = other
        await self.manager.async_reload()
        self.assertTrue(all(not row["conflict"] for row in self.manager.get_diagnostic_bindings()))

    async def test_overlapping_shared_bindings_disable_the_topic(self):
        topic = "house/shared"
        self.sensor["bindings"][0]["config"]["topic"] = topic
        other = copy.deepcopy(self.sensor)
        other["bindings"][0]["id"] = "b2"
        self.storage.data["sensor_manager"]["sensors"]["other"] = other
        await self.manager.async_reload()
        self.assertIn(topic, self.manager._binding_topics)
        self.assertNotIn(topic, [subscribed for subscribed, _callback in self.broker.subscriptions])
        self.assertTrue(all(row["conflict"] for row in self.manager.get_diagnostic_bindings()))
        self.assertFalse(self.manager.get_status()["ready"])

    async def test_in_place_binding_topic_change_invalidates_dispatch(self):
        started, release = asyncio.Event(), asyncio.Event()
        observed = []

        async def process(_payload, *, execution_guard=None):
            started.set()
            await release.wait()
            observed.append(execution_guard())

        self.alarm._process_normalized_sensor_event = process
        binding = self.sensor["bindings"][0]
        task = asyncio.create_task(
            self.manager._handle_binding_message(
                types.SimpleNamespace(topic="house/pir", payload="ON", retain=False, qos=1),
                "pir",
                self.sensor,
                binding,
            )
        )
        await started.wait()
        binding["config"]["topic"] = "house/replaced"
        release.set()
        await task
        self.assertEqual(observed, [False])

    async def test_sensor_report_survives_a_reload(self):
        """In process, queued behind it, or arriving while the reload runs."""
        started, release = asyncio.Event(), asyncio.Event()
        handled = []

        async def process(payload, *, execution_guard=None):
            started.set()
            await release.wait()
            if execution_guard():
                handled.append((payload["sensor_id"], payload["state"]))

        self.alarm._process_normalized_sensor_event = process
        load_runtime = self.manager._load_runtime

        async def busy_load_runtime():
            await self.broker.async_publish(None, "house/pir", "ON", 1, False)
            await load_runtime()

        await self.broker.async_publish(None, "house/pir", "ON", 1, False)
        await started.wait()
        await self.broker.async_publish(None, "house/pir", "OFF", 1, False)
        with patch.object(self.manager, "_load_runtime", busy_load_runtime):
            await asyncio.wait_for(self.manager.async_reload(), 1)
        release.set()
        await asyncio.wait_for(asyncio.gather(*(q.join() for q in self.manager._ingress.queues)), 1)
        self.assertEqual([state for _sensor, state in handled], ["active", "inactive", "active"])
        # One live subscription remains, and one message is one report.
        self.assertEqual([topic for topic, _cb in self.broker.subscriptions].count("house/pir"), 1)

    async def test_waiting_report_of_a_disabled_or_deleted_sensor_is_refused(self):
        sensors = self.storage.data["sensor_manager"]["sensors"]
        for change in (lambda: self.sensor.update(enabled=False), sensors.clear):
            started, release = asyncio.Event(), asyncio.Event()
            allowed = []
            sensors["pir"] = self.sensor
            self.sensor["enabled"] = True
            self.manager._binding_states.clear()
            await self.manager.async_reload()

            async def process(_payload, *, execution_guard=None):
                started.set()
                await release.wait()
                allowed.append(execution_guard())

            self.alarm._process_normalized_sensor_event = process
            await self.broker.async_publish(None, "house/pir", "ON", 1, False)
            await started.wait()
            change()
            await self.manager.async_reload()
            self.assertNotIn("house/pir", [topic for topic, _cb in self.broker.subscriptions])
            release.set()
            await asyncio.gather(*(q.join() for q in self.manager._ingress.queues))
            self.assertEqual(allowed, [False])

    async def test_offline_status_and_pending_cleanup_recover(self):
        self.broker.connected = False
        self.assertFalse(self.manager.get_status()["available"])
        self.cfg["enabled"] = False
        await self.manager.async_reload()
        self.assertGreater(self.manager.get_status()["pending_cleanup"], 0)
        self.broker.connected = True
        await self.manager.async_reload()
        self.assertEqual(self.manager.get_status()["pending_cleanup"], 0)
        self.assertEqual(self.broker.retained["home_alarm/availability"], "offline")

    async def test_failed_online_publish_does_not_claim_availability_topic(self):
        await self.manager._runtime.update(availability=None)
        self.broker.connected = False
        self.assertFalse(await self.manager.async_publish_availability(True))
        self.assertIsNone(self.manager._runtime.data["availability"])

    async def test_clear_repairs_current_owned_topics_without_inventory(self):
        await self.manager._runtime.update(discovery=[])
        self.manager._published_discovery_topics.clear()
        result = await self.manager.async_clear_discovery()
        self.assertEqual(result["result"], "ok")
        self.assertIn("homeassistant/alarm_control_panel/rubise_home_alarm/config", result["topics"])
        self.assertIn("homeassistant/binary_sensor/rubise_home_alarm_pir/config", result["topics"])

    async def test_fresh_install_publishes_rubise_ids_without_legacy_entity_ids(self):
        panel = json.loads(self.broker.retained["homeassistant/alarm_control_panel/rubise_home_alarm/config"])
        sensor = json.loads(self.broker.retained["homeassistant/binary_sensor/rubise_home_alarm_pir/config"])
        self.assertEqual(panel["unique_id"], "rubise_home_alarm_alarm")
        self.assertEqual(sensor["unique_id"], "rubise_home_alarm_sensor_pir")
        self.assertEqual(panel["device"]["identifiers"], ["rubise_home_alarm"])
        self.assertNotIn("default_entity_id", panel)
        self.assertNotIn("default_entity_id", sensor)
        self.assertFalse(any("spike_home_alarm" in topic for topic in self.broker.retained))
        self.assertTrue(self.store.saved["legacy_discovery_cleared"])

    async def test_legacy_discovery_is_migrated_once_keeping_entity_ids(self):
        legacy_panel = "homeassistant/alarm_control_panel/spike_home_alarm/config"
        legacy_sensor = "homeassistant/binary_sensor/spike_home_alarm_pir/config"
        await self.manager.async_clear_discovery()
        self.broker.retained.clear()
        self.broker.retained[legacy_panel] = json.dumps({"unique_id": "spike_home_alarm_alarm"})
        self.broker.retained[legacy_sensor] = json.dumps({"unique_id": "spike_home_alarm_sensor_pir"})
        await self.manager._runtime.update(discovery=[legacy_panel, legacy_sensor], legacy_discovery_cleared=False)
        self.manager._published_discovery_topics = {legacy_panel, legacy_sensor}
        self.manager._legacy_discovery_settle_seconds = 0
        published_order = []
        original_publish = self.manager._publish

        async def recording_publish(topic, payload, **kwargs):
            published_order.append((topic, payload))
            return await original_publish(topic, payload, **kwargs)

        self.manager._publish = recording_publish
        result = await self.manager.async_publish_discovery()
        self.assertEqual(result["result"], "ok")
        self.assertNotIn(legacy_panel, self.broker.retained)
        self.assertNotIn(legacy_sensor, self.broker.retained)
        panel = json.loads(self.broker.retained["homeassistant/alarm_control_panel/rubise_home_alarm/config"])
        sensor = json.loads(self.broker.retained["homeassistant/binary_sensor/rubise_home_alarm_pir/config"])
        self.assertEqual(panel["unique_id"], "rubise_home_alarm_alarm")
        self.assertEqual(panel["default_entity_id"], "alarm_control_panel.spike_home_alarm")
        self.assertEqual(sensor["default_entity_id"], "binary_sensor.spike_home_alarm_hall")
        self.assertEqual(panel["device"]["identifiers"], ["rubise_home_alarm", "spike_home_alarm"])
        cleared = [index for index, (topic, payload) in enumerate(published_order) if topic in {legacy_panel, legacy_sensor} and payload == ""]
        created = [index for index, (topic, _payload) in enumerate(published_order) if "rubise_home_alarm" in topic and topic.endswith("/config")]
        self.assertEqual(len(cleared), 2)
        self.assertLess(max(cleared), min(created))
        self.assertTrue(self.store.saved["legacy_discovery_cleared"])
        self.assertFalse(any("spike_home_alarm" in topic for topic in self.store.saved["discovery"]))

        published_order.clear()
        await self.manager.async_publish_discovery()
        self.assertFalse(any("spike_home_alarm" in topic for topic, _payload in published_order))
        panel = json.loads(self.broker.retained["homeassistant/alarm_control_panel/rubise_home_alarm/config"])
        self.assertNotIn("default_entity_id", panel)
        self.assertEqual(panel["device"]["identifiers"], ["rubise_home_alarm"])

    async def test_failed_legacy_clear_is_retried_before_marking_migration_done(self):
        legacy_panel = "homeassistant/alarm_control_panel/spike_home_alarm/config"
        await self.manager._runtime.update(discovery=[legacy_panel], legacy_discovery_cleared=False)
        self.manager._published_discovery_topics.add(legacy_panel)
        self.manager._legacy_discovery_settle_seconds = 0
        original_publish = self.manager._publish

        async def failing_legacy_clear(topic, payload, **kwargs):
            if topic == legacy_panel:
                return False
            return await original_publish(topic, payload, **kwargs)

        self.manager._publish = failing_legacy_clear
        result = await self.manager.async_publish_discovery()
        self.assertIn("stale_discovery_clear_failed", result["warnings"])
        self.assertFalse(self.store.saved["legacy_discovery_cleared"])
        self.manager._publish = original_publish
        await self.manager.async_publish_discovery()
        self.assertTrue(self.store.saved["legacy_discovery_cleared"])
        self.assertNotIn(legacy_panel, self.broker.retained)

    async def start_legacy_migration(self, registry, states=None):
        legacy_topics = {
            "homeassistant/alarm_control_panel/spike_home_alarm/config",
            "homeassistant/binary_sensor/spike_home_alarm_pir/config",
        }
        await self.manager.async_clear_discovery()
        # The broker has lost the retained legacy configs (no persistence).
        self.broker.retained.clear()
        await self.manager._runtime.update(discovery=sorted(legacy_topics), legacy_discovery_cleared=False)
        self.manager._published_discovery_topics = set(legacy_topics)
        self.manager._legacy_discovery_settle_seconds = 0
        self.manager._entity_registry = lambda: registry
        self.hass.states = types.SimpleNamespace(get=(states or {}).get)

    async def test_legacy_entities_nothing_removes_are_taken_over_keeping_entity_ids(self):
        # Home Assistant never discovered these legacy entities in this session,
        # so clearing their configs removes nothing. The new entities used to
        # get second entity IDs ending in _2 next to the leftovers.
        panel_id = "alarm_control_panel.spike_home_alarm_spike_home_alarm"
        sensor_id = "binary_sensor.spike_home_alarm_hall"
        registry = FakeEntityRegistry({
            ("alarm_control_panel", "mqtt", "spike_home_alarm_alarm"): panel_id,
            ("binary_sensor", "mqtt", "spike_home_alarm_sensor_pir"): sensor_id,
        })
        restored = types.SimpleNamespace(state="unavailable", attributes={"restored": True})
        await self.start_legacy_migration(registry, {panel_id: restored})
        moved_before_publish = []
        original_publish = self.manager._publish

        async def recording_publish(topic, payload, **kwargs):
            if payload and "rubise_home_alarm" in topic and topic.endswith("/config"):
                moved_before_publish.append(len(registry.updates))
            return await original_publish(topic, payload, **kwargs)

        self.manager._publish = recording_publish
        result = await self.manager.async_publish_discovery()
        self.assertEqual(result["result"], "ok")
        self.assertEqual(registry.entries, {
            ("alarm_control_panel", "mqtt", "rubise_home_alarm_alarm"): panel_id,
            ("binary_sensor", "mqtt", "rubise_home_alarm_sensor_pir"): sensor_id,
        })
        # The new configs must find the entries already moved.
        self.assertEqual(moved_before_publish, [2, 2])
        panel = json.loads(self.broker.retained["homeassistant/alarm_control_panel/rubise_home_alarm/config"])
        sensor = json.loads(self.broker.retained["homeassistant/binary_sensor/rubise_home_alarm_pir/config"])
        self.assertEqual(panel["device"]["identifiers"], ["rubise_home_alarm", "spike_home_alarm"])
        self.assertEqual(panel["default_entity_id"], panel_id)
        self.assertEqual(sensor["default_entity_id"], sensor_id)

    async def test_discovered_or_already_replaced_legacy_entities_are_not_moved(self):
        panel_id = "alarm_control_panel.spike_home_alarm_spike_home_alarm"
        sensor_id = "binary_sensor.spike_home_alarm_hall"
        registry = FakeEntityRegistry({
            # Discovered in this session: Home Assistant removes it itself.
            ("alarm_control_panel", "mqtt", "spike_home_alarm_alarm"): panel_id,
            # The RUBISE unique ID is taken already: never make a conflict.
            ("binary_sensor", "mqtt", "spike_home_alarm_sensor_pir"): sensor_id,
            ("binary_sensor", "mqtt", "rubise_home_alarm_sensor_pir"): sensor_id + "_2",
        })
        live = types.SimpleNamespace(state="armed_home", attributes={})
        await self.start_legacy_migration(registry, {panel_id: live})
        result = await self.manager.async_publish_discovery()
        self.assertEqual(result["result"], "ok")
        self.assertEqual([], registry.updates)

    async def test_sensor_published_after_the_migration_still_takes_over_its_legacy_entity(self):
        self.assertTrue(self.store.saved["legacy_discovery_cleared"])
        registry = FakeEntityRegistry({
            ("binary_sensor", "mqtt", "spike_home_alarm_sensor_pir"): "binary_sensor.spike_home_alarm_hall",
        })
        self.manager._entity_registry = lambda: registry
        self.hass.states = types.SimpleNamespace(get={}.get)
        await self.manager.async_publish_discovery()
        self.assertEqual([("binary_sensor.spike_home_alarm_hall", "rubise_home_alarm_sensor_pir")], registry.updates)
        sensor = json.loads(self.broker.retained["homeassistant/binary_sensor/rubise_home_alarm_pir/config"])
        self.assertEqual(sensor["device"]["identifiers"], ["rubise_home_alarm", "spike_home_alarm"])

        registry.updates.clear()
        await self.manager.async_publish_discovery()
        self.assertEqual([], registry.updates)
        sensor = json.loads(self.broker.retained["homeassistant/binary_sensor/rubise_home_alarm_pir/config"])
        self.assertEqual(sensor["device"]["identifiers"], ["rubise_home_alarm"])

    async def test_clear_removes_both_rubise_and_legacy_topics(self):
        await self.manager._runtime.update(discovery=[])
        self.manager._published_discovery_topics.clear()
        result = await self.manager.async_clear_discovery()
        self.assertIn("homeassistant/alarm_control_panel/spike_home_alarm/config", result["topics"])
        self.assertIn("homeassistant/binary_sensor/spike_home_alarm_pir/config", result["topics"])

    def test_legacy_discovery_topics_stay_reserved(self):
        for node_id in ("rubise_home_alarm", "spike_home_alarm"):
            self.assertTrue(output_topic_conflict(f"homeassistant/alarm_control_panel/{node_id}/config", self.cfg))
            self.assertTrue(output_topic_conflict(f"homeassistant/binary_sensor/{node_id}_door/config", self.cfg))


class RuntimeTests(unittest.IsolatedAsyncioTestCase):
    async def test_ledger_is_bounded_and_unresolved_claim_survives_restart(self):
        store = MemoryStore()
        runtime = MQTTRuntime(store)
        await runtime.load()
        expiry = time.time() + 30
        await runtime.claim("client", "id", "DISARM", expiry)
        restored = MQTTRuntime(store)
        await restored.load()
        _, previous = await restored.claim("client", "id", "DISARM", expiry)
        self.assertEqual(previous["reason"], "outcome_unknown")
        restored.data["commands"] = {str(i): {"expiry": expiry} for i in range(2048)}
        with self.assertRaisesRegex(ValueError, "command_ledger_full"):
            await restored.claim("client", "next", "DISARM", expiry)

    async def test_workers_preserve_order_and_bound_queues(self):
        values = []
        dropped = []
        release = asyncio.Event()
        generation = 1
        async def process(value):
            await release.wait()
            values.append(value)
        ingress = MQTTIngress(
            lambda g: g == generation,
            lambda exc: self.fail(str(exc)),
            lambda kind, topic, message: dropped.append((kind, topic, message)),
        )
        for i in range(70):
            ingress.submit("command", "topic", 1, process, i)
        self.assertEqual(ingress.queues[0].qsize(), 64)
        self.assertEqual(ingress.dropped, 6)
        self.assertEqual(ingress.dropped_by_kind["command"], 6)
        self.assertEqual(len(dropped), 6)
        release.set()
        await ingress.stop()
        self.assertEqual(values, [])  # Stop invalidates queued work.
        for i in range(4):
            ingress.submit("sensor", "topic", 1, process, i)
        await asyncio.gather(*(q.join() for q in ingress.queues))
        self.assertEqual(values, list(range(4)))
        await ingress.stop()


class MappingTests(unittest.TestCase):
    def test_falsy_json_and_legacy_retained_policies(self):
        cfg = {"payload_format": "json", "inactive_payloads": ["0", "False"]}
        for value in (0, False):
            self.assertTrue(mqtt_diagnostics.evaluate_binding_payload(json.dumps({"state": value}), {"sensor_type": "pir"}, cfg)["accepted"])
        self.assertEqual(retained_policy({}), "ignore")
        self.assertEqual(retained_policy({"ignore_retained": False}), "ignore")
        self.assertEqual(retained_policy({"ignore_retained": False, "retained_can_trigger_alarm": True}), "trigger")

    def test_diagnostics_caches_are_bounded_and_clear_together(self):
        manager = types.SimpleNamespace(_topics=lambda: {}, _tag_reader_topics={}, _binding_topics={})
        diagnostics = mqtt_diagnostics.MQTTDiagnostics(manager, max_events=2)
        for i in range(1500):
            diagnostics.add_event(topic="sensor", payload=str(i), result="rejected", reason="bad", binding_id="b")
            diagnostics.should_publish_rejection(binding_id="b", topic="sensor", payload=str(i), reason="bad")
        self.assertLessEqual(len(diagnostics._event_windows), 1000)
        self.assertLessEqual(len(diagnostics._rejection_windows), 1000)
        self.assertEqual(diagnostics.binding_runtime("b")["rejection_count"], 1500)
        diagnostics.clear()
        self.assertFalse(diagnostics._rejection_windows)


if __name__ == "__main__":
    unittest.main()
