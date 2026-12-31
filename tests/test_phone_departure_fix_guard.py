"""A single bad location must not start or complete a phone departure."""
from __future__ import annotations

import asyncio
import importlib.util
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_household_guard_tests_for_fix_guard", Path(__file__).with_name("test_phone_departure_household_guard.py")
)
_GUARD = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_GUARD)
smart_arm = _GUARD.smart_arm
_profile = _GUARD._profile

NOON = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
TRACKER = "device_tracker.phone"
PERSON = "person.maria"
HOME = (38.7, -9.1)
CUBA = (21.5, -77.8)
# About 3.9 km from home.
NEARBY_TOWN = (38.735, -9.1)
# About 900 m from home.
NEAR = (38.7081, -9.1)


class Fix:
    """A Home Assistant state with its report time."""

    def __init__(self, entity_id, state, at, position=None, accuracy=None, **attributes):
        self.entity_id = entity_id
        self.state = state
        self.attributes = {"friendly_name": entity_id, **attributes}
        if position is not None:
            self.attributes.update(latitude=position[0], longitude=position[1])
        if accuracy is not None:
            self.attributes["gps_accuracy"] = accuracy
        self.last_changed = at
        self.last_updated = at
        self.last_reported = at


class FixGuardBase(_GUARD._DepartureHarness):
    def setUp(self):
        self.clock = [NOON]
        self.timers = []
        originals = (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time)

        def restore():
            smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time = originals

        self.addCleanup(restore)
        smart_arm.dt_util.utcnow = lambda: self.clock[0]

        def track(_hass, callback, when):
            entry = {"when": when, "callback": callback, "active": True}
            self.timers.append(entry)

            def cancel():
                entry["active"] = False

            return cancel

        smart_arm.async_track_point_in_time = track

    def _build(self, profiles=None, entity=TRACKER, extra=None, reporting=None, grace_minutes=5):
        start = NOON - timedelta(minutes=1)
        states = {
            "zone.home": _GUARD.FakeState(
                "zone.home", "1", friendly_name="Home", latitude=HOME[0], longitude=HOME[1], radius=100,
            ),
            entity: Fix(entity, "home", start, HOME, 10),
            **(extra or {}),
        }
        manager, commands = self._manager(
            states,
            profiles or [_profile("rule", entity, grace_minutes=grace_minutes, owner_device_id="phone")],
        )
        if reporting is not None:
            manager.set_device_reporting_resolver(lambda device: reporting if device == "phone" else None)
        return manager, commands

    def _run(self, manager, steps):
        async def run():
            manager._hass.loop = asyncio.get_running_loop()
            manager._hass.async_create_task = (
                lambda coro, *args, **kwargs: asyncio.get_running_loop().create_task(coro)
            )
            await manager.async_setup()
            result = await steps()
            await self._settle()
            return result

        return asyncio.run(run())

    @staticmethod
    async def _settle():
        for _ in range(12):
            await asyncio.sleep(0)

    async def _report(self, manager, seconds, state, position=None, accuracy=None, entity=TRACKER, **attributes):
        """Deliver one tracker report through Home Assistant's state event."""
        at = NOON + timedelta(seconds=seconds)
        self.clock[0] = at
        old = manager._hass.states.get(entity)
        new = Fix(entity, state, at, position, accuracy, **attributes)
        manager._hass.states[entity] = new
        manager._handle_location_state_event(types.SimpleNamespace(data={
            "entity_id": entity, "old_state": old, "new_state": new,
        }))
        await self._settle()
        return new

    async def _fire_due_timers(self, manager, seconds):
        """Advance the clock and run every timer due by then."""
        target = NOON + timedelta(seconds=seconds)
        while True:
            due = sorted(
                (entry for entry in self.timers if entry["active"] and entry["when"] <= target),
                key=lambda entry: entry["when"],
            )
            if not due:
                break
            entry = due[0]
            entry["active"] = False
            self.clock[0] = max(self.clock[0], entry["when"])
            entry["callback"](entry["when"])
            await self._settle()
        self.clock[0] = target
        await self._settle()

    @staticmethod
    def _episode(manager, profile_id="rule"):
        return manager._location_runtime_for(profile_id).get("episode")

    def _reason(self, manager, profile_id="rule"):
        return self._last_reason(manager, profile_id)


class ImplausibleJumpTests(FixGuardBase, unittest.TestCase):
    def test_one_far_fix_does_not_start_a_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("location_fix_unconfirmed", self._reason(manager))
            await self._fire_due_timers(manager, 45)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_bad_nearby_reading_shortly_after_a_home_report_is_held(self):
        manager, commands = self._build()

        async def steps():
            # The 18:13 report: 3.9 km with a tight 88 m accuracy.
            await self._report(manager, 0, "not_home", NEARBY_TOWN, 88)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 40, "home", HOME, 10)

        self._run(manager, steps)
        self.assertEqual([], commands)
        self.assertEqual({}, manager._location_fix_holds)

    def test_sustained_spoofed_location_arms_after_confirmation(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._report(manager, 61, "not_home", CUBA, 11)
            episode = self._episode(manager)
            self.assertEqual("pending", episode["status"])
            # The countdown is the rule's own five minutes, from confirmation.
            self.assertEqual(
                (NOON + timedelta(seconds=61 + 300)).isoformat(timespec="seconds"), episode["execute_at"],
            )
            await self._fire_due_timers(manager, 61 + 300)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_identical_repeat_report_still_confirms(self):
        # Home Assistant raises no state_changed event for an identical report,
        # which is exactly what a fixed mock location produces.
        manager, commands = self._build()

        async def steps():
            first = await self._report(manager, 0, "not_home", CUBA, 10)
            await self._fire_due_timers(manager, 45)
            first.last_reported = NOON + timedelta(seconds=70)
            await self._fire_due_timers(manager, 95)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 95 + 301)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_a_second_fix_too_soon_is_not_independent(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._report(manager, 20, "not_home", CUBA, 12)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_return_home_clears_the_hold(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._report(manager, 100, "home", HOME, 10)
            await self._report(manager, 200, "home", HOME, 11)
            await self._fire_due_timers(manager, 4000)

        self._run(manager, steps)
        self.assertEqual([], commands)
        self.assertEqual({}, manager._location_fix_holds)

    def test_no_second_fix_expires_without_arming(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._fire_due_timers(manager, 3 * 3600)
            self.assertIsNone(self._episode(manager))
            self.assertTrue(manager._location_fix_holds[TRACKER]["expired"])
            # Only one slow check stays scheduled, however long the phone is quiet.
            self.assertEqual(1, len([entry for entry in self.timers if entry["active"]]))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_expired_hold_does_not_strand_a_real_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._fire_due_timers(manager, 3 * 3600)
            # The phone finally reports again, far from home.
            await self._report(manager, 3 * 3600 + 10, "not_home", NEARBY_TOWN, 20)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 3 * 3600 + 10 + 300)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_identical_report_after_expiry_still_proves_the_departure(self):
        manager, commands = self._build()

        async def steps():
            first = await self._report(manager, 0, "not_home", CUBA, 10)
            await self._fire_due_timers(manager, 3 * 3600)
            self.assertTrue(manager._location_fix_holds[TRACKER]["expired"])
            first.last_reported = NOON + timedelta(hours=3, seconds=30)
            await self._fire_due_timers(manager, 3 * 3600 + 301)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 3 * 3600 + 301 + 300)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_a_newer_home_report_still_contradicts_a_late_second_fix(self):
        sibling = "device_tracker.companion"
        manager, commands = self._build(extra={
            sibling: Fix(sibling, "home", NOON - timedelta(minutes=5), HOME, 10),
            PERSON: Fix(PERSON, "home", NOON - timedelta(minutes=5), HOME, 10,
                        device_trackers=[TRACKER, sibling], source=sibling),
        })

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._fire_due_timers(manager, 3 * 3600)
            late = NOON + timedelta(hours=3, seconds=5)
            manager._hass.states[sibling] = Fix(sibling, "home", late, HOME, 10)
            manager._hass.states[PERSON] = Fix(PERSON, "home", late, HOME, 10,
                                               device_trackers=[TRACKER, sibling], source=sibling)
            await self._report(manager, 3 * 3600 + 10, "not_home", CUBA, 12)
            self.assertIsNone(self._episode(manager))
            self.assertFalse(manager._location_fix_holds[TRACKER]["expired"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_poor_first_report_cannot_hide_the_jump_after_it(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", (38.7048, -9.1), 480)
            await self._report(manager, 5, "not_home", CUBA, 10)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("implausible_jump", manager._location_fix_holds[TRACKER]["reason"])
            await self._report(manager, 70, "not_home", CUBA, 11)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_hold_window_outlasts_one_reporting_interval(self):
        manager, _ = self._build(reporting={"mode": "interval", "interval_minutes": 30})

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            hold = manager._location_fix_holds[TRACKER]
            self.assertEqual(
                (NOON + timedelta(minutes=32)).isoformat(timespec="seconds"), hold["expires_at"],
            )

        self._run(manager, steps)

    def test_ordinary_drive_away_is_not_delayed(self):
        manager, commands = self._build()

        async def steps():
            # 900 m one minute after the last home report is about 15 m/s.
            await self._report(manager, 0, "not_home", NEAR, 10)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual({}, manager._location_fix_holds)
        self.assertEqual([], commands)

    def test_old_home_fix_makes_a_long_trip_plausible(self):
        manager, _ = self._build()
        old = NOON - timedelta(hours=8)
        manager._hass.states[TRACKER] = Fix(TRACKER, "home", old, HOME, 10)

        async def steps():
            manager._hass.states[TRACKER] = Fix(TRACKER, "home", old, HOME, 10)
            await self._report(manager, 0, "not_home", NEARBY_TOWN, 20)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)

    def test_requests_one_fresh_fix_through_the_consent_checked_path(self):
        manager, _ = self._build()
        calls = []

        async def refresh(profile, episode, *, departing):
            calls.append((profile["id"], episode["trigger_entity"], departing))

        manager._request_household_refresh = refresh

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._report(manager, 20, "not_home", CUBA, 12)

        self._run(manager, steps)
        self.assertEqual([("rule", TRACKER, True)], calls)

    def test_never_exposes_coordinates(self):
        manager, _ = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            payload = str(manager.location_payload()) + str(manager._location_fix_holds)
            self.assertNotIn(str(CUBA[0]), payload.replace(str(HOME[0]), ""))
            self.assertNotIn(str(CUBA[1]), payload)

        self._run(manager, steps)

    def test_restart_forgets_the_hold_and_does_not_arm(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await manager.async_teardown()
            manager._tearing_down = False
            await manager.async_setup()
            self.assertEqual({}, manager._location_fix_holds)
            await self._report(manager, 90, "not_home", CUBA, 12)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_config_reload_keeps_the_hold_and_its_timer(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await manager.async_reload(preserve_location_episodes=True)
            self.assertIn(TRACKER, manager._location_fix_holds)
            self.assertIn(TRACKER, manager._location_fix_hold_handles)
            await self._report(manager, 61, "not_home", CUBA, 11)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def _edit_rule(self, manager, **changes):
        root = manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]
        root["location_aware_arming"]["profiles"][0].update(changes)

    def _depart(self, manager):
        return self._report(manager, 1800, "not_home", NEAR, 10)

    def test_leaving_before_an_edited_rule_reaches_the_disk_still_counts(self):
        for reload in ("panel", "phone"):
            with self.subTest(reload=reload):
                self.clock[0] = NOON
                self.timers.clear()
                manager, _ = self._build()

                async def steps():
                    self._edit_rule(manager, grace_minutes=2)
                    await self._depart(manager)
                    episode = self._episode(manager)
                    self.assertEqual("pending", episode["status"])
                    if reload == "panel":
                        await manager.async_reload(preserve_location_episodes=True)
                    else:
                        await manager.async_reload_after_profile_change({"rule"})
                    self.assertIs(episode, self._episode(manager))
                    self.assertIn("rule", manager._location_handles)

                self._run(manager, steps)

    def test_a_reload_drops_only_departures_of_the_edited_rule(self):
        for edited in (True, False):
            with self.subTest(edited=edited):
                self.clock[0] = NOON
                self.timers.clear()
                manager, _ = self._build()

                async def steps():
                    await self._depart(manager)
                    self.assertEqual("pending", self._episode(manager)["status"])
                    if edited:
                        self._edit_rule(manager, grace_minutes=9)
                    await manager.async_reload(preserve_location_episodes=True)
                    self.assertEqual(edited, self._episode(manager) is None)
                    self.assertEqual(edited, "rule" not in manager._location_handles)

                self._run(manager, steps)

    def test_holds_are_limited_to_configured_trackers(self):
        manager, _ = self._build()

        async def steps():
            manager._hass.states["device_tracker.other"] = Fix("device_tracker.other", "home", NOON, HOME, 10)
            await self._report(manager, 0, "not_home", CUBA, 10, entity="device_tracker.other")

        self._run(manager, steps)
        self.assertEqual({}, manager._location_fix_holds)

    def test_held_wifi_and_location_rule_waits_for_the_location_half(self):
        wifi = {"enabled": True, "mode": "wifi_and_location", "grace_minutes": 3}
        manager, commands = self._build(
            profiles=[_profile("rule", TRACKER, grace_minutes=0, owner_device_id="phone", wifi_arming=wifi)],
        )

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            self.clock[0] = NOON + timedelta(seconds=30)
            result = await manager.async_handle_wifi_evidence("rule", {
                "kind": "departed", "request_id": "left-1",
                "left_at": (NOON - timedelta(minutes=4)).isoformat(), "grace_seconds": 240,
            })
            self.assertEqual("waiting_for_location", result["reason"])
            self.assertEqual([], commands)
            await self._report(manager, 61, "not_home", CUBA, 11)
            await self._settle()

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_wifi_only_rule_is_not_affected_by_a_location_hold(self):
        wifi = {"enabled": True, "mode": "wifi_or_location", "grace_minutes": 3}
        manager, commands = self._build(
            profiles=[_profile("rule", TRACKER, grace_minutes=0, owner_device_id="phone", wifi_arming=wifi)],
        )

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            self.clock[0] = NOON + timedelta(seconds=30)
            await manager.async_handle_wifi_evidence("rule", {
                "kind": "departed", "request_id": "left-1",
                "left_at": (NOON - timedelta(minutes=4)).isoformat(), "grace_seconds": 240,
            })

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])


class PoorAccuracyTests(FixGuardBase, unittest.TestCase):
    def test_a_fix_overlapping_home_cannot_start_a_departure(self):
        manager, commands = self._build()

        async def steps():
            # 534 m from the center with 480 m accuracy reaches a 100 m zone.
            await self._report(manager, 0, "not_home", (38.7048, -9.1), 480)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("location_fix_unconfirmed", self._reason(manager))
            await self._report(manager, 90, "not_home", (38.7048, -9.1), 470)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_good_fix_after_a_poor_one_starts_the_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", (38.7048, -9.1), 480)
            await self._report(manager, 120, "not_home", NEAR, 15)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual({}, manager._location_fix_holds)
        self.assertEqual([], commands)

    def test_a_poor_fix_is_not_proof_of_being_home(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 15)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._report(manager, 60, "not_home", (38.7048, -9.1), 480)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 301)
            # Not cancelled, but it cannot be what arms: the next good report does.
            self.assertEqual([], commands)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._report(manager, 320, "not_home", NEAR, 15)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])

    def test_a_fix_without_accuracy_needs_a_second_report(self):
        manager, _ = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 61, "not_home", NEAR)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)

    def test_invalid_accuracy_counts_as_no_accuracy(self):
        manager, _ = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, float("nan"))
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 61, "not_home", NEAR, float("nan"))
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)


class PersonRuleTests(FixGuardBase, unittest.TestCase):
    def _person(self, at, state="home", position=HOME, accuracy=10):
        return Fix(PERSON, state, at, position, accuracy,
                   device_trackers=[TRACKER, "device_tracker.companion"], source=TRACKER)

    def test_person_rule_holds_a_jump(self):
        manager, commands = self._build(
            profiles=[_profile("rule", PERSON, grace_minutes=5)], entity=PERSON,
            extra={TRACKER: Fix(TRACKER, "home", NOON - timedelta(seconds=30), HOME, 10)},
        )
        manager._hass.states[PERSON] = self._person(NOON - timedelta(seconds=30))

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10, entity=PERSON,
                               device_trackers=[TRACKER], source=TRACKER)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 61, "not_home", CUBA, 12, entity=PERSON,
                               device_trackers=[TRACKER], source=TRACKER)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_sibling_tracker_still_home_exposes_the_jump(self):
        # RUBISE's tracker reported home seconds ago, so the Companion reading
        # 3.9 km away cannot be real even though the Companion's own last
        # report is an hour old.
        companion = "device_tracker.companion"
        manager, _ = self._build(
            profiles=[_profile("rule", companion, grace_minutes=5)], entity=companion,
            extra={
                TRACKER: Fix(TRACKER, "home", NOON - timedelta(seconds=20), HOME, 10),
                PERSON: self._person(NOON - timedelta(seconds=20)),
            },
        )
        manager._hass.states[companion] = Fix(companion, "home", NOON - timedelta(hours=1), HOME, 10)

        async def steps():
            await self._report(manager, 0, "not_home", NEARBY_TOWN, 88, entity=companion)
            self.assertIsNone(self._episode(manager))
            self.assertIn(companion, manager._location_fix_holds)

        self._run(manager, steps)

    def test_source_without_coordinates_keeps_todays_behavior(self):
        router = "device_tracker.router"
        manager, _ = self._build(
            profiles=[_profile("rule", router, grace_minutes=5)], entity=router,
        )
        manager._hass.states[router] = Fix(router, "home", NOON - timedelta(seconds=5))

        async def steps():
            await self._report(manager, 0, "not_home", entity=router)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)

    def test_everyone_rule_waits_for_a_held_member(self):
        other = "device_tracker.other"
        manager, commands = self._build(
            profiles=[{
                **_profile("rule", TRACKER, grace_minutes=0),
                "entities": [TRACKER, other],
                "trigger_policy": "everyone_selected",
            }],
            extra={other: Fix(other, "home", NOON - timedelta(seconds=10), HOME, 10)},
        )

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 10)
            await self._report(manager, 400, "not_home", NEAR, 10, entity=other)
            self.assertEqual([], commands)
            self.assertEqual("location_fix_unconfirmed", self._reason(manager))
            await self._report(manager, 460, "not_home", CUBA, 12)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])


class CountdownEndingTests(FixGuardBase, unittest.TestCase):
    def test_refused_arm_guard_ends_the_episode_with_a_record(self):
        manager, commands = self._build(grace_minutes=0)
        records = []

        async def steps():
            original = manager._record_phone_departure_activity

            async def record(profile, event_type, **kwargs):
                records.append((event_type, kwargs.get("reason")))
                await original(profile, event_type, **kwargs)

            manager._record_phone_departure_activity = record
            original_prechecks = manager._location_prechecks
            calls = {"count": 0}

            def prechecks(profile, **kwargs):
                calls["count"] += 1
                # The check inside the arm's guard runs after the earlier ones.
                if calls["count"] >= 3:
                    return {"ok": False, "reason": "location_alarm_not_disarmed"}
                return original_prechecks(profile, **kwargs)

            manager._location_prechecks = prechecks
            await self._report(manager, 0, "not_home", NEAR, 10)
            episode = self._episode(manager)
            self.assertTrue(episode["completed"])
            self.assertEqual("blocked", episode["status"])
            self.assertEqual("location_alarm_not_disarmed", episode["result"]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)
        self.assertIn(("arm_request_blocked", "location_alarm_not_disarmed"), records)

    def test_reload_during_household_wait_still_reaches_a_decision(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 10)
            episode = self._episode(manager)
            episode["status"] = "awaiting_household"
            episode["execute_at"] = NOON.isoformat()
            episode["peer_refresh"] = {"targets": [{
                "status": "requested", "requested_at": (NOON + timedelta(seconds=1)).isoformat(),
                "entity_id": "device_tracker.silent", "entities": ["device_tracker.silent"],
            }]}
            await manager.async_reload(preserve_location_episodes=True)
            await self._settle()
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], [command for command, _ in commands])


if __name__ == "__main__":
    unittest.main()
