from __future__ import annotations

import base64
import importlib.util
import sys
import types
import unittest
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SPEC = importlib.util.spec_from_file_location(
    "_mobile_protocol_fixture", Path(__file__).with_name("test_mobile_protocol.py")
)
FIXTURE = importlib.util.module_from_spec(SPEC)
sys.modules[SPEC.name] = FIXTURE
assert SPEC.loader is not None
SPEC.loader.exec_module(FIXTURE)


class SignedMobileProtocolTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = FIXTURE._Storage()
        self.alarm = FIXTURE._Alarm(self.storage.data["users"][0])
        self.hass = FIXTURE._Hass(self.alarm)
        self.alarm._storage = self.storage
        self.devices = FIXTURE.device_module.MobileDeviceManager(
            self.hass, self.storage
        )
        pending = await self.devices.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        await self.devices.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        self.private_key = ec.generate_private_key(ec.SECP256R1())
        public_key = self.private_key.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        await self.devices.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key=base64.b64encode(public_key).decode(),
            hardware_backed=True,
            authentication_required=True,
        )
        self.protocol = FIXTURE.protocol_module.MobileProtocolManager(
            self.hass, self.storage, self.devices
        )
        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _device_id: True,
        )

    async def test_signed_command_executes_once_and_consumes_challenge(self):
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertTrue(snapshot["device_policy"]["requires_signed_action"])
        self.assertFalse(snapshot["device_policy"]["requires_pin"])
        challenge = self.protocol.action_challenge(
            "profile-1", "ha-user-1", "arm_home", 0
        )
        signature = self.private_key.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        authorization = {
            "method": "signature",
            "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode(),
        }
        command = {
            "schema_version": 1,
            "command_id": "signed-command-1",
            "idempotency_key": "signed-idem-1",
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "arm_home",
            "authorization": authorization,
        }
        first = await self.protocol.async_command(command, "ha-user-1")
        replay = await self.protocol.async_command(command, "ha-user-1")
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, replay)
        self.assertEqual("mobile_app_signed", self.alarm.executions[0][2])
        self.assertEqual(1, len(self.alarm.executions))

        reused = dict(command)
        reused["command_id"] = "signed-command-2"
        reused["idempotency_key"] = "signed-idem-2"
        rejected = await self.protocol.async_command(reused, "ha-user-1")
        self.assertEqual("action_challenge_expired", rejected["reason"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_signed_sos_acknowledge_honors_no_pin_policy(self):
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-signed-1",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertIn("sos_acknowledge", snapshot["supported_actions"])
        self.assertFalse(
            snapshot["sos_incident"]["action_requires_pin"]["sos_acknowledge"]
        )
        challenge = self.protocol.action_challenge(
            "profile-1", "ha-user-1", "sos_acknowledge", 0
        )
        signature = self.private_key.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        result = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "signed-sos-command-1",
                "idempotency_key": "signed-sos-idem-1",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "sos_acknowledge",
                "authorization": {
                    "method": "signature",
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode(),
                },
            },
            "ha-user-1",
        )
        self.assertEqual("completed", result["status"])
        self.assertEqual("acknowledged", self.storage.sos_runtime["sos_incident_state"])
        self.assertEqual(1, len(self.alarm.sos_controls))
        self.assertIsNone(self.alarm.sos_controls[0][1])


if __name__ == "__main__":
    unittest.main()
