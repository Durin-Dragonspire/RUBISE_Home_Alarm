"""A duress disarm must look like any other disarm to everyone who can read history."""
from __future__ import annotations

import unittest
from unittest.mock import patch

from tests import test_companion_action_authorization as companion
from tests.test_sos_refinement import storage_module

DURESS_PIN, ANA_PIN, BOB_PIN = "4444", "7890", "0012"
# These necessarily differ between two separate commands.
VOLATILE = {"ts", "correlation_id"}


class DuressHistoryTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        fixture = companion.CompanionActionAuthorizationTests().fixture(native=True)
        self.storage, self.alarm = fixture.storage, fixture.alarm
        self.storage.data["users"] = [
            {"id": "resident", "name": "Ana", "role": "admin", "enabled": True,
             "pin_hash": storage_module.hash_pin(ANA_PIN)},
            {"id": "bob", "name": "Bob", "role": "user", "enabled": True,
             "pin_hash": storage_module.hash_pin(BOB_PIN)},
        ]
        self.storage.get_sos_config().update(
            enabled=True, duress_pin_enabled=True, sos_pin_enabled=False,
            duress_pin_hash=storage_module.hash_pin(DURESS_PIN),
        )

    def rows(self):
        return [row for rows in self.storage.data.get("user_activity_log", {}).values() for row in rows]

    async def disarm(self, code, source, command="disarm", **context):
        """One disarm from an armed house; returns the history rows it wrote."""
        self.storage.data["user_activity_log"] = {"2026-01-01": [{
            "ts": "2026-01-01T00:00:00.000+00:00", "user_id": "resident", "user_name": "Ana",
            "action": "arm_away", "result": "success",
        }]}
        self.alarm._state, self.alarm._alarm_incident_id = "triggered", "incident"
        if source is None:
            await self.alarm._async_service_action(command, code)
        else:
            result = await self.alarm.async_execute_card_command(
                command, code=code, source=source, request_id="request", source_context=context,
            )
            self.assertTrue(result["accepted"])
        self.assertEqual(self.alarm._state, "disarmed")
        return self.rows()[1:]

    def assert_same(self, ordinary, duress):
        strip = lambda rows: [{key: value for key, value in row.items() if key not in VOLATILE} for row in rows]
        self.assertTrue(ordinary)
        self.assertEqual(strip(ordinary), strip(duress))
        self.assertEqual([list(row) for row in ordinary], [list(row) for row in duress])
        text = str(duress).lower()
        self.assertNotIn("duress", text)
        self.assertNotIn("sos", text)

    async def test_duress_and_ordinary_rows_match_on_every_channel(self):
        channels = {
            "service": (None, {}),
            "card": ("lovelace_card", {}),
            "control api": ("rubise_control_api", {}),
            "keypad": ("esphome_alarm_panel", {"managed_device_id": "panel", "esphome_node_name": "hall"}),
            "notification": ("notification_action", {"notification_target_device_id": "rubise_app_phone"}),
        }
        for name, (source, context) in channels.items():
            with self.subTest(channel=name):
                ordinary = await self.disarm(ANA_PIN, source, **context)
                duress = await self.disarm(DURESS_PIN, source, **context)
                self.assertEqual(self.storage.get_sos_runtime()["sos_profile"], "duress")
                self.assert_same(ordinary, duress)
                self.storage.get_sos_runtime().update(sos_active=False)

    async def test_false_alarm_under_duress_writes_the_same_two_rows(self):
        ordinary = await self.disarm(ANA_PIN, "lovelace_card", "false_alarm")
        duress = await self.disarm(DURESS_PIN, "lovelace_card", "false_alarm")
        self.assertEqual([row["action"] for row in duress], ["disarm", "false_alarm"])
        self.assert_same(ordinary, duress)

    async def test_wrong_pins_before_it_are_noted_the_same_way(self):
        found = []
        for pin in (ANA_PIN, DURESS_PIN):
            self.alarm._state = "armed_home"
            self.storage.data["user_activity_log"] = {}
            with self.assertRaises(Exception):
                await self.alarm._async_service_action("disarm", "1111")
            await self.alarm._async_service_action("disarm", pin)
            found.append(self.rows()[-1].get("prior_failures"))
        self.assertEqual(found, [1, 1])

    async def test_the_phone_owner_is_named_before_whoever_armed(self):
        self.storage.data["notifications"]["devices"]["rubise_app_phone"]["companion_security"][
            "assigned_user_id"] = "bob"
        self.storage.data["notifications"]["devices"]["rubise_app_phone"]["rubise_assigned_user_id"] = "bob"
        rows = await self.disarm(
            DURESS_PIN, "notification_action", notification_target_device_id="rubise_app_phone")
        self.assertEqual((rows[0]["user_id"], rows[0]["user_name"]), ("bob", "Bob"))

    async def test_with_nobody_to_name_it_is_the_row_of_a_disarm_without_a_pin(self):
        self.storage.data["user_activity_log"] = {}
        self.alarm._state = "armed_home"
        await self.alarm._async_service_action("disarm", DURESS_PIN)
        row = self.rows()[0]
        self.assertEqual(
            (row["user_id"], row["user_name"], row["auth_method"]),
            ("home_assistant_service", "Home Assistant service", "home_assistant_service_no_pin"),
        )

    async def test_a_hold_gesture_under_duress_is_recorded_as_a_plain_disarm(self):
        self.alarm._state = "armed_home"
        await self.alarm._trigger_sos(
            "esphome", {"source": "esphome_alarm_panel", "managed_device_id": "panel", "profile": "duress",
                        "gesture": "hold", "intent": "duress"}, "silent_duress")
        row = self.rows()[0]
        self.assertEqual((row["action"], row["auth_method"]), ("disarm", "esphome_panel_no_pin"))
        self.assertNotIn("duress", str(row))

    async def test_the_admin_audit_still_holds_the_truth(self):
        await self.disarm(DURESS_PIN, "lovelace_card")
        self.assertEqual(self.storage.data["sos_audit_log"][-1]["profile"], "duress")

    async def test_a_failed_history_write_does_not_stop_the_incident(self):
        self.alarm._state = "armed_home"
        with patch.object(self.storage, "log_user_activity", side_effect=RuntimeError("full")):
            await self.alarm._async_service_action("disarm", DURESS_PIN)
        self.assertTrue(self.storage.get_sos_runtime()["sos_active"])


class SecureNotificationHistoryTests(unittest.IsolatedAsyncioTestCase):
    async def history(self, prepare=lambda f: None):
        harness = companion.CompanionActionAuthorizationTests()
        f = harness.fixture()
        action = harness.issue(f)
        prepare(f)
        await harness.tap(f, action)
        return [row for rows in f.storage.data.get("user_activity_log", {}).values() for row in rows]

    async def test_one_tap_writes_one_row(self):
        rows = await self.history()
        self.assertEqual([(r["user_id"], r["action"], r["result"]) for r in rows], [("resident", "disarm", "success")])

    async def test_a_refusal_names_the_person(self):
        rows = await self.history(lambda f: f.user.update(enabled=False))
        self.assertEqual(
            [(r["user_id"], r["user_name"], r["action"], r["result"], r["details"]) for r in rows],
            [("resident", "Resident", "disarm", "failure", "secure_action_permission_denied")],
        )


if __name__ == "__main__":
    unittest.main()
