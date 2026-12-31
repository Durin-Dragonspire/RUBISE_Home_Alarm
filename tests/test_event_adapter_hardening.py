from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_event_adapter_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    event = types.ModuleType("homeassistant.helpers.event")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")
    core.HomeAssistant = object
    class Context:
        """Stand-in for homeassistant.core.Context (alarm events need it)."""

        def __init__(self, user_id=None, parent_id=None, id=None):
            self.user_id = user_id
            self.parent_id = parent_id
            self.id = id

    core.Context = Context
    core.callback = lambda func: func
    event.TrackStates = lambda *args: args
    event.async_track_state_change_filtered = lambda *args, **kwargs: types.SimpleNamespace(async_remove=lambda: None)
    dt.utcnow = lambda: datetime(2026, 8, 1, 12, 0, tzinfo=timezone.utc)
    helpers.event = event
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util
    sys.modules.update({
        "homeassistant": homeassistant,
        "homeassistant.core": core,
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.event": event,
        "homeassistant.util": util,
        "homeassistant.util.dt": dt,
    })

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.event_adapters",
        ROOT / "event_adapters.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


event_adapters = _load_module()


class _Bus:
    def __init__(self):
        self.callback = None

    def async_listen(self, _event_type, callback):
        self.callback = callback
        return lambda: None


class _Hass:
    def __init__(self):
        self.bus = _Bus()

    def async_create_task(self, coro):
        return asyncio.create_task(coro)


class _Alarm:
    def __init__(self):
        self._mode = "disarmed"
        self.payloads = []
        self.clears = []

    async def _process_normalized_sensor_event(self, payload, *, execution_guard=None):
        self.payloads.append(payload)

    def report_sensor_clear_to_smart_arm(self, payload):
        self.clears.append(payload)


def _entity_state(value, **attributes):
    return types.SimpleNamespace(state=value, attributes=attributes)


class _SosAlarm(_Alarm):
    def __init__(self):
        super().__init__()
        self.sos = []

    async def _handle_sos_source_trigger(self, source, payload):
        self.sos.append(payload)
        return True


class ReconnectTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.1: a return from an outage is compared with the last real state."""

    ENTITY = "binary_sensor.door"

    async def asyncSetUp(self):
        self.callbacks = []
        self.original_tracker = event_adapters.async_track_state_change_filtered

        def track(_hass, _states, callback):
            self.callbacks.append(callback)
            return types.SimpleNamespace(async_remove=lambda: None)

        event_adapters.async_track_state_change_filtered = track
        self.hass = _Hass()
        self.states = {}
        self.hass.states = types.SimpleNamespace(get=self.states.get)
        self.alarm = _SosAlarm()
        self.manager = None

    async def asyncTearDown(self):
        if self.manager is not None:
            await self.manager.async_teardown()
        event_adapters.async_track_state_change_filtered = self.original_tracker

    async def _start_binding(self, sensor_type="door", **config):
        config = {"entity_id": self.ENTITY, "active_states": ["on"], **config}
        sensor = {"sensor_id": "s1", "sensor_name": "S1", "sensor_type": sensor_type, "enabled": True,
                  "bindings": [{"kind": "ha_entity_state", "config": config}]}
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {"s1": sensor}, "external_event_sources": [],
        }})
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        await self.manager.async_setup()
        return storage

    async def _send(self, old, new, callback_index=-1):
        self.callbacks[callback_index](types.SimpleNamespace(data={
            "entity_id": self.ENTITY,
            "old_state": _entity_state(old) if old is not None else None,
            "new_state": _entity_state(new),
        }))
        await asyncio.sleep(0)
        await asyncio.sleep(0)

    def _can_trigger(self):
        return [p for p in self.alarm.payloads if not p.get("suppress_alarm_trigger")]

    async def test_sensor_back_in_its_last_active_state_cannot_trigger(self):
        await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send("on", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self.alarm.payloads))
        payload = self.alarm.payloads[0]
        self.assertTrue(payload["suppress_alarm_trigger"])
        self.assertTrue(payload["suppress_sensor_alerts"])
        self.assertEqual("reconnect_unchanged", payload["source_context"])

    async def test_unknown_outage_state_is_treated_the_same(self):
        await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send("on", "unknown")
        await self._send("unknown", "on")
        self.assertEqual([], self._can_trigger())

    async def test_door_that_really_opened_during_outage_triggers(self):
        await self._start_binding()
        await self._send("on", "off")
        self.alarm.payloads.clear()
        await self._send("off", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self._can_trigger()))
        self.assertEqual("off", self.alarm.payloads[0]["last_real_state"])

    async def test_door_that_closed_during_outage_reports_the_close(self):
        await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send("on", "unavailable")
        await self._send("unavailable", "off")
        self.assertEqual(["closed"], [p["state"] for p in self._can_trigger()])

    async def test_no_known_prior_state_fails_safe_and_triggers(self):
        await self._start_binding()
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self._can_trigger()))
        self.alarm.payloads.clear()
        self.callbacks.clear()
        await self.manager.async_teardown()
        self.manager = None
        await self._start_binding()
        await self._send(None, "on")
        self.assertEqual(1, len(self._can_trigger()))

    async def test_real_state_present_at_setup_is_the_baseline(self):
        self.states[self.ENTITY] = _entity_state("on")
        await self._start_binding()
        await self._send("on", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual([], self._can_trigger())

    async def test_outage_state_at_setup_is_not_a_baseline(self):
        self.states[self.ENTITY] = _entity_state("unavailable")
        await self._start_binding()
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self._can_trigger()))

    async def test_last_real_state_survives_a_reload_during_the_outage(self):
        await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send("on", "unavailable")
        self.states[self.ENTITY] = _entity_state("unavailable")
        await self.manager.async_reload()
        await self._send("unavailable", "on")
        self.assertEqual([], self._can_trigger())

    async def test_entity_removed_and_readded_keeps_last_real_state(self):
        await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send(None, "on")
        self.assertEqual([], self._can_trigger())

    async def _rename_to(self, new, storage):
        storage.data["sensor_manager"]["sensors"]["s1"]["bindings"][0]["config"]["entity_id"] = new
        self.manager.rename_entity(self.ENTITY, new)
        await self.manager.async_reload()

    async def test_a_renamed_open_door_is_not_a_new_opening(self):
        storage = await self._start_binding()
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._rename_to("binary_sensor.renamed", storage)
        await self._send(None, "on")
        self.assertEqual([], self._can_trigger())

    async def test_a_renamed_closed_door_still_triggers_when_it_opens(self):
        storage = await self._start_binding()
        await self._send("on", "off")
        self.alarm.payloads.clear()
        await self._rename_to("binary_sensor.renamed", storage)
        await self._send(None, "off")
        self.assertEqual([], self._can_trigger())
        await self._send("off", "on")
        self.assertEqual(1, len(self._can_trigger()))

    async def test_a_motion_clear_goes_to_smart_arm_only(self):
        await self._start_binding(sensor_type="motion")
        await self._send("off", "on")
        await self._send("on", "off")
        self.assertEqual(1, len(self.alarm.payloads))
        self.assertEqual(["s1"], [p["sensor_id"] for p in self.alarm.clears])

    async def test_an_outage_is_not_a_motion_clear(self):
        await self._start_binding(sensor_type="motion")
        await self._send("unavailable", "off")
        await self._send("on", "off")
        self.alarm.clears.clear()
        await self._send("off", "unavailable")
        await self._send("unavailable", "off")
        self.assertEqual([], self.alarm.clears)

    async def test_a_door_close_is_not_reported_twice(self):
        await self._start_binding()
        await self._send("on", "off")
        self.assertEqual((1, 0), (len(self.alarm.payloads), len(self.alarm.clears)))

    async def test_a_first_report_says_the_earlier_state_is_unknown(self):
        await self._start_binding()
        await self._send("unavailable", "on")
        await self._send("on", "off")
        self.assertEqual([False, None], [p.get("previous_state_known") for p in self.alarm.payloads])

    async def test_live_transitions_are_unaffected(self):
        await self._start_binding()
        await self._send("off", "on")
        await self._send("on", "off")
        await self._send("off", "on")
        self.assertEqual(["open", "closed", "open"], [p["state"] for p in self._can_trigger()])
        self.assertTrue(all("last_real_state" not in p for p in self.alarm.payloads))

    async def test_inverted_contact_reconnect_uses_binding_polarity(self):
        await self._start_binding(active_states=["off"], inactive_states=["on"])
        await self._send("on", "off")  # really open
        self.alarm.payloads.clear()
        await self._send("off", "unavailable")
        await self._send("unavailable", "off")
        self.assertEqual([], self._can_trigger())
        await self._send("off", "on")  # closes
        self.alarm.payloads.clear()
        await self._send("on", "unavailable")
        await self._send("unavailable", "off")  # opened during the outage
        self.assertEqual(["open"], [p["state"] for p in self._can_trigger()])

    async def _start_adapter(self, entity_id, **adapter):
        self.ENTITY = entity_id
        record = {"id": "a1", "entity_id": entity_id, "target_sensor_id": "s1",
                  "active_states": ["on"], **adapter}
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {"s1": {"sensor_id": "s1", "sensor_name": "S1", "sensor_type": "door", "enabled": True}},
            "recipes": {"input_adapters": [record]},
            "external_event_sources": [],
        }})
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        self.manager._register_input_adapter(record, entity_id)

    async def test_input_adapter_reconnect_is_compared(self):
        await self._start_adapter("binary_sensor.adapter")
        await self._send("off", "on")
        self.alarm.payloads.clear()
        await self._send("on", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual([], self._can_trigger())
        await self._send("on", "off")
        await self._send("off", "unavailable")
        self.alarm.payloads.clear()
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self._can_trigger()))

    async def test_event_entity_old_timestamp_is_not_a_new_press(self):
        first, second = "2026-11-22T10:00:00+00:00", "2026-11-22T11:00:00+00:00"
        await self._start_adapter("event.panic_button")
        await self._send("unknown", first)  # the very first press must count
        self.assertEqual(1, len(self._can_trigger()))
        self.alarm.payloads.clear()
        await self._send(first, "unavailable")  # going offline is not a press
        self.assertEqual([], self.alarm.payloads)
        await self._send("unavailable", first)
        self.assertEqual([], self._can_trigger())
        await self._send(first, "unavailable")
        await self._send("unavailable", second)  # pressed during the outage
        self.assertEqual(1, len(self._can_trigger()))

    def _sos_manager(self):
        source = {"id": "sos1", "kind": "ha_entity_state",
                  "config": {"entity_id": self.ENTITY, "active_states": ["on"]}}
        storage = types.SimpleNamespace(data={
            "sensor_manager": {"sensors": {}, "external_event_sources": []},
            "security": {"sos": {"enabled": True, "trigger_sources": [source]}},
        })
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        self.manager._register_sos_entity_source(source, self.ENTITY)

    async def test_sos_entity_back_in_active_state_does_not_fire(self):
        self._sos_manager()
        await self._send("off", "on")
        self.assertEqual(1, len(self.alarm.sos))
        await self._send("on", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self.alarm.sos))

    async def test_sos_entity_pressed_during_outage_fires(self):
        self._sos_manager()
        await self._send("on", "off")
        await self._send("off", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self.alarm.sos))

    async def test_sos_entity_with_no_prior_state_fires(self):
        self._sos_manager()
        await self._send("unavailable", "on")
        self.assertEqual(1, len(self.alarm.sos))


T1 = datetime(2026, 11, 22, 10, 0, tzinfo=timezone.utc)
T2 = datetime(2026, 11, 22, 11, 0, tzinfo=timezone.utc)


def _timed_state(value, changed, **attributes):
    return types.SimpleNamespace(state=value, last_changed=changed, attributes=attributes)


class _AdapterHarness(unittest.IsolatedAsyncioTestCase):
    ENTITY = "binary_sensor.s1"

    async def asyncSetUp(self):
        self.callbacks = []
        self.original_tracker = event_adapters.async_track_state_change_filtered
        event_adapters.async_track_state_change_filtered = lambda _h, _s, cb: (
            self.callbacks.append(cb) or types.SimpleNamespace(async_remove=lambda: None))
        self.hass = _Hass()
        self.alarm = _SosAlarm()
        self.manager = None

    async def asyncTearDown(self):
        if self.manager is not None:
            await self.manager.async_teardown()
        event_adapters.async_track_state_change_filtered = self.original_tracker

    async def start_binding(self, sensor_type, **config):
        sensor = {"sensor_id": "s1", "sensor_name": "S1", "sensor_type": sensor_type, "enabled": True,
                  "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": self.ENTITY, **config}}]}
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {"s1": sensor}, "external_event_sources": [],
        }})
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        await self.manager.async_setup()

    async def start_adapter(self, entity_id, sensor_type="door", **adapter):
        self.ENTITY = entity_id
        record = {"id": "a1", "entity_id": entity_id, "target_sensor_id": "s1",
                  "active_states": ["on"], **adapter}
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {"s1": {"sensor_id": "s1", "sensor_name": "S1", "sensor_type": sensor_type, "enabled": True}},
            "recipes": {"input_adapters": [record]},
            "external_event_sources": [],
        }})
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        self.manager._register_input_adapter(record, entity_id)

    async def send(self, old, new, *, old_changed=T1, new_changed=T2, **attributes):
        self.callbacks[-1](types.SimpleNamespace(data={
            "entity_id": self.ENTITY,
            "old_state": _timed_state(old, old_changed),
            "new_state": _timed_state(new, new_changed, **attributes),
        }))
        await asyncio.sleep(0)
        await asyncio.sleep(0)

    def can_trigger(self):
        return [p for p in self.alarm.payloads if not p.get("suppress_alarm_trigger")]


class InactivePolarityReportTests(_AdapterHarness):
    """A binding's declared clear state must read as clear for every sensor type."""

    async def test_inverted_contact_like_types_report_closed_and_open(self):
        for sensor_type in ("garage_door", "garage", "opening"):
            with self.subTest(sensor_type=sensor_type):
                self.callbacks.clear()
                self.alarm.payloads.clear()
                await self.start_binding(sensor_type, active_states=["off"], inactive_states=["on"])
                await self.send("off", "on")
                await self.send("on", "off")
                self.assertEqual(["closed", "open"], [p["state"] for p in self.alarm.payloads])
                await self.manager.async_teardown()
                self.manager = None

    async def test_unknown_type_with_contact_device_class_reports_closed_and_open(self):
        for device_class in ("door", "window", "garage_door", "opening"):
            with self.subTest(device_class=device_class):
                self.callbacks.clear()
                self.alarm.payloads.clear()
                await self.start_binding("unknown", active_states=["off"], inactive_states=["on"])
                await self.send("off", "on", device_class=device_class)
                await self.send("on", "off", device_class=device_class)
                self.assertEqual(["closed", "open"], [p["state"] for p in self.alarm.payloads])
                await self.manager.async_teardown()
                self.manager = None

    async def test_inverted_non_contact_types_report_inactive_and_active(self):
        for sensor_type in ("pir", "rf", "vibration", "smoke", "co", "water", "unknown"):
            with self.subTest(sensor_type=sensor_type):
                self.callbacks.clear()
                self.alarm.payloads.clear()
                await self.start_binding(sensor_type, active_states=["off"], inactive_states=["on"])
                await self.send("off", "on")
                await self.send("on", "off")
                self.assertEqual(["inactive", "active"], [p["state"] for p in self.alarm.payloads])
                self.assertNotEqual("on", self.alarm.payloads[0]["event"])
                await self.manager.async_teardown()
                self.manager = None

    async def test_custom_clear_word_is_reported_as_clear(self):
        await self.start_binding("smoke", active_states=["alarm"], inactive_states=["ok"])
        await self.send("alarm", "ok")
        self.assertEqual("inactive", self.alarm.payloads[0]["state"])

    async def test_configured_label_that_reads_active_is_not_reported_as_active(self):
        await self.start_binding("garage_door", active_states=["off"], inactive_states=["on"], inactive_state="on")
        await self.send("off", "on")
        self.assertEqual("closed", self.alarm.payloads[0]["state"])

    async def test_recognized_clear_words_and_normal_polarity_are_unchanged(self):
        await self.start_binding("garage_door", active_states=["on"], inactive_states=["off"])
        await self.send("on", "off")
        await self.send("off", "on")
        self.assertEqual(["off", None], [p["state"] for p in self.alarm.payloads])

    async def test_input_adapter_uses_the_same_polarity(self):
        await self.start_adapter("binary_sensor.adapter", "garage_door",
                                 active_states=["off"], inactive_states=["on"])
        await self.send("off", "on")
        await self.send("on", "off")
        self.assertEqual(["closed", "open"], [p["state"] for p in self.alarm.payloads])


class AttributeOnlyUpdateTests(_AdapterHarness):
    """An attribute change is not an activation; a real repeated report is."""

    async def test_attribute_update_on_active_sensor_cannot_trigger(self):
        await self.start_binding("pir", active_states=["on"])
        await self.send("on", "on", old_changed=T1, new_changed=T1, battery=89)
        self.assertEqual([], self.can_trigger())
        payload = self.alarm.payloads[0]
        self.assertTrue(payload["suppress_sensor_alerts"])
        self.assertEqual("attribute_only", payload["source_context"])

    async def test_attribute_update_on_closed_door_cannot_reach_smart_arm(self):
        await self.start_binding("door", active_states=["on"])
        await self.send("off", "off", old_changed=T1, new_changed=T1, battery=89)
        self.assertEqual([], self.can_trigger())

    async def test_force_update_repeat_is_a_real_report(self):
        await self.start_binding("pir", active_states=["on"])
        await self.send("on", "on", old_changed=T1, new_changed=T2)
        self.assertEqual(1, len(self.can_trigger()))

    async def test_missing_timestamps_fail_safe_and_forward(self):
        await self.start_binding("pir", active_states=["on"])
        self.callbacks[-1](types.SimpleNamespace(data={
            "entity_id": self.ENTITY,
            "old_state": _entity_state("on"), "new_state": _entity_state("on"),
        }))
        await asyncio.sleep(0)
        await asyncio.sleep(0)
        self.assertEqual(1, len(self.can_trigger()))

    async def test_real_transition_still_forwards(self):
        await self.start_binding("pir", active_states=["on"])
        await self.send("off", "on")
        self.assertEqual(1, len(self.can_trigger()))

    async def test_input_adapter_attribute_update_cannot_trigger(self):
        await self.start_adapter("binary_sensor.adapter")
        await self.send("on", "on", old_changed=T1, new_changed=T1, battery=89)
        self.assertEqual([], self.can_trigger())

    async def test_event_entity_new_press_counts_but_attribute_update_does_not(self):
        first, second = "2026-11-22T10:00:00+00:00", "2026-11-22T11:00:00+00:00"
        await self.start_adapter("event.panic_button")
        await self.send(first, second)
        self.assertEqual(1, len(self.can_trigger()))
        self.alarm.payloads.clear()
        await self.send(second, second, old_changed=T2, new_changed=T2, battery=80)
        self.assertEqual([], self.can_trigger())

    def _sos_source(self):
        source = {"id": "sos1", "kind": "ha_entity_state",
                  "config": {"entity_id": self.ENTITY, "active_states": ["on"]}}
        storage = types.SimpleNamespace(data={
            "sensor_manager": {"sensors": {}, "external_event_sources": []},
            "security": {"sos": {"enabled": True, "trigger_sources": [source]}},
        })
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        self.manager._register_sos_entity_source(source, self.ENTITY)

    async def test_sos_entity_attribute_update_does_not_fire(self):
        self._sos_source()
        await self.send("on", "on", old_changed=T1, new_changed=T1, battery=89)
        self.assertEqual([], self.alarm.sos)

    async def test_sos_entity_real_repeat_press_fires(self):
        self._sos_source()
        await self.send("on", "on", old_changed=T1, new_changed=T2)
        self.assertEqual(1, len(self.alarm.sos))


class EventAdapterHardeningTests(unittest.IsolatedAsyncioTestCase):
    async def test_setup_skips_malformed_input_adapter_without_losing_valid_listener(self):
        hass = _Hass()
        alarm = _Alarm()
        storage = types.SimpleNamespace(data={
            "sensor_manager": {
                "sensors": {},
                "recipes": {"input_adapters": ["broken"]},
                "external_event_sources": [{
                    "id": "source",
                    "label": "Valid source",
                    "event_type": "custom_alarm_event",
                    "field_mappings": {"sensor_id": "id"},
                }],
            }
        })
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        with self.assertLogs(event_adapters._LOGGER, level="ERROR"):
            await manager.async_setup()
        self.assertIsNotNone(hass.bus.callback)
        await manager.async_teardown()

    async def test_reenabled_ha_sensor_binding_is_registered_on_reload(self):
        hass = _Hass()
        alarm = _Alarm()
        sensor = {
            "sensor_id": "door",
            "sensor_name": "Door",
            "sensor_type": "door",
            "enabled": False,
            "bindings": [{
                "kind": "ha_entity_state",
                "config": {
                    "entity_id": "binary_sensor.door",
                    "active_states": ["on"],
                },
            }],
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {"door": sensor},
            "external_event_sources": [],
        }})
        callbacks = []
        original_tracker = event_adapters.async_track_state_change_filtered

        def track(_hass, _states, callback):
            callbacks.append(callback)
            return types.SimpleNamespace(async_remove=lambda: None)

        event_adapters.async_track_state_change_filtered = track
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        try:
            await manager.async_setup()
            self.assertEqual([], callbacks)

            sensor["enabled"] = True
            await manager.async_reload()
            self.assertEqual(1, len(callbacks))

            callbacks[0](types.SimpleNamespace(data={
                "old_state": types.SimpleNamespace(state="off"),
                "new_state": types.SimpleNamespace(state="on"),
            }))
            await asyncio.sleep(0)
            await asyncio.sleep(0)

            self.assertEqual(1, len(alarm.payloads))
            self.assertEqual("door", alarm.payloads[0]["sensor_id"])
        finally:
            await manager.async_teardown()
            event_adapters.async_track_state_change_filtered = original_tracker
    async def _close_event_payloads(self, sensor_type, config):
        hass = _Hass()
        alarm = _Alarm()
        sensor = {"sensor_id": "s1", "sensor_name": "S1", "sensor_type": sensor_type, "enabled": True,
                  "bindings": [{"kind": "ha_entity_state", "config": dict(config, entity_id="binary_sensor.s1")}]}
        storage = types.SimpleNamespace(data={"sensor_manager": {"sensors": {"s1": sensor}, "external_event_sources": []}})
        callbacks = []
        original = event_adapters.async_track_state_change_filtered
        event_adapters.async_track_state_change_filtered = lambda _h, _s, cb: (
            callbacks.append(cb) or types.SimpleNamespace(async_remove=lambda: None))
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        try:
            await manager.async_setup()
            callbacks[0](types.SimpleNamespace(data={
                "old_state": types.SimpleNamespace(state="on"),
                "new_state": types.SimpleNamespace(state="off")}))
            await asyncio.sleep(0)
            await asyncio.sleep(0)
        finally:
            await manager.async_teardown()
            event_adapters.async_track_state_change_filtered = original
        return alarm.payloads

    async def test_contact_sensor_reports_closed_by_default(self):
        payloads = await self._close_event_payloads("door", {"active_states": ["on"]})
        self.assertEqual(["closed"], [p["state"] for p in payloads])

    async def test_explicit_inactive_states_and_motion_sensors_are_unchanged(self):
        self.assertEqual([], await self._close_event_payloads("door", {"active_states": ["on"], "inactive_states": []}))
        self.assertEqual([], await self._close_event_payloads("motion", {"active_states": ["on"]}))

    async def test_external_event_is_bounded_and_does_not_forward_raw_body(self):
        hass = _Hass()
        alarm = _Alarm()
        source = {
            "id": "source",
            "event_type": "custom_alarm_event",
            "field_mappings": {
                "sensor_id": "id",
                "sensor_name": "name",
                "state": "state",
            },
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {}, "external_event_sources": [source],
        }})
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        manager._register_external_event_source(source)

        hass.bus.callback(types.SimpleNamespace(data={
            "id": "x" * 1000,
            "name": "n" * 1000,
            "state": "on",
            "password": "must-not-cross-boundary",
            "nested": {"huge": "value" * 1000},
        }))
        await asyncio.sleep(0)

        payload = alarm.payloads[0]
        self.assertEqual(len(payload["sensor_id"]), event_adapters.MAX_EXTERNAL_EVENT_SENSOR_ID_LENGTH)
        self.assertEqual(len(payload["sensor_name"]), event_adapters.MAX_EXTERNAL_EVENT_LABEL_LENGTH)
        self.assertEqual(payload["raw"], {"event_type": "custom_alarm_event"})
        self.assertNotIn("must-not-cross-boundary", str(payload))
        await manager.async_teardown()

    async def test_unknown_external_sensor_is_dropped_at_enrollment_limit(self):
        hass = _Hass()
        alarm = _Alarm()
        sensors = {
            f"existing_{index}": {"origin": "external_event"}
            for index in range(event_adapters.MAX_AUTO_DISCOVERED_EXTERNAL_SENSORS)
        }
        source = {
            "id": "source",
            "event_type": "custom_alarm_event",
            "field_mappings": {"sensor_id": "id"},
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": sensors, "external_event_sources": [source],
        }})
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        manager._register_external_event_source(source)

        with self.assertLogs(event_adapters._LOGGER, level="WARNING"):
            hass.bus.callback(types.SimpleNamespace(data={"id": "new_sensor"}))
        await asyncio.sleep(0)

        self.assertEqual(alarm.payloads, [])
        await manager.async_teardown()

    async def test_legacy_raw_new_state_is_preserved_but_bounded(self):
        hass = _Hass()
        alarm = _Alarm()
        source = {
            "id": "source",
            "event_type": "custom_alarm_event",
            "field_mappings": {"sensor_id": "id"},
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {}, "external_event_sources": [source],
        }})
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        manager._register_external_event_source(source)

        hass.bus.callback(types.SimpleNamespace(data={
            "id": "legacy_sensor",
            "new_state": "active" * 100,
            "secret": "must-not-cross-boundary",
        }))
        await asyncio.sleep(0)

        raw = alarm.payloads[0]["raw"]
        self.assertEqual(raw["event_type"], "custom_alarm_event")
        self.assertEqual(
            len(raw["new_state"]),
            event_adapters.MAX_EXTERNAL_EVENT_STATE_LENGTH,
        )
        self.assertNotIn("secret", raw)
        await manager.async_teardown()

    async def test_registered_external_listener_fails_closed_after_exclusion(self):
        hass = _Hass()
        alarm = _Alarm()
        source = {
            "id": "source", "enabled": True,
            "event_type": "custom_alarm_event",
            "field_mappings": {"sensor_id": "id"},
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {}, "external_event_sources": [source],
        }})
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        manager._register_external_event_source(source)

        storage.data["sensor_manager"]["external_event_sources"] = []
        hass.bus.callback(types.SimpleNamespace(data={"id": "door"}))
        await asyncio.sleep(0)

        self.assertEqual(alarm.payloads, [])
        await manager.async_teardown()

    async def test_user_fired_external_event_is_rejected(self):
        """Audit V5: a Companion app's fire_event cannot drive a sensor."""
        hass = _Hass()
        alarm = _Alarm()
        source = {
            "id": "source", "enabled": True,
            "event_type": "custom_alarm_event",
            "field_mappings": {"sensor_id": "id"},
        }
        storage = types.SimpleNamespace(data={"sensor_manager": {
            "sensors": {}, "external_event_sources": [source],
        }})
        manager = event_adapters.EventAdapterManager(hass, storage, alarm)
        manager._register_external_event_source(source)

        user_context = types.SimpleNamespace(user_id="phone-user", parent_id=None)
        hass.bus.callback(types.SimpleNamespace(data={"id": "door"}, context=user_context))
        await asyncio.sleep(0)
        self.assertEqual(alarm.payloads, [])

        # A script or automation may inherit a user but has a parent context.
        script_context = types.SimpleNamespace(user_id="phone-user", parent_id="automation")
        hass.bus.callback(types.SimpleNamespace(data={"id": "door"}, context=script_context))
        await asyncio.sleep(0)
        self.assertEqual(len(alarm.payloads), 1)
        await manager.async_teardown()


if __name__ == "__main__":
    unittest.main()
