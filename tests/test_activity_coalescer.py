from __future__ import annotations

import copy
import unittest

from activity_coalescer import (
    _parse_ts,
    activity_entry_is_displayable,
    coalesce_activity_entries,
    default_activity_coalescing_config,
    merge_activity_coalescing_patch,
    normalize_activity_coalescing_config,
)


def event(ts: str, *, sensor_id: str = "hall_pir", sensor_type: str = "pir", event_type: str = "motion") -> dict:
    return {
        "ts": ts,
        "sensor_id": sensor_id,
        "sensor_type": sensor_type,
        "sensor_name": sensor_id,
        "event": event_type,
        "state": None,
        "mode": "armed_home",
    }


class ActivityCoalescerTests(unittest.TestCase):
    def test_legacy_timezone_less_activity_is_interpreted_as_utc(self):
        parsed = _parse_ts("2026-06-05T10:00:00")
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed.utcoffset().total_seconds(), 0)

    def test_motion_burst_groups_by_default(self):
        rows = [
            event("2026-06-05T10:00:00+00:00"),
            event("2026-06-05T10:00:04+00:00"),
            event("2026-06-05T10:00:08+00:00"),
        ]

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(len(grouped), 1)
        self.assertTrue(grouped[0]["coalesced"])
        self.assertEqual(grouped[0]["repeat_count"], 3)
        self.assertEqual(grouped[0]["session_start"], "2026-06-05T10:00:00+00:00")
        self.assertEqual(grouped[0]["session_end"], "2026-06-05T10:00:08+00:00")
        self.assertEqual(grouped[0]["duration_seconds"], 8)

    def test_motion_gap_starts_new_session(self):
        rows = [
            event("2026-06-05T10:00:00+00:00"),
            event("2026-06-05T10:00:04+00:00"),
            event("2026-06-05T10:00:11+00:00"),
        ]

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(len(grouped), 2)
        self.assertEqual(grouped[0]["repeat_count"], 2)
        self.assertEqual(grouped[1]["repeat_count"], 1)

    def test_max_session_starts_new_session_even_with_short_gap(self):
        rows = [
            event("2026-06-05T10:00:00+00:00"),
            event("2026-06-05T10:00:05+00:00"),
            event("2026-06-05T10:00:10+00:00"),
            event("2026-06-05T10:00:15+00:00"),
        ]

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(len(grouped), 2)
        self.assertEqual(grouped[0]["repeat_count"], 3)
        self.assertEqual(grouped[1]["repeat_count"], 1)

    def test_contact_events_are_raw_by_default(self):
        rows = [
            event("2026-06-05T10:00:00+00:00", sensor_id="front_door", sensor_type="door", event_type="contact"),
            event("2026-06-05T10:00:02+00:00", sensor_id="front_door", sensor_type="door", event_type="contact"),
        ]

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(len(grouped), 2)
        self.assertNotIn("coalesced", grouped[0])
        self.assertNotIn("coalesced", grouped[1])

    def test_mixed_raw_and_grouped_entries_sort_with_numeric_keys(self):
        rows = [
            event("2026-06-05T10:00:00+00:00", sensor_id="front_door", sensor_type="door", event_type="contact"),
            event("2026-06-05T10:00:01+00:00", sensor_id="hall_pir", sensor_type="pir", event_type="motion"),
            event("2026-06-05T10:00:04+00:00", sensor_id="hall_pir", sensor_type="pir", event_type="motion"),
            event("2026-06-05T10:00:06+00:00", sensor_id="back_door", sensor_type="door", event_type="contact"),
        ]

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(len(grouped), 3)
        self.assertEqual(grouped[0]["sensor_id"], "front_door")
        self.assertEqual(grouped[1]["sensor_id"], "hall_pir")
        self.assertEqual(grouped[1]["repeat_count"], 2)
        self.assertEqual(grouped[2]["sensor_id"], "back_door")

    def test_sensor_override_can_disable_motion_grouping(self):
        rows = [
            event("2026-06-05T10:00:00+00:00"),
            event("2026-06-05T10:00:02+00:00"),
        ]
        sensors = {"hall_pir": {"activity_coalescing": {"mode": "disabled"}}}

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config(), sensors_by_id=sensors)

        self.assertEqual(len(grouped), 2)

    def test_sensor_override_can_enable_generic_grouping(self):
        rows = [
            event("2026-06-05T10:00:00+00:00", sensor_type="unknown", event_type="activity"),
            event("2026-06-05T10:00:02+00:00", sensor_type="unknown", event_type="activity"),
        ]
        sensors = {"hall_pir": {"activity_coalescing": {"mode": "enabled", "gap_seconds": 3, "max_session_seconds": 6}}}

        grouped = coalesce_activity_entries(rows, default_activity_coalescing_config(), sensors_by_id=sensors)

        self.assertEqual(len(grouped), 1)
        self.assertEqual(grouped[0]["repeat_count"], 2)

    def test_new_schema_exposes_defaults_and_effective_type_values(self):
        config = default_activity_coalescing_config()

        self.assertEqual(config["defaults"], {"gap_seconds": 5, "max_session_seconds": 10})
        self.assertEqual(config["types"]["pir"]["mode"], "default")
        self.assertTrue(config["types"]["pir"]["enabled"])
        self.assertEqual(config["types"]["pir"]["effective_gap_seconds"], 5)
        self.assertEqual(config["types"]["door"]["mode"], "disabled")
        self.assertFalse(config["types"]["door"]["enabled"])

    def test_legacy_type_values_migrate_to_default_or_custom_policy(self):
        config = normalize_activity_coalescing_config({
            "types": {
                "pir": {"enabled": True, "gap_seconds": 5, "max_session_seconds": 10},
                "motion": {"enabled": True, "gap_seconds": 8, "max_session_seconds": 20},
                "door": {"enabled": False, "gap_seconds": 5, "max_session_seconds": 10},
            }
        })

        self.assertEqual(config["types"]["pir"]["mode"], "default")
        self.assertEqual(config["types"]["motion"]["mode"], "custom")
        self.assertEqual(config["types"]["motion"]["effective_gap_seconds"], 8)
        self.assertEqual(config["types"]["motion"]["effective_max_session_seconds"], 20)
        self.assertEqual(config["types"]["door"]["mode"], "disabled")

    def test_default_timing_patch_updates_effective_default_types(self):
        config = merge_activity_coalescing_patch(
            default_activity_coalescing_config(),
            {"defaults": {"gap_seconds": 12, "max_session_seconds": 30}},
        )

        self.assertEqual(config["defaults"]["gap_seconds"], 12)
        self.assertEqual(config["types"]["pir"]["mode"], "default")
        self.assertEqual(config["types"]["pir"]["effective_gap_seconds"], 12)
        self.assertEqual(config["types"]["pir"]["effective_max_session_seconds"], 30)

    def test_custom_type_keeps_own_effective_timing_when_defaults_change(self):
        config = merge_activity_coalescing_patch(
            default_activity_coalescing_config(),
            {
                "types": {"motion": {"mode": "custom", "gap_seconds": 3, "max_session_seconds": 7}},
                "defaults": {"gap_seconds": 12, "max_session_seconds": 30},
            },
        )

        self.assertEqual(config["types"]["motion"]["mode"], "custom")
        self.assertEqual(config["types"]["motion"]["effective_gap_seconds"], 3)
        self.assertEqual(config["types"]["motion"]["effective_max_session_seconds"], 7)

    def test_invalid_stored_max_less_than_gap_normalizes_safely(self):
        config = normalize_activity_coalescing_config({
            "defaults": {"gap_seconds": 20, "max_session_seconds": 5},
            "types": {"motion": {"enabled": True, "gap_seconds": 30, "max_session_seconds": 10}},
        })

        self.assertEqual(config["defaults"]["gap_seconds"], 20)
        self.assertEqual(config["defaults"]["max_session_seconds"], 20)
        self.assertEqual(config["types"]["motion"]["effective_gap_seconds"], 30)
        self.assertEqual(config["types"]["motion"]["effective_max_session_seconds"], 30)

    def test_truthy_string_booleans_do_not_enable_stored_policies(self):
        disabled = normalize_activity_coalescing_config({
            "enabled": "false",
            "types": {"door": {"enabled": "true"}},
        })

        self.assertTrue(disabled["enabled"])
        self.assertFalse(disabled["types"]["door"]["enabled"])

    def test_system_ui_uses_compact_override_rows(self):
        with open("www/home_alarm/components/system.js", "r", encoding="utf-8") as handle:
            source = handle.read()

        self.assertIn("activity-policy-card", source)
        self.assertIn("activity-override-row", source)
        self.assertNotIn("activity-coalescing-grid", source)

    def test_user_timeline_excludes_explicit_startup_and_replay_noise(self):
        for marker in ("startup_initial", "replay", "history_replay"):
            with self.subTest(marker=marker):
                self.assertFalse(activity_entry_is_displayable({
                    **event("2026-06-05T10:00:00+00:00"),
                    "source_context": marker,
                }))
        for flag in ("historical_replay", "initial_state", "replayed"):
            with self.subTest(flag=flag):
                self.assertFalse(activity_entry_is_displayable({
                    **event("2026-06-05T10:00:00+00:00"),
                    flag: True,
                }))
        self.assertFalse(activity_entry_is_displayable({
            **event("2026-06-05T10:00:00+00:00"),
            "displayable": False,
        }))

    def test_live_and_restored_sensor_activity_remains_visible(self):
        self.assertTrue(activity_entry_is_displayable({
            **event("2026-06-05T10:00:00+00:00"),
            "source_context": "live_transition",
        }))
        self.assertTrue(activity_entry_is_displayable(event(
            "2026-06-05T10:00:00+00:00",
            event_type="restored",
        )))

    def test_raw_input_is_not_mutated(self):
        rows = [
            event("2026-06-05T10:00:00+00:00"),
            event("2026-06-05T10:00:01+00:00"),
        ]
        original = copy.deepcopy(rows)

        coalesce_activity_entries(rows, default_activity_coalescing_config())

        self.assertEqual(rows, original)


if __name__ == "__main__":
    unittest.main()
