from __future__ import annotations

import copy
import unittest
from unittest.mock import patch

import resource_lifecycle
from resource_lifecycle import (
    UnifiedLifecycleManager,
    build_catalog,
    ensure_resource_lifecycle,
    resource_is_suppressed,
    specialized_parity_report,
    sync_legacy_lifecycle_projections,
)


def configured() -> dict:
    return {
        "_panel_sync": {"revision": 4},
        "modes": {"away": {"sensors": ["door"]}},
        "zones": {"entry": {"sensors": ["door"]}},
        "notifications": {
            "devices": {
                "phone": {
                    "name": "Phone",
                    "target_type": "mobile_app",
                    "service": "mobile_app_phone",
                    "enabled": True,
                }
            },
            "groups": {"all": ["phone"]},
            "rules": {},
            "sensor_alerts": {"rules": []},
        },
        "device_capability_registry": {
            "registered_targets": {
                "lamp": {
                    "id": "lamp",
                    "name": "Lamp",
                    "entity_id": "light.lamp",
                    "enabled": True,
                }
            },
            "overrides": {},
            "discovery_exclusions": {
                "action_target": {}, "alarm_sensor": {}, "event_source": {}
            },
        },
        "sensor_manager": {
            "sensors": {
                "door": {
                    "sensor_id": "door",
                    "sensor_name": "Door",
                    "entity_id": "binary_sensor.door",
                    "enabled": True,
                    "bindings": [],
                }
            },
            "external_event_sources": [],
            "recipes": {},
        },
        "credential_identity": {
            "readers": [
                {
                    "reader_id": "mqtt_reader",
                    "name": "MQTT reader",
                    "source_type": "mqtt",
                    "source_binding": {"topic": "alarm/tag"},
                    "enabled": True,
                    "lifecycle_state": "active",
                }
            ],
            "reader_bindings": [],
            "pending_actions": [],
        },
        "esphome_manager": {"devices": {}},
        "rf_bridge": {"paired_sensors": {}},
    }


class UnifiedLifecycleTests(unittest.TestCase):
    def _apply(self, data, operation, revision):
        manager = UnifiedLifecycleManager()
        preview = manager.preview(data, [operation], config_revision=revision)
        return manager.consume(preview["preview_token"], data, config_revision=revision)[0]

    def test_disable_and_enable_reconcile_action_recipe_without_detaching_route(self):
        data = configured()
        data["sensor_manager"]["recipes"]["alarm_reactions"] = [{
            "id": "lights", "enabled": True,
            "actions": [{"type": "device", "target_id": "lamp", "entity_id": "light.lamp"}],
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "lamp")
        disabled = self._apply(data, {
            "resource_type": "action_target", "resource_id": "lamp",
            "action": "disable", "expected_revision": row["revision"],
        }, 4)
        recipe = disabled["sensor_manager"]["recipes"]["alarm_reactions"][0]
        self.assertEqual(recipe["actions"][0]["target_id"], "lamp")
        self.assertEqual(recipe["dependency_suspension"]["reason"], "resource_disabled")
        disabled_row = next(item for item in build_catalog(disabled)["resources"] if item["resource_id"] == "lamp")
        enabled = self._apply(disabled, {
            "resource_type": "action_target", "resource_id": "lamp",
            "action": "enable", "expected_revision": disabled_row["revision"],
        }, 5)
        self.assertNotIn("dependency_suspension", enabled["sensor_manager"]["recipes"]["alarm_reactions"][0])

    def test_disable_and_enable_reconcile_sensor_dependents_without_detaching(self):
        data = configured()
        data["sensor_manager"]["recipes"]["smart_arm_triggers"] = {"rules": [{
            "id": "quiet", "enabled": True, "source": {"id": "door"},
        }]}
        data["notifications"]["sensor_alerts"]["rules"] = [{
            "id": "door_alert", "enabled": True, "sensor_ids": ["door"],
            "targets": {"devices": ["phone"]},
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        disabled = self._apply(data, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "disable", "expected_revision": row["revision"],
        }, 4)
        self.assertIn("door", disabled["sensor_manager"]["sensors"])
        self.assertIn("dependency_suspension", disabled["sensor_manager"]["recipes"]["smart_arm_triggers"]["rules"][0])
        self.assertIn("dependency_suspension", disabled["notifications"]["sensor_alerts"]["rules"][0])
        disabled_row = next(item for item in build_catalog(disabled)["resources"] if item["resource_id"] == "door")
        enabled = self._apply(disabled, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "enable", "expected_revision": disabled_row["revision"],
        }, 5)
        self.assertNotIn("dependency_suspension", enabled["sensor_manager"]["recipes"]["smart_arm_triggers"]["rules"][0])
        self.assertNotIn("dependency_suspension", enabled["notifications"]["sensor_alerts"]["rules"][0])

    def test_sensor_alert_entity_alias_is_detached_and_restored_exactly(self):
        data = configured()
        data["notifications"]["sensor_alerts"]["rules"] = [{
            "id": "door_alert", "enabled": True,
            "sensor_ids": ["binary_sensor.door"],
            "targets": {"devices": ["phone"]},
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        excluded = self._apply(data, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        rule = excluded["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(rule["sensor_ids"], [])
        self.assertEqual(rule["dependency_suspension"]["version"], 1)
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "door")
        restored = self._apply(excluded, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "restore", "expected_revision": excluded_row["revision"],
        }, 5)
        restored_rule = restored["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(restored_rule["sensor_ids"], ["binary_sensor.door"])
        self.assertIn("dependency_suspension", restored_rule)

    def test_disable_notification_target_suspends_only_rules_without_alternative(self):
        data = configured()
        data["notifications"]["devices"]["tablet"] = {
            "name": "Tablet", "target_type": "mobile_app",
            "service": "mobile_app_tablet", "enabled": True,
        }
        data["notifications"]["sensor_alerts"]["rules"] = [
            {"id": "only_phone", "enabled": True, "targets": {"devices": ["phone"]}},
            {"id": "fallback", "enabled": True, "targets": {"devices": ["phone", "tablet"]}},
        ]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "phone")
        disabled = self._apply(data, {
            "resource_type": "notification_target", "resource_id": "phone",
            "action": "disable", "expected_revision": row["revision"],
        }, 4)
        rules = disabled["notifications"]["sensor_alerts"]["rules"]
        self.assertIn("dependency_suspension", rules[0])
        self.assertNotIn("dependency_suspension", rules[1])
        disabled_row = next(item for item in build_catalog(disabled)["resources"] if item["resource_id"] == "phone")
        enabled = self._apply(disabled, {
            "resource_type": "notification_target", "resource_id": "phone",
            "action": "enable", "expected_revision": disabled_row["revision"],
        }, 5)
        self.assertNotIn("dependency_suspension", enabled["notifications"]["sensor_alerts"]["rules"][0])

    def test_catalog_covers_general_resource_types(self):
        data = configured()
        before = copy.deepcopy(data)
        payload = build_catalog(data)
        self.assertEqual(data, before)
        kinds = {row["resource_type"] for row in payload["resources"]}
        self.assertEqual(
            kinds,
            {"alarm_sensor", "action_target", "notification_target", "credential_reader"},
        )

    def test_atomic_preview_exclude_restore_sensor(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(
            item for item in build_catalog(data)["resources"]
            if item["resource_type"] == "alarm_sensor"
        )
        preview = manager.preview(
            data,
            [{
                "resource_type": "alarm_sensor",
                "resource_id": "door",
                "action": "exclude",
                "expected_revision": row["revision"],
            }],
            config_revision=4,
        )
        # Preview never mutates the live configuration.
        self.assertIn("door", data["sensor_manager"]["sensors"])
        snapshot, results = manager.consume(
            preview["preview_token"], data, config_revision=4
        )
        self.assertNotIn("door", snapshot["sensor_manager"]["sensors"])
        self.assertNotIn("door", snapshot["zones"]["entry"]["sensors"])
        self.assertEqual(results[0]["action"], "exclude")

        restored_manager = UnifiedLifecycleManager()
        excluded_row = next(
            item for item in build_catalog(snapshot)["resources"]
            if item["resource_type"] == "alarm_sensor"
        )
        restore_preview = restored_manager.preview(
            snapshot,
            [{
                "resource_type": "alarm_sensor",
                "resource_id": "door",
                "action": "restore",
                "expected_revision": excluded_row["revision"],
            }],
            config_revision=5,
        )
        restored, _ = restored_manager.consume(
            restore_preview["preview_token"], snapshot, config_revision=5
        )
        self.assertFalse(restored["sensor_manager"]["sensors"]["door"]["enabled"])
        self.assertIn("door", restored["zones"]["entry"]["sensors"])

    def test_prepared_preview_remains_retryable_until_commit_discards_it(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(
            item for item in build_catalog(data)["resources"]
            if item["resource_type"] == "alarm_sensor"
        )
        preview = manager.preview(
            data,
            [{
                "resource_type": "alarm_sensor",
                "resource_id": "door",
                "action": "exclude",
                "expected_revision": row["revision"],
            }],
            config_revision=4,
        )
        token = preview["preview_token"]

        first, _ = manager.consume(token, data, config_revision=4, consume=False)
        second, _ = manager.consume(token, data, config_revision=4, consume=False)
        self.assertEqual(first, second)

        manager.discard_preview(token)
        with self.assertRaisesRegex(ValueError, "lifecycle_preview_invalid"):
            manager.consume(token, data, config_revision=4, consume=False)

    def test_projection_timestamps_do_not_make_preview_stale(self):
        data = configured()
        row = next(
            item for item in build_catalog(data)["resources"]
            if item["resource_type"] == "alarm_sensor"
        )
        manager = UnifiedLifecycleManager()
        operation = {
            "resource_type": "alarm_sensor",
            "resource_id": "door",
            "action": "exclude",
            "expected_revision": row["revision"],
        }
        with patch(
            "resource_lifecycle._now",
            return_value="2026-08-13T10:00:00+00:00",
        ):
            preview = manager.preview(data, [operation], config_revision=4)
        with patch(
            "resource_lifecycle._now",
            return_value="2026-08-13T10:00:05+00:00",
        ):
            snapshot, results = manager.consume(
                preview["preview_token"], data, config_revision=5
            )
        self.assertNotIn("door", snapshot["sensor_manager"]["sensors"])
        self.assertEqual(results[0]["action"], "exclude")

    def test_preview_rejects_intervening_dependency_edit(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        preview = manager.preview(
            data,
            [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude", "expected_revision": row["revision"]}],
            config_revision=4,
        )
        data["zones"]["entry"]["sensors"].append("window")
        with self.assertRaisesRegex(ValueError, "lifecycle_preview_stale"):
            manager.consume(preview["preview_token"], data, config_revision=4)

    def test_apply_preserves_unrelated_runtime_state_added_after_preview(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        preview = manager.preview(
            data,
            [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude", "expected_revision": row["revision"]}],
            config_revision=4,
        )
        data["runtime_observation"] = {"sequence": 7}
        applied, _ = manager.consume(preview["preview_token"], data, config_revision=4)
        self.assertEqual(applied["runtime_observation"], {"sequence": 7})
        self.assertNotIn("door", applied["sensor_manager"]["sensors"])

    def test_apply_allows_unrelated_panel_revision_advance(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        preview = manager.preview(
            data,
            [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude", "expected_revision": row["revision"]}],
            config_revision=4,
        )
        # Config Lock authorization and unrelated configuration commits may advance
        # the global stream without touching this resource or its dependencies.
        data["_panel_sync"]["revision"] = 6
        applied, _ = manager.consume(preview["preview_token"], data, config_revision=6)
        self.assertNotIn("door", applied["sensor_manager"]["sensors"])

    def test_runtime_observations_inside_dependencies_do_not_stale_preview(self):
        data = configured()
        data["sensor_manager"]["recipes"]["smart_arm_triggers"] = {
            "rules": [],
            "runtime": {"pending": {"door": {"started_at": "old"}}},
        }
        data["notifications"]["sensor_alerts"]["runtime"] = {
            "recent_alerts": [{"sensor_id": "door", "at": "old"}],
        }
        manager = UnifiedLifecycleManager()
        row = next(
            item for item in build_catalog(data)["resources"]
            if item["resource_id"] == "door"
        )
        preview = manager.preview(data, [{
            "resource_type": "alarm_sensor",
            "resource_id": "door",
            "action": "exclude",
            "expected_revision": row["revision"],
        }], config_revision=4)
        data["sensor_manager"]["recipes"]["smart_arm_triggers"]["runtime"]["pending"] = {}
        data["notifications"]["sensor_alerts"]["runtime"]["recent_alerts"].append(
            {"sensor_id": "door", "at": "new"}
        )
        applied, _ = manager.consume(
            preview["preview_token"], data, config_revision=5
        )
        self.assertNotIn("door", applied["sensor_manager"]["sensors"])

    def test_future_registry_version_fails_closed(self):
        data = configured()
        data["resource_lifecycle"] = {
            "version": 99,
            "records": {},
            "tombstones": {},
            "migration": {"legacy_v1_complete": True},
        }
        with self.assertRaisesRegex(ValueError, "unsupported_lifecycle_registry_version"):
            ensure_resource_lifecycle(data)
        self.assertEqual(data["resource_lifecycle"]["version"], 99)

    def test_explicit_zero_and_recovery_versions_fail_closed(self):
        for version in (0, "bad"):
            data = configured()
            data["resource_lifecycle"] = {"version": version, "records": {}, "tombstones": {}}
            with self.assertRaisesRegex(ValueError, "unsupported_lifecycle_registry_version"):
                ensure_resource_lifecycle(data)
        data = configured()
        data["resource_lifecycle"] = {
            "version": 1,
            "records": {"alarm_sensor:door": {"exclusion_recovery": {"version": 2}}},
            "tombstones": {},
        }
        with self.assertRaisesRegex(ValueError, "unsupported_lifecycle_recovery_version"):
            ensure_resource_lifecycle(data)

        data = configured()
        data["resource_lifecycle"] = "corrupt"
        with self.assertRaisesRegex(ValueError, "unsupported_lifecycle_registry_version"):
            ensure_resource_lifecycle(data)
        self.assertEqual(data["resource_lifecycle"], "corrupt")

    def test_preview_is_actor_bound_and_single_use(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        preview = manager.preview(data, [{
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "disable", "expected_revision": 1,
        }], config_revision=4, actor_id="admin-a")
        with self.assertRaisesRegex(ValueError, "actor_mismatch"):
            manager.consume(preview["preview_token"], data, config_revision=4, actor_id="admin-b")
        with self.assertRaisesRegex(ValueError, "preview_invalid"):
            manager.consume(preview["preview_token"], data, config_revision=4, actor_id="admin-a")

    def test_restore_is_disabled_then_enable_recovers_action_recipe(self):
        data = configured()
        data["sensor_manager"]["recipes"]["alarm_reactions"] = [{
            "id": "lights", "enabled": True, "actions": [{
                "type": "service", "target_id": "lamp", "entity_id": "light.lamp",
            }],
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "lamp")
        excluded = self._apply(data, {"resource_type": "action_target", "resource_id": "lamp", "action": "exclude", "expected_revision": row["revision"]}, 4)
        recipe = excluded["sensor_manager"]["recipes"]["alarm_reactions"][0]
        self.assertIn("dependency_suspension", recipe)
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "lamp")
        restored = self._apply(excluded, {"resource_type": "action_target", "resource_id": "lamp", "action": "restore", "expected_revision": excluded_row["revision"]}, 5)
        self.assertFalse(restored["device_capability_registry"]["registered_targets"]["lamp"]["enabled"])
        self.assertIn("dependency_suspension", restored["sensor_manager"]["recipes"]["alarm_reactions"][0])
        active_row = next(item for item in build_catalog(restored)["resources"] if item["resource_id"] == "lamp")
        enabled = self._apply(restored, {"resource_type": "action_target", "resource_id": "lamp", "action": "enable", "expected_revision": active_row["revision"]}, 6)
        self.assertNotIn("dependency_suspension", enabled["sensor_manager"]["recipes"]["alarm_reactions"][0])

    def test_restore_and_purge_succeed_without_legacy_discovery_record(self):
        def mutate(data, action):
            row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "lamp")
            return self._apply(data, {"resource_type": "action_target", "resource_id": "lamp",
                                      "action": action, "expected_revision": row["revision"]}, 4)

        excluded = mutate(configured(), "exclude")
        excluded["device_capability_registry"]["discovery_exclusions"]["action_target"].clear()
        restored = mutate(copy.deepcopy(excluded), "restore")
        self.assertFalse(restored["device_capability_registry"]["registered_targets"]["lamp"]["enabled"])
        purged = mutate(excluded, "purge")
        self.assertTrue(resource_is_suppressed(purged, "action_target", resource_id="lamp"))

    def test_credential_reader_restore_then_enable_reactivates_runtime_state(self):
        data = configured()
        data["credential_identity"]["readers"][0].update({
            "trust_level": "trusted_direct_action",
            "security_capability": "direct_action",
            "direct_action": "arm_away",
            "authorization_policy": {
                "behavior": "direct_action",
                "trust_level": "trusted_direct_action",
            },
        })
        data["credential_identity"]["reader_bindings"] = [{
            "reader_id": "mqtt_reader", "enabled": True, "verified": True,
        }]
        data["credential_identity"]["reader_overrides"] = [{
            "reader_id": "mqtt_reader", "enabled": True,
        }]
        row = next(
            item for item in build_catalog(data)["resources"]
            if item["resource_id"] == "mqtt_reader"
        )
        excluded = self._apply(data, {
            "resource_type": "credential_reader", "resource_id": "mqtt_reader",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        excluded_row = next(
            item for item in build_catalog(excluded)["resources"]
            if item["resource_id"] == "mqtt_reader"
        )
        restored = self._apply(excluded, {
            "resource_type": "credential_reader", "resource_id": "mqtt_reader",
            "action": "restore", "expected_revision": excluded_row["revision"],
        }, 5)
        reader = restored["credential_identity"]["readers"][0]
        self.assertFalse(reader["enabled"])
        self.assertEqual(reader["lifecycle_state"], "disabled")
        self.assertEqual(reader["security_capability"], "identity_only")
        self.assertEqual(reader["authorization_policy"]["behavior"], "identify_only")
        self.assertIsNone(reader["direct_action"])
        self.assertFalse(restored["credential_identity"]["reader_bindings"][0]["enabled"])
        self.assertFalse(restored["credential_identity"]["reader_overrides"][0]["enabled"])

        active_row = next(
            item for item in build_catalog(restored)["resources"]
            if item["resource_id"] == "mqtt_reader"
        )
        enabled = self._apply(restored, {
            "resource_type": "credential_reader", "resource_id": "mqtt_reader",
            "action": "enable", "expected_revision": active_row["revision"],
        }, 6)
        reader = enabled["credential_identity"]["readers"][0]
        self.assertTrue(reader["enabled"])
        self.assertEqual(reader["lifecycle_state"], "active")
        self.assertEqual(reader["security_capability"], "identity_only")
        self.assertFalse(enabled["credential_identity"]["reader_bindings"][0]["enabled"])
        self.assertFalse(enabled["credential_identity"]["reader_overrides"][0]["enabled"])

    def test_entity_event_source_round_trip_preserves_target_sensor(self):
        data = configured()
        data["sensor_manager"]["recipes"]["input_adapters"] = [{
            "id": "doorbell_adapter", "label": "Doorbell", "enabled": True,
            "entity_id": "event.doorbell", "target_sensor_id": "door",
            "event_types": ["pressed"],
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "doorbell_adapter")
        excluded = self._apply(data, {"resource_type": "event_source", "resource_id": "doorbell_adapter", "action": "exclude", "expected_revision": row["revision"]}, 4)
        self.assertEqual(excluded["sensor_manager"]["recipes"]["input_adapters"], [])
        self.assertIn("door", excluded["sensor_manager"]["sensors"])
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "doorbell_adapter")
        restored = self._apply(excluded, {"resource_type": "event_source", "resource_id": "doorbell_adapter", "action": "restore", "expected_revision": excluded_row["revision"]}, 5)
        self.assertFalse(restored["sensor_manager"]["recipes"]["input_adapters"][0]["enabled"])
        self.assertIn("door", restored["sensor_manager"]["sensors"])

    def test_sensor_alert_with_alternative_trigger_stays_operational(self):
        data = configured()
        data["notifications"]["sensor_alerts"]["rules"] = [{
            "id": "entry_alert", "enabled": True,
            "sensor_ids": ["door", "window"],
            "sensors": ["door", "window"],
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        excluded = self._apply(data, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        rule = excluded["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(rule["sensor_ids"], ["window"])
        self.assertNotIn("dependency_suspension", rule)

        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "door")
        restored = self._apply(excluded, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "restore", "expected_revision": excluded_row["revision"],
        }, 5)
        self.assertEqual(restored["notifications"]["sensor_alerts"]["rules"][0]["sensor_ids"], ["window", "door"])

    def test_sensor_alert_restore_never_overwrites_intervening_edit(self):
        data = configured()
        data["notifications"]["sensor_alerts"]["rules"] = [{
            "id": "entry_alert", "enabled": True,
            "sensor_ids": ["door"], "sensors": ["door"],
        }]
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        excluded = self._apply(data, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        rule = excluded["notifications"]["sensor_alerts"]["rules"][0]
        self.assertIn("dependency_suspension", rule)
        rule["sensor_ids"] = ["window"]
        rule["sensors"] = ["window"]
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "door")
        restored = self._apply(excluded, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "restore", "expected_revision": excluded_row["revision"],
        }, 5)
        restored_rule = restored["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(restored_rule["sensor_ids"], ["window"])
        self.assertTrue(restored_rule["dependency_suspension"]["requires_manual_retarget"])

        active_row = next(
            item for item in build_catalog(restored)["resources"]
            if item["resource_id"] == "door"
        )
        enabled = self._apply(restored, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "enable", "expected_revision": active_row["revision"],
        }, 6)
        enabled_rule = enabled["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual(enabled_rule["sensor_ids"], ["window"])
        self.assertTrue(enabled_rule["dependency_suspension"]["requires_manual_retarget"])

    def test_purge_retains_suppression_and_forget_releases_it(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        first = manager.preview(data, [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude", "expected_revision": row["revision"]}], config_revision=4)
        excluded, _ = manager.consume(first["preview_token"], data, config_revision=4)
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "door")
        second = manager.preview(excluded, [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "purge", "expected_revision": excluded_row["revision"]}], config_revision=5)
        suppressed, _ = manager.consume(second["preview_token"], excluded, config_revision=5)
        self.assertTrue(resource_is_suppressed(suppressed, "alarm_sensor", resource_id="door"))
        tombstone = next(item for item in build_catalog(suppressed)["resources"] if item["resource_id"] == "door")
        third = manager.preview(suppressed, [{"resource_type": "alarm_sensor", "resource_id": "door", "action": "forget", "expected_revision": tombstone["revision"]}], config_revision=6)
        forgotten, _ = manager.consume(third["preview_token"], suppressed, config_revision=6)
        self.assertFalse(resource_is_suppressed(forgotten, "alarm_sensor", resource_id="door"))

    def test_forget_requires_current_tombstone_revision(self):
        data = configured()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "door")
        excluded = self._apply(data, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "door")
        suppressed = self._apply(excluded, {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "purge", "expected_revision": excluded_row["revision"],
        }, 5)
        manager = UnifiedLifecycleManager()
        with self.assertRaisesRegex(ValueError, "revision_stale"):
            manager.preview(suppressed, [{
                "resource_type": "alarm_sensor", "resource_id": "door",
                "action": "forget", "expected_revision": 1,
            }], config_revision=6)

    def test_suppressed_resource_is_not_reprojected_active(self):
        data = configured()
        data["resource_lifecycle"] = {
            "version": 1, "records": {}, "migration": {"legacy_v1_complete": True},
            "tombstones": {
                "alarm_sensor:door": {
                    "resource_type": "alarm_sensor", "resource_id": "door",
                    "source_identity": "binary_sensor.door", "revision": 2,
                }
            },
        }
        catalog = build_catalog(data)
        matches = [row for row in catalog["resources"] if row["resource_id"] == "door"]
        self.assertEqual(len(matches), 1)
        self.assertEqual(matches[0]["lifecycle_state"], "suppressed")

    def test_uncertain_legacy_sensor_deletion_guard_is_not_guessed(self):
        data = configured()
        data["sensor_manager"]["recent_sensor_deletions"] = [{
            "sensor_id": "reusable_public_id", "source": "ha_entity",
        }]
        registry = ensure_resource_lifecycle(data)
        self.assertNotIn("alarm_sensor:reusable_public_id", registry["tombstones"])
        warning = next(
            item for item in registry["migration"]["warnings"]
            if item["code"] == "managed_sensor_guard_identity_uncertain"
        )
        self.assertEqual(warning["count"], 1)

    def _step(self, data, kind, identity, action):
        """Preview and apply one action; return the new data and its result."""
        manager = UnifiedLifecycleManager()
        operation = {"resource_type": kind, "resource_id": identity, "action": action}
        preview = manager.preview(data, [operation], config_revision=4)
        applied, results = manager.consume(preview["preview_token"], data, config_revision=4)
        self.assertEqual(preview["results"][0].keys(), results[0].keys())
        return applied, preview["results"][0]

    def _with_window(self):
        data = configured()
        data["sensor_manager"]["sensors"]["window"] = {
            "sensor_id": "window", "sensor_name": "Window",
            "entity_id": "binary_sensor.window", "enabled": True, "bindings": [],
        }
        data["zones"]["entry"]["sensors"] = ["door", "window"]
        data["modes"]["away"]["sensors"] = ["door", "window"]
        return data

    def test_restored_sensors_return_to_zones_edited_or_shared_meanwhile(self):
        for order in (("door", "window"), ("window", "door")):
            with self.subTest(order=order):
                data = self._with_window()
                for sensor in ("door", "window"):
                    data, _result = self._step(data, "alarm_sensor", sensor, "exclude")
                data["zones"]["entry"]["sensors"].append("new_sensor")
                # A record from an earlier version still carries this field.
                record = data["resource_lifecycle"]["records"]["alarm_sensor:door"]
                for binding in record["exclusion_recovery"]["bindings"]:
                    binding["expected_after_fingerprint"] = "older-list"
                for sensor in order:
                    data, result = self._step(data, "alarm_sensor", sensor, "restore")
                    self.assertEqual(result["conflicts"], [])
                    self.assertFalse(data["sensor_manager"]["sensors"][sensor]["enabled"])
                self.assertEqual(sorted(data["zones"]["entry"]["sensors"]), ["door", "new_sensor", "window"])
                self.assertEqual(sorted(data["modes"]["away"]["sensors"]), ["door", "window"])

    def test_restore_reports_a_deleted_zone_and_does_not_duplicate_members(self):
        data, _result = self._step(self._with_window(), "alarm_sensor", "door", "exclude")
        data["zones"].pop("entry")
        data["modes"]["away"]["sensors"].append("door")
        data, result = self._step(data, "alarm_sensor", "door", "restore")
        self.assertEqual(
            [(item["owner_id"], item["reason"]) for item in result["conflicts"]],
            [("entry", "owner_missing")],
        )
        self.assertEqual(data["modes"]["away"]["sensors"], ["window", "door"])

    def test_excluded_items_stay_restorable_after_a_compatibility_sync(self):
        data = configured()
        data["sensor_manager"]["external_event_sources"] = [
            {"id": "bell", "name": "Bell", "entity_id": "event.bell", "enabled": True}
        ]
        for kind, identity in (("action_target", "lamp"), ("event_source", "bell")):
            with self.subTest(kind=kind):
                excluded, _result = self._step(data, kind, identity, "exclude")
                sync_legacy_lifecycle_projections(excluded)
                sync_legacy_lifecycle_projections(excluded)
                rows = [row["resource_id"] for row in build_catalog(excluded)["resources"]
                        if row["resource_type"] == kind]
                self.assertEqual(rows, [identity])
                restored, _result = self._step(excluded, kind, identity, "restore")
                self.assertIsNotNone(resource_lifecycle._find_live(restored, kind, identity))

    def test_duplicate_event_source_from_an_earlier_version_disappears(self):
        data = configured()
        data["sensor_manager"]["external_event_sources"] = [
            {"id": "bell", "name": "Bell", "entity_id": "event.bell", "enabled": True}
        ]
        data, _result = self._step(data, "event_source", "bell", "exclude")
        records = data["resource_lifecycle"]["records"]
        records["event_source:event.bell"] = {
            **copy.deepcopy(records["event_source:bell"]),
            "resource_key": "event_source:event.bell", "resource_id": "event.bell",
            "exclusion_recovery": {"version": 1, "legacy": True},
        }
        rows = [row["resource_id"] for row in build_catalog(data)["resources"]
                if row["resource_type"] == "event_source"]
        self.assertEqual(rows, ["bell"])
        # Without the real record it is the only trace of the removal: kept.
        records.pop("event_source:bell")
        rows = [row["resource_id"] for row in build_catalog(data)["resources"]
                if row["resource_type"] == "event_source"]
        self.assertEqual(rows, ["event.bell"])

    def test_compatibility_restore_reactivates_an_item_excluded_here(self):
        data, _result = self._step(configured(), "action_target", "lamp", "exclude")
        data["device_capability_registry"]["discovery_exclusions"]["action_target"].clear()
        data["device_capability_registry"]["registered_targets"]["lamp"] = {
            "id": "lamp", "name": "Lamp", "entity_id": "light.lamp", "enabled": False,
        }
        sync_legacy_lifecycle_projections(data)
        self.assertEqual(
            data["resource_lifecycle"]["records"]["action_target:lamp"]["lifecycle_state"], "active"
        )

    def test_event_sources_restore_in_any_order(self):
        for order in ("ab", "ba"):
            with self.subTest(order=order):
                data = configured()
                data["sensor_manager"]["external_event_sources"] = [
                    {"id": item, "name": item, "entity_id": f"event.{item}", "enabled": True}
                    for item in "ab"
                ]
                for item in "ab":
                    data, _result = self._step(data, "event_source", item, "exclude")
                for item in order:
                    data, _result = self._step(data, "event_source", item, "restore")
                self.assertEqual(
                    sorted(row["id"] for row in data["sensor_manager"]["external_event_sources"]), ["a", "b"]
                )

    def test_purged_sensor_leaves_no_references_for_a_new_sensor_with_its_id(self):
        data = configured()
        data["modes"]["away"].update(excluded_sensors=["door", "x"], allow_open_sensors=["door"])
        data["security"] = {"sos": {"trigger_sources": [
            {"id": "panic", "kind": "managed_sensor", "config": {"managed_sensor_id": "door"}},
            {"id": "other", "kind": "managed_sensor", "config": {"managed_sensor_id": "x"}},
        ]}}
        data["sensor_manager"]["external_event_sources"] = [
            {"id": "linked", "entity_id": "event.linked", "managed_sensor_id": "door", "enabled": True}
        ]
        data, result = self._step(data, "alarm_sensor", "door", "exclude")
        self.assertEqual(result["detached"]["sos_sources"], 1)
        # Excluding can be undone, so the SOS source waits for the sensor.
        self.assertEqual(len(data["security"]["sos"]["trigger_sources"]), 2)
        data, result = self._step(data, "alarm_sensor", "door", "purge")
        self.assertEqual(result["removed"], {"modes": 2, "sos_sources": 1, "event_sources": 1})
        self.assertEqual(data["modes"]["away"]["excluded_sensors"], ["x"])
        self.assertEqual(data["modes"]["away"]["allow_open_sensors"], [])
        self.assertEqual([row["id"] for row in data["security"]["sos"]["trigger_sources"]], ["other"])
        self.assertEqual(data["sensor_manager"]["external_event_sources"], [])

    def test_batch_rejects_duplicate_resource_operations(self):
        data = configured()
        manager = UnifiedLifecycleManager()
        operation = {
            "resource_type": "alarm_sensor", "resource_id": "door",
            "action": "disable", "expected_revision": 1,
        }
        with self.assertRaisesRegex(ValueError, "duplicate_lifecycle_resource_operation"):
            manager.preview(data, [operation, operation], config_revision=4)

    def test_malformed_lifecycle_collections_fail_closed(self):
        for field in ("records", "tombstones", "migration"):
            data = configured()
            data["resource_lifecycle"] = {
                "version": 1,
                "records": {},
                "tombstones": {},
                "migration": {},
            }
            data["resource_lifecycle"][field] = []
            with self.subTest(field=field), self.assertRaisesRegex(
                ValueError, "unsupported_lifecycle_registry_version"
            ):
                ensure_resource_lifecycle(data)

    def test_action_restore_never_overwrites_reused_identity(self):
        data = configured()
        row = next(item for item in build_catalog(data)["resources"] if item["resource_id"] == "lamp")
        excluded = self._apply(data, {
            "resource_type": "action_target", "resource_id": "lamp",
            "action": "exclude", "expected_revision": row["revision"],
        }, 4)
        excluded["device_capability_registry"]["registered_targets"]["lamp"] = {
            "id": "lamp", "name": "Replacement", "entity_id": "switch.replacement", "enabled": False,
        }
        excluded_row = next(item for item in build_catalog(excluded)["resources"] if item["resource_id"] == "lamp")
        manager = UnifiedLifecycleManager()
        with self.assertRaisesRegex(ValueError, "lifecycle_restore_conflict"):
            manager.preview(excluded, [{
                "resource_type": "action_target", "resource_id": "lamp",
                "action": "restore", "expected_revision": excluded_row["revision"],
            }], config_revision=5)
        self.assertEqual(
            excluded["device_capability_registry"]["registered_targets"]["lamp"]["entity_id"],
            "switch.replacement",
        )

    def test_specialized_owners_are_never_in_common_catalog(self):
        data = configured()
        data["esphome_manager"]["devices"]["panel_1"] = {
            "managed_id": "panel_1", "ha_device_id": "ha-panel-1", "enabled": True
        }
        data["credential_identity"]["readers"].append({
            "reader_id": "panel_reader", "name": "Panel reader", "source_type": "esphome",
            "source_binding": {"device_id": "panel_1"}, "enabled": True,
            "lifecycle_state": "active",
        })
        data["rf_bridge"]["paired_sensors"]["rf_door"] = {"name": "RF door"}
        data["sensor_manager"]["sensors"]["rf_door"] = {
            "sensor_id": "rf_door", "sensor_name": "RF door", "origin": "integrated_rf_bridge",
            "enabled": True, "bindings": [{"kind": "rf_bridge_event", "config": {"source": "integrated"}}],
        }
        identities = {row["resource_id"] for row in build_catalog(data)["resources"]}
        self.assertNotIn("panel_reader", identities)
        self.assertNotIn("rf_door", identities)
        self.assertTrue(specialized_parity_report(data)["ok"])

    def test_ha_device_link_resolves_esphome_owner_without_duplicate_managed_id(self):
        data = configured()
        data["esphome_manager"]["devices"]["panel_1"] = {
            "managed_id": "panel_1", "ha_device_id": "ha-panel-1", "enabled": True,
        }
        data["credential_identity"]["readers"].append({
            "reader_id": "derived", "name": "Derived", "source_type": "home_assistant_tag",
            "ha_device_id": "ha-panel-1", "enabled": True,
        })
        identities = {row["resource_id"] for row in build_catalog(data)["resources"]}
        self.assertNotIn("derived", identities)

    def test_specialized_parity_reports_orphans_and_duplicate_derivations(self):
        data = configured()
        data["credential_identity"]["readers"].extend([
            {
                "reader_id": "reader_a", "source_type": "esphome", "enabled": True,
                "source_binding": {"device_id": "missing_panel"},
            },
            {
                "reader_id": "reader_b", "source_type": "esphome", "enabled": True,
                "source_binding": {"device_id": "missing_panel"},
            },
        ])
        data["sensor_manager"]["sensors"]["stale_rf"] = {
            "sensor_id": "stale_rf", "origin": "integrated_rf_bridge", "enabled": True,
        }
        report = specialized_parity_report(data)
        self.assertFalse(report["ok"])
        orphan_ids = {item["resource_id"] for item in report["orphaned_derived_records"]}
        self.assertTrue({"reader_a", "reader_b", "stale_rf"}.issubset(orphan_ids))

    def test_batch_failure_does_not_mutate_source(self):
        data = configured()
        before = copy.deepcopy(data)
        manager = UnifiedLifecycleManager()
        with self.assertRaises((KeyError, ValueError)):
            manager.preview(
                data,
                [
                    {"resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude", "expected_revision": 1},
                    {"resource_type": "action_target", "resource_id": "missing", "action": "exclude", "expected_revision": 1},
                ],
                config_revision=4,
            )
        self.assertEqual(data, before)

    def test_orphaned_excluded_notification_targets_are_dropped_from_catalog(self):
        data = configured()
        data["resource_lifecycle"] = {
            "version": 1,
            "records": {
                "notification_target:notify.sdk_gphone64_x86_64": {
                    "resource_type": "notification_target",
                    "resource_id": "notify.sdk_gphone64_x86_64",
                    "name": "sdk_gphone64_x86_64",
                    "lifecycle_state": "excluded",
                    "enabled": False,
                    "revision": 2,
                }
            },
            "tombstones": {},
            "migration": {"legacy_v1_complete": True},
        }
        catalog = build_catalog(data)
        self.assertFalse(
            any(
                row["resource_id"] == "notify.sdk_gphone64_x86_64"
                for row in catalog["resources"]
            )
        )
        registry = ensure_resource_lifecycle(data)
        self.assertNotIn(
            "notification_target:notify.sdk_gphone64_x86_64",
            registry["records"],
        )

    def test_purge_succeeds_when_excluded_notification_device_is_already_gone(self):
        data = configured()
        data["resource_lifecycle"] = {
            "version": 1,
            "records": {
                "notification_target:leftover_phone": {
                    "resource_type": "notification_target",
                    "resource_id": "leftover_phone",
                    "name": "sdk_gphone64_x86_64",
                    "lifecycle_state": "excluded",
                    "enabled": False,
                    "revision": 3,
                }
            },
            "tombstones": {},
            "migration": {"legacy_v1_complete": True},
        }
        snapshot = self._apply(data, {
            "resource_type": "notification_target",
            "resource_id": "leftover_phone",
            "action": "purge",
            "expected_revision": 3,
        }, 4)
        self.assertNotIn(
            "notification_target:leftover_phone",
            snapshot.get("resource_lifecycle", {}).get("records", {}),
        )


if __name__ == "__main__":
    unittest.main()
