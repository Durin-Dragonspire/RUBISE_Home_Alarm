"""The alarm tells automations about duress before anything it queued can run."""
from __future__ import annotations

import importlib
import unittest
from datetime import datetime, timezone
from unittest.mock import AsyncMock

from test_entry_delay_reminders import _transition_alarm, alarm_module

duress_sound = importlib.import_module(f"{alarm_module.__package__}.duress_sound")


class DuressTransitionTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.old_now = alarm_module.utcnow
        alarm_module.utcnow = lambda: datetime.now(timezone.utc)
        self.alarm = _transition_alarm()
        storage = self.alarm._storage
        self.sos = {"enabled": True, "log_to_history": False, "notification_settings": {}}
        self.runtime = {}
        storage.data["security"] = {"sos": self.sos}
        storage.data["security_runtime"] = self.runtime
        storage.get_sos_config = lambda: self.sos
        storage.get_sos_runtime = lambda: self.runtime
        self.alarm._persist_runtime_best_effort = AsyncMock()
        self.alarm._run_sos_recipe_best_effort = AsyncMock()
        self.alarm._fire_sos_event_best_effort = lambda *_args: None
        self.during_disarm = []

    async def asyncTearDown(self):
        await self.alarm.async_will_remove_from_hass()
        alarm_module.utcnow = self.old_now

    def blocked(self):
        return duress_sound.duress_sound_block_active(self.alarm._storage.data, self.alarm)

    def disarm_returning(self, result):
        async def perform(*_args, **_kwargs):
            self.during_disarm.append(self.blocked())
            return result

        self.alarm._perform_disarm = perform

    async def test_reaction_queued_by_the_disarm_already_sees_duress(self):
        self.disarm_returning(True)
        self.assertTrue(await self.alarm._trigger_sos_locked("pin", None, "silent_duress"))
        self.assertEqual([True], self.during_disarm)
        self.assertTrue(self.blocked())

    async def test_failed_disarm_leaves_no_block_behind(self):
        self.disarm_returning(False)
        self.assertFalse(await self.alarm._trigger_sos_locked("pin", None, "silent_duress"))
        self.assertEqual([True], self.during_disarm)
        self.assertFalse(self.blocked())

    async def test_setting_off_is_respected_during_the_disarm(self):
        self.sos[duress_sound.BLOCK_SETTING] = False
        self.disarm_returning(True)
        await self.alarm._trigger_sos_locked("pin", None, "silent_duress")
        self.assertEqual([False], self.during_disarm)
        self.assertFalse(self.blocked())

    async def test_ordinary_sos_joining_duress_keeps_the_block(self):
        self.disarm_returning(True)
        await self.alarm._trigger_sos_locked("pin", None, "silent_duress")
        await self.alarm._trigger_sos_locked("source", {"profile": "sos"}, "loud_panic")
        self.assertEqual("duress", self.runtime["sos_profile"])
        self.assertTrue(self.blocked())

    async def test_ordinary_sos_alone_never_blocks(self):
        await self.alarm._trigger_sos_locked("source", {"profile": "sos"}, "loud_panic")
        self.assertEqual("sos", self.runtime["sos_profile"])
        self.assertFalse(self.blocked())

    async def test_duress_joining_an_ordinary_sos_starts_the_block(self):
        self.disarm_returning(True)
        await self.alarm._trigger_sos_locked("source", {"profile": "sos"}, "loud_panic")
        self.assertFalse(self.blocked())
        await self.alarm._trigger_sos_locked("pin", None, "silent_duress")
        self.assertTrue(self.blocked())

    async def test_clearing_the_incident_ends_the_block(self):
        self.disarm_returning(True)
        self.alarm._log_sos_audit_best_effort = AsyncMock()
        await self.alarm._trigger_sos_locked("pin", None, "silent_duress")
        await self.alarm._clear_sos("admin")
        self.assertFalse(self.blocked())


if __name__ == "__main__":
    unittest.main()
