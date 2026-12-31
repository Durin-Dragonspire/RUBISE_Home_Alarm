"""A camera tamper channel on a disabled sensor alerts but cannot trigger."""
from __future__ import annotations

import sys
import types
import unittest

from test_camera_manager import Alarm, Hass, camera_manager, transition

REF = "binary_sensor.camera_tamper"
MOTION_REF = "binary_sensor.camera_motion"


def _storage(*, enabled=False):
    channels = {
        "channel_tamper": {
            "channel_id": "channel_tamper", "source_ref": REF, "detection_type": "tamper",
            "destination": "alert_only", "alert_enabled": True, "alarm_enabled": True,
            "sensor_id": "sensor_tamper",
        },
        "channel_motion": {
            "channel_id": "channel_motion", "source_ref": MOTION_REF, "detection_type": "motion",
            "destination": "alert_only", "alert_enabled": True, "alarm_enabled": True,
            "sensor_id": "sensor_motion",
        },
    }
    camera = {"camera_id": "camera_test", "source_kind": "manual", "lifecycle": "managed", "channels": channels}
    sensors = {
        sensor_id: {"origin": "camera", "origin_detail": "camera_test", "enabled": enabled,
                    "sensor_instance_id": "one", "sensor_type": "camera", "bindings": []}
        for sensor_id in ("sensor_tamper", "sensor_motion")
    }
    return types.SimpleNamespace(data={
        "camera_registry": {"version": 1, "cameras": {"camera_test": camera}},
        "sensor_manager": {"sensors": sensors},
        "zones": {},
    })


class _Recorder(Alarm):
    async def _process_normalized_sensor_event(self, payload, *, execution_guard=None):
        if execution_guard is None or execution_guard():
            self.events.append(payload)


class DisabledCameraTamperTests(unittest.IsolatedAsyncioTestCase):
    async def start(self, *, enabled=False):
        event = types.ModuleType("homeassistant.helpers.event")
        event.TrackStates = lambda *args: args
        event.async_track_state_change_filtered = lambda hass, refs, callback: (
            setattr(hass, "callback", callback)
            or types.SimpleNamespace(async_remove=lambda: setattr(hass, "callback", None))
        )
        sys.modules["homeassistant"] = types.ModuleType("homeassistant")
        sys.modules["homeassistant.helpers"] = types.ModuleType("homeassistant.helpers")
        sys.modules["homeassistant.helpers.event"] = event
        self.alarm = _Recorder()
        self.manager = camera_manager.CameraManager(Hass(), _storage(enabled=enabled), self.alarm)
        await self.manager.async_setup()
        self.addAsyncCleanup(self.manager.async_teardown)

    async def fire(self, ref):
        self.manager._on_state_change(transition(ref, "off", "on"))
        await self.manager._queue.join()
        await self.manager._alert_queue.join()

    async def test_tamper_channel_alerts_without_alarm_authority(self):
        await self.start()
        await self.fire(REF)
        self.assertEqual(["sensor_tamper"], [item["sensor_id"] for item in self.alarm.events])
        self.assertTrue(self.alarm.events[0]["suppress_alarm_trigger"])
        self.assertFalse(self.alarm.events[0]["suppress_sensor_alerts"])

    async def test_other_channel_stays_silent(self):
        await self.start()
        await self.fire(MOTION_REF)
        self.assertEqual([], self.alarm.events)

    async def test_enabled_sensor_keeps_its_alarm_route(self):
        await self.start(enabled=True)
        await self.fire(REF)
        self.assertFalse(self.alarm.events[0]["suppress_alarm_trigger"])


if __name__ == "__main__":
    unittest.main()
