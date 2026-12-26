"""Bounded, short-lived notification payloads stored only in household HA."""
from __future__ import annotations

import asyncio
from copy import deepcopy
from dataclasses import asdict
import json
import math
import time

from .mobile_delivery import MAX_PENDING, PUSH_FALLBACK_LEVELS, NotificationDelivery, opaque_key

MAX_PAYLOAD_BYTES = 16384
MAX_LIFETIME = 600


class DeliveryOutbox:
    def __init__(self, data, save, clock=time.time):
        if (not isinstance(data, dict) or set(data) != {"version", "pending"}
                or data["version"] != 1 or not isinstance(data["pending"], dict)
                or len(data["pending"]) > MAX_PENDING):
            raise ValueError("notification_outbox_invalid")
        self.data, self.save, self.clock = deepcopy(data), save, clock
        self.lock = asyncio.Lock()
        for key, row in self.data["pending"].items():
            item = self.validate(row)
            if key != self.key(item):
                raise ValueError("notification_outbox_identity_invalid")

    @staticmethod
    def key(item):
        return opaque_key(item.profile, item.device, item.delivery)

    @staticmethod
    def validate(row):
        try:
            item = NotificationDelivery(**row)
            if any(not isinstance(value, str) or not 1 <= len(value) <= 160
                   for value in (item.profile, item.device, item.delivery, item.notification)):
                raise ValueError()
            if (type(item.revision) is not int or item.revision < 0
                    or type(item.policy_epoch) is not int or item.policy_epoch < 0
                    or type(item.critical) is not bool
                    or item.push_fallback not in PUSH_FALLBACK_LEVELS
                    or item.test_mode not in {None, "wake_recovery", "critical_content", "offline_guard"}
                    or type(item.test_delay_seconds) not in (int, float)
                    or not math.isfinite(item.test_delay_seconds)
                    or not 0 <= item.test_delay_seconds <= 15
                    or (item.episode is not None and (not isinstance(item.episode, str) or len(item.episode) > 160))
                    or type(item.expires_at) not in (int, float) or not math.isfinite(item.expires_at)
                    or not isinstance(item.payload, dict)
                    or len(json.dumps(item.payload, allow_nan=False).encode()) > MAX_PAYLOAD_BYTES):
                raise ValueError()
            return item
        except (TypeError, ValueError, OverflowError) as error:
            raise ValueError("notification_outbox_row_invalid") from error

    @classmethod
    def load(cls, data, save, clock=time.time):
        """Drop damaged rows instead of disabling every native notification."""
        empty = {"version": 1, "pending": {}}
        try:
            outbox = cls(data if data is not None else empty, save, clock)
            outbox.quarantined = 0
            return outbox
        except ValueError:
            pass
        kept, dropped = {}, 0
        rows = data.get("pending") if isinstance(data, dict) else None
        for key, row in (rows.items() if isinstance(rows, dict) else ()):
            try:
                item = cls.validate(row)
            except ValueError:
                dropped += 1
                continue
            if key == cls.key(item) and len(kept) < MAX_PENDING:
                kept[key] = row
            else:
                dropped += 1
        outbox = cls({"version": 1, "pending": kept}, save, clock)
        outbox.quarantined = max(1, dropped)
        return outbox

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, "home_alarm.notification_outbox_v3")
        data = await store.async_load()
        return cls.load(data, store.async_save)

    def restore(self):
        now = self.clock()
        return [self.validate(row) for row in self.data["pending"].values()
                if now < row["expires_at"] <= now + MAX_LIFETIME]

    def expired(self):
        """Rows whose delivery window ended without an outcome, as after a restart."""
        now = self.clock()
        return [self.validate(row) for row in self.data["pending"].values()
                if row["expires_at"] <= now]

    async def retain(self, item):
        row = asdict(item)
        self.validate(row)
        async with self.lock:
            now = self.clock()
            if not now < item.expires_at <= now + MAX_LIFETIME:
                raise ValueError("notification_outbox_expiry_invalid")
            updated = {"version": 1, "pending": {key: value for key, value in self.data["pending"].items()
                       if now < value["expires_at"] <= now + MAX_LIFETIME}}
            key = self.key(item)
            previous = updated["pending"].get(key)
            if previous is not None and previous != row:
                raise ValueError("notification_outbox_identity_conflict")
            if previous is None and len(updated["pending"]) >= MAX_PENDING:
                raise ValueError("notification_outbox_full")
            updated["pending"][key] = row
            if updated != self.data:
                await self.save(updated)
                self.data = updated

    async def remove(self, item):
        async with self.lock:
            key = self.key(item)
            if key not in self.data["pending"]:
                return
            updated = deepcopy(self.data)
            updated["pending"].pop(key)
            await self.save(updated)
            self.data = updated
