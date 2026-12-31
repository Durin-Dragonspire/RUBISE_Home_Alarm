"""RF sensor event merge queue: multi-bridge dedupe without losing transitions."""
from __future__ import annotations

import asyncio
import logging
import unittest
from dataclasses import dataclass, field
from types import SimpleNamespace
from typing import Any

from tests.rf_backup_test_support import definitions


MERGE_FUNCTIONS = {
    "PendingMergedSensorEvent",
    "_merged_event_key",
    "_queue_merged_sensor_event",
    "_flush_merged_sensor_event",
    "_flush_merged_sensor_event_now",
    "_flush_sensor_pending_events_now",
    "_emit_merged_sensor_event",
}


class MergeQueueTests(unittest.TestCase):
    def setUp(self):
        self.emitted = []
        self.timers = []

        def call_later(_hass, _delay, action):
            timer = SimpleNamespace(action=action, cancelled=False)
            self.timers.append(timer)

            def cancel():
                timer.cancelled = True

            return cancel

        self.ns = definitions(
            "rf_bridge/services.py",
            MERGE_FUNCTIONS,
            {
                "dataclass": dataclass,
                "field": field,
                "Any": Any,
                "callback": lambda fn: fn,
                "async_call_later": call_later,
                "hass": SimpleNamespace(loop=None),
                "MULTIBRIDGE_MERGE_WINDOW_SEC": 0.3,
                "SENSOR_TYPE_UNKNOWN": "unknown",
                "CTX_ALARM_STATE": "alarm_state",
                "CTX_ALARM_ENTITY": "alarm_entity",
                "EVENT_SENSOR": "sensor",
                "ha_local_iso": lambda: "2026-10-26T12:00:00+00:00",
                "_LOGGER": logging.getLogger(__name__),
                "pending_sensor_events": {},
                "merge_debug": {},
                "live_activity": {},
                "_emit": lambda _type, payload: self.emitted.append(
                    (payload["state"], tuple(payload["bridges"]))
                ),
            },
        )

    def queue(self, state, bridge, seen_ts):
        self.ns["_queue_merged_sensor_event"](
            {"sensor_id": "door_1", "state": state, "bridges": [bridge]},
            seen_ts=seen_ts,
        )

    def fire_due_timers(self):
        # Merge timers fire in creation order, i.e. pending insertion order.
        for key in list(self.ns["pending_sensor_events"]):
            asyncio.run(self.ns["_flush_merged_sensor_event"](key, source="test"))

    def test_second_bridge_copy_of_open_close_burst_is_merged_in_order(self):
        self.queue("open", "bridge_1", 1.0)
        self.queue("closed", "bridge_1", 1.0)
        self.queue("open", "bridge_2", 1.05)
        self.queue("closed", "bridge_2", 1.05)

        self.fire_due_timers()

        self.assertEqual(
            self.emitted,
            [("open", ("bridge_1", "bridge_2")), ("closed", ("bridge_1", "bridge_2"))],
        )

    def test_same_bridge_reopen_inside_merge_window_keeps_final_open(self):
        self.queue("open", "bridge_1", 1.0)
        self.queue("closed", "bridge_1", 1.1)
        self.queue("open", "bridge_1", 1.2)

        self.fire_due_timers()

        self.assertEqual([state for state, _ in self.emitted], ["open", "closed", "open"])

    def test_same_bridge_repeat_without_other_state_still_merges(self):
        self.queue("open", "bridge_1", 1.0)
        self.queue("open", "bridge_1", 1.1)

        self.fire_due_timers()

        self.assertEqual(self.emitted, [("open", ("bridge_1",))])

    def test_flushing_a_later_state_emits_earlier_state_first(self):
        self.queue("open", "bridge_1", 1.0)
        self.queue("closed", "bridge_1", 1.0)

        # The "closed" timer can run first; "open" must still be emitted first.
        asyncio.run(self.ns["_flush_merged_sensor_event"]("door_1|closed", source="test"))

        self.assertEqual([state for state, _ in self.emitted], ["open", "closed"])
        self.assertEqual(self.ns["pending_sensor_events"], {})


if __name__ == "__main__":
    unittest.main()
