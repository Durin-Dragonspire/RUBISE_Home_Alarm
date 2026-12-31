from __future__ import annotations

import asyncio
from copy import deepcopy
from dataclasses import replace
import importlib
from pathlib import Path
import sys
import types
import unittest

PACKAGE = "_delivery_outbox_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))]
sys.modules[PACKAGE] = package
delivery = importlib.import_module(PACKAGE + ".mobile_delivery")
outbox = importlib.import_module(PACKAGE + ".mobile_delivery_outbox")


class OutboxTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1800000000.0
        self.saved = {"version": 1, "pending": {}}
        self.fail = False
        self.box = outbox.DeliveryOutbox(self.saved, self.save, lambda: self.now)
        self.item = delivery.NotificationDelivery("profile", "device", "notification", "delivery", 1,
            {"message": "household only"}, expires_at=self.now + 90)

    async def save(self, value):
        if self.fail:
            raise OSError("disk unavailable")
        self.saved = deepcopy(value)

    async def test_restart_restores_exact_pending_payload(self):
        await self.box.retain(self.item)
        restarted = outbox.DeliveryOutbox(self.saved, self.save, lambda: self.now)
        self.assertEqual([self.item], restarted.restore())

    async def test_offline_diagnostic_delay_is_bounded_and_persisted(self):
        delayed = replace(
            self.item, test_mode="offline_guard", test_delay_seconds=15,
        )
        await self.box.retain(delayed)
        self.assertEqual([delayed], self.box.restore())
        with self.assertRaisesRegex(ValueError, "notification_outbox_row_invalid"):
            await self.box.retain(replace(delayed, delivery="late", test_delay_seconds=16))

    async def test_expiry_and_backward_clock_do_not_replay_stale_rows(self):
        await self.box.retain(self.item)
        self.now += 91
        self.assertEqual([], self.box.restore())
        self.now -= 1000
        self.assertEqual([], self.box.restore())

    async def test_conflicting_identity_and_oversize_payload_rejected(self):
        await self.box.retain(self.item)
        with self.assertRaises(ValueError):
            await self.box.retain(replace(self.item, payload={"changed": True}))
        with self.assertRaises(ValueError):
            await self.box.retain(replace(self.item, delivery="other", payload={"text": "x" * 17000}))

    async def test_failed_write_does_not_publish_in_memory(self):
        self.fail = True
        with self.assertRaises(OSError):
            await self.box.retain(self.item)
        self.assertEqual([], self.box.restore())

    async def test_cancel_retains_outbox_and_ack_removes_it(self):
        async def no_save(_value):
            pass
        ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), no_save, lambda: self.now)
        manager = delivery.DirectFirstDelivery(ledger, lambda _: "connection", no_save,
            lambda _: (False, 0), outbox=self.box, clock=lambda: self.now)
        manager.submit(self.item)
        await asyncio.sleep(.01)
        await manager.close()
        self.assertEqual([self.item], self.box.restore())
        manager = delivery.DirectFirstDelivery(ledger, lambda _: "connection", no_save,
            lambda _: (False, 0), outbox=self.box, clock=lambda: self.now)
        manager.submit(self.item)
        await asyncio.sleep(.01)
        self.assertTrue(manager.acknowledge(profile="profile", device="device", notification="notification",
            delivery="delivery", revision=1, generation="connection"))
        await asyncio.sleep(.01)
        await manager.close()
        self.assertEqual([], self.box.restore())

    async def test_outbox_write_failure_still_sends_directly(self):
        # Restart recovery is lost, but the live notification still goes out.
        self.fail = True
        calls = []
        async def cloud(*args):
            calls.append("cloud")
        ledger = delivery.DeliveryLedger(delivery.DeliveryLedger.empty(), self.save, lambda: self.now)
        manager = delivery.DirectFirstDelivery(ledger, lambda _: calls.append("direct") or "connection", cloud,
            lambda _: (False, 0), outbox=self.box, clock=lambda: self.now)
        manager.submit(self.item)
        await asyncio.sleep(.01)
        self.assertEqual(["direct"], calls)
        self.assertTrue(manager.acknowledge(profile="profile", device="device", notification="notification",
            delivery="delivery", revision=1, generation="connection"))
        await asyncio.sleep(.01)
        await manager.close()
        self.assertEqual([], self.box.restore())

    async def test_push_choice_survives_restart_and_old_rows_default_to_important(self):
        chosen = replace(self.item, push_fallback="urgent")
        await self.box.retain(chosen)
        self.assertEqual([chosen], outbox.DeliveryOutbox(self.saved, self.save, lambda: self.now).restore())
        # A row saved before the choice existed has no field.
        old = deepcopy(self.saved)
        for row in old["pending"].values():
            row.pop("push_fallback")
        self.assertEqual("important", outbox.DeliveryOutbox.load(old, self.save, lambda: self.now).restore()[0].push_fallback)
        with self.assertRaisesRegex(ValueError, "notification_outbox_row_invalid"):
            await self.box.retain(replace(self.item, delivery="other", push_fallback="sometimes"))

    async def test_damaged_outbox_rows_are_dropped_not_fatal(self):
        await self.box.retain(self.item)
        damaged = deepcopy(self.saved)
        damaged["pending"]["bad-key"] = {"profile": "x"}
        repaired = outbox.DeliveryOutbox.load(damaged, self.save, lambda: self.now)
        self.assertEqual([self.item], repaired.restore())
        self.assertEqual(1, repaired.quarantined)
        self.assertEqual(1, outbox.DeliveryOutbox.load("garbage", self.save, lambda: self.now).quarantined)

    async def test_capacity_is_bounded_and_expired_rows_are_reclaimed(self):
        for index in range(delivery.MAX_PENDING):
            await self.box.retain(replace(self.item, delivery=str(index)))
        with self.assertRaises(ValueError):
            await self.box.retain(replace(self.item, delivery="overflow"))
        self.now += 91
        await self.box.retain(replace(self.item, delivery="fresh", expires_at=self.now + 90))
        self.assertEqual(1, len(self.box.restore()))


if __name__ == "__main__":
    unittest.main()
