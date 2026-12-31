from __future__ import annotations

import importlib.util
import copy
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "mobile_feed_testpkg"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package

homeassistant = types.ModuleType("homeassistant")
homeassistant.__path__ = []
util = types.ModuleType("homeassistant.util")
util.__path__ = []
dt = types.ModuleType("homeassistant.util.dt")
dt.utcnow = lambda: datetime(2026, 8, 16, 12, tzinfo=timezone.utc)
core = types.ModuleType("homeassistant.core")
core.callback = lambda function: function
STUBS = {
    "homeassistant": homeassistant,
    "homeassistant.core": core,
    "homeassistant.util": util,
    "homeassistant.util.dt": dt,
}


def load(name):
    """Loads a module against these stubs, then puts back the shared ones.

    Other test modules share `homeassistant.*` and import from it when
    called (for example `Context`), so these stubs must not stay behind.
    The loaded module keeps its own references, so it still sees them.
    """
    saved = {key: sys.modules.get(key) for key in STUBS}
    sys.modules.update(STUBS)
    try:
        spec = importlib.util.spec_from_file_location(
            f"{PACKAGE}.{name}", ROOT / f"{name}.py"
        )
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        return module
    finally:
        for key, previous in saved.items():
            if previous is not None:
                sys.modules[key] = previous


const = types.ModuleType(f"{PACKAGE}.const")
const.CREDENTIAL_ACTIONS = ("arm_home", "disarm")
const.DOMAIN = "home_alarm"
const.PASSWORD_MIN_LENGTH = 8
const.STATE_DISARMED = "disarmed"
const.is_password_shaped = lambda value: 8 <= len(value) <= 128
const.user_can = lambda *_: True
sys.modules[const.__name__] = const
load("time_utils")
history = load("notification_history")
devices_module = load("mobile_device_manager")
secure = types.ModuleType(f"{PACKAGE}.mobile_secure_actions")
secure.authority_for = lambda *_: None
secure.registration_recovery_authority_for = lambda *_: None
secure.rotation_authority_for = lambda *_: None
secure.widget_action_authority_for = lambda *_: None
secure.widget_registration_authority_for = lambda *_: None
sys.modules[secure.__name__] = secure
load("mobile_protocol")
feeds = load("mobile_feeds")


class Storage:
    def __init__(self):
        self.data = {
            "activity_log": {
                "2026-08-16": [{
                    "ts": "2026-08-16T10:00:00+00:00",
                    "sensor_id": "front_door",
                    "sensor_name": "Front Door",
                    "sensor_type": "door",
                    "event": "opened",
                    "state": "on",
                    "coordinates": "must-not-leak",
                }]
            },
            "user_activity_log": {
                "2026-08-16": [
                    {"ts": "2026-08-16T10:01:00+00:00", "user_id": "alice", "action": "arm_home", "result": "success", "details": "secret detail"},
                    {"ts": "2026-08-16T10:02:00+00:00", "user_id": "bob", "action": "disarm", "result": "success"},
                ]
            },
            "notifications": {"history": history.notification_history_default()},
        }


class Devices:
    def require_for_connection(self, profile_id, ha_user_id):
        if ha_user_id != "ha-alice":
            raise devices_module.MobileDeviceError("device_connection_mismatch")
        return {
            "status": "active",
            "device_id": "mobile-one",
            "profile_id": profile_id,
            "ha_registration_id": "ha-mobile-one",
            "assigned_user_id": "alice",
        }


class MobileFeedTests(unittest.TestCase):
    def test_layout3_inbox_projects_timeouts_and_retention_without_mutating_history(self):
        storage = Storage()
        storage.data["_storage_layout"] = {"version": 3}
        notification_history = storage.data["notifications"]["history"]
        now = history.utcnow()
        record = {
            "id": "timed-out", "expected_mobile_device_id": "mobile-one",
            "created_at": (now - timedelta(minutes=10)).isoformat(),
            "updated_at": (now - timedelta(minutes=10)).isoformat(),
            "status": "pending", "receipt_state": "awaiting_receipt",
            "receipt_threshold_at": (now - timedelta(minutes=5)).isoformat(),
        }
        expired = dict(record, id="expired", created_at=(now - timedelta(days=366)).isoformat())
        rows = notification_history["records"]
        rows.extend([record, expired])
        before = copy.deepcopy(notification_history)
        payload = feeds.mobile_notification_feed(storage, Devices(), "profile-one", "ha-alice")
        self.assertEqual([item["id"] for item in payload["items"]], ["timed-out"])
        self.assertEqual(payload["items"][0]["status"], "interrupted")
        self.assertEqual(payload["items"][0]["receipt_state"], "no_receipt_observed")
        self.assertEqual(notification_history, before)
        self.assertIs(notification_history["records"], rows)
        self.assertIs(rows[0], record)

    def test_activity_is_bounded_to_assigned_user_and_safe_fields(self):
        payload = feeds.mobile_activity_feed(
            Storage(), Devices(), "profile-one", "ha-alice"
        )
        self.assertEqual(
            [item["kind"] for item in payload["items"]],
            ["user_action", "sensor"],
        )
        self.assertNotIn("secret detail", str(payload))
        self.assertNotIn("coordinates", str(payload))
        self.assertNotIn("bob", str(payload))

    def test_alarm_panel_reads_sensor_activity_but_nobodys_actions(self):
        storage = Storage()
        rows = next(iter(storage.data["user_activity_log"].values()))
        rows.append({"ts": "2026-08-16T11:30:00+00:00", "action": "disarm",
                     "result": "success", "source_channel": "keypad"})

        class Panel:
            status = "active"
            approved = "shared_alarm_interface"

            def require_for_connection(self, profile_id, ha_user_id):
                return {**Devices().require_for_connection("profile-one", "ha-alice"),
                        "status": self.status, "assigned_user_id": None,
                        "usage_profile": "shared_alarm_interface",
                        "approved_usage_profile": self.approved}

        panel = Panel()
        result = feeds.mobile_activity_feed(storage, panel, "profile-one", "ha-alice")
        self.assertEqual({"sensor"}, {row["kind"] for row in result["items"]})
        feeds.mobile_notification_feed(storage, panel, "profile-one", "ha-alice")
        for status, approved in (("pending", "shared_alarm_interface"), ("active", None)):
            panel.status, panel.approved = status, approved
            with self.assertRaisesRegex(Exception, "device_not_active"):
                feeds.mobile_activity_feed(storage, panel, "profile-one", "ha-alice")

    def test_activity_items_carry_raw_keys_for_app_localization(self):
        payload = feeds.mobile_activity_feed(
            Storage(), Devices(), "profile-one", "ha-alice"
        )
        action, sensor = payload["items"]
        self.assertEqual("arm_home", action["action"])
        self.assertEqual("success", action["result"])
        # Display text is unchanged for search and older apps.
        self.assertEqual("arm home", action["title"])
        self.assertEqual("opened", sensor["event"])
        self.assertEqual("on", sensor["state"])

    def test_activity_filters_noise_and_projects_motion_coalescing(self):
        storage = Storage()
        raw_rows = [
            {
                "ts": "2026-08-16T10:00:00+00:00",
                "sensor_id": "hall_pir",
                "sensor_name": "Hall PIR",
                "sensor_type": "pir",
                "event": "motion",
                "state": None,
                "mode": "armed_home",
                "source_context": "live_transition",
            },
            {
                "ts": "2026-08-16T10:00:04+00:00",
                "sensor_id": "hall_pir",
                "sensor_name": "Hall PIR",
                "sensor_type": "pir",
                "event": "motion",
                "state": None,
                "mode": "armed_home",
                "source_context": "live_transition",
            },
            {
                "ts": "2026-08-16T10:00:05+00:00",
                "sensor_id": "startup_sensor",
                "sensor_name": "Startup sensor",
                "sensor_type": "pir",
                "event": "motion",
                "source_context": "startup_initial",
            },
        ]
        storage.data["activity_log"] = {"2026-08-16": raw_rows}

        payload = feeds.mobile_activity_feed(
            storage, Devices(), "profile-one", "ha-alice"
        )

        sensor_items = [item for item in payload["items"] if item["kind"] == "sensor"]
        self.assertEqual(len(sensor_items), 1)
        self.assertEqual(sensor_items[0]["title"], "Hall PIR")
        self.assertTrue(sensor_items[0]["coalesced"])
        self.assertEqual(sensor_items[0]["repeat_count"], 2)
        self.assertEqual(sensor_items[0]["duration_seconds"], 4)
        self.assertNotIn("Startup sensor", str(payload))
        self.assertEqual(storage.data["activity_log"]["2026-08-16"], raw_rows)

    def test_activity_time_window_filters_before_period_counts(self):
        storage = Storage()
        storage.data["activity_log"] = {}
        storage.data["user_activity_log"]["2026-08-16"] = [
            {
                "ts": f"2026-08-16T{hour:02d}:00:00+00:00",
                "user_id": "alice" if hour != 19 else "bob",
                "action": action,
                "result": "success",
            }
            for hour, action in (
                (1, "arm_home"),
                (7, "disarm"),
                (13, "arm_away"),
                (19, "arm_vacation"),
            )
        ]
        payload = feeds.mobile_activity_feed(
            storage,
            Devices(),
            "profile-one",
            "ha-alice",
            start_at="2026-08-16T00:00:00Z",
            end_at="2026-08-17T00:00:00Z",
            anchor_at="2026-08-16T12:00:00Z",
            direction="around",
            order="newest",
            kinds=["user_action"],
            search="arm",
            limit=8,
            home_timezone="UTC",
        )
        self.assertTrue(payload["activity_query_supported"])
        self.assertEqual(payload["period_counts"], [1, 1, 1, 0])
        self.assertEqual(
            [item["title"] for item in payload["items"]],
            ["arm away", "disarm", "arm home"],
        )
        self.assertNotIn("bob", str(payload))

    def test_activity_keyset_pages_are_disjoint_and_deterministic(self):
        storage = Storage()
        storage.data["activity_log"] = {}
        storage.data["user_activity_log"]["2026-08-16"] = [
            {
                "ts": (
                    datetime(2026, 8, 16, tzinfo=timezone.utc)
                    + timedelta(hours=index)
                ).isoformat(),
                "user_id": "alice",
                "action": f"action_{index}",
                "result": "success",
            }
            for index in range(12)
        ]
        arguments = dict(
            start_at="2026-08-16T00:00:00Z",
            end_at="2026-08-17T00:00:00Z",
            anchor_at="2026-08-16T06:00:00Z",
            order="newest",
            kinds=["user_action"],
            limit=4,
            home_timezone="UTC",
        )
        around = feeds.mobile_activity_feed(
            storage,
            Devices(),
            "profile-one",
            "ha-alice",
            direction="around",
            **arguments,
        )
        older = feeds.mobile_activity_feed(
            storage,
            Devices(),
            "profile-one",
            "ha-alice",
            direction="older",
            page_cursor=around["older_cursor"],
            **arguments,
        )
        newer = feeds.mobile_activity_feed(
            storage,
            Devices(),
            "profile-one",
            "ha-alice",
            direction="newer",
            page_cursor=around["newer_cursor"],
            **arguments,
        )
        around_ids = {item["id"] for item in around["items"]}
        self.assertTrue(around_ids.isdisjoint(item["id"] for item in older["items"]))
        self.assertTrue(around_ids.isdisjoint(item["id"] for item in newer["items"]))
        for page in (around, older, newer):
            keys = [(item["observed_at"], item["id"]) for item in page["items"]]
            self.assertEqual(keys, sorted(keys, reverse=True))

    def test_activity_rejects_invalid_ranges_and_cursors(self):
        with self.assertRaises(feeds.MobileProtocolError):
            feeds.mobile_activity_feed(
                Storage(),
                Devices(),
                "profile-one",
                "ha-alice",
                start_at="2026-01-01T00:00:00Z",
                end_at="2026-03-01T00:00:00Z",
            )
        with self.assertRaises(feeds.MobileProtocolError):
            feeds.mobile_activity_feed(
                Storage(),
                Devices(),
                "profile-one",
                "ha-alice",
                start_at="2026-08-16T00:00:00Z",
                end_at="2026-08-17T00:00:00Z",
                direction="older",
                page_cursor="not-a-valid-cursor",
            )

    def test_inbox_only_contains_correlated_device_records(self):
        storage = Storage()
        records = storage.data["notifications"]["history"]["records"]
        base = {
            "created_at": "2026-08-16T10:00:00+00:00",
            "status": "accepted",
            "event_type": "alarm_triggered",
            "language": "en",
            "category": "alarm_lifecycle",
            "severity": "high",
        }
        records.extend([
            dict(
                base,
                id="own",
                expected_mobile_device_id="mobile-one",
                requested_target_type="device",
                requested_target_name="Kitchen tablet",
                message_preview={
                    "title": "Exact SERVER title",
                    "subtitle": "Exact subtitle",
                    "message": "Exact body_with_formatting",
                },
                interaction_state="action_used",
                interaction_action_label="Acknowledge exactly",
                action_result="success",
                action_result_reason="already_disarmed",
                mobile_receipt_timeline=[
                    {
                        "stage": "app_received",
                        "observed_at": "2026-08-16T10:00:01+00:00",
                        "platform": "android",
                        "idempotency_hash": "must-not-leak",
                        "action_selected": False,
                    },
                    {
                        "stage": "invalid_stage",
                        "observed_at": "2026-08-16T10:00:02+00:00",
                    },
                ],
            ),
            dict(
                base,
                id="foreign",
                expected_mobile_device_id="mobile-two",
                message_preview={"title": "Private", "message": "Private"},
            ),
        ])
        payload = feeds.mobile_notification_feed(
            storage, Devices(), "profile-one", "ha-alice"
        )
        self.assertEqual([item["id"] for item in payload["items"]], ["own"])
        item = payload["items"][0]
        self.assertEqual("Exact SERVER title", item["title"])
        self.assertEqual("Exact subtitle", item["subtitle"])
        self.assertEqual("Exact body_with_formatting", item["body"])
        self.assertEqual("alarm_triggered", item["event_type"])
        self.assertEqual("en", item["content_locale"])
        self.assertEqual("Kitchen tablet", item["target"])
        self.assertEqual("Acknowledge exactly", item["action_label"])
        self.assertEqual("action_used", item["interaction_state"])
        self.assertEqual("success", item["action_outcome"])
        self.assertEqual("already_disarmed", item["action_outcome_reason"])
        self.assertEqual(
            [{
                "stage": "app_received",
                "observed_at": "2026-08-16T10:00:01.000+00:00",
                "platform": "android",
                "action_selected": False,
            }],
            item["receipt_timeline"],
        )
        self.assertNotIn("must-not-leak", str(payload))
        self.assertNotIn("Private", str(payload))

    def test_notification_feed_is_cursor_paginated(self):
        storage = Storage()
        records = storage.data["notifications"]["history"]["records"]
        for index in range(3):
            records.append({
                "id": f"own-{index}",
                "created_at": f"2026-08-16T10:0{index}:00+00:00",
                "status": "accepted",
                "event_type": "alarm_triggered",
                "severity": "high",
                "expected_mobile_device_id": "mobile-one",
            })
        first = feeds.mobile_notification_feed(
            storage, Devices(), "profile-one", "ha-alice", limit=2
        )
        second = feeds.mobile_notification_feed(
            storage,
            Devices(),
            "profile-one",
            "ha-alice",
            limit=2,
            cursor=int(first["next_cursor"]),
        )
        self.assertEqual(["own-2", "own-1"], [item["id"] for item in first["items"]])
        self.assertEqual(["own-0"], [item["id"] for item in second["items"]])
        self.assertIsNone(second["next_cursor"])


if __name__ == "__main__":
    unittest.main()
