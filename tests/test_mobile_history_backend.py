"""Offline regression coverage for bounded native history projections."""

from __future__ import annotations

import asyncio
import copy
import unittest
from unittest.mock import patch

from tests import test_mobile_feeds as fixture
from tests import test_history_maintenance as maintenance

feeds = fixture.feeds


class Devices(fixture.Devices):
    assigned_user_id = "alice"

    def require_for_connection(self, profile_id, ha_user_id):
        record = super().require_for_connection(profile_id, ha_user_id)
        record["assigned_user_id"] = self.assigned_user_id
        return record


def storage():
    result = maintenance.storage_module.AlarmStorage(maintenance.FakeHass())
    result.data = copy.deepcopy(fixture.Storage().data)
    result.data["sensor_manager"] = {"sensors": {}}
    result.data["zones"] = {}
    result.schedule_save = lambda **kwargs: None
    return result


def activity(store, devices=None, **kwargs):
    return feeds.mobile_activity_feed(store, devices or Devices(), "profile-one", "ha-alice", **kwargs)


class ActivityProjectionTests(unittest.TestCase):
    def test_cached_and_uncached_cross_midnight_sessions_and_dst_ranges(self):
        store = storage()
        source = fixture.Storage()
        rows = [
            {"ts": value, "sensor_id": "pir", "sensor_name": "Hall", "sensor_type": "pir", "event": "motion", "state": "on"}
            for value in ("2026-10-24T23:59:58Z", "2026-10-25T00:00:02Z",
                          "2026-10-25T00:59:58Z", "2026-10-25T01:00:02Z")
        ]
        source.data["activity_log"] = {"2026-10-24": rows[:1], "2026-10-25": rows[1:]}
        source.data["user_activity_log"] = {}
        store.data = copy.deepcopy(source.data)
        for start, end in (("2026-10-24T23:00:00Z", "2026-10-26T00:00:00Z"),
                           ("2026-10-24T00:00:00Z", "2026-10-25T00:00:00Z")):
            for order in ("newest", "oldest"):
                args = dict(start_at=start, end_at=end, order=order, home_timezone="Europe/Lisbon")
                self.assertEqual(activity(store, **args), activity(source, **args))
                self.assertEqual(activity(store, **args), activity(source, **args))

    def test_warm_projection_matches_uncached_and_is_not_mutable_by_caller(self):
        store = storage()
        expected = activity(fixture.Storage())
        with patch.object(feeds, "coalesce_activity_entries", wraps=feeds.coalesce_activity_entries) as coalesce:
            self.assertEqual(activity(store), expected)
            payload = activity(store)
            payload["items"][0]["title"] = "corrupted"
            self.assertEqual(activity(store), expected)
            self.assertEqual(coalesce.call_count, 1)

    def test_enhanced_queries_match_uncached_including_cursor_and_timezone(self):
        store = storage()
        source = fixture.Storage()
        for direction in ("around", "older", "newer"):
            for order in ("oldest", "newest"):
                for search in ("", "FRONT", "arm", "missing"):
                    args = dict(start_at="2026-08-16T00:00:00Z", end_at="2026-08-17T00:00:00Z",
                                anchor_at="2026-08-16T10:00:30Z", direction=direction,
                                order=order, search=search, limit=1, home_timezone="Europe/Lisbon")
                    with self.subTest(args=args):
                        expected = activity(source, **args)
                        self.assertEqual(activity(store, **args), expected)
                        for cursor in (expected["older_cursor"], expected["newer_cursor"]):
                            if cursor:
                                self.assertEqual(activity(store, **args, page_cursor=cursor),
                                                 activity(source, **args, page_cursor=cursor))

    def test_reassignment_is_checked_every_request_and_user_partitions_are_lru(self):
        store = storage()
        device = Devices()
        self.assertIn("arm_home", str(activity(store, device)))
        device.assigned_user_id = "bob"
        self.assertIn("disarm", str(activity(store, device)))
        self.assertNotIn("arm_home", str(activity(store, device)))
        for index in range(10):
            device.assigned_user_id = f"user_{index}"
            activity(store, device)
        users = store._mobile_activity_projections["users"]
        self.assertEqual(len(users), 8)
        self.assertEqual(list(users), [f"user_{index}" for index in range(2, 10)])

    def test_authorization_happens_before_cache_access(self):
        store = storage()
        activity(store)
        with self.assertRaises(fixture.devices_module.MobileDeviceError):
            feeds.mobile_activity_feed(store, Devices(), "profile-one", "wrong-user")
        with patch.object(Devices, "require_for_connection", return_value={"status": "pending"}):
            with self.assertRaises(fixture.feeds.MobileProtocolError):
                activity(store)

    def test_no_generation_and_oversized_sources_bypass_and_release_cache(self):
        plain = fixture.Storage()
        activity(plain)
        self.assertFalse(hasattr(plain, "_mobile_activity_projections"))
        store = storage()
        activity(store)
        with patch.object(feeds, "MAX_ACTIVITY_PROJECTION_ROWS", 2):
            with patch.object(store, "mobile_activity_generation", side_effect=AssertionError("must bypass")):
                self.assertEqual(activity(store), activity(plain))
            self.assertIsNone(store._mobile_activity_projections)

    def test_total_retained_rows_budget_includes_duplicate_attributions(self):
        store = storage()
        store.data["user_activity_log"] = {"day": [
            {"ts": "2026-08-16T10:00:00Z", "user_id": "alice", "actor_user_id": "bob",
             "subject_user_id": "charlie", "action": "arm", "result": "success"} for _ in range(5)]}
        device = Devices()
        with patch.object(feeds, "MAX_ACTIVITY_PROJECTION_ROWS", 8):
            for user in ("alice", "bob", "charlie"):
                device.assigned_user_id = user
                activity(store, device)
                cache = store._mobile_activity_projections
                self.assertLessEqual(len(cache["sensors"]) + sum(map(len, cache["users"].values())), 8)

    def test_direct_row_edits_and_identity_based_rollback_cannot_reuse_stale_projection(self):
        store = storage()
        original = copy.deepcopy(store.data)
        activity(store)
        generation = store.mobile_activity_generation()
        row = store.data["user_activity_log"]["2026-08-16"][0]
        row["action"] = "disarm"
        self.assertGreater(store.mobile_activity_generation(), generation)
        self.assertIn("disarm", str(activity(store)))
        rows_ref = store.data["user_activity_log"]["2026-08-16"]
        compat = __import__(maintenance.storage_module.__package__ + ".storage_compat", fromlist=["restore_mapping_in_place"])
        compat.restore_mapping_in_place(store.data, original)
        self.assertIs(store.data["user_activity_log"]["2026-08-16"], rows_ref)
        self.assertIn("arm_home", str(activity(store)))
        appended = dict(row, action="unlock")
        rows = store.data["user_activity_log"]["2026-08-16"]
        rows.append(appended)
        self.assertIs(rows[-1], appended)
        self.assertIn("unlock", str(activity(store)))
        del rows[-1]
        self.assertNotIn("unlock", str(activity(store)))

    def test_coalescing_config_and_sensor_identity_edits_invalidate(self):
        store = storage()
        row = store.data["activity_log"]["2026-08-16"][0]
        row.update(sensor_id="pir", sensor_type="pir", event="motion")
        store.data["activity_log"]["2026-08-16"].append(dict(row, ts="2026-08-16T10:00:04Z"))
        store.data["sensor_manager"]["sensors"]["pir"] = {"sensor_instance_id": "first"}
        self.assertEqual(len([i for i in activity(store)["items"] if i["kind"] == "sensor"]), 1)
        store.data["activity_coalescing"]["enabled"] = False
        self.assertEqual(len([i for i in activity(store)["items"] if i["kind"] == "sensor"]), 2)
        generation = store.mobile_activity_generation()
        store.data["sensor_manager"]["sensors"]["pir"]["sensor_instance_id"] = "second"
        self.assertGreater(store.mobile_activity_generation(), generation)

    def test_invalid_signature_and_active_restore_bypass_cache(self):
        store = storage()
        activity(store)
        store.data["sensor_manager"]["sensors"]["bad"] = {"opaque": object()}
        self.assertIsNone(store.mobile_activity_generation())
        self.assertIsNone(store._mobile_activity_projections)
        store.data["sensor_manager"]["sensors"] = {}
        activity(store)
        store.begin_system_restore()
        self.assertIsNone(store.mobile_activity_generation())
        self.assertIsNone(store._mobile_activity_projections)

    def test_ambiguous_keys_cycles_and_nan_never_supply_a_generation(self):
        for invalid in ({1: {}}, {"nan": float("nan")}, {"opaque": object()}):
            store = storage()
            activity(store)
            store.data["sensor_manager"]["sensors"] = invalid
            self.assertIsNone(store.mobile_activity_generation())
            self.assertIsNone(store._mobile_activity_projections)
        store = storage()
        store.data["sensor_manager"]["sensors"]["cycle"] = store.data
        self.assertIsNone(store.mobile_activity_generation())

    def test_data_replacement_and_clear_update_rollback(self):
        store = storage()
        original = copy.deepcopy(store.data)
        activity(store)
        store.data = copy.deepcopy(original)
        self.assertIsNone(store._mobile_activity_projections)
        store.data["activity_log"].clear()
        self.assertNotIn("sensor", [item["kind"] for item in activity(store)["items"]])
        store.data.clear()
        store.data.update(original)
        self.assertIn("sensor", [item["kind"] for item in activity(store)["items"]])

    def test_deferred_appends_and_failed_save_are_invalidated_before_append(self):
        store = storage()
        activity(store)
        generation = store._mobile_activity_revision

        class ObservedRows(list):
            def append(self, row):
                self_test.assertGreater(store._mobile_activity_revision, generation)
                self_test.assertIsNone(store._mobile_activity_projections)
                super().append(row)

        self_test = self
        store.data["activity_log"]["2026-06-11"] = ObservedRows()
        asyncio.run(store.log_activity("pir", "pir", "motion", None, None, "Hall", persist=False))
        store.data["activity_log"]["2026-06-11"] = list(store.data["activity_log"]["2026-06-11"])
        activity(store)
        self.assertIsNotNone(store._mobile_activity_projections)
        asyncio.run(store.log_activity("window", "door", "opened", "on", None, "Window", persist=False))
        self.assertIn("Window", str(activity(store)))
        asyncio.run(store.log_user_activity({"id": "alice", "name": "Alice"}, "unlock", "success", defer_save=True))
        self.assertIn("unlock", str(activity(store)))

        async def fail(**kwargs):
            raise OSError("disk unavailable")

        store.save = fail
        # Informational appends no longer await disk or propagate save failures.
        asyncio.run(store.log_user_activity({"id": "alice", "name": "Alice"}, "lock", "success"))
        self.assertTrue(store.storage_write_health()["history_dirty"])
        self.assertIn("lock", str(activity(store)))

    def test_retained_config_alias_updates_are_detected_without_save(self):
        store = storage()
        config = store.get_activity_coalescing()
        sensors = store.data["sensor_manager"]["sensors"]
        activity(store)
        revision = store.mobile_activity_generation()
        config["defaults"].update(gap_seconds=8, max_session_seconds=20)
        self.assertGreater(store.mobile_activity_generation(), revision)
        activity(store)
        revision = store.mobile_activity_generation()
        sensors.update(front_door={"sensor_instance_id": "replacement", "sensor_type": "door"})
        self.assertGreater(store.mobile_activity_generation(), revision)

    def test_prune_clear_and_merge_invalidate_before_mutation(self):
        store = storage()
        for mutate in (store._prune_activity, store._prune_user_activity,
                       lambda: store.clear_sensor_history("front_door"),
                       lambda: store._merge_history_payload({"activity_log": {"day": []}})):
            activity(store)
            before = store._mobile_activity_revision
            mutate()
            self.assertGreater(store._mobile_activity_revision, before)
            self.assertIsNone(store._mobile_activity_projections)

    def test_sensor_lifecycle_and_history_purge_restore_drop_cached_generation(self):
        store = maintenance._store()
        activity(store)
        result = asyncio.run(store.purge_visible_history({"user_id": "alice"}))
        self.assertIsNone(store._mobile_activity_projections)
        self.assertNotIn("sensor", [item["kind"] for item in activity(store)["items"]])
        asyncio.run(store.restore_history_recovery_snapshot(result["snapshot"]["id"]))
        self.assertIsNone(store._mobile_activity_projections)
        self.assertIn("sensor", [item["kind"] for item in activity(store)["items"]])
        store.data["sensor_manager"] = {"sensors": {}}
        store.data["zones"] = {}
        for mutate in (lambda: store.add_managed_sensor("hall", "Hall", "pir"),
                       lambda: store.update_managed_sensor("hall", {"sensor_name": "Renamed"}),
                       lambda: store.delete_managed_sensor("hall")):
            activity(store)
            before = store._mobile_activity_revision
            mutate()
            self.assertGreater(store._mobile_activity_revision, before)
            self.assertIsNone(store._mobile_activity_projections)


class NotificationProjectionTests(unittest.TestCase):
    def setUp(self):
        self.store = storage()
        self.store.data["notifications"]["history"]["records"] = [
            {"id": f"n{index}", "created_at": "2026-08-16T10:00:00Z",
             "resolved_device_id": "mobile-one", "event_type": "alarm_triggered",
             "status": "accepted", "language": "en", "message_preview": {
                 "title": "Alarm", "message": "private preview"},
             "mobile_receipt_timeline": [{"stage": "displayed", "platform": "android",
                                         "observed_at": "2026-08-16T10:01:00Z"}]}
            for index in range(12)]

    def feed(self, **kwargs):
        return feeds.mobile_notification_feed(self.store, Devices(), "profile-one", "ha-alice", **kwargs)

    def test_projection_only_runs_for_selected_eligible_rows(self):
        records = self.store.data["notifications"]["history"]["records"]
        records.extend([dict(records[0], id="foreign", resolved_device_id="other"),
                        dict(records[0], id="", created_at="invalid")])
        with patch.object(feeds, "public_notification_history_record", wraps=feeds.public_notification_history_record) as project:
            with patch.object(feeds, "public_delivery_attempts", wraps=feeds.public_delivery_attempts) as attempts:
                payload = self.feed(limit=3, cursor=3)
                self.assertEqual([item["id"] for item in payload["items"]], ["n3", "n4", "n5"])
                self.assertEqual(payload["next_cursor"], "6")
                self.assertEqual(project.call_count, 3)
                self.assertEqual(attempts.call_count, 3)
        self.assertNotIn("foreign", str(self.feed()))

    def test_pages_equal_full_projection_with_stable_ties_and_boundary_limits(self):
        full = self.feed(limit=100)
        for limit, cursor in ((1, 0), (3, 3), (5, 10), (3, 12), (0, -1), (999, 0)):
            with self.subTest(limit=limit, cursor=cursor):
                actual = self.feed(limit=limit, cursor=cursor)
                safe_limit, safe_cursor = max(1, min(100, limit)), max(0, cursor)
                self.assertEqual(actual["items"], full["items"][safe_cursor:safe_cursor + safe_limit])
                self.assertEqual(actual["next_cursor"], str(safe_cursor + safe_limit)
                                 if safe_cursor + safe_limit < 12 else None)
                self.assertEqual(actual["message_previews_enabled"], full["message_previews_enabled"])

    def test_notices_deduplicate_and_paginate_before_rendering(self):
        from types import ModuleType
        import sys
        notice_module = ModuleType(feeds.__package__ + ".device_sensor_alerts")
        notice_module.notice_text = lambda notice, language: ("Notice", "Changed")
        notice = {"id": "one", "created_at": "2026-08-16T11:00:00Z",
                  "owner_device_id": "mobile-one", "rule_id": "r1", "rule_name": "Rule"}
        self.store.data["device_sensor_alerts"] = {"change_notices": {"one": notice,
            "foreign": dict(notice, id="foreign", owner_device_id="other")}}
        records = self.store.data["notifications"]["history"]["records"]
        records.append(dict(records[0], id="device_alert_notice_one"))
        with patch.dict(sys.modules, {notice_module.__name__: notice_module}):
            with patch.object(feeds, "public_notification_history_record", wraps=feeds.public_notification_history_record) as project:
                page = self.feed(limit=1, include_device_notices=True)
                self.assertEqual(page["items"][0]["id"], "device_alert_notice_one")
                self.assertEqual(project.call_count, 0)
            full = self.feed(limit=100, include_device_notices=True)
            self.assertEqual(len(full["items"]), 13)
            self.assertEqual(sum(item["id"] == "device_alert_notice_one" for item in full["items"]), 1)
            self.assertEqual(self.feed(limit=1, cursor=1, include_device_notices=True)["items"], full["items"][1:2])
        self.assertEqual(len(self.feed(limit=100)["items"]), 12)


if __name__ == "__main__":
    unittest.main()
