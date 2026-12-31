"""Emergency PINs through the real alarm entity: lockout budget and off-loop hashing."""
from __future__ import annotations

import threading
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_companion_action_authorization as companion
from tests.test_sos_refinement import storage_module

HomeAssistantError = Exception
DURESS_PIN = "4444"
CONTROL_PIN = "6666"


class EmergencyPinLockoutTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        fixture = companion.CompanionActionAuthorizationTests().fixture()
        self.storage, self.alarm = fixture.storage, fixture.alarm
        self.hass = self.alarm.hass
        self.storage.data["users"] = [
            {"id": "ana", "name": "Ana", "role": "admin", "enabled": True,
             "pin_hash": storage_module.hash_pin("7890")},
            {"id": "bob", "name": "Bob", "role": "user", "enabled": True,
             "pin_hash": storage_module.hash_pin("0012")},
        ]
        self.storage.get_sos_config().update(
            enabled=True, duress_pin_enabled=True, sos_pin_enabled=False,
            duress_pin_hash=storage_module.hash_pin(DURESS_PIN), allow_lockout_bypass=True,
        )
        self.alarm._state = "armed_home"
        self.alarm._trigger_sos = AsyncMock(return_value=True)

    async def disarm(self, code):
        await self.alarm._async_service_action("disarm", code)

    async def guess(self, code="1234"):
        with self.assertRaises(HomeAssistantError):
            await self.disarm(code)

    async def lock(self):
        maximum = self.storage._get_security()["pin_lockout"]["max_failures"]
        for _ in range(maximum):
            await self.guess()
        self.assertTrue(self.storage.get_lockout_state()["locked"])

    async def test_duress_pin_disarms_in_a_lockout_while_guesses_remain(self):
        await self.lock()
        await self.guess()
        await self.disarm(DURESS_PIN)
        self.alarm._trigger_sos.assert_awaited_once()

    async def test_guessing_on_a_locked_keypad_cannot_reach_the_duress_pin(self):
        await self.lock()
        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            await self.guess()
        await self.guess(DURESS_PIN)
        await self.guess("7890")
        self.alarm._trigger_sos.assert_not_awaited()
        self.assertEqual(self.alarm._state, "armed_home")

    async def test_guided_test_counts_wrong_pins_but_not_household_pins(self):
        self.hass.data["home_alarm"]["guided_test_manager"] = SimpleNamespace(
            blocks_live_alarm_actions=lambda: True
        )
        await self.guess("0012")
        self.assertEqual(self.storage.get_lockout_state()["failed_attempts"], 0)
        await self.guess()
        self.assertEqual(self.storage.get_lockout_state()["failed_attempts"], 1)

    async def test_incident_control_pin_shares_the_guess_budget(self):
        self.storage.get_sos_config()["incident_control_pin"].update(
            enabled=True, mode="clear", allow_during_lockout=True, requires_active_incident=True,
            pin_hash=storage_module.hash_pin(CONTROL_PIN),
        )
        self.storage.get_sos_runtime().update(sos_active=True, sos_incident_id="incident")
        self.alarm._clear_sos = AsyncMock(return_value=True)
        await self.lock()
        result = await self.alarm._handle_sos_incident_control_pin(CONTROL_PIN)
        self.assertTrue(result["accepted"])
        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            await self.guess()
        self.assertIsNone(await self.alarm._handle_sos_incident_control_pin(CONTROL_PIN))
        self.alarm._clear_sos.assert_awaited_once()

    async def test_a_pin_attempt_never_hashes_on_the_event_loop(self):
        self.storage.get_sos_config()
        threads = []
        real = storage_module.verify_pin

        def verify(pin, stored):
            threads.append(threading.get_ident())
            return real(pin, stored)

        with patch.object(storage_module, "verify_pin", verify):
            await self.guess()
            self.assertEqual((await self.alarm._authenticate_code("0012", "disarm"))["id"], "bob")
        self.assertTrue(threads)
        self.assertNotIn(threading.get_ident(), threads)


if __name__ == "__main__":
    unittest.main()
