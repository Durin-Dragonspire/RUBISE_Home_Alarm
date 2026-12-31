"""Absent household members: alarm alerts stop, SOS still arrives, and it ends on time."""

from __future__ import annotations

import asyncio
import ast
import copy
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

import user_absence as absence
from tests.test_duress_notification_safety import (
    COMPANION, ORIGIN, RESPONDER, _fixture, notifications,
)

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
NOW = datetime(2026, 12, 10, 12, 0, tzinfo=timezone.utc)


def _away(f, *, until=None, user_id="dad"):
    devices = f.storage.data["notifications"]["devices"]
    devices[RESPONDER]["rubise_assigned_user_id"] = user_id
    users = f.storage.data.setdefault("users", [])
    users[:] = [user for user in users if user.get("id") != user_id]
    users.append({
        "id": user_id, "name": "Dad", "role": "user", "enabled": True,
        "absence": {"since": NOW.isoformat(), "until": until, "set_by": "admin"},
    })


class HelperTests(unittest.TestCase):
    def storage(self, **absences):
        users = [{"id": user_id, "name": user_id, "role": "user", **({"absence": record} if record else {})}
                 for user_id, record in absences.items()]
        return types.SimpleNamespace(data={"users": users})

    def test_open_ended_and_future_absences_are_active_and_past_ones_are_not(self):
        storage = self.storage(
            open={"since": NOW.isoformat(), "until": None},
            later={"since": NOW.isoformat(), "until": (NOW + timedelta(days=1)).isoformat()},
            over={"since": NOW.isoformat(), "until": (NOW - timedelta(minutes=1)).isoformat()},
            broken={"since": NOW.isoformat(), "until": "next week"},
            home=None,
        )
        self.assertEqual({"open", "later"}, set(absence.absent_user_ids(storage, NOW)))

    def test_target_owner_prefers_the_companion_assignment(self):
        self.assertEqual("a", absence.target_owner({"companion_security": {"assigned_user_id": "a"},
                                                    "rubise_assigned_user_id": "b"}))
        self.assertEqual("b", absence.target_owner({"rubise_assigned_user_id": "b"}))
        self.assertIsNone(absence.target_owner({}))

    def test_sos_and_absence_notices_still_reach_an_absent_person(self):
        for event in ("sos_triggered", "sos_escalation", "duress_escalation", "sos_incident_created_actionable",
                      "user_absence_started", "user_absence_ended", "sos_action_clear_accepted"):
            self.assertTrue(absence.is_sos_delivery(event), event)
        self.assertTrue(absence.is_sos_delivery("sensor_alert", {"source": "sos_safe_test"}))
        for event in ("alarm_triggered", "entry_delay_started", "alarm_armed", "sensor_alert", "alarm_escalation"):
            self.assertFalse(absence.is_sos_delivery(event), event)

    def test_every_admin_absent_is_reported(self):
        storage = types.SimpleNamespace(data={"users": [
            {"id": "a", "role": "admin", "absence": {"since": NOW.isoformat(), "until": None}},
            {"id": "b", "role": "admin"},
            {"id": "c", "role": "user"},
        ]})
        self.assertFalse(absence.security_alerts_uncovered(storage, NOW))
        self.assertTrue(absence.security_alerts_uncovered(storage, NOW, extra_absent=["b"]))

    def test_absent_entities_follow_phones_persons_and_linked_ha_users(self):
        storage = types.SimpleNamespace(data={
            "users": [{"id": "dad", "role": "user", "absence": {"since": NOW.isoformat(), "until": None}},
                      {"id": "mum", "role": "user"}],
            "mobile_app": {"devices": {"phone": {"assigned_user_id": "dad", "usage_profile": "personal"},
                                       "mum_phone": {"assigned_user_id": "mum", "usage_profile": "personal"}}},
        })
        persons = [
            types.SimpleNamespace(entity_id="person.dad", attributes={"device_trackers": ["device_tracker.dad_phone"]}),
            types.SimpleNamespace(entity_id="person.dad_ha", attributes={"user_id": "ha-dad", "device_trackers": ["device_tracker.tablet"]}),
            types.SimpleNamespace(entity_id="person.mum", attributes={"device_trackers": ["device_tracker.mum"]}),
        ]
        hass = types.SimpleNamespace(
            states=types.SimpleNamespace(async_all=lambda domain: persons),
            data={"home_alarm": {
                "mobile_protocol_manager": types.SimpleNamespace(
                    _dedicated_mobile_tracker=lambda record, data: "device_tracker.dad_phone"),
                "profile_auth": types.SimpleNamespace(
                    admin_profile_status=lambda user_id: {"linked_ha_user_ids": ["ha-dad"]}),
            }},
        )
        self.assertEqual(
            {"device_tracker.dad_phone", "person.dad", "person.dad_ha", "device_tracker.tablet"},
            set(absence.absent_entities(hass, storage, NOW)),
        )


class _Storage:
    def __init__(self, users):
        self.data = {"users": users}
        self.saves = []
        self.activity = []

    async def log_user_activity(self, user, action, result, details=None, extra=None, **kwargs):
        self.activity.append(((user or {}).get("id"), action, result, dict(extra or {})))

    async def save(self, **kwargs):
        self.saves.append(kwargs.get("operation"))


class ManagerTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.now = NOW
        self.fired = []
        self.notices = []
        self.dropped = []
        self.departure = []

        async def notice(user, reason, record):
            self.notices.append((user["id"], reason, record.get("until")))

        async def departure_reacts():
            self.departure.append(absence.is_user_absent(self.storage, "dad", self.now))

        self.hass = types.SimpleNamespace(
            bus=types.SimpleNamespace(async_fire=lambda name, data: self.fired.append((name, data))),
            data={"home_alarm": {
                "notification_manager": types.SimpleNamespace(async_send_absence_notice=notice),
                "native_delivery_manager": types.SimpleNamespace(
                    drop_queued_for_absence=lambda user_id: self.dropped.append(user_id)),
                "smart_arm_triggers": types.SimpleNamespace(async_absence_changed=departure_reacts),
            }},
        )
        self.storage = _Storage([
            {"id": "dad", "name": "Dad", "role": "user"},
            {"id": "admin", "name": "Ana", "role": "admin"},
        ])
        self.manager = absence.AbsenceManager(self.hass, self.storage, clock=lambda: self.now)

    async def test_start_and_end(self):
        until = (NOW + timedelta(days=7)).isoformat()
        record = await self.manager.async_start("dad", until, set_by="admin")
        self.assertEqual(datetime.fromisoformat(until), datetime.fromisoformat(record["until"]))
        self.assertTrue(absence.is_user_absent(self.storage, "dad", NOW))
        self.assertEqual(["dad"], self.dropped)
        self.assertEqual("started", self.fired[-1][1]["reason"])
        self.assertTrue(await self.manager.async_end("dad"))
        self.assertFalse(absence.is_user_absent(self.storage, "dad", NOW))
        self.assertEqual(["started", "ended"], [reason for _, reason, _ in self.notices])
        # Phone departure hears of each change after it is saved.
        self.assertEqual([True, False], self.departure)
        self.assertFalse(await self.manager.async_end("dad"))
        self.assertEqual([True, False], self.departure)

    async def test_open_ended_absence(self):
        await self.manager.async_start("dad", None)
        self.assertIsNone(self.storage.data["users"][0]["absence"]["until"])
        self.assertTrue(absence.is_user_absent(self.storage, "dad", NOW + timedelta(days=400)))

    async def test_refusals(self):
        with self.assertRaisesRegex(absence.AbsenceError, "user_not_found"):
            await self.manager.async_start("nobody", None)
        with self.assertRaisesRegex(absence.AbsenceError, "absence_until_past"):
            await self.manager.async_start("dad", (NOW - timedelta(hours=1)).isoformat())
        with self.assertRaisesRegex(absence.AbsenceError, "absence_until_invalid"):
            await self.manager.async_start("dad", "tomorrow-ish")

    async def test_an_absence_that_ended_while_offline_ends_at_startup(self):
        await self.manager.async_start("dad", (NOW + timedelta(hours=1)).isoformat())
        self.now = NOW + timedelta(hours=2)
        await self.manager.async_setup()
        self.assertNotIn("absence", self.storage.data["users"][0])
        self.assertEqual("expired", self.fired[-1][1]["reason"])

    async def test_changing_the_end_keeps_the_start_and_drops_nothing_twice(self):
        await self.manager.async_start("dad", None)
        since = self.storage.data["users"][0]["absence"]["since"]
        self.now = NOW + timedelta(hours=1)
        await self.manager.async_start("dad", (NOW + timedelta(days=2)).isoformat())
        self.assertEqual(since, self.storage.data["users"][0]["absence"]["since"])
        self.assertEqual(["dad"], self.dropped)
        self.assertEqual("changed", self.fired[-1][1]["reason"])


    async def test_every_change_is_logged_with_who_and_where(self):
        await self.manager.async_start("dad", None, set_by="admin")
        await self.manager.async_start("dad", (NOW + timedelta(days=1)).isoformat(), set_by="admin", source="app")
        await self.manager.async_end("dad", ended_by="admin", source="app")
        await self.manager.async_start("dad", (NOW + timedelta(hours=1)).isoformat())
        self.now = NOW + timedelta(hours=2)
        await self.manager.async_setup()
        rows = [(actor, action, extra.get("source"), extra.get("user_id"))
                for actor, action, _, extra in self.storage.activity]
        self.assertEqual([
            ("admin", "user_absence_set", "panel", "dad"),
            ("admin", "user_absence_changed", "app", "dad"),
            ("admin", "user_absence_ended", "app", "dad"),
            (None, "user_absence_set", "panel", "dad"),
            (None, "user_absence_expired", "schedule", "dad"),
        ], rows)
        self.assertEqual("Dad", self.storage.activity[0][3]["user_name"])


class HouseholdSafeguardTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.notices = []
        self.dropped = []
        self.fired = []

        async def notice(user, reason, record):
            self.notices.append((user["id"], reason))

        async def departure():
            return None

        self.hass = types.SimpleNamespace(
            bus=types.SimpleNamespace(async_fire=lambda name, data: self.fired.append(data)),
            data={"home_alarm": {
                "notification_manager": types.SimpleNamespace(async_send_absence_notice=notice),
                "native_delivery_manager": types.SimpleNamespace(
                    drop_queued_for_absence=lambda user_id: self.dropped.append(user_id)),
                "smart_arm_triggers": types.SimpleNamespace(async_absence_changed=departure),
            }},
        )
        self.storage = _Storage([
            {"id": "dad", "name": "Dad", "role": "admin"},
            {"id": "mum", "name": "Mum", "role": "admin"},
            {"id": "cleaner", "name": "Cleaner", "role": "guest"},
        ])
        # The cleaner owns no phone or target, so is not part of the household.
        self.storage.data["notifications"] = {"devices": {
            "dad_phone": {"enabled": True, "companion_security": {"assigned_user_id": "dad"}},
            "mum_phone": {"enabled": True, "rubise_assigned_user_id": "mum"},
            "kitchen_speaker": {"enabled": True},
        }}
        self.manager = absence.AbsenceManager(self.hass, self.storage, clock=lambda: NOW)

    async def test_the_household_is_everyone_with_a_phone_or_target(self):
        self.assertEqual({"dad", "mum"}, set(absence.household_member_ids(self.storage)))
        # With no owned targets at all, every enabled user counts.
        self.assertEqual({"dad", "mum", "cleaner"}, set(absence.household_member_ids(_Storage([
            {"id": "dad"}, {"id": "mum"}, {"id": "cleaner"}, {"id": "gone", "enabled": False}]))))

    async def test_everyone_absent_puts_absent_on_hold(self):
        await self.manager.async_start("dad", None)
        self.assertEqual({"dad"}, set(absence.absent_user_ids(self.storage, NOW)))
        self.assertFalse(absence.absence_on_hold(self.storage, NOW))
        self.assertTrue(absence.absence_on_hold(self.storage, NOW, extra_absent=["mum"]))
        await self.manager.async_start("mum", None)
        # Both are still recorded, but nobody counts as absent: alerts reach everyone.
        self.assertEqual({"dad", "mum"}, set(absence.recorded_absent_user_ids(self.storage, NOW)))
        self.assertEqual(frozenset(), absence.absent_user_ids(self.storage, NOW))
        self.assertFalse(absence.is_user_absent(self.storage, "dad", NOW))
        self.assertTrue(absence.absence_on_hold(self.storage, NOW))
        self.assertFalse(absence.alarm_alerts_uncovered(self.storage, NOW))
        self.assertFalse(absence.security_alerts_uncovered(self.storage, NOW))
        # Mum is not told her alerts are paused, and nothing queued is dropped.
        self.assertEqual([("dad", "started")], self.notices)
        self.assertEqual(["dad"], self.dropped)
        self.assertTrue(self.fired[-1]["on_hold"])
        policy = absence.absence_policy_payload(self.storage, NOW)
        self.assertEqual((True, True, ["dad", "mum"]),
                         (policy["household_safeguard"], policy["on_hold"], policy["household_member_ids"]))
        # One coming back ends the hold, and the other is absent again.
        await self.manager.async_end("mum")
        self.assertEqual({"dad"}, set(absence.absent_user_ids(self.storage, NOW)))

    async def test_turned_off_everyone_can_be_absent_and_it_is_flagged(self):
        self.assertTrue(await self.manager.async_set_household_safeguard(False, set_by="dad"))
        self.assertFalse(await self.manager.async_set_household_safeguard(False, set_by="dad"))
        self.assertEqual({"household_safeguard": False}, self.storage.data["absence_policy"])
        self.assertIn("user_absence_safeguard", self.storage.saves)
        self.assertEqual(("dad", "absence_safeguard_off"), self.storage.activity[-1][:2])
        await self.manager.async_start("dad", None)
        await self.manager.async_start("mum", None)
        self.assertEqual({"dad", "mum"}, set(absence.absent_user_ids(self.storage, NOW)))
        self.assertFalse(absence.absence_on_hold(self.storage, NOW))
        self.assertTrue(absence.alarm_alerts_uncovered(self.storage, NOW))
        self.assertTrue(absence.security_alerts_uncovered(self.storage, NOW))
        self.assertTrue(await self.manager.async_set_household_safeguard(True))
        self.assertTrue(absence.absence_on_hold(self.storage, NOW))
        self.assertEqual(frozenset(), absence.absent_user_ids(self.storage, NOW))

    async def test_absent_user_names_follow_the_hold(self):
        await self.manager.async_start("dad", None)
        self.assertEqual(["Dad"], absence.absent_user_names(self.storage, NOW))
        await self.manager.async_start("mum", None)
        self.assertEqual([], absence.absent_user_names(self.storage, NOW))


class NotificationFilterTests(unittest.IsolatedAsyncioTestCase):
    def rule(self, f, event):
        f.storage.data["notifications"]["rules"][event] = {
            "enabled": True, "target": {"groups": [], "devices": [ORIGIN, RESPONDER, COMPANION]}}

    async def test_alarm_alerts_skip_the_absent_persons_phone(self):
        f = _fixture()
        _away(f)
        self.rule(f, "alarm_armed")
        await notifications.async_send_notification(f.hass, f.storage, "alarm_armed", {"mode": "armed_away"})
        self.assertNotIn(RESPONDER, {target for target, _ in f.bridge.sent})
        rows = f.storage.data["notifications"]["history"]["records"]
        skipped = [row for row in rows if row.get("failure_code") == "user_absent"]
        self.assertEqual([RESPONDER], [row.get("resolved_device_id") or row.get("requested_target_id") for row in skipped])

    async def test_a_targeted_send_reports_the_absence(self):
        f = _fixture()
        _away(f)
        reports = {}
        delivered = await notifications.async_send_notification(
            f.hass, f.storage, "alarm_triggered", {"severity": "critical"},
            target_device_id=RESPONDER, delivery_reports=reports)
        self.assertEqual(set(), delivered)
        self.assertEqual("user_absent", reports[RESPONDER]["error_code"])
        self.assertEqual([], f.bridge.sent)

    async def test_sos_still_reaches_the_absent_person(self):
        f = _fixture()
        _away(f)
        await notifications.async_send_notification(
            f.hass, f.storage, "sos_triggered",
            {"incident_id": "sos-1", "profile": "sos", "behavior": "loud_panic", "severity": "emergency"})
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})

    async def test_alerts_resume_once_the_absence_is_over(self):
        f = _fixture()
        _away(f, until=(datetime.now(timezone.utc) - timedelta(minutes=1)).isoformat())
        self.rule(f, "alarm_armed")
        await notifications.async_send_notification(f.hass, f.storage, "alarm_armed", {"mode": "armed_away"})
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})


class BridgeTests(unittest.TestCase):
    def test_queued_alarm_alerts_stop_but_sos_and_clears_stay(self):
        from tests.test_mobile_delivery_bridge import bridge_module

        class Pending:
            def __init__(self, device, payload):
                self.item = types.SimpleNamespace(device=device, payload=payload)
                self.acknowledged = asyncio.Event()
                self.superseded = False

        def envelope(event):
            return {"data": {"rubise_native_envelope": {"event_type": event}}}

        alarm = Pending("dad-phone", envelope("alarm_triggered_actionable"))
        sos = Pending("dad-phone", envelope("sos_incident_created_actionable"))
        location = Pending("dad-phone", {"control": "location_request", "request": {}})
        other = Pending("mum-phone", envelope("alarm_triggered_actionable"))
        bridge = bridge_module.NativeDeliveryBridge.__new__(bridge_module.NativeDeliveryBridge)
        bridge.coordinator = types.SimpleNamespace(pending={1: alarm, 2: sos, 3: location, 4: other})
        bridge.manager = types.SimpleNamespace(devices=types.SimpleNamespace(data={"devices": {
            "dad-phone": {"assigned_user_id": "dad"}, "mum-phone": {"assigned_user_id": "mum"}}}))
        self.assertEqual(1, bridge.drop_queued_for_absence("dad"))
        self.assertTrue(alarm.superseded and alarm.acknowledged.is_set())
        self.assertFalse(sos.superseded or location.superseded or other.superseded)


class ApiSaveAnswerTests(unittest.TestCase):
    """The panel only accepts a save whose answer carries the new revision."""

    def _apply(self, data):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        handler = next(node for node in ast.parse(source).body
                       if getattr(node, "name", "") == "_apply_user_absence")
        handler.body = [node for node in handler.body if not isinstance(node, ast.ImportFrom)]

        class Manager:
            async def async_start(self, *args, **kwargs):
                storage.revision += 1

            async def async_end(self, *args, **kwargs):
                storage.revision += 1
                return True

            async def async_set_household_safeguard(self, *args, **kwargs):
                storage.revision += 1
                return True

        storage = types.SimpleNamespace(data={"users": []}, revision=7)
        storage.get_panel_sync_state = lambda: {"revision": storage.revision}
        scope = {
            "manager_for": lambda hass: Manager(), "AbsenceError": absence.AbsenceError,
            "describe_absences": absence.describe_absences,
            "absence_policy_payload": absence.absence_policy_payload,
            "web": types.SimpleNamespace(json_response=lambda payload: payload),
        }
        module = ast.fix_missing_locations(ast.Module([handler], []))
        exec(compile(module, "api.py", "exec"), scope)  # noqa: S102 - our own source
        return asyncio.run(scope["_apply_user_absence"](None, storage, data, {"id": "admin"}))

    def test_every_absence_change_answers_with_the_new_revision(self):
        for data in ({"user_id": "dad", "until": None}, {"user_id": "dad", "end": True},
                     {"household_safeguard": False}):
            with self.subTest(data=data):
                self.assertEqual({"revision": 8}, self._apply(data)["sync"])


class ApiShapeTests(unittest.TestCase):
    def test_the_section_needs_an_admin_pin_and_accepts_only_its_fields(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        pin_sections = source.split("_PIN_SECTIONS = {", 1)[1].split("}", 1)[0]
        self.assertIn('"users_absence"', pin_sections)
        self.assertIn('"users_absence": {"user_id", "until", "end", "household_safeguard"}', source)
        self.assertIn('return await _apply_user_absence(hass, storage, data, verified_admin_user)', source)
        tree = ast.parse(source)
        self.assertTrue(any(getattr(node, "name", "") == "_apply_user_absence" for node in tree.body))
        # The safeguard switch goes through the same PIN-checked section.
        handler = source.split("async def _apply_user_absence", 1)[1].split("\ndef ", 1)[0]
        self.assertIn('"household_safeguard" in data', handler)
        self.assertIn("async_set_household_safeguard", handler)
        self.assertNotIn("log_user_activity", handler)  # The manager logs every change.
        self.assertIn('safe_security["absence"] = absence_policy()', source)

    def test_the_users_tab_offers_the_safeguard_and_warns_before_everyone_is_absent(self):
        source = (ROOT / "www/home_alarm/components/users.js").read_text(encoding="utf-8")
        self.assertIn("${this._renderAbsenceSafeguard()}", source)
        self.assertIn("${this._renderAbsenceSafeguardDialog()}", source)
        self.assertIn('this._dispatch("users_absence", data, admin_pin', source.split("_saveAbsenceSafeguard()", 1)[1])
        self.assertIn('t("users.absence.householdOnHold")', source)
        self.assertIn('t("users.absence.householdUncovered")', source)
        self.assertIn('t("users.absence.badgeOnHold")', source)

    def test_the_alarm_entity_exposes_absence_for_automations(self):
        source = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        attributes = source.split("def extra_state_attributes", 1)[1].split("\n    def ", 1)[0]
        self.assertIn('"absent_users": absent_users', attributes)
        self.assertIn('"absence_on_hold": on_hold', attributes)


if __name__ == "__main__":
    unittest.main()
