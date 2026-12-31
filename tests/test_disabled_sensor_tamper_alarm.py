"""Tamper from a disabled sensor alerts through the alarm pipeline but cannot arm or trigger it."""
from __future__ import annotations

import asyncio
import unittest
from datetime import datetime, timezone
from unittest.mock import AsyncMock

from test_entry_delay_reminders import _transition_alarm, alarm_module


class _AlertManager:
    def __init__(self):
        self.events = []

    def sensor_event_is_critical(self, _context):
        return False

    async def handle_sensor_event(self, context):
        self.events.append(context)


class DisabledSensorTamperAlarmTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.old_now = alarm_module.utcnow
        alarm_module.utcnow = lambda: datetime.now(timezone.utc)
        self.alarm = _transition_alarm()
        self.alerts = _AlertManager()
        self.alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = self.alerts
        storage = self.alarm._storage
        storage.log_activity = AsyncMock()
        storage.update_sensor_stats = lambda *_args, **_kwargs: False
        storage.data["sensor_manager"]["sensors"]["case"] = {
            "enabled": False, "sensor_name": "Case", "sensor_type": "door",
        }
        storage.data["modes"]["armed_home"].update({"exit_delay": 0, "zones": {"_unassigned": True}})

    async def asyncTearDown(self):
        await self.alarm.async_will_remove_from_hass()
        alarm_module.utcnow = self.old_now

    async def send(self, event="tamper", state="on", **extra):
        await self.alarm._process_normalized_sensor_event({
            "sensor_id": "case", "sensor_name": "Case", "sensor_type": "door",
            "event": event, "state": state, "source_type": "rf_event", **extra,
        })
        for _ in range(20):
            await asyncio.sleep(0)

    async def test_tamper_reaches_sensor_alerts(self):
        await self.send()
        self.assertEqual(["tamper"], [item["event"] for item in self.alerts.events])

    async def test_other_events_stay_out_of_sensor_alerts(self):
        await self.send(event="contact", state="open")
        self.assertEqual([], self.alerts.events)

    async def test_tamper_cannot_trigger_an_armed_alarm(self):
        await self.alarm._begin_arming("home")
        for _ in range(20):
            await asyncio.sleep(0.01)
            if self.alarm._state == alarm_module.STATE_ARMED_HOME:
                break
        self.assertEqual(alarm_module.STATE_ARMED_HOME, self.alarm._state)
        await self.send()
        self.assertEqual(alarm_module.STATE_ARMED_HOME, self.alarm._state)
        self.assertEqual([], self.alarm._storage.data["alarm_triggers"])
        self.assertEqual(["tamper"], [item["event"] for item in self.alerts.events])

    async def test_explicit_suppression_still_wins(self):
        await self.send(suppress_sensor_alerts=True)
        self.assertEqual([], self.alerts.events)


if __name__ == "__main__":
    unittest.main()
