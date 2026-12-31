from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_storage_module():
    package_name = "_home_alarm_history_maintenance_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class FakeStore:
        def __init__(self, *_args, **_kwargs):
            self.saved = None

        async def async_load(self):
            return self.saved

        async def async_save(self, data):
            self.saved = data

        async def async_remove(self):
            self.saved = None

    helpers_storage.Store = FakeStore
    dt.utcnow = lambda: datetime(2026, 6, 11, 12, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    helpers.storage = helpers_storage
    util.dt = dt
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.storage"] = helpers_storage
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.storage",
        ROOT / "storage.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.storage"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


storage_module = _load_storage_module()


class FakeBus:
    def __init__(self):
        self.events = []

    def async_fire(self, event_type, data):
        self.events.append((event_type, data))


class FakeHass:
    def __init__(self):
        self.bus = FakeBus()


def _store():
    store = storage_module.AlarmStorage(FakeHass())
    store._history_generation = "history-maintenance-test"
    store._split_layout.activate_generation(store._history_generation)
    store.data = {
        "activity_log": {
            "2026-06-11": [
                {
                    "ts": "2026-06-11T10:00:00+00:00",
                    "sensor_id": "hall",
                    "sensor_name": "Hall",
                    "sensor_type": "motion",
                    "event": "motion",
                    "state": None,
                }
            ]
        },
        "alarm_triggers": [
            {
                "start": "2026-06-11T10:05:00+00:00",
                "mode": "armed_home",
                "initial_sensor": "hall",
                "events": [{"ts": "2026-06-11T10:05:00+00:00", "sensor": "hall"}],
            }
        ],
        "user_activity_log": {
            "2026-06-11": [
                {
                    "ts": "2026-06-11T10:10:00+00:00",
                    "user_id": "admin",
                    "user_name": "Admin",
                    "action": "disarm",
                    "result": "success",
                }
            ]
        },
        "sensor_stats": {
            "hall": {
                "sensor_name": "Hall",
                "sensor_type": "motion",
                "last_seen": "2026-06-11T10:00:00+00:00",
            }
        },
    }
    return store


class HistoryMaintenanceTests(unittest.TestCase):
    def test_trigger_incident_events_are_bounded_and_coalesced(self):
        store = _store()
        scheduled = []
        store.mark_history_dirty = lambda operation, **kwargs: scheduled.append({"operation": operation, **kwargs})
        trigger = store.data["alarm_triggers"][-1]
        trigger["events"] = [
            {"ts": "2026-06-11T10:05:00+00:00", "sensor": str(index)}
            for index in range(storage_module.MAX_TRIGGER_EVENTS_PER_INCIDENT)
        ]

        asyncio.run(store.append_trigger_event({"ts": "2026-06-11T10:06:00+00:00", "sensor": "overflow"}))

        self.assertEqual(len(trigger["events"]), storage_module.MAX_TRIGGER_EVENTS_PER_INCIDENT)
        self.assertEqual(trigger["events_dropped"], 1)
        self.assertEqual(trigger["last_dropped_event"]["sensor"], "overflow")
        self.assertEqual(scheduled[0]["operation"], "alarm_trigger_event")

    def test_retention_pruning_handles_naive_and_malformed_legacy_timestamps(self):
        store = _store()
        store.data["history"] = {"settings": {"security_retention_days": 30}}
        store.data["alarm_triggers"] = [
            {"start": "2026-06-10T10:00:00", "events": []},
            {"start": "not-a-time", "events": []},
        ]
        store.data["user_activity_log"]["invalid-day"] = []
        store.data["activity_log"]["invalid-day"] = []

        store._prune_triggers()
        store._prune_user_activity()
        store._prune_activity()

        self.assertEqual(len(store.data["alarm_triggers"]), 1)
        self.assertEqual(store.data["alarm_triggers"][0]["start"], "2026-06-10T10:00:00")
        self.assertNotIn("invalid-day", store.data["user_activity_log"])
        self.assertNotIn("invalid-day", store.data["activity_log"])
    def test_purge_visible_history_creates_recoverable_snapshot_and_marker(self):
        store = _store()

        result = asyncio.run(store.purge_visible_history({"alarm_user_id": "admin", "alarm_user_name": "Admin"}))

        self.assertTrue(result["ok"])
        self.assertEqual(store.data["activity_log"], {})
        self.assertEqual(store.data["alarm_triggers"], [])
        self.assertEqual(store.data["sensor_stats"], {})
        snapshots = store.list_history_recovery_snapshots()
        self.assertEqual(len(snapshots), 1)
        self.assertEqual(snapshots[0]["counts"]["activity_events"], 1)
        marker_entries = list(store.data["user_activity_log"].values())[0]
        self.assertEqual(marker_entries[0]["action"], "history_purge_recoverable")
        self.assertNotIn("pin", str(result).lower())

    def test_restore_snapshot_merges_recovered_history(self):
        store = _store()
        purge = asyncio.run(store.purge_visible_history({"alarm_user_id": "admin", "alarm_user_name": "Admin"}))
        store.data.setdefault("activity_log", {}).setdefault("2026-06-11", []).append({
            "ts": "2026-06-11T11:00:00+00:00",
            "sensor_id": "new",
            "sensor_name": "New",
            "sensor_type": "motion",
            "event": "motion",
        })

        restored = asyncio.run(store.restore_history_recovery_snapshot(purge["snapshot"]["id"]))

        self.assertTrue(restored["ok"])
        self.assertIn("2026-06-11", store.data["activity_log"])
        self.assertEqual(len(store.data["activity_log"]["2026-06-11"]), 2)
        self.assertEqual(len(store.data["alarm_triggers"]), 1)
        self.assertIn("hall", store.data["sensor_stats"])

    def test_cleanup_under_thirty_days_is_allowed(self):
        store = _store()
        store.data["activity_log"]["2026-05-20"] = [
            {
                "ts": "2026-05-20T10:00:00+00:00",
                "sensor_id": "old",
                "sensor_name": "Old",
                "sensor_type": "motion",
                "event": "motion",
            }
        ]

        preview = store.preview_history_cleanup(older_than_days=15, scopes=["sensor_activity"])
        result = asyncio.run(store.run_history_cleanup(
            older_than_days=15,
            scopes=["sensor_activity"],
        ))

        self.assertEqual(preview["older_than_days"], 15)
        self.assertEqual(preview["counts"]["activity_events"], 1)
        self.assertTrue(result["ok"])
        self.assertNotIn("2026-05-20", store.data["activity_log"])
        self.assertIn("2026-06-11", store.data["activity_log"])

    def test_cleanup_under_fourteen_days_is_rejected(self):
        store = _store()

        with self.assertRaises(ValueError):
            store.preview_history_cleanup(older_than_days=13, scopes=["sensor_activity"])

    def test_purge_like_cleanup_requires_explicit_full_confirmation(self):
        store = _store()
        old_ts = "2026-05-01T10:00:00+00:00"
        store.data = {
            "activity_log": {
                "2026-05-01": [
                    {
                        "ts": old_ts,
                        "sensor_id": "old",
                        "sensor_name": "Old",
                        "sensor_type": "motion",
                        "event": "motion",
                    }
                ]
            },
            "alarm_triggers": [],
            "user_activity_log": {},
            "sensor_stats": {},
        }

        preview = store.preview_history_cleanup(older_than_days=15, scopes=["sensor_activity"])
        self.assertTrue(preview["requires_full_confirmation"])

        with self.assertRaises(ValueError):
            asyncio.run(store.run_history_cleanup(
                older_than_days=15,
                scopes=["sensor_activity"],
            ))

        result = asyncio.run(store.run_history_cleanup(
            older_than_days=15,
            scopes=["sensor_activity"],
            confirm_full_cleanup=True,
        ))

        self.assertTrue(result["ok"])
        self.assertEqual(store.data["activity_log"], {})

    def test_security_cleanup_requires_explicit_confirmation(self):
        store = _store()

        with self.assertRaises(ValueError):
            asyncio.run(store.run_history_cleanup(older_than_days=14, scopes=["security_events"]))

    def test_history_defaults_keep_security_until_manual_cleanup(self):
        store = _store()

        settings = store.get_history_settings()

        self.assertEqual(settings["security_retention_days"], -1)
        self.assertEqual(settings["recoverable_purge_days"], 31)

    def test_history_retention_policy_has_safe_minimums(self):
        store = _store()

        settings = store.update_history_settings({
            "security_retention_days": 0,
            "sensor_activity_retention_days": 1,
            "heatmap_retention_days": 7,
            "recoverable_purge_days": 1,
        })["settings"]

        self.assertEqual(settings["security_retention_days"], 30)
        self.assertEqual(settings["sensor_activity_retention_days"], 30)
        self.assertEqual(settings["heatmap_retention_days"], 30)
        self.assertEqual(settings["recoverable_purge_days"], 30)

        settings = store.update_history_settings({"security_retention_days": -1})["settings"]
        self.assertEqual(settings["security_retention_days"], -1)

    def test_recoverable_purge_limited_to_five_per_month(self):
        store = _store()

        for index in range(5):
            store.data["activity_log"] = {
                "2026-06-11": [
                    {
                        "ts": f"2026-06-11T10:0{index}:00+00:00",
                        "sensor_id": f"sensor_{index}",
                        "sensor_name": "Sensor",
                        "sensor_type": "motion",
                        "event": "motion",
                    }
                ]
            }
            result = asyncio.run(store.purge_visible_history({"alarm_user_id": "admin"}))
            self.assertTrue(result["ok"])

        quota = store.preview_history_purge()["purge_quota"]
        self.assertEqual(quota["used"], 5)
        self.assertEqual(quota["remaining"], 0)
        self.assertTrue(quota["blocked"])

        store.data["activity_log"] = {
            "2026-06-11": [
                {
                    "ts": "2026-06-11T10:59:00+00:00",
                    "sensor_id": "blocked",
                    "sensor_name": "Blocked",
                    "sensor_type": "motion",
                    "event": "motion",
                }
            ]
        }
        with self.assertRaises(ValueError):
            asyncio.run(store.purge_visible_history({"alarm_user_id": "admin"}))

    def test_heatmap_display_defaults_hide_inactive_rows_without_deleting_analytics(self):
        store = _store()

        settings = store.get_history_settings()

        self.assertFalse(settings["heatmap_display"]["show_all_analytics"])
        self.assertEqual(settings["heatmap_display"]["hidden_sensor_ids"], [])
        self.assertIn("hall", store.data["activity_log"]["2026-06-11"][0]["sensor_id"])
        self.assertIn("hall", store.data["sensor_stats"])

    def test_heatmap_hide_and_unhide_are_display_only(self):
        store = _store()

        hidden = store.hide_heatmap_sensor("hall")

        self.assertIn("hall", hidden["hidden_sensor_ids"])
        self.assertIn("2026-06-11", store.data["activity_log"])
        self.assertIn("hall", store.data["sensor_stats"])
        rows = store.heatmap_hidden_sensor_rows()
        self.assertEqual(rows[0]["sensor_id"], "hall")
        self.assertTrue(rows[0]["hidden"])

        visible = store.unhide_heatmap_sensor("hall")

        self.assertNotIn("hall", visible["hidden_sensor_ids"])
        self.assertIn("hall", store.data["sensor_stats"])

    def test_heatmap_display_options_are_additive_to_history_settings(self):
        store = _store()

        display = store.update_heatmap_display_options({
            "show_all_analytics": True,
            "show_hidden": True,
            "hidden_sensor_ids": ["hall", "", "hall"],
        })

        self.assertTrue(display["show_all_analytics"])
        self.assertTrue(display["show_hidden"])
        self.assertEqual(display["hidden_sensor_ids"], ["hall"])
        settings = store.get_history_settings()
        self.assertEqual(settings["heatmap_retention_days"], 180)


if __name__ == "__main__":
    unittest.main()
