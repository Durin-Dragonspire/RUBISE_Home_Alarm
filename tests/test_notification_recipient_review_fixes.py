"""Who gets an alert: absent, switched-off and expired people, one alert per phone."""

from __future__ import annotations

import types
import unittest
from datetime import datetime, timedelta, timezone

import notification_device_lifecycle as lifecycle
import tests.test_phone_departure_recipients as departures
from tests.test_duress_notification_safety import COMPANION, RESPONDER, _fixture
from tests.test_mobile_delivery_catchup import bridge_module
from tests.test_notification_user_targets import _Storage, _companion, _rubise, notifications
from tests.test_user_absence import absence, notifications as delivery

NOW = datetime.now(timezone.utc)
AWAY = {"since": NOW.isoformat(), "until": None}
ENDED = {"enabled": True, "starts_at": (NOW - timedelta(days=9)).isoformat(),
         "ends_at": (NOW - timedelta(days=8)).isoformat()}


def person(user_id, role="user", **extra):
    return {"id": user_id, "name": user_id.title(), "role": role, "enabled": True, **extra}


def mirror(**extra):
    return {"name": "Mirror", "enabled": True, "service": "", "target_type": "event_output",
            "event_output_mode": "notification_mirror", "event_type": "x", **extra}


def make(devices, users, rules=None, groups=None):
    return _Storage({
        "users": users, "mobile_app": {"devices": {}},
        "notifications": {"enabled": True, "devices": devices, "groups": groups or {}, "rules": rules or {}},
    })


def rule(**target):
    return {"enabled": True, "target": {"groups": [], "devices": [], **target}}


def route(storage, event="alarm_triggered", **context):
    return notifications.resolve_notification_route(storage, event, {"severity": "critical", **context}, read_only=True)


def reasons(result):
    return {skip.get("device_id"): skip["failure_code"] for skip in result.skips if skip.get("device_id")}


class AbsentPeopleTests(unittest.TestCase):
    def storage(self, *, rui_role="user", event="alarm_triggered"):
        return make(
            {"a": _rubise("Ana", "m1", "ana"), "r": _rubise("Rui", "m2", "rui")},
            [person("ana", "admin", absence=AWAY), person("rui", rui_role)],
            {event: rule(groups=["security_admin"])}, {"security_admin": ["a"]},
        )

    def test_security_admin_uses_an_admin_who_is_home(self):
        result = route(self.storage(rui_role="admin"))
        self.assertEqual({"r"}, result.target_ids)
        self.assertEqual("user_absent", reasons(result)["a"])
        self.assertEqual(set(), result.absence_covered)

    def test_an_alarm_reaches_the_absent_person_when_nobody_else_is_left(self):
        for event in ("alarm_triggered", "alarm_still_triggered_reminder", "entry_delay_started"):
            with self.subTest(event):
                result = route(self.storage(event=event), event)
                self.assertEqual({"a"}, result.target_ids)
                self.assertEqual({"a"}, result.absence_covered)

    def test_routine_events_are_still_skipped(self):
        self.assertEqual(set(), route(self.storage(event="alarm_armed"), "alarm_armed").target_ids)

    def test_a_mirror_is_not_somebody_who_was_told(self):
        storage = self.storage()
        storage.data["notifications"]["devices"]["m"] = mirror()
        self.assertEqual({"a", "m"}, route(storage).target_ids)

    def test_the_safeguard_switch_turns_this_off(self):
        storage = self.storage()
        storage.data["absence_policy"] = {"household_safeguard": False}
        self.assertEqual(set(), route(storage).target_ids)

    def test_an_unassigned_companion_entry_follows_its_phone(self):
        storage = make(
            {"new": _rubise("Ana", "m1", "ana", migrated_from_target_id="old"),
             "old": _companion("Ana old", "old", ""), "r": _rubise("Rui", "m2", "rui")},
            [person("ana", absence=AWAY), person("rui")],
            {"alarm_triggered": rule(devices=["old", "r"])},
        )
        self.assertEqual({"r"}, route(storage).target_ids)

    def test_the_sensor_alert_test_uses_the_same_choice(self):
        storage = self.storage()
        alert = {"id": "leak", "enabled": True, "severity": "critical", "targets": {"groups": [], "devices": ["a"]}}
        self.assertTrue(notifications.sensor_alert_test_route(storage, alert)["ignore_absence"])
        alert["severity"] = "warning"
        self.assertFalse(notifications.sensor_alert_test_route(storage, alert)["ignore_absence"])


class AbsentDeliveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_the_alarm_and_its_repeats_are_sent_but_another_alarm_is_not_carried_over(self):
        f = _fixture()
        devices = f.storage.data["notifications"]["devices"]
        devices[RESPONDER]["rubise_assigned_user_id"] = "dad"
        devices[COMPANION]["companion_security"] = {"assigned_user_id": "mum"}
        f.storage.data["users"] = [person("dad", absence=AWAY), person("mum")]
        f.storage.data["notifications"]["rules"]["alarm_triggered"] = rule(devices=[RESPONDER])
        context = {"severity": "critical", "incident_id": "inc-1", "alarm_incident_id": "inc-1"}
        await delivery.async_send_notification(f.hass, f.storage, "alarm_triggered", context)
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})
        self.assertNotIn(RESPONDER, absence.absence_skipped_target_ids(
            f.storage, devices, "alarm_escalation", context))
        self.assertIn(RESPONDER, absence.absence_skipped_target_ids(
            f.storage, devices, "alarm_escalation", {"incident_id": "inc-2"}))
        # A returning phone may collect this alarm, and only this one.
        phone = devices[RESPONDER]["rubise_mobile_device_id"]
        bridge = types.SimpleNamespace(manager=types.SimpleNamespace(storage=f.storage))
        covered = bridge_module.NativeDeliveryBridge._absence_covered
        self.assertTrue(covered(bridge, phone, "inc-1"))
        self.assertFalse(covered(bridge, phone, "inc-2"))
        self.assertFalse(covered(bridge, "another-phone", "inc-1"))


class NoAccessTests(unittest.IsolatedAsyncioTestCase):
    def test_an_expired_guest_is_not_somebody_home(self):
        storage = make(
            {"a": _rubise("Ana", "m1", "ana"), "g": _rubise("Guest", "m2", "guest")},
            [person("ana", "admin", absence=AWAY), person("guest", temporary_access=ENDED)],
        )
        self.assertEqual({"ana"}, set(absence.household_member_ids(storage)))
        self.assertTrue(absence.absence_on_hold(storage))
        self.assertEqual({"a"}, route(storage).target_ids)

    def test_switched_off_and_expired_people_are_told_nothing_on_either_app(self):
        for extra, code in (({"enabled": False}, "user_disabled"), ({"temporary_access": ENDED}, "user_access_ended")):
            for owner in ("ex", ""):
                with self.subTest(code=code, owner=owner):
                    storage = make(
                        {"a": _rubise("Ana", "m1", "ana"),
                         "new": _rubise("Ex", "m2", "ex", migrated_from_target_id="old"),
                         "old": _companion("Ex old", "old", owner)},
                        [person("ana", "admin"), person("ex", **extra)],
                        {"sos_triggered": rule(groups=["all"])},
                    )
                    for event in ("alarm_triggered", "sos_triggered"):
                        result = route(storage, event)
                        self.assertEqual({"a"}, result.target_ids)
                        self.assertEqual({"new": code, "old": code}, reasons(result))

    def test_current_temporary_access_is_told(self):
        window = {"enabled": True, "starts_at": ENDED["starts_at"], "ends_at": (NOW + timedelta(days=1)).isoformat()}
        storage = make({"g": _rubise("Guest", "m2", "guest")}, [person("guest", temporary_access=window)])
        self.assertEqual({"g"}, route(storage).target_ids)

    async def test_a_targeted_send_says_why(self):
        f = _fixture()
        f.storage.data["notifications"]["devices"][RESPONDER]["rubise_assigned_user_id"] = "dad"
        f.storage.data["users"] = [person("dad", enabled=False)]
        reports = {}
        self.assertEqual(set(), await delivery.async_send_notification(
            f.hass, f.storage, "alarm_triggered", {"severity": "critical"},
            target_device_id=RESPONDER, delivery_reports=reports))
        self.assertEqual("user_disabled", reports[RESPONDER]["error_code"])


class MirrorAndRuleTests(unittest.TestCase):
    def test_all_devices_respects_what_a_mirror_repeats(self):
        storage = make({"m": mirror(mirror_categories=["arming"]), "a": _rubise("Ana", "m1", "ana")}, [person("ana")])
        self.assertEqual({"a"}, route(storage).target_ids)
        storage.data["notifications"]["devices"]["m"]["mirror_categories"] = []
        self.assertEqual({"a", "m"}, route(storage).target_ids)
        self.assertEqual({"a"}, route(storage, test=True).target_ids)

    def test_a_mirror_is_repeated_once_per_round_for_many_phones(self):
        claim = notifications.HomeAlarmNotificationManager._claim_mirror_repeat
        manager = notifications.HomeAlarmNotificationManager.__new__(notifications.HomeAlarmNotificationManager)
        self.assertEqual([True, False, False], [claim(manager, "m", phone, 30) for phone in "abc"])
        self.assertTrue(claim(manager, "m", "a", 30))
        manager._mirror_repeat_claims["m"] = ("a", manager._mirror_repeat_claims["m"][1] - 30)
        self.assertTrue(claim(manager, "m", "b", 30))

    def test_an_empty_old_rule_still_lets_a_phone_opt_in(self):
        phone = _rubise("Rui", "m2", "rui", settings={"subscriptions": {"alarm_armed": True}})
        storage = make({"r": phone}, [person("rui")], {"alarm_armed": []})
        self.assertEqual({"r"}, route(storage, "alarm_armed").target_ids)
        phone["settings"] = {}
        result = route(storage, "alarm_armed")
        self.assertEqual(["rule_empty"], [skip["failure_code"] for skip in result.skips])

    def test_a_sensor_alert_naming_a_person_is_not_suspended(self):
        for devices in ([], ["c"]):
            with self.subTest(devices=devices):
                alert = {"id": "r1", "enabled": True, "targets": {"groups": [], "devices": devices, "users": ["ana"]}}
                storage = make({"a": _rubise("Ana", "m1", "ana"), "c": _companion("Tab", "c", "")}, [person("ana")])
                storage.data["notifications"]["sensor_alerts"] = {"enabled": True, "rules": [alert]}
                if devices:
                    lifecycle.exclude_notification_target(storage.data, "c", excluded_at="x")
                lifecycle.reconcile_sensor_alert_dependency_suspensions(storage.data, now="x", affected_rule_ids={"r1"})
                self.assertNotIn("dependency_suspension", alert)


class DepartureTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_phone_with_both_apps_is_told_once(self):
        smart_arm = departures.smart_arm
        manager = departures.ArmedRecipientTests().manager()
        sent = []

        async def send(_hass, _storage, _event, _context, **kwargs):
            sent.append((kwargs["target_device_id"], kwargs.get("_companion_fallback")))
            return {kwargs["target_device_id"]}

        names = ("_async_send_notification", "_same_phone_fallbacks")
        before = [getattr(smart_arm, name) for name in names]
        self.addCleanup(lambda: [setattr(smart_arm, name, value) for name, value in zip(names, before)])
        smart_arm._async_send_notification = send
        smart_arm._same_phone_fallbacks = lambda _storage, ids: {"phone_a": "phone_b"} if "phone_b" in ids else {}
        await manager._send_location_confirmation(
            departures._profile(), None, event_type="phone_departure_arm_success",
            target_device_ids=["phone_a", "phone_b", "phone_c"], result={"ok": True})
        self.assertEqual([("phone_a", "phone_b"), ("phone_c", None)], sent)


if __name__ == "__main__":
    unittest.main()
