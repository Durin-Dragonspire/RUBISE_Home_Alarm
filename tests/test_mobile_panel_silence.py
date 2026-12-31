from __future__ import annotations

import unittest

from tests import test_mobile_protocol as mobile_protocol_fixture


class PanelSilenceVerifyTests(unittest.IsolatedAsyncioTestCase):
    """An Alarm Panel asks for a household PIN before silencing its siren."""

    async def asyncSetUp(self):
        await mobile_protocol_fixture.MobileProtocolTests.asyncSetUp(self)
        self.record = next(iter(self.devices.data["devices"].values()))
        self.record["usage_profile"] = "shared_alarm_interface"
        self.record["approved_usage_profile"] = "shared_alarm_interface"
        self.record["assigned_user_id"] = None
        self.alarm.alarm_state = "triggered"
        self.alarm._alarm_incident_id = "incident-1"
        self.alarm._sos_auth_user = lambda profile="duress": {
            "id": "sos_duress", "_sos": True, "_sos_profile": profile,
        }
        self.auth_calls = []
        self.activity = []
        self.duress_pins = {}
        self.locked = False
        guest = {"id": "guest-1", "name": "Guest", "role": "guest", "enabled": True}

        async def authenticate(pin, action):
            self.auth_calls.append((pin, action))
            if pin == "123456":
                return self.storage.data["users"][0]
            if pin == "4444":
                return guest
            return None

        async def log_user_activity(user, action, result, details=None, extra=None, **_):
            self.activity.append((user.get("id"), action, result))

        self.alarm._authenticate_code = authenticate
        self.storage.match_emergency_pin = lambda pin: self.duress_pins.get(pin)
        self.storage.log_user_activity = log_user_activity
        self.storage.get_lockout_state = lambda: {
            "locked": self.locked, "retry_after": 30 if self.locked else 0,
        }

    def _message(self, **overrides):
        value = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": "silence-1",
            "idempotency_key": "silence-key-1",
            "episode_id": "incident-1",
            "pin": "123456",
        }
        value.update(overrides)
        return value

    async def _verify(self, **overrides):
        return await self.protocol.async_panel_silence_verify(
            self._message(**overrides), "ha-user-1"
        )

    async def test_a_household_pin_lets_the_panel_silence_only_itself(self):
        result = await self._verify()
        self.assertEqual("verified", result["status"])
        self.assertEqual("panel_silence", result["purpose"])
        self.assertEqual([("123456", "panel_silence")], self.auth_calls)
        # Nothing runs on the alarm: the incident and other sirens carry on.
        self.assertEqual([], self.alarm.executions)
        self.assertEqual("panel_silence", self.activity[0][1])
        self.assertNotIn("123456", repr(self.devices.data.get("idempotency")))

    async def test_a_wrong_pin_is_refused_once_even_when_retried(self):
        message = self._message(pin="000000")
        first = await self.protocol.async_panel_silence_verify(message, "ha-user-1")
        again = await self.protocol.async_panel_silence_verify(message, "ha-user-1")
        self.assertEqual(first, again)
        self.assertEqual("invalid_pin", first["reason"])
        self.assertEqual(1, len(self.auth_calls))

    async def test_a_lockout_is_reported_with_its_retry_time(self):
        self.locked = True
        result = await self._verify(pin="000000")
        self.assertEqual("lockout_active", result["reason"])
        self.assertEqual(30, result["retry_after"])

    async def test_a_pin_that_cannot_disarm_cannot_silence(self):
        result = await self._verify(pin="4444")
        self.assertEqual("rejected", result["status"])
        self.assertEqual("permission_denied", result["reason"])

    async def test_only_the_sounding_episode_can_be_silenced(self):
        result = await self._verify(episode_id="incident-old")
        self.assertEqual("siren_not_sounding", result["reason"])
        self.alarm._siren_silenced_incident = "incident-1"
        result = await self._verify(request_id="silence-2", idempotency_key="k2")
        self.assertEqual("siren_not_sounding", result["reason"])
        self.assertEqual([], self.auth_calls)

    async def test_only_an_approved_alarm_panel_may_ask(self):
        for profile in ("personal", "notification_only"):
            self.record["usage_profile"] = profile
            result = await self._verify(request_id=profile, idempotency_key=profile)
            self.assertEqual("alarm_panel_required", result["reason"])
        self.record["usage_profile"] = "shared_alarm_interface"
        self.record["role_request"] = {"status": "pending_approval"}
        result = await self._verify(request_id="paused", idempotency_key="paused")
        self.assertEqual("alarm_panel_required", result["reason"])
        self.assertEqual([], self.auth_calls)

    async def test_a_duress_pin_looks_accepted_and_raises_the_sos(self):
        self.duress_pins["9999"] = {"profile": "duress"}
        result = await self._verify(pin="9999")
        self.assertEqual("verified", result["status"])
        self.assertEqual("silence_siren", self.alarm.executions[0][0])
        self.assertEqual("sos_duress", self.alarm.executions[0][1])
        self.assertEqual([], self.auth_calls)

    async def test_malformed_pins_are_refused_before_any_check(self):
        with self.assertRaises(mobile_protocol_fixture.protocol_module.MobileProtocolError):
            await self._verify(pin="12")
        self.assertEqual([], self.auth_calls)


if __name__ == "__main__":
    unittest.main()
