"""The background check-in authority: renewable, revocable, and never a command."""
from __future__ import annotations

import ast
import base64
import copy
import json
from pathlib import Path
import sys
import types
import unittest
from datetime import datetime

from aiohttp import web
import voluptuous as vol

import test_profile_auth as profile_fixture
from test_profile_auth import PACKAGE, auth

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
DAY = 86400


class CheckinAuthorityTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.fixture = profile_fixture.ProfileAuthTests(methodName="runTest")
        await self.fixture.asyncSetUp()
        self.authority = self.fixture.authority
        self.session = await self.fixture.login()
        self.start = self.fixture.now

    def proof(self, operation="notification_catchup"):
        return self.fixture.proof(operation=operation)

    async def issue(self):
        principal, issued = await self.authority.async_notification_catchup(
            user_id="alice", refresh_token=self.session["refresh_token"], **self.proof())
        self.assertEqual("notification_catchup", principal.scope)
        return issued["checkin_token"]

    async def check_in(self, token):
        return await self.authority.async_notification_catchup(
            user_id="alice", checkin_token=token, **self.proof())

    async def assert_refused(self, token):
        with self.assertRaises(auth.ProfileAuthError):
            await self.check_in(token)

    async def test_it_outlives_the_thirty_day_session_while_in_use(self):
        token = await self.issue()
        self.fixture.now = self.start + 29 * DAY
        await self.check_in(token)
        self.fixture.now = self.session["refresh_expires_at"] + 1
        principal, issued = await self.check_in(token)
        self.assertEqual("phone-1", principal.device_id)
        self.assertIsNone(issued)

    async def test_it_lapses_after_thirty_unused_days(self):
        token = await self.issue()
        self.fixture.now = self.start + auth.CHECKIN_TTL + 1
        await self.assert_refused(token)

    async def test_it_stops_at_the_180_day_cap_however_often_it_is_used(self):
        token = await self.issue()
        for day in range(20, 180, 20):
            self.fixture.now = self.start + day * DAY
            await self.check_in(token)
        self.fixture.now = self.start + 179 * DAY
        await self.check_in(token)
        self.fixture.now = self.start + auth.CHECKIN_CAP + 1
        await self.assert_refused(token)

    async def test_a_routine_check_in_writes_nothing(self):
        token = await self.issue()
        saved = copy.deepcopy(self.fixture.store.saved)
        self.fixture.now += 60
        await self.check_in(token)
        self.assertEqual(saved, self.fixture.store.saved)

    async def test_only_a_hash_is_stored(self):
        token = await self.issue()
        self.assertNotIn(token, json.dumps(self.fixture.store.saved))

    async def test_the_token_alone_is_useless_without_a_fresh_device_signature(self):
        token = await self.issue()
        proof = self.proof()
        await self.authority.async_notification_catchup(user_id="alice", checkin_token=token, **proof)
        with self.assertRaises(auth.ProfileAuthError):  # replayed proof
            await self.authority.async_notification_catchup(user_id="alice", checkin_token=token, **proof)
        with self.assertRaises(auth.ProfileAuthError):  # proof for another operation
            await self.authority.async_notification_catchup(
                user_id="alice", checkin_token=token, **self.proof("notification_sync"))

    async def test_wrong_token_or_person_is_refused(self):
        token = await self.issue()
        await self.assert_refused(token + "x")
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_notification_catchup(
                user_id="bob", checkin_token=token, **self.fixture.proof(
                    operation="notification_catchup", user_id="bob"))

    async def test_exactly_one_kind_of_authority_is_required(self):
        token = await self.issue()
        for tokens in ({}, {"checkin_token": token, "refresh_token": self.session["refresh_token"]}):
            with self.assertRaises(auth.ProfileAuthError):
                await self.authority.async_notification_catchup(user_id="alice", **tokens, **self.proof())

    async def test_sign_out_revokes_it(self):
        token = await self.issue()
        await self.authority.async_logout(self.session["access_token"], **self.fixture.context)
        await self.assert_refused(token)

    async def test_user_invalidation_revokes_it(self):
        token = await self.issue()
        await self.authority.async_invalidate_user("alice")
        await self.assert_refused(token)

    async def test_device_invalidation_revokes_it(self):
        token = await self.issue()
        await self.authority.async_invalidate_device("phone-1")
        await self.assert_refused(token)

    async def test_a_new_security_epoch_revokes_it(self):
        token = await self.issue()
        self.fixture.devices.record["security_epoch"] += 1
        await self.assert_refused(token)

    async def test_reassigning_the_phone_revokes_it(self):
        token = await self.issue()
        self.fixture.devices.record["assigned_user_id"] = "bob"
        await self.assert_refused(token)

    async def test_a_disabled_phone_is_refused(self):
        token = await self.issue()
        self.fixture.devices.record["status"] = "disabled"
        await self.assert_refused(token)

    async def test_restoring_a_backup_revokes_it(self):
        token = await self.issue()
        exported = await self.authority.async_export_recovery()
        self.assertEqual({}, exported["checkins"])
        await self.authority.async_restore_recovery({**exported, "checkins": {"phone-1": {"forged": True}}})
        self.assertEqual({}, self.fixture.store.saved["checkins"])
        await self.assert_refused(token)

    async def test_invalidating_all_sessions_revokes_it(self):
        token = await self.issue()
        await self.authority.async_invalidate_all_sessions()
        await self.assert_refused(token)

    async def test_it_survives_a_restart(self):
        token = await self.issue()
        await self.authority.async_load()
        await self.check_in(token)

    async def test_it_grants_no_command_or_session_authority(self):
        token = await self.issue()
        self.fixture.now = self.start + 29 * DAY
        await self.check_in(token)
        self.fixture.now = self.session["refresh_expires_at"] + 1
        await self.check_in(token)
        # Every command path gates on this, so an idle phone stays locked out.
        self.assertFalse(self.authority.has_device_authority("phone-1"))
        context = self.fixture.context
        for attempt in (
            lambda: self.authority.require_session(token, **context),
            lambda: self.authority.require_session(f"phone-1.{token}", **context),
            lambda: self.authority.require_notification_sync(
                token, user_id="alice", **self.proof("notification_sync")),
            lambda: self.authority.require_notification_action(
                token, user_id="alice", **self.proof("notification_action")),
            lambda: self.authority.require_background_departure(token, user_id="alice", **context),
        ):
            with self.assertRaises(auth.ProfileAuthError):
                attempt()
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(token, user_id="alice", **self.proof("renew"))


class CheckinHttpTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.fixture = profile_fixture.ProfileAuthTests(methodName="runTest")
        await self.fixture.asyncSetUp()
        self.session = await self.fixture.login()
        self.reads = []
        self.intervals = []
        self.visible = []
        self.channel_states = []
        self.precisions = []
        self.forgotten = []
        self.receipts = []
        self.result = {"alarm_state": "armed_away", "alarm_revision": 4, "missed": []}

        async def initialize():
            return None

        async def catch_up(profile, device, acknowledged, interval_seconds=None, visible_incidents=(),
                           channel_state=None, location_precision=None):
            self.channel_states.append(channel_state)
            self.precisions.append(location_precision)
            self.intervals.append(interval_seconds)
            self.visible.append(list(visible_incidents))
            self.reads.append((profile, device, acknowledged))
            return dict(self.result)

        async def forget_missed(profile, device, delivery):
            self.forgotten.append(delivery)

        async def record(hass, storage, devices, message, ha_user_id):
            self.receipts.append(message)
            return {"accepted": True}

        bridge = types.ModuleType(f"{PACKAGE}.mobile_delivery_bridge")
        bridge.service_for = lambda manager: types.SimpleNamespace(
            initialize=initialize, catch_up=catch_up, confirm_receipt=lambda *args, displayed_at: None,
            forget_missed=forget_missed)
        sys.modules[bridge.__name__] = bridge
        namespace = {
            "__name__": f"{PACKAGE}.mobile_api", "__package__": PACKAGE, "vol": vol,
            "HomeAssistantView": object,
            "datetime": datetime,
            "RECEIPT_STAGES": {"app_received", "displayed", "opened", "dismissed", "action_selected"},
            "_strict_nonnegative_int": lambda value: value,
            "_profile_auth": lambda hass: self.fixture.authority,
            "_storage": lambda hass: self.fixture.storage,
            "_devices": lambda hass: self.fixture.devices,
            "_manager": lambda hass: object(), "async_record_mobile_notification_receipt": record,
            "MobileProtocolError": ValueError,
            "_LOGGER": types.SimpleNamespace(warning=lambda *a, **k: None),
            "_widget_json": lambda value, status=200: web.json_response(value, status=status),
        }
        tree = ast.parse((ROOT / "mobile_api.py").read_text(encoding="utf-8"))
        nodes = [node for node in tree.body if (isinstance(node, ast.ClassDef) and node.name in {
            "MobileNotificationSyncView", "MobileNotificationCatchupView"})
            or (isinstance(node, ast.Assign) and any(
                getattr(target, "id", "") == "_PERMANENT_RECEIPT_ERRORS" for target in node.targets))
            or (isinstance(node, ast.FunctionDef) and node.name == "_receipt_time")]
        exec(compile(ast.Module(body=nodes, type_ignores=[]), str(ROOT / "mobile_api.py"), "exec"), namespace)
        self.view = namespace["MobileNotificationCatchupView"]()

    def body(self, **authority):
        proof = self.fixture.proof(operation="notification_catchup")
        return {"schema_version": 1, "profile_id": proof["profile_id"],
                "installation_id": proof["installation_id"], "user_id": "alice",
                "authorization": proof["authorization"], **authority}

    def request(self, body):
        class Request(dict):
            app = {"hass": object()}
            content_length = len(json.dumps(body))

            async def json(self):
                return body

        return Request(hass_user=types.SimpleNamespace(id="shared-ha"))

    async def post(self, body):
        result = await self.view.post(self.request(body))
        return result.status, json.loads(result.text)

    def as_panel(self, **changes):
        self.fixture.devices.record.update(
            {"usage_profile": "shared_alarm_interface", "approved_usage_profile": "shared_alarm_interface",
             "assigned_user_id": None, **changes})

    def panel_body(self, **extra):
        proof = self.fixture.proof(operation="notification_catchup", user_id="")
        return {"schema_version": 1, "profile_id": proof["profile_id"],
                "installation_id": proof["installation_id"], "user_id": "",
                "authorization": proof["authorization"], **extra}

    async def test_an_alarm_panel_checks_in_with_its_device_alone(self):
        self.as_panel()
        status, result = await self.post(self.panel_body())
        self.assertEqual(200, status)
        # Nothing to keep or renew, and the next check-in needs no extra request.
        self.assertNotIn("checkin_token", result)
        self.assertIn("challenge_id", result["next_challenge"])
        self.assertEqual("", json.loads(base64.b64decode(result["next_challenge"]["challenge"]))["user_id"])

    async def test_the_same_panel_proof_never_works_twice(self):
        self.as_panel()
        body = self.panel_body()
        self.assertEqual(200, (await self.post(body))[0])
        self.assertEqual(403, (await self.post(body))[0])

    async def test_only_an_approved_active_alarm_panel_may_leave_out_the_person(self):
        self.assertEqual(403, (await self.post(self.panel_body()))[0])
        for changes in ({"usage_profile": "notification_only"}, {"approved_usage_profile": None},
                        {"status": "signed_out"}, {"role_request": {"status": "rejected"}, "status": "pending"}):
            with self.subTest(changes):
                self.fixture.devices.record.update(status="active", role_request=None)
                self.as_panel()
                body = self.panel_body()
                self.as_panel(**changes)
                self.assertEqual(403, (await self.post(body))[0])

    async def test_a_panel_that_stops_being_one_during_the_check_in_gets_nothing(self):
        self.as_panel()
        principal, _ = await self.fixture.authority.async_notification_catchup(
            user_id="", **self.fixture.proof(operation="notification_catchup", user_id=""))
        self.fixture.authority.recheck_notification_catchup(principal)
        self.fixture.devices.record["usage_profile"] = "personal"
        with self.assertRaises(auth.ProfileAuthError):
            self.fixture.authority.recheck_notification_catchup(principal)

    async def test_a_panel_cannot_borrow_a_persons_authority(self):
        token = self.session["refresh_token"]
        self.as_panel()
        self.assertEqual(400, (await self.post(self.panel_body(refresh_token=token)))[0])
        self.assertEqual(403, (await self.post(self.body(refresh_token=token)))[0])
        self.assertEqual(400, (await self.post(self.body()))[0])

    async def test_first_check_in_issues_authority_and_the_next_challenge(self):
        status, result = await self.post(self.body(refresh_token=self.session["refresh_token"]))
        self.assertEqual(200, status)
        self.assertIn("checkin_token", result)
        self.assertIn("challenge_id", result["next_challenge"])
        status, second = await self.post(self.body(checkin_token=result["checkin_token"]))
        self.assertEqual(200, status)
        self.assertNotIn("checkin_token", second)

    async def test_it_reads_only_the_proven_phone(self):
        await self.post(self.body(refresh_token=self.session["refresh_token"], acknowledged=["d1"]))
        self.assertEqual([("server-1", "phone-1", ["d1"])], self.reads)

    async def test_a_rate_limited_check_in_records_nothing(self):
        self.result = {"retry_after": 12}
        receipt = {"notification_id": "d", "delivery_id": "d", "stage": "displayed",
                   "observed_at": "2026-11-21T10:00:00Z", "idempotency_key": "key"}
        status, result = await self.post(self.body(
            refresh_token=self.session["refresh_token"], receipts=[receipt]))
        self.assertEqual(429, status)
        self.assertEqual(12, result["retry_after"])
        self.assertIn("next_challenge", result)
        self.assertEqual([], self.receipts)

    async def test_receipts_are_accepted_on_a_check_in(self):
        receipt = {"notification_id": "d", "delivery_id": "d", "stage": "displayed",
                   "observed_at": "2026-11-21T10:00:00Z", "idempotency_key": "key"}
        status, result = await self.post(self.body(
            refresh_token=self.session["refresh_token"], receipts=[receipt]))
        self.assertEqual(200, status)
        self.assertEqual(["key"], result["accepted_receipts"])

    async def test_an_alert_reported_as_shown_is_not_returned_as_missed(self):
        receipts = [{"notification_id": "d9", "delivery_id": "d9", "stage": stage,
                     "observed_at": "2026-11-21T10:00:00Z", "idempotency_key": stage}
                    for stage in ("displayed", "dismissed", "app_received")]
        status, _ = await self.post(self.body(
            refresh_token=self.session["refresh_token"], acknowledged=["d1"], receipts=receipts))
        self.assertEqual(200, status)
        self.assertEqual(["d1", "d9"], self.reads[0][2])
        self.assertEqual(["d9"], self.forgotten)

    async def test_it_needs_exactly_one_authority(self):
        self.assertEqual(400, (await self.post(self.body()))[0])
        self.assertEqual(400, (await self.post(self.body(
            refresh_token=self.session["refresh_token"], checkin_token="token")))[0])

    async def test_a_bad_token_is_refused_and_reads_nothing(self):
        status, result = await self.post(self.body(checkin_token="wrong"))
        self.assertEqual(403, status)
        self.assertEqual("checkin_authority_invalid", result["code"])
        self.assertEqual([], self.reads)

    async def test_a_used_challenge_does_not_tell_the_phone_to_drop_its_authority(self):
        status, issued = await self.post(self.body(refresh_token=self.session["refresh_token"]))
        self.assertEqual(200, status)
        body = self.body(checkin_token=issued["checkin_token"])
        self.assertEqual(200, (await self.post(dict(body)))[0])
        status, result = await self.post(dict(body))
        self.assertEqual(403, status)
        self.assertEqual("notification_catchup_unavailable", result["code"])

    async def test_the_phone_reports_its_check_in_interval_within_bounds(self):
        status, _ = await self.post(self.body(
            refresh_token=self.session["refresh_token"], interval_seconds=900))
        self.assertEqual(200, status)
        self.assertEqual([900], self.intervals)
        status, _ = await self.post(self.body(
            refresh_token=self.session["refresh_token"], interval_seconds=5))
        self.assertEqual(400, status)

    async def test_the_phone_can_name_the_alerts_it_is_showing(self):
        status, result = await self.post(self.body(
            refresh_token=self.session["refresh_token"], visible_incidents=["rubise_incident_alarm_a"]))
        self.assertEqual(200, status)
        self.assertEqual([["rubise_incident_alarm_a"]], self.visible)
        # The cached next challenge must also tell the phone this server understands it.
        self.assertIs(True, result["next_challenge"]["notification_reconcile_v1"])

    async def test_an_old_app_sends_no_visible_alerts(self):
        status, _ = await self.post(self.body(refresh_token=self.session["refresh_token"]))
        self.assertEqual(200, status)
        self.assertEqual([[]], self.visible)

    async def test_the_visible_alert_list_is_bounded(self):
        for names in (["x"] * 25, ["x" * 161], [7]):
            status, _ = await self.post(self.body(
                refresh_token=self.session["refresh_token"], visible_incidents=names))
            self.assertEqual(400, status)
        self.assertEqual([], self.reads)

    async def test_the_phone_can_report_its_alarm_channel(self):
        status, result = await self.post(self.body(
            refresh_token=self.session["refresh_token"], notification_channel_state="blocked"))
        self.assertEqual(200, status)
        self.assertEqual(["blocked"], self.channel_states)
        # The cached next challenge must also tell the phone this server understands it.
        self.assertIs(True, result["next_challenge"]["notification_channel_health_v1"])

    async def test_an_old_app_reports_no_channel_state(self):
        status, _ = await self.post(self.body(refresh_token=self.session["refresh_token"]))
        self.assertEqual(200, status)
        self.assertEqual([None], self.channel_states)

    async def test_only_known_channel_states_are_accepted(self):
        for value in ("off", 1, True, "x" * 200):
            status, _ = await self.post(self.body(
                refresh_token=self.session["refresh_token"], notification_channel_state=value))
            self.assertEqual(400, status)
        self.assertEqual([], self.reads)

    async def test_the_phone_can_report_its_location_precision(self):
        authority = {"refresh_token": self.session["refresh_token"]}
        for value in ("approximate", "precise", "unavailable"):
            status, result = await self.post(self.body(location_precision=value, **authority))
            self.assertEqual(200, status)
            # The cached next challenge must also tell the phone this server understands it.
            self.assertIs(True, result["next_challenge"]["location_precision_v1"])
            if "checkin_token" in result:
                authority = {"checkin_token": result["checkin_token"]}
        self.assertEqual(["approximate", "precise", "unavailable"], self.precisions)

    async def test_an_old_app_reports_no_location_precision(self):
        status, _ = await self.post(self.body(refresh_token=self.session["refresh_token"]))
        self.assertEqual(200, status)
        self.assertEqual([None], self.precisions)

    async def test_location_precision_carries_only_a_known_word(self):
        for value in ("exact", 1, True, {"latitude": 38.7}, [38.7, -9.1], "38.7,-9.1"):
            status, _ = await self.post(self.body(
                refresh_token=self.session["refresh_token"], location_precision=value))
            self.assertEqual(400, status)
        self.assertEqual([], self.reads)

    async def test_unknown_fields_are_rejected(self):
        status, _ = await self.post(self.body(
            refresh_token=self.session["refresh_token"], action="disarm"))
        self.assertEqual(400, status)
        self.assertEqual([], self.reads)


if __name__ == "__main__":
    unittest.main()
