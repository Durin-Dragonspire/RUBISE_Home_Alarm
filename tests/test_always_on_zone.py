"""An Always on zone's sensor triggers the alarm in every state, Disarmed included."""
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
        return True

    async def handle_sensor_event(self, context):
        self.events.append(context)


class AlwaysOnZoneTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.old_now = alarm_module.utcnow
        alarm_module.utcnow = lambda: datetime.now(timezone.utc)
        self.alarm = _transition_alarm()
        self.alerts = _AlertManager()
        self.alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = self.alerts
        storage = self.alarm._storage
        storage.log_activity = AsyncMock()
        storage.update_sensor_stats = lambda *_args, **_kwargs: False
        sensors = storage.data["sensor_manager"]["sensors"]
        sensors["gas"] = {"enabled": True, "sensor_name": "Kitchen gas", "sensor_type": "gas"}
        sensors["door"] = {"enabled": True, "sensor_name": "Front door", "sensor_type": "door"}
        storage.data.setdefault("zones", {})["hazard"] = {
            "name": "Hazard", "always_on": True, "sensors": ["gas"],
        }
        storage.data["zones"]["entrance"] = {"name": "Entrance", "sensors": ["door"]}
        storage.data["modes"]["armed_home"].update({
            "exit_delay": 30, "trigger_type": "instant",
            # A mode that excludes the sensor and switches the zone off cannot silence it.
            "zones": {"hazard": False, "entrance": True}, "excluded_sensors": ["gas"],
        })

    async def asyncTearDown(self):
        await self.alarm.async_will_remove_from_hass()
        alarm_module.utcnow = self.old_now

    async def send(self, sensor="gas", state="on", **extra):
        name = self.alarm._storage.data["sensor_manager"]["sensors"][sensor]["sensor_name"]
        kind = self.alarm._storage.data["sensor_manager"]["sensors"][sensor]["sensor_type"]
        await self.alarm._process_normalized_sensor_event({
            "sensor_id": sensor, "sensor_name": name, "sensor_type": kind,
            "event": "detected", "state": state, "source_type": "rf_event", **extra,
        })
        for _ in range(20):
            await asyncio.sleep(0)

    def triggered_events(self):
        return [data for name, data in self.alarm.hass.bus.events if name == "home_alarm_triggered"]

    async def test_gas_while_disarmed_triggers_the_alarm(self):
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)
        await self.send()
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)
        [event] = self.triggered_events()
        self.assertEqual("always_on", event["trigger_source"])
        self.assertEqual("gas", event["initial_sensor_id"])
        self.assertEqual("always_on", self.alarm._trigger_initial_sensor_data["trigger_source"])
        # Sensor Alerts still hear it as well.
        self.assertEqual(["gas"], [item["sensor_id"] for item in self.alerts.events])

    async def test_a_normal_sensor_still_does_nothing_while_disarmed(self):
        await self.send("door", state="open")
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)
        self.assertEqual([], self.triggered_events())

    async def test_a_first_report_picks_a_zone_only_when_nobody_chose(self):
        data = self.alarm._storage.data
        self.alarm._storage.append_config_audit = lambda **_kwargs: None
        sensors = data["sensor_manager"]["sensors"]
        sensors["back"] = {"enabled": True, "sensor_name": "Back door", "sensor_type": "door"}
        sensors["shed"] = {
            "enabled": True, "sensor_name": "Shed door", "sensor_type": "door", "zone_source": "user",
        }
        await self.send("back", "open")
        await self.send("shed", "open")
        self.assertEqual(data["zones"]["entrance"]["sensors"], ["door", "back"])
        self.assertEqual(sensors["back"]["zone_source"], "auto")
        self.assertEqual(sensors["shed"]["zone_source"], "user")

    async def test_an_inactive_report_does_not_trigger(self):
        await self.send(state="off")
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)

    async def test_a_disabled_sensor_never_triggers(self):
        self.alarm._storage.data["sensor_manager"]["sensors"]["gas"]["enabled"] = False
        await self.send()
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)

    async def test_explicit_suppression_still_wins(self):
        await self.send(suppress_alarm_trigger=True)
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)

    async def test_the_exit_delay_does_not_hold_it_back(self):
        await self.alarm._begin_arming("home")
        for _ in range(20):
            await asyncio.sleep(0)
        self.assertEqual(alarm_module.STATE_ARMING_HOME, self.alarm._state)
        await self.send()
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)

    async def test_a_second_trip_while_triggered_only_adds_history(self):
        await self.send()
        await self.send()
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)
        self.assertEqual(1, len(self.triggered_events()))

    async def test_disarm_returns_to_disarmed(self):
        await self.send()
        await self.alarm._perform_disarm(log_public=False)
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)

    async def test_a_forged_always_on_mark_is_not_enough(self):
        self.alarm._storage.data["zones"]["hazard"]["always_on"] = False
        result = await self.alarm._trigger([{
            "sensor": "Kitchen gas", "sensor_id": "gas", "always_on": True, "context": "always_on",
        }])
        self.assertFalse(result)
        self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)

    async def raise_alarm_sos(self, trigger_type):
        storage = self.alarm._storage
        sos = {"enabled": True, "log_to_history": False}
        storage.get_sos_config = lambda: sos
        storage.get_sos_runtime = lambda: storage.data.setdefault("security_runtime", {})
        self.assertTrue(await self.alarm._trigger_sos(
            trigger_type, {"source": "config_panel"}, "trigger_alarm", initiated_by="tester"))
        self.assertEqual(alarm_module.STATE_TRIGGERED, self.alarm._state)

    def marked_incident(self):
        return self.alarm._storage.data["security_runtime"].get("alarm_test_incident_id")

    async def test_an_alarm_started_by_an_sos_test_stays_a_test_until_smoke_or_gas_reports(self):
        await self.raise_alarm_sos("manual_test")
        self.assertTrue(self.marked_incident())
        self.assertEqual(self.triggered_events()[0]["incident_id"], self.marked_incident())
        # Someone walking around at home while testing.
        await self.send("door", state="open")
        self.assertTrue(self.marked_incident())
        await self.send()
        self.assertIsNone(self.marked_incident())

    async def test_any_watched_sensor_makes_a_test_real_when_the_alarm_was_armed(self):
        self.alarm._state = self.alarm._mode = "armed_home"
        self.alarm._storage.data["last_armed"] = "armed_home"
        await self.raise_alarm_sos("manual_test")
        self.assertTrue(self.marked_incident())
        await self.send("door", state="open")
        self.assertIsNone(self.marked_incident())

    async def test_gas_reported_while_the_test_alarm_is_still_starting_makes_it_real(self):
        start_watchdog = self.alarm._start_trigger_watchdog

        async def report_gas_first(**kwargs):
            await self.send()
            await start_watchdog(**kwargs)

        self.alarm._start_trigger_watchdog = report_gas_first
        await self.raise_alarm_sos("manual_test")
        self.assertIsNone(self.marked_incident())

    async def test_gas_waiting_behind_a_test_makes_it_real(self):
        cancel_timers = self.alarm._cancel_all_timers
        waiting = []

        async def report_gas_first(**kwargs):
            if not waiting:
                waiting.append(asyncio.create_task(self.send()))
                for _ in range(20):
                    await asyncio.sleep(0)
                self.assertEqual(alarm_module.STATE_DISARMED, self.alarm._state)
            return await cancel_timers(**kwargs)

        self.alarm._cancel_all_timers = report_gas_first
        await self.raise_alarm_sos("manual_test")
        await waiting[0]
        self.assertIsNone(self.marked_incident())

    async def test_a_test_never_marks_an_alarm_or_entry_delay_already_running(self):
        await self.send()
        await self.raise_alarm_sos("manual_test")
        self.assertIsNone(self.marked_incident())
        await self.alarm._perform_disarm(log_public=False)
        self.alarm._storage.data["security_runtime"].clear()
        self.alarm._state, self.alarm._mode = alarm_module.STATE_PENDING, "armed_home"
        self.alarm._alarm_incident_id = "entry_1"
        await self.raise_alarm_sos("manual_test")
        self.assertIsNone(self.marked_incident())

    async def test_a_real_alarm_sos_is_never_marked(self):
        await self.raise_alarm_sos("source")
        self.assertIsNone(self.marked_incident())


if __name__ == "__main__":
    unittest.main()
