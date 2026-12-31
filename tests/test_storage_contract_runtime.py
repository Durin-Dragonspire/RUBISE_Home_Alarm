from __future__ import annotations

import asyncio
import copy
import importlib.util
import json
import sys
import tempfile
import types
import unittest
from pathlib import Path

from tests.test_setup_wizard_storage import storage_module
import notification_history


FIXTURE = Path(__file__).parent / "fixtures" / "storage_versions" / "live_v1_canonical.json"
LEGACY_FIXTURE = Path(__file__).parent / "fixtures" / "storage_versions" / "live_v0_unversioned.json"


def canonical_value() -> dict:
    return json.loads(FIXTURE.read_text(encoding="utf-8"))


class _Bus:
    def __init__(self):
        self.events = []

    def async_fire(self, event, payload):
        self.events.append((event, copy.deepcopy(payload)))


class _Hass:
    def __init__(self):
        self.bus = _Bus()
        self.config = type("Config", (), {"time_zone": "UTC"})()


class _Store:
    def __init__(self, value):
        self.value = copy.deepcopy(value)
        self.saves = []

    async def async_load(self):
        return copy.deepcopy(self.value)

    async def async_save(self, value):
        self.value = copy.deepcopy(value)
        self.saves.append(copy.deepcopy(value))


def _runtime(value: dict):
    runtime = storage_module.AlarmStorage(_Hass())
    runtime._store = _Store(value)
    return runtime


def _issues(report: dict, kind: str) -> set[tuple[str, str]]:
    return {(item["code"], item["path"]) for item in report[kind]}


class StorageContractRuntimeTests(unittest.TestCase):
    def test_missing_config_with_corruption_evidence_fails_closed(self):
        async def scenario():
            for state in ("quarantined_during_load", "already_quarantined", "empty_document", "orphaned_history"):
                with self.subTest(state=state), tempfile.TemporaryDirectory() as directory:
                    path = Path(directory) / "home_alarm_storage"
                    runtime = _runtime(None)
                    runtime._store.path = str(path)
                    if state == "already_quarantined":
                        path.with_name(path.name + ".corrupt.2026-10-11").touch()
                    elif state == "orphaned_history":
                        (path.parent / "home_alarm_history_storage.previous").touch()
                    else:
                        path.touch()
                    if state == "quarantined_during_load":
                        async def quarantine():
                            path.rename(path.with_name(path.name + ".corrupt.2026-10-11"))
                            return None
                        runtime._store.async_load = quarantine
                    with self.assertRaises(storage_module.UnsupportedStorageSchemaError):
                        await runtime.load()
                    self.assertEqual(runtime._store.saves, [])
        asyncio.run(scenario())

    def test_valid_config_is_not_blocked_by_old_corruption_archive(self):
        async def scenario():
            with tempfile.TemporaryDirectory() as directory:
                path = Path(directory) / "home_alarm_storage"
                path.with_name(path.name + ".corrupt.old").touch()
                runtime = _runtime(canonical_value())
                runtime._store.path = str(path)
                await runtime.load()
                self.assertEqual(runtime.data["users"], canonical_value()["users"])
        asyncio.run(scenario())

    def test_a_browser_event_saved_as_a_device_is_gone_after_a_start(self):
        event = "[object PointerEvent]"

        async def scenario():
            value = canonical_value()
            notifications = value.setdefault("notifications", {})
            notifications.setdefault("devices", {})[event] = {"name": "x", "enabled": True, "target_type": "event_output"}
            notifications.setdefault("groups", {})["family"] = [event]
            notifications.setdefault("rules", {})["alarm_armed"] = {
                "enabled": True, "target": {"groups": [], "devices": [event]}}
            storage_module.ensure_resource_lifecycle(value)
            self.assertIn(event, str(value["resource_lifecycle"]))
            runtime = _runtime(value)
            await runtime.load()
            self.assertNotIn(event, str(runtime.data["notifications"]))
            self.assertNotIn(event, str(runtime.data["resource_lifecycle"]))
            clean = _runtime(canonical_value())
            await clean.load()
            # Nothing is saved just for this. The next change saves it.
            self.assertEqual(len(runtime._store.saves), len(clean._store.saves))
            await clean.async_shutdown()
            await runtime.async_shutdown()
        asyncio.run(scenario())

    def test_config_only_durability_is_not_acknowledged_during_restore(self):
        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            saved = copy.deepcopy(runtime._store.value)
            runtime.begin_system_restore()
            with self.assertRaisesRegex(RuntimeError, "configuration_persistence_deferred"):
                await runtime.record_failed_attempt()
            self.assertEqual(runtime._store.value, saved)
            self.assertTrue(runtime._system_restore_pending_save)
            await runtime.end_system_restore(flush_pending=True)
            self.assertEqual(runtime._store.value["security"], runtime.data["security"])
            await runtime.async_shutdown()
        asyncio.run(scenario())

    def test_unknown_or_malformed_layout_is_not_migrated_as_unsplit_storage(self):
        async def scenario():
            for layout in (None, "corrupt", {}, {"version": 99}, {"version": 2.0}):
                with self.subTest(layout=layout):
                    value = canonical_value()
                    value["_storage_layout"] = layout
                    runtime = _runtime(value)
                    with self.assertRaises(storage_module.UnsupportedStorageSchemaError):
                        await runtime.load()
                    self.assertEqual(runtime._store.saves, [])
                    self.assertEqual(runtime._store.value, value)
        asyncio.run(scenario())

    def test_history_settings_commit_main_and_partition_atomically(self):
        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            history = notification_history.normalize_notification_history_schema(
                runtime.data
            )
            records = history.setdefault("records", [])
            records.append({"id": "delivery-1"})
            previous_generation = runtime._history_generation
            await notification_history.update_notification_history_settings(
                runtime,
                retention_days=5,
            )
            self.assertNotEqual(runtime._history_generation, previous_generation)
            self.assertEqual(
                runtime._store.value["notifications"]["history"][
                    "retention_days"
                ],
                5,
            )
            self.assertNotIn(
                "records",
                runtime._store.value["notifications"]["history"],
            )
            persisted_records = runtime._split_layout.history_store.saved[
                "payload"
            ]["notifications"]["history"]["records"]
            self.assertEqual(
                [record["id"] for record in persisted_records],
                ["delivery-1"],
            )
            self.assertIsNone(
                await runtime._split_layout._generation_store(
                    previous_generation
                ).async_load()
            )

        asyncio.run(scenario())

    def test_cancelled_configuration_save_resolves_durable_outcome(self):
        class BlockingStore(_Store):
            def __init__(self, value):
                super().__init__(value)
                self.started = asyncio.Event()
                self.release = asyncio.Event()

            async def async_save(self, value):
                self.started.set()
                await self.release.wait()
                await super().async_save(value)

        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            blocking = BlockingStore(runtime._store.value)
            runtime._store = blocking
            runtime.data.setdefault("ui", {})["language"] = "pt-PT"
            task = asyncio.create_task(runtime.save(
                emit_config_changed=True,
                changed_domains={"system"},
                operation_id="cancelled-but-committed",
            ))
            await blocking.started.wait()
            task.cancel()
            await asyncio.sleep(0)
            self.assertFalse(task.done())
            blocking.release.set()
            with self.assertRaises(asyncio.CancelledError):
                await task
            self.assertEqual(blocking.value["ui"]["language"], "pt-PT")
            self.assertEqual(
                blocking.value["_panel_sync"]["revision"],
                runtime.data["_panel_sync"]["revision"],
            )

        asyncio.run(scenario())

    def test_failed_generation_activation_keeps_previous_history_loadable(self):
        class FailingStore(_Store):
            async def async_save(self, _value):
                raise OSError("configuration activation failed")

        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            previous_generation = runtime._history_generation
            previous_main = copy.deepcopy(runtime._store.value)
            runtime.data["activity_log"] = {
                "2026-09-09": [{"id": "staged-only"}]
            }
            runtime._store = FailingStore(previous_main)

            with self.assertRaisesRegex(OSError, "activation failed"):
                await runtime._save_system_restore_state(
                    new_history_generation=True,
                    operation="failed_restore_activation",
                )

            self.assertEqual(runtime._history_generation, previous_generation)
            self.assertEqual(
                runtime.data["_storage_layout"]["history_generation"],
                previous_generation,
            )
            restored = _runtime(previous_main)
            loaded = await restored.load()
            self.assertNotEqual(
                loaded.get("activity_log"),
                {"2026-09-09": [{"id": "staged-only"}]},
            )

        asyncio.run(scenario())

    def test_consistent_snapshot_waits_for_configuration_transaction(self):
        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            await runtime._config_transaction_lock.acquire()
            try:
                task = asyncio.create_task(runtime.async_consistent_snapshot())
                await asyncio.sleep(0)
                self.assertFalse(task.done())
                runtime.data.setdefault("ui", {})["language"] = "pt-PT"
            finally:
                runtime._config_transaction_lock.release()
            snapshot = await task
            self.assertEqual(snapshot["ui"]["language"], "pt-PT")

        asyncio.run(scenario())

    def test_configuration_history_outbox_projects_once_and_clears_durably(self):
        async def scenario():
            runtime = _runtime(canonical_value())
            await runtime.load()
            entry = runtime.append_config_audit(
                category="system",
                action="updated",
                target_type="setting",
                target_id="language",
                actor={"ha_user_id": "admin"},
                summary="Language updated",
            )
            await runtime.save(
                emit_config_changed=True,
                changed_domains={"system"},
                operation="outbox_test",
            )
            await runtime._history_projection_task

            self.assertEqual(runtime.data.get("_history_projection_outbox"), [])
            records = [
                item
                for values in runtime.data.get("user_activity_log", {}).values()
                for item in values
                if item.get("correlation_id") == entry["id"]
            ]
            self.assertEqual(len(records), 1)
            self.assertEqual(
                runtime._store.value.get("_history_projection_outbox"), []
            )
            self.assertNotIn("actor", records[0])

        asyncio.run(scenario())

    def test_configuration_commit_does_not_rewrite_history_store(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        persisted_history = copy.deepcopy(runtime._split_layout.history_store.saved)
        history_store = _Store(persisted_history)
        runtime._split_layout.history_store = history_store

        runtime.data.setdefault("ui", {})["language"] = "pt-PT"
        asyncio.run(runtime.save(
            emit_config_changed=True,
            changed_domains={"system"},
            operation="compact_configuration_commit",
        ))

        self.assertEqual(history_store.saves, [])
        self.assertNotIn("activity_log", runtime._store.value)
        self.assertEqual(runtime._store.value["ui"]["language"], "pt-PT")

    def test_pre_split_recovery_payload_reuses_active_history_generation(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        generation = runtime._history_generation
        old_snapshot = canonical_value()
        old_snapshot["activity_log"] = {"2026-09-09": [{"sensor_id": "door"}]}
        runtime.data.clear()
        runtime.data.update(old_snapshot)

        asyncio.run(runtime.save(operation="pre_split_recovery_restore", durable_history=True))

        self.assertEqual(
            runtime._store.value["_storage_layout"]["history_generation"],
            generation,
        )
        self.assertEqual(
            runtime._split_layout.history_store.saved["payload"]["activity_log"],
            old_snapshot["activity_log"],
        )

    def test_background_save_preference_is_removed_idempotently(self):
        async def scenario():
            value = canonical_value()
            value.setdefault("ui", {})["background_saves"] = {
                "enabled": True, "timeout_seconds": 120,
            }
            runtime = _runtime(value)
            await runtime.load()
            self.assertNotIn("background_saves", runtime.data["ui"])
            await runtime.save(operation="migration_test")
            restored = _runtime(copy.deepcopy(runtime._store.value))
            await restored.load()
            self.assertNotIn("background_saves", restored.data["ui"])
        asyncio.run(scenario())

    def test_rf_protocol_numbering_migrates_once_to_native_esphome_ids(self):
        value = canonical_value()
        value["rf_bridge"] = {
            "enabled": True,
            "paired_sensors": {
                "sensor_4": {
                    "signature": ["8714854:0"],
                    "model": {
                        "primary_codes": ["8714854:0"],
                        "anomaly_candidates": {
                            "136169:0": {"code": "136169:0"},
                        },
                    },
                }
            },
            # This reproduces a store that received native v3 traffic before
            # the migration ran. The canonical frame must not become :2.
            "bursts": [{
                "payload": [
                    {"v": "8714854:0", "t": 1},
                    {"v": "8714854:1", "t": 2},
                ]
            }],
        }
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            await asyncio.sleep(0.02)
            await runtime.async_shutdown()

        asyncio.run(run())

        rf_bridge = runtime.data["rf_bridge"]
        self.assertEqual(
            "esphome_one_based_v1", rf_bridge["protocol_numbering"]
        )
        self.assertEqual(
            ["8714854:1"],
            rf_bridge["paired_sensors"]["sensor_4"]["signature"],
        )
        self.assertIn(
            "136169:1",
            rf_bridge["paired_sensors"]["sensor_4"]["model"][
                "anomaly_candidates"
            ],
        )
        self.assertEqual(
            ["8714854:1", "8714854:1"],
            [row["v"] for row in rf_bridge["bursts"][0]["payload"]],
        )
        self.assertEqual(
            "complete",
            rf_bridge["protocol_numbering_migration"]["status"],
        )
        self.assertTrue(runtime._store.saves)

        reloaded = _runtime(runtime._store.value)

        async def reload():
            await reloaded.load()
            await asyncio.sleep(0.02)
            await reloaded.async_shutdown()

        asyncio.run(reload())
        self.assertEqual([], reloaded._store.saves)
        self.assertEqual(
            ["8714854:1"],
            reloaded.data["rf_bridge"]["paired_sensors"]["sensor_4"][
                "signature"
            ],
        )

    def test_unified_lifecycle_schema_rejects_non_object_root(self):
        value = canonical_value()
        value["resource_lifecycle"] = "corrupt"
        report = storage_module.validate_canonical_storage(value).as_dict()
        self.assertIn(
            ("unsupported_lifecycle_registry_version", "resource_lifecycle"),
            _issues(report, "errors"),
        )

    def test_unified_lifecycle_schema_fails_closed_on_unsafe_records(self):
        value = canonical_value()
        value["resource_lifecycle"] = {
            "version": 1,
            "records": {
                "alarm_sensor:door": {
                    "resource_type": "alarm_sensor",
                    "resource_id": "door",
                    "lifecycle_state": "excluded",
                    "enabled": True,
                    "revision": 0,
                    "exclusion_recovery": {"version": 2},
                }
            },
            "tombstones": {},
            "migration": {},
        }
        report = storage_module.validate_canonical_storage(value).as_dict()
        issues = _issues(report, "errors")
        self.assertIn(("unsafe_lifecycle_enablement", "resource_lifecycle.records.alarm_sensor:door.enabled"), issues)
        self.assertIn(("invalid_field_type", "resource_lifecycle.records.alarm_sensor:door.revision"), issues)
        self.assertIn(("unsupported_lifecycle_recovery_version", "resource_lifecycle.records.alarm_sensor:door.exclusion_recovery.version"), issues)

    def test_specialized_excluded_esphome_device_must_be_disabled(self):
        value = canonical_value()
        value["esphome_manager"] = {
            "devices": {},
            "excluded_devices": {"node": {"managed_id": "node", "enabled": True}},
            "suppression_tombstones": {},
        }
        report = storage_module.validate_canonical_storage(value).as_dict()
        self.assertIn(
            ("unsafe_lifecycle_enablement", "esphome_manager.excluded_devices.node.enabled"),
            _issues(report, "errors"),
        )

    def test_current_schema_runtime_authority_booleans_fail_closed_and_persist(self):
        value = canonical_value()
        value["config_lock"] = {"enabled": "false"}
        value["notifications"]["enabled"] = "false"
        value["notifications"]["devices"]["test_phone"]["enabled"] = "false"
        value["mqtt"] = {
            "enabled": "false",
            "commands": {
                "enabled": "false",
                "require_code": "false",
                "allow_disarm_without_code": "false",
            },
        }
        value["rf_bridge"] = {
            "enabled": "false",
            "create_binary_sensors": "false",
            "settings": {"pairing_safety_window_enabled": "false"},
        }
        value["esphome_manager"] = {
            "devices": {
                "reader": {
                    "managed_id": "reader",
                    "enabled": "false",
                }
            }
        }
        value["sensor_manager"]["sensors"]["front_contact"]["enabled"] = "false"
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            await asyncio.sleep(0.02)
            await runtime.async_shutdown()

        asyncio.run(run())

        self.assertIs(runtime.data["config_lock"]["enabled"], True)
        self.assertIs(runtime.data["notifications"]["enabled"], False)
        self.assertIs(
            runtime.data["notifications"]["devices"]["test_phone"]["enabled"],
            False,
        )
        self.assertIs(runtime.data["mqtt"]["enabled"], False)
        self.assertIs(runtime.data["mqtt"]["commands"]["enabled"], False)
        self.assertIs(runtime.data["mqtt"]["commands"]["require_code"], True)
        self.assertIs(
            runtime.data["mqtt"]["commands"]["allow_disarm_without_code"],
            False,
        )
        self.assertIs(runtime.data["rf_bridge"]["enabled"], False)
        self.assertIs(runtime.data["rf_bridge"]["create_binary_sensors"], False)
        self.assertIs(
            runtime.data["rf_bridge"]["settings"]["pairing_safety_window_enabled"],
            True,
        )
        self.assertIs(
            runtime.data["esphome_manager"]["devices"]["reader"]["enabled"],
            False,
        )
        self.assertIs(
            runtime.data["sensor_manager"]["sensors"]["front_contact"]["enabled"],
            False,
        )
        self.assertTrue(runtime._store.saves)
        self.assertEqual(
            runtime._store.saves[-1]["mqtt"]["commands"]["require_code"],
            True,
        )

    def test_runtime_getters_repair_late_malformed_bridge_flags(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        runtime.data["mqtt"] = {
            "enabled": "false",
            "commands": {"enabled": "false", "require_code": "false"},
        }
        runtime.data["rf_bridge"] = {
            "enabled": "false",
            "settings": {"pairing_safety_window_enabled": "false"},
        }
        runtime.data["esphome_manager"] = {
            "devices": {"reader": {"enabled": "false"}}
        }

        mqtt = runtime.get_mqtt()
        rf_bridge = runtime.get_rf_bridge()
        esphome = runtime.get_esphome_manager()

        self.assertIs(mqtt["enabled"], False)
        self.assertIs(mqtt["commands"]["enabled"], False)
        self.assertIs(mqtt["commands"]["require_code"], True)
        self.assertIs(rf_bridge["enabled"], False)
        self.assertIs(rf_bridge["settings"]["pairing_safety_window_enabled"], True)
        self.assertIs(esphome["devices"]["reader"]["enabled"], False)
        asyncio.run(runtime.async_shutdown())

    def test_retired_external_rf_ingress_setting_is_removed(self):
        value = canonical_value()
        value.setdefault("rf_bridge", {})[
            "consume_external_rf_bridge_events"
        ] = True
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            startup_save_count = len(runtime._store.saves)
            await runtime.save(operation="retired_rf_ingress_migration_test")
            await runtime.async_shutdown()
            return startup_save_count

        startup_save_count = asyncio.run(run())

        self.assertNotIn(
            "consume_external_rf_bridge_events",
            runtime.data["rf_bridge"],
        )
        # Canonical startup is deliberately write-free. The normalized
        # in-memory store is what the next ordinary save persists.
        self.assertEqual(1, startup_save_count)
        self.assertTrue(runtime._store.saves)
        self.assertNotIn(
            "consume_external_rf_bridge_events",
            runtime._store.saves[-1]["rf_bridge"],
        )

    def test_nested_only_canonical_boolean_repair_is_persisted(self):
        value = canonical_value()
        value["notifications"].setdefault("actionable", {})["confirmations"] = {
            "also_notify_original_targets": "true",
        }
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            await asyncio.sleep(0.02)
            await runtime.async_shutdown()

        asyncio.run(run())

        self.assertFalse(
            runtime.data["notifications"]["actionable"]["confirmations"]
            ["also_notify_original_targets"]
        )
        self.assertTrue(runtime._store.saves)
        self.assertFalse(
            runtime._store.saves[-1]["notifications"]["actionable"]
            ["confirmations"]["also_notify_original_targets"]
        )

    def test_temporary_access_schema_rejects_truthy_strings(self):
        value = canonical_value()
        value["users"][0]["temporary_access"] = {
            "enabled": "false",
            "notify_on_start": "false",
        }

        report = storage_module.validate_canonical_storage(value)

        issues = _issues(report.as_dict(), "errors")
        self.assertIn(
            ("invalid_field_type", "users.0.temporary_access.enabled"),
            issues,
        )
        self.assertIn(
            ("invalid_field_type", "users.0.temporary_access.notify_on_start"),
            issues,
        )

    def test_malformed_legacy_temporary_access_becomes_expired(self):
        value = json.loads(LEGACY_FIXTURE.read_text(encoding="utf-8"))
        value["users"][0]["temporary_access"] = {"enabled": "false"}
        runtime = _runtime(value)
        runtime._legacy_storage_bridge._live_store = runtime._store
        runtime._legacy_storage_bridge._recovery_store = _Store(None)

        async def run():
            await runtime.load()
            await runtime.async_shutdown()

        asyncio.run(run())

        access = runtime.data["users"][0]["temporary_access"]
        self.assertIs(access["enabled"], True)
        self.assertEqual(access["ends_at"], "1970-01-01T00:00:00+00:00")
        self.assertEqual(
            runtime.evaluate_user_access_window(runtime.data["users"][0])["status"],
            "expired",
        )

    def test_action_target_mutation_rejects_truthy_boolean_strings(self):
        runtime = _runtime(canonical_value())

        async def run():
            await runtime.load()
            with self.assertRaisesRegex(ValueError, "enabled_must_be_boolean"):
                runtime.upsert_registered_action_target({
                    "id": "unsafe_target",
                    "entity_id": "light.hall",
                    "enabled": "false",
                })
            with self.assertRaisesRegex(
                ValueError, "default_parameters_must_be_object"
            ):
                runtime.upsert_registered_action_target({
                    "id": "unsafe_params",
                    "entity_id": "light.hall",
                    "default_parameters": "{}",
                })
            target = runtime.upsert_registered_action_target({
                "id": "disabled_target",
                "entity_id": "light.hall",
                "enabled": False,
            })
            self.assertFalse(target["enabled"])
            await runtime.async_shutdown()

        asyncio.run(run())

    def test_legacy_schedule_timezone_overrides_follow_home_assistant(self):
        value = canonical_value()
        recipes = value["sensor_manager"]["recipes"]
        recipes["vacation_schedules"] = [{"id": "vac", "timezone": "America/New_York"}]
        recipes["action_schedules"] = [{"id": "action", "timezone": "Asia/Tokyo"}]
        recipes["alarm_schedules"] = [{
            "id": "alarm",
            "name": "Alarm",
            "enabled": False,
            "action": "arm_home",
            "time": "22:00",
            "days": ["mon"],
            "timezone": "Europe/London",
        }]
        recipes["smart_arm_triggers"] = {
            "enabled": True,
            "rules": [{"id": "rule", "schedule": {"mode": "always", "timezone": "UTC"}}],
            "runtime": {"pending": None},
        }
        value["notifications"].setdefault("sensor_alerts", {})["rules"] = [{
            "id": "alert",
            "schedule": {"mode": "always", "timezone": "America/Chicago", "windows": []},
        }]
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            await asyncio.sleep(0.02)
            await runtime.async_shutdown()

        asyncio.run(run())

        migrated = runtime.data["sensor_manager"]["recipes"]
        self.assertNotIn("timezone", migrated["vacation_schedules"][0])
        self.assertNotIn("timezone", migrated["action_schedules"][0])
        self.assertEqual(migrated["alarm_schedules"][0]["timezone"], "")
        self.assertEqual(migrated["smart_arm_triggers"]["rules"][0]["schedule"]["timezone"], "")
        self.assertEqual(
            runtime.data["notifications"]["sensor_alerts"]["rules"][0]["schedule"]["timezone"],
            "",
        )
        self.assertTrue(runtime._store.saves)
        persisted = runtime._store.saves[-1]
        self.assertNotIn(
            "timezone",
            persisted["sensor_manager"]["recipes"]["vacation_schedules"][0],
        )

    def test_canonical_alarm_schedule_pin_migrates_before_validation(self):
        value = canonical_value()
        recipes = value["sensor_manager"]["recipes"]
        recipes["alarm_schedules"] = [{
            "id": "legacy_alarm_schedule",
            "name": "Legacy alarm schedule",
            "enabled": True,
            "action": "arm_away",
            "time": "22:00",
            "days": ["mon"],
            "pin": "do-not-retain",
            "pin_policy": "always_require_pin",
        }]
        runtime = _runtime(value)

        async def run():
            await runtime.load()
            await asyncio.sleep(0.02)
            await runtime.async_shutdown()

        asyncio.run(run())
        migrated = runtime.data["sensor_manager"]["recipes"]["alarm_schedules"][0]
        self.assertNotIn("pin", migrated)
        self.assertNotIn("pin_policy", migrated)
        self.assertFalse(migrated["enabled"])
        self.assertEqual(migrated["authorization"]["status"], "revoked")
        self.assertEqual(
            migrated["authorization"]["revoked_reason"],
            "legacy_pin_migration_review_required",
        )
        self.assertTrue(runtime._store.saves)
        persisted = runtime._store.saves[-1]["sensor_manager"]["recipes"]["alarm_schedules"][0]
        self.assertNotIn("pin", persisted)
        self.assertNotIn("pin_policy", persisted)

    def test_canonical_load_failure_identifies_safe_validation_paths(self):
        value = canonical_value()
        value["state"] = "arming_broken"
        runtime = _runtime(value)
        with self.assertRaises(storage_module.UnsupportedStorageSchemaError) as caught:
            asyncio.run(runtime.load())
        message = str(caught.exception)
        self.assertIn("unknown_enum@state", message)
        self.assertNotIn("arming_broken", message)

    def test_security_audit_streams_have_hard_cardinality_bounds(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        timestamp = "2026-06-03T12:00:00+00:00"
        credential_total = storage_module._MAX_CREDENTIAL_AUDIT_ENTRIES + 25
        sos_total = storage_module._MAX_SOS_AUDIT_ENTRIES + 25
        runtime.data["credential_audit_log"] = [
            {"ts": timestamp, "sequence": index}
            for index in range(credential_total)
        ]
        runtime.data["sos_audit_log"] = [
            {"ts": timestamp, "sequence": index}
            for index in range(sos_total)
        ]

        runtime._prune_credential_audit()
        runtime._prune_sos_audit()

        self.assertEqual(
            len(runtime.data["credential_audit_log"]),
            min(
                storage_module._MAX_CREDENTIAL_AUDIT_ENTRIES,
                runtime.credential_activity_max_records(),
            ),
        )
        self.assertEqual(
            len(runtime.data["sos_audit_log"]),
            storage_module._MAX_SOS_AUDIT_ENTRIES,
        )
        self.assertEqual(runtime.data["credential_audit_log"][-1]["sequence"], credential_total - 1)
        self.assertEqual(runtime.data["sos_audit_log"][-1]["sequence"], sos_total - 1)

    def test_legacy_naive_security_timestamps_are_compared_as_utc(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        runtime.data.setdefault("security", {})["lock_until"] = "2099-01-01T00:00:00"
        self.assertTrue(runtime.get_lockout_state()["locked"])

        runtime.data.setdefault("sensor_manager", {})["recent_sensor_deletions"] = [{
            "sensor_id": "legacy_sensor",
            "expires_at": "2099-01-01T00:00:00",
        }]
        self.assertTrue(runtime.was_sensor_recently_deleted("legacy_sensor"))

    def test_runtime_normalization_preserves_canonical_mapping_identity(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        root = runtime.data
        notifications = runtime.data["notifications"]
        original_prepare = storage_module.prepare_live_storage

        def normalized_copy(value):
            normalized = copy.deepcopy(value)
            normalized["notifications"]["identity_probe"] = True
            return normalized, ["notifications.identity_probe"], original_prepare(normalized)[2]

        storage_module.prepare_live_storage = normalized_copy
        try:
            runtime.validate_live_storage()
            self.assertIs(runtime.data, root)
            self.assertIs(runtime.data["notifications"], notifications)
            self.assertTrue(notifications["identity_probe"])

            notifications.pop("identity_probe")
            asyncio.run(runtime.save(operation="identity_probe"))
            self.assertIs(runtime.data, root)
            self.assertIs(runtime.data["notifications"], notifications)
            self.assertTrue(notifications["identity_probe"])
        finally:
            storage_module.prepare_live_storage = original_prepare

    def test_config_lock_password_has_a_pre_hash_size_limit(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        before = copy.deepcopy(runtime.get_config_lock())
        with self.assertRaisesRegex(ValueError, "config_lock_password_too_long"):
            runtime.set_config_lock_password("x" * 257)
        self.assertEqual(runtime.get_config_lock(), before)

    def test_daily_history_caps_apply_even_when_retention_is_unlimited(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        day = "2026-08-01"
        runtime.data["activity_log"] = {day: [{"id": value} for value in range(5)]}
        runtime.data["user_activity_log"] = {day: [{"id": value} for value in range(5)]}
        old_activity = storage_module._MAX_ACTIVITY_EVENTS_PER_DAY
        old_user = storage_module._MAX_USER_ACTIVITY_EVENTS_PER_DAY
        storage_module._MAX_ACTIVITY_EVENTS_PER_DAY = 3
        storage_module._MAX_USER_ACTIVITY_EVENTS_PER_DAY = 2
        try:
            runtime._prune_activity()
            runtime._prune_user_activity()
        finally:
            storage_module._MAX_ACTIVITY_EVENTS_PER_DAY = old_activity
            storage_module._MAX_USER_ACTIVITY_EVENTS_PER_DAY = old_user
        self.assertEqual([row["id"] for row in runtime.data["activity_log"][day]], [2, 3, 4])
        self.assertEqual([row["id"] for row in runtime.data["user_activity_log"][day]], [3, 4])
        maintenance = runtime.data["history"]["maintenance"]
        self.assertEqual(maintenance["sensor_activity_events_dropped"], 2)
        self.assertEqual(maintenance["user_activity_events_dropped"], 3)

    def test_unknown_sensor_stats_stop_at_the_cardinality_limit(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        runtime.data["sensor_stats"] = {}
        runtime.data.setdefault("sensor_manager", {})["sensors"] = {}
        old_limit = storage_module._MAX_SENSOR_STATS_ENTRIES
        storage_module._MAX_SENSOR_STATS_ENTRIES = 1
        try:
            runtime.update_sensor_stats("first", storage_module.utcnow(), "First", "pir")
            result = runtime.update_sensor_stats("second", storage_module.utcnow(), "Second", "pir")
        finally:
            storage_module._MAX_SENSOR_STATS_ENTRIES = old_limit
        self.assertFalse(result)
        self.assertEqual(set(runtime.data["sensor_stats"]), {"first"})

    def test_short_credential_values_are_never_returned_in_full(self):
        self.assertEqual(storage_module._mask_rfid_uid("A1"), "••")
        self.assertEqual(storage_module._mask_rfid_uid("A1B2"), "•••2")
        self.assertEqual(storage_module._mask_credential_value("123456"), "••••56")
        self.assertEqual(storage_module.redact_credential_mask("1234"), "••34")
        self.assertEqual(storage_module.redact_credential_mask("ABC****XYZ"), "ABC****XYZ")

    def test_storage_writes_are_serialized(self):
        class ConcurrentStore(_Store):
            def __init__(self, value):
                super().__init__(value)
                self.active = 0
                self.max_active = 0

            async def async_save(self, value):
                self.active += 1
                self.max_active = max(self.max_active, self.active)
                try:
                    await asyncio.sleep(0.01)
                    await super().async_save(value)
                finally:
                    self.active -= 1

        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            runtime._store = ConcurrentStore(runtime.data)
            await asyncio.gather(*(
                runtime.save(operation=f"concurrent_{index}")
                for index in range(6)
            ))
            return runtime._store

        store = asyncio.run(run())
        self.assertEqual(store.max_active, 1)
        self.assertEqual(len(store.saves), 6)

    def test_restore_window_flushes_coalesced_runtime_changes(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            store = _Store(runtime.data)
            runtime._store = store
            runtime.begin_system_restore()
            runtime.data["state"] = "armed_home"
            await runtime.save(operation="runtime_during_restore")
            self.assertEqual(store.saves, [])
            await runtime.end_system_restore(flush_pending=True)
            return store

        store = asyncio.run(run())
        self.assertEqual(len(store.saves), 1)
        self.assertEqual(store.value["state"], "armed_home")

    def test_shutdown_drains_pending_background_state_write(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            store = _Store(runtime.data)
            runtime._store = store
            runtime.data["state"] = "armed_home"
            runtime.schedule_save(
                operation="alarm_state_before_reload",
                delay_seconds=60,
            )
            await asyncio.sleep(0)
            await runtime.async_shutdown()
            return runtime, store

        runtime, store = asyncio.run(run())
        self.assertEqual(len(store.saves), 1)
        self.assertEqual(store.value["state"], "armed_home")
        self.assertIsNone(runtime._scheduled_save_task)

    def test_cancelled_shutdown_cancels_owned_background_writer(self):
        class BlockingStore(_Store):
            def __init__(self, value):
                super().__init__(value)
                self.started = asyncio.Event()
                self.cancelled = False

            async def async_save(self, value):
                if self.cancelled:
                    await super().async_save(value)
                    return
                self.started.set()
                try:
                    await asyncio.Event().wait()
                except asyncio.CancelledError:
                    self.cancelled = True
                    raise

        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            store = BlockingStore(runtime.data)
            runtime._store = store
            runtime.schedule_save(operation="cancelled_shutdown", delay_seconds=0)
            await store.started.wait()
            shutdown = asyncio.create_task(runtime.async_shutdown())
            await asyncio.sleep(0)
            shutdown.cancel()
            with self.assertRaises(asyncio.CancelledError):
                await shutdown
            await asyncio.sleep(0)
            return runtime, store

        runtime, store = asyncio.run(run())
        self.assertTrue(store.cancelled)
        self.assertIsNone(runtime._scheduled_save_task)

    def test_transient_background_save_failure_is_retried(self):
        class FlakyStore(_Store):
            def __init__(self, value):
                super().__init__(value)
                self.attempts = 0

            async def async_save(self, value):
                self.attempts += 1
                if self.attempts == 1:
                    raise OSError("temporary disk failure")
                await super().async_save(value)

        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            store = FlakyStore(runtime.data)
            runtime._store = store
            runtime.data["state"] = "armed_home"
            runtime.schedule_save(
                operation="transient_retry",
                delay_seconds=0,
                notification_feed_invalidations={"notifications"},
            )
            for _ in range(100):
                if store.attempts >= 1:
                    runtime._scheduled_save_wakeup.set()
                if store.saves:
                    break
                await asyncio.sleep(0.01)
            await runtime.async_shutdown()
            return runtime, store

        runtime, store = asyncio.run(run())
        self.assertEqual(store.attempts, 2)
        self.assertEqual(store.value["state"], "armed_home")
        self.assertEqual(
            runtime._hass.bus.events,
            [
                (
                    "home_alarm_notification_history_invalidated",
                    {"feeds": ["notifications"]},
                )
            ],
        )

    def test_mixed_config_and_runtime_batch_persists_history(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            runtime._store = _Store(runtime._store.value)
            before_revision = int(runtime.get_panel_sync_state()["revision"])
            entry = {
                "ts": "2026-09-14T12:00:00+00:00",
                "sensor_id": "mixed-batch-sensor",
                "event": "motion",
            }
            runtime.data.setdefault("activity_log", {}).setdefault(
                "2026-09-14", []
            ).append(entry)

            runtime.schedule_save(
                emit_config_changed=True,
                changed_domains={"notifications"},
                operation="mobile_metadata_changed",
                delay_seconds=0,
            )
            runtime.schedule_save(
                emit_config_changed=False,
                changed_domains={"history"},
                operation="sensor_activity",
                delay_seconds=0,
            )
            task = runtime._scheduled_save_task
            await task
            await runtime.flush_history("mixed_batch_test")
            persisted = runtime._split_layout.history_store.saved["payload"]
            return runtime, before_revision, persisted

        runtime, before_revision, persisted = asyncio.run(run())
        self.assertEqual(
            runtime.data["_panel_sync"]["revision"], before_revision + 1
        )
        self.assertEqual(
            persisted["activity_log"]["2026-09-14"][-1]["sensor_id"],
            "mixed-batch-sensor",
        )
        self.assertFalse(runtime.storage_write_health()["history_save_pending"])

    def test_history_waiting_for_config_lock_remains_observable_and_flushes(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            await runtime._config_transaction_lock.acquire()
            runtime.data.setdefault("activity_log", {}).setdefault(
                "2026-09-14", []
            ).append({
                "ts": "2026-09-14T12:30:00+00:00",
                "sensor_id": "lock-wait-sensor",
                "event": "motion",
            })
            runtime.schedule_save(
                emit_config_changed=False,
                changed_domains={"history"},
                operation="history_waiting_for_config",
                delay_seconds=0,
            )
            task = runtime._scheduled_save_task
            await asyncio.sleep(0)
            await asyncio.sleep(0)
            self.assertTrue(
                runtime.storage_write_health()["history_save_pending"]
            )
            runtime._config_transaction_lock.release()
            await task
            await runtime.flush_history("config_lock_test")
            return runtime

        runtime = asyncio.run(run())
        persisted = runtime._split_layout.history_store.saved["payload"]
        self.assertEqual(
            persisted["activity_log"]["2026-09-14"][-1]["sensor_id"],
            "lock-wait-sensor",
        )
        self.assertFalse(runtime.storage_write_health()["history_save_pending"])
    def test_mixed_batch_history_retry_does_not_repeat_config_revision(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            attempts = []

            async def flaky_save(
                *, emit_config_changed=False, changed_domains=None, operation="save",
                **_kwargs,
            ):
                attempts.append({
                    "emit_config_changed": emit_config_changed,
                    "changed_domains": set(changed_domains or ()),
                    "operation": operation,
                })
                if len(attempts) == 2:
                    raise OSError("history write failed")

            runtime.save = flaky_save
            runtime.schedule_save(
                emit_config_changed=True,
                changed_domains={"notifications"},
                operation="mixed_retry",
                delay_seconds=0,
            )
            runtime.schedule_save(
                emit_config_changed=False,
                changed_domains={"history"},
                operation="mixed_retry_history",
                delay_seconds=0,
            )
            for _ in range(100):
                if len(attempts) >= 2:
                    runtime._scheduled_save_wakeup.set()
                if len(attempts) >= 3:
                    break
                await asyncio.sleep(0.01)
            await runtime.async_shutdown()
            return attempts

        attempts = asyncio.run(run())
        self.assertEqual(
            [attempt["emit_config_changed"] for attempt in attempts],
            [True],
        )
        # History is now committed by its own runner, not a second save().
        self.assertEqual(attempts[-1]["changed_domains"], {"notifications", "history"})
    def test_mixed_first_sensor_commit_activates_history_generation_atomically(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            previous_generation = runtime._history_generation
            runtime.data.setdefault("activity_log", {}).setdefault(
                "2026-09-14", []
            ).append({"sensor_id": "first-sensor", "event": "motion"})
            runtime.data.setdefault("sensor_manager", {}).setdefault(
                "sensors", {}
            )["first-sensor"] = {"id": "first-sensor", "enabled": True}
            runtime.schedule_save(
                emit_config_changed=True,
                changed_domains={"sensors", "history"},
                operation="first_sensor_discovery",
                delay_seconds=0,
                new_history_generation=True,
            )
            await runtime._scheduled_save_task
            return runtime, previous_generation

        runtime, previous_generation = asyncio.run(run())
        self.assertNotEqual(runtime._history_generation, previous_generation)
        self.assertEqual(
            runtime._store.value["_storage_layout"]["history_generation"],
            runtime._history_generation,
        )
        self.assertIn(
            "first-sensor", runtime._store.value["sensor_manager"]["sensors"]
        )
        persisted = runtime._split_layout.history_store.saved["payload"]
        self.assertEqual(
            persisted["activity_log"]["2026-09-14"][-1]["sensor_id"],
            "first-sensor",
        )
    def test_restore_defers_runtime_history_and_flushes_after_activation(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            runtime.data.setdefault("activity_log", {}).setdefault(
                "2026-09-14", []
            ).append({"sensor_id": "during-restore", "event": "motion"})
            runtime.begin_system_restore()
            result = await runtime.save(
                emit_config_changed=False,
                changed_domains={"history"},
                operation="runtime_during_restore",
            )
            self.assertIsNone(result)
            self.assertTrue(runtime._system_restore_pending_history)
            await runtime.end_system_restore(flush_pending=True)
            return runtime._split_layout.history_store.saved["payload"]

        persisted = asyncio.run(run())
        self.assertEqual(
            persisted["activity_log"]["2026-09-14"][-1]["sensor_id"],
            "during-restore",
        )

    def test_restore_rejects_configuration_save_without_false_acknowledgment(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            runtime.begin_system_restore()
            with self.assertRaisesRegex(
                RuntimeError, "configuration_write_during_system_restore"
            ):
                await runtime.save(
                    emit_config_changed=True,
                    changed_domains={"users"},
                    operation="config_during_restore",
                )
            await runtime.end_system_restore(flush_pending=False)

        asyncio.run(run())
    def test_schema_blocked_background_save_preserves_notification_intent(self):
        async def run():
            runtime = _runtime(canonical_value())
            await runtime.load()
            attempts = []

            async def flaky_save(
                *, emit_config_changed=False, changed_domains=None,
                operation="save", new_history_generation=False, include_history=True
            ):
                attempts.append({
                    "emit_config_changed": emit_config_changed,
                    "changed_domains": set(changed_domains or ()),
                    "operation": operation,
                })
                if len(attempts) == 1:
                    raise storage_module.UnsupportedStorageSchemaError("schema blocked")

            runtime.save = flaky_save
            runtime.storage_write_health = lambda: {"next_retry_seconds": 60.0}
            runtime.schedule_save(
                emit_config_changed=True,
                changed_domains={"notifications", "users"},
                operation="schema_retry",
                delay_seconds=0,
            )
            for _ in range(100):
                if attempts:
                    runtime._scheduled_save_wakeup.set()
                if len(attempts) >= 2:
                    break
                await asyncio.sleep(0.01)
            await runtime.async_shutdown()
            return attempts

        attempts = asyncio.run(run())
        self.assertEqual(len(attempts), 2)
        self.assertTrue(attempts[1]["emit_config_changed"])
        self.assertEqual(attempts[1]["changed_domains"], {"notifications", "users"})
        self.assertEqual(attempts[1]["operation"], "schema_retry")

    def test_missing_legacy_defaults_do_not_alias_global_defaults(self):
        rf_package_name = f"{storage_module.__package__}.rf_bridge"
        if rf_package_name not in sys.modules:
            rf_package = types.ModuleType(rf_package_name)
            rf_package.__path__ = [str((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
            sys.modules[rf_package_name] = rf_package
            const_name = f"{rf_package_name}.const"
            spec = importlib.util.spec_from_file_location(
                const_name, (Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "const.py"
            )
            module = importlib.util.module_from_spec(spec)
            sys.modules[const_name] = module
            assert spec.loader is not None
            spec.loader.exec_module(module)
        legacy = json.loads(LEGACY_FIXTURE.read_text(encoding="utf-8"))
        mutable_key = next(
            key for key, value in storage_module.DEFAULT_STORAGE.items()
            if key not in legacy and isinstance(value, (dict, list))
        )
        expected_default = copy.deepcopy(storage_module.DEFAULT_STORAGE[mutable_key])
        runtime = _runtime(legacy)
        runtime._legacy_storage_bridge._live_store = runtime._store
        runtime._legacy_storage_bridge._recovery_store = _Store(None)

        asyncio.run(runtime.load())
        if isinstance(runtime.data[mutable_key], dict):
            runtime.data[mutable_key]["__audit_probe__"] = True
        else:
            runtime.data[mutable_key].append("__audit_probe__")

        self.assertEqual(storage_module.DEFAULT_STORAGE[mutable_key], expected_default)

    def test_first_install_commits_only_the_config_flow_admin_pin_hash(self):
        rf_package_name = f"{storage_module.__package__}.rf_bridge"
        if rf_package_name not in sys.modules:
            rf_package = types.ModuleType(rf_package_name)
            rf_package.__path__ = [str((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
            sys.modules[rf_package_name] = rf_package
            const_name = f"{rf_package_name}.const"
            spec = importlib.util.spec_from_file_location(
                const_name, (Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "const.py"
            )
            module = importlib.util.module_from_spec(spec)
            sys.modules[const_name] = module
            assert spec.loader is not None
            spec.loader.exec_module(module)
        selected_hash = storage_module.hash_pin("246810")
        runtime = storage_module.AlarmStorage(
            _Hass(), initial_admin_pin_hash=selected_hash
        )
        runtime._store = _Store(None)

        with tempfile.TemporaryDirectory() as directory:
            runtime._store.path = str(Path(directory) / "home_alarm_storage")
            loaded = asyncio.run(runtime.load())

        self.assertEqual(len(runtime._store.saves), 1)
        self.assertEqual(loaded["users"][0]["pin_hash"], selected_hash)
        self.assertTrue(storage_module.verify_pin("246810", loaded["users"][0]["pin_hash"]))
        self.assertFalse(storage_module.verify_pin("1234", loaded["users"][0]["pin_hash"]))
        self.assertNotIn("246810", repr(runtime._store.saves[0]))
        self.assertEqual(loaded["ui"]["language"], "en")

    def test_first_install_opens_in_home_assistants_language(self):
        for language, expected in {
            "pt": "pt-PT", "pt-BR": "pt-BR", "es-419": "es", "de-CH": "de", "en-GB": "en",
            "ar": "en", "": "en", None: "en",
        }.items():
            with self.subTest(language=language), tempfile.TemporaryDirectory() as directory:
                hass = _Hass()
                hass.config = types.SimpleNamespace(
                    language=language, path=lambda *parts: str(Path(directory, *parts))
                )
                runtime = storage_module.AlarmStorage(hass)
                runtime._store = _Store(None)
                runtime._store.path = str(Path(directory) / "home_alarm_storage")
                self.assertEqual(asyncio.run(runtime.load())["ui"]["language"], expected)

    def test_versioned_pin_hash_verifies_and_legacy_pbkdf2_upgrades_once(self):
        current = storage_module.hash_pin("246810")
        self.assertTrue(current.startswith("pbkdf2_sha256$260000$"))
        self.assertTrue(storage_module.verify_pin("246810", current))
        self.assertFalse(storage_module.pin_hash_needs_upgrade(current))

        import hashlib
        salt = bytes.fromhex("00112233445566778899aabbccddeeff")
        legacy = f"{salt.hex()}:{hashlib.pbkdf2_hmac('sha256', b'246810', salt, 100_000).hex()}"
        self.assertTrue(storage_module.verify_pin("246810", legacy))
        self.assertTrue(storage_module.pin_hash_needs_upgrade(legacy))

    def test_supported_v0_runs_the_real_migration_and_verified_bridge(self):
        rf_package_name = f"{storage_module.__package__}.rf_bridge"
        if rf_package_name not in sys.modules:
            rf_package = types.ModuleType(rf_package_name)
            rf_package.__path__ = [str((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
            sys.modules[rf_package_name] = rf_package
            const_name = f"{rf_package_name}.const"
            spec = importlib.util.spec_from_file_location(
                const_name,
                (Path(__file__).parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "const.py",
            )
            module = importlib.util.module_from_spec(spec)
            sys.modules[const_name] = module
            assert spec.loader is not None
            spec.loader.exec_module(module)
        legacy = json.loads(LEGACY_FIXTURE.read_text(encoding="utf-8"))
        runtime = _runtime(legacy)
        recovery = _Store(None)
        runtime._legacy_storage_bridge._live_store = runtime._store
        runtime._legacy_storage_bridge._recovery_store = recovery

        loaded = asyncio.run(runtime.load())

        self.assertEqual(loaded["schema_version"], 1)
        self.assertTrue(runtime._storage_validation_report.valid)
        self.assertEqual(len(runtime._store.saves), 2)
        self.assertEqual(len(recovery.saves), 1)
        self.assertEqual(recovery.value["snapshots"][0]["data"], legacy)
        self.assertEqual(
            loaded["notifications"]["groups"]["household"],
            ["test_phone"],
        )
        self.assertEqual(
            loaded["modes"]["armed_home"]["zones"]["perimeter"],
            True,
        )

    def test_startup_health_and_save_accept_the_same_dangling_reference_warnings(self):
        value = canonical_value()
        value["zones"]["perimeter"]["sensors"] = ["missing_sensor"]
        value["notifications"]["groups"] = {"household": ["missing_phone"]}
        runtime = _runtime(value)

        asyncio.run(runtime.load())
        startup_saves = len(runtime._store.saves)
        startup_report = runtime._storage_validation_report.as_dict()
        self.assertTrue(startup_report["valid"])
        self.assertEqual(startup_saves, 1)

        health = runtime.validate_live_storage()
        self.assertTrue(health["validation"]["valid"])
        self.assertEqual(
            _issues(startup_report, "warnings"),
            _issues(health["validation"], "warnings"),
        )

        asyncio.run(runtime.save(operation="contract_test"))
        save_report = runtime._storage_validation_report.as_dict()
        self.assertEqual(len(runtime._store.saves), startup_saves + 1)
        self.assertEqual(
            _issues(health["validation"], "warnings"),
            _issues(save_report, "warnings"),
        )

    def test_health_invalid_means_unchanged_save_is_rejected_with_same_paths(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        startup_saves = len(runtime._store.saves)
        runtime.data["state"] = "arming_broken"

        health = runtime.validate_live_storage()
        self.assertFalse(health["validation"]["valid"])
        with self.assertRaises(storage_module.UnsupportedStorageSchemaError):
            asyncio.run(runtime.save(operation="invalid_state_test"))

        save_report = runtime._storage_validation_report.as_dict()
        self.assertEqual(len(runtime._store.saves), startup_saves)
        self.assertEqual(
            _issues(health["validation"], "errors"),
            _issues(save_report, "errors"),
        )

        runtime.data["state"] = "disarmed"
        self.assertTrue(runtime.validate_live_storage()["validation"]["valid"])
        asyncio.run(runtime.save(operation="repaired_state_test"))
        self.assertEqual(len(runtime._store.saves), startup_saves + 1)

    def test_save_does_not_silently_restamp_a_missing_schema_marker(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        startup_saves = len(runtime._store.saves)
        runtime.data.pop("schema_version")

        health = runtime.validate_live_storage()
        self.assertFalse(health["validation"]["valid"])
        with self.assertRaises(storage_module.UnsupportedStorageSchemaError):
            asyncio.run(runtime.save(operation="missing_marker_test"))

        self.assertNotIn("schema_version", runtime.data)
        self.assertEqual(len(runtime._store.saves), startup_saves)

    def test_background_save_creation_failure_closes_runner_coroutine(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        captured = {}

        def reject(coro):
            captured["coro"] = coro
            raise RuntimeError("task owner unavailable")

        runtime._hass.async_create_task = reject
        with self.assertRaisesRegex(RuntimeError, "task owner unavailable"):
            runtime.schedule_save(operation="task_creation_test")

        self.assertIsNone(captured["coro"].cr_frame)
        self.assertIsNone(runtime._scheduled_save_task)
    def test_legacy_delay_api_updates_only_canonical_modes(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        for mode_id in (
            "armed_away",
            "armed_night",
            "armed_vacation",
            "armed_custom_bypass",
        ):
            runtime.data["modes"].setdefault(mode_id, {})

        projected = runtime.update_legacy_delays({
            "exit_home": 12,
            "exit_away": 34,
            "entry_away": 56,
            "trigger_watchdog": 78,
        })

        self.assertNotIn("delays", runtime.data)
        self.assertEqual(runtime.data["modes"]["armed_home"]["exit_delay"], 12)
        for mode_id in ("armed_away", "armed_night", "armed_vacation"):
            self.assertEqual(runtime.data["modes"][mode_id]["exit_delay"], 34)
            self.assertEqual(runtime.data["modes"][mode_id]["entry_delay"], 56)
        for mode in runtime.data["modes"].values():
            self.assertEqual(mode["trigger_delay"], 78)
        self.assertEqual(projected["exit_home"], 12)
        self.assertEqual(projected["exit_away"], 34)

    def test_zone_delete_cleans_current_legacy_and_delay_references(self):
        runtime = _runtime(canonical_value())
        asyncio.run(runtime.load())
        mode = runtime.data["modes"]["armed_home"]
        mode["zones"] = {"perimeter": True}
        mode["active_zones"] = ["perimeter"]
        mode["zone_trigger_delays"] = {"perimeter": 15}
        sensors = runtime.data.setdefault("sensor_manager", {}).setdefault("sensors", {})
        sensors["sensor_zone_id"] = {"id": "sensor_zone_id", "zone_id": "perimeter"}
        sensors["sensor_zone"] = {"id": "sensor_zone", "zone": "perimeter"}

        removed = runtime.delete_zone("perimeter")

        self.assertIsNotNone(removed)
        self.assertNotIn("perimeter", runtime.data["zones"])
        self.assertNotIn("perimeter", mode["zones"])
        self.assertNotIn("active_zones", mode)
        self.assertNotIn("perimeter", mode["zone_trigger_delays"])
        self.assertNotIn("zone_id", sensors["sensor_zone_id"])
        self.assertNotIn("zone", sensors["sensor_zone"])
        self.assertTrue(runtime.validate_live_storage()["validation"]["valid"])


if __name__ == "__main__":
    unittest.main()
