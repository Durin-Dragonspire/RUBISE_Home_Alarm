"""GPS precision counts in the departure decision, at its start and at its end."""
from __future__ import annotations

import importlib.util
import unittest
from datetime import timedelta
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_fix_guard_tests_for_precision", Path(__file__).with_name("test_phone_departure_fix_guard.py")
)
_FIX = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_FIX)
smart_arm = _FIX.smart_arm
_profile = _FIX._profile
Fix = _FIX.Fix
HOME = _FIX.HOME
CUBA = _FIX.CUBA
NOON = _FIX.NOON
TRACKER = _FIX.TRACKER
PERSON = _FIX.PERSON
NEAR = _FIX.NEAR
NEARBY_TOWN = _FIX.NEARBY_TOWN

METERS_PER_DEGREE = 111_195.0


def north(meters):
    return (HOME[0] + meters / METERS_PER_DEGREE, HOME[1])


# The two real false readings from the Pixel, on the real 100 m home zone.
READING_1354 = (north(535), 328)
READING_1813 = (north(3900), 88)


class FakeProtocol:
    """One RUBISE phone that can be asked for a fresh location."""

    def __init__(self, tracker=TRACKER):
        self.record = {
            "device_id": "phone", "profile_id": "p-phone", "status": "active",
            "usage_profile": "personal", "tracker": tracker,
        }
        self.devices = type("Devices", (), {"data": {"devices": {"phone": self.record}}})()
        self.requests = []

    def _dedicated_mobile_tracker(self, record, _domain_data):
        return record.get("tracker")

    async def async_request_location(self, request):
        self.requests.append(request)
        return request


class PrecisionBase(_FIX.FixGuardBase):
    def _askable(self, *args, **kwargs):
        """A phone the server can ask for a fresh fix before the countdown ends."""
        manager, commands = self._build(*args, **kwargs)
        protocol = FakeProtocol()
        manager._hass.data = {"home_alarm": {"mobile_protocol_manager": protocol}}
        manager.set_device_reporting_resolver(lambda _device: None)
        return manager, commands, protocol

    @staticmethod
    def _armed(commands):
        return [command for command, _ in commands]

    def _old_home(self, manager, hours=1):
        """The last home report is long ago, so no jump can be inferred."""
        manager._hass.states[TRACKER] = Fix(TRACKER, "home", NOON - timedelta(hours=hours), HOME, 10)

    def _blocked_records(self, manager):
        records = []
        original = manager._record_phone_departure_activity

        async def record(profile, event_type, **kwargs):
            if event_type == "arm_request_blocked":
                records.append((kwargs.get("reason"), (kwargs.get("extra") or {}).get("hold_expired")))
            await original(profile, event_type, **kwargs)

        manager._record_phone_departure_activity = record
        return records


class ProofRuleTests(PrecisionBase, unittest.TestCase):
    def _quality(self, meters, accuracy):
        manager, _ = self._build()
        manager._hass.states[TRACKER] = Fix(TRACKER, "not_home", NOON, north(meters), accuracy)
        reading = manager._departure_fix_reading(TRACKER)
        return reading["quality"]

    def test_margin_is_about_ninety_five_percent(self):
        self.assertEqual(1.6, smart_arm.LOCATION_FIX_ACCURACY_MARGIN)

    def test_home_zone_must_lie_outside_the_margin(self):
        # 100 m zone, 50 m accuracy: the margin reaches 180 m from the phone.
        self.assertEqual("poor", self._quality(175, 50))
        self.assertEqual("good", self._quality(185, 50))

    def test_a_far_reading_proves_it_whatever_its_stated_radius(self):
        # The owner's example: 5 km away with 200 m precision.
        self.assertEqual("good", self._quality(5000, 200))
        self.assertEqual("good", self._quality(5000, 2000))
        self.assertEqual("good", self._quality(7_000_000, 2000))

    def test_the_one_rule_is_distance_minus_the_margin_beyond_the_zone(self):
        # 100 m zone, 200 m accuracy: the margin reaches 320 m from the phone.
        self.assertEqual("poor", self._quality(419, 200))
        self.assertEqual("good", self._quality(421, 200))
        # 2 km accuracy: the circle must clear the zone by 3.2 km.
        self.assertEqual("poor", self._quality(3299, 2000))
        self.assertEqual("good", self._quality(3301, 2000))

    def test_the_absolute_accuracy_limit_is_gone(self):
        self.assertFalse(hasattr(smart_arm, "LOCATION_FIX_MAX_PROOF_ACCURACY_METERS"))

    def test_the_1354_reading_still_does_not_prove_it(self):
        # 535 m - 1.6 x 328 m = 10 m, inside the 100 m zone.
        self.assertEqual("poor", self._quality(535, 328))

    def test_a_zero_accuracy_is_a_reported_exact_fix(self):
        self.assertEqual("good", self._quality(101, 0))
        self.assertEqual("poor", self._quality(99, 0))

    def test_reading_never_carries_coordinates(self):
        manager, _ = self._build()
        manager._hass.states[TRACKER] = Fix(TRACKER, "not_home", NOON, CUBA, 5)
        reading = manager._departure_fix_reading(TRACKER)
        self.assertNotIn(str(CUBA[0]), str(reading))
        self.assertNotIn(str(CUBA[1]), str(reading))


class RealReadingReplayTests(PrecisionBase, unittest.TestCase):
    def test_1354_is_caught_by_the_precision_rule(self):
        manager, commands = self._build()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("poor_accuracy", manager._location_fix_holds[TRACKER]["reason"])
            # The real reading lasted 5 min 36 s, then the phone came home.
            await self._report(manager, 336, "home", HOME, 10)
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_1354_repeated_for_hours_never_arms(self):
        manager, commands = self._build()
        self._old_home(manager)

        async def steps():
            for minute in range(0, 180, 5):
                await self._report(manager, minute * 60, "not_home", *READING_1354)
                await self._fire_due_timers(manager, minute * 60 + 299)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_1813_right_after_a_home_report_is_caught_by_the_jump_rule(self):
        manager, commands = self._build()
        manager._hass.states[TRACKER] = Fix(TRACKER, "home", NOON - timedelta(seconds=70), HOME, 10)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1813)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("implausible_jump", manager._location_fix_holds[TRACKER]["reason"])
            await self._report(manager, 242, "home", HOME, 10)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_1813_alone_passes_the_precision_rule(self):
        # Honest limit: 88 m at 3.9 km is a good reading. Precision cannot catch it.
        manager, _ = self._build()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1813)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)

    def test_1813_as_it_really_happened_ends_without_arming(self):
        manager, commands, _ = self._askable()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1813)
            await self._fire_due_timers(manager, 241)
            # 18:17:04: the Companion tracker came back home inside the countdown.
            await self._report(manager, 242, "home", HOME, 10)
            await self._fire_due_timers(manager, 1800)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_1813_with_a_silent_phone_is_held_by_the_fresh_fix_check(self):
        manager, commands, protocol = self._askable()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1813)
            await self._fire_due_timers(manager, 240)
            self.assertEqual(1, len(protocol.requests))
            # Nothing comes back: the countdown and its 60 s wait both end.
            await self._fire_due_timers(manager, 370)
            episode = self._episode(manager)
            self.assertEqual("pending", episode["status"])
            self.assertEqual("no_fresh_fix", episode["fix_hold"]["reason"])
            self.assertEqual("location_fix_unconfirmed", self._reason(manager))
            await self._report(manager, 500, "home", HOME, 10)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)


class FakeGpsPathTests(PrecisionBase, unittest.TestCase):
    def test_sustained_far_mock_location_arms_at_every_good_accuracy(self):
        for accuracy in (0, 1, 5, 20):
            with self.subTest(accuracy=accuracy):
                self.timers.clear()
                self.clock[0] = NOON
                manager, commands = self._build()

                async def steps():
                    await self._report(manager, 0, "not_home", CUBA, accuracy)
                    self.assertIsNone(self._episode(manager))
                    await self._report(manager, 61, "not_home", CUBA, accuracy)
                    self.assertEqual("pending", self._episode(manager)["status"])
                    await self._fire_due_timers(manager, 61 + 300)

                self._run(manager, steps)
                self.assertEqual(["arm_away"], self._armed(commands))

    def test_mock_location_answers_the_fresh_fix_check(self):
        for accuracy in (0, 1, 5, 20):
            with self.subTest(accuracy=accuracy):
                self.timers.clear()
                self.clock[0] = NOON
                manager, commands, protocol = self._askable()

                async def steps():
                    await self._report(manager, 0, "not_home", CUBA, accuracy)
                    await self._report(manager, 91, "not_home", CUBA, accuracy)
                    await self._fire_due_timers(manager, 91 + 240)
                    await self._report(manager, 91 + 250, "not_home", CUBA, accuracy)
                    await self._fire_due_timers(manager, 91 + 301)

                self._run(manager, steps)
                self.assertTrue(protocol.requests)
                self.assertEqual(["arm_away"], self._armed(commands))

    def test_an_identical_mock_repeat_answers_the_fresh_fix_check(self):
        # Home Assistant raises no event for an identical report, only last_reported.
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 5)
            second = await self._report(manager, 91, "not_home", CUBA, 5)
            await self._fire_due_timers(manager, 91 + 245)
            second.last_reported = NOON + timedelta(seconds=91 + 250)
            await self._fire_due_timers(manager, 91 + 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))


class RealDepartureTests(PrecisionBase, unittest.TestCase):
    def test_a_drive_away_arms_exactly_when_the_countdown_ends(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 240)
            await self._report(manager, 250, "not_home", north(4000), 8)
            await self._fire_due_timers(manager, 299)
            self.assertEqual([], commands)
            await self._fire_due_timers(manager, 301)
            self.assertEqual(["arm_away"], self._armed(commands))

        self._run(manager, steps)

    def test_a_walk_away_arms_exactly_when_the_countdown_ends(self):
        manager, commands, _ = self._askable()
        # Walking pace: a report every minute, each clear of the zone by its margin.
        manager._hass.states[TRACKER] = Fix(TRACKER, "home", NOON - timedelta(seconds=30), HOME, 10)

        async def steps():
            await self._report(manager, 0, "not_home", north(160), 15)
            self.assertEqual("pending", self._episode(manager)["status"])
            for minute, meters in ((1, 240), (2, 320), (3, 400)):
                await self._report(manager, minute * 60, "not_home", north(meters), 15)
            await self._fire_due_timers(manager, 240)
            await self._report(manager, 245, "not_home", north(480), 15)
            await self._fire_due_timers(manager, 299)
            self.assertEqual([], commands)
            await self._fire_due_timers(manager, 301)
            self.assertEqual(["arm_away"], self._armed(commands))

        self._run(manager, steps)

    def test_a_good_report_just_before_the_check_counts_as_fresh(self):
        # The request itself accepts a sample up to 60 s old.
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._report(manager, 230, "not_home", north(3000), 8)
            await self._fire_due_timers(manager, 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_the_report_that_started_the_countdown_does_not_confirm_itself(self):
        manager, commands, _ = self._askable(grace_minutes=0)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 61)
            self.assertEqual("no_fresh_fix", self._episode(manager)["fix_hold"]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)


class PoorReadingTests(PrecisionBase, unittest.TestCase):
    def test_a_poor_reading_does_not_start_a_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", north(600), 400)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_poor_reading_does_not_cancel_a_running_countdown(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 15)
            started = self._episode(manager)["id"]
            await self._report(manager, 60, "not_home", north(300), 300)
            self.assertEqual(started, self._episode(manager)["id"])
            self.assertEqual("pending", self._episode(manager)["status"])
            self.assertFalse(self._episode(manager)["completed"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_poor_last_reading_cannot_be_what_arms(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 15)
            await self._report(manager, 200, "not_home", north(600), 400)
            await self._fire_due_timers(manager, 301)
            self.assertEqual([], commands)
            self.assertEqual("poor_accuracy", self._episode(manager)["fix_hold"]["reason"])
            # One good report finishes the same departure, with no new countdown.
            await self._report(manager, 400, "not_home", NEAR, 15)
            self.assertEqual(["arm_away"], self._armed(commands))

        self._run(manager, steps)


class CoordinatesWithoutAccuracyTests(PrecisionBase, unittest.TestCase):
    def test_one_unmeasured_report_cannot_start_a_departure(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("unmeasured_accuracy", manager._location_fix_holds[TRACKER]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_second_report_a_minute_later_confirms_it(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR)
            await self._report(manager, 30, "not_home", NEAR)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 61, "not_home", north(1000))
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 61 + 300)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_rarely_reporting_source_is_not_stranded(self):
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR)
            await self._fire_due_timers(manager, 2 * 3600)
            self.assertTrue(manager._location_fix_holds[TRACKER]["expired"])
            await self._report(manager, 2 * 3600 + 5, "not_home", NEAR)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_source_without_coordinates_keeps_todays_behavior(self):
        router = "device_tracker.router"
        manager, commands = self._build(
            profiles=[_profile("rule", router, grace_minutes=5)], entity=router,
        )
        manager._hass.states[router] = Fix(router, "home", NOON - timedelta(seconds=5))

        async def steps():
            await self._report(manager, 0, "not_home", entity=router)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 301)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))


class EndOfCountdownTests(PrecisionBase, unittest.TestCase):
    def test_a_poor_fresh_fix_does_not_arm(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 240)
            await self._report(manager, 250, "not_home", north(600), 328)
            await self._fire_due_timers(manager, 361)
            self.assertEqual([], commands)
            self.assertEqual("poor_accuracy", self._episode(manager)["fix_hold"]["reason"])

        self._run(manager, steps)

    def test_a_missing_fresh_fix_does_not_arm(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            self.assertEqual([], commands)
            self.assertEqual("no_fresh_fix", self._episode(manager)["fix_hold"]["reason"])

        self._run(manager, steps)

    def test_the_leaving_phone_is_asked_for_a_gps_quality_fix(self):
        # A balanced request can return a cell fix, which could never prove it.
        manager, _, protocol = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 240)

        self._run(manager, steps)
        self.assertEqual(["high"], [request["accuracy_class"] for request in protocol.requests])

    def test_a_late_good_report_finishes_the_departure(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            await self._report(manager, 420, "not_home", north(5000), 9)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_an_identical_late_report_is_found_by_the_recheck(self):
        manager, commands, _ = self._askable()

        async def steps():
            first = await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            first.last_reported = NOON + timedelta(seconds=400)
            await self._fire_due_timers(manager, 460)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_coming_home_during_the_hold_cancels_it(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            await self._report(manager, 420, "home", HOME, 10)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 7200)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_an_expired_hold_is_recorded_once_and_sends_no_quick_arm_prompt(self):
        manager, commands, _ = self._askable()
        records = self._blocked_records(manager)
        sent = []
        manager._send_location_quick_arm_prompt = lambda *a, **k: sent.append(a)

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 6 * 3600)
            self.assertTrue(self._episode(manager)["fix_hold"]["expired"])
            # One slow check remains, however long the phone stays quiet.
            self.assertEqual(1, len([entry for entry in self.timers if entry["active"]]))

        self._run(manager, steps)
        self.assertEqual([], commands)
        self.assertEqual([], sent)
        self.assertEqual(
            [("location_fix_unconfirmed", None), ("location_fix_unconfirmed", True)], records,
        )

    def test_an_expired_hold_does_not_strand_a_real_departure(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 3 * 3600)
            await self._report(manager, 3 * 3600 + 10, "not_home", north(9000), 10)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_after_coming_home_the_next_departure_works(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 3 * 3600)
            await self._report(manager, 3 * 3600 + 10, "home", HOME, 10)
            start = 3 * 3600 + 200
            await self._report(manager, start, "not_home", NEAR, 12)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, start + 240)
            await self._report(manager, start + 250, "not_home", north(3000), 8)
            await self._fire_due_timers(manager, start + 301)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_phone_that_could_not_be_asked_keeps_todays_timing(self):
        # No refresh path at all: the good reading that started it still stands.
        manager, commands = self._build()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 301)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_config_reload_keeps_the_hold_and_finishes_it(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            await manager.async_reload(preserve_location_episodes=True)
            await self._settle()
            self.assertEqual("no_fresh_fix", self._episode(manager)["fix_hold"]["reason"])
            await self._report(manager, 420, "not_home", north(5000), 9)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_manual_arm_during_the_hold_ends_it(self):
        manager, commands, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            self.assertIn("fix_hold", self._episode(manager))
            manager._alarm_entity._state = "armed_away"
            await self._fire_due_timers(manager, 400)
            episode = self._episode(manager)
            self.assertTrue(episode["completed"])
            self.assertEqual("location_alarm_not_disarmed", episode["result"]["reason"])
            # A later disarm must not let an old departure arm by itself.
            manager._alarm_entity._state = "disarmed"
            await self._report(manager, 900, "not_home", north(5000), 9)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_wifi_sourced_departure_is_not_gated_on_gps(self):
        wifi = {"enabled": True, "mode": "wifi_or_location", "grace_minutes": 3}
        manager, commands = self._build(
            profiles=[_profile("rule", TRACKER, grace_minutes=0, owner_device_id="phone", wifi_arming=wifi)],
        )

        async def steps():
            manager._hass.states[TRACKER] = Fix(TRACKER, "not_home", NOON, north(600), 500)
            self.clock[0] = NOON + timedelta(seconds=30)
            await manager.async_handle_wifi_evidence("rule", {
                "kind": "departed", "request_id": "left-1",
                "left_at": (NOON - timedelta(minutes=4)).isoformat(), "grace_seconds": 240,
            })

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_held_state_never_exposes_coordinates(self):
        manager, _, _ = self._askable()

        async def steps():
            await self._report(manager, 0, "not_home", CUBA, 5)
            await self._report(manager, 61, "not_home", CUBA, 5)
            await self._fire_due_timers(manager, 61 + 361)
            payload = str(manager.location_payload()) + str(self._episode(manager))
            self.assertNotIn(str(CUBA[0]), payload)
            self.assertNotIn(str(CUBA[1]), payload)

        self._run(manager, steps)


class ApproximatePhoneTests(PrecisionBase, unittest.TestCase):
    def _approximate(self, manager, protocol):
        protocol._native_delivery_bridge = type("Bridge", (), {
            "location_approximate": {("p-phone", "phone")},
        })()

    def test_a_far_approximate_reading_proves_the_departure(self):
        manager, commands, protocol = self._askable()
        self._approximate(manager, protocol)
        self._old_home(manager)

        async def steps():
            # Android's approximate radius, from far enough away to clear it.
            await self._report(manager, 0, "not_home", north(9000), 2000)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_nearby_approximate_reading_cannot_prove_it(self):
        manager, commands, protocol = self._askable()
        self._approximate(manager, protocol)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(2000), 2000)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("approximate_location", manager._location_fix_holds[TRACKER]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_person_following_that_phone_is_covered_too(self):
        manager, commands, protocol = self._askable(
            profiles=[_profile("rule", PERSON, grace_minutes=5)], entity=PERSON,
            extra={TRACKER: Fix(TRACKER, "home", NOON - timedelta(hours=1), HOME, 10)},
        )
        self._approximate(manager, protocol)
        manager._hass.states[PERSON] = Fix(
            PERSON, "home", NOON - timedelta(hours=1), HOME, 10, device_trackers=[TRACKER], source=TRACKER,
        )

        async def steps():
            await self._report(manager, 0, "not_home", north(2000), 2000, entity=PERSON,
                               device_trackers=[TRACKER], source=TRACKER)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("approximate_location", manager._location_fix_holds[PERSON]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_the_same_phone_proves_it_once_it_is_far_enough(self):
        manager, commands, protocol = self._askable()
        self._approximate(manager, protocol)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(2000), 2000)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 120, "not_home", north(9000), 2000)
            self.assertEqual("pending", self._episode(manager)["status"])

        self._run(manager, steps)
        self.assertEqual([], commands)


if __name__ == "__main__":
    unittest.main()
