"""Two-sensor confirmation: a zone that needs a second sensor before it triggers."""
from __future__ import annotations

import asyncio
import unittest
from datetime import datetime, timezone
from unittest.mock import AsyncMock

from test_entry_delay_reminders import _transition_alarm, alarm_module


class _AlertManager:
    def sensor_event_is_critical(self, _context):
        return False

    async def handle_sensor_event(self, _context):
        return None


class ZoneConfirmationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.old_now = alarm_module.utcnow
        alarm_module.utcnow = lambda: datetime.now(timezone.utc)
        self.alarm = _transition_alarm()
        self.alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = _AlertManager()
        storage = self.alarm._storage
        storage.log_activity = AsyncMock()
        storage.update_sensor_stats = lambda *_args, **_kwargs: False
        sensors = storage.data["sensor_manager"]["sensors"]
        for sensor_id, name in (("pir_a", "Hall motion"), ("pir_b", "Landing motion"), ("door", "Back door")):
            sensors[sensor_id] = {"enabled": True, "sensor_name": name, "sensor_type": "motion"}
        storage.data.setdefault("zones", {})["hall"] = {
            "name": "Hall", "sensors": ["pir_a", "pir_b"],
            "confirmation": {"enabled": True, "window_seconds": 30},
        }
        storage.data["zones"]["back"] = {"name": "Back", "sensors": ["door"]}
        storage.data["modes"]["armed_away"].update({
            "exit_delay": 0, "trigger_type": "instant", "zones": {"hall": True, "back": True},
            "zone_trigger_delays": {},
        })
        await self.alarm._begin_arming("away")
        for _ in range(40):
            await asyncio.sleep(0)
            if self.alarm._state == alarm_module.STATE_ARMED_AWAY:
                break
        self.assertEqual(alarm_module.STATE_ARMED_AWAY, self.alarm._state)

    async def asyncTearDown(self):
        await self.alarm.async_will_remove_from_hass()
        alarm_module.utcnow = self.old_now

    async def send(self, sensor):
        await self.alarm._process_normalized_sensor_event({
            "sensor_id": sensor, "sensor_name": sensor, "sensor_type": "motion",
            "event": "motion", "state": "on", "source_type": "rf_event",
        })
        for _ in range(20):
            await asyncio.sleep(0)

    async def test_one_sensor_alone_does_not_trigger(self):
        await self.send("pir_a")
        self.assertEqual(alarm_module.STATE_ARMED_AWAY, self.alarm._state)
        self.assertIn("hall", self.alarm._confirmation_pending)

    async def test_a_second_sensor_in_the_window_triggers(self):
        await self.send("pir_a")
        await self.send("pir_b")
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)
        self.assertEqual({}, self.alarm._confirmation_pending)

    async def test_the_same_sensor_twice_does_not_confirm(self):
        await self.send("pir_a")
        await self.send("pir_a")
        self.assertEqual(alarm_module.STATE_ARMED_AWAY, self.alarm._state)

    async def test_a_zone_without_confirmation_is_unchanged(self):
        await self.send("door")
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)

    async def test_an_unconfirmed_trip_is_recorded_and_never_triggers(self):
        await self.send("pir_a")
        entry = self.alarm._confirmation_pending["hall"]
        entry["task"].cancel()
        await self.alarm._expire_confirmation("hall", {**entry, "window": 0})
        # Only the entry still pending can expire; a stale copy is ignored.
        self.assertIn("hall", self.alarm._confirmation_pending)
        entry["window"] = 0
        await self.alarm._expire_confirmation("hall", entry)
        self.assertEqual({}, self.alarm._confirmation_pending)
        self.alarm._storage.log_activity.assert_any_await(
            "pir_a", "motion", "unconfirmed", None, "armed_away", "pir_a",
            source_context="two_sensor_confirmation",
        )
        [event] = [data for name, data in self.alarm.hass.bus.events
                   if name == "home_alarm_unconfirmed_activity"]
        self.assertEqual("hall", event["zone_id"])
        # Later activity by the other sensor starts a new window, no trigger.
        await self.send("pir_b")
        self.assertEqual(alarm_module.STATE_ARMED_AWAY, self.alarm._state)

    async def test_disarm_forgets_a_waiting_trip(self):
        await self.send("pir_a")
        await self.alarm._perform_disarm(log_public=False)
        self.assertEqual({}, self.alarm._confirmation_pending)


if __name__ == "__main__":
    unittest.main()
