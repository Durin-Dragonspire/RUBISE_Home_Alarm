"""Alarm exits clear their notifications, and updates keep their order (2.1, 2.3, 2.13)."""
from __future__ import annotations

import asyncio
from dataclasses import replace
from importlib import import_module
import types
import unittest
from unittest.mock import AsyncMock, patch

from tests.test_duress_notification_safety import ORIGIN, PHONE, RESPONDER, _fixture, _trigger
from tests.test_entry_delay_reminders import _alarm, _FakeHass, _pending_alarm, alarm_module
from tests.test_mobile_delivery_catchup import bridge_module, catchup, delivery, item
from tests.test_sos_refinement import notifications

targets = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_targets")
transport_package = notifications.__name__.rsplit(".", 1)[0]


def _state_events(alarm):
    return [data for name, data in alarm.hass.bus.events if name == "home_alarm_state_changed"]


class EveryAlarmExitNamesItsIncident(unittest.IsolatedAsyncioTestCase):
    """2.1: the exit event carries the incident, and the incident really ends."""

    async def test_a_cancelled_entry_delay_reports_the_incident_it_ended(self):
        for attempt in ("before_timers", "after_timers"):
            with self.subTest(attempt=attempt):
                alarm = _pending_alarm()
                calls = []
                def eligible(events):
                    calls.append(1)
                    return [] if attempt == "before_timers" or len(calls) > 1 else events
                alarm._eligible_alarm_trigger_events = eligible
                await alarm._trigger_locked([{"sensor": "Door", "sensor_id": "front_door"}])
                self.assertEqual("armed_home", alarm._state)
                self.assertEqual("entry_test", _state_events(alarm)[-1]["alarm_incident_id"])
                self.assertIsNone(alarm._alarm_incident_id)
                self.assertIsNone(alarm._entry_delay_notification_id)

    async def test_auto_reset_reports_the_incident_and_ends_it(self):
        alarm = _alarm()
        alarm._alarm_incident_id = "alarm_old"
        alarm._phase = "triggered"
        await alarm._set_state("armed_home", "armed")
        self.assertEqual("alarm_old", _state_events(alarm)[-1]["alarm_incident_id"])
        self.assertIsNone(alarm._alarm_incident_id)

    async def test_entry_delay_becoming_an_alarm_keeps_the_incident(self):
        alarm = _pending_alarm()
        await alarm._set_state(alarm_module.STATE_TRIGGERED, "triggered")
        self.assertEqual("entry_test", alarm._alarm_incident_id)

    async def test_a_new_alarm_after_auto_reset_is_a_new_incident(self):
        alarm = _pending_alarm()
        alarm._state = alarm_module.STATE_TRIGGERED
        alarm._alarm_incident_id = "alarm_old"
        await alarm._set_state("armed_home", "armed")
        alarm._eligible_alarm_trigger_events = lambda events: events
        await alarm._trigger_locked([{"sensor": "Door", "sensor_id": "front_door"}])
        self.assertEqual(alarm_module.STATE_TRIGGERED, alarm._state)
        self.assertNotEqual("alarm_old", alarm._alarm_incident_id)
        self.assertTrue(alarm._alarm_incident_id)


class ExitClearsNotifications(unittest.IsolatedAsyncioTestCase):
    """2.1: the notification manager acts on every exit, and only on exits."""

    def manager(self):
        storage = types.SimpleNamespace(data={"modes": {}, "notifications": {}})
        manager = notifications.HomeAlarmNotificationManager(_FakeHass(), storage)
        manager._stop_all_escalations = AsyncMock()
        return manager

    async def run_event(self, old, new, incident):
        manager = self.manager()
        event = types.SimpleNamespace(context=None, data={
            "old_state": old, "new_state": new, "alarm_incident_id": incident})
        with patch.object(notifications, "async_clear_actionable_incident_notifications",
                          new=AsyncMock()) as clear, \
                patch.object(notifications, "async_send_notification", new=AsyncMock()) as send:
            await manager._on_state_changed(event)
        return manager, clear, send

    async def test_every_exit_clears_and_stops_repeats(self):
        for old, new in (("pending", "armed_home"), ("triggered", "armed_away"),
                         ("triggered", "disarmed"), ("pending", "disarmed"), ("triggered", "arming")):
            with self.subTest(old=old, new=new):
                manager, clear, _ = await self.run_event(old, new, "incident-1")
                clear.assert_awaited_once()
                self.assertEqual("alarm", clear.await_args.kwargs["kind"])
                self.assertEqual("incident-1", clear.await_args.kwargs["incident_id"])
                manager._stop_all_escalations.assert_awaited_once_with(clear_runtime=True)

    async def test_an_entry_delay_becoming_an_alarm_is_not_an_exit(self):
        manager, clear, _ = await self.run_event("pending", "triggered", "incident-1")
        clear.assert_not_awaited()
        manager._stop_all_escalations.assert_not_awaited()

    async def test_plain_arming_clears_nothing(self):
        for old in ("disarmed", "arming"):
            _manager, clear, send = await self.run_event(old, "armed_home", None)
            clear.assert_not_awaited()
            self.assertEqual("alarm_armed", send.await_args.args[2])

    async def test_an_exit_with_no_incident_cannot_wipe_other_alerts(self):
        _manager, clear, _ = await self.run_event("pending", "armed_home", None)
        clear.assert_not_awaited()

    async def test_auto_reset_still_announces_armed(self):
        _manager, _clear, send = await self.run_event("triggered", "armed_home", "incident-1")
        self.assertEqual("alarm_armed", send.await_args.args[2])

    async def test_disarm_keeps_its_announcement(self):
        _manager, _clear, send = await self.run_event("triggered", "disarmed", "incident-1")
        self.assertEqual("alarm_disarmed", send.await_args.args[2])


class ClearsAreExemptFromLimits(unittest.IsolatedAsyncioTestCase):
    """2.3: a clear gets through when routine traffic has filled the queue."""

    async def asyncSetUp(self):
        self.now = 1_800_000_000.0
        ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), AsyncMock(), lambda: self.now)
        self.cloud_calls = []
        async def cloud(pending_item, kind, attempt):
            self.cloud_calls.append((pending_item.delivery, kind))
            return {"status": "accepted"}
        self.manager = delivery.DirectFirstDelivery(
            ledger, lambda _item: None, cloud, lambda _item: (True, 1), clock=lambda: self.now,
            ack_seconds=.001, grace_seconds=0, features=lambda _item: frozenset(delivery.DELIVERY_FEATURES))

    async def asyncTearDown(self):
        await self.manager.close()

    def resolve(self, number=900):
        return replace(item(number, event="incident_resolved", resolve=True, episode=None),
                       episode="incident-1", expires_at=self.now + 600)

    def fill(self):
        limit = delivery.MAX_PENDING - delivery.CRITICAL_RESERVE
        for number in range(limit):
            routine = replace(item(number), expires_at=self.now + 90)
            self.assertTrue(self.manager.submit(routine)["accepted"])

    async def test_a_full_routine_queue_does_not_refuse_a_clear(self):
        self.fill()
        self.assertFalse(self.manager.submit(replace(item(800), expires_at=self.now + 90))["accepted"])
        self.assertTrue(self.manager.submit(self.resolve())["accepted"])

    async def test_a_clear_reaches_the_phone_during_an_offline_backoff(self):
        key = delivery.opaque_key("profile", "device")
        self.manager.ledger.data["devices"][key] = {
            "next_wake_at": self.now + 3600, "backoff": 3, "wake_unconfirmed": True,
            "expires_at": self.now + 86400}
        value = self.resolve()
        self.manager.submit(value)
        for _ in range(10):
            await asyncio.sleep(.002)
        self.assertIn((value.delivery, "content"), self.cloud_calls)


class VisibleAlertReconcile(unittest.IsolatedAsyncioTestCase):
    """2.3: only an alert whose incident has certainly ended is removed."""

    ALARM = "rubise_incident_alarm_incident-old"
    SOS = "rubise_incident_sos_sos-old"

    def setUp(self):
        self.now = 1_800_000_000.0
        self.record = {"profile_id": "profile", "device_id": "device", "status": "active",
                       "assigned_user_id": "user", "security_epoch": 1, "app_version": "2.0",
                       "delivery_features": {"app_version": "2.0", "features": ["notification_catchup_v1"]}}
        self.runtime = {"sos_active": False, "sos_incident_id": None}
        self.alarm = types.SimpleNamespace(alarm_state="armed_home")
        self.incident = None
        self.manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(), _revision=7, alarm=self.alarm,
            storage=types.SimpleNamespace(
                data={"notifications": {"history": {"store_message_preview": True}}},
                get_sos_runtime=lambda: self.runtime),
            devices=types.SimpleNamespace(get_by_profile=lambda _: self.record),
            _current_incident_identity=lambda: (
                self.incident,
                self.runtime.get("sos_incident_id") if self.runtime.get("sos_active") else None,
                None))
        self.bridge = bridge_module.NativeDeliveryBridge(self.manager)
        self.bridge.catchup_store = catchup.MissedAlertStore(None, AsyncMock(), lambda: self.now)

    async def ended(self, *visible):
        self.now += 60
        return (await self.bridge.catch_up("profile", "device", [], visible_incidents=list(visible))).get(
            "ended_incidents")

    async def test_an_old_app_gets_the_same_response_as_before(self):
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertNotIn("ended_incidents", result)
        self.assertNotIn("checked_at", result)

    async def test_ended_alerts_are_named(self):
        self.assertEqual([self.ALARM, self.SOS], await self.ended(self.ALARM, self.SOS))

    async def test_the_answer_says_when_it_was_true(self):
        result = await self.bridge.catch_up("profile", "device", [], visible_incidents=[self.ALARM])
        self.assertIn("checked_at", result)

    async def test_nothing_is_cleared_while_the_alarm_is_running(self):
        for state in ("triggered", "pending"):
            with self.subTest(state=state):
                self.alarm.alarm_state = state
                self.incident = "incident-new"
                self.assertEqual([], await self.ended(self.ALARM))

    async def test_a_running_alarm_with_a_new_identity_keeps_its_old_alert(self):
        # A legacy restart gives a running alarm a new ID; its alert must survive.
        self.alarm.alarm_state = "triggered"
        self.incident = "alarm_minted_on_restart"
        self.assertEqual([], await self.ended("rubise_incident_alarm_alarm_before_restart"))

    async def test_an_unknown_alarm_state_clears_nothing(self):
        for state in (None, "", "unavailable", "unknown"):
            with self.subTest(state=state):
                self.alarm.alarm_state = state
                self.assertEqual([], await self.ended(self.ALARM))
        self.manager.alarm = None
        self.assertEqual([], await self.ended(self.ALARM))

    async def test_the_active_sos_is_never_cleared(self):
        self.runtime = {"sos_active": True, "sos_incident_id": "sos-live"}
        self.assertEqual([], await self.ended("rubise_incident_sos_sos-live"))

    async def test_an_older_sos_clears_during_a_new_one(self):
        self.runtime = {"sos_active": True, "sos_incident_id": "sos-live"}
        self.assertEqual([self.SOS], await self.ended(self.SOS, "rubise_incident_sos_sos-live"))

    async def test_an_unreadable_sos_state_clears_no_sos_alert(self):
        def broken():
            raise ValueError("storage")
        self.manager.storage.get_sos_runtime = broken
        self.assertEqual([self.ALARM], await self.ended(self.SOS, self.ALARM))

    async def test_an_sos_flagged_active_without_an_id_clears_no_sos_alert(self):
        self.runtime = {"sos_active": True, "sos_incident_id": None}
        self.assertEqual([], await self.ended(self.SOS))

    async def test_only_incident_alerts_can_be_named(self):
        self.assertEqual([], await self.ended("rubise_missed_abc", "sensor-tag", "rubise_incident_other_1"))

    async def test_it_only_ever_repeats_what_the_phone_named(self):
        self.runtime = {"sos_active": True, "sos_incident_id": "sos-live"}
        result = await self.ended(self.ALARM)
        self.assertEqual([self.ALARM], result)
        self.assertNotIn("sos-live", repr(result))

    async def test_a_duplicate_name_is_answered_once(self):
        self.assertEqual([self.ALARM], await self.ended(self.ALARM, self.ALARM))

    async def test_being_told_to_wait_clears_nothing(self):
        await self.bridge.catch_up("profile", "device", [])
        result = await self.bridge.catch_up("profile", "device", [], visible_incidents=[self.ALARM])
        self.assertEqual({"retry_after": catchup.MIN_CHECK_IN_SECONDS}, result)

    async def test_a_clear_is_never_pushed_out_by_alarms(self):
        for number in range(1, 24):
            await self.bridge.remember_missed(item(number, critical=True, event="alarm_triggered",
                                                   episode=f"incident-{number}"))
        await self.bridge.remember_missed(item(50, event="incident_resolved", resolve=True))
        self.bridge.delivery_authority = lambda *_: "authority"
        pending = [delivery.Pending(replace(item(60 + n, critical=True, event="alarm_triggered", episode="x"),
                                            authority="authority"), asyncio.Event(), persisted=True)
                   for n in range(3)]
        self.bridge.coordinator = types.SimpleNamespace(
            pending=dict(enumerate(pending)), confirm_receipt=lambda **_: False)
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertIn("delivery-50", [row["delivery"] for row in result["missed"]])

    async def test_clears_never_push_out_a_running_alarm(self):
        self.incident = "incident-live"
        self.alarm.alarm_state = "triggered"
        for number in range(1, 25):
            await self.bridge.remember_missed(item(number, event="incident_resolved", resolve=True))
        self.bridge.delivery_authority = lambda *_: "authority"
        live = delivery.Pending(replace(item(60, critical=True, event="alarm_triggered", episode="incident-live"),
                                        authority="authority"), asyncio.Event(), persisted=True)
        self.bridge.coordinator = types.SimpleNamespace(pending={0: live}, confirm_receipt=lambda **_: False)
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertEqual(("delivery-60", "active"), (result["missed"][0]["delivery"], result["missed"][0]["state"]))
        self.assertEqual(24, len(result["missed"]))


class DuressClearStaysNeutral(unittest.IsolatedAsyncioTestCase):
    async def test_the_origin_phone_is_told_nothing_new_by_a_reconcile(self):
        f = _fixture()
        await _trigger(f, PHONE)
        sent_to_origin = [envelope for target, envelope in f.bridge.sent if target == ORIGIN]
        self.assertEqual([], sent_to_origin)
        incident = f.storage.get_sos_runtime()["sos_incident_id"]
        replacement = targets.native_incident_replacement_id("sos_triggered", incident)
        bridge = bridge_module.NativeDeliveryBridge(types.SimpleNamespace(
            alarm=types.SimpleNamespace(alarm_state="armed_home"), storage=f.storage))
        # A responder's live duress alert stays; the identity is never handed out.
        self.assertEqual([], bridge._ended_incidents([replacement]))
        self.assertEqual(["rubise_incident_sos_other"],
                         bridge._ended_incidents(["rubise_incident_sos_other"]))
        self.assertTrue(any(target == RESPONDER for target, _ in f.bridge.sent))


class IncidentRevisions(unittest.TestCase):
    """2.13: a monotonic revision orders updates made in the same second."""

    def envelope(self, event, **context):
        return targets.build_notification_envelope(
            notification_id="n", event_type=event, category="alarm", target_id="phone",
            target_type=targets.TARGET_RUBISE_NATIVE_APP, delivery_id="d", profile_id="profile",
            prepared={"title": "t", "message": "m", "effective_mode": "sound"},
            context={"incident_id": "incident-1", **context},
        )

    def test_incident_updates_carry_a_rising_revision(self):
        revisions = [self.envelope(event)["replacement_revision"] for event in (
            "entry_delay_started", "alarm_triggered", "alarm_still_triggered_reminder",
            "alarm_escalation", "sos_triggered", "sos_escalation", "duress_escalation")]
        self.assertEqual(sorted(set(revisions)), revisions)
        self.assertTrue(all(type(value) is int and value > 0 for value in revisions))

    def test_a_clear_is_newer_than_the_alert_before_it(self):
        alert = self.envelope("alarm_triggered")["replacement_revision"]
        payload = targets.build_native_resolve_payload(
            profile_id="profile", kind="alarm", incident_id="incident-1", title="t", body="b")
        self.assertGreater(payload["data"]["rubise_native_envelope"]["replacement_revision"], alert)

    def test_a_routine_result_cannot_outrank_the_alarm_it_mentions(self):
        for event in ("sos_action_acknowledge_accepted", "sos_action_clear_rejected",
                      "alarm_armed", "sensor_alert"):
            with self.subTest(event=event):
                self.assertNotIn("replacement_revision", self.envelope(event))

    def test_other_transports_do_not_get_a_revision(self):
        envelope = targets.build_notification_envelope(
            notification_id="n", event_type="alarm_triggered", category="alarm", target_id="c",
            target_type=targets.TARGET_MOBILE_APP, delivery_id="d",
            prepared={"title": "t", "message": "m"}, context={"incident_id": "incident-1"})
        self.assertNotIn("replacement_revision", envelope)

    def test_the_revision_rises_when_the_clock_goes_back(self):
        with patch.object(targets.time, "time", side_effect=[2000.0, 1000.0, 1000.0]):
            first = targets.next_replacement_revision()
            second = targets.next_replacement_revision()
            third = targets.next_replacement_revision()
        self.assertLess(first, second)
        self.assertLess(second, third)

    def test_the_shrunken_push_keeps_the_revision(self):
        transport = import_module(transport_package + ".mobile_cloud_transport")
        compact = transport.compact_critical_payload({"data": {"rubise_native_envelope": {
            "title": "t", "body": "b", "replacement_id": "r", "replacement_revision": 42}}})
        self.assertEqual(42, compact["data"]["rubise_native_envelope"]["replacement_revision"])

    def test_the_bridge_and_the_revision_agree_on_what_is_critical(self):
        self.assertLessEqual({"alarm_triggered", "sos_triggered", "entry_delay_started",
                              "duress_escalation"}, delivery.CRITICAL_EVENTS)
        self.assertEqual(targets.CRITICAL_EVENTS, delivery.CRITICAL_EVENTS)


class SosReminderModesAgree(unittest.TestCase):
    """Server and phone resolve an SOS reminder the same way."""

    def settings(self, usual, emergency, **event_modes):
        return {"notification_mode": usual, "event_modes": event_modes,
                "severity_modes": {"info": "silent", "warning": usual, "critical": "sound",
                                   "emergency": emergency}}

    def native(self, settings, presentation=None):
        return {"name": "phone", "service": "phone", "target_type": targets.TARGET_RUBISE_NATIVE_APP,
                "settings": {**settings, **({"alarm_presentation": presentation} if presentation else {})}}

    def prepare(self, device, *, event="sos_triggered", **context):
        return notifications._prepare_notification_delivery(
            "phone", device, event,
            {"severity": "emergency", "is_reminder": True, "incident_id": "s", **context},
            storage_data={"notifications": {}})

    def inputs(self, device, prepared, *, event="sos_triggered", override=None, **context):
        return notifications._native_intent_inputs(
            {}, device, event, {"severity": "emergency", "is_reminder": True, **context}, prepared, override)

    def test_the_louder_of_usual_and_urgency_wins_on_the_server(self):
        for usual, emergency, expected in (
                ("sound", "vibrate", "sound"), ("vibrate", "sound", "sound"), ("silent", "vibrate", "vibrate"),
                ("vibrate", "silent", "vibrate"), ("silent", "silent", "silent")):
            with self.subTest(usual=usual, emergency=emergency):
                device = self.native(self.settings(usual, emergency))
                self.assertEqual(expected, self.prepare(device)["effective_mode"])

    def test_the_phone_is_told_the_urgency_floor(self):
        device = self.native(self.settings("vibrate", "sound"))
        inputs = self.inputs(device, self.prepare(device))
        self.assertEqual("", inputs["slot"])
        self.assertEqual("sound", inputs["floor"])

    def test_a_silent_urgency_adds_no_floor(self):
        device = self.native(self.settings("vibrate", "silent"))
        self.assertEqual("", self.inputs(device, self.prepare(device))["floor"])

    def test_a_chosen_type_mode_is_left_alone(self):
        device = self.native(self.settings("sound", "sound", sos_triggered="silent"))
        prepared = self.prepare(device)
        self.assertEqual("silent", prepared["effective_mode"])
        self.assertEqual("", self.inputs(device, prepared)["floor"])

    def test_a_panels_alarm_sound_keeps_control(self):
        device = self.native(self.settings("vibrate", "sound"),
                             {"style": "notification", "sound": "silent"})
        self.assertEqual("", self.inputs(device, self.prepare(device))["floor"])

    def test_duress_is_never_raised(self):
        settings = self.settings("sound", "sound")
        device = self.native(settings)
        context = {"profile": "duress", "behavior": "silent_duress"}
        self.assertEqual("", self.inputs(device, {"delivery_context": {"severity": "emergency"}}, **context)["floor"])
        quiet = self.native(self.settings("silent", "vibrate"))
        prepared = self.prepare(quiet, **context)
        self.assertNotEqual("sound", prepared["effective_mode"])

    def test_the_first_sos_alert_is_unchanged(self):
        device = self.native(self.settings("sound", "vibrate"))
        prepared = notifications._prepare_notification_delivery(
            "phone", device, "sos_triggered", {"severity": "emergency", "incident_id": "s"},
            storage_data={"notifications": {}})
        self.assertEqual("vibrate", prepared["effective_mode"])
        inputs = notifications._native_intent_inputs(
            {}, device, "sos_triggered", {"severity": "emergency"}, prepared, None)
        self.assertEqual(("emergency", ""), (inputs["slot"], inputs["floor"]))

    def test_a_companion_phone_is_unchanged(self):
        device = {"name": "c", "service": "mobile_app_c", "target_type": targets.TARGET_MOBILE_APP,
                  "settings": self.settings("sound", "vibrate")}
        prepared = notifications._prepare_notification_delivery(
            "mobile_app_c", device, "sos_triggered",
            {"severity": "emergency", "is_reminder": True, "incident_id": "s"},
            storage_data={"notifications": {}})
        self.assertEqual("vibrate", prepared["effective_mode"])

    def test_an_alarm_reminder_is_unchanged(self):
        device = self.native(self.settings("vibrate", "sound"))
        prepared = notifications._prepare_notification_delivery(
            "phone", device, "alarm_triggered",
            {"severity": "critical", "is_reminder": True, "incident_id": "a"},
            storage_data={"notifications": {}})
        self.assertEqual("vibrate", prepared["effective_mode"])
        self.assertEqual("", notifications._native_intent_inputs(
            {}, device, "alarm_triggered", {"severity": "critical", "is_reminder": True}, prepared, None)["floor"])


if __name__ == "__main__":
    unittest.main()
