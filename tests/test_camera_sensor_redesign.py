from __future__ import annotations

import copy
import types
import unittest

from tests.test_camera_manager import Alarm, Hass, camera_manager, fixture


def legacy_camera_storage(*, motion_zone=None):
    storage = fixture()
    data = storage.data
    camera = data["camera_registry"]["cameras"]["camera_test"]
    motion = camera["channels"]["channel_motion"]
    motion.update({"sensor_id": "sensor_motion", "destination": "alert_only"})
    data["sensor_manager"]["sensors"]["sensor_motion"] = {
        "origin": "camera", "origin_detail": "camera_test", "enabled": True,
        "bindings": [{"kind": "camera_detection", "config": {
            "camera_id": "camera_test", "channel_id": "channel_motion",
        }}],
    }
    data["sensor_manager"]["sensors"]["sensor_person"]["origin_detail"] = "camera_test"
    data["zones"] = {
        "entrance": {"sensors": ["sensor_person", "sensor_motion"]},
        "__alert_only__": {"system": True, "sensors": []},
    }
    if motion_zone:
        data["zones"]["entrance"]["sensors"].remove("sensor_motion")
        data["zones"][motion_zone] = {"sensors": ["sensor_motion"]}
    data["modes"] = {"armed_away": {"excluded_sensors": []}}
    data["notifications"] = {"sensor_alerts": {"rules": [{
        "id": "motion_rule", "source": "managed_sensor", "source_type": "sensor",
        "sensor_ids": ["sensor_motion"], "sensors": ["sensor_motion"],
        "event_types": ["any"],
    }]}}
    data["sensor_stats"] = {"sensor_motion": {"sensor_name": "Old motion"}}
    return storage


class CameraSensorRedesignTests(unittest.TestCase):
    def test_legacy_routes_and_independent_flags(self):
        channel = {"destination": "alarm_sensor"}
        self.assertEqual((True, True), camera_manager.channel_routes(channel))
        channel.update({"alert_enabled": False, "alarm_enabled": True})
        self.assertEqual((False, True), camera_manager.channel_routes(channel))
        channel.update({"alert_enabled": True, "alarm_enabled": False})
        self.assertEqual((True, False), camera_manager.channel_routes(channel))

    def test_consolidation_preserves_exact_alert_channel(self):
        storage = legacy_camera_storage()
        self.assertTrue(camera_manager.migrate_camera_sensor_layout(storage))
        camera = storage.data["camera_registry"]["cameras"]["camera_test"]
        self.assertEqual("sensor_person", camera["sensor_id"])
        self.assertEqual("sensor_person", camera["channels"]["channel_motion"]["sensor_id"])
        self.assertEqual({"sensor_person"}, set(storage.data["sensor_manager"]["sensors"]))
        rule = storage.data["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(["sensor_person"], rule["sensor_ids"])
        self.assertEqual(["channel_motion"], rule["camera_channel_filters"]["sensor_person"])
        self.assertIn("sensor_motion", {row["sensor_id"] for row in
            storage.data["sensor_manager"]["sensor_stats_archive"]})
        self.assertFalse(camera_manager.migrate_camera_sensor_layout(storage))
        camera_manager.validate_registry(storage.data["camera_registry"],
                                         storage.data["sensor_manager"]["sensors"])

    def test_different_zone_keeps_split(self):
        storage = legacy_camera_storage(motion_zone="yard")
        camera_manager.migrate_camera_sensor_layout(storage)
        camera = storage.data["camera_registry"]["cameras"]["camera_test"]
        self.assertEqual("sensor_motion", camera["channels"]["channel_motion"]["sensor_id"])
        self.assertIn("sensor_motion", storage.data["sensor_manager"]["sensors"])
        self.assertIn("sensor_motion", storage.data["zones"]["yard"]["sensors"])

    def test_system_zone_keeps_split_and_zone_alert_targeting(self):
        storage = legacy_camera_storage()
        storage.data["zones"]["entrance"]["sensors"].remove("sensor_motion")
        storage.data["zones"]["__alert_only__"]["sensors"].append("sensor_motion")
        storage.data["notifications"]["sensor_alerts"]["rules"].append({
            "id": "entrance_rule", "source_type": "zone", "zone_ids": ["entrance"],
        })
        camera_manager.migrate_camera_sensor_layout(storage)
        camera = storage.data["camera_registry"]["cameras"]["camera_test"]
        self.assertEqual("sensor_motion", camera["channels"]["channel_motion"]["sensor_id"])
        self.assertIn("sensor_motion", storage.data["zones"]["__alert_only__"]["sensors"])

    def test_system_zone_differs_from_unassigned_policy(self):
        storage = legacy_camera_storage()
        storage.data["zones"]["entrance"]["sensors"] = []
        storage.data["zones"]["__alert_only__"]["sensors"] = ["sensor_motion"]
        camera_manager.migrate_camera_sensor_layout(storage)
        camera = storage.data["camera_registry"]["cameras"]["camera_test"]
        self.assertNotEqual(camera["channels"]["channel_person"]["sensor_id"],
                            camera["channels"]["channel_motion"]["sensor_id"])

    def test_mixed_binding_sensor_is_not_retired(self):
        storage = legacy_camera_storage()
        storage.data["sensor_manager"]["sensors"]["sensor_motion"]["bindings"].append({
            "kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.other"},
        })
        camera_manager.migrate_camera_sensor_layout(storage)
        self.assertIn("sensor_motion", storage.data["sensor_manager"]["sensors"])
        self.assertEqual("sensor_motion", storage.data["camera_registry"]["cameras"]["camera_test"]
                         ["channels"]["channel_motion"]["sensor_id"])

    def test_source_name_inference_is_marked_not_verified(self):
        self.assertEqual(("person", "inferred_name"), camera_manager.named_detection_type(
            "C200 Person Detection", "motion", "device_class"))
        self.assertEqual(("motion", "device_class"), camera_manager.named_detection_type(
            "C200 Motion Alarm", "motion", "device_class"))


class CameraMigrationRecoveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_failed_persistence_restores_legacy_layout(self):
        event = types.ModuleType("homeassistant.helpers.event")
        event.TrackStates = lambda *args: args
        event.async_track_state_change_filtered = lambda hass, refs, callback: (
            setattr(hass, "callback", callback) or types.SimpleNamespace(
                async_remove=lambda: setattr(hass, "callback", None)))
        import sys
        sys.modules["homeassistant"] = types.ModuleType("homeassistant")
        sys.modules["homeassistant.helpers"] = types.ModuleType("homeassistant.helpers")
        sys.modules["homeassistant.helpers.event"] = event
        storage = legacy_camera_storage()
        original = copy.deepcopy(storage.data)

        async def failing_save(**_kwargs):
            raise OSError("storage unavailable")

        storage.save = failing_save
        manager = camera_manager.CameraManager(Hass(), storage, Alarm())
        try:
            await manager.async_setup()
            self.assertEqual(original, storage.data)
        finally:
            await manager.async_teardown()


if __name__ == "__main__":
    unittest.main()
