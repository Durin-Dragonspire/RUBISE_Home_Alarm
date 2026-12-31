"""The SOS "who gets told" check uses the real route and changes nothing."""

from __future__ import annotations

import copy
import importlib
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

from tests.test_sos_refinement import notifications

package = notifications.__name__.rsplit(".", 1)[0]
recipients = importlib.import_module(f"{package}.sos_recipients")


class _Storage:
    def __init__(self, data):
        self.data = data


def _phone(name, mobile_id, owner):
    return {
        "name": name, "enabled": True, "service": f"notify.{mobile_id}",
        "target_type": "rubise_native_app", "rubise_mobile_device_id": mobile_id,
        "rubise_assigned_user_id": owner,
        "rubise_mobile_status": "active", "mobile_app_webhook_id": f"hook-{mobile_id}",
    }


def _storage(devices, *, targets=None, sos=None, enabled=True, mobile=None):
    targets = targets if targets is not None else {"groups": [], "devices": sorted(devices)}
    return _Storage({
        "users": [{"id": "a", "role": "admin"}, {"id": "b", "role": "user"}],
        "notifications": {
            "enabled": enabled, "devices": devices, "groups": {},
            "rules": {"sos_triggered": {"enabled": bool(targets["groups"] or targets["devices"]), "target": targets}},
        },
        "security": {"sos": {
            "enabled": True, "sos_pin_enabled": True, "duress_pin_enabled": True,
            "sos_behavior": "loud_panic", "duress_behavior": "silent_duress",
            "trigger_sources": [], **(sos or {}),
        }},
        "mobile_app": {"devices": mobile or {}},
    })


def _way(result, way_id):
    return next(row for row in result["ways"] if row["id"] == way_id)


class RecipientCheckTests(unittest.TestCase):
    def test_one_phone_means_no_one_else_for_pins(self):
        result = recipients.sos_recipient_check(_storage({"p1": _phone("Ana", "m1", "a")}))
        self.assertTrue(result["no_one_else"])
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])
        self.assertTrue(_way(result, "sos_pin")["no_one_else"])

    def test_two_people_clear_the_warning(self):
        result = recipients.sos_recipient_check(_storage({
            "p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b"),
        }))
        self.assertFalse(result["no_one_else"])
        self.assertEqual(1, _way(result, "duress_pin")["others_count"])
        self.assertEqual(["Ana", "Ben"], [row["name"] for row in _way(result, "sos_pin")["recipients"]])

    def test_a_wall_panel_is_nobody_and_never_gets_duress(self):
        panel = {**_phone("Hall", "m2", None), "rubise_usage_profile": "shared_alarm_interface"}
        result = recipients.sos_recipient_check(_storage({"p1": _phone("Ana", "m1", "a"), "p2": panel}))
        self.assertTrue(_way(result, "sos_pin")["no_one_else"])
        self.assertEqual(["Ana", "Hall"], [row["name"] for row in _way(result, "sos_pin")["recipients"]])
        self.assertEqual(["Ana"], [row["name"] for row in _way(result, "duress_pin")["recipients"]])

    def test_two_phones_of_one_person_are_not_someone_else(self):
        result = recipients.sos_recipient_check(_storage({
            "p1": _phone("Ana phone", "m1", "a"), "p2": _phone("Ana tablet", "m2", "a"),
        }))
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_a_fixed_panic_source_tells_a_lone_phone(self):
        result = recipients.sos_recipient_check(_storage(
            {"p1": _phone("Ana", "m1", "a")},
            sos={"sos_pin_enabled": False, "duress_pin_enabled": False, "trigger_sources": [
                {"id": "s1", "label": "Panic", "enabled": True, "profile": "sos"},
                {"id": "s2", "label": "Off", "enabled": False, "profile": "sos"},
            ]},
        ))
        self.assertEqual(["source:s1"], [row["id"] for row in result["ways"]])
        self.assertFalse(result["no_one_else"])

    def test_phone_button_excludes_only_that_phone(self):
        mobile = {"m1": {
            "status": "active", "usage_profile": "personal", "assigned_user_id": "a",
            "ha_user_id": "h", "installation_id": "i", "device_name": "Ana",
            "sos_button": {"enabled": True, "assigned_user_id": "a", "ha_user_id": "h", "installation_id": "i"},
        }}
        lone = recipients.sos_recipient_check(_storage(
            {"p1": _phone("Ana", "m1", "a")},
            sos={"sos_pin_enabled": False, "duress_pin_enabled": False}, mobile=mobile,
        ))
        self.assertTrue(_way(lone, "phone:m1")["no_one_else"])
        pair = recipients.sos_recipient_check(_storage(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            sos={"sos_pin_enabled": False, "duress_pin_enabled": False}, mobile=mobile,
        ))
        self.assertFalse(_way(pair, "phone:m1")["no_one_else"])

    def _with_escalation(self, devices, escalation, **kwargs):
        storage = _storage(devices, targets={"groups": [], "devices": ["p1"]}, **kwargs)
        storage.data["escalation"] = {"sos": escalation}
        return storage

    def test_a_real_escalation_contact_counts_as_someone_else(self):
        result = recipients.sos_recipient_check(self._with_escalation(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}},
        ))
        way = _way(result, "duress_pin")
        self.assertFalse(way["no_one_else"])
        self.assertEqual(["Ben"], [row["name"] for row in way["recipients"] if row.get("via_escalation")])

    def test_escalation_that_cannot_reach_anyone_does_not_count(self):
        ben = _phone("Ben", "m2", "b")
        cases = {
            "off": ({"p2": ben}, {"enabled": False, "targets": {"groups": [], "devices": ["p2"]}}),
            "empty": ({"p2": ben}, {"enabled": True, "targets": {"groups": [], "devices": []}}),
            "missing": ({}, {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}}),
            "disabled": ({"p2": {**ben, "enabled": False}},
                         {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}}),
            "unlinked": ({"p2": {**ben, "mobile_app_webhook_id": ""}},
                         {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}}),
            "same_person": ({"p2": _phone("Ana tablet", "m2", "a")},
                            {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}}),
            "empty_group": ({"p2": ben}, {"enabled": True, "targets": {"groups": ["nobody"], "devices": []}}),
        }
        for name, (extra, escalation) in cases.items():
            with self.subTest(name):
                result = recipients.sos_recipient_check(self._with_escalation(
                    {"p1": _phone("Ana", "m1", "a"), **extra}, escalation,
                ))
                self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_a_contact_who_turned_this_alert_off_does_not_count(self):
        storage = self._with_escalation(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}},
        )
        with patch.object(recipients, "direct_event_opted_out", return_value=True):
            result = recipients.sos_recipient_check(storage)
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_escalation_never_fires_with_notifications_off(self):
        result = recipients.sos_recipient_check(self._with_escalation(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}},
            enabled=False,
        ))
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_the_origin_is_not_its_own_escalation_contact(self):
        result = recipients.sos_recipient_check(self._with_escalation(
            {"p1": _phone("Ana", "m1", "a")},
            {"enabled": True, "targets": {"groups": [], "devices": ["p1"]}},
        ))
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_escalation_check_writes_nothing(self):
        storage = self._with_escalation(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            {"enabled": True, "targets": {"groups": [], "devices": ["p2"]}},
        )
        before = copy.deepcopy(storage.data)
        recipients.sos_recipient_check(storage)
        self.assertEqual(before, storage.data)

    def test_mirrors_are_not_people(self):
        devices = {
            "p1": _phone("Ana", "m1", "a"),
            "mirror": {"name": "Speaker", "enabled": True, "service": "notify.speaker",
                       "target_type": "mirror", "mirror_output": True},
        }
        with patch.object(recipients, "_is_notification_mirror",
                          side_effect=lambda target_id, _row: target_id == "mirror"):
            result = recipients.sos_recipient_check(_storage(devices))
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])
        self.assertNotIn("Speaker", repr(result))

    def test_disabled_notifications_mean_no_one(self):
        result = recipients.sos_recipient_check(_storage(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")}, enabled=False,
        ))
        self.assertTrue(result["no_one_else"])
        self.assertEqual([], _way(result, "sos_pin")["recipients"])

    def test_an_opted_out_phone_is_not_counted(self):
        devices = {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")}
        storage = _storage(devices)
        real = recipients.resolve_notification_route

        def without_ben(*args, **kwargs):
            route = real(*args, **kwargs)
            route.target_ids.discard("p2")
            return route

        with patch.object(recipients, "resolve_notification_route", side_effect=without_ben) as resolver:
            result = recipients.sos_recipient_check(storage)
        self.assertTrue(resolver.called)
        self.assertTrue(_way(result, "duress_pin")["no_one_else"])

    def test_draft_targets_are_checked_without_saving(self):
        storage = _storage(
            {"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")},
            targets={"groups": [], "devices": ["p1"]},
        )
        before = copy.deepcopy(storage.data)
        self.assertTrue(recipients.sos_recipient_check(storage)["no_one_else"])
        draft = {"notification_targets": {"groups": [], "devices": ["p1", "p2"]}}
        self.assertFalse(recipients.sos_recipient_check(storage, draft=draft)["no_one_else"])
        self.assertEqual(before, storage.data)

    def test_a_phone_that_moved_to_rubise_gets_one_alert_not_two(self):
        companion = {"name": "Pixel 9", "enabled": True, "target_type": "mobile_app",
                     "service": "notify.mobile_app_pixel_9"}
        rubise = {**_phone("Ana", "m1", "a"), "migrated_from_target_id": "companion",
                 "mobile_app_app_id": "eu.rubise.homealarm"}
        context = {"profile": "sos", "behavior": "loud_panic", "incident_id": "x"}
        storage = _storage({"rubise": rubise, "companion": companion})
        route = notifications.resolve_notification_route(storage, "sos_triggered", context, read_only=True)
        self.assertEqual({"rubise"}, route.target_ids)
        self.assertEqual(["same_phone_uses_rubise"],
                         [skip["failure_code"] for skip in route.skips if skip["device_id"] == "companion"])
        # The Companion copy stays the fallback if the RUBISE send is refused.
        self.assertEqual({"rubise": "companion"}, route.fallbacks)
        # While RUBISE cannot receive, the Companion copy is still sent.
        storage = _storage({"rubise": {**rubise, "enabled": False}, "companion": companion})
        route = notifications.resolve_notification_route(storage, "sos_triggered", context, read_only=True)
        self.assertIn("companion", route.target_ids)
        # Not a RUBISE app registration: RUBISE would refuse it, so keep both.
        storage = _storage({"rubise": {**rubise, "mobile_app_app_id": ""}, "companion": companion})
        route = notifications.resolve_notification_route(storage, "sos_triggered", context, read_only=True)
        self.assertIn("companion", route.target_ids)

    def test_one_phone_one_alert_only_while_rubise_can_deliver_now(self):
        companion = {"name": "Pixel 9", "enabled": True, "target_type": "mobile_app",
                     "service": "notify.mobile_app_pixel_9"}
        rubise = {**_phone("Ana", "m1", "a"), "migrated_from_target_id": "companion",
                 "mobile_app_app_id": "eu.rubise.homealarm", "rubise_profile_id": "p"}
        devices = {"rubise": rubise, "companion": companion}
        access = {"value": "allowed"}

        class Cloud:
            def access(self, profile, device):
                return access["value"]

        class Bridge:
            cloud = Cloud()

            def handles(self, target):
                return True

        hass = type("Hass", (), {})()
        hass.data = {"home_alarm": {"mobile_protocol_manager": type(
            "Manager", (), {"_native_delivery_bridge": Bridge()})()}}
        live = {"error": ""}
        with patch.object(notifications, "_live_mobile_registration_error",
                          side_effect=lambda *_args: live["error"]):
            self.assertEqual({"companion": "rubise"},
                             notifications.same_phone_companion_ids(devices, devices, hass=hass))
            # Held by the bridge or cloud access: keep the Companion copy.
            for state in ("held", "lost"):
                access["value"] = state
                self.assertEqual({}, notifications.same_phone_companion_ids(devices, devices, hass=hass))
            access["value"] = "allowed"
            # No live registration: keep the Companion copy.
            live["error"] = "mobile_registration_missing"
            self.assertEqual({}, notifications.same_phone_companion_ids(devices, devices, hass=hass))
        # The shared helper used by escalations, Sensor Alert rules and repeats.
        storage = _storage(devices)
        self.assertEqual({"rubise"}, notifications.without_same_phone_companions(storage, {"rubise", "companion"}))
        self.assertEqual({"rubise": "companion"}, notifications.same_phone_fallbacks(storage, ["rubise", "companion"]))
        self.assertEqual(["rubise"], notifications.independent_delivery_ids(
            storage, "sos_escalation", {"incident_id": "x"}, ["rubise", "companion"]))
        # Without the migration link two registrations may be two phones.
        storage = _storage({"rubise": {**rubise, "migrated_from_target_id": ""}, "companion": companion})
        context = {"profile": "sos", "behavior": "loud_panic", "incident_id": "x"}
        route = notifications.resolve_notification_route(storage, "sos_triggered", context, read_only=True)
        self.assertEqual({"rubise", "companion"}, route.target_ids)

    def test_the_real_route_decides_delivery_and_the_check(self):
        storage = _storage({"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")})
        context = {"profile": "sos", "behavior": "loud_panic", "incident_id": "x"}
        route = notifications.resolve_notification_route(storage, "sos_triggered", context, read_only=True)
        self.assertEqual({"p1", "p2"}, route.target_ids)


class SafeTestTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.hass = type("Hass", (), {"data": {"home_alarm": {}}})()
        self.storage = _storage({"p1": _phone("Ana", "m1", "a"), "p2": _phone("Ben", "m2", "b")})

    async def _send(self, **kwargs):
        calls = []

        async def fake_send(hass, storage, event_type, context, **options):
            calls.append((event_type, context, options))
            options["delivery_reports"][options["target_device_id"]] = {"accepted": True}
            return {options["target_device_id"]}

        with patch.object(recipients, "async_send_notification", side_effect=fake_send):
            result = await recipients.async_send_safe_test(self.hass, self.storage, **kwargs)
        return result, calls

    async def test_is_marked_test_and_never_reaches_a_mirror_or_incident(self):
        before = copy.deepcopy(self.storage.data)
        result, calls = await self._send()
        self.assertTrue(result["ok"])
        self.assertEqual({"Ana", "Ben"}, {row["name"] for row in result["results"]})
        self.assertEqual({"sent"}, {row["outcome"] for row in result["results"]})
        for event_type, context, options in calls:
            self.assertEqual("sensor_alert", event_type)
            self.assertIs(True, context["test"])
            self.assertEqual("info", context["severity"])
            self.assertIs(False, options["_include_mirrors"])
            text = (context["notification_title"] + context["notification_message"]).lower()
            self.assertNotIn("duress", text)
            self.assertNotIn("sos", text)
        self.assertEqual(before, self.storage.data)

    async def test_has_a_cooldown(self):
        await self._send()
        result, calls = await self._send()
        self.assertEqual("safe_test_cooldown", result["error"])
        self.assertEqual([], calls)

    async def test_reports_a_failed_phone(self):
        async def failing(hass, storage, event_type, context, **options):
            if options["target_device_id"] == "p2":
                raise OSError("offline")
            options["delivery_reports"]["p1"] = {"accepted": True}
            return {"p1"}

        with patch.object(recipients, "async_send_notification", AsyncMock(side_effect=failing)):
            result = await recipients.async_send_safe_test(self.hass, self.storage)
        self.assertEqual({"Ana": "sent", "Ben": "failed"},
                         {row["name"]: row["outcome"] for row in result["results"]})

    async def test_only_a_matching_device_receipt_changes_sent_to_received(self):
        async def send(hass, storage, event_type, context, **options):
            target_id = options["target_device_id"]
            options["delivery_reports"][target_id] = {
                "accepted": True, "receipt_supported": True, "history_id": f"history-{target_id}",
            }

        with patch.object(recipients, "async_send_notification", AsyncMock(side_effect=send)) as sender:
            result = await recipients.async_send_safe_test(self.hass, self.storage)
            test_id = result["test_id"]
            self.assertEqual(["sent", "sent"], [row["outcome"] for row in result["results"]])
            self.assertIsNone(recipients.sos_safe_test_status(self.hass, self.storage, "different-test"))

            records = [
                {"id": "unrelated", "receipt_state": "receipt_confirmed", "receipt_confirmed_at": "2026-12-01T10:00:00Z"},
                {"id": "history-p2", "receipt_state": "awaiting_receipt", "ha_accepted_at": "2026-12-01T10:00:00Z"},
                {"id": "history-p1", "receipt_state": "receipt_confirmed_late", "receipt_confirmed_at": "2026-12-01T10:00:00Z"},
            ]
            self.storage.data["notifications"]["history"] = {"records": records}
            status = recipients.sos_safe_test_status(self.hass, self.storage, test_id)
            self.assertEqual(test_id, status["test_id"])
            self.assertEqual(["received", "sent"], [row["outcome"] for row in status["results"]])
            self.assertTrue(status["results"][0]["receipt_confirmed"])
            self.assertNotIn("history-p1", repr(status))

            records[1].update(receipt_state="receipt_confirmed", receipt_confirmed_at="2026-12-01T10:00:00Z")
            status = recipients.sos_safe_test_status(self.hass, self.storage, test_id)
            self.assertNotIn("test_id", status)
            self.assertEqual(["received", "received"], [row["outcome"] for row in status["results"]])
            self.assertEqual(sender.await_count, 2)

    async def test_receipts_for_two_recent_tests_stay_independent(self):
        now = 100.0
        run = "first"

        async def send(hass, storage, event_type, context, **options):
            target_id = options["target_device_id"]
            options["delivery_reports"][target_id] = {
                "accepted": True, "receipt_supported": True, "history_id": f"{run}-{target_id}",
            }

        with (
            patch.object(recipients, "time", SimpleNamespace(monotonic=lambda: now)),
            patch.object(recipients, "async_send_notification", AsyncMock(side_effect=send)),
        ):
            first = await recipients.async_send_safe_test(self.hass, self.storage)
            now += recipients.SAFE_TEST_COOLDOWN_SECONDS
            run = "second"
            second = await recipients.async_send_safe_test(self.hass, self.storage)
            self.storage.data["notifications"]["history"] = {"records": [
                {"id": "first-p1", "receipt_state": "receipt_confirmed_late",
                 "receipt_confirmed_at": "2026-12-01T10:00:00Z"},
            ]}
            first_status = recipients.sos_safe_test_status(self.hass, self.storage, first["test_id"])
            second_status = recipients.sos_safe_test_status(self.hass, self.storage, second["test_id"])
            self.assertEqual(["received", "sent"], [row["outcome"] for row in first_status["results"]])
            self.assertEqual(["sent", "sent"], [row["outcome"] for row in second_status["results"]])

            now = 100.0 + recipients.SAFE_TEST_STATUS_SECONDS
            self.assertIsNone(recipients.sos_safe_test_status(self.hass, self.storage, first["test_id"]))
            self.assertIsNotNone(recipients.sos_safe_test_status(self.hass, self.storage, second["test_id"]))


if __name__ == "__main__":
    unittest.main()
