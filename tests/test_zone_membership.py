"""Unit tests for deterministic reusable zone membership policy."""

import unittest

from const import ALERT_ONLY_ZONE, SOS_ZONE
from zone_membership import (
    mark_user_zone_choices,
    protecting_sensor_ids,
    resolve_sensor_mode_policy,
    sensor_normal_zone_ids,
    zone_assignments,
    zone_overlap_delay_conflicts,
)


class ZoneMembershipTests(unittest.TestCase):
    def setUp(self):
        self.zones = {
            "exterior": {"name": "Exterior", "sensors": ["shared", "door"]},
            "upstairs": {"name": "Upstairs", "sensors": ["shared", "motion"]},
        }

    def test_moving_or_removing_a_sensor_is_remembered_as_a_choice(self):
        data = {
            "zones": {"entrance": {"sensors": ["door", "bell"]}, "interior": {"sensors": ["hall"]}},
            "sensor_manager": {"sensors": {
                "door": {"zone_source": "auto"}, "bell": {"zone_source": "auto"}, "hall": {}, "loose": {},
            }},
        }
        before = zone_assignments(data["zones"])
        data["zones"]["entrance"]["sensors"] = ["bell"]
        data["zones"]["interior"]["sensors"] = ["hall", "loose"]
        mark_user_zone_choices(data, before)
        self.assertEqual(
            {key: value.get("zone_source") for key, value in data["sensor_manager"]["sensors"].items()},
            {"door": "user", "bell": "auto", "hall": None, "loose": "user"},
        )

    def test_buttons_and_disabled_sensors_never_count_as_protecting(self):
        modes = {"home": {"enabled": True, "zones": {}}, "away": {"enabled": False, "zones": {}}}
        sensors = {
            "door": {"sensor_type": "door"},
            "off": {"sensor_type": "door", "enabled": False},
            "fob": {"sensor_type": "remote"},
        }
        self.assertEqual(protecting_sensor_ids({}, modes, sensors), ["door"])
        self.assertEqual(protecting_sensor_ids({}, {"away": modes["away"]}, sensors), [])

    def test_all_normal_memberships_are_stable(self):
        self.assertEqual(
            sensor_normal_zone_ids(self.zones, "shared"),
            ["exterior", "upstairs"],
        )

    def test_either_active_zone_protects_shared_sensor(self):
        for switches in (
            {"exterior": True, "upstairs": False},
            {"exterior": False, "upstairs": True},
            {"exterior": True, "upstairs": True},
        ):
            with self.subTest(switches=switches):
                policy = resolve_sensor_mode_policy(
                    self.zones,
                    {"zones": switches, "trigger_type": "instant"},
                    "shared",
                )
                self.assertTrue(policy["active"])

        policy = resolve_sensor_mode_policy(
            self.zones,
            {"zones": {"exterior": False, "upstairs": False}},
            "shared",
        )
        self.assertFalse(policy["active"])

    def test_mode_exclusion_overrides_all_memberships(self):
        policy = resolve_sensor_mode_policy(
            self.zones,
            {"zones": {}, "excluded_sensors": ["shared"]},
            "shared",
        )
        self.assertFalse(policy["active"])

    def test_matching_effective_delays_have_no_conflict(self):
        modes = {
            "armed_night": {
                "enabled": True,
                "trigger_type": "entry",
                "entry_delay": 45,
                "zones": {"exterior": True, "upstairs": True},
                "zone_trigger_delays": {},
            }
        }
        self.assertEqual(zone_overlap_delay_conflicts(self.zones, modes), [])

    def test_conflicting_effective_delays_are_reported(self):
        modes = {
            "armed_night": {
                "enabled": True,
                "trigger_type": "entry",
                "entry_delay": 45,
                "zones": {"exterior": True, "upstairs": True},
                "zone_trigger_delays": {"exterior": 0, "upstairs": 20},
            }
        }
        conflicts = zone_overlap_delay_conflicts(self.zones, modes)
        self.assertEqual(len(conflicts), 1)
        self.assertEqual(conflicts[0]["sensor_id"], "shared")
        self.assertEqual(
            conflicts[0]["effective_delays"],
            {"exterior": 0, "upstairs": 20},
        )

    def test_hostile_exclusion_values_do_not_crash_conflict_audit(self):
        modes = {
            "armed_night": {
                "enabled": True,
                "trigger_type": "entry",
                "entry_delay": 45,
                "zones": {"exterior": True, "upstairs": True},
                "excluded_sensors": [{"invalid": "shape"}, None, "shared"],
            }
        }
        self.assertEqual(zone_overlap_delay_conflicts(self.zones, modes), [])

    def test_runtime_uses_most_protective_legacy_fallback(self):
        policy = resolve_sensor_mode_policy(
            self.zones,
            {
                "zones": {"exterior": True, "upstairs": True},
                "trigger_type": "entry",
                "entry_delay": 60,
                "zone_trigger_delays": {"exterior": 0, "upstairs": 15},
            },
            "shared",
        )
        self.assertEqual(policy["effective_delay_seconds"], 0)
        self.assertEqual(policy["selected_zone_id"], "exterior")

    def test_runtime_uses_shortest_positive_legacy_fallback(self):
        policy = resolve_sensor_mode_policy(
            self.zones,
            {
                "zones": {"exterior": True, "upstairs": True},
                "trigger_type": "entry",
                "entry_delay": 60,
                "zone_trigger_delays": {"exterior": 30, "upstairs": 12},
            },
            "shared",
        )
        self.assertEqual(policy["effective_delay_seconds"], 12)
        self.assertEqual(policy["selected_zone_id"], "upstairs")

    def test_unassigned_bucket_is_not_a_normal_membership(self):
        zones = {
            **self.zones,
            "_unassigned": {"name": "Unassigned", "sensors": ["orphan"]},
        }
        self.assertEqual(sensor_normal_zone_ids(zones, "orphan"), [])
        policy = resolve_sensor_mode_policy(
            zones,
            {"zones": {"_unassigned": True}, "trigger_type": "instant"},
            "orphan",
        )
        self.assertTrue(policy["active"])
        self.assertEqual(policy["selected_zone_id"], "_unassigned")

    def test_reserved_zone_membership_is_authoritative(self):
        for reserved_zone in (SOS_ZONE, ALERT_ONLY_ZONE):
            with self.subTest(reserved_zone=reserved_zone):
                zones = {
                    **self.zones,
                    reserved_zone: {"sensors": ["shared"]},
                }
                policy = resolve_sensor_mode_policy(
                    zones,
                    {"zones": {"exterior": True, "upstairs": True}},
                    "shared",
                )
                self.assertFalse(policy["active"])
                self.assertEqual(policy["system_zone_id"], reserved_zone)

    def test_always_on_is_active_and_instant_in_every_mode(self):
        zones = {
            **self.zones,
            "hazard": {"name": "Hazard", "always_on": True, "sensors": ["gas", "door"]},
        }
        modes = [
            {},
            {"zones": {"hazard": False, "exterior": False}, "trigger_type": "entry", "entry_delay": 30},
            {"excluded_sensors": ["gas", "door"], "zone_trigger_delays": {"hazard": 45}},
        ]
        for mode in modes:
            for sensor in ("gas", "door"):
                with self.subTest(mode=mode, sensor=sensor):
                    policy = resolve_sensor_mode_policy(zones, mode, sensor)
                    self.assertTrue(policy["active"])
                    self.assertTrue(policy["always_on"])
                    self.assertEqual(policy["effective_delay_seconds"], 0)
                    self.assertEqual(policy["selected_zone_id"], "hazard")

    def test_always_on_delay_never_conflicts_with_a_shared_zone(self):
        zones = {
            "entrance": {"name": "Entrance", "sensors": ["door"]},
            "hazard": {"name": "Hazard", "always_on": True, "sensors": ["door"]},
        }
        modes = {"armed_away": {"trigger_type": "entry", "entry_delay": 30}}
        self.assertEqual(zone_overlap_delay_conflicts(zones, modes), [])

    def test_confirmation_needs_every_active_zone_to_ask_for_it(self):
        zones = {
            "hall": {"name": "Hall", "sensors": ["pir", "shared"],
                     "confirmation": {"enabled": True, "window_seconds": 90}},
            "landing": {"name": "Landing", "sensors": ["shared"],
                        "confirmation": {"enabled": True, "window_seconds": 30}},
            "front": {"name": "Front", "sensors": ["mixed"]},
            "back": {"name": "Back", "sensors": ["mixed"], "confirmation": {"enabled": True}},
        }
        self.assertEqual(
            resolve_sensor_mode_policy(zones, {}, "pir")["confirmation_window_seconds"], 90)
        # The shortest window of all the zones that ask.
        self.assertEqual(
            resolve_sensor_mode_policy(zones, {}, "shared")["confirmation_window_seconds"], 30)
        # A zone without confirmation keeps the trip on its own.
        self.assertNotIn("confirmation_window_seconds", resolve_sensor_mode_policy(zones, {}, "mixed"))
        # ...unless that zone is switched off in the mode.
        self.assertEqual(resolve_sensor_mode_policy(
            zones, {"zones": {"front": False}}, "mixed")["confirmation_window_seconds"], 60)

    def test_confirmation_window_is_bounded_and_off_unless_enabled(self):
        def window(confirmation):
            zones = {"hall": {"name": "Hall", "sensors": ["pir"], "confirmation": confirmation}}
            return resolve_sensor_mode_policy(zones, {}, "pir").get("confirmation_window_seconds")
        self.assertEqual(window({"enabled": True, "window_seconds": 1}), 10)
        self.assertEqual(window({"enabled": True, "window_seconds": 5000}), 600)
        self.assertEqual(window({"enabled": True, "window_seconds": "x"}), 60)
        self.assertIsNone(window({"enabled": "true", "window_seconds": 30}))
        self.assertIsNone(window({"enabled": False}))


if __name__ == "__main__":
    unittest.main()
