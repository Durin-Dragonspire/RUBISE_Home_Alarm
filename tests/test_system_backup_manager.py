from __future__ import annotations

import asyncio
import copy
import importlib.util
import io
import json
import sys
import types
import unittest
import zipfile
from datetime import datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

import backup_restore


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_rubise_system_backup_tests"


def load_system_backup_module():
    if f"{PACKAGE}.system_backup_manager" in sys.modules:
        return sys.modules[f"{PACKAGE}.system_backup_manager"]

    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    sys.modules[PACKAGE] = package
    sys.modules[f"{PACKAGE}.backup_restore"] = backup_restore

    const_spec = importlib.util.spec_from_file_location(f"{PACKAGE}.const", ROOT / "const.py")
    const_module = importlib.util.module_from_spec(const_spec)
    sys.modules[const_spec.name] = const_module
    const_spec.loader.exec_module(const_module)

    if "homeassistant.helpers.storage" not in sys.modules:
        homeassistant = types.ModuleType("homeassistant")
        helpers = types.ModuleType("homeassistant.helpers")
        storage = types.ModuleType("homeassistant.helpers.storage")

        class Store:
            def __init__(self, *args, **kwargs):
                pass

        storage.Store = Store
        sys.modules.setdefault("homeassistant", homeassistant)
        sys.modules.setdefault("homeassistant.helpers", helpers)
        sys.modules["homeassistant.helpers.storage"] = storage

    spec = importlib.util.spec_from_file_location(
        f"{PACKAGE}.system_backup_manager",
        ROOT / "system_backup_manager.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


system_backup = load_system_backup_module()


def sample_data() -> dict:
    return {
        "state": "disarmed",
        "users": [{
            "id": "admin",
            "name": "Admin",
            "role": "admin",
            "enabled": True,
            "pin_hash": "secret-pin-hash",
            "rfid_tags": [{
                "id": "legacy-tag",
                "label": "Front tag",
                "uid": "RAW-TAG-123",
                "uid_hash": "secret-uid-hash",
                "enabled": True,
            }],
        }],
        "credential_identity": {
            "identities": [{
                "id": "cred-1",
                "user_id": "admin",
                "label": "Admin tag",
                "credential_type": "tag",
                "enabled": True,
                "tag_material_binding": {
                    "version": 1,
                    "mode": "uid_ndef_composite",
                    "uid_hash": "secret-composite-uid-hash",
                    "ha_tag_uuid_hash": "secret-ha-tag-uuid-hash",
                    "ndef_fingerprint": "secret-ndef-fingerprint",
                    "composite_hash": "secret-composite-hash",
                    "uid_byte_length": 4,
                    "ndef_record_count": 1,
                },
            }],
            "aliases": [{
                "id": "alias-1",
                "credential_id": "cred-1",
                "alias_hash": "secret-alias-hash",
                "raw_credential": "RAW-ALIAS-123",
                "enabled": True,
            }],
            "hmac_key": "secret-hmac-key",
        },
        "zones": {"entry": {"name": "Entry"}},
        "modes": {"armed_home": {"enabled": True}},
        "delays": {"entry": 30},
        "sensor_manager": {
            "sensors": {"hall": {"id": "hall", "entity_id": "binary_sensor.hall"}},
            "external_event_sources": [],
            "action_targets": [],
            "recipes": {"smart_arm_triggers": {"enabled": True, "rules": [], "runtime": {"pending": "secret-pending"}}},
        },
        "notifications": {
            "devices": {"phone": {
                "id": "phone",
                "name": "Phone",
                "service": "mobile_app_phone",
                "webhook_id": "secret-webhook",
                "action_signature": "secret-action-signature",
            }},
            "history": [{"message": "must-not-export-history"}],
            "pending_receipts": {"receipt": "secret-receipt"},
        },
        "activity_log": {"2026-09-09": [{"sensor_id": "hall"}]},
        "alarm_triggers": [{"id": "incident-1", "state": "completed"}],
        "user_activity_log": {"2026-09-09": [{"action": "arm"}]},
        "sensor_stats": {"hall": {"sample_count": 1}},
        "audit_log": {"enabled": True, "entries": [{"action": "saved"}]},
        "rf_bridge": {
            "enabled": True,
            "paired_sensors": {
                "rf1": {
                    "id": "rf1",
                    "name": "RF sensor",
                    "signature": ["12345", "67890"],
                }
            },
            "bursts": [{"code": "must-not-export-runtime-burst"}],
        },
        "ui": {"language": "en", "clock_format": "24h"},
        "config_lock": {
            "enabled": True,
            "password_hash": "secret-config-lock-hash",
        },
    }


class RecoveryRevocationTests(unittest.TestCase):
    def test_snapshot_restore_keeps_revocations_made_after_the_snapshot(self):
        active = {"device_id": "a", "profile_id": "pa", "status": "active", "security_epoch": 2,
                  "identity_key": {"public_key": "k"}, "widget_handle_hash": "h"}
        target = {"mobile_app": {"devices": {
            "a": copy.deepcopy(active),
            "b": {**copy.deepcopy(active), "device_id": "b", "profile_id": "pb"},
            "c": {**copy.deepcopy(active), "device_id": "c", "profile_id": "pc"},
        }, "tombstones": {}}}
        live = {"mobile_app": {"devices": {
            "a": {**copy.deepcopy(active), "status": "revoked", "identity_key": None},
            "c": copy.deepcopy(active) | {"device_id": "c", "profile_id": "pc"},
        }, "tombstones": {"a": {"revoked_at": "2026-12-01T00:00:00+00:00", "profile_id": "pa"}}}}

        system_backup.keep_live_mobile_revocations(target, live)

        devices = target["mobile_app"]["devices"]
        self.assertEqual("revoked", devices["a"]["status"])
        self.assertIsNone(devices["a"]["identity_key"])
        self.assertEqual("2026-12-01T00:00:00+00:00", target["mobile_app"]["tombstones"]["a"]["revoked_at"])
        # Removed since the snapshot: back only as revoked, keys stripped.
        self.assertEqual("revoked", devices["b"]["status"])
        self.assertNotIn("identity_key", devices["b"])
        self.assertNotIn("widget_handle_hash", devices["b"])
        self.assertEqual(3, devices["b"]["security_epoch"])
        self.assertIn("b", target["mobile_app"]["tombstones"])
        # Untouched phone rolls back normally.
        self.assertEqual("active", devices["c"]["status"])
        self.assertNotIn("c", target["mobile_app"]["tombstones"])


class RecoveryAlarmRuntimeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.alarm = SimpleNamespace(_state="armed_home", async_write_ha_state=lambda: None)
        self.storage = SimpleNamespace(
            data={**sample_data(), "state": "armed_home", "last_armed": "armed_home",
                  "trigger_runtime": {"incident_id": "old"},
                  "security_runtime": {"sos_active": True}},
            _system_restore_lock=asyncio.Lock(),
            begin_system_restore=lambda: None,
            end_system_restore=AsyncMock(),
            _save_system_restore_state=AsyncMock(),
            sync_alert_only_zone=lambda: None,
            sync_sos_zone=lambda: None,
        )
        hass = SimpleNamespace(data={"home_alarm": {"alarm_entity": self.alarm}})
        self.manager = object.__new__(system_backup.SystemBackupManager)
        self.manager.hass, self.manager.storage = hass, self.storage
        self.manager._store = SimpleNamespace(async_save=AsyncMock())
        self.manager._state = {"journal": None, "snapshots": []}
        self.snapshot = await self.manager.create_snapshot("manual")
        self.storage.data = {**sample_data(), "last_armed": "armed_away",
                             "security_runtime": {"sos_active": False},
                             "zones": {"new": {"name": "New"}}}
        self.alarm._state = "disarmed"

    async def test_arm_and_sos_state_stay_live_when_restoring_an_older_snapshot(self):
        self.assertTrue((await self.manager.restore_snapshot(self.snapshot["id"]))["ok"])
        self.assertEqual(self.storage.data["state"], "disarmed")
        self.assertEqual(self.storage.data["last_armed"], "armed_away")
        self.assertNotIn("trigger_runtime", self.storage.data)
        self.assertFalse(self.storage.data["security_runtime"]["sos_active"])
        self.assertIn("entry", self.storage.data["zones"])
        stored = self.manager._snapshot_by_id(self.snapshot["id"])["payload"]
        self.assertEqual(stored["state"], "armed_home")
        self.assertTrue(stored["security_runtime"]["sos_active"])

    async def test_arm_during_restore_journal_write_prevents_configuration_commit(self):
        async def save(state):
            if (state.get("journal") or {}).get("status") == "applying":
                self.alarm._state = self.storage.data["state"] = "armed_away"

        self.manager._store.async_save.side_effect = save
        result = await self.manager.restore_snapshot(self.snapshot["id"])
        self.assertEqual(result["errors"][0]["code"], "unsafe_alarm_state")
        self.assertEqual(self.storage.data["state"], "armed_away")
        self.assertIn("new", self.storage.data["zones"])
        self.storage._save_system_restore_state.assert_not_awaited()


class PortableSystemBackupTests(unittest.TestCase):
    def test_export_api_returns_structured_archive_limit_error(self):
        from tests.rf_backup_test_support import definitions
        calls = []

        async def create_archive(*args, **kwargs):
            calls.append(kwargs)
            raise system_backup.BackupArchiveError("archive_entry_too_large", "Section exceeds limit")

        async def request_body(request):
            return {}

        namespace = {
            "HomeAssistantView": object,
            "_require_admin_session": lambda request: None,
            "_get_storage": lambda hass: object(),
            "_get_system_backup_manager": lambda hass: SimpleNamespace(create_archive=create_archive),
            "_request_json_object": request_body,
            "backup_selected_sections": lambda body: ["system"],
            "BackupArchiveError": system_backup.BackupArchiveError,
            "web": SimpleNamespace(json_response=lambda payload, status: SimpleNamespace(payload=payload, status=status)),
        }
        definitions("api.py", {"AlarmBackupExportView"}, namespace)
        result = asyncio.run(namespace["AlarmBackupExportView"]().post(SimpleNamespace(
            app={"hass": object()}, _client_max_size=1024 * 1024)))
        self.assertEqual(result.status, 400)
        self.assertEqual(result.payload["errors"][0]["code"], "archive_entry_too_large")
        self.assertEqual(calls[0]["request_limit"], 1024 * 1024)

    def test_portable_export_rejects_sections_larger_than_import_limit(self):
        data = sample_data()
        data["ui"]["language"] = "x" * (system_backup.MAX_ENTRY_BYTES + 1)
        with self.assertRaises(system_backup.BackupArchiveError) as caught:
            system_backup.build_portable_archive(data, sections=["system"])
        self.assertEqual(caught.exception.code, "archive_entry_too_large")

    def test_portable_export_rejects_combined_uncompressed_import_limit(self):
        from unittest.mock import patch

        with patch.object(system_backup, "MAX_UNCOMPRESSED_BYTES", 1):
            with self.assertRaises(system_backup.BackupArchiveError) as caught:
                system_backup.build_portable_archive(sample_data(), sections=["system"])
        self.assertEqual(caught.exception.code, "archive_uncompressed_too_large")

    def test_repetitive_portable_export_is_accepted_without_weakening_zip_limits(self):
        data = sample_data()
        data["ui"]["language"] = "x" * 100_000
        raw, _ = system_backup.build_portable_archive(data, sections=["system"])
        inspected = system_backup.inspect_portable_archive(raw)
        self.assertEqual(inspected["backup"]["sections"]["system"]["ui"]["language"], "x" * 100_000)
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            for info in archive.infolist():
                self.assertLessEqual(info.file_size / info.compress_size,
                                     system_backup.MAX_COMPRESSION_RATIO)

    def test_restore_revision_ignores_panel_write_bookkeeping(self):
        data = sample_data()
        data["audit_log"] = {"enabled": True, "entries": []}
        revision = system_backup.configuration_revision(data)
        # What the panel write wrapper records before the restore handler runs.
        data["_panel_write_receipts"] = {"actor": {"op-1": {"revision": 2}}}
        data["_panel_sync"] = {"revision": 2}
        data["_history_projection_outbox"] = [{"source": "configuration_audit"}]
        data["audit_log"]["entries"].append({"action": "updated"})
        self.assertEqual(system_backup.configuration_revision(data), revision)
        data["audit_log"]["enabled"] = False
        self.assertNotEqual(system_backup.configuration_revision(data), revision)

    def test_restore_revision_ignores_observations_but_preserves_authority(self):
        data = sample_data()
        sensor = next(iter(data["rf_bridge"]["paired_sensors"].values()))
        sensor["model"] = {"total_recognition_attempts": 1}
        revision = system_backup.configuration_revision(data)
        data["activity_log"] = [{"id": "new"}]
        data["rf_bridge"]["bursts"].append({"code": "observation"})
        sensor["model"]["total_recognition_attempts"] = 2
        sensor["last_seen"] = "now"
        self.assertEqual(system_backup.configuration_revision(data), revision)
        for change in (
            lambda value: value["ui"].update(language="pt-PT"),
            lambda value: value["users"][0].update(pin_hash="changed"),
            lambda value: value["config_lock"].update(password_hash="changed"),
            lambda value: value.update(security={"failed_attempts": 2}),
            lambda value: next(iter(value["rf_bridge"]["paired_sensors"].values())).update(signature=["new"]),
            lambda value: next(iter(value["rf_bridge"]["paired_sensors"].values()))["model"].update(
                state_model={"semantic_mapping_source": "manual", "semantic_mapping": {"a": "open"}}),
        ):
            changed = copy.deepcopy(data)
            change(changed)
            self.assertNotEqual(system_backup.configuration_revision(changed), revision)

    def test_startup_recovery_missing_snapshot_fails_closed(self):
        class Store:
            def __init__(self):
                self.saved = None

            async def async_load(self):
                if self.saved is not None:
                    return copy.deepcopy(self.saved)
                return {
                    "version": system_backup.SNAPSHOT_STORE_VERSION,
                    "snapshots": [],
                    "journal": {
                        "status": "applying",
                        "snapshot_id": "missing",
                    },
                }

            async def async_save(self, state):
                self.saved = copy.deepcopy(state)

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(_history_generation="active")
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
            "pending_history_cleanup": [],
        }
        with self.assertRaisesRegex(
            RuntimeError, "system_restore_recovery_required"
        ):
            asyncio.run(manager.async_setup())
        self.assertEqual(
            manager._store.saved["journal"]["status"], "recovery_required"
        )
        with self.assertRaisesRegex(
            RuntimeError, "system_restore_recovery_required"
        ):
            asyncio.run(manager.async_setup())

    def test_profile_auth_recovery_required_is_retried_on_startup(self):
        snapshot = {
            "id": "snap",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "payload": {"state": "disarmed"},
        }

        class Store:
            async def async_load(self):
                return {
                    "version": system_backup.SNAPSHOT_STORE_VERSION,
                    "snapshots": [copy.deepcopy(snapshot)],
                    "journal": {
                        "status": "recovery_required",
                        "snapshot_id": "snap",
                        "failure": "profile_auth_recovery_failed",
                    },
                    "pending_history_cleanup": [],
                }

            async def async_save(self, _state):
                return None

        calls = []

        class Storage:
            data = {"state": "armed_away"}
            _history_generation = "active"

            async def _save_system_restore_state(self, **kwargs):
                calls.append(("save", kwargs))

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = Storage()
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
            "pending_history_cleanup": [],
        }
        manager._validate_snapshot_integrity = lambda _snapshot: None

        async def restore_private(_snapshot, _journal):
            calls.append(("private", None))

        async def cleanup(*_generations):
            return None

        manager._restore_private_recovery_at_startup = restore_private
        manager._cleanup_history_generations = cleanup

        asyncio.run(manager.async_setup())

        self.assertEqual(manager.storage.data["state"], "disarmed")
        self.assertEqual(calls[0][0], "private")
        self.assertEqual(calls[1][0], "save")
        self.assertEqual(manager._state["journal"]["status"], "rolled_back_on_startup")

    def test_future_recovery_store_version_is_rejected(self):
        class Store:
            async def async_load(self):
                return {
                    "version": system_backup.SNAPSHOT_STORE_VERSION + 1,
                    "snapshots": [],
                }

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(_history_generation="active")
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
            "pending_history_cleanup": [],
        }
        with self.assertRaisesRegex(
            RuntimeError, "unsupported_system_recovery_store_version"
        ):
            asyncio.run(manager.async_setup())

    def test_corrupt_recovery_root_and_cleanup_queue_fail_closed(self):
        class Store:
            def __init__(self, value):
                self.value = value

            async def async_load(self):
                return copy.deepcopy(self.value)

        values = (
            ["not", "an", "object"],
            {
                "version": system_backup.SNAPSHOT_STORE_VERSION,
                "snapshots": [],
                "journal": None,
                "pending_history_cleanup": ["x" * 129],
            },
            {
                "version": system_backup.SNAPSHOT_STORE_VERSION,
                "snapshots": [],
                "journal": {"status": "unexpected", "snapshot_id": "snap"},
                "pending_history_cleanup": [],
            },
            {
                "version": system_backup.SNAPSHOT_STORE_VERSION,
                "snapshots": [{"id": "damaged", "payload": {}}],
                "journal": None,
                "pending_history_cleanup": [],
            },
        )
        for value in values:
            with self.subTest(value=value):
                manager = object.__new__(system_backup.SystemBackupManager)
                manager.storage = SimpleNamespace(_history_generation="active")
                manager._store = Store(value)
                manager._state = {
                    "version": system_backup.SNAPSHOT_STORE_VERSION,
                    "snapshots": [],
                    "journal": None,
                    "pending_history_cleanup": [],
                }
                with self.assertRaisesRegex(
                    RuntimeError, "system_recovery_store_invalid"
                ):
                    asyncio.run(manager.async_setup())

    def test_profile_auth_startup_recovery_failure_blocks_startup(self):
        class Store:
            def __init__(self):
                self.saved = None

            async def async_save(self, value):
                self.saved = copy.deepcopy(value)

        async def fingerprint(_snapshot):
            return None

        async def profile(_snapshot):
            raise OSError("private auth unavailable")

        manager = object.__new__(system_backup.SystemBackupManager)
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": {"status": "applying"},
            "pending_history_cleanup": [],
        }
        manager._restore_fingerprint_vault = fingerprint
        manager._restore_profile_auth = profile

        with self.assertRaisesRegex(
            RuntimeError, "system_restore_recovery_required"
        ):
            asyncio.run(manager._restore_private_recovery_at_startup(
                {"profile_auth": {}}, manager._state["journal"]
            ))
        self.assertEqual(
            manager._state["journal"]["failure"],
            "profile_auth_recovery_failed",
        )
        self.assertEqual(
            manager._store.saved["journal"]["status"],
            "recovery_required",
        )

    def test_failed_generation_removal_remains_durably_pending(self):
        class Store:
            def __init__(self):
                self.saved = None

            async def async_save(self, state):
                self.saved = copy.deepcopy(state)

        async def remove(_generation):
            return False

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(
            _history_generation="active",
            remove_superseded_history_generation=remove,
        )
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
            "pending_history_cleanup": ["stale"],
        }

        asyncio.run(manager._cleanup_history_generations())

        self.assertEqual(
            manager._state["pending_history_cleanup"], ["stale"]
        )

    def test_restore_invalidates_profile_sessions_and_editing_grants(self):
        class Authority:
            def __init__(self):
                self.invalidated = False

            async def async_invalidate_all_sessions(self):
                self.invalidated = True

        authority = Authority()
        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(
            _config_editing_grants={"grant-hash": {"expires": 9999999999}}
        )
        manager.hass = SimpleNamespace(
            data={"home_alarm": {"profile_auth": authority}}
        )

        asyncio.run(manager._invalidate_profile_sessions_after_restore())

        self.assertEqual(manager.storage._config_editing_grants, {})
        self.assertTrue(authority.invalidated)

    def test_backup_coverage_registry_classifies_every_section_and_export(self):
        manager = object.__new__(system_backup.SystemBackupManager)
        manager._state = {"snapshots": [], "journal": None}
        manager.storage = SimpleNamespace(data=sample_data())
        manager.safe_state = lambda: {"safe": True, "blockers": []}

        coverage = manager.status_payload()["coverage"]

        self.assertEqual(
            set(coverage["portable_sections"]),
            set(backup_restore.SECTION_IDS),
        )
        for definition in coverage["dedicated_exports"].values():
            self.assertIn("endpoint", definition)
            self.assertIn("format", definition)
            self.assertIn("secret_policy", definition)
        self.assertIn(
            "phone_departure_coordinates",
            coverage["intentional_exclusions"]["portable"],
        )
        self.assertEqual(
            coverage["persisted_stores"]["home_alarm.mqtt_runtime"],
            "ephemeral_security_authority_excluded_fail_closed",
        )
        self.assertIn(
            "home_alarm.fingerprint_module_vault_key",
            coverage["persisted_stores"],
        )
        self.assertIn(
            "fingerprint_vault_installation_key_or_dedicated_encrypted_recovery_package",
            coverage["intentional_exclusions"][
                "protected_restore_external_dependencies"
            ],
        )

    def test_failed_snapshot_save_does_not_leave_phantom_recovery_record(self):
        class FailingStore:
            async def async_save(self, _state):
                raise OSError("disk unavailable")

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(data=sample_data())
        manager._store = FailingStore()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [{"id": "existing"}],
            "journal": None,
        }

        with self.assertRaises(OSError):
            asyncio.run(manager.create_snapshot("manual"))

        self.assertEqual(manager._state["snapshots"], [{"id": "existing"}])

    def test_recovery_state_writes_are_serialized_in_request_order(self):
        async def scenario():
            first_started = asyncio.Event()
            release_first = asyncio.Event()
            completed = []

            class Store:
                async def async_save(self, state):
                    if not first_started.is_set():
                        first_started.set()
                        await release_first.wait()
                    completed.append(state["marker"])

            manager = object.__new__(system_backup.SystemBackupManager)
            manager._store = Store()
            manager._state = {"marker": 1}

            first = asyncio.create_task(manager._persist_state())
            await first_started.wait()
            manager._state["marker"] = 2
            second = asyncio.create_task(manager._persist_state())
            await asyncio.sleep(0)
            self.assertEqual([], completed)
            release_first.set()
            await asyncio.gather(first, second)
            self.assertEqual([1, 2], completed)

        asyncio.run(scenario())
    def test_new_recovery_snapshot_detects_tampered_payload(self):
        class Store:
            async def async_save(self, _state):
                return None

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(data=sample_data())
        manager._store = Store()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
        }
        manager._export_fingerprint_vault = lambda: asyncio.sleep(0, result=None)
        manager._export_profile_auth = lambda: asyncio.sleep(0, result=None)

        result = asyncio.run(manager.create_snapshot("manual"))
        snapshot = manager._snapshot_by_id(result["id"])
        snapshot["payload"]["state"] = "armed_away"

        with self.assertRaisesRegex(
            system_backup.BackupArchiveError,
            "integrity verification failed",
        ):
            manager._validate_snapshot_integrity(snapshot)

        snapshot = copy.deepcopy(manager._snapshot_by_id(result["id"]))
        snapshot.pop("integrity")
        with self.assertRaisesRegex(
            system_backup.BackupArchiveError,
            "integrity metadata is invalid",
        ):
            manager._validate_snapshot_integrity(snapshot)

    def test_cancelled_snapshot_save_does_not_leave_phantom_recovery_record(self):
        class CancelledStore:
            async def async_save(self, _state):
                raise asyncio.CancelledError()

        manager = object.__new__(system_backup.SystemBackupManager)
        manager.storage = SimpleNamespace(data=sample_data())
        manager._store = CancelledStore()
        manager._state = {
            "version": system_backup.SNAPSHOT_STORE_VERSION,
            "snapshots": [{"id": "existing"}],
            "journal": None,
        }

        with self.assertRaises(asyncio.CancelledError):
            asyncio.run(manager.create_snapshot("manual"))

        self.assertEqual(manager._state["snapshots"], [{"id": "existing"}])

    def test_cancelled_recovery_restore_rolls_back_then_propagates(self):
        async def scenario():
            class Store:
                async def async_save(self, _state):
                    return None

            class Storage:
                def __init__(self):
                    self.data = {"state": "disarmed", "marker": "before"}
                    self._system_restore_lock = asyncio.Lock()

                def begin_system_restore(self):
                    return None

                async def end_system_restore(self, **_kwargs):
                    return None

                async def _save_system_restore_state(self, **_kwargs):
                    raise asyncio.CancelledError()

            manager = object.__new__(system_backup.SystemBackupManager)
            manager.storage = Storage()
            manager.hass = SimpleNamespace(data={"home_alarm": {}}, states=SimpleNamespace())
            manager._store = Store()
            manager._state = {
                "version": system_backup.SNAPSHOT_STORE_VERSION,
                "snapshots": [
                    {"id": "target", "payload": {"state": "disarmed", "marker": "target"}},
                    {"id": "before", "payload": {"state": "disarmed", "marker": "before"}},
                ],
                "journal": None,
            }
            manager._plans = {}
            manager.safe_state = lambda: {"safe": True, "blockers": []}

            async def create_snapshot(_reason):
                return {"id": "before"}

            rolled_back = []

            async def rollback(original, _journal, _record, _code):
                rolled_back.append(dict(original))
                system_backup.restore_mapping_in_place(manager.storage.data, original)
                return True

            manager.create_snapshot = create_snapshot
            manager._rollback_transaction = rollback
            manager._normalize_restored_data = lambda: None

            with self.assertRaises(asyncio.CancelledError):
                await manager.restore_snapshot("target")
            return manager.storage.data, rolled_back

        restored, rolled_back = asyncio.run(scenario())
        self.assertEqual(restored["marker"], "before")
        self.assertEqual(rolled_back[0]["marker"], "before")

    def test_restore_paths_preserve_storage_identity_and_recovery_journal_rolls_back(self):
        source = (ROOT / "system_backup_manager.py").read_text(encoding="utf-8")
        self.assertNotIn("self.storage.data =", source)
        self.assertIn("restore_mapping_in_place(self.storage.data", source)
        self.assertIn('"snapshot_id": before_snapshot["id"]', source)
        self.assertIn('"target_snapshot_id": snapshot_id', source)

    def test_pending_restore_plans_are_expiry_pruned_and_bounded(self):
        manager = object.__new__(system_backup.SystemBackupManager)
        now = datetime.now(timezone.utc)
        manager._plans = {
            f"plan-{index}": {
                "created_at": now - timedelta(seconds=index),
            }
            for index in range(system_backup.MAX_PENDING_PLANS + 5)
        }
        manager._plans["expired"] = {
            "created_at": now - system_backup.PLAN_TTL - timedelta(seconds=1),
        }

        manager._prune_plans()

        self.assertEqual(len(manager._plans), system_backup.MAX_PENDING_PLANS)
        self.assertNotIn("expired", manager._plans)
        self.assertIn("plan-0", manager._plans)

    def test_restore_paths_flush_runtime_writes_after_transaction(self):
        source = (ROOT / "system_backup_manager.py").read_text(encoding="utf-8")
        self.assertEqual(
            source.count("end_system_restore(flush_pending=True)"),
            1,
        )
        self.assertEqual(source.count("await self._finish_restore_storage(outcome, journal)"), 2)
        self.assertNotIn("end_system_restore(flush_pending=False)", source)
        self.assertEqual(source.count("new_history_generation=True"), 4)

    def test_committed_snapshot_reports_cleanup_failure_without_losing_success(self):
        async def scenario():
            manager = object.__new__(system_backup.SystemBackupManager)
            manager.hass = SimpleNamespace(data={"home_alarm": {}}, states=SimpleNamespace())
            manager.storage = SimpleNamespace(
                data={"state": "disarmed", "marker": "before"},
                _system_restore_lock=asyncio.Lock(), begin_system_restore=lambda: None,
                _save_system_restore_state=AsyncMock(),
                end_system_restore=AsyncMock(side_effect=RuntimeError("post_restore_history_flush_failed")),
            )
            manager._store = SimpleNamespace(async_save=AsyncMock())
            manager._state = {
                "version": system_backup.SNAPSHOT_STORE_VERSION,
                "journal": None,
                "snapshots": [
                    {"id": "target", "payload": {"state": "disarmed", "marker": "target"}},
                    {"id": "before", "payload": {"state": "disarmed", "marker": "before"}},
                ],
            }
            manager.create_snapshot = AsyncMock(return_value={"id": "before"})
            manager._restore_private_recovery = AsyncMock()
            manager._normalize_restored_data = lambda: None
            manager._reload_managers = AsyncMock()
            manager._verify_restored_data = lambda: None
            manager._invalidate_profile_sessions_after_restore = AsyncMock()
            manager._cleanup_history_generations = AsyncMock()

            with self.assertLogs(system_backup._LOGGER, level="WARNING"):
                result = await manager.restore_snapshot("target")
            self.assertTrue(result["ok"])
            self.assertEqual("degraded", result["post_restore_persistence"])
            self.assertEqual("completed", manager._state["journal"]["status"])
            self.assertEqual("target", manager.storage.data["marker"])

        asyncio.run(scenario())

    def test_round_trip_keeps_configuration_and_manifest_metadata(self):
        raw, manifest = system_backup.build_portable_archive(
            sample_data(),
            ["users", "credentials", "rf_bridge", "system"],
            {"name": "Before upgrade", "note": "Known-good configuration"},
        )

        inspected = system_backup.inspect_portable_archive(raw)

        self.assertEqual(inspected["manifest"]["backup_id"], manifest["backup_id"])
        self.assertEqual(inspected["manifest"]["name"], "Before upgrade")
        self.assertEqual(inspected["manifest"]["note"], "Known-good configuration")
        self.assertEqual(
            inspected["backup"]["sections"]["rf_bridge"]["paired_sensors"]["rf1"]["signature"],
            ["12345", "67890"],
        )

    def test_portable_archive_excludes_secrets_runtime_and_raw_credentials(self):
        raw, _ = system_backup.build_portable_archive(sample_data())
        payload = raw.decode("latin-1", errors="ignore")
        inspected = system_backup.inspect_portable_archive(raw)
        serialized = json.dumps(inspected["backup"], sort_keys=True)

        for forbidden in (
            "secret-pin-hash",
            "RAW-TAG-123",
            "secret-uid-hash",
            "secret-alias-hash",
            "RAW-ALIAS-123",
            "secret-hmac-key",
            "secret-composite-uid-hash",
            "secret-ha-tag-uuid-hash",
            "secret-ndef-fingerprint",
            "secret-composite-hash",
            "secret-webhook",
            "secret-action-signature",
            "secret-config-lock-hash",
            "must-not-export-history",
            "secret-receipt",
            "must-not-export-runtime-burst",
            "secret-pending",
        ):
            self.assertNotIn(forbidden, payload)
            self.assertNotIn(forbidden, serialized)

        relink = inspected["backup"]["sections"]["credentials"]["relink_required"]
        self.assertEqual(len(relink), 2)
        self.assertEqual(
            {record["credential_id"] for record in relink},
            {"cred-1", "legacy-tag"},
        )
        self.assertTrue(all(record["enabled"] is False for record in relink))
        self.assertTrue(all(record["requires_relink"] is True for record in relink))

    def test_portable_archive_history_and_audit_are_explicit_opt_ins(self):
        raw, manifest = system_backup.build_portable_archive(
            sample_data(),
            ["history", "audit_log"],
            {},
            {"include_history": True},
        )

        inspected = system_backup.inspect_portable_archive(raw)
        history = inspected["backup"]["sections"]["history"]
        self.assertIn("activity_log", history)
        self.assertEqual(history["sensor_stats"]["hall"]["sample_count"], 1)
        self.assertEqual(
            inspected["backup"]["sections"]["audit_log"]["entries"][0]["action"],
            "saved",
        )
        self.assertEqual(
            manifest["content_options"],
            {
                "history": True,
                "sos_incidents": False,
                "rf_evidence": False,
                "audit_log": True,
            },
        )

    def test_changed_section_fails_checksum_validation(self):
        raw, _ = system_backup.build_portable_archive(sample_data(), ["zones"])
        source = zipfile.ZipFile(io.BytesIO(raw), "r")
        output = io.BytesIO()
        with source, zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as target:
            for info in source.infolist():
                payload = source.read(info.filename)
                if info.filename == "sections/zones.json":
                    payload = b'{"tampered":true}'
                target.writestr(info, payload)

        with self.assertRaises(system_backup.BackupArchiveError) as context:
            system_backup.inspect_portable_archive(output.getvalue())

        self.assertEqual(context.exception.code, "checksum_mismatch")

    def test_unexpected_and_traversal_entries_are_rejected(self):
        raw, _ = system_backup.build_portable_archive(sample_data(), ["zones"])
        for name, expected in (
            ("extra.json", "unexpected_archive_entry"),
            ("../escape.json", "unsafe_archive_entry"),
        ):
            source = zipfile.ZipFile(io.BytesIO(raw), "r")
            output = io.BytesIO()
            with source, zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as target:
                for info in source.infolist():
                    target.writestr(info, source.read(info.filename))
                target.writestr(name, b"{}")
            with self.assertRaises(system_backup.BackupArchiveError) as context:
                system_backup.inspect_portable_archive(output.getvalue())
            self.assertEqual(context.exception.code, expected)

    def test_sensitive_merge_preserves_only_matching_same_install_objects(self):
        current = {
            "users": [
                {"id": "admin", "name": "Old", "pin_hash": "keep-admin"},
                {"id": "other", "name": "Other", "pin_hash": "do-not-copy"},
            ],
            "config_lock": {"password_hash": "keep-config-lock"},
        }
        restored = {
            "users": [
                {"id": "admin", "name": "Restored"},
                {"id": "imported", "name": "Imported"},
            ],
            "config_lock": {"enabled": False},
        }

        merged = system_backup._merge_sensitive(current, restored)

        by_id = {item["id"]: item for item in merged["users"]}
        self.assertEqual(by_id["admin"]["pin_hash"], "keep-admin")
        self.assertNotIn("pin_hash", by_id["imported"])
        self.assertEqual(merged["config_lock"]["password_hash"], "keep-config-lock")

    def test_recovery_snapshots_expire_and_keep_only_five_newest(self):
        manager = object.__new__(system_backup.SystemBackupManager)
        now = datetime.now(timezone.utc)
        manager._state = {
            "snapshots": [
                {
                    "id": f"recent-{index}",
                    "created_at": (now - timedelta(hours=index)).isoformat(),
                    "payload": {},
                }
                for index in range(7)
            ] + [
                {
                    "id": "expired-normal",
                    "created_at": (now - timedelta(days=8)).isoformat(),
                    "payload": {},
                },
                {
                    "id": "retained-failed",
                    "created_at": (now - timedelta(days=8)).isoformat(),
                    "restore_failed": True,
                    "payload": {},
                },
                {
                    "id": "expired-failed",
                    "created_at": (now - timedelta(days=31)).isoformat(),
                    "restore_failed": True,
                    "payload": {},
                },
            ]
        }

        manager._prune_snapshots()

        snapshot_ids = [item["id"] for item in manager._state["snapshots"]]
        self.assertEqual(len(snapshot_ids), system_backup.MAX_SNAPSHOTS)
        self.assertEqual(snapshot_ids, [f"recent-{index}" for index in range(5)])
        self.assertNotIn("expired-normal", snapshot_ids)
        self.assertNotIn("expired-failed", snapshot_ids)

    def test_unresolved_recovery_references_survive_expiration_and_snapshot_quota(self):
        now = datetime.now(timezone.utc)
        for status in system_backup.UNRESOLVED_RECOVERY_STATUSES:
            with self.subTest(status=status):
                manager = object.__new__(system_backup.SystemBackupManager)
                manager._state = {
                    "journal": {"status": status, "snapshot_id": "rollback", "target_snapshot_id": "target"},
                    "snapshots": [{"id": f"recent-{index}", "created_at": now.isoformat(), "payload": {}}
                                  for index in range(7)] + [
                        {"id": name, "created_at": (now - timedelta(days=40)).isoformat(), "payload": {}}
                        for name in ("rollback", "target")],
                }
                manager._prune_snapshots()
                ids = {item["id"] for item in manager._state["snapshots"]}
                self.assertEqual(len(ids), system_backup.MAX_SNAPSHOTS)
                self.assertTrue({"rollback", "target"} <= ids)
                manager.hass = SimpleNamespace(data={})
                manager.storage = SimpleNamespace(data={"state": "disarmed"})
                self.assertIn("system_restore_recovery_required", manager.safe_state()["blockers"])
                manager._state["journal"]["status"] = "completed"
                manager._prune_snapshots()
                self.assertNotIn("rollback", {item["id"] for item in manager._state["snapshots"]})

    def test_duplicate_recovery_snapshot_ids_fail_closed(self):
        manager = object.__new__(system_backup.SystemBackupManager)
        snapshot = {"id": "duplicate", "created_at": datetime.now(timezone.utc).isoformat(), "payload": {}}
        manager._state = {"snapshots": [snapshot, copy.deepcopy(snapshot)]}
        with self.assertRaisesRegex(RuntimeError, "system_recovery_store_invalid"):
            manager._normalize_state()

    def test_restore_verification_requires_usable_enabled_administrator(self):
        manager = object.__new__(system_backup.SystemBackupManager)
        manager.hass = SimpleNamespace(data={"home_alarm": {}})
        manager.storage = SimpleNamespace(data={
            "state": "disarmed",
            "users": [{
                "id": "admin",
                "name": "Admin",
                "role": "admin",
                "enabled": True,
            }],
            "credential_identity": {"identities": [], "aliases": []},
        })

        with self.assertRaises(system_backup.BackupArchiveError) as context:
            manager._verify_restored_data()

        self.assertEqual(context.exception.code, "usable_admin_required")

        manager.storage.data["users"][0]["pin_hash"] = "same-install-pin-hash"
        manager._verify_restored_data()

if __name__ == "__main__":
    unittest.main()
