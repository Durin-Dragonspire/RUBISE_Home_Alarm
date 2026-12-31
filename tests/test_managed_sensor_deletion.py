from __future__ import annotations

import copy
import unittest

from tests.test_setup_wizard_storage import storage_module


class ManagedSensorDeletionTests(unittest.TestCase):
    def setUp(self):
        self.store = storage_module.AlarmStorage(None)
        self.store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        manager = self.store.data.setdefault("sensor_manager", {})
        manager.setdefault("sensors", {})
        manager.setdefault("sensor_stats_archive", [])
        manager.setdefault("pending_sensor_ids", {})
        manager.setdefault("external_event_sources", [])
        manager.setdefault("recipes", {})

    def _add_sensor(self):
        return self.store.add_managed_sensor(
            "mqtt_test_door1",
            "MQTT TEST DOOR",
            "door",
            bindings=[{
                "id": "mqtt_test_door1_state",
                "kind": "mqtt_state",
                "enabled": True,
                "config": {"topic": "test/mqtt_test_door1/state"},
            }],
            origin="mqtt",
        )

    def test_sensor_enablement_mutations_require_real_booleans(self):
        with self.assertRaisesRegex(ValueError, "enabled_must_be_boolean"):
            self.store.add_managed_sensor(
                "unsafe", "Unsafe", "door", enabled="false"
            )
        self.assertNotIn(
            "unsafe", self.store.data["sensor_manager"]["sensors"]
        )

        sensor = self._add_sensor()
        with self.assertRaisesRegex(ValueError, "enabled_must_be_boolean"):
            self.store.update_managed_sensor(
                "mqtt_test_door1",
                {"enabled": "false"},
                expected_instance_id=sensor["sensor_instance_id"],
                expected_revision=sensor["revision"],
            )
        current = self.store.data["sensor_manager"]["sensors"]["mqtt_test_door1"]
        self.assertIs(current["enabled"], True)
        self.assertEqual(current["revision"], sensor["revision"])

    def test_delete_camera_sensor_revokes_channel_without_removing_camera(self):
        sensor = self.store.add_managed_sensor(
            "camera_person", "Person", "camera", origin="camera", origin_detail="camera_front",
            bindings=[{"kind": "camera_detection", "config": {
                "camera_id": "camera_front", "channel_id": "channel_person",
            }}],
        )
        channel = {"channel_id": "channel_person", "source_ref": "binary_sensor.front_person",
                   "destination": "alarm_sensor", "sensor_id": "camera_person"}
        self.store.data["camera_registry"] = {"version": 1, "cameras": {
            "camera_front": {"camera_id": "camera_front", "channels": {"channel_person": channel}},
        }}
        self.store.delete_managed_sensor("camera_person", expected_instance_id=sensor["sensor_instance_id"])
        self.assertEqual("diagnostics", channel["destination"])
        self.assertNotIn("sensor_id", channel)
        self.assertIn("camera_front", self.store.data["camera_registry"]["cameras"])

    def test_sensor_can_be_disabled_then_reenabled_in_place(self):
        sensor = self._add_sensor()
        instance_id = sensor["sensor_instance_id"]
        disabled = self.store.update_managed_sensor(
            "mqtt_test_door1",
            {"enabled": False},
            expected_instance_id=instance_id,
            expected_revision=sensor["revision"],
        )
        disabled_revision = disabled["revision"]
        self.assertIs(disabled["enabled"], False)

        enabled = self.store.update_managed_sensor(
            "mqtt_test_door1",
            {"enabled": True},
            expected_instance_id=instance_id,
            expected_revision=disabled_revision,
        )

        self.assertIs(enabled, sensor)
        self.assertIs(enabled["enabled"], True)
        self.assertEqual(disabled_revision + 1, enabled["revision"])
        self.assertEqual(instance_id, enabled["sensor_instance_id"])
    def test_delete_releases_id_and_cleans_active_dependencies(self):
        sensor = self._add_sensor()
        self.assertFalse(self.store.is_sensor_id_available("mqtt_test_door1"))
        self.store.data.setdefault("zones", {}).setdefault("entry", {"sensors": []})["sensors"] = ["mqtt_test_door1"]
        self.store.data.setdefault("modes", {}).setdefault("armed_home", {})["excluded_sensors"] = ["mqtt_test_door1"]
        self.store.data.setdefault("notifications", {}).setdefault("sensor_alerts", {})["rules"] = [{
            "id": "door_rule",
            "enabled": True,
            "sensor_ids": ["mqtt_test_door1"],
        }]
        self.store.data["sensor_stats"] = {
            "mqtt_test_door1": {
                "sensor_name": "MQTT TEST DOOR",
                "sensor_instance_id": sensor["sensor_instance_id"],
            }
        }

        result = self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=sensor["sensor_instance_id"],
            expected_revision=sensor["revision"],
            expected_source="mqtt",
        )

        self.assertTrue(result["deleted"])
        self.assertTrue(result["released_sensor_id"])
        self.assertEqual(result["removed_bindings"], 1)
        self.assertNotIn("mqtt_test_door1", self.store.data["sensor_manager"]["sensors"])
        self.assertNotIn("mqtt_test_door1", self.store.data["zones"]["entry"]["sensors"])
        self.assertNotIn("mqtt_test_door1", self.store.data["modes"]["armed_home"]["excluded_sensors"])
        rule = self.store.data["notifications"]["sensor_alerts"]["rules"][0]
        self.assertFalse(rule["enabled"])
        self.assertEqual(rule["disabled_reason"], "referenced_sensor_deleted")
        self.assertEqual(
            self.store.data["sensor_stats"]["mqtt_test_door1"]["sensor_instance_id"],
            sensor["sensor_instance_id"],
        )

    def test_legacy_keep_zone_flag_cannot_leave_a_rebindable_dangling_id(self):
        sensor = self._add_sensor()
        self.store.data.setdefault("zones", {}).setdefault(
            "entry", {"sensors": []}
        )["sensors"] = ["mqtt_test_door1"]

        self.store.delete_managed_sensor(
            "mqtt_test_door1",
            remove_from_zones=False,
            expected_instance_id=sensor["sensor_instance_id"],
        )

        self.assertNotIn(
            "mqtt_test_door1",
            self.store.data["zones"]["entry"]["sensors"],
        )

    def test_exact_public_id_reuse_gets_new_instance_and_archives_stats(self):
        old = self._add_sensor()
        self.store.data["sensor_stats"] = {
            "mqtt_test_door1": {
                "sensor_name": "Old door",
                "sensor_instance_id": old["sensor_instance_id"],
                "sample_count": 8,
            }
        }
        self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=old["sensor_instance_id"],
        )

        new = self._add_sensor()

        self.assertNotEqual(old["sensor_instance_id"], new["sensor_instance_id"])
        self.assertFalse(self.store.is_sensor_id_available("mqtt_test_door1"))
        self.assertNotIn("mqtt_test_door1", self.store.data["sensor_stats"])
        archive = self.store.data["sensor_manager"]["sensor_stats_archive"]
        self.assertEqual(archive[-1]["sensor_instance_id"], old["sensor_instance_id"])

    def test_stale_old_instance_cannot_edit_or_delete_reused_id(self):
        old = self._add_sensor()
        self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=old["sensor_instance_id"],
        )
        new = self._add_sensor()

        with self.assertRaisesRegex(ValueError, "sensor_instance_mismatch"):
            self.store.update_managed_sensor(
                "mqtt_test_door1",
                {"sensor_name": "Stale edit"},
                expected_instance_id=old["sensor_instance_id"],
            )
        with self.assertRaisesRegex(ValueError, "sensor_instance_mismatch"):
            self.store.delete_managed_sensor(
                "mqtt_test_door1",
                expected_instance_id=old["sensor_instance_id"],
            )
        self.assertEqual(
            self.store.data["sensor_manager"]["sensors"]["mqtt_test_door1"]["sensor_instance_id"],
            new["sensor_instance_id"],
        )

    def test_removing_binding_keeps_sensor_and_id_reserved(self):
        sensor = self._add_sensor()
        updated = self.store.update_managed_sensor(
            "mqtt_test_door1",
            {"bindings": []},
            expected_instance_id=sensor["sensor_instance_id"],
            expected_revision=sensor["revision"],
        )

        self.assertEqual(updated["bindings"], [])
        self.assertFalse(self.store.is_sensor_id_available("mqtt_test_door1"))
        self.assertEqual(updated["sensor_instance_id"], sensor["sensor_instance_id"])
        self.assertEqual(updated["revision"], 2)

    def test_binding_is_owned_by_immutable_sensor_instance(self):
        sensor = self._add_sensor()

        self.assertEqual(
            sensor["bindings"][0]["sensor_instance_id"],
            sensor["sensor_instance_id"],
        )

    def test_delete_is_idempotent_for_same_instance(self):
        sensor = self._add_sensor()
        first = self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=sensor["sensor_instance_id"],
        )
        second = self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=sensor["sensor_instance_id"],
        )

        self.assertTrue(first["released_sensor_id"])
        self.assertTrue(second["already_deleted"])
        self.assertTrue(self.store.is_sensor_id_available("mqtt_test_door1"))
        self.assertTrue(self.store.was_sensor_recently_deleted("mqtt_test_door1"))

    def test_explicit_recreation_clears_non_reserving_delete_guard(self):
        sensor = self._add_sensor()
        self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=sensor["sensor_instance_id"],
        )
        self.assertTrue(self.store.is_sensor_id_available("mqtt_test_door1"))
        self.assertTrue(self.store.was_sensor_recently_deleted("mqtt_test_door1"))

        self._add_sensor()

        self.assertFalse(self.store.was_sensor_recently_deleted("mqtt_test_door1"))

    def test_active_source_owned_rf_id_remains_reserved(self):
        self.store.data.setdefault("rf_bridge", {}).setdefault("paired_sensors", {})[
            "source_owned_sensor"
        ] = {"name": "Source owned sensor"}

        self.assertFalse(self.store.is_sensor_id_available("source_owned_sensor"))

    def test_deleted_rule_cannot_attach_to_reused_public_id(self):
        old = self._add_sensor()
        rules = self.store.data.setdefault("notifications", {}).setdefault(
            "sensor_alerts", {}
        ).setdefault("rules", [])
        rules.append({
            "id": "old_lifetime_rule",
            "enabled": True,
            "sensor_id": "mqtt_test_door1",
        })

        self.store.delete_managed_sensor(
            "mqtt_test_door1",
            expected_instance_id=old["sensor_instance_id"],
        )
        new = self._add_sensor()

        self.assertFalse(rules[0]["enabled"])
        self.assertEqual(rules[0]["disabled_reason"], "referenced_sensor_deleted")
        self.assertEqual(
            rules[0]["deleted_sensor_reference"]["sensor_instance_id"],
            old["sensor_instance_id"],
        )
        self.assertNotEqual(old["sensor_instance_id"], new["sensor_instance_id"])


if __name__ == "__main__":
    unittest.main()
