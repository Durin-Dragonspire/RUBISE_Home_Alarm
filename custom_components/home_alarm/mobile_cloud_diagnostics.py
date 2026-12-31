"""Durable, HA-local admission for deliberate Firebase diagnostics."""
from __future__ import annotations

import asyncio
from copy import deepcopy
import time

TEST_DAILY_LIMIT = 10


class CloudTestLimitError(ValueError):
    pass


class CloudTestLedger:
    def __init__(self, data, save, clock=time.time):
        if (not isinstance(data, dict) or set(data) != {"version", "day", "used"}
                or data["version"] != 1 or type(data["day"]) is not int or data["day"] < 0
                or type(data["used"]) is not int or not 0 <= data["used"] <= TEST_DAILY_LIMIT):
            raise ValueError("cloud_test_ledger_invalid")
        self.data, self.save, self.clock = deepcopy(data), save, clock
        self.lock = asyncio.Lock()

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, "home_alarm.cloud_notification_tests_v1")
        data = await store.async_load()
        day = int(time.time()) // 86400
        return cls(data if data is not None else {"version": 1, "day": day, "used": 0}, store.async_save)

    async def reserve(self):
        async with self.lock:
            day = int(self.clock()) // 86400
            used = self.data["used"] if self.data["day"] == day else 0
            if used >= TEST_DAILY_LIMIT:
                raise CloudTestLimitError("cloud_test_daily_limit")
            updated = {"version": 1, "day": day, "used": used + 1}
            await self.save(updated)
            self.data = updated
            return TEST_DAILY_LIMIT - updated["used"]
