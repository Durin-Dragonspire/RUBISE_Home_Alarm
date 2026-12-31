from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
NOW = datetime(2026, 7, 1, 12, 0, tzinfo=timezone.utc)


def _load_phone_departure_history_module():
    homeassistant = types.ModuleType("homeassistant")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    def _parse_datetime(value):
        if not value:
            return None
        text = str(value).replace("Z", "+00:00")
        parsed = datetime.fromisoformat(text)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed

    dt.utcnow = lambda: NOW
    dt.parse_datetime = _parse_datetime
    util.dt = dt
    homeassistant.util = util
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    module_name = "_phone_departure_history_test_module"
    spec = importlib.util.spec_from_file_location(module_name, ROOT / "phone_departure_history.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


phone_departure_history = _load_phone_departure_history_module()


class FakeStorage:
    def __init__(self, data=None, fail_save=False):
        self.data = data if data is not None else {}
        self.fail_save = fail_save
        self.saved = 0

    async def save(self, emit_config_changed=False):
        self.saved += 1
        if self.fail_save:
            raise RuntimeError("storage unavailable")


class FakeState:
    def __init__(self, attrs):
        self.attributes = attrs


class PhoneDepartureHistoryTests(unittest.TestCase):
    def test_legacy_timezone_less_record_does_not_break_retention_cleanup(self):
        history = {
            "retention_days": 7,
            "records": [{
                "id": "legacy",
                "created_at": "2026-07-01T11:55:00",
                "event_type": "departure_grace_started",
            }],
        }

        removed = phone_departure_history.cleanup_phone_departure_history(
            history, now=NOW
        )

        self.assertEqual(removed, 0)
        self.assertEqual(history["records"][0]["id"], "legacy")

    def test_empty_root_gets_dedicated_history_store(self):
        data = {}

        history = phone_departure_history.normalize_phone_departure_history_schema(data)

        self.assertIs(history, data["phone_departure_history"])
        self.assertIn("records", data["phone_departure_history"])
        self.assertNotIn("records", {key: value for key, value in data.items() if key != "phone_departure_history"})

    def test_default_schema_and_retention_cleanup(self):
        data = {
            "phone_departure_history": {
                "retention_days": 7,
                "records": [
                    {
                        "id": "old",
                        "created_at": "2026-06-20T12:00:00+00:00",
                        "event_type": "departure_episode_started",
                    },
                    {
                        "id": "fresh",
                        "created_at": "2026-07-01T11:55:00+00:00",
                        "event_type": "departure_grace_started",
                    },
                ],
            }
        }

        history = phone_departure_history.normalize_phone_departure_history_schema(data)

        self.assertEqual(history["retention_days"], 7)
        self.assertEqual([record["id"] for record in history["records"]], ["fresh"])

    def test_detailed_updates_are_gated_per_profile(self):
        storage = FakeStorage()
        profile = {"id": "profile_1", "name": "Phone arm"}

        skipped = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="tracker_update_observed",
            profile=profile,
            detail_level="detailed",
            entity_id="device_tracker.phone",
        ))

        self.assertIsNone(skipped)
        self.assertEqual(storage.data["phone_departure_history"]["records"], [])

        profile["activity_history"] = {"record_detailed_updates": True}
        recorded = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="tracker_update_observed",
            profile=profile,
            detail_level="detailed",
            entity_id="device_tracker.phone",
        ))

        self.assertIsNotNone(recorded)
        self.assertEqual(len(storage.data["phone_departure_history"]["records"]), 1)
        self.assertEqual(storage.data["phone_departure_history"]["records"][0]["detail_level"], "detailed")

    def test_history_can_be_disabled_without_affecting_save(self):
        storage = FakeStorage({"phone_departure_history": {"enabled": False, "records": []}})

        skipped = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="departure_episode_started",
            profile={"id": "profile_1", "name": "Phone arm"},
        ))

        self.assertIsNone(skipped)
        self.assertEqual(storage.data["phone_departure_history"]["records"], [])

    def test_departure_actor_snapshot_is_preserved(self):
        storage = FakeStorage()
        asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="departure_episode_started",
            profile={"id": "profile_1", "name": "Departure profile"},
            episode={
                "id": "episode_1",
                "trigger_entity": "person.household_member",
                "departure_actor_name": "Household member",
                "departure_actor_type": "person",
                "departure_person_name": "Household member",
                "departure_device_name": "Household phone",
            },
        ))

        record = storage.data["phone_departure_history"]["records"][0]
        self.assertEqual(record["departure_actor_name"], "Household member")
        self.assertEqual(record["summary_params"]["departure_actor"], "Household member")

    def test_coordinate_snapshots_are_hidden_from_bulk_payload(self):
        storage = FakeStorage({
            "phone_departure_history": {
                "coordinate_policy": "approximate",
                "records": [],
            }
        })
        profile = {
            "id": "profile_1",
            "name": "Phone arm",
            "activity_history": {"coordinate_policy": "approximate"},
        }
        state = FakeState({"latitude": 38.1234567, "longitude": -9.7654321, "gps_accuracy": 17})

        record_id = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="departure_episode_started",
            profile=profile,
            entity_id="device_tracker.phone",
            coordinate_state=state,
        ))

        payload = phone_departure_history.public_phone_departure_history_payload(storage.data, days=1)
        self.assertTrue(payload["records"][0]["coordinates_available"])
        self.assertNotIn("coordinate_snapshot", payload["records"][0])

        detail = phone_departure_history.phone_departure_history_record_detail(
            storage.data,
            record_id,
            include_coordinates=True,
        )
        self.assertEqual(detail["coordinate_snapshot"]["policy"], "approximate")
        self.assertAlmostEqual(detail["coordinate_snapshot"]["latitude"], 38.123)
        self.assertAlmostEqual(detail["coordinate_snapshot"]["longitude"], -9.765)

    def test_safe_extra_preserves_related_entities_but_redacts_coordinates(self):
        safe = phone_departure_history._safe_extra({
            "related_entities": ["person.household_member", "device_tracker.phone"],
            "profile_last_updated": "2026-07-03T15:36:43+00:00",
            "latitude": 38.123,
            "last_latitude": 38.456,
            "notification_token": "secret-token",
            "coordinates_available": True,
        })

        self.assertEqual(safe["related_entities"], ["person.household_member", "device_tracker.phone"])
        self.assertEqual(safe["profile_last_updated"], "2026-07-03T15:36:43+00:00")
        self.assertEqual(safe["latitude"], "[redacted]")
        self.assertEqual(safe["last_latitude"], "[redacted]")
        self.assertEqual(safe["notification_token"], "[redacted]")
        self.assertTrue(safe["coordinates_available"])

    def test_settings_validate_retention_range(self):
        storage = FakeStorage()

        with self.assertRaises(ValueError):
            asyncio.run(phone_departure_history.update_phone_departure_history_settings(
                storage,
                retention_days=0,
            ))

        history = asyncio.run(phone_departure_history.update_phone_departure_history_settings(
            storage,
            retention_days=30,
            detailed_updates_enabled=True,
            coordinate_policy="none",
            coordinate_capture_scope="detailed",
        ))

        self.assertEqual(history["retention_days"], 30)
        self.assertTrue(history["detailed_updates_enabled"])
        self.assertEqual(history["coordinate_capture_scope"], "detailed")

        with self.assertRaises(ValueError):
            asyncio.run(phone_departure_history.update_phone_departure_history_settings(
                storage,
                retention_days=60,
            ))

        history = asyncio.run(phone_departure_history.update_phone_departure_history_settings(
            storage,
            retention_days=60,
            allow_long_retention=True,
        ))
        self.assertEqual(history["retention_days"], 60)

    def test_exact_coordinates_require_confirmation(self):
        storage = FakeStorage()

        with self.assertRaises(ValueError):
            asyncio.run(phone_departure_history.update_phone_departure_history_settings(
                storage,
                coordinate_policy="exact",
            ))

        history = asyncio.run(phone_departure_history.update_phone_departure_history_settings(
            storage,
            coordinate_policy="exact",
            allow_exact_coordinates=True,
        ))

        self.assertEqual(history["coordinate_policy"], "exact")

    def test_activity_is_saved_when_no_capacity_warning_exists(self):
        """The split-layout journal reads its value from the stored history, which
        has no capacity_warning key until a cleanup actually removes rows."""
        class JournalStorage(FakeStorage):
            def __init__(self):
                super().__init__({"_storage_layout": {"version": 3}, "phone_departure_history": {"version": phone_departure_history.HISTORY_VERSION, "enabled": True, "records": []}})
                self.journalled = []

            def record_history_change(self, path, *, operation="set", value=None, count=None):
                if operation == "set" and value is None:
                    value = self.data
                    for key in path:
                        value = value[key]  # KeyError for a missing key, like the real one
                self.journalled.append(tuple(path))

        storage = JournalStorage()
        record_id = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="profile_needs_attention",
            profile={"id": "profile_1", "name": "Phone arm"},
        ))

        self.assertIsNotNone(record_id)
        self.assertEqual(storage.saved, 1)
        self.assertNotIn(("phone_departure_history", "capacity_warning"), storage.journalled)

    def test_history_write_failure_does_not_raise(self):
        storage = FakeStorage(fail_save=True)

        record_id = asyncio.run(phone_departure_history.record_phone_departure_activity(
            storage,
            event_type="profile_needs_attention",
            profile={"id": "profile_1", "name": "Phone arm"},
            outcome="blocked",
            reason="notification target unavailable",
        ))

        self.assertIsNotNone(record_id)
        self.assertEqual(storage.saved, 1)



    def test_local_date_bounds_follow_dst_day_length(self):
        start, end = phone_departure_history._date_bounds("2026-03-29", "Europe/Lisbon")
        self.assertEqual(start, datetime(2026, 3, 29, 0, 0, tzinfo=timezone.utc))
        self.assertEqual(end, datetime(2026, 3, 29, 23, 0, tzinfo=timezone.utc))
        self.assertEqual((end - start).total_seconds(), 23 * 3600)

    def test_calendar_buckets_events_by_ha_local_day(self):
        data = {
            "phone_departure_history": {
                "retention_days": 90,
                "records": [
                    {
                        "id": "near_midnight",
                        "created_at": "2026-06-30T23:30:00+00:00",
                        "event_type": "departure_episode_started",
                        "outcome": "info",
                        "category": "episode",
                    }
                ],
            }
        }
        payload = phone_departure_history.public_phone_departure_history_calendar_payload(
            data,
            month="2026-07",
            timezone_name="Europe/Lisbon",
        )
        self.assertEqual([day["date"] for day in payload["days"]], ["2026-07-01"])

    def test_date_filter_uses_half_open_ha_local_day(self):
        data = {
            "phone_departure_history": {
                "retention_days": 90,
                "records": [
                    {"id": "inside", "created_at": "2026-06-30T23:30:00+00:00", "event_type": "departure_episode_started", "outcome": "info", "category": "episode"},
                    {"id": "next_day", "created_at": "2026-07-01T23:00:00+00:00", "event_type": "departure_episode_started", "outcome": "info", "category": "episode"},
                ],
            }
        }
        payload = phone_departure_history.public_phone_departure_history_payload(
            data,
            date="2026-07-01",
            timezone_name="Europe/Lisbon",
        )
        self.assertEqual([record["id"] for record in payload["records"]], ["inside"])

if __name__ == "__main__":
    unittest.main()
