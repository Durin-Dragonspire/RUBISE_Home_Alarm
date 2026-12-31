from __future__ import annotations

import asyncio
import importlib.util
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_household_guard_tests_for_home_wifi", Path(__file__).with_name("test_phone_departure_household_guard.py")
)
_GUARD = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_GUARD)
smart_arm = _GUARD.smart_arm
FakeState = _GUARD.FakeState
_profile = _GUARD._profile
NOON = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
TRACKER = "device_tracker.phone"


class HomeWifiGuardTests(_GUARD._DepartureHarness, unittest.TestCase):
    def setUp(self):
        self.clock = [NOON]
        self.timers = []
        originals = (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time)

        def restore():
            smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time = originals

        self.addCleanup(restore)
        smart_arm.dt_util.utcnow = lambda: self.clock[0]

        def track(_hass, callback, when):
            self.timers.append((when, callback))
            return lambda: None

        smart_arm.async_track_point_in_time = track

    def _build(self, **reporting):
        manager, commands = self._manager(
            {TRACKER: ("home",)},
            [_profile("rule", TRACKER, grace_minutes=5, owner_device_id="phone")],
        )
        settings = {"mode": "interval", "interval_minutes": 5, "block_arm_on_home_wifi": True, **reporting}
        manager.set_device_reporting_resolver(lambda device: settings if device == "phone" else None)
        return manager, commands

    @staticmethod
    def _run(manager, steps):
        async def run():
            manager._hass.loop = asyncio.get_running_loop()
            manager._hass.async_create_task = (
                lambda coro, *args, **kwargs: asyncio.get_running_loop().create_task(coro)
            )
            await manager.async_setup()
            result = await steps()
            for _ in range(5):
                await asyncio.sleep(0)
            return result

        return asyncio.run(run())

    @staticmethod
    async def _depart(manager):
        manager._hass.states[TRACKER] = FakeState(TRACKER, "not_home")
        await manager.async_handle_presence_state_change(TRACKER, "home", "not_home")

    @staticmethod
    async def _evidence(manager, kind, at, request_id):
        return await manager.async_handle_wifi_evidence("rule", {
            "kind": kind, "request_id": request_id, "left_at": at.isoformat(), "grace_seconds": 0,
        })

    def _end_grace(self, minutes=5, seconds=0):
        self.clock[0] = NOON + timedelta(minutes=minutes, seconds=seconds)

    def test_location_away_while_on_home_wifi_does_not_arm(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            await self._evidence(manager, "home_confirmed", NOON + timedelta(seconds=5), "confirm-1")
            self._end_grace()
            return await manager.async_execute_location_episode("rule")

        result = self._run(manager, steps)
        self.assertEqual("location_on_home_wifi", result["reason"])
        self.assertEqual([], commands)

    def test_the_switch_turned_off_allows_a_spoofed_departure_from_home(self):
        manager, commands = self._build(block_arm_on_home_wifi=False)

        async def steps():
            await self._depart(manager)
            await self._evidence(manager, "home_confirmed", NOON + timedelta(seconds=5), "confirm-1")
            self._end_grace()
            return await manager.async_execute_location_episode("rule")

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_no_wifi_evidence_never_blocks_a_real_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            self._end_grace()
            return await manager.async_execute_location_episode("rule")

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_evidence_from_before_the_departure_does_not_hold_it(self):
        manager, commands = self._build()

        async def steps():
            self.clock[0] = NOON - timedelta(minutes=3)
            await self._evidence(manager, "home_confirmed", self.clock[0], "confirm-old")
            self.clock[0] = NOON
            await self._depart(manager)
            self._end_grace()
            return await manager.async_execute_location_episode("rule")

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_leaving_home_wifi_releases_the_hold_and_arms(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            await self._evidence(manager, "home_confirmed", NOON + timedelta(seconds=5), "confirm-1")
            self._end_grace()
            await manager.async_execute_location_episode("rule")
            self.assertEqual([], commands)
            self.clock[0] = NOON + timedelta(minutes=6)
            await self._evidence(manager, "left", self.clock[0], "left-1")

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_a_lost_leave_report_only_delays_the_arm(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            confirmed = NOON + timedelta(seconds=5)
            await self._evidence(manager, "home_confirmed", confirmed, "confirm-1")
            self._end_grace()
            await manager.async_execute_location_episode("rule")
            self.assertEqual([], commands)
            self.clock[0] = confirmed + timedelta(minutes=10, seconds=1)
            return await manager.async_execute_location_episode("rule")

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_repeated_home_reports_keep_holding(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            await self._evidence(manager, "home_confirmed", NOON + timedelta(seconds=5), "confirm-1")
            self._end_grace()
            await manager.async_execute_location_episode("rule")
            self.clock[0] = NOON + timedelta(minutes=9)
            await self._evidence(manager, "home_confirmed", self.clock[0], "confirm-2")
            self.clock[0] = NOON + timedelta(minutes=11)
            return await manager.async_execute_location_episode("rule")

        result = self._run(manager, steps)
        self.assertEqual("location_on_home_wifi", result["reason"])
        self.assertEqual([], commands)

    def test_returning_home_cancels_a_held_arm(self):
        manager, commands = self._build()

        async def steps():
            await self._depart(manager)
            await self._evidence(manager, "home_confirmed", NOON + timedelta(seconds=5), "confirm-1")
            self._end_grace()
            await manager.async_execute_location_episode("rule")
            manager._hass.states[TRACKER] = FakeState(TRACKER, "home")
            await manager.async_handle_presence_state_change(TRACKER, "not_home", "home")
            self.clock[0] = NOON + timedelta(minutes=20)
            return await manager.async_execute_location_episode("rule")

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_stale_or_future_reports_are_rejected(self):
        manager, _ = self._build()

        async def steps():
            old = await self._evidence(manager, "home_confirmed", NOON - timedelta(minutes=3), "confirm-old")
            future = await self._evidence(manager, "home_confirmed", NOON + timedelta(minutes=2), "confirm-new")
            return old, future

        old, future = self._run(manager, steps)
        self.assertEqual("wifi_evidence_out_of_window", old["reason"])
        self.assertEqual("wifi_evidence_out_of_window", future["reason"])


if __name__ == "__main__":
    unittest.main()
