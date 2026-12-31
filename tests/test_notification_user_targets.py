"""A person as a notification target: their own phones, once each."""

from __future__ import annotations

import importlib
import unittest

from tests.test_sos_refinement import notifications

package = notifications.__name__.rsplit(".", 1)[0]
recipients = importlib.import_module(f"{package}.sos_recipients")
subscriptions = importlib.import_module(f"{package}.notification_subscriptions")


class _Storage:
    def __init__(self, data):
        self.data = data


def _rubise(name, mobile_id, owner, **extra):
    return {
        "name": name, "enabled": True, "service": f"notify.{mobile_id}",
        "target_type": "rubise_native_app", "rubise_mobile_device_id": mobile_id,
        "rubise_assigned_user_id": owner, "rubise_mobile_status": "active",
        "mobile_app_webhook_id": f"hook-{mobile_id}",
        "mobile_app_app_id": "eu.rubise.homealarm", **extra,
    }


def _companion(name, service, owner):
    return {
        "name": name, "enabled": True, "service": service, "target_type": "mobile_app",
        "companion_security": {"assigned_user_id": owner},
    }


def _storage(devices, users_target, *, users=None):
    return _Storage({
        "users": users if users is not None else [
            {"id": "ana", "name": "Ana", "role": "admin"},
            {"id": "rui", "name": "Rui", "role": "user"},
            {"id": "off", "name": "Off", "role": "user", "enabled": False},
        ],
        "notifications": {
            "enabled": True, "devices": devices, "groups": {},
            "rules": {"sos_triggered": {
                "enabled": True,
                "target": {"groups": [], "devices": [], "users": users_target},
            }},
        },
        "security": {"sos": {"enabled": True, "trigger_sources": []}},
        "mobile_app": {"devices": {}},
    })


def _route(storage):
    return notifications.resolve_notification_route(
        storage, "sos_triggered",
        {"profile": "sos", "behavior": "loud_panic", "severity": "emergency", "incident_id": "t"},
        read_only=True,
    )


class UserTargetRouteTests(unittest.TestCase):
    def test_a_person_reaches_only_their_own_enabled_phones(self):
        devices = {
            "rubise_app_ana": _rubise("Pixel 9", "m-ana", "ana"),
            "mobile_app_pixel_9": _companion("Pixel 9", "notify.mobile_app_pixel_9", "ana"),
            "rubise_app_rui": _rubise("Pixel 9", "m-rui", "rui"),
            "rubise_app_old": _rubise("Old", "m-old", "ana", enabled=False),
        }
        route = _route(_storage(devices, ["ana"]))
        self.assertEqual(route.target_ids, {"rubise_app_ana", "mobile_app_pixel_9"})
        self.assertEqual(
            route.target_origins["rubise_app_ana"],
            {"type": "user", "id": "ana", "name": "Ana"},
        )

    def test_a_phone_with_both_apps_is_told_once_through_rubise(self):
        devices = {
            "mobile_app_pixel_9": _companion("Pixel 9", "notify.mobile_app_pixel_9", "ana"),
            "rubise_app_ana": _rubise(
                "Pixel 9", "m-ana", "ana", migrated_from_target_id="mobile_app_pixel_9",
            ),
        }
        storage = _storage(devices, ["ana"])
        ids = notifications.independent_delivery_ids(
            storage, "sos_triggered", {"profile": "sos"}, sorted(_route(storage).target_ids),
        )
        self.assertEqual(ids, ["rubise_app_ana"])

    def test_disabled_missing_and_phoneless_people_reach_nobody_and_say_why(self):
        devices = {"rubise_app_off": _rubise("Off", "m-off", "off")}
        route = _route(_storage(devices, ["off", "ghost", "rui"]))
        self.assertEqual(route.target_ids, set())
        reasons = {
            skip["requested_target_id"]: skip["failure_code"]
            for skip in route.skips if skip.get("requested_target_type") == "user"
        }
        self.assertEqual(reasons, {
            "off": "user_disabled", "ghost": "user_disabled", "rui": "user_has_no_device",
        })

    def test_readiness_counts_a_person_with_a_phone_as_a_recipient(self):
        storage = _storage({"rubise_app_ana": _rubise("Pixel 9", "m-ana", "ana")}, ["ana"])
        self.assertNotIn("sos_triggered", notifications.notification_rules_without_recipients(storage))
        lonely = _storage({}, ["rui"])
        self.assertIn("sos_triggered", notifications.notification_rules_without_recipients(lonely))

    def test_what_you_receive_names_the_person(self):
        devices = {"rubise_app_ana": _rubise("Pixel 9", "m-ana", "ana")}
        storage = _storage(devices, ["ana"])
        recipients_by_device = subscriptions.rule_recipients(
            storage.data["notifications"], storage.data["notifications"]["rules"]["sos_triggered"],
            security_admin_fallback=lambda: [],
            user_members=lambda user_id: notifications.assigned_user_target_ids(
                storage, devices, user_id, mutate=False,
            ),
        )
        self.assertEqual(recipients_by_device, {"rubise_app_ana": ["user:ana"]})


class SosRecipientCheckPeopleTests(unittest.TestCase):
    def test_draft_people_are_checked_and_phoneless_people_flagged(self):
        devices = {
            "rubise_app_ana": _rubise("Pixel 9", "m-ana", "ana"),
            "mobile_app_rui": _companion("Pixel 9", "notify.mobile_app_rui", "rui"),
        }
        storage = _storage(devices, [])
        result = recipients.sos_recipient_check(storage, draft={
            "notification_targets": {"groups": [], "devices": [], "users": ["ana", "rui", "off"]},
        })
        people = {person["id"]: person for person in result["people"]}
        self.assertEqual(people["ana"]["device_ids"], ["rubise_app_ana"])
        self.assertTrue(people["rui"]["reachable"])
        self.assertEqual(
            [(p["id"], p["reason"]) for p in result["people_without_phone"]],
            [("off", "user_disabled")],
        )
        # Two phones called "Pixel 9": each row says which app and whose.
        rows = {
            row["id"]: (row["app"], row["owner_name"])
            for way in result["ways"] for row in way["recipients"]
        }
        self.assertEqual(rows["rubise_app_ana"], ("rubise_app", "Ana"))
        self.assertEqual(rows["mobile_app_rui"], ("companion_app", "Rui"))


if __name__ == "__main__":
    unittest.main()
