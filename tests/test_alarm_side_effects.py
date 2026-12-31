from __future__ import annotations

import asyncio
import importlib.util
import unittest
from types import SimpleNamespace
from pathlib import Path
from unittest.mock import patch


spec = importlib.util.spec_from_file_location(
    "alarm_side_effects_test", (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "alarm_side_effects.py",
)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def fake_clock(now):
    """Set the time these queues see; patching time itself also stops asyncio's clock."""
    return patch.object(module, "time", SimpleNamespace(monotonic=lambda: now))


class AlarmSideEffectsTests(unittest.IsolatedAsyncioTestCase):
    async def test_stuck_lane_is_bounded_and_other_lanes_progress(self):
        # Only running is limited to 0.02 s: a busy computer may start work later than that.
        effects = module.AlarmSideEffects(
            capacity=2, timeout=0.02, lane_limits={"transport": {"queue_seconds": 30}, "other": {"queue_seconds": 30}},
        )
        started, release, cancelled, independent = (asyncio.Event() for _ in range(4))
        async def stuck():
            started.set()
            while not release.is_set():
                try:
                    await release.wait()
                except asyncio.CancelledError:
                    cancelled.set()
        try:
            effects.submit("transport", stuck)
            await started.wait()
            self.assertTrue(effects.submit("transport", release.wait))
            self.assertTrue(effects.submit("transport", release.wait))
            self.assertFalse(effects.submit("transport", release.wait))
            self.assertFalse(effects.submit("transport", release.wait, coalesce=True))
            async def other():
                independent.set()
            effects.submit("other", other)
            await asyncio.wait_for(independent.wait(), 5)
            await asyncio.gather(effects._workers["other"])
            await asyncio.wait_for(cancelled.wait(), 5)
            self.assertEqual(len(effects._workers), 1)
            self.assertEqual(len(effects._queues["transport"]), 2)
        finally:
            release.set()
            await effects.close()

    async def test_expired_and_obsolete_work_is_not_executed(self):
        effects = module.AlarmSideEffects()
        calls = []
        async def call():
            calls.append("ran")
        with fake_clock(10):
            effects.submit("lane", call)
        with fake_clock(100):
            await asyncio.gather(*effects._workers.values())
        effects.submit("lane", call, guard=lambda: False)
        await asyncio.gather(*effects._workers.values())
        self.assertEqual(calls, [])
        self.assertEqual(effects.dropped, 2)
        await effects.close()

    async def test_exceptions_do_not_strand_subsequent_work(self):
        effects = module.AlarmSideEffects()
        calls = []
        async def broken():
            raise RuntimeError("transport")
        async def okay():
            calls.append("ok")
        effects.submit("lane", broken)
        effects.submit("lane", okay)
        await asyncio.gather(*effects._workers.values())
        self.assertEqual(calls, ["ok"])
        await effects.close()

    async def test_close_cannot_be_held_by_cancellation_resistant_delivery(self):
        effects = module.AlarmSideEffects()
        started, release = asyncio.Event(), asyncio.Event()
        async def stuck():
            started.set()
            while not release.is_set():
                try:
                    await release.wait()
                except asyncio.CancelledError:
                    pass
        effects.submit("lane", stuck)
        await started.wait()
        workers = list(effects._workers.values())
        try:
            await asyncio.wait_for(effects.close(), 0.6)
            self.assertFalse(effects.submit("lane", release.wait))
        finally:
            release.set()
            await asyncio.gather(*workers, return_exceptions=True)


class SlowDeliveryTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.11: slow sends must not expire alerts queued behind them."""

    async def test_slow_send_does_not_expire_alerts_queued_behind_it(self):
        effects = module.AlarmSideEffects(timeout=5, lane_limits={"alerts": {"workers": 3}})
        release = asyncio.Event()
        ran = []
        async def slow():
            await release.wait()
        async def alert(name):
            ran.append(name)
        try:
            effects.submit("alerts", slow)
            effects.submit("alerts", lambda: alert("second"))
            effects.submit("alerts", lambda: alert("third"))
            await asyncio.sleep(0.01)
            self.assertEqual(["second", "third"], ran)
            self.assertEqual(0, effects.expired)
        finally:
            release.set()
            await effects.close()

    async def test_lane_concurrency_is_bounded(self):
        effects = module.AlarmSideEffects(lane_limits={"alerts": {"workers": 2}})
        release = asyncio.Event()
        running = peak = 0
        async def work():
            nonlocal running, peak
            running += 1
            peak = max(peak, running)
            await release.wait()
            running -= 1
        try:
            for _ in range(6):
                self.assertTrue(effects.submit("alerts", work))
            await asyncio.sleep(0.01)
            self.assertEqual(2, peak)
            self.assertEqual(2, effects.diagnostics()["workers"])
            self.assertEqual(4, effects.diagnostics()["queued"])
            release.set()
            await asyncio.gather(*list(effects._workers.values()))
            self.assertEqual(0, effects.diagnostics()["queued"])
        finally:
            release.set()
            await effects.close()

    async def test_lanes_without_a_limit_stay_strictly_in_order(self):
        effects = module.AlarmSideEffects(lane_limits={"alerts": {"workers": 3}})
        order = []
        async def step(name):
            order.append(f"{name}-start")
            await asyncio.sleep(0)
            order.append(f"{name}-end")
        effects.submit("reminders", lambda: step("a"))
        effects.submit("reminders", lambda: step("b"))
        await asyncio.gather(*list(effects._workers.values()))
        self.assertEqual(["a-start", "a-end", "b-start", "b-end"], order)
        await effects.close()

    async def test_lane_can_wait_longer_before_expiring(self):
        effects = module.AlarmSideEffects(timeout=10, lane_limits={"critical": {"queue_seconds": 60}})
        calls = []
        async def call():
            calls.append("ran")
        with fake_clock(10):
            effects.submit("critical", call)
            effects.submit("routine", call)
        with fake_clock(40):
            await asyncio.gather(*list(effects._workers.values()))
        self.assertEqual(["ran"], calls)
        self.assertEqual(1, effects.expired)
        await effects.close()

    async def test_close_stops_every_worker_of_a_parallel_lane(self):
        effects = module.AlarmSideEffects(lane_limits={"alerts": {"workers": 3}})
        release = asyncio.Event()
        for _ in range(3):
            effects.submit("alerts", release.wait)
        await asyncio.sleep(0)
        workers = list(effects._workers.values())
        self.assertEqual(3, len(workers))
        await effects.close()
        await asyncio.gather(*workers, return_exceptions=True)
        self.assertEqual({}, effects._workers)


if __name__ == "__main__":
    unittest.main()
