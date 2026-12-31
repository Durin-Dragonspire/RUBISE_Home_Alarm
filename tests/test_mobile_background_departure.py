from __future__ import annotations

import ast
import asyncio
import base64
import importlib
import json
import types
import unittest
from pathlib import Path

from aiohttp import web
import voluptuous as vol
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec
from tests import test_profile_auth as fixture


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class BackgroundDepartureHttpTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.fixture = fixture.ProfileAuthTests(methodName="runTest")
        await self.fixture.asyncSetUp()
        self.session = await self.fixture.login()
        devices = self.fixture.devices
        devices.record["identity_key"] = devices.record["device_anchor_key"]
        devices.data = {"devices": {"phone-1": devices.record}}
        actions = importlib.import_module(f"{fixture.PACKAGE}.mobile_secure_actions")
        authority = actions.MobileRegistrationRecoveryAuthority(devices, operation="phone_departure_request")
        self.executed = []
        self.before_execute = None

        def challenge(profile_id, ha_user_id, request):
            record = devices.require_for_connection(profile_id, ha_user_id)
            return authority.issue(record=record, ha_user_id=ha_user_id,
                                   server_generation=devices.server_generation, candidate=request)

        async def execute(profile_id, ha_user_id, request, authorization, *, authority_check):
            record = devices.require_for_connection(profile_id, ha_user_id)
            reason = authority.verify(record=record, ha_user_id=ha_user_id,
                                      server_generation=devices.server_generation,
                                      candidate=request, authorization=authorization)
            if reason:
                raise ValueError(reason)
            await asyncio.sleep(0)
            if self.before_execute:
                self.before_execute()
            authority_check()
            self.executed.append(request)
            return {"result": {"ok": True}}

        service = types.SimpleNamespace(challenge=challenge, execute=execute)
        namespace = {
            "HomeAssistantView": object, "vol": vol,
            "_profile_auth": lambda _: self.fixture.authority,
            "_phone_departure": lambda _: service,
            "_phone_departure_errors": lambda: (ValueError, fixture.auth.ProfileAuthError),
            "_widget_json": lambda value, status=200: web.json_response(value, status=status),
            "_LOGGER": types.SimpleNamespace(warning=lambda *a, **kw: None),
        }
        tree = ast.parse((ROOT / "mobile_api.py").read_text(encoding="utf-8"))
        node = next(node for node in tree.body if isinstance(node, ast.ClassDef)
                    and node.name == "MobileBackgroundDepartureView")
        exec(compile(ast.Module(body=[node], type_ignores=[]), str(ROOT / "mobile_api.py"), "exec"), namespace)
        self.view = namespace["MobileBackgroundDepartureView"]()

    def body(self):
        return {"schema_version": 1, "profile_id": "server-1", "installation_id": "installation-1",
                "user_id": "alice", "refresh_token": self.session["refresh_token"],
                "request": {"operation": "wifi", "request_id": "request-1", "rule_id": "rule",
                            "kind": "departed", "left_at": "2026-10-18T12:00:00Z", "grace_seconds": 180}}

    def request(self, body, *, ha_user_id="shared-ha"):
        class Request(dict):
            app = {"hass": object()}
            content_length = len(json.dumps(body))

            async def json(self):
                return body

        return Request(hass_user=types.SimpleNamespace(id=ha_user_id))

    async def signed(self):
        body = self.body()
        response = await self.view.post(self.request(body))
        self.assertEqual(response.status, 200)
        challenge = json.loads(response.text)
        self.assertTrue(challenge["background_wifi_v1"])
        signature = self.fixture.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return {**body, "authorization": {"challenge_id": challenge["challenge_id"],
                                         "signature": base64.b64encode(signature).decode()}}

    async def test_signed_background_evidence_does_not_renew_or_bind_a_session(self):
        self.fixture.now = self.session["access_expires_at"] + 1
        before = json.dumps(self.fixture.authority._state, sort_keys=True)
        body = await self.signed()
        self.assertEqual((await self.view.post(self.request(body))).status, 200)
        self.assertEqual(len(self.executed), 1)
        self.assertEqual(json.dumps(self.fixture.authority._state, sort_keys=True), before)
        self.assertFalse(self.fixture.authority._connections)
        self.assertEqual((await self.view.post(self.request(body))).status, 403)
        self.assertEqual(len(self.executed), 1)

    async def test_commands_configuration_and_unknown_fields_are_never_admitted(self):
        for operation in ("create", "feature", "location_reporting", "arm_away", "delete"):
            body = self.body()
            body["request"]["operation"] = operation
            self.assertEqual((await self.view.post(self.request(body))).status, 400)
        body = self.body()
        body["session_token"] = self.session["access_token"]
        self.assertEqual((await self.view.post(self.request(body))).status, 400)
        self.assertEqual(self.executed, [])

    async def test_ha_account_profile_installation_and_role_cannot_be_substituted(self):
        self.assertEqual((await self.view.post(self.request(self.body(), ha_user_id="foreign"))).status, 403)
        for field in ("profile_id", "installation_id", "user_id"):
            body = self.body()
            body[field] = "other"
            self.assertEqual((await self.view.post(self.request(body))).status, 403)
        self.fixture.devices.record["usage_profile"] = "notification_only"
        self.assertEqual((await self.view.post(self.request(self.body()))).status, 403)
        self.assertEqual(self.executed, [])

    async def test_signature_binds_exact_request_and_server_generation(self):
        body = await self.signed()
        body["request"]["kind"] = "returned"
        self.assertEqual((await self.view.post(self.request(body))).status, 403)
        body = await self.signed()
        self.fixture.devices.server_generation = "restored"
        self.assertEqual((await self.view.post(self.request(body))).status, 403)
        self.assertEqual(self.executed, [])

    async def test_authority_is_rechecked_after_yield_and_before_evidence(self):
        body = await self.signed()
        self.before_execute = lambda: self.fixture.devices.record.update(status="revoked")
        self.assertEqual((await self.view.post(self.request(body))).status, 403)
        self.assertEqual(self.executed, [])
