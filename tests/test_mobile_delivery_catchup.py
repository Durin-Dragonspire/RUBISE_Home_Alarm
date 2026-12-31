"""Missed-alert bounds, privacy and restart recovery, without HA or a phone."""
from __future__ import annotations

import asyncio
from dataclasses import replace
from datetime import datetime, timezone
import importlib
from pathlib import Path
import sys
from types import ModuleType, SimpleNamespace
import unittest
from unittest.mock import AsyncMock

PACKAGE = "_delivery_catchup_test"
# Other tests import this module as tests.test_mobile_delivery_catchup while
# discovery loads it as test_mobile_delivery_catchup, so this runs twice. The
# second run must reuse the first stubs: the modules below are cached and keep
# raising the first run's MobileProtocolError.
package = sys.modules.get(PACKAGE)
if package is None:
    package = ModuleType(PACKAGE)
    package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
    sys.modules[PACKAGE] = package
protocol = sys.modules.get(PACKAGE + ".mobile_protocol")
if protocol is None:
    protocol = ModuleType(PACKAGE + ".mobile_protocol")
    protocol.MobileProtocolError = type("MobileProtocolError", (ValueError,), {})
    sys.modules[protocol.__name__] = protocol
delivery = importlib.import_module(PACKAGE + ".mobile_delivery")
catchup = importlib.import_module(PACKAGE + ".mobile_delivery_catchup")
outbox_module = importlib.import_module(PACKAGE + ".mobile_delivery_outbox")
bridge_module = importlib.import_module(PACKAGE + ".mobile_delivery_bridge")


def item(number=1, *, event="sensor_alert", critical=False, episode=None, now=1_800_000_000.0, **envelope):
    return delivery.NotificationDelivery(
        "profile", "device", f"notification-{number}", f"delivery-{number}", 1,
        {"message": "private", "data": {"rubise_native_envelope": {
            "event_type": event, "title": "Front door", "body": "Opened at night",
            "created_at": "2026-11-21T10:00:00+00:00", "replacement_id": "rubise_alarm_x", **envelope}}},
        expires_at=now + 90, policy_epoch=1, critical=critical, episode=episode)


class StoreTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.now = 1_800_000_000.0
        self.save = AsyncMock()
        self.store = catchup.MissedAlertStore(None, self.save, lambda: self.now)

    async def test_text_follows_the_history_setting(self):
        await self.store.add(item(1), owner="owner", previews=False)
        await self.store.add(item(2), owner="owner", previews=True)
        hidden, shown = self.store.rows("profile", "device", "owner")
        self.assertIsNone(hidden["title"])
        self.assertIsNone(hidden["body"])
        self.assertEqual("Front door", shown["title"])

    async def test_duress_details_are_never_stored(self):
        await self.store.add(item(1, event="duress_incident_created", critical=True, episode="i"),
                             owner="owner", previews=True)
        await self.store.add(item(2, privacy={"classification": "duress"}), owner="owner", previews=True)
        for row in self.store.rows("profile", "device", "owner"):
            self.assertEqual("security_alert", row["event_type"])
            self.assertIsNone(row["title"])
            self.assertIsNone(row["body"])
        self.assertNotIn("duress", repr(self.store.data))

    async def test_a_discreet_alert_stays_discreet_and_keeps_its_lock_screen_rule(self):
        privacy = {"mode": "generic", "effective_mode": "generic", "classification": "ordinary",
                   "public_title": "RUBISE", "public_body": "Open RUBISE",
                   "actions_allowed": True, "media_allowed": True, "secret": "x"}
        await self.store.add(item(1, presentation={"severity": "high", "behavior": "silent", "extra": "x"},
                                  privacy=privacy), owner="owner", previews=True)
        row = self.store.rows("profile", "device", "owner")[0]
        self.assertEqual({"severity": "high", "behavior": "silent"}, row["presentation"])
        self.assertEqual("generic", row["privacy"]["effective_mode"])
        self.assertFalse(row["privacy"]["actions_allowed"])
        self.assertNotIn("secret", row["privacy"])

    async def test_duress_keeps_its_behavior_but_no_privacy_details(self):
        await self.store.add(item(1, event="duress_incident_created", critical=True, episode="i",
                                  presentation={"severity": "normal", "behavior": "silent"},
                                  privacy={"mode": "generic", "effective_mode": "generic",
                                           "classification": "duress", "public_title": "t", "public_body": "b"}),
                             owner="owner", previews=True)
        row = self.store.rows("profile", "device", "owner")[0]
        # The phone always shows duress quietly, so no behavior is kept at all.
        self.assertIsNone(row["presentation"])
        self.assertIsNone(row["privacy"])

    async def test_the_phones_own_setting_can_still_apply_later(self):
        intent = {"v": 1, "q": 4, "s": "high", "k": "sensor_alert", "f": None, "o": None, "extra": "x"}
        await self.store.add(item(1, presentation={"behavior": "sound", "intent": intent}),
                             owner="owner", previews=False)
        kept = self.store.rows("profile", "device", "owner")[0]["presentation"]["intent"]
        self.assertEqual({key: value for key, value in intent.items() if key != "extra"}, kept)

    async def test_a_clear_keeps_no_text_and_outlives_ordinary_rows(self):
        await self.store.add(item(1, event="incident_resolved", resolve=True), owner="owner", previews=True)
        row = self.store.rows("profile", "device", "owner")[0]
        self.assertIsNone(row["title"])
        self.assertIsNone(row["body"])
        self.now += catchup.RETENTION + 1
        self.assertEqual(1, len(self.store.rows("profile", "device", "owner")))

    async def test_prune_removes_expired_text_and_other_owners(self):
        await self.store.add(item(1), owner="owner", previews=True)
        await self.store.add(item(2), owner="previous", previews=True)
        key = delivery.opaque_key("profile", "device")
        self.now += 10
        await self.store.prune({key: "owner"})
        self.assertEqual(["delivery-1"], [row["delivery"] for row in self.store.data["devices"][key]["rows"]])
        self.now += catchup.RETENTION
        await self.store.prune({key: "owner"})
        self.assertEqual([], self.store.data["devices"][key]["rows"])
        writes = self.save.await_count
        await self.store.prune({key: "owner"})
        self.assertEqual(writes, self.save.await_count)
        await self.store.prune({})
        self.assertEqual({}, self.store.data["devices"])

    async def test_a_burst_of_routine_alerts_cannot_erase_an_alarm(self):
        await self.store.add(item(0, critical=True, episode="incident"), owner="owner", previews=False)
        for number in range(1, catchup.MAX_ROWS + 8):
            await self.store.add(item(number), owner="owner", previews=False)
        rows = self.store.rows("profile", "device", "owner")
        self.assertEqual(catchup.MAX_ROWS, len(rows))
        self.assertIn("delivery-0", {row["delivery"] for row in rows})

    async def test_rows_expire_after_a_day(self):
        await self.store.add(item(), owner="owner", previews=False)
        self.now += catchup.RETENTION + 1
        self.assertEqual([], self.store.rows("profile", "device", "owner"))

    async def test_another_owner_cannot_read_them(self):
        await self.store.add(item(), owner="owner", previews=True)
        self.assertEqual([], self.store.rows("profile", "device", "next-owner"))

    async def test_an_empty_check_in_writes_at_most_every_fifteen_minutes(self):
        await self.store.checked_in("profile", "device")
        self.assertEqual(1, self.save.await_count)
        self.now += 60
        await self.store.checked_in("profile", "device")
        self.assertEqual(1, self.save.await_count)
        self.assertEqual(self.now, self.store.last_check_in("profile", "device"))
        self.now += catchup.CHECK_IN_WRITE_SECONDS
        await self.store.checked_in("profile", "device")
        self.assertEqual(2, self.save.await_count)

    async def test_check_ins_are_rate_limited_per_phone(self):
        self.assertEqual(0, self.store.retry_after("profile", "device"))
        self.assertGreater(self.store.retry_after("profile", "device"), 0)
        self.assertEqual(0, self.store.retry_after("profile", "another"))
        self.now += catchup.MIN_CHECK_IN_SECONDS
        self.assertEqual(0, self.store.retry_after("profile", "device"))

    async def test_acknowledged_rows_are_removed_and_unknown_ids_write_nothing(self):
        await self.store.add(item(), owner="owner", previews=False)
        writes = self.save.await_count
        await self.store.remove("profile", "device", ["unknown"])
        self.assertEqual(writes, self.save.await_count)
        await self.store.remove("profile", "device", ["delivery-1"])
        self.assertEqual([], self.store.rows("profile", "device", "owner"))

    async def test_damaged_rows_are_dropped_without_failing(self):
        store = catchup.MissedAlertStore(
            {"version": 1, "devices": {"key": {"rows": [{"delivery": "x"}], "last_check_in_at": "bad"}}},
            self.save, lambda: self.now)
        self.assertEqual([], store.data["devices"]["key"]["rows"])
        self.assertEqual(0, store.data["devices"]["key"]["last_check_in_at"])


class OverdueTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.now = 1_800_000_000.0
        self.store = catchup.MissedAlertStore(None, AsyncMock(), lambda: self.now)

    def test_three_missed_intervals_with_a_floor_for_android_idle(self):
        self.assertFalse(catchup.check_in_overdue(10_000, 10_000 - 7200, 900))
        self.assertTrue(catchup.check_in_overdue(10_000, 10_000 - 7201, 900))
        self.assertFalse(catchup.check_in_overdue(20_000, 20_000 - 10_800, 3600))
        self.assertTrue(catchup.check_in_overdue(20_000, 20_000 - 10_801, 3600))

    def test_a_phone_that_never_declared_an_interval_is_not_judged(self):
        self.assertFalse(catchup.check_in_overdue(100_000, 1, None))
        self.assertFalse(catchup.check_in_overdue(100_000, 0, 900))

    async def test_a_silent_phone_becomes_overdue_and_recovers(self):
        await self.store.checked_in("profile", "device", 900)
        self.assertFalse(self.store.is_overdue("profile", "device"))
        self.now += 7201
        self.assertTrue(self.store.is_overdue("profile", "device"))
        await self.store.checked_in("profile", "device")
        self.assertFalse(self.store.is_overdue("profile", "device"))
        self.assertEqual(900, self.store.data["devices"][delivery.opaque_key("profile", "device")]["interval_seconds"])

    async def test_home_assistant_downtime_does_not_count_against_a_phone(self):
        await self.store.checked_in("profile", "device", 900)
        saved = self.store.data
        self.now += 90_000
        restarted = catchup.MissedAlertStore(saved, AsyncMock(), lambda: self.now)
        self.assertFalse(restarted.is_overdue("profile", "device"))
        self.now += 7201
        self.assertTrue(restarted.is_overdue("profile", "device"))

    async def test_a_changed_interval_is_saved_right_away(self):
        await self.store.checked_in("profile", "device", 900)
        writes = self.store.save.await_count
        self.now += 60
        await self.store.checked_in("profile", "device", 3600)
        self.assertEqual(writes + 1, self.store.save.await_count)

    async def test_recovery_waits_for_twice_the_reported_interval(self):
        for interval in (900, 1800, 3600):
            with self.subTest(interval=interval):
                last = self.now
                await self.store.checked_in("profile", "device", interval)
                self.now += 2 * interval - 1
                self.assertIsNone(self.store.recovery_check_in("profile", "device"))
                self.now += 1
                self.assertEqual(last, self.store.recovery_check_in("profile", "device"))
                self.assertEqual(0, self.store.retry_after("profile", "device"))
                self.assertIsNone(self.store.recovery_check_in("profile", "device"))


class BridgeCatchupTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.now = 1_800_000_000.0
        self.record = {"profile_id": "profile", "device_id": "device", "status": "active",
                       "assigned_user_id": "user", "security_epoch": 1, "app_version": "2.0",
                       "delivery_features": {"app_version": "2.0", "features": ["notification_catchup_v1"]}}
        self.incident = "incident-active"
        self.manager = SimpleNamespace(
            hass=SimpleNamespace(), _revision=7, alarm=SimpleNamespace(alarm_state="triggered"),
            storage=SimpleNamespace(data={"notifications": {"history": {"store_message_preview": True}}}),
            devices=SimpleNamespace(get_by_profile=lambda _: self.record),
            _current_incident_identity=lambda: (self.incident, None, None))
        self.bridge = bridge_module.NativeDeliveryBridge(self.manager)
        self.bridge.catchup_store = catchup.MissedAlertStore(None, AsyncMock(), lambda: self.now)

    def pending(self, value, **changes):
        return delivery.Pending(value, asyncio.Event(), persisted=True, **changes)

    async def test_an_alert_still_in_its_window_reaches_the_next_check_in(self):
        self.bridge.delivery_authority = lambda *_: "authority"
        value = replace(item(1, critical=True, event="alarm_triggered", episode="incident-active"),
                        authority="authority")
        self.bridge.coordinator = SimpleNamespace(
            pending={"key": self.pending(value)}, confirm_receipt=lambda **_: False)
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual([("delivery-1", "active", "Front door")],
                         [(row["delivery"], row["state"], row["title"]) for row in result["missed"]])
        self.assertEqual({}, self.bridge.catchup_store.data["devices"].get("rows", {}))

    def reminder(self, number=1, **envelope):
        privacy = {"mode": "full", "effective_mode": "full", "classification": "ordinary",
                   "public_title": "RUBISE", "public_body": "Open RUBISE",
                   "actions_allowed": True, "media_allowed": True}
        actions = [{"id": f"RUBISE_SEC_{kind}", "label": kind, "semantic_kind": kind,
                    "authorization": "always_authenticate"} for kind in ("disarm", "silence_siren", "false_alarm")]
        return replace(item(number, critical=True, event="alarm_still_triggered_reminder",
                            episode="incident-active", **{"privacy": privacy, "actions": actions, **envelope}),
                       authority="authority")

    async def test_an_active_alarm_keeps_its_buttons_at_a_check_in(self):
        self.bridge.delivery_authority = lambda *_: "authority"
        value = self.reminder()
        # Still in its window, and later kept as missed.
        for stored in (False, True):
            with self.subTest(stored=stored):
                self.bridge.coordinator = SimpleNamespace(
                    pending={} if stored else {"key": self.pending(value)}, confirm_receipt=lambda **_: False)
                if stored:
                    self.bridge._remember_open_alert(value)
                    await self.bridge.remember_missed(value)
                    self.assertNotIn("RUBISE_SEC_", repr(self.bridge.catchup_store.data))
                self.now += 60
                row = (await self.bridge.catch_up("profile", "device", []))["missed"][0]
                self.assertEqual("active", row["state"])
                self.assertEqual(["disarm", "silence_siren", "false_alarm"],
                                 [action["semantic_kind"] for action in row["actions"]])
                self.assertTrue(row["privacy"]["actions_allowed"])
                self.assertFalse(row["privacy"]["media_allowed"])

    async def test_every_active_incident_type_keeps_its_buttons_at_a_check_in(self):
        for event in ("entry_delay_started", "alarm_triggered", "alarm_escalation",
                      "sos_triggered", "sos_still_active_reminder", "sos_escalation"):
            with self.subTest(event):
                self.setUp()
                if event.startswith("sos"):
                    self.manager._current_incident_identity = lambda: (None, "incident-active", None)
                self.bridge.delivery_authority = lambda *_: "authority"
                self.bridge.coordinator = SimpleNamespace(
                    pending={"key": self.pending(self.reminder(event_type=event))},
                    confirm_receipt=lambda **_: False)
                row = (await self.bridge.catch_up("profile", "device", []))["missed"][0]
                self.assertEqual(3, len(row["actions"]))

    async def test_check_in_buttons_follow_privacy_owner_and_the_incident(self):
        hidden = {**catchup._envelope(self.reminder())["privacy"], "mode": "generic",
                  "effective_mode": "generic", "actions_allowed": False}
        cases = {
            "hidden": (self.reminder(privacy=hidden), "incident-active"),
            "duress": (self.reminder(event_type="duress_incident_created"), "incident-active"),
            "ended": (self.reminder(), None),
        }
        for name, (value, incident) in cases.items():
            with self.subTest(name):
                self.setUp()
                self.incident = incident
                self.bridge.delivery_authority = lambda *_: "authority"
                self.bridge.coordinator = SimpleNamespace(
                    pending={"key": self.pending(value)}, confirm_receipt=lambda **_: False)
                row = (await self.bridge.catch_up("profile", "device", []))["missed"][0]
                self.assertNotIn("actions", row)
                self.assertFalse((row["privacy"] or {}).get("actions_allowed", False))
        self.bridge.open_alerts = {("profile", "device", "x"): self.reminder()}
        self.bridge.delivery_authority = lambda *_: "someone-else"
        self.assertEqual({}, self.bridge._live_incident_actions("profile", "device"))

    async def test_a_pending_panel_test_reaches_the_next_check_in(self):
        self.bridge.delivery_authority = lambda *_: "authority"
        value = replace(item(1, context={"test": True}), authority="authority")
        self.bridge.coordinator = SimpleNamespace(
            pending={"key": self.pending(value)}, confirm_receipt=lambda **_: False)
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual([("delivery-1", "past")],
                         [(row["delivery"], row["state"]) for row in result["missed"]])

    async def test_an_alarm_test_or_diagnostic_never_comes_by_check_in(self):
        self.bridge.delivery_authority = lambda *_: "authority"
        alarm_test = replace(item(1, critical=True, event="alarm_triggered", episode="incident-active",
                                  context={"test": True}), authority="authority")
        diagnostic = replace(item(2), authority="authority", test_mode="wake")
        self.bridge.coordinator = SimpleNamespace(
            pending={"a": self.pending(alarm_test), "b": self.pending(diagnostic)},
            confirm_receipt=lambda **_: False)
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_a_finished_panel_test_is_never_kept_as_missed(self):
        await self.bridge.remember_missed(item(1, context={"test": True}))
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_a_pending_alert_for_a_previous_authority_is_not_returned(self):
        self.bridge.delivery_authority = lambda *_: "authority"
        value = replace(item(1), authority="previous")
        self.bridge.coordinator = SimpleNamespace(
            pending={"key": self.pending(value)}, confirm_receipt=lambda **_: False)
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_acknowledging_on_check_in_closes_the_pending_delivery(self):
        closed = []
        self.bridge.coordinator = SimpleNamespace(
            pending={}, confirm_receipt=lambda **values: closed.append(values["delivery"]))
        await self.bridge.catch_up("profile", "device", ["delivery-9"])
        self.assertEqual(["delivery-9"], closed)

    async def test_a_clear_the_phone_missed_is_returned_as_clear_only(self):
        await self.bridge.remember_missed(item(1, event="incident_resolved", critical=False, resolve=True))
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(["cleared"], [row["state"] for row in result["missed"]])

    async def test_alarms_are_never_pushed_out_of_a_full_response(self):
        for number in range(1, 24):
            await self.bridge.remember_missed(item(number))
        await self.bridge.remember_missed(item(30, critical=True, event="alarm_triggered", episode="old"))
        self.bridge.delivery_authority = lambda *_: "authority"
        pending = [self.pending(replace(item(40 + n), authority="authority")) for n in range(3)]
        self.bridge.coordinator = SimpleNamespace(
            pending=dict(enumerate(pending)), confirm_receipt=lambda **_: False)
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(24, len(result["missed"]))
        self.assertEqual("delivery-30", result["missed"][0]["delivery"])

    async def test_old_app_gets_no_stored_rows(self):
        self.record["delivery_features"]["features"] = []
        await self.bridge.remember_missed(item())
        self.assertEqual({}, self.bridge.catchup_store.data["devices"])

    async def test_location_and_test_messages_are_not_missed_alerts(self):
        location = item(1)
        location = type(location)(**{**location.__dict__, "payload": {"control": {"type": "location_refresh"}}})
        test = type(location)(**{**item(3).__dict__, "test_mode": "wake_recovery"})
        for value in (location, test):
            await self.bridge.remember_missed(value)
        self.assertEqual({}, self.bridge.catchup_store.data["devices"])

    async def test_each_alert_reports_whether_its_incident_is_still_active(self):
        await self.bridge.remember_missed(item(1, critical=True, event="alarm_triggered", episode="incident-active"))
        await self.bridge.remember_missed(item(2, critical=True, event="alarm_triggered", episode="incident-old"))
        await self.bridge.remember_missed(item(3))
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(["active", "ended", "past"], [row["state"] for row in result["missed"]])
        self.assertEqual("triggered", result["alarm_state"])
        self.assertNotIn("owner", repr(result))

    async def test_a_new_assignment_cannot_read_the_previous_persons_alerts(self):
        await self.bridge.remember_missed(item())
        self.record["assigned_user_id"] = "someone-else"
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_a_new_security_epoch_cannot_read_older_alerts(self):
        await self.bridge.remember_missed(item())
        self.record["security_epoch"] = 2
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_an_alert_for_the_previous_owner_is_never_labelled_for_the_next(self):
        self.bridge.delivery_authority = lambda *_: "next-owner"
        await self.bridge.remember_missed(replace(item(1), authority="previous-owner"))
        self.assertEqual({}, self.bridge.catchup_store.data["devices"])
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_an_alert_with_no_recorded_owner_is_not_kept_for_a_current_owner(self):
        self.bridge.delivery_authority = lambda *_: "current-owner"
        await self.bridge.remember_missed(replace(item(1), authority=None))
        self.assertEqual({}, self.bridge.catchup_store.data["devices"])

    async def test_an_alert_for_the_current_owner_is_still_kept(self):
        self.bridge.delivery_authority = lambda *_: "owner"
        await self.bridge.remember_missed(replace(item(1), authority="owner"))
        self.assertEqual(["delivery-1"], [row["delivery"] for row in
                                          (await self.bridge.catch_up("profile", "device", []))["missed"]])

    async def test_a_second_check_in_too_soon_reads_nothing(self):
        await self.bridge.remember_missed(item())
        await self.bridge.catch_up("profile", "device", [])
        self.assertEqual({"retry_after": catchup.MIN_CHECK_IN_SECONDS},
                         await self.bridge.catch_up("profile", "device", []))

    async def test_home_assistant_raises_and_clears_the_repair_notice(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_check_in_overdue = lambda _p, _d, active: reports.append(active)
        await self.bridge.catch_up("profile", "device", [], interval_seconds=900)
        self.bridge.refresh_check_in_issues()
        self.assertEqual([], reports)
        self.now += 7201
        self.bridge.refresh_check_in_issues()
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True], reports)
        await self.bridge.catch_up("profile", "device", [])
        self.assertEqual([True, False], reports)

    async def channel_report(self, state):
        self.now += 60
        await self.bridge.catch_up("profile", "device", [], channel_state=state)

    async def test_a_blocked_alarm_channel_raises_and_clears_a_repair(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_alarm_channel_blocked = lambda _p, _d, active: reports.append(active)
        await self.channel_report("blocked")
        await self.channel_report("blocked")
        self.assertEqual([True], reports)
        await self.channel_report("ok")
        await self.channel_report("ok")
        self.assertEqual([True, False], reports)

    async def test_a_phone_that_reports_nothing_changes_nothing(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_alarm_channel_blocked = lambda _p, _d, active: reports.append(active)
        await self.channel_report("blocked")
        await self.channel_report(None)
        self.assertEqual([True], reports)

    async def test_a_healthy_first_report_raises_nothing(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_alarm_channel_blocked = lambda _p, _d, active: reports.append(active)
        await self.channel_report("ok")
        self.assertEqual([], reports)

    async def test_a_removed_phone_loses_its_channel_repair(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_alarm_channel_blocked = lambda _p, _d, active: reports.append(active)
        await self.channel_report("blocked")
        self.record["status"] = "revoked"
        self.bridge.refresh_check_in_issues()
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True, False], reports)

    async def test_a_rate_limited_check_in_does_not_change_the_repair(self):
        self.manager.devices.data = {"devices": {"device": self.record}}
        reports = []
        self.bridge._report_alarm_channel_blocked = lambda _p, _d, active: reports.append(active)
        await self.bridge.catch_up("profile", "device", [])
        result = await self.bridge.catch_up("profile", "device", [], channel_state="blocked")
        self.assertIn("retry_after", result)
        self.assertEqual([], reports)

    async def precision_report(self, value):
        self.now += 60
        await self.bridge.catch_up("profile", "device", [], location_precision=value)

    def precision_setup(self, rules=("rule",)):
        self.manager.devices.data = {"devices": {"device": self.record}}
        self.rules = list(rules)
        self.bridge._location_precision_rule_ids = lambda _record: list(self.rules)
        reports = []
        self.bridge._report_location_approximate = lambda _p, _d, active: reports.append(active)
        return reports

    async def test_approximate_location_raises_and_clears_a_repair(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")
        await self.precision_report("approximate")
        self.assertEqual([True], reports)
        self.assertEqual({("profile", "device")}, self.bridge.location_approximate)
        await self.precision_report("precise")
        await self.precision_report("precise")
        self.assertEqual([True, False], reports)
        self.assertEqual(set(), self.bridge.location_approximate)

    async def test_a_phone_with_no_departure_rule_gets_no_repair(self):
        reports = self.precision_setup(rules=())
        await self.precision_report("approximate")
        self.assertEqual([], reports)

    async def test_the_repair_clears_when_no_rule_depends_on_the_phone(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")
        self.rules.clear()
        self.bridge.refresh_check_in_issues()
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True, False], reports)
        # The phone is still approximate, so a new rule brings the notice back.
        self.rules.append("new-rule")
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True, False, True], reports)

    async def test_an_old_app_changes_no_precision_state(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")
        await self.precision_report(None)
        self.assertEqual([True], reports)
        self.assertEqual({("profile", "device")}, self.bridge.location_approximate)

    async def test_location_turned_off_clears_the_precision_notice(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")
        await self.precision_report("unavailable")
        self.assertEqual([True, False], reports)

    async def test_a_removed_phone_loses_its_precision_repair(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")
        self.record["status"] = "revoked"
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True, False], reports)
        self.assertEqual(set(), self.bridge.location_approximate)

    async def test_a_failed_rule_lookup_keeps_the_notice(self):
        reports = self.precision_setup()
        await self.precision_report("approximate")

        def broken(_record):
            raise RuntimeError("storage busy")

        self.bridge._location_precision_rule_ids = broken
        self.bridge.refresh_check_in_issues()
        self.assertEqual([True], reports)

    async def test_a_rate_limited_check_in_does_not_change_precision(self):
        reports = self.precision_setup()
        await self.bridge.catch_up("profile", "device", [])
        result = await self.bridge.catch_up("profile", "device", [], location_precision="approximate")
        self.assertIn("retry_after", result)
        self.assertEqual([], reports)
        self.assertEqual(set(), self.bridge.location_approximate)

    async def test_the_precision_repair_names_the_phone_and_clears(self):
        import sys
        import types as module_types
        calls = []
        registry = module_types.ModuleType("homeassistant.helpers.issue_registry")
        registry.IssueSeverity = SimpleNamespace(WARNING="warning")
        registry.async_create_issue = lambda _h, domain, issue, **kw: calls.append(("create", domain, issue, kw))
        registry.async_delete_issue = lambda _h, domain, issue: calls.append(("delete", domain, issue, {}))
        helpers = module_types.ModuleType("homeassistant.helpers")
        helpers.issue_registry = registry
        saved = {name: sys.modules.get(name) for name in (
            "homeassistant", "homeassistant.helpers", "homeassistant.helpers.issue_registry")}
        sys.modules.update({
            "homeassistant": module_types.ModuleType("homeassistant"),
            "homeassistant.helpers": helpers,
            "homeassistant.helpers.issue_registry": registry,
        })

        def restore():
            for name, module in saved.items():
                if module is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = module

        self.addCleanup(restore)
        self.record["device_name"] = "Maria phone"
        self.manager.devices.data = {"devices": {"device": self.record}}
        self.bridge._location_precision_rule_ids = lambda _record: ["rule"]
        await self.precision_report("approximate")
        await self.precision_report("precise")
        self.assertEqual(["create", "delete"], [call[0] for call in calls])
        self.assertEqual(calls[0][2], calls[1][2])
        self.assertTrue(calls[0][2].startswith("native_location_approximate_"))
        self.assertEqual("native_location_approximate", calls[0][3]["translation_key"])
        self.assertEqual({"device": "Maria phone"}, calls[0][3]["translation_placeholders"])

    async def test_the_repair_names_the_phone_and_clears(self):
        import sys
        import types as module_types
        calls = []
        registry = module_types.ModuleType("homeassistant.helpers.issue_registry")
        registry.IssueSeverity = SimpleNamespace(WARNING="warning")
        registry.async_create_issue = lambda _h, domain, issue, **kw: calls.append(("create", domain, issue, kw))
        registry.async_delete_issue = lambda _h, domain, issue: calls.append(("delete", domain, issue, {}))
        helpers = module_types.ModuleType("homeassistant.helpers")
        helpers.issue_registry = registry
        saved = {name: sys.modules.get(name) for name in (
            "homeassistant", "homeassistant.helpers", "homeassistant.helpers.issue_registry")}
        sys.modules.update({
            "homeassistant": module_types.ModuleType("homeassistant"),
            "homeassistant.helpers": helpers,
            "homeassistant.helpers.issue_registry": registry,
        })
        def restore():
            for name, module in saved.items():
                if module is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = module
        self.addCleanup(restore)
        self.record["device_name"] = "Maria phone"
        self.manager.devices.data = {"devices": {"device": self.record}}
        await self.channel_report("blocked")
        await self.channel_report("ok")
        self.assertEqual(["create", "delete"], [call[0] for call in calls])
        self.assertEqual(calls[0][2], calls[1][2])
        self.assertTrue(calls[0][2].startswith("native_alarm_channel_blocked_"))
        self.assertEqual("native_alarm_channel_blocked", calls[0][3]["translation_key"])
        self.assertEqual({"device": "Maria phone"}, calls[0][3]["translation_placeholders"])

    async def test_a_normal_arrival_home_is_not_reported_as_an_alarm(self):
        self.incident = None
        await self.bridge.remember_missed(item(1, critical=True, event="entry_delay_started", episode="arrival"))
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(["cleared"], [row["state"] for row in result["missed"]])

    async def test_an_entry_delay_that_became_an_alarm_is_still_an_alarm(self):
        self.incident = None
        await self.bridge.remember_missed(item(1, critical=True, event="entry_delay_started", episode="break-in"))
        await self.bridge.remember_missed(item(2, critical=True, event="alarm_triggered", episode="break-in"))
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(["ended", "ended"], [row["state"] for row in result["missed"]])

    def collecting(self):
        self.record["delivery_features"]["features"] = sorted(delivery.DELIVERY_FEATURES)
        # Previews off: the full alert still arrives, from memory only.
        self.manager.storage.data["notifications"]["history"]["store_message_preview"] = False

    def fresh(self, number, **changes):
        created = datetime.fromtimestamp(self.now - 600, timezone.utc).isoformat()
        value = item(number, event="alarm_armed", created_at=created, actions=[{"id": "disarm"}], **changes)
        return replace(value, authority=self.bridge.delivery_authority(value.profile, value.device))

    async def recovery_fixture(self, *, interval=900, cloud_enabled=True):
        self.collecting()
        self.manager.devices.data = {"devices": {"device": self.record}}
        self.bridge.delivery_authority = lambda *_: "recovery-authority"
        store = self.bridge.catchup_store
        await store.checked_in("profile", "device", interval)
        ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), AsyncMock(), lambda: self.now)
        relay = AsyncMock(return_value={"status": "accepted_by_fcm"})
        self.bridge.coordinator = delivery.DirectFirstDelivery(
            ledger, lambda _: None, relay, lambda value: (cloud_enabled and self.bridge.relevant(value), 1),
            clock=lambda: self.now, features=self.bridge.delivery_features,
        )
        return store, ledger, relay

    async def test_overdue_phone_gets_one_real_alert_then_collects_the_rest(self):
        store, ledger, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        await self.bridge.remember_missed(self.fresh(2))
        await self.bridge._recover_overdue_check_ins()
        relay.assert_not_awaited()

        self.now += 1800
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()
        alert, kind, _ = relay.await_args.args
        self.assertEqual(("delivery-2", "content"), (alert.delivery, kind))
        self.assertEqual(self.fresh(2).payload["message"], alert.payload["message"])
        self.assertFalse(ledger.recovery_available("profile", "device", store.last_check_in("profile", "device")))
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()

        response = await self.bridge.catch_up("profile", "device", ["delivery-2"])
        self.assertEqual(["delivery-1"], [row["delivery"] for row in response["missed"]])
        await self.bridge.remember_missed(self.fresh(3))
        self.now += 1800
        await self.bridge._recover_overdue_check_ins()
        self.assertEqual(2, relay.await_count)
        self.assertEqual("delivery-3", relay.await_args.args[0].delivery)

    async def test_overdue_recovery_skips_an_alert_already_sent_by_push(self):
        store, ledger, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        await self.bridge.remember_missed(self.fresh(2))
        # The newest was pushed when it happened; repeating it would duplicate it.
        self.assertTrue(await ledger.reserve(self.fresh(2), "content"))
        self.now += 1800
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()
        self.assertEqual("delivery-1", relay.await_args.args[0].delivery)

    async def test_hourly_phone_can_recover_an_alert_waiting_since_its_last_check_in(self):
        _, _, relay = await self.recovery_fixture(interval=3600)
        self.now += 1
        created_at = datetime.fromtimestamp(self.now, timezone.utc).isoformat()
        value = replace(item(event="alarm_armed", created_at=created_at), authority="recovery-authority")
        await self.bridge.remember_missed(value)

        self.now += 2 * 3600 + bridge_module.CHECK_IN_WATCH_SECONDS + 25
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()
        sent = relay.await_args.args[0]
        self.assertEqual("delivery-1", sent.delivery)
        self.assertEqual("silent", delivery._native_envelope(sent)["presentation"]["behavior"])

    async def test_check_in_during_cloud_reservation_cancels_the_recovery(self):
        store, ledger, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        self.now += 1800

        async def phone_connects(_):
            await store.checked_in("profile", "device")

        ledger.save.side_effect = phone_connects
        await self.bridge._recover_overdue_check_ins()
        relay.assert_not_awaited()
        self.assertEqual({}, ledger.data["attempts"])
        self.assertEqual(1, len(store.rows("profile", "device", self.bridge._missed_owner(self.record))))

    async def test_failed_check_in_during_reservation_leaves_the_push_available(self):
        store, ledger, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        self.now += 1800

        async def phone_connects(_):
            ledger.save.side_effect = None
            self.assertEqual(0, store.retry_after("profile", "device"))

        ledger.save.side_effect = phone_connects
        await self.bridge._recover_overdue_check_ins()
        relay.assert_not_awaited()
        self.now += catchup.MIN_CHECK_IN_SECONDS
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()
        self.assertEqual("delivery-1", relay.await_args.args[0].delivery)

    async def test_a_recovery_with_unknown_provider_outcome_is_not_replayed(self):
        _, _, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        self.now += 1800
        relay.side_effect = OSError("provider response lost")
        await self.bridge._recover_overdue_check_ins()
        await self.bridge.remember_missed(self.fresh(2))
        await self.bridge._recover_overdue_check_ins()
        relay.assert_awaited_once()

    async def test_restart_recovers_a_pending_alert_using_only_permitted_text(self):
        store, _, relay = await self.recovery_fixture()
        await self.bridge.remember_missed(self.fresh(1))
        self.now += 1800
        restarted = bridge_module.NativeDeliveryBridge(self.manager)
        restarted.coordinator = self.bridge.coordinator
        restarted.delivery_authority = self.bridge.delivery_authority
        restarted.catchup_store = catchup.MissedAlertStore(store.data, store.save, lambda: self.now)

        await restarted._recover_overdue_check_ins()

        relay.assert_awaited_once()
        notice = relay.await_args.args[0]
        self.assertEqual("delivery-1", notice.delivery)
        self.assertEqual("Open RUBISE for a pending alert.", notice.payload["message"])
        self.assertNotIn("Opened at night", repr(notice.payload))
        self.assertNotIn("actions", delivery._native_envelope(notice))

    async def test_recovery_requires_fresh_content_and_cloud_consent(self):
        _, _, relay = await self.recovery_fixture(cloud_enabled=False)
        self.now += 1800
        await self.bridge.remember_missed(self.fresh(1))
        await self.bridge._recover_overdue_check_ins()
        relay.assert_not_awaited()

        self.bridge.coordinator.policy = lambda _: (True, 1)
        self.now += catchup.RETENTION
        await self.bridge._recover_overdue_check_ins()
        relay.assert_not_awaited()

    async def test_a_collecting_app_gets_a_routine_alert_in_full_at_its_next_contact(self):
        self.collecting()
        await self.bridge.remember_missed(self.fresh(1))
        result = await self.bridge.catch_up("profile", "device", [])
        [row] = result["missed"]
        self.assertEqual(("delivery-1", "new"), (row["delivery"], row["state"]))
        self.assertEqual("Front door", row["envelope"]["title"])
        self.assertEqual([{"id": "disarm"}], row["envelope"]["actions"])
        # Nothing about the alert's text was written to disk.
        self.assertIsNone(self.bridge.catchup_store.data["devices"][
            delivery.opaque_key("profile", "device")]["rows"][0]["title"])
        # Once the phone confirms it, it is gone from memory and storage.
        self.now += 30
        result = await self.bridge.catch_up("profile", "device", ["delivery-1"])
        self.assertEqual([], result["missed"])
        self.assertEqual({}, self.bridge.routine_deliveries)

    async def test_a_routine_alert_still_in_its_window_arrives_in_full(self):
        self.collecting()
        self.bridge.delivery_authority = lambda *_: "authority"
        value = replace(self.fresh(1), authority="authority")
        self.bridge.coordinator = SimpleNamespace(
            pending={"key": self.pending(value)}, confirm_receipt=lambda **_: False)
        [row] = (await self.bridge.catch_up("profile", "device", []))["missed"]
        self.assertEqual(("new", "Opened at night"), (row["state"], row["envelope"]["body"]))

    async def test_an_old_app_or_an_old_alert_still_arrives_quietly(self):
        await self.bridge.remember_missed(self.fresh(1))
        self.collecting()
        await self.bridge.remember_missed(item(2, event="alarm_armed"))  # created long ago
        rows = (await self.bridge.catch_up("profile", "device", []))["missed"]
        self.assertEqual([("delivery-1", "past"), ("delivery-2", "past")],
                         [(row["delivery"], row["state"]) for row in rows])
        self.assertTrue(all("envelope" not in row for row in rows))

    async def test_a_restart_or_a_new_owner_drops_the_waiting_alert_text(self):
        self.collecting()
        await self.bridge.remember_missed(self.fresh(1))
        self.record["assigned_user_id"] = "someone-else"
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])
        self.assertEqual({}, self.bridge.routine_deliveries)

    async def test_late_receipt_erases_waiting_text_without_another_check_in(self):
        self.collecting()
        await self.bridge.remember_missed(self.fresh(1))
        await self.bridge.remember_missed(self.fresh(2))
        await self.bridge.forget_missed("profile", "device", "delivery-1")
        self.assertEqual({"delivery-2"}, self.bridge.routine_deliveries[("profile", "device")].keys())

    async def test_prune_erases_waiting_text_on_expiry_and_device_revocation(self):
        self.collecting()
        self.manager.devices.data = {"devices": {"device": self.record}}
        await self.bridge.remember_missed(self.fresh(1))
        self.now += catchup.RETENTION
        await self.bridge.remember_missed(self.fresh(2))
        await self.bridge._prune_missed()
        self.assertEqual({"delivery-2"}, self.bridge.routine_deliveries[("profile", "device")].keys())
        self.record["status"] = "revoked"
        await self.bridge._prune_missed()
        self.assertEqual({}, self.bridge.routine_deliveries)
        self.assertEqual({}, self.bridge.catchup_store.data["devices"])

    async def test_alarms_and_duress_never_travel_as_routine_alerts(self):
        self.collecting()
        await self.bridge.remember_missed(item(1, critical=True, event="alarm_triggered", episode="old"))
        await self.bridge.remember_missed(self.fresh(2, privacy={"classification": "duress"}))
        self.assertEqual({}, self.bridge.routine_deliveries)

    async def test_a_missed_reminder_of_an_alarm_this_phone_had_is_cleared_quietly(self):
        # The phone got the alarm and disarmed it; only a late reminder was missed.
        self.incident = None
        ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), AsyncMock(), lambda: self.now)
        self.bridge.coordinator = SimpleNamespace(pending={}, ledger=ledger, confirm_receipt=lambda **_: False)
        await ledger.episode_delivered(item(1, critical=True, event="alarm_triggered", episode="told"))
        await self.bridge.remember_missed(
            item(2, critical=True, event="alarm_still_triggered_reminder", episode="told"))
        await self.bridge.remember_missed(
            item(3, critical=True, event="alarm_still_triggered_reminder", episode="never-told"))
        result = await self.bridge.catch_up("profile", "device", [])
        states = {row["incident"]: row["state"] for row in result["missed"]}
        self.assertEqual({"told": "cleared", "never-told": "ended"}, states)

    async def test_a_running_entry_delay_still_alerts(self):
        await self.bridge.remember_missed(item(1, critical=True, event="entry_delay_started", episode=self.incident))
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(["active"], [row["state"] for row in result["missed"]])

    async def test_a_late_receipt_removes_the_alert_from_the_missed_list(self):
        await self.bridge.remember_missed(item(1, critical=True, event="alarm_triggered", episode="old"))
        await self.bridge.forget_missed("profile", "device", "delivery-1")
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_a_check_in_counts_as_activity_about_twice_a_day(self):
        calls = []
        async def record(profile, ha_user, *, operation):
            calls.append((profile, ha_user, operation))
        self.record["ha_user_id"] = "ha-user"
        self.manager.devices.async_record_trusted_activity = record
        self.manager.devices.registration_settings = lambda: {"inactive_days": 10}
        await self.bridge.catch_up("profile", "device", [])
        self.now += 3600
        await self.bridge.catch_up("profile", "device", [])
        self.assertEqual([("profile", "ha-user", "notification_check_in")], calls)
        self.now += 43200
        await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(2, len(calls))

    async def test_the_shortest_retirement_window_is_still_renewed_in_time(self):
        calls = []
        async def record(*_args, **_kwargs):
            calls.append(1)
        self.record["ha_user_id"] = "ha-user"
        self.manager.devices.async_record_trusted_activity = record
        self.manager.devices.registration_settings = lambda: {"inactive_days": 1}
        await self.bridge.catch_up("profile", "device", [])
        self.now += 43200
        await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(2, len(calls))

    async def test_failing_to_record_activity_does_not_fail_the_check_in(self):
        self.record["ha_user_id"] = "ha-user"
        self.manager.devices.async_record_trusted_activity = AsyncMock(side_effect=OSError("disk"))
        self.assertEqual([], (await self.bridge.catch_up("profile", "device", []))["missed"])

    async def test_a_revoked_phone_cannot_check_in(self):
        self.record["status"] = "revoked"
        with self.assertRaises(protocol.MobileProtocolError):
            await self.bridge.catch_up("profile", "device", [])


class CoordinatorMissedTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1_800_000_000.0
        self.missed = []
        self.ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), AsyncMock(), lambda: self.now)

    async def run_delivery(self, value, **behavior):
        async def missed(row):
            self.missed.append(row.delivery)
        manager = delivery.DirectFirstDelivery(
            self.ledger, lambda _: behavior.get("generation"), AsyncMock(return_value={"status": "accepted_by_fcm"}),
            lambda _: (True, 1), clock=lambda: self.now, ack_seconds=.001, grace_seconds=0, missed=missed)
        waits = []
        async def expire(pending, seconds):
            waits.append(seconds)
            if behavior.get("acknowledge"):
                pending.acknowledged.set()
                return True
            if behavior.get("supersede"):
                pending.superseded = True
            return False
        manager._wait = expire
        await manager._persist_and_run(delivery.Pending(value, asyncio.Event(), persisted=True))
        await manager.close()

    async def test_an_unconfirmed_delivery_is_kept(self):
        await self.run_delivery(item())
        self.assertEqual(["delivery-1"], self.missed)

    async def test_a_confirmed_delivery_is_not(self):
        await self.run_delivery(item(), generation="connection", acknowledge=True)
        self.assertEqual([], self.missed)

    async def submitted(self, *values):
        kept = []
        async def missed(row):
            kept.append(row.delivery)
        manager = delivery.DirectFirstDelivery(
            self.ledger, lambda _: None, AsyncMock(return_value={"status": "accepted_by_fcm"}),
            lambda _: (True, 1), clock=lambda: self.now, ack_seconds=.001, grace_seconds=0, missed=missed)
        results = [manager.submit(value) for value in values]
        await asyncio.sleep(.02)
        return manager, kept, results

    async def test_an_alarm_that_ends_in_its_window_is_still_kept(self):
        alarm = item(1, critical=True, event="alarm_triggered", episode="incident")
        clear = replace(item(2, event="incident_resolved", critical=False, episode="incident", resolve=True))
        manager, kept, _ = await self.submitted(alarm, clear)
        self.assertEqual(["delivery-1"], kept)
        await manager.close()

    async def test_a_reminder_replacing_an_alarm_is_not_a_missed_alarm(self):
        first = item(1, critical=True, event="alarm_triggered", episode="incident")
        second = item(2, critical=True, event="alarm_still_active", episode="incident")
        manager, kept, _ = await self.submitted(first, second)
        self.assertEqual([], kept)
        self.assertFalse(manager.pending[("profile", "device", "delivery-2")].superseded)
        await manager.close()

    async def test_a_routine_alert_cannot_cancel_a_pending_alarm(self):
        alarm = item(1, critical=True, event="alarm_triggered", episode="incident")
        routine = item(2, event="sensor_alert", episode="incident")
        manager, _, _ = await self.submitted(alarm, routine)
        self.assertFalse(manager.pending[("profile", "device", "delivery-1")].superseded)
        await manager.close()

    async def test_a_refused_replacement_leaves_the_older_alert_running(self):
        alarm = item(1, critical=True, event="alarm_triggered", episode="incident")
        manager, _, _ = await self.submitted(alarm)
        manager.closed = True
        result = manager.submit(item(2, critical=True, event="alarm_still_active", episode="incident"))
        manager.closed = False
        self.assertEqual("delivery_busy", result["status"])
        self.assertFalse(manager.pending[("profile", "device", "delivery-1")].superseded)
        await manager.close()

    async def test_a_blocked_alarm_is_kept_but_a_blocked_routine_alert_is_not(self):
        async def blocked(value):
            kept = []
            async def missed(row):
                kept.append(row.delivery)
            manager = delivery.DirectFirstDelivery(
                self.ledger, lambda _: None, AsyncMock(), lambda _: (True, 1), clock=lambda: self.now,
                ack_seconds=.001, grace_seconds=0, missed=missed)
            async def wait(pending, _seconds):
                pending.device_suppressed = True
                pending.acknowledged.set()
                return True
            manager._wait = wait
            await manager._persist_and_run(delivery.Pending(value, asyncio.Event(), persisted=True))
            await manager.close()
            return kept
        self.assertEqual(["delivery-1"], await blocked(item(1, critical=True, episode="incident")))
        self.assertEqual([], await blocked(item(2)))

    async def test_a_replaced_delivery_is_not(self):
        await self.run_delivery(item(), supersede=True)
        self.assertEqual([], self.missed)


class RestartRecoveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_expired_rows_are_offered_for_recovery(self):
        now = 1_800_000_000.0
        box = outbox_module.DeliveryOutbox({"version": 1, "pending": {}}, AsyncMock(), lambda: now)
        value = item(now=now)
        await box.retain(value)
        self.assertEqual([], box.expired())
        box.clock = lambda: now + 91
        self.assertEqual(["delivery-1"], [row.delivery for row in box.expired()])
        self.assertEqual([], box.restore())


if __name__ == "__main__":
    unittest.main()
