"""The optional location wait, and the Arm now offer when a held departure ends."""
from __future__ import annotations

import importlib.util
import unittest
from datetime import timedelta
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_precision_tests_for_arm_offer", Path(__file__).with_name("test_phone_departure_gps_precision.py")
)
_PRECISION = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_PRECISION)
_FIX = _PRECISION._FIX
smart_arm = _PRECISION.smart_arm
_profile = _PRECISION._profile
Fix = _PRECISION.Fix
HOME = _PRECISION.HOME
NEAR = _PRECISION.NEAR
NOON = _PRECISION.NOON
TRACKER = _PRECISION.TRACKER
READING_1354 = _PRECISION.READING_1354
north = _PRECISION.north

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PHONE = "mobile_app_maria"
# Past any hold: the default reporting interval plus its margin.
AFTER_HOLD = 3 * 3600


def _rule(**extra):
    return _profile("rule", TRACKER, grace_minutes=5, owner_device_id="phone", **extra)


class OfferBase(_PRECISION.PrecisionBase):
    def _capture(self, manager):
        sent = []

        async def send(event_type, profile, episode, *, target_device_id=None,
                       target_device_ids=None, extra_context=None):
            sent.append({
                "event_type": event_type, "profile": profile["id"],
                "devices": list(target_device_ids or []), "context": dict(extra_context or {}),
            })
            return set(target_device_ids or [])

        manager._send_location_notification = send
        return sent

    @staticmethod
    def _offers(sent):
        return [item for item in sent if item["context"].get("departure_arm_offer_id")]

    @staticmethod
    def _status(manager, offer_id, device=PHONE, action="arm_away", authentication="pin_required"):
        return manager.location_quick_arm_status(
            "rule", offer_id, target_action=action,
            target_device_id=device, authentication=authentication,
        )

    def _stored_rule(self, manager):
        root = manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]
        return root["location_aware_arming"]["profiles"][0]

    def _enable_notification_target(self, manager):
        manager._storage.data.setdefault("notifications", {}).setdefault("devices", {})[PHONE] = {
            "name": "Maria", "enabled": True, "service": PHONE,
        }

    def _offered(self, *args, **kwargs):
        """A departure whose hold has ended, with one Arm now offer sent."""
        manager, commands, _ = self._askable(*args, **kwargs)
        self._enable_notification_target(manager)
        return manager, commands, self._capture(manager)


class SettingStorageTests(unittest.TestCase):
    def test_a_rule_without_the_setting_waits(self):
        profile = smart_arm.inspect_location_aware_profile(_rule())
        self.assertIs(True, profile["require_confirmed_location"])
        self.assertNotIn("require_confirmed_location_invalid", profile["validation_errors"])

    def test_the_default_is_not_written_so_existing_rules_do_not_change(self):
        stored = smart_arm.storage_location_aware_profile_from_normalized(
            smart_arm.inspect_location_aware_profile(_rule())
        )
        self.assertNotIn("require_confirmed_location", stored)

    def test_turning_it_off_is_stored_and_survives_a_round_trip(self):
        config = smart_arm.normalize_location_aware_config({
            "enabled": True, "profiles": [_rule(require_confirmed_location=False)],
        })
        self.assertIs(False, config["profiles"][0]["require_confirmed_location"])
        again = smart_arm.normalize_location_aware_config(config)
        self.assertEqual(config["profiles"], again["profiles"])

    def test_turning_it_back_on_removes_the_stored_value(self):
        stored = smart_arm.storage_location_aware_profile_from_normalized(
            smart_arm.inspect_location_aware_profile(_rule(require_confirmed_location=True))
        )
        self.assertNotIn("require_confirmed_location", stored)

    def test_a_malformed_value_is_refused_and_keeps_the_safe_default(self):
        profile = smart_arm.inspect_location_aware_profile(_rule(require_confirmed_location="false"))
        self.assertIs(True, profile["require_confirmed_location"])
        self.assertTrue(profile["validation_errors"])

    def test_the_app_can_save_it_and_can_tell_this_server_accepts_it(self):
        source = (ROOT / "phone_departure_mobile.py").read_text(encoding="utf-8")
        owned = source[source.index("OWNED_RULE_FIELDS = "):source.index("ELEVATED_RULE_FIELDS = ")]
        self.assertIn('"require_confirmed_location"', owned)
        self.assertIn('"departure_confirmed_location_v1": True', source)


class WaitTurnedOffTests(OfferBase, unittest.TestCase):
    def test_the_1354_reading_does_not_start_a_countdown(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("poor_accuracy", manager._location_fix_holds[TRACKER]["reason"])
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_single_impossible_jump_does_not_start_a_countdown(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])
        manager._hass.states[TRACKER] = Fix(TRACKER, "home", NOON - timedelta(seconds=70), HOME, 10)

        async def steps():
            await self._report(manager, 0, "not_home", *_PRECISION.READING_1813)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("implausible_jump", manager._location_fix_holds[TRACKER]["reason"])
            await self._report(manager, 242, "home", HOME, 10)
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_single_unmeasured_reading_does_not_start_a_countdown(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("unmeasured_accuracy", manager._location_fix_holds[TRACKER]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_confirmed_jump_starts_and_then_arms_without_a_final_fix(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", _PRECISION.CUBA, 10)
            self.assertIsNone(self._episode(manager))
            await self._report(manager, 61, "not_home", _PRECISION.CUBA, 10)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 61 + 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_proven_departure_arms_when_its_final_fix_is_missing(self):
        manager, commands, protocol = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 361)
            self.assertNotIn("fix_hold", self._episode(manager))

        self._run(manager, steps)
        self.assertTrue(protocol.requests)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_poor_final_reading_does_not_stop_it(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._report(manager, 250, "not_home", north(600), 500)
            await self._fire_due_timers(manager, 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_home_report_still_cancels(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            self.assertIsNotNone(self._episode(manager))
            await self._report(manager, 200, "home", HOME, 10)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_fresh_reading_that_proves_home_cancels(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            # Still labelled away, but the whole accuracy circle is inside the zone.
            await self._report(manager, 250, "not_home", north(20), 10)
            await self._fire_due_timers(manager, 361)
            self.assertIsNone(self._episode(manager))

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_vague_reading_near_home_does_not_prove_home(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            # Its circle crosses the zone edge, so it proves neither side.
            await self._report(manager, 250, "not_home", north(20), 300)
            await self._fire_due_timers(manager, 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_the_report_that_started_it_cannot_cancel_it(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            episode = self._episode(manager)
            self.assertFalse(manager._fresh_fix_proves_home(
                manager._get_location_profile("rule"), TRACKER, episode["trigger_fix_at"],
            ))
            await self._fire_due_timers(manager, 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_held_start_that_expires_offers_arm_now_once(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])
        self._enable_notification_target(manager)
        sent = self._capture(manager)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            await self._fire_due_timers(manager, 1100)
            offers = self._offers(sent)
            self.assertEqual(1, len(offers))
            offer_id = offers[0]["context"]["departure_arm_offer_id"]
            self.assertTrue(self._status(manager, offer_id)["ok"])
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], commands)
        self.assertEqual(1, len(self._offers(sent)))

    def test_a_held_start_followed_by_home_offers_nothing(self):
        manager, _, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])
        self._enable_notification_target(manager)
        sent = self._capture(manager)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            await self._report(manager, 336, "home", HOME, 10)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))

    def test_a_proven_departure_is_never_held_at_the_end(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=False)])
        sent = self._capture(manager)
        records = self._blocked_records(manager)

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))
        self.assertEqual([], self._offers(sent))
        self.assertEqual([], records)

    def test_one_phone_two_rules_differ_only_at_the_end_of_the_countdown(self):
        manager, commands, _ = self._askable(profiles=[
            _profile("waits", TRACKER, grace_minutes=5, target_action="arm_away"),
            _profile("direct", TRACKER, grace_minutes=5, target_action="arm_night",
                     require_confirmed_location=False),
        ])
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            self.assertIsNone(self._episode(manager, "waits"))
            self.assertIsNone(self._episode(manager, "direct"))

        self._run(manager, steps)
        self.assertEqual([], commands)


class WaitTurnedOnTests(OfferBase, unittest.TestCase):
    def test_an_explicit_on_behaves_like_the_default(self):
        manager, commands, _ = self._askable(profiles=[_rule(require_confirmed_location=True)])
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)


class ArmOfferTests(OfferBase, unittest.TestCase):
    def test_a_countdown_hold_that_ends_offers_arm_now_once(self):
        manager, commands, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 1500)
            offers = self._offers(sent)
            self.assertEqual(1, len(offers))
            self.assertEqual("phone_departure_arm_failed", offers[0]["event_type"])
            self.assertEqual("location_fix_unconfirmed", offers[0]["context"]["reason"])
            self.assertEqual([PHONE], offers[0]["devices"])
            offer_id = offers[0]["context"]["departure_arm_offer_id"]
            self.assertEqual(offer_id, offers[0]["context"]["episode_id"])
            self.assertTrue(self._status(manager, offer_id)["ok"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_hold_before_any_countdown_also_offers_once(self):
        manager, commands, sent = self._offered()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 1100)
            self.assertEqual(1, len(self._offers(sent)))
            offer_id = self._offers(sent)[0]["context"]["departure_arm_offer_id"]
            self.assertTrue(self._status(manager, offer_id)["ok"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_the_same_departure_held_twice_offers_once(self):
        manager, _, sent = self._offered()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            await self._fire_due_timers(manager, AFTER_HOLD)
            # A proven report starts the countdown, which then holds again.
            await self._report(manager, AFTER_HOLD + 10, "not_home", north(9000), 10)
            await self._fire_due_timers(manager, 2 * AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual(1, len(self._offers(sent)))

    def test_a_false_reading_followed_by_a_home_report_offers_nothing(self):
        manager, commands, sent = self._offered()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            await self._report(manager, 336, "home", HOME, 10)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))
        self.assertEqual([], commands)

    def test_a_home_report_during_the_countdown_hold_offers_nothing(self):
        manager, _, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            await self._report(manager, 420, "home", HOME, 10)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))

    def test_a_departure_that_gets_proven_arms_and_offers_nothing(self):
        manager, commands, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361)
            await self._report(manager, 420, "not_home", north(5000), 9)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))
        self.assertEqual([], self._offers(sent))

    def test_the_next_departure_can_offer_again(self):
        manager, _, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, AFTER_HOLD)
            self.assertEqual(1, len(self._offers(sent)))
            await self._report(manager, AFTER_HOLD + 10, "home", HOME, 10)
            start = AFTER_HOLD + 3600
            await self._report(manager, start, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, start + AFTER_HOLD)

        self._run(manager, steps)
        offers = self._offers(sent)
        self.assertEqual(2, len(offers))
        self.assertNotEqual(
            offers[0]["context"]["departure_arm_offer_id"], offers[1]["context"]["departure_arm_offer_id"],
        )

    def test_a_monitor_only_rule_offers_nothing(self):
        manager, _, sent = self._offered(profiles=[_rule(behavior="monitor_only")])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))

    def test_an_alarm_that_is_already_armed_gets_no_offer(self):
        manager, _, sent = self._offered()
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", *READING_1354)
            manager._alarm_entity._state = "armed_home"
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))

    def test_the_offer_goes_to_the_rule_recipients_that_event_uses(self):
        manager, _, sent = self._offered(profiles=[_rule(
            behavior="quick_arm_prompt", quick_arm_device_id=PHONE,
        )])

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([PHONE], self._offers(sent)[0]["devices"])

    def test_status_payloads_never_carry_the_offer(self):
        manager, _, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 1500)
            offer_id = self._offers(sent)[0]["context"]["departure_arm_offer_id"]
            self.assertNotIn(offer_id, str(manager.location_payload()))

        self._run(manager, steps)

    def test_the_offer_never_carries_coordinates(self):
        manager, _, sent = self._offered()

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, AFTER_HOLD)
            text = str(self._offers(sent)) + str(manager._location_arm_offers.get("rule"))
            self.assertNotIn(str(NEAR[0]), text)
            self.assertNotIn(str(NEAR[1]), text)

        self._run(manager, steps)


class StaleOfferTests(OfferBase, unittest.TestCase):
    def _with_offer(self, check, **kwargs):
        manager, _, sent = self._offered(**kwargs)

        async def steps():
            await self._report(manager, 0, "not_home", NEAR, 12)
            await self._fire_due_timers(manager, 361 + 1020)
            offer_id = self._offers(sent)[0]["context"]["departure_arm_offer_id"]
            self.assertTrue(self._status(manager, offer_id)["ok"])
            await check(manager, offer_id)

        self._run(manager, steps)

    def test_rejected_when_the_alarm_is_already_armed(self):
        async def check(manager, offer_id):
            manager._alarm_entity._state = "armed_away"
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_after_the_alarm_was_armed_and_disarmed_again(self):
        async def check(manager, offer_id):
            await manager._handle_location_alarm_state_change("disarmed", "armed_away")
            manager._alarm_entity._state = "disarmed"
            await manager._handle_location_alarm_state_change("armed_away", "disarmed")
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_when_the_phone_came_home(self):
        async def check(manager, offer_id):
            await self._report(manager, 3000, "home", HOME, 10)
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_when_a_fresh_reading_proves_home(self):
        async def check(manager, offer_id):
            await self._report(manager, 1400, "not_home", north(20), 10)
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_when_the_rule_changed(self):
        async def check(manager, offer_id):
            self._stored_rule(manager)["grace_minutes"] = 9
            await manager.async_reload_after_profile_change({"rule"})
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_when_the_rule_was_disabled(self):
        async def check(manager, offer_id):
            self._stored_rule(manager)["enabled"] = False
            await manager.async_reload_after_profile_change({"rule"})
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_when_the_offer_expired(self):
        async def check(manager, offer_id):
            self.clock[0] += timedelta(seconds=smart_arm.LOCATION_ARM_OFFER_TTL_SECONDS + 1)
            self.assertFalse(self._status(manager, offer_id)["ok"])

        self._with_offer(check)

    def test_rejected_for_another_mode(self):
        async def check(manager, offer_id):
            self.assertFalse(self._status(manager, offer_id, action="arm_night")["ok"])

        self._with_offer(check)

    def test_rejected_for_a_phone_that_was_not_offered(self):
        async def check(manager, offer_id):
            self.assertFalse(self._status(manager, offer_id, device="mobile_app_other")["ok"])

        self._with_offer(check)

    def test_an_unknown_offer_is_rejected(self):
        async def check(manager, _offer_id):
            self.assertFalse(self._status(manager, f"{smart_arm.LOCATION_ARM_OFFER_PREFIX}other")["ok"])

        self._with_offer(check)

    def test_an_automatic_rule_never_allows_arming_without_a_pin(self):
        async def check(manager, offer_id):
            self.assertFalse(self._status(manager, offer_id, authentication="no_pin")["ok"])

        self._with_offer(check)


class GraceBase(OfferBase):
    def _graced(self, grace, **kwargs):
        manager, commands, protocol = self._askable(**kwargs)
        if grace is not None:
            protocol.record["departure_grace_meters"] = grace
        return manager, commands, protocol

    def _quality(self, grace, meters, accuracy):
        manager, _, _ = self._graced(grace)
        manager._hass.states[TRACKER] = Fix(TRACKER, "not_home", NOON, north(meters), accuracy)
        return manager._departure_fix_reading(TRACKER)


class GraceProofTests(GraceBase, unittest.TestCase):
    def test_5km_at_200m_with_500m_grace_proves_away(self):
        self.assertEqual("good", self._quality(500, 5000, 200)["quality"])

    def test_535m_at_10m_with_500m_grace_does_not(self):
        # 535 - 16 = 519 m, which is not above 100 + 500 = 600 m.
        reading = self._quality(500, 535, 10)
        self.assertEqual("poor", reading["quality"])
        self.assertTrue(reading["inside_grace"])

    def test_the_2000m_boundary(self):
        # Must clear 100 + 2000 + 1.6 x 100 = 2260 m.
        self.assertEqual("poor", self._quality(2000, 2259, 100)["quality"])
        self.assertEqual("good", self._quality(2000, 2261, 100)["quality"])

    def test_no_grace_matches_the_plain_rule(self):
        for grace in (None, 0):
            for meters, accuracy, expected in ((5000, 200, "good"), (535, 328, "poor"),
                                               (421, 200, "good"), (419, 200, "poor")):
                with self.subTest(grace=grace, meters=meters):
                    reading = self._quality(grace, meters, accuracy)
                    self.assertEqual(expected, reading["quality"])
                    self.assertFalse(reading["inside_grace"])

    def test_invalid_stored_values_count_as_no_grace(self):
        for bad in (-1, 2001, "500", 500.0, True, None):
            with self.subTest(bad=bad):
                self.assertEqual("good", self._quality(bad, 535, 10)["quality"])

    def test_it_never_changes_the_jump_distance(self):
        self.assertEqual(
            self._quality(0, 5000, 100)["min_trip_meters"],
            self._quality(2000, 5000, 100)["min_trip_meters"],
        )

    def test_it_never_widens_proof_of_home(self):
        self.assertFalse(self._quality(2000, 300, 10)["proves_home"])
        self.assertTrue(self._quality(2000, 20, 10)["proves_home"])

    def test_no_accuracy_uses_the_grace_edge(self):
        self.assertEqual("poor", self._quality(500, 550, None)["quality"])
        self.assertEqual("unmeasured", self._quality(500, 650, None)["quality"])

    def test_a_tracker_that_is_not_this_phone_has_no_grace(self):
        manager, _, protocol = self._graced(500)
        protocol.record["tracker"] = "device_tracker.other"
        self.assertEqual(0, manager._departure_grace_meters(TRACKER))

    def test_a_tracker_shared_by_two_phones_has_no_grace(self):
        manager, _, protocol = self._graced(500)
        protocol.devices.data["devices"]["tablet"] = {**protocol.record, "device_id": "tablet"}
        self.assertEqual(0, manager._departure_grace_meters(TRACKER))

    def test_a_revoked_phone_has_no_grace(self):
        manager, _, protocol = self._graced(500)
        protocol.record["status"] = "revoked"
        self.assertEqual(0, manager._departure_grace_meters(TRACKER))

    def test_a_person_following_the_phone_uses_its_grace(self):
        manager, _, _ = self._graced(500)
        manager._hass.states[_PRECISION.PERSON] = Fix(
            _PRECISION.PERSON, "not_home", NOON, north(535), 10, source=TRACKER,
        )
        self.assertEqual(500, manager._departure_grace_meters(_PRECISION.PERSON))

    def test_a_source_without_coordinates_ignores_it(self):
        router = "device_tracker.router"
        manager, commands, protocol = self._graced(
            2000, profiles=[_profile("rule", router, grace_minutes=0)], entity=router,
        )
        protocol.record["tracker"] = router
        manager._hass.states[router] = Fix(router, "home", NOON - timedelta(seconds=5))

        async def steps():
            await self._report(manager, 0, "not_home", entity=router)
            await self._fire_due_timers(manager, 200)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))


class GraceDepartureTests(GraceBase, unittest.TestCase):
    def test_a_real_departure_arms_once_past_the_range(self):
        manager, commands, _ = self._graced(500)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(535), 10)
            self.assertIsNone(self._episode(manager))
            self.assertEqual("inside_departure_grace", manager._location_fix_holds[TRACKER]["reason"])
            await self._report(manager, 120, "not_home", north(5000), 200)
            self.assertEqual("pending", self._episode(manager)["status"])
            await self._fire_due_timers(manager, 120 + 240)
            await self._report(manager, 120 + 250, "not_home", north(5200), 200)
            await self._fire_due_timers(manager, 120 + 361)

        self._run(manager, steps)
        self.assertEqual(["arm_away"], self._armed(commands))

    def test_a_reading_in_the_range_does_not_cancel_a_countdown(self):
        manager, commands, _ = self._graced(500)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(5000), 50)
            started = self._episode(manager)["id"]
            await self._report(manager, 60, "not_home", north(400), 10)
            self.assertEqual(started, self._episode(manager)["id"])
            self.assertFalse(self._episode(manager)["completed"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_the_end_of_countdown_check_uses_the_same_range(self):
        manager, commands, _ = self._graced(500)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(5000), 50)
            await self._fire_due_timers(manager, 240)
            await self._report(manager, 250, "not_home", north(400), 10)
            await self._fire_due_timers(manager, 361)
            self.assertEqual("inside_departure_grace", self._episode(manager)["fix_hold"]["reason"])

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_with_the_wait_off_a_reading_in_the_range_starts_nothing(self):
        manager, commands, _ = self._graced(500, profiles=[_rule(require_confirmed_location=False)])
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(535), 10)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_with_the_wait_off_a_vague_reading_past_the_range_starts_nothing(self):
        manager, commands, _ = self._graced(500, profiles=[_rule(require_confirmed_location=False)])
        self._old_home(manager)

        async def steps():
            # Centered 1 km out, but its circle reaches back inside the range.
            await self._report(manager, 0, "not_home", north(1000), 900)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 361)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_it_never_blocks_a_return_home(self):
        manager, commands, _ = self._graced(2000)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(9000), 50)
            self.assertIsNotNone(self._episode(manager))
            await self._report(manager, 100, "home", HOME, 10)
            self.assertIsNone(self._episode(manager))
            await self._fire_due_timers(manager, 3600)

        self._run(manager, steps)
        self.assertEqual([], commands)

    def test_a_phone_resting_in_the_range_gets_no_arm_now_offer(self):
        manager, commands, _ = self._graced(500)
        self._enable_notification_target(manager)
        sent = self._capture(manager)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(400), 10)
            await self._fire_due_timers(manager, AFTER_HOLD)

        self._run(manager, steps)
        self.assertEqual([], self._offers(sent))
        self.assertEqual([], commands)

    def test_leaving_the_range_after_the_wait_ended_can_still_offer(self):
        manager, _, _ = self._graced(500)
        self._enable_notification_target(manager)
        sent = self._capture(manager)
        self._old_home(manager)

        async def steps():
            await self._report(manager, 0, "not_home", north(400), 10)
            await self._fire_due_timers(manager, AFTER_HOLD)
            # Past the range, but too vague to prove it.
            await self._report(manager, AFTER_HOLD + 60, "not_home", north(900), 700)

        self._run(manager, steps)
        self.assertEqual(1, len(self._offers(sent)))


if __name__ == "__main__":
    unittest.main()
