from __future__ import annotations

import ast
import unittest
from pathlib import Path

from tests import test_mobile_protocol as mobile_protocol_fixture


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class MobileAppUnlockTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        await mobile_protocol_fixture.MobileProtocolTests.asyncSetUp(self)
        self.auth_calls = []

        async def authenticate(pin, action):
            self.auth_calls.append((pin, action))
            return self.storage.data["users"][0] if pin == "123456" else None

        self.alarm._authenticate_code = authenticate

    def _message(self, **overrides):
        value = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": "unlock-request-1",
            "idempotency_key": "unlock-idempotency-1",
            "pin": "123456",
        }
        value.update(overrides)
        return value

    async def test_verified_pin_unlocks_only_the_app_and_persists_no_pin(self):
        result = await self.protocol.async_app_unlock(
            self._message(),
            "ha-user-1",
        )
        self.assertEqual("verified", result["status"])
        self.assertTrue(result["verified"])
        self.assertEqual("app_unlock", result["purpose"])
        self.assertEqual([], self.alarm.executions)
        self.assertEqual([("123456", "app_unlock")], self.auth_calls)
        self.assertNotIn("123456", repr(self.devices.data.get("idempotency")))
        self.assertNotIn("authorization", result)
        self.assertNotIn("token", result)

    async def test_failed_pin_is_idempotent_and_never_executes_an_action(self):
        message = self._message(pin="000000")
        first = await self.protocol.async_app_unlock(message, "ha-user-1")
        duplicate = await self.protocol.async_app_unlock(message, "ha-user-1")
        self.assertEqual(first, duplicate)
        self.assertEqual("rejected", first["status"])
        self.assertEqual("invalid_pin", first["reason"])
        self.assertEqual([("000000", "app_unlock")], self.auth_calls)
        self.assertEqual([], self.alarm.executions)
        self.assertNotIn("000000", repr(self.devices.data.get("idempotency")))

    async def test_lockout_returns_only_bounded_retry_metadata(self):
        self.storage.get_lockout_state = lambda: {
            "locked": True,
            "retry_after": 37,
        }
        result = await self.protocol.async_app_unlock(
            self._message(pin="000000"),
            "ha-user-1",
        )
        self.assertEqual("lockout_active", result["reason"])
        self.assertEqual(37, result["retry_after"])
        self.assertFalse(result["verified"])

    async def test_other_valid_user_pin_cannot_unlock_assigned_profile(self):
        other = {"id": "bob", "name": "Bob", "role": "admin", "enabled": True}

        async def other_user(_pin, _action):
            return other

        self.alarm._authenticate_code = other_user
        result = await self.protocol.async_app_unlock(
            self._message(),
            "ha-user-1",
        )
        self.assertEqual("rejected", result["status"])
        self.assertEqual("invalid_pin", result["reason"])
        self.assertEqual([], self.alarm.executions)

    async def test_pin_shape_and_connection_identity_fail_closed(self):
        for pin in ("123", "12345678901", "12ab"):
            with self.subTest(pin=pin), self.assertRaises(
                mobile_protocol_fixture.protocol_module.MobileProtocolError
            ):
                await self.protocol.async_app_unlock(
                    self._message(pin=pin),
                    "ha-user-1",
                )
        with self.assertRaisesRegex(
            Exception,
            "device_connection_mismatch",
        ):
                await self.protocol.async_app_unlock(
                    self._message(idempotency_key="different-key"),
                    "different-ha-user",
                )

    async def test_cached_success_still_requires_connection_ownership(self):
        await self.protocol.async_app_unlock(self._message(), "ha-user-1")
        with self.assertRaisesRegex(Exception, "device_connection_mismatch"):
            await self.protocol.async_app_unlock(self._message(), "different-ha-user")
        self.assertEqual(1, len(self.auth_calls))

    async def test_interrupted_unlock_is_unknown_without_another_pin_attempt(self):
        async def interrupted(_pin, _action):
            raise OSError("interrupted")

        self.alarm._authenticate_code = interrupted
        with self.assertRaises(OSError):
            await self.protocol.async_app_unlock(self._message(), "ha-user-1")
        restarted = mobile_protocol_fixture.protocol_module.MobileProtocolManager(
            self.hass, self.storage, self.devices,
        )
        result = await restarted.async_app_unlock(self._message(), "ha-user-1")
        self.assertEqual("outcome_unknown", result["status"])
        self.assertFalse(result["verified"])


class MobileAppUnlockApiContractTests(unittest.TestCase):
    def test_route_is_registered_once_and_accepts_no_authority_fields(self):
        source = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        register = next(
            node
            for node in tree.body
            if isinstance(node, ast.AsyncFunctionDef)
            and node.name == "async_register_mobile_api"
        )
        self.assertEqual(
            1,
            ast.unparse(register).count("websocket_mobile_app_unlock"),
        )
        schema = source.split(
            "async def websocket_mobile_app_unlock",
            1,
        )[0].rsplit("@websocket_api.websocket_command", 1)[1]
        self.assertIn('"pin"', schema)
        self.assertNotIn('"action"', schema)
        self.assertNotIn('"authorization"', schema)
        self.assertNotIn('"grant"', schema)


if __name__ == "__main__":
    unittest.main()
