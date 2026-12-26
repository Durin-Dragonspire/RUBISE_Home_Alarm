"""Bounded, owned queues for work that must not delay alarm transitions."""

from __future__ import annotations

import asyncio
import logging
import time
from collections import deque


_LOGGER = logging.getLogger(__name__)


class AlarmSideEffects:
    def __init__(self, *, capacity=64, timeout=30.0, lane_limits=None):
        self.capacity = capacity
        self.timeout = timeout
        # Per lane: "workers" running at once (default 1, strict order) and
        # "queue_seconds" a queued item may wait (default ``timeout``).
        self._lane_limits = dict(lane_limits or {})
        self._queues = {}
        self._workers = {}
        self._closed = False
        self.dropped = 0
        self.expired = 0
        self.timed_out = 0
        self._last_warning = None

    def submit(self, lane, factory, *, guard=None, coalesce=False):
        if self._closed:
            return False
        if coalesce and lane in self._workers:
            return False
        queue = self._queues.setdefault(lane, deque())
        if len(queue) >= self.capacity:
            self.dropped += 1
            now = time.monotonic()
            if self._last_warning is None or now - self._last_warning >= 60:
                _LOGGER.error("Alarm auxiliary queue full lane=%s dropped=%s", lane, self.dropped)
                self._last_warning = now
            return False
        limits = self._lane_limits.get(lane, {})
        queue.append((time.monotonic() + limits.get("queue_seconds", self.timeout), factory, guard))
        for slot in range(max(1, int(limits.get("workers", 1)))):
            worker = lane if slot == 0 else f"{lane}#{slot}"
            if worker not in self._workers:
                task = asyncio.create_task(self._run(lane, worker))
                self._workers[worker] = task
                task.add_done_callback(self._consume_result)
                break
        return True

    @staticmethod
    def _consume_result(task):
        if not task.cancelled():
            task.exception()

    def diagnostics(self):
        return {
            "queued": sum(len(queue) for queue in self._queues.values()),
            "workers": len(self._workers),
            "dropped": self.dropped,
            "expired": self.expired,
            "timed_out": self.timed_out,
        }

    async def _run(self, lane, worker=None):
        queue = self._queues[lane]
        try:
            while queue and not self._closed:
                deadline, factory, guard = queue.popleft()
                try:
                    if time.monotonic() >= deadline:
                        self.expired += 1
                        self.dropped += 1
                        now = time.monotonic()
                        if self._last_warning is None or now - self._last_warning >= 60:
                            _LOGGER.error("Alarm auxiliary work expired lane=%s expired=%s", lane, self.expired)
                            self._last_warning = now
                        continue
                    if guard and not guard():
                        self.dropped += 1
                        continue
                    task = asyncio.create_task(factory())
                except Exception:
                    _LOGGER.exception("Alarm auxiliary operation could not start lane=%s", lane)
                    continue
                task.add_done_callback(self._consume_result)
                try:
                    done, _ = await asyncio.wait({task}, timeout=self.timeout)
                    if not done:
                        self.timed_out += 1
                        _LOGGER.error("Alarm auxiliary operation timed out lane=%s", lane)
                        task.cancel()
                        # A cancellation-resistant transport occupies only this
                        # bounded lane. Never create replacement delivery tasks.
                    await task
                except asyncio.CancelledError:
                    task.cancel()
                    if asyncio.current_task().cancelling():
                        raise
                except Exception:
                    _LOGGER.exception("Alarm auxiliary operation failed lane=%s", lane)
        finally:
            self._workers.pop(worker or lane, None)

    async def close(self):
        self._closed = True
        for queue in self._queues.values():
            queue.clear()
        tasks = list(self._workers.values())
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.wait(tasks, timeout=0.25)
