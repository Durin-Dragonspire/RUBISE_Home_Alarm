from __future__ import annotations

import ast
import json
import sys
import types
import unittest
from datetime import datetime
from pathlib import Path

from aiohttp import web
import voluptuous as vol
from tests import test_profile_auth as profile_fixture
from tests.test_profile_auth import PACKAGE


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class ReceiptError(ValueError):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


class NotificationSyncHttpTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.fixture = profile_fixture.ProfileAuthTests(methodName="runTest")
        await self.fixture.asyncSetUp()
        self.session = await self.fixture.login()
        self.pulls = []
        self.receipts = []
        self.receipt_failures = {}
        self.initialize_action = None
        self.confirmed = []
        self.displayed_at = []
        self.forgotten = []

        async def forget_missed(profile, device, delivery):
            self.forgotten.append((profile, device, delivery))

        def pull(profile, device, acknowledgments, **options):
            self.pulls.append((profile, device, acknowledgments, options))
            return {"deliveries": []}

        async def initialize():
            if self.initialize_action is not None:
                self.initialize_action()

        async def record(hass, storage, devices, message, ha_user_id):
            self.receipts.append((message, ha_user_id))
            failure = self.receipt_failures.get(message.get("idempotency_key"))
            if failure is not None:
                raise failure
            return {"accepted": True}

        bridge_module = types.ModuleType(f"{PACKAGE}.mobile_delivery_bridge")
        bridge_module.service_for = lambda manager: types.SimpleNamespace(
            pull=pull, initialize=initialize, confirm_receipt=lambda *args, displayed_at: (
                self.confirmed.append(args), self.displayed_at.append(displayed_at)),
            forget_missed=forget_missed)
        sys.modules[bridge_module.__name__] = bridge_module
        namespace = {"__name__": f"{PACKAGE}.mobile_api", "__package__": PACKAGE, "vol": vol,
            "HomeAssistantView": object, "datetime": datetime, "RECEIPT_STAGES": {"app_received", "displayed", "opened", "dismissed", "action_selected"},
            "_strict_nonnegative_int": lambda value: value if type(value) is int and value >= 0 else self.invalid(),
            "_profile_auth": lambda hass: self.fixture.authority,
            "_storage": lambda hass: self.fixture.storage,
            "_devices": lambda hass: self.fixture.devices,
            "_manager": lambda hass: object(), "async_record_mobile_notification_receipt": record,
            "MobileProtocolError": ReceiptError, "_LOGGER": types.SimpleNamespace(
                warning=lambda *a, **k: None, debug=lambda *a, **k: None),
            "_widget_json": lambda value, status=200: web.json_response(value, status=status)}
        tree = ast.parse((ROOT / "mobile_api.py").read_text(encoding="utf-8"))
        nodes = [node for node in tree.body if (isinstance(node, ast.ClassDef)
                 and node.name in {"MobileNotificationSyncView", "MobileNotificationChallengeView"})
                 or (isinstance(node, ast.Assign) and any(
                     getattr(target, "id", "") == "_PERMANENT_RECEIPT_ERRORS" for target in node.targets))
                 or (isinstance(node, ast.FunctionDef) and node.name in {"_receipt_time", "_confirm_displayed"})]
        exec(compile(ast.Module(body=nodes, type_ignores=[]), str(ROOT / "mobile_api.py"), "exec"), namespace)
        self.view = namespace["MobileNotificationSyncView"]()
        self.challenge_view = namespace["MobileNotificationChallengeView"]()
        self.confirm_displayed = namespace["_confirm_displayed"]

    @staticmethod
    def invalid():
        raise vol.Invalid("invalid integer")

    def request(self, body):
        class Request(dict):
            app = {"hass": object()}
            content_length = len(json.dumps(body))

            async def json(self):
                return body

        return Request(hass_user=types.SimpleNamespace(id="shared-ha"))

    def body(self, *, signed=False):
        body = {"schema_version": 1, "profile_id": "server-1", "installation_id": "installation-1",
                "acknowledgments": []}
        if signed:
            proof = self.fixture.proof(operation="notification_sync")
            body.update(user_id="alice", refresh_token=self.session["refresh_token"], authorization=proof["authorization"])
        else:
            body["session_token"] = self.session["access_token"]
        return body

    async def test_a_receipt_over_the_live_connection_says_when_the_alert_was_shown(self):
        message = {"profile_id": "server-1", "notification_id": "n", "delivery_id": "d",
                   "observed_at": "2026-10-05T00:00:00Z"}
        self.confirm_displayed(object(), message)
        device = self.fixture.devices.get_by_profile("server-1")["device_id"]
        self.assertEqual([("server-1", device, "n", "d")], self.confirmed)
        self.assertEqual([datetime.fromisoformat("2026-10-05T00:00:00+00:00").timestamp()], self.displayed_at)
        self.confirm_displayed(object(), message | {"profile_id": "unknown"})  # never raises
        self.assertEqual(1, len(self.confirmed))

    async def test_one_unrecordable_receipt_never_blocks_the_sync(self):
        body = self.body(signed=True)
        body["receipts"] = [
            {"notification_id": "n", "delivery_id": "d", "stage": "displayed",
             "observed_at": "2026-10-05T00:00:00Z", "idempotency_key": key}
            for key in ("too-old", "storage-down", "fine")
        ]
        self.receipt_failures = {
            "too-old": ReceiptError("receipt_timestamp_out_of_range"),
            "storage-down": OSError("disk"),
        }
        result = await self.view.post(self.request(body))
        self.assertEqual(result.status, 200)
        # The permanent failure is dropped by the phone; the transient one is retried.
        self.assertEqual(["too-old", "fine"], json.loads(result.text)["accepted_receipts"])

    async def test_a_received_push_closes_its_delivery(self):
        body = self.body(signed=True)
        body["receipts"] = [
            {"notification_id": "n", "delivery_id": "d", "stage": stage,
             "observed_at": "2026-10-05T00:00:00Z", "idempotency_key": stage}
            for stage in ("app_received", "displayed", "dismissed")
        ]
        result = await self.view.post(self.request(body))
        self.assertEqual(result.status, 200)
        # "Received" is also recorded for an alert that was then blocked.
        self.assertEqual([("server-1", "n", "d")],
                         [(profile, notification, delivery)
                          for profile, _device, notification, delivery in self.confirmed])
        # The phone's own time decides whether a late receipt was for an alert shown in time.
        self.assertEqual([1791158400.0], self.displayed_at)
        # A receipt that arrives after the delivery window still clears the missed list.
        self.assertEqual(["d"], [delivery for _, _, delivery in self.forgotten])

    async def test_a_receipt_without_a_usable_time_is_still_accepted(self):
        body = self.body(signed=True)
        times = ("yesterday", "2026-10-05T00:00:00", "0001-01-01T00:00:00+14:00")
        body["receipts"] = [
            {"notification_id": "n", "delivery_id": "d", "stage": "displayed", "observed_at": value,
             "idempotency_key": value} for value in times]
        result = await self.view.post(self.request(body))
        self.assertEqual(result.status, 200)
        self.assertEqual([None, None], self.displayed_at[:2])
        self.assertEqual(3, len(self.confirmed))

    async def test_signed_expired_access_and_receipts_never_rotate_session(self):
        self.fixture.now = self.session["access_expires_at"] + 1
        body = self.body(signed=True)
        body["receipts"] = [{"notification_id": "n", "delivery_id": "d", "stage": "displayed",
                             "observed_at": "2026-10-05T00:00:00Z", "idempotency_key": "receipt"}]
        before = json.dumps(self.fixture.authority._state, sort_keys=True)
        result = await self.view.post(self.request(body))
        self.assertEqual(result.status, 200)
        self.assertEqual(json.loads(result.text)["accepted_receipts"], ["receipt"])
        self.assertEqual(self.receipts[0][0]["profile_id"], "server-1")
        self.assertEqual(self.receipts[0][1], "shared-ha")
        self.assertTrue(self.pulls[0][3]["notification_only"])
        self.assertEqual(json.dumps(self.fixture.authority._state, sort_keys=True), before)
        self.assertFalse(self.fixture.authority._connections)
        repeat = await self.view.post(self.request(body))
        self.assertEqual(repeat.status, 403)

    async def test_legacy_access_still_works_but_mixed_authority_is_rejected(self):
        self.assertEqual((await self.view.post(self.request(self.body()))).status, 200)
        self.assertFalse(self.pulls[0][3]["notification_only"])
        body = self.body(signed=True)
        body["session_token"] = self.session["access_token"]
        self.assertEqual((await self.view.post(self.request(body))).status, 400)

    async def test_bounded_receipt_backlog_fits_the_http_body_budget(self):
        body = self.body(signed=True)
        body["receipts"] = [{"notification_id": "n" * 160, "delivery_id": "d" * 160,
                             "stage": "displayed", "observed_at": "2026-10-05T00:00:00Z",
                             "idempotency_key": str(i) * 48} for i in range(32)]
        self.assertGreater(self.request(body).content_length, 8192)
        self.assertEqual((await self.view.post(self.request(body))).status, 200)
        self.assertEqual(len(self.receipts), 32)
        oversized = self.request(body)
        oversized.content_length = 32769
        self.assertEqual((await self.view.post(oversized)).status, 400)
        self.assertEqual(len(self.pulls), 1)

    async def test_challenge_is_bound_to_the_authenticated_ha_account(self):
        result = await self.challenge_view.post(self.request({"schema_version": 1, "profile_id": "server-1",
            "installation_id": "installation-1", "user_id": "alice"}))
        self.assertEqual(result.status, 200)
        self.assertTrue(json.loads(result.text)["notification_sync_authority_v1"])
        request = self.request({"schema_version": 1, "profile_id": "server-1", "installation_id": "installation-1", "user_id": "alice"})
        request["hass_user"] = types.SimpleNamespace(id="foreign-ha")
        self.assertEqual((await self.challenge_view.post(request)).status, 403)

    async def test_reassignment_oversized_receipts_and_unknown_fields_fail_closed(self):
        body = self.body(signed=True)
        self.fixture.devices.record["assigned_user_id"] = "bob"
        self.assertEqual((await self.view.post(self.request(body))).status, 403)
        self.fixture.devices.record["assigned_user_id"] = "alice"
        for change in ({"receipts": [{}] * 33}, {"alarm_command": "disarm"}, {"acknowledgments_only": "true"}):
            self.assertEqual((await self.view.post(self.request({**self.body(), **change}))).status, 400)
        self.assertFalse(self.pulls)

    async def test_reassignment_during_bridge_initialization_cannot_retrieve_deliveries(self):
        self.initialize_action = lambda: self.fixture.devices.record.update(assigned_user_id="bob")
        for signed in (False, True):
            self.fixture.devices.record["assigned_user_id"] = "alice"
            body = self.body(signed=signed)
            result = await self.view.post(self.request(body))
            self.assertEqual(result.status, 403)
        self.assertFalse(self.pulls)
        self.assertFalse(self.receipts)


if __name__ == "__main__":
    unittest.main()
