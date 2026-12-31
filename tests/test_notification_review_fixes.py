"""One phone is one phone, and one bad target never holds up the others."""

from __future__ import annotations

import asyncio
import copy
from datetime import datetime, timedelta, timezone
from importlib import import_module
import types
import unittest
from unittest.mock import AsyncMock, patch

from tests import test_companion_action_authorization as companion
from tests import test_mobile_delivery_bridge as bridge_tests
from tests.test_duress_notification_safety import (
    COMPANION,
    ORIGIN,
    PHONE,
    RESPONDER,
    _companion_calls,
    _fixture,
    _trigger,
    settle_clears,
)
from tests.test_sos_refinement import _load_escalation_module, notifications

history = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_history")
MIRROR = {
    "name": "Mirror", "target_type": "event_output", "event_output_mode": "notification_mirror",
    "event_type": "my_mirror", "enabled": True, "available": True, "lifecycle_state": "active",
}


def _devices(f):
    return f.storage.data["notifications"]["devices"]


def _same_phone(f):
    """The Companion target is the app this RUBISE phone used before."""
    _devices(f)[ORIGIN]["migrated_from_target_id"] = COMPANION
    return f


def _event(**data):
    return types.SimpleNamespace(data=data, context=types.SimpleNamespace(user_id=None))


class DuressCoversBothAppsTests(unittest.IsolatedAsyncioTestCase):
    async def test_the_companion_app_on_the_phone_that_raised_it_is_not_told(self):
        f = _same_phone(_fixture())
        await _trigger(f, PHONE)
        self.assertEqual([], _companion_calls(f))
        self.assertEqual([RESPONDER], [target for target, _ in f.bridge.sent])

    async def test_the_rubise_app_is_not_told_when_the_companion_raised_it(self):
        f = _same_phone(_fixture())
        payload = await _trigger(f, {"source": "notification_action", "notification_target_device_id": COMPANION})
        self.assertEqual([RESPONDER], [target for target, _ in f.bridge.sent])
        self.assertEqual([], _companion_calls(f))
        # Nor does a clear reveal afterwards that there was an incident.
        f.bridge.sent.clear()
        f.manager.remember_unalerted_origins(payload["incident_id"], [COMPANION])
        await f.manager._on_sos_cleared(_event(
            incident_id=payload["incident_id"], profile="duress", behavior="silent_duress"))
        await settle_clears(f)
        self.assertEqual([RESPONDER], [target for target, _ in f.bridge.sent])

    async def test_reminders_and_escalations_skip_both_apps(self):
        f = _same_phone(_fixture())
        payload = await _trigger(f, PHONE)
        context = {"incident_id": payload["incident_id"], "profile": "duress", "behavior": "silent_duress"}
        self.assertEqual([RESPONDER], notifications.independent_delivery_ids(
            f.storage, "duress_escalation", context, [ORIGIN, COMPANION, RESPONDER]))

    async def test_another_persons_companion_phone_is_still_told(self):
        f = _fixture()
        await _trigger(f, PHONE)
        self.assertEqual(1, len(_companion_calls(f)))


class PhoneChoiceCoversBothAppsTests(unittest.TestCase):
    def route(self, f, event="alarm_disarmed", **kwargs):
        rule = {"enabled": True, "target": {"groups": [], "devices": [ORIGIN, COMPANION]}}
        return notifications.resolve_notification_route(f.storage, event, {}, rule_override=rule, **kwargs).target_ids

    def test_an_alert_turned_off_in_rubise_does_not_move_to_the_companion_app(self):
        f = _same_phone(_fixture())
        self.assertEqual({ORIGIN}, self.route(f))
        _devices(f)[ORIGIN]["settings"]["subscriptions"] = {"alarm_disarmed": False}
        self.assertEqual(set(), self.route(f))

    def test_a_switched_off_rubise_target_no_longer_speaks_for_the_phone(self):
        f = _same_phone(_fixture())
        _devices(f)[ORIGIN]["settings"]["subscriptions"] = {"alarm_disarmed": False}
        _devices(f)[ORIGIN]["enabled"] = False
        self.assertEqual({COMPANION}, self.route(f))

    def test_a_safety_alert_cannot_be_turned_off_this_way(self):
        f = _same_phone(_fixture())
        _devices(f)[ORIGIN]["settings"]["subscriptions"] = {"alarm_triggered": False}
        self.assertEqual({ORIGIN}, self.route(f, "alarm_triggered"))

    def test_skip_my_own_actions_covers_both_apps_whichever_was_used(self):
        for acting in (ORIGIN, COMPANION):
            with self.subTest(acting=acting):
                f = _same_phone(_fixture())
                _devices(f)[ORIGIN]["settings"]["skip_own_actions"] = True
                self.assertEqual(set(), self.route(f, acting_target_ids={acting}))
                self.assertEqual({ORIGIN}, self.route(f, acting_target_ids={RESPONDER}))


class ConfirmationBesideAMirrorTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_mirror_does_not_change_the_confirmation_the_phone_gets(self):
        for mirrored in (False, True):
            with self.subTest(mirrored=mirrored):
                f = _fixture()
                if mirrored:
                    _devices(f)["mirror"] = copy.deepcopy(MIRROR)
                await notifications.async_send_notification(
                    f.hass, f.storage, "notification_action_result",
                    {"action": "Notification action", "result": "received", "severity": "info"},
                    target_device_id=ORIGIN, mode_override="silent", _discreet=True,
                    _action_result={"action_delivery_id": "d1"},
                )
                envelope = dict(f.bridge.sent)[ORIGIN]
                self.assertEqual(
                    {"severity": "silent", "behavior": "silent", "alarm_stream": False}, envelope["presentation"])
                self.assertEqual("d1", envelope["action_delivery_id"])
                self.assertEqual("forbidden", (envelope.get("speech") or {}).get("presentation", "forbidden"))


class EscalationTargetTests(unittest.TestCase):
    def test_an_empty_security_admin_group_reaches_the_administrators(self):
        f = _fixture()
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(f.hass, f.storage)
        f.storage.data["notifications"]["groups"] = {"all": [], "security_admin": []}
        self.assertEqual([], manager._resolve_target_devices({"groups": ["security_admin"]}))
        f.storage.data["users"][0]["role"] = "admin"
        self.assertEqual(
            {ORIGIN, RESPONDER}, set(manager._resolve_target_devices({"groups": ["security_admin"]})))
        f.storage.data["notifications"]["groups"]["security_admin"] = [COMPANION]
        self.assertEqual([COMPANION], manager._resolve_target_devices({"groups": ["security_admin"]}))


class DisarmNoticeTests(unittest.IsolatedAsyncioTestCase):
    async def test_phones_that_do_not_answer_cannot_hold_up_the_disarmed_notice(self):
        f = _fixture()
        for index in range(4):
            target_id = f"mobile_app_hung{index}"
            _devices(f)[target_id] = {**copy.deepcopy(_devices(f)[COMPANION]), "service": target_id}
        rule = {"enabled": True, "target": {"groups": ["all"], "devices": []}}
        f.storage.data["notifications"]["rules"] = {"alarm_triggered": rule, "alarm_disarmed": rule}
        await notifications.async_send_notification(
            f.hass, f.storage, "alarm_triggered", {"incident_id": "i1", "severity": "critical"})
        sent, hung = [], asyncio.Event()

        async def call(_domain, service, payload, **_kwargs):
            clear = payload["message"] == "clear_notification"
            sent.append((service, clear))
            if clear and service != COMPANION:
                await hung.wait()
                raise RuntimeError("offline")

        f.hass.services.async_call = call
        sent.clear()
        # The notice goes out while every one of those clears is still waiting.
        await asyncio.wait_for(f.manager._on_state_changed(_event(
            old_state="triggered", new_state="disarmed", alarm_incident_id="i1")), 3)
        self.assertEqual(5, sum(not clear for _service, clear in sent))
        # And no phone waits for another one's clear.
        for _ in range(50):
            await asyncio.sleep(0)
        self.assertEqual(5, sum(clear for _service, clear in sent))
        hung.set()
        await settle_clears(f)
        records = f.storage.data["notifications"]["actionable"]["runtime"]["incident_tags"]
        # The phone that answered is done; the rest are still owed their clear.
        self.assertEqual(4, len(records))
        self.assertTrue(all(record["clear_attempts"] == 1 for record in records.values()))

    async def test_a_clear_cut_short_is_still_owed(self):
        f = _fixture()
        await notifications.async_send_notification(
            f.hass, f.storage, "alarm_escalation", {"incident_id": "i1"}, target_device_id=COMPANION)
        dropped = []
        await notifications.async_clear_actionable_incident_notifications(
            f.hass, f.storage, kind="alarm", incident_id="i1", spawn=lambda work, _name: dropped.append(work.close()))
        self.assertEqual(1, len(dropped))
        self.assertEqual(1, await notifications.async_clear_actionable_incident_notifications(
            f.hass, f.storage, kind="alarm", incident_id="another"))


class RenamedAlarmEntityTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_pin_button_works_after_the_entity_was_renamed(self):
        tests = companion.CompanionActionAuthorizationTests()
        f = tests.fixture(policy="rubise_pin")
        f.user["pin_hash"] = companion.storage_module.hash_pin("0012")
        f.hass.states = type(f.hass.states)()
        f.hass.states.set("alarm_control_panel.my_house", "triggered")
        with patch.object(type(f.alarm), "entity_id", "alarm_control_panel.my_house"):
            await tests.tap(f, tests.issue(f), reply_text="0012")
        self.assertEqual("disarmed", f.alarm._state)


class _RepeatClock:
    """Runs the repeat loop for a fixed number of waits without waiting."""

    def __init__(self, waits):
        self.now, self.left = notifications.utcnow(), waits
        # Only the loop's own sleep is replaced, not asyncio's.
        self.asyncio = types.SimpleNamespace(**{
            name: getattr(asyncio, name) for name in dir(asyncio) if not name.startswith("__")})
        self.asyncio.sleep = self.sleep

    async def sleep(self, seconds):
        self.left -= 1
        self.now += timedelta(seconds=seconds)
        if self.left < 0:
            raise asyncio.CancelledError


class RepeatTests(unittest.IsolatedAsyncioTestCase):
    def fixture(self):
        f = _same_phone(_fixture())
        f.storage.data.update(state="triggered", trigger_runtime={"incident_id": "i1"})
        f.hass.states.set("alarm_control_panel.home_alarm", "triggered")
        _devices(f)[ORIGIN]["escalation"] = {"enabled": True, "interval_seconds": 10, "max_repeats": 0}
        return f

    async def repeat(self, f, waits=4):
        clock = _RepeatClock(waits)
        context = {"incident_id": "i1", "severity": "critical"}
        f.manager._seed_device_escalation_record(
            ORIGIN, "alarm_triggered", context, "i1", {"interval_seconds": 10})
        with patch.object(notifications, "utcnow", lambda: clock.now), \
                patch.object(notifications, "asyncio", clock.asyncio):
            with self.assertRaises(asyncio.CancelledError):
                await f.manager._device_escalation_loop(ORIGIN, "alarm_triggered", context)
        return [target for target, _ in f.bridge.sent].count(ORIGIN)

    async def test_a_mirror_switched_off_or_failing_never_stops_the_phone(self):
        for pending in ([], ["mirror"]):
            with self.subTest(pending=pending):
                f = self.fixture()
                _devices(f)["mirror"] = copy.deepcopy(MIRROR)
                f.hass.bus.async_fire = lambda *_args, **_kwargs: 1 / 0
                seed = f.manager._seed_device_escalation_record

                def seeded(*args, seed=seed, f=f, pending=pending):
                    # A repeat already stuck on its mirror recovers as well.
                    seed(*args)
                    f.manager._device_escalation_runtime()[ORIGIN]["pending_ids"] = list(pending)

                f.manager._seed_device_escalation_record = seeded
                self.assertEqual(4 - len(pending), await self.repeat(f))

    async def test_a_repeat_rubise_refuses_reaches_the_same_phones_companion_app(self):
        f = self.fixture()
        f.bridge.submit = lambda *_args: {"accepted": False, "status": "target_unavailable"}
        await self.repeat(f, waits=2)
        self.assertEqual(2, len(_companion_calls(f)))

    async def test_an_absent_persons_phone_is_left_alone_without_filling_the_history(self):
        f = self.fixture()
        with patch.object(notifications, "absence_skipped_target_ids", lambda *_args: frozenset({ORIGIN})):
            self.assertEqual(0, await self.repeat(f))
        rows = (f.storage.data["notifications"].get("history") or {}).get("records") or []
        self.assertEqual([], rows)


class SensorAlertCooldownTests(unittest.IsolatedAsyncioTestCase):
    async def run_alerts(self, targets, *, accepted=True, offsets=(0, 10, 20, 300)):
        f = _fixture()
        _devices(f)["mirror"] = copy.deepcopy(MIRROR)
        reactions, mirrored = [], []

        async def react(rule_id, _context):
            reactions.append(rule_id)

        f.hass.data["home_alarm"]["recipe_engine"] = types.SimpleNamespace(async_on_sensor_alert=react)
        f.hass.bus.async_fire = lambda name, *_args, **_kwargs: mirrored.append(name)
        if not accepted:
            f.bridge.submit = lambda *_args: {"accepted": False, "status": "target_unavailable"}
        rule = {"id": "hall", "name": "Hall", "enabled": True, "cooldown_seconds": 300,
                "severity": "warning", "targets": {"groups": [], "devices": targets}}
        start = datetime.now(timezone.utc)
        sent = [
            await f.manager._send_sensor_alert_to_rule(
                rule, {"sensor_id": "s1", "sensor": "Hall"}, start + timedelta(seconds=offset))
            for offset in offsets
        ]
        await settle_clears(f)
        return sent, len(reactions), mirrored.count("my_mirror")

    async def test_reactions_and_mirrors_keep_the_cooldown_without_any_phone(self):
        self.assertEqual(([False] * 4, 2, 2), await self.run_alerts([]))

    async def test_reactions_and_mirrors_keep_the_cooldown_when_the_phone_is_unreachable(self):
        self.assertEqual(([False] * 4, 2, 2), await self.run_alerts([RESPONDER], accepted=False))

    async def test_a_delivered_alert_is_unchanged(self):
        self.assertEqual(([True, False, False, True], 2, 2), await self.run_alerts([RESPONDER]))


class AbsentPersonReconnectTests(unittest.IsolatedAsyncioTestCase):
    async def offered(self, event, absent):
        base = next(value for value in vars(bridge_tests).values()
                    if isinstance(value, type) and "missed_alert" in vars(value))
        case = base("test_active_sos_is_resent_whatever_the_alarm_state")
        await case.asyncSetUp()
        try:
            if event.startswith("sos_"):
                case.manager._current_incident_identity = lambda: (None, "episode", "active")
            await case.missed_alert(event=event)
            with patch.object(bridge_tests.bridge_module, "is_user_absent", lambda *_args: absent):
                await case.reconnect()
            return len(case.frames())
        finally:
            await case.asyncTearDown()

    async def test_an_absent_person_is_offered_only_sos(self):
        self.assertEqual(1, await self.offered("alarm_triggered", False))
        self.assertEqual(0, await self.offered("alarm_triggered", True))
        self.assertEqual(1, await self.offered("sos_incident_created", True))


class PinButtonRecordTests(unittest.TestCase):
    def test_a_long_alarm_keeps_only_the_newest_buttons_and_the_end_retires_them(self):
        tests = companion.CompanionActionAuthorizationTests()
        f = tests.fixture(policy="rubise_pin")
        newest = [tests.issue(f)["action"] for _ in range(50)][-1]
        runtime = f.storage.data["notifications"]["actionable"]["runtime"]
        kinds = {record["kind"] for record in runtime["actions"].values()}
        self.assertEqual(len(kinds) * notifications._MAX_UNUSED_PIN_ACTIONS, len(runtime["actions"]))
        self.assertIn(newest, runtime["actions"])
        asyncio.run(notifications.async_clear_actionable_incident_notifications(
            f.hass, f.storage, kind="alarm", incident_id="incident"))
        soon = notifications.utcnow() + timedelta(seconds=notifications._ENDED_PIN_ACTION_SECONDS + 5)
        self.assertIn(newest, runtime["actions"])  # a late tap can still be told why
        notifications._prune_action_records({"runtime": runtime}, soon)
        self.assertEqual({}, runtime["actions"])

    def test_old_incident_stages_are_forgotten(self):
        f = _fixture()
        lifecycle = notifications._lifecycle_runtime(f.storage)
        lifecycle["alarm:old:phone"] = {"rank": 3, "updated_at": "2020-01-01T00:00:00+00:00"}
        self.assertTrue(notifications._reserve_alarm_lifecycle_stage(
            f.storage, event_type="alarm_triggered", context={"incident_id": "new"}, target_id="phone"))
        self.assertEqual(["alarm:new:phone"], list(lifecycle))


class HistoryRedactionTests(unittest.TestCase):
    def test_dates_are_kept_and_pins_are_not(self):
        stamp = "2026-12-25T10:00:00+00:00"
        self.assertEqual(stamp, history._safe_text(stamp))
        self.assertEqual(stamp, history._normalize_receipt_diagnostics([{"created_at": stamp}])[0]["created_at"])
        for secret in ("1234", "2026", "PIN 20261225", "2026-99-99", "4821-12-25"):
            self.assertIn("[redacted]", history._safe_text(secret), secret)


class SosReminderTests(unittest.IsolatedAsyncioTestCase):
    async def test_one_failing_phone_does_not_fail_the_reminder(self):
        f = _fixture()
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        runtime = f.storage.get_sos_runtime()
        for reachable, stamped in ((True, True), (False, False)):
            with self.subTest(reachable=reachable):
                runtime.update(sos_last_notification_at="before",
                               sos_next_notification_at="2000-01-01T00:00:00+00:00")
                f.hass.services.async_call = AsyncMock(side_effect=RuntimeError("offline"))
                if not reachable:
                    f.bridge.submit = lambda *_args: {"accepted": False, "status": "target_unavailable"}
                await f.alarm._maybe_repeat_sos_notification()
                self.assertEqual(stamped, runtime["sos_last_notification_at"] != "before")


class BrowserAlertTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_reminder_closes_the_older_alert_and_the_end_closes_the_last(self):
        f = _fixture()
        _devices(f)["browser"] = {
            "name": "Browser", "target_type": "html5_push", "entity_id": "notify.browser",
            "enabled": True, "available": True, "lifecycle_state": "active", "settings": {},
        }
        calls = []

        async def call(domain, service, data, target=None, **_kwargs):
            calls.append((f"{domain}.{service}", data.get("tag"), target))

        f.hass.services.async_call = call
        f.hass.services.has_service = lambda *_args: True
        with patch.object(notifications, "_html5_target_runtime", lambda *_args: {"status": "available"}):
            for event in ("alarm_triggered", "alarm_still_triggered_reminder"):
                await notifications.async_send_notification(
                    f.hass, f.storage, event, {"incident_id": "i1", "severity": "critical"},
                    target_device_id="browser")
        first, second, dismissed = calls
        target = {"entity_id": "notify.browser"}
        self.assertEqual(["html5.send_message"] * 2, [first[0], second[0]])
        self.assertNotEqual(first[1], second[1])
        self.assertEqual(("html5.dismiss_message", first[1], target), dismissed)
        calls.clear()
        await notifications.async_clear_actionable_incident_notifications(
            f.hass, f.storage, kind="alarm", incident_id="i1")
        self.assertEqual([("html5.dismiss_message", second[1], target)], calls)


if __name__ == "__main__":
    unittest.main()
