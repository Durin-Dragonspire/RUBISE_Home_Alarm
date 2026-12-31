"""Home Assistant entity bindings of a disabled sensor carry tamper and nothing else."""
from __future__ import annotations

import asyncio
import sys
import types
import unittest

from test_event_adapter_hardening import _Alarm, _Hass, _entity_state, event_adapters

ENTITY = "binary_sensor.case"


class DisabledEntityTamperTests(unittest.IsolatedAsyncioTestCase):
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
        self.alarm = _Alarm()
        self.manager = None

    async def asyncTearDown(self):
        if self.manager is not None:
            await self.manager.async_teardown()
        event_adapters.async_track_state_change_filtered = self.original_tracker

    async def start(self, *, enabled=False, sensor_type="door", sos_sources=()):
        sensor = {
            "sensor_id": "case", "sensor_name": "Case", "sensor_type": sensor_type, "enabled": enabled,
            "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": ENTITY, "active_states": ["on"]}}],
        }
        storage = types.SimpleNamespace(data={
            "sensor_manager": {"sensors": {"case": sensor}, "external_event_sources": []},
            "security": {"sos": {"enabled": bool(sos_sources), "trigger_sources": list(sos_sources)}},
        })
        self.manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
        await self.manager.async_setup()

    async def send(self, old, new, **attributes):
        for callback in list(self.callbacks):
            callback(types.SimpleNamespace(data={
                "entity_id": ENTITY,
                "old_state": _entity_state(old, **attributes),
                "new_state": _entity_state(new, **attributes),
            }))
        await asyncio.sleep(0)
        await asyncio.sleep(0)

    async def test_tamper_class_entity_reports_tamper_without_alarm_authority(self):
        self.states[ENTITY] = _entity_state("off", device_class="tamper")
        await self.start()
        await self.send("off", "on", device_class="tamper")
        self.assertEqual(1, len(self.alarm.payloads))
        payload = self.alarm.payloads[0]
        self.assertEqual("tamper", payload["event"])
        self.assertTrue(payload["suppress_alarm_trigger"])

    async def test_tamper_type_sensor_reports_tamper(self):
        await self.start(sensor_type="tamper")
        await self.send("off", "on")
        self.assertEqual(["tamper"], [item["event"] for item in self.alarm.payloads])
        self.assertTrue(self.alarm.payloads[0]["suppress_alarm_trigger"])

    async def test_ordinary_disabled_entity_stays_silent(self):
        self.states[ENTITY] = _entity_state("off", device_class="door")
        await self.start()
        self.assertEqual([], self.callbacks)

    async def test_entity_still_loading_is_found_in_the_registry(self):
        entry = types.SimpleNamespace(device_class=None, original_device_class="tamper")
        registry = types.ModuleType("homeassistant.helpers.entity_registry")
        registry.async_get = lambda _hass: types.SimpleNamespace(async_get=lambda _entity_id: entry)
        helpers = sys.modules["homeassistant.helpers"]
        previous = getattr(helpers, "entity_registry", None)
        helpers.entity_registry = registry
        sys.modules[registry.__name__] = registry
        try:
            await self.start()
        finally:
            sys.modules.pop(registry.__name__, None)
            if previous is None:
                del helpers.entity_registry
            else:
                helpers.entity_registry = previous
        await self.send("off", "on", device_class="tamper")
        self.assertEqual(["tamper"], [item["event"] for item in self.alarm.payloads])

    async def test_enabled_sensor_is_unchanged(self):
        await self.start(enabled=True)
        await self.send("off", "on", device_class="tamper")
        self.assertEqual(1, len(self.alarm.payloads))
        self.assertEqual("contact", self.alarm.payloads[0]["event"])
        self.assertFalse(self.alarm.payloads[0].get("suppress_alarm_trigger", False))

    async def test_malformed_disabled_record_cannot_stop_other_listeners(self):
        for bad in ({"enabled": False, "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": ENTITY}}]},
                    {"enabled": False, "sensor_id": "bad", "bindings": ["not-a-binding"]},
                    {"enabled": False, "sensor_id": "bad", "bindings": 7}):
            with self.subTest(bad=bad):
                self.callbacks.clear()
                good = {"sensor_id": "good", "sensor_name": "Good", "sensor_type": "door", "enabled": True,
                        "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": ENTITY}}]}
                storage = types.SimpleNamespace(data={
                    "sensor_manager": {"sensors": {"bad": bad, "good": good}, "external_event_sources": []},
                })
                manager = event_adapters.EventAdapterManager(self.hass, storage, self.alarm)
                await manager.async_setup()
                self.assertEqual(1, len(self.callbacks))
                await manager.async_teardown()

    async def test_disabled_sensor_does_not_take_over_an_sos_entity_source(self):
        source = {"id": "panic", "kind": "ha_entity_state", "enabled": True,
                  "config": {"entity_id": ENTITY, "active_states": ["on"]}}
        await self.start(sensor_type="tamper", sos_sources=[source])
        self.assertEqual(2, len(self.callbacks))


if __name__ == "__main__":
    unittest.main()
