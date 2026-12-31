"""Panel backup boundaries, public handlers and durable whole-system restores."""
from __future__ import annotations

import asyncio
import copy
import base64
import importlib
import io
import json
import shutil
import sys
import threading
import types
import unittest
import zipfile
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch
from uuid import uuid4

import backup_restore
import legacy_brand
import notification_templates
import notification_i18n
from tests import test_backup_restore as backup_fixtures
from tests.rf_backup_test_support import definitions, Request
from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module
from tests.test_rubise_rebrand_compat import to_legacy


backup = importlib.import_module(storage_module.__package__ + ".system_backup_manager")
rf_package_name = storage_module.__package__ + ".rf_bridge"
if rf_package_name not in sys.modules:
    rf_package = types.ModuleType(rf_package_name)
    rf_package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
    sys.modules[rf_package_name] = rf_package


class PanelBackupBoundaryTests(unittest.TestCase):
    def test_archive_validation_rejects_malformed_numeric_metadata(self):
        raw, _ = backup.build_portable_archive(backup_fixtures.sample_config(), sections=["system"])
        manager = backup.SystemBackupManager(SimpleNamespace(), SimpleNamespace())
        for field in ("version", "schema_version", "size"):
            for value in (None, "bad", True, 1.5):
                with self.subTest(field=field, value=value):
                    with zipfile.ZipFile(io.BytesIO(raw)) as original:
                        manifest = json.loads(original.read("manifest.json"))
                        target = manifest if field == "version" else manifest["sections"][0]
                        target[field] = value
                        output = io.BytesIO()
                        with zipfile.ZipFile(output, "w") as archive:
                            for name in original.namelist():
                                archive.writestr(name, backup._canonical(manifest) if name == "manifest.json" else original.read(name))
                    self.assertFalse(asyncio.run(manager.validate_archive(output.getvalue()))["ok"])

    def test_archive_validation_rejects_bad_logical_section_before_preview(self):
        raw, _ = backup.build_portable_archive(backup_fixtures.sample_config(), sections=["notifications"])
        manager = backup.SystemBackupManager(SimpleNamespace(), SimpleNamespace())
        with zipfile.ZipFile(io.BytesIO(raw)) as original:
            manifest = json.loads(original.read("manifest.json"))
            payload = b'42'
            manifest["sections"][0].update(size=len(payload), sha256=backup._sha256(payload))
            output = io.BytesIO()
            with zipfile.ZipFile(output, "w") as archive:
                archive.writestr("manifest.json", backup._canonical(manifest))
                archive.writestr("sections/notifications.json", payload)
        self.assertFalse(asyncio.run(manager.validate_archive(output.getvalue()))["ok"])

    def test_empty_or_invalid_archive_selection_never_expands_to_full_backup(self):
        for sections in ([], ["unknown"], ["system", "unknown"], "system", [None]):
            with self.subTest(sections=sections), self.assertRaises(backup.BackupArchiveError):
                backup.build_portable_archive(backup_fixtures.sample_config(), sections=sections)

    def test_empty_or_invalid_plan_selection_never_expands_to_full_restore(self):
        raw, _ = backup.build_portable_archive(backup_fixtures.sample_config(), sections=["system"])
        hass = SimpleNamespace(data={}, states=SimpleNamespace(async_entity_ids=lambda: []))
        manager = backup.SystemBackupManager(hass, SimpleNamespace(data=backup_fixtures.sample_config()))
        for sections in ([], ["unknown"], ["zones"], "system", [None]):
            with self.subTest(sections=sections), self.assertRaises(backup.BackupArchiveError):
                asyncio.run(manager.create_plan(raw, sections=sections, mode="selective"))
        self.assertFalse(manager._plans)

    def test_unsupported_rf_numbering_markers_fail_before_any_section_changes(self):
        for marker in (True, 1, [], {}, "future_numbering"):
            with self.subTest(marker=marker):
                source = backup_fixtures.sample_config()
                source["rf_bridge"]["protocol_numbering"] = marker
                raw, _ = backup.build_portable_archive(source, sections=["system", "rf_bridge"])
                incoming = backup.inspect_portable_archive(raw)["backup"]
                target = backup_fixtures.sample_config()
                before = copy.deepcopy(target)
                result = backup_restore.apply_restore(target, incoming, sections=["system", "rf_bridge"])
                self.assertFalse(result["ok"], result)
                self.assertEqual(result["errors"][0]["code"], "rf_protocol_numbering_unsupported")
                self.assertEqual(target, before)

    def test_notification_settings_restore_preserves_unselected_local_history_and_runtime(self):
        for mode in ("selective", "full_replace", "merge_safe"):
            with self.subTest(mode=mode):
                data = backup_fixtures.sample_config()
                local = {
                    "history": {"records": [{"id": "durable-delivery"}]},
                    "runtime": {"incident": "local-runtime"},
                    "pending_receipts": {"id": "local-receipt"},
                }
                data["notifications"].update(local)
                incoming = backup_restore.build_backup(data, {"scope": "notifications"})
                incoming["sections"]["notifications"]["devices"] = {}
                incoming["checksum"] = backup_restore.checksum_backup(incoming)
                result = backup_restore.apply_restore(data, incoming, sections=["notifications"], mode=mode)
                self.assertTrue(result["ok"], result)
                for key, value in local.items():
                    self.assertIs(data["notifications"][key], value)
                self.assertEqual(bool(data["notifications"]["devices"]), mode == "merge_safe")

    def test_merge_safe_adds_missing_items_without_replacing_configuration_or_history(self):
        data = backup_fixtures.sample_config()
        data["notifications"]["history"] = {"records": [{"id": "delivery", "status": "accepted"}]}
        data["activity_log"] = {"2026-10-11": [{"id": "activity", "event": "original"}]}
        data["escalation"] = {"alarm": {"enabled": True, "targets": {"groups": ["local"]}}}
        data["mqtt"] = {"enabled": True, "sensors": {"local": {"name": "Keep"}}}
        data["ui"]["overview_card"] = {"style": "existing"}
        source = copy.deepcopy(data)
        source["users"][0]["name"] = "Do not replace admin"
        source["zones"]["entry"]["name"] = "Do not replace zone"
        source["notifications"]["devices"] = {"phone": {"name": "Do not replace phone"}, "new": {"name": "New phone"}}
        source["notifications"]["sensor_alerts"]["rules"] = [{"id": "alert1", "name": "Do not replace rule"}, {"id": "alert2"}]
        source["notifications"]["message_templates"]["language_overrides"]["en"]["alarm_triggered"]["title"] = "Do not replace title"
        source["sensor_manager"]["recipes"]["alarm_reactions"] = [{"id": "reaction1", "name": "Do not replace recipe"}, {"id": "reaction2"}]
        source["sensor_manager"]["recipes"]["smart_arm_triggers"]["enabled"] = False
        source["escalation"]["alarm"] = {"enabled": False, "targets": {"groups": ["remote"]}}
        source["security"]["sos"]["enabled"] = False
        source["esphome_builder"]["modules"] = [{"id": "panel", "name": "Do not replace module"}, {"id": "new-module"}]
        source["mqtt"] = {"enabled": False, "sensors": {"new": {"name": "New MQTT"}}}
        source["ui"]["overview_card"] = {"style": "incoming", "new_option": True}
        source["ui"]["language"] = "pt-PT"
        source["notifications"]["history"]["records"] = [{"id": "delivery", "status": "delivered"}, {"id": "new-delivery"}]
        source["activity_log"]["2026-10-11"] = [{"id": "activity", "event": "incoming"}, {"id": "new-activity"}]
        raw, _ = backup.build_portable_archive(source, options={"include_history": True})
        incoming = backup.inspect_portable_archive(raw)["backup"]
        result = backup_restore.apply_restore(data, incoming, sections=list(incoming["sections"]), mode="merge_safe")
        self.assertTrue(result["ok"], result)
        self.assertEqual(data["users"][0]["name"], "Admin")
        self.assertEqual(data["zones"]["entry"]["name"], "Entry")
        self.assertEqual(data["notifications"]["devices"]["phone"]["name"], "Phone")
        self.assertIn("new", data["notifications"]["devices"])
        self.assertEqual(data["notifications"]["sensor_alerts"]["rules"], [{"id": "alert1"}, {"id": "alert2"}])
        self.assertEqual(data["notifications"]["message_templates"]["language_overrides"]["en"]["alarm_triggered"]["title"], "Alarm")
        self.assertEqual(data["sensor_manager"]["recipes"]["alarm_reactions"], [{"id": "reaction1"}, {"id": "reaction2"}])
        self.assertTrue(data["sensor_manager"]["recipes"]["smart_arm_triggers"]["enabled"])
        self.assertTrue(data["escalation"]["alarm"]["enabled"])
        self.assertEqual(data["escalation"]["alarm"]["targets"]["groups"], ["local", "remote"])
        self.assertTrue(data["security"]["sos"]["enabled"])
        self.assertNotIn("name", data["esphome_builder"]["modules"][0])
        self.assertEqual(data["esphome_builder"]["modules"][1]["id"], "new-module")
        self.assertTrue(data["mqtt"]["enabled"])
        self.assertEqual(set(data["mqtt"]["sensors"]), {"local", "new"})
        self.assertEqual(data["ui"]["overview_card"], {"style": "existing", "new_option": True})
        self.assertEqual(data["ui"]["language"], "en")
        self.assertTrue(data["config_lock"]["enabled"])
        self.assertEqual(data["config_lock"]["password_hash"], "config-password-hash")
        self.assertEqual(data["notifications"]["history"]["records"], [{"id": "delivery", "status": "accepted"}, {"id": "new-delivery"}])
        self.assertEqual(data["activity_log"]["2026-10-11"], [{"id": "activity", "event": "original"}, {"id": "new-activity"}])

    def test_portable_history_never_exports_local_recovery_archives_or_rewinds_quotas(self):
        data = backup_fixtures.sample_config()
        local_recovery = {"snapshots": [{"id": "private", "payload": {"private_evidence": "not-portable"}}]}
        local_maintenance = {"purge_monthly_usage": {"2026-10": 2}}
        data["history"] = {"version": 1, "settings": {"flush_interval_seconds": 10},
                           "purge_recovery": local_recovery, "maintenance": local_maintenance}
        for include_history in (False, True):
            with self.subTest(include_history=include_history):
                raw, _ = backup.build_portable_archive(data, sections=["history"],
                    options={"include_history": include_history})
                inspected = backup.inspect_portable_archive(raw)["backup"]
                self.assertNotIn("not-portable", json.dumps(inspected))
                inspected["sections"]["history"]["history"]["settings"]["flush_interval_seconds"] = 20
                inspected["checksum"] = backup_restore.checksum_backup(inspected)
                result = backup_restore.apply_restore(data, inspected, sections=["history"])
                self.assertTrue(result["ok"], result)
                self.assertIs(data["history"]["purge_recovery"], local_recovery)
                self.assertIs(data["history"]["maintenance"], local_maintenance)
                self.assertEqual(data["history"]["settings"]["flush_interval_seconds"], 20)

    def test_sos_incident_opt_in_round_trips_as_history_not_active_configuration(self):
        data = backup_fixtures.sample_config()
        records = [{"id": "closed-incident", "action": "sos_closed"}]
        data["sos_audit_log"] = records
        for include_incidents in (False, True):
            with self.subTest(include_incidents=include_incidents):
                raw, _ = backup.build_portable_archive(data, sections=["sos_duress"],
                    options={"include_sos_incidents": include_incidents})
                inspected = backup.inspect_portable_archive(raw)["backup"]
                sos = inspected["sections"]["sos_duress"]
                self.assertEqual("recent_incidents" in sos, include_incidents)
                target = backup_fixtures.sample_config()
                target["sos_audit_log"] = [{"id": "existing"}]
                result = backup_restore.apply_restore(target, inspected, sections=["sos_duress"])
                self.assertTrue(result["ok"], result)
                self.assertNotIn("recent_incidents", target["security"]["sos"])
                self.assertEqual(target["sos_audit_log"], records if include_incidents else [{"id": "existing"}])
                self.assertFalse(target["security_runtime"]["sos_active"])


class PanelBackupPersistenceTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.path = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "TEMP" / ("panel-backup-" + uuid4().hex)
        self.path.mkdir(parents=True)
        self.runtime = _runtime(canonical_value())
        self.runtime._hass.data = {}
        self.runtime._hass.states = SimpleNamespace(async_entity_ids=lambda: [])
        await self.runtime.load()
        self.runtime.data["users"][0]["pin_hash"] = "same-install-admin-hash"
        self.runtime._split_layout.journal_root = str(self.path / "history")
        await self.runtime._admit_journal_storage()
        self.manager = backup.SystemBackupManager(self.runtime._hass, self.runtime)
        self.manager._store = type(self.runtime._store)(None)
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.runtime.async_shutdown()
        shutil.rmtree(self.path)

    async def reopen(self):
        pointer = copy.deepcopy(await self.runtime._store.async_load())
        await self.runtime.async_shutdown()
        self.runtime = _runtime(pointer)
        self.runtime._hass.data = {}
        self.runtime._split_layout.journal_root = str(self.path / "history")
        await self.runtime.load()

    async def test_notification_only_restore_preserves_delivery_history_after_reopen(self):
        self.runtime.data["notifications"]["history"]["records"].append({"id": "keep-delivery"})
        self.assertTrue(await self.runtime.flush_history("before_backup"))
        source = await self.manager._logical_snapshot()
        source["notifications"]["enabled"] = False
        raw, _ = backup.build_portable_archive(source, sections=["notifications"])
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        await self.reopen()
        self.assertIn("keep-delivery", [item["id"] for item in self.runtime.data["notifications"]["history"]["records"]])

    async def test_blocked_rf_preview_cannot_be_applied(self):
        self.runtime.data["rf_bridge"]["paired_sensors"] = {"local": {
            "type": "pir", "signature": ["1234567:1"]}}
        await self.runtime.save(include_history=False)
        source = await self.manager._logical_snapshot()
        source["rf_bridge"]["paired_sensors"] = {"different-owner": {
            "type": "pir", "signature": ["1234567:1"]}}
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        plan = await self.manager.create_plan(raw, sections=None, mode="merge_safe")
        self.assertFalse(plan["ok"], plan)
        self.assertNotIn(plan["plan_id"], self.manager._plans)
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertFalse(result["ok"], result)
        self.assertFalse(self.manager._state["snapshots"])
        self.assertEqual(set(self.runtime.data["rf_bridge"]["paired_sensors"]), {"local"})

    async def test_merge_safe_additions_and_existing_values_survive_reopen(self):
        self.runtime.data["sensor_manager"]["recipes"]["alarm_reactions"] = [
            {"id": "local", "name": "Local recipe", "enabled": False, "actions": []}]
        await self.runtime.save(include_history=False)
        source = await self.manager._logical_snapshot()
        source["notifications"]["devices"]["test_phone"]["name"] = "Must not replace"
        source["notifications"]["devices"]["new-phone"] = {"id": "new-phone", "name": "New phone", "enabled": False}
        source["sensor_manager"]["recipes"]["alarm_reactions"] = [
            {"id": "local", "name": "Must not replace", "enabled": False, "actions": []},
            {"id": "new", "name": "New recipe", "enabled": False, "actions": []}]
        source["ui"]["language"] = "pt-PT"
        raw, _ = backup.build_portable_archive(source, sections=["notifications", "recipes", "system"])
        plan = await self.manager.create_plan(raw, sections=None, mode="merge_safe")
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        await self.reopen()
        self.assertEqual(self.runtime.data["notifications"]["devices"]["test_phone"]["name"], "Test phone")
        self.assertIn("new-phone", self.runtime.data["notifications"]["devices"])
        recipes = {item["id"]: item for item in self.runtime.data["sensor_manager"]["recipes"]["alarm_reactions"]}
        self.assertEqual(recipes["local"]["name"], "Local recipe")
        self.assertIn("new", recipes)
        self.assertEqual(self.runtime.data["ui"]["language"], "en")

    async def test_unified_rf_restore_does_not_migrate_current_protocol_identities_again(self):
        source = await self.manager._logical_snapshot()
        source["rf_bridge"].update(protocol_numbering="esphome_one_based_v1", paired_sensors={
            "qualified": {"name": "Protocol-qualified", "type": "pir", "signature": ["1234567:1"],
                          "baseline": ["1234567:1"]}})
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        await self.reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["qualified"]["signature"], ["1234567:1"])
        self.assertEqual(self.runtime.data["rf_bridge"]["protocol_numbering"], "esphome_one_based_v1")

    async def test_markerless_ambiguous_rf_archive_is_blocked_without_blocking_other_sections(self):
        source = await self.manager._logical_snapshot()
        source["rf_bridge"].pop("protocol_numbering", None)
        source["rf_bridge"]["paired_sensors"] = {"qualified": {
            "type": "pir", "signature": ["1234567:1"]}}
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge", "system"])
        plan = await self.manager.create_plan(raw, sections=["rf_bridge"], mode="selective")
        self.assertFalse(plan["ok"], plan)
        self.assertEqual(plan["blocking_errors"][0]["code"], "rf_protocol_numbering_required")
        before = copy.deepcopy(self.runtime.data)
        result = backup_restore.apply_restore(self.runtime.data,
            backup.inspect_portable_archive(raw)["backup"], sections=["system", "rf_bridge"])
        self.assertFalse(result["ok"], result)
        self.assertEqual(self.runtime.data, before)
        other = await self.manager.create_plan(raw, sections=["system"], mode="selective")
        self.assertTrue(other["ok"], other)

    async def test_markerless_legacy_zero_protocol_still_restores_and_reopens(self):
        source = await self.manager._logical_snapshot()
        source["rf_bridge"].pop("protocol_numbering", None)
        source["rf_bridge"]["paired_sensors"] = {"legacy": {
            "type": "pir", "signature": ["1234567:0"]}}
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        self.assertTrue(plan["ok"], plan)
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        await self.reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["legacy"]["signature"], ["1234567:1"])

    async def test_legacy_rf_merge_normalizes_before_ownership_checks_and_replays(self):
        self.runtime.data["rf_bridge"]["paired_sensors"] = {"local": {
            "type": "pir", "signature": ["1234567:1"]}}
        await self.runtime.save(include_history=False)
        source = await self.manager._logical_snapshot()
        source["rf_bridge"].pop("protocol_numbering", None)
        source["rf_bridge"]["paired_sensors"] = {"imported": {
            "type": "pir", "signature": ["1234567:0"]}}
        before = copy.deepcopy(self.runtime.data)
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        blocked = await self.manager.create_plan(raw, sections=None, mode="merge_safe")
        self.assertFalse(blocked["ok"], blocked)
        self.assertEqual(blocked["blocking_errors"][0]["code"], "rf_bridge_conflict")
        self.assertEqual(self.runtime.data, before)
        source["rf_bridge"]["paired_sensors"]["imported"]["signature"] = ["7654321:0"]
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        plan = await self.manager.create_plan(raw, sections=None, mode="merge_safe")
        self.assertTrue(plan["ok"], plan)
        self.assertEqual(self.runtime.data, before)
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        await self.reopen()
        sensors = self.runtime.data["rf_bridge"]["paired_sensors"]
        self.assertEqual(sensors["local"]["signature"], ["1234567:1"])
        self.assertEqual(sensors["imported"]["signature"], ["7654321:1"])

    def template_routes(self):
        async def save(storage, *domains):
            return await storage.save(emit_config_changed=True, changed_domains=set(domains))

        async def request_json(request):
            return await request.json()

        response = lambda payload, status=200: SimpleNamespace(payload=payload, status=status)
        namespace = {**vars(notification_templates), **vars(notification_i18n),
            "HomeAssistantView": object, "copy": copy,
            "_require_admin_session": lambda request: None if request["hass_user"].is_admin else response({}, 403),
            "_get_storage": lambda hass: self.runtime,
            "_request_json_object": request_json, "_save_api_config": save,
            "_reject_non_boolean_fields": lambda label, value, keys: response({}, 400)
                if any(key in value and not isinstance(value[key], bool) for key in keys) else None,
            "_error": lambda message, status: response({"error": message}, status),
            "_no_cache_json": response, "web": SimpleNamespace(json_response=response),
            "notification_templates_payload": notification_templates.public_payload,
        }
        return definitions("api.py", {"AlarmNotificationTemplatesExportView", "AlarmNotificationTemplatesImportView"}, namespace)

    def backup_routes(self):
        async def request_json(request):
            return await request.json()

        async def record(coro, **kwargs):
            await coro
            return True

        response = lambda payload, status=200: SimpleNamespace(payload=payload, status=status)

        async def validate_admin_pin(_hass, _storage, body, _action):
            pin = body.get("pin") or body.get("admin_pin")
            if pin == "1234":
                return {"id": "admin"}, None
            return None, response({"error": "Invalid PIN"}, 403)

        namespace = {
            "HomeAssistantView": object,
            "_require_admin_session": lambda request: None if request["hass_user"].is_admin else response({}, 403),
            "_get_storage": lambda hass: self.runtime, "_get_system_backup_manager": lambda hass: self.manager,
            "_request_json_object": request_json, "_record_post_commit_best_effort": record,
            "_request_hass_user_name": lambda request: "Test admin", "_audit_actor_from_request": lambda *args, **kwargs: {},
            "_error": lambda message, status: response({"error": message}, status),
            "_validation_error": lambda code, message, **kwargs: response({"code": code}, 400),
            "_no_cache_json": response, "web": SimpleNamespace(json_response=response),
            "BackupArchiveError": backup.BackupArchiveError, "decode_archive_base64": backup.decode_archive_base64,
            "backup_selected_sections": backup_restore.selected_sections,
            "_require_pin": lambda data: data.get("pin") or data.get("admin_pin"),
            "_validate_admin_pin_from_body": validate_admin_pin,
        }
        return definitions("api.py", {"AlarmBackupExportView", "AlarmBackupValidateView", "AlarmBackupCompareView",
            "AlarmBackupRestoreView", "AlarmBackupRecoveryCreateView", "AlarmBackupRecoveryRestoreView",
            "_backup_admin_pin_error"}, namespace)

    async def test_public_unified_export_validate_preview_restore_and_confirmation(self):
        routes = self.backup_routes()
        request = Request({"scope": "full", "include_history": True, "include_rf_evidence": True})
        request.app = {"hass": self.runtime._hass}
        request._client_max_size = 64 * 1024 * 1024
        exported = await routes["AlarmBackupExportView"]().post(request)
        self.assertEqual(exported.status, 200, exported.payload)
        self.assertTrue(exported.payload["import_compatibility"]["fits_import_limits"])
        request.payload = {"archive_base64": exported.payload["archive_base64"]}
        validated = await routes["AlarmBackupValidateView"]().post(request)
        self.assertTrue(validated.payload["ok"], validated.payload)
        preview = await routes["AlarmBackupCompareView"]().post(request)
        self.assertTrue(preview.payload["ok"], preview.payload)
        request.payload = {key: preview.payload[key] for key in ("plan_id", "plan_checksum")}
        before = copy.deepcopy(self.runtime.data)
        denied = await routes["AlarmBackupRestoreView"]().post(request)
        self.assertEqual(denied.status, 400)
        self.assertEqual(self.runtime.data, before)
        request.payload["confirmation"] = "RESTORE"
        # Restoring users once an administrator exists needs the admin PIN.
        no_pin = await routes["AlarmBackupRestoreView"]().post(request)
        self.assertEqual(no_pin.status, 400)
        self.assertEqual(no_pin.payload.get("code"), "admin_pin_required")
        request.payload["admin_pin"] = "0000"
        wrong_pin = await routes["AlarmBackupRestoreView"]().post(request)
        self.assertEqual(wrong_pin.status, 403)
        self.assertEqual(self.runtime.data, before)
        request.payload["admin_pin"] = "1234"
        restored = await routes["AlarmBackupRestoreView"]().post(request)
        self.assertTrue(restored.payload["ok"], restored.payload)
        self.assertTrue(restored.payload["audit_recorded"])
        await self.reopen()
        self.assertEqual(self.runtime.data["users"][0]["pin_hash"], "same-install-admin-hash")
        self.assertEqual(self.runtime.data["_storage_layout"]["version"], 3)

    async def test_public_preview_rejects_bad_selection_instead_of_defaulting_to_all(self):
        routes = self.backup_routes()
        raw, _ = backup.build_portable_archive(self.runtime.data, sections=["system"])
        for selection in ([], "system", None, ["system", "unknown"], ["zones"]):
            with self.subTest(selection=selection):
                request = Request({"archive_base64": base64.b64encode(raw).decode(), "sections": selection})
                request.app = {"hass": self.runtime._hass}
                before = copy.deepcopy(self.runtime.data)
                result = await routes["AlarmBackupCompareView"]().post(request)
                self.assertEqual(result.status, 400, result.payload)
                self.assertEqual(self.runtime.data, before)
                self.assertFalse(self.manager._plans)

    async def test_public_preview_rejects_malformed_rf_settings_without_mutation(self):
        source = await self.manager._logical_snapshot()
        source["rf_bridge"]["settings"] = []
        raw, _ = backup.build_portable_archive(source, sections=["rf_bridge"])
        request = Request({"archive_base64": base64.b64encode(raw).decode()})
        request.app = {"hass": self.runtime._hass}
        before = copy.deepcopy(self.runtime.data)
        routes = self.backup_routes()
        result = await routes["AlarmBackupCompareView"]().post(request)
        self.assertEqual(result.status, 400, result.payload)
        self.assertEqual(result.payload["errors"][0]["code"], "section_invalid")
        self.assertEqual(self.runtime.data, before)
        self.assertFalse(self.manager._plans)

    async def test_public_protected_snapshot_restore_is_durable_after_reopen(self):
        routes = self.backup_routes()
        request = Request({"confirmation": "CREATE"})
        request.app = {"hass": self.runtime._hass}
        created = await routes["AlarmBackupRecoveryCreateView"]().post(request)
        self.assertEqual(created.status, 200, created.payload)
        self.runtime.data["ui"]["language"] = "pt-PT"
        await self.runtime.save(include_history=False)
        request.payload = {"confirmation": "RESTORE", "snapshot_id": created.payload["snapshot"]["id"]}
        # A snapshot brings back users and PINs, so it needs the admin PIN too.
        no_pin = await routes["AlarmBackupRecoveryRestoreView"]().post(request)
        self.assertEqual((400, "admin_pin_required"), (no_pin.status, no_pin.payload.get("code")))
        request.payload["admin_pin"] = "0000"
        self.assertEqual(403, (await routes["AlarmBackupRecoveryRestoreView"]().post(request)).status)
        self.assertEqual("pt-PT", self.runtime.data["ui"]["language"])
        request.payload["admin_pin"] = "1234"
        restored = await routes["AlarmBackupRecoveryRestoreView"]().post(request)
        self.assertEqual(restored.status, 200, restored.payload)
        self.assertTrue(restored.payload["ok"], restored.payload)
        await self.reopen()
        self.assertEqual(self.runtime.data["ui"]["language"], "en")
        self.assertEqual(self.runtime.data["users"][0]["pin_hash"], "same-install-admin-hash")

    async def test_dedicated_empty_template_export_is_importable_and_durable(self):
        routes = self.template_routes()
        request = Request()
        request.app = {"hass": self.runtime._hass}
        exported = await routes["AlarmNotificationTemplatesExportView"]().get(request)
        self.assertEqual(exported.status, 200)
        request.payload = {"message_templates": exported.payload["message_templates"], "replace": True}
        result = await routes["AlarmNotificationTemplatesImportView"]().post(request)
        self.assertEqual(result.status, 200, result.payload)
        expected = copy.deepcopy(self.runtime.data["notifications"]["message_templates"])
        await self.reopen()
        self.assertEqual(self.runtime.data["notifications"]["message_templates"], expected)

    async def test_dedicated_template_import_rejects_malformed_collections_without_mutation(self):
        routes = self.template_routes()
        for source in ({}, {"language_overrides": []}, {"device_overrides": "bad"},
                       {"language_overrides": {}, "device_overrides": "bad"}):
            with self.subTest(source=source):
                before = copy.deepcopy(self.runtime.data)
                request = Request({"message_templates": source})
                request.app = {"hass": self.runtime._hass}
                result = await routes["AlarmNotificationTemplatesImportView"]().post(request)
                self.assertEqual(result.status, 400)
                self.assertEqual(self.runtime.data, before)

    async def test_dedicated_templates_round_trip_and_merge_without_losing_unselected_data(self):
        routes = self.template_routes()
        request = Request({"message_templates": {"enabled": False,
            "language_overrides": {"en": {"alarm_triggered": {"title": "Restored alarm", "message": "Restored message"}}},
            "device_overrides": {"test_phone": {"alarm_triggered": {"title": "Phone alarm", "message": "Phone message"}}},
            "ignored_warnings": {}}, "replace": True})
        request.app = {"hass": self.runtime._hass}
        result = await routes["AlarmNotificationTemplatesImportView"]().post(request)
        self.assertEqual(result.status, 200, result.payload)
        exported = await routes["AlarmNotificationTemplatesExportView"]().get(request)
        request.payload = {"message_templates": {"language_overrides": {
            "pt-PT": {"alarm_triggered": {"title": "Portuguese alarm", "message": "Portuguese message"}}}}, "replace": False}
        result = await routes["AlarmNotificationTemplatesImportView"]().post(request)
        self.assertEqual(result.status, 200, result.payload)
        await self.reopen()
        templates = self.runtime.data["notifications"]["message_templates"]
        self.assertEqual(templates["language_overrides"]["en"]["alarm_triggered"]["title"], "Restored alarm")
        self.assertIn("pt-PT", templates["language_overrides"])
        self.assertIn("test_phone", templates["device_overrides"])
        self.assertFalse(templates["enabled"])
        self.runtime._hass.states = SimpleNamespace(async_entity_ids=lambda: [])
        request.payload = {"message_templates": exported.payload["message_templates"], "replace": True}
        result = await routes["AlarmNotificationTemplatesImportView"]().post(request)
        self.assertEqual(result.status, 200, result.payload)
        self.assertNotIn("pt-PT", self.runtime.data["notifications"]["message_templates"]["language_overrides"])

    async def test_every_unified_scope_restores_then_reopens_without_losing_unselected_history(self):
        self.runtime.data["notifications"]["history"]["records"].append({"id": "scope-delivery"})
        source = await self.manager._logical_snapshot()
        source["ui"]["language"] = "pt-PT"
        source["zones"]["perimeter"]["name"] = "Backup perimeter"
        source["sensor_manager"]["sensors"]["front_contact"]["name"] = "Backup front contact"
        source["users"][0]["name"] = "Backup administrator"
        source["notifications"]["enabled"] = False
        for scope in backup_restore.SCOPE_SECTIONS:
            if scope == "custom":
                continue
            with self.subTest(scope=scope):
                self.runtime.data["ui"]["language"] = "en"
                self.runtime.data["zones"]["perimeter"]["name"] = "Different perimeter"
                self.runtime.data["sensor_manager"]["sensors"]["front_contact"]["name"] = "Different sensor"
                self.runtime.data["users"][0]["name"] = "Different administrator"
                self.runtime.data["notifications"]["enabled"] = True
                await self.runtime.save(include_history=False)
                sections = backup_restore.selected_sections({"scope": scope, "include_audit_log": scope == "audit_log"})
                raw, _ = backup.build_portable_archive(source, sections=sections)
                self.assertTrue((await self.manager.validate_archive(raw))["ok"])
                plan = await self.manager.create_plan(raw, sections=None, mode="selective")
                result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
                self.assertTrue(result["ok"], result)
                self.assertEqual(set(result["restored_sections"]), set(sections))
                await self.reopen()
                self.assertEqual(self.runtime.data["_storage_layout"]["version"], 3)
                self.assertFalse(self.runtime._rf_runtime.enabled)
                self.assertEqual(self.runtime.data["users"][0]["pin_hash"], "same-install-admin-hash")
                self.assertIn("scope-delivery", [item["id"] for item in self.runtime.data["notifications"]["history"]["records"]])
                self.assertEqual(self.runtime.data["ui"]["language"], "pt-PT" if "system" in sections else "en")
                self.assertEqual(self.runtime.data["zones"]["perimeter"]["name"],
                    "Backup perimeter" if "zones" in sections else "Different perimeter")
                self.assertEqual(self.runtime.data["sensor_manager"]["sensors"]["front_contact"]["name"],
                    "Backup front contact" if "sensors" in sections else "Different sensor")
                self.assertEqual(self.runtime.data["users"][0]["name"],
                    "Backup administrator" if "users" in sections else "Different administrator")
                self.assertEqual(self.runtime.data["notifications"]["enabled"], "notifications" not in sections)
                self.runtime._hass.states = SimpleNamespace(async_entity_ids=lambda: [])
                self.manager = backup.SystemBackupManager(self.runtime._hass, self.runtime)
                self.manager._store = type(self.runtime._store)(None)
                await self.manager.async_setup()

    APP_PHONE = "rubise_app_mobile_0123456789abcdef"
    OTHER_INSTALL_ADMIN = {"id": "other_install_admin", "name": "Other administrator", "role": "admin", "enabled": True}

    async def app_phone_source(self):
        """This installation's configuration, with its phone registered through the app."""
        source = await self.manager._logical_snapshot()
        devices = source["notifications"]["devices"]
        phone = devices.pop("test_phone")
        phone["id"] = self.APP_PHONE
        devices[self.APP_PHONE] = phone
        source["notifications"]["groups"]["household"] = [self.APP_PHONE]
        records = source["resource_lifecycle"]["records"]
        record = records.pop("notification_target:test_phone")
        record["resource_id"] = self.APP_PHONE
        records[f"notification_target:{self.APP_PHONE}"] = record
        return source

    @staticmethod
    def pre_rebrand_archive(source, sections):
        """A .spikebackup archive, as exported before the RUBISE rebrand."""
        raw, _ = backup.build_portable_archive(to_legacy(source), sections=sections)
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            entries = {name: archive.read(name) for name in archive.namelist()}
        manifest = json.loads(entries["manifest.json"])
        manifest.update(format=backup.LEGACY_PORTABLE_FORMAT, created_by="SPIKE Home Alarm")
        entries["manifest.json"] = json.dumps(manifest).encode()
        output = io.BytesIO()
        with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED) as archive:
            for name, payload in entries.items():
                archive.writestr(name, payload)
        return output.getvalue()

    async def test_pre_rebrand_archive_with_app_phones_restores_and_reopens(self):
        # An app phone's lifecycle record is keyed "notification_target:<ID>".
        # Renaming the ID but not the key made the restore write fail.
        raw = self.pre_rebrand_archive(await self.app_phone_source(), ["notifications", "resource_lifecycle"])
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            saved = json.loads(archive.read("sections/resource_lifecycle.json"))
        self.assertIn("notification_target:spike_app_mobile_0123456789abcdef", saved["records"])
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        self.assertTrue(plan["ok"], plan)
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(0, legacy_brand.migrate_legacy_brand(self.runtime.data)[1])
        await self.reopen()
        data = self.runtime.data
        self.assertIn(self.APP_PHONE, data["notifications"]["devices"])
        record = data["resource_lifecycle"]["records"][f"notification_target:{self.APP_PHONE}"]
        self.assertEqual(self.APP_PHONE, record["resource_id"])

    async def test_recovery_snapshot_from_before_the_rebrand_restores_with_current_ids(self):
        # Recovery snapshots taken before the upgrade hold SPIKE identifiers.
        # Restoring one put them back into the running integration until
        # the next restart renamed them.
        raw, _ = backup.build_portable_archive(
            await self.app_phone_source(), sections=["notifications", "resource_lifecycle"])
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        self.assertTrue((await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"]))["ok"])
        snapshot = await self.manager.create_snapshot("before_the_rebrand")
        stored = self.manager._snapshot_by_id(snapshot["id"])
        stored["payload"] = to_legacy(stored["payload"])
        stored["integrity"]["payload_sha256"] = backup._sha256(backup._canonical(stored["payload"]))
        self.assertIn("spike_app_mobile_0123456789abcdef", stored["payload"]["notifications"]["devices"])
        phone = self.runtime.data["notifications"]["devices"][self.APP_PHONE]
        name = phone["name"]
        phone["name"] = "Renamed after the snapshot"
        await self.runtime.save(include_history=False)

        result = await self.manager.restore_snapshot(snapshot["id"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(name, self.runtime.data["notifications"]["devices"][self.APP_PHONE]["name"])
        self.assertEqual(0, legacy_brand.migrate_legacy_brand(self.runtime.data)[1])

    async def test_restore_that_leaves_no_usable_administrator_is_blocked_at_preview(self):
        # Backups leave out PINs, so another installation's users are restored
        # disabled. Storage refuses a state with no enabled administrator, so
        # this restore used to fail only after it had started.
        source = await self.manager._logical_snapshot()
        source["users"] = [dict(self.OTHER_INSTALL_ADMIN)]
        raw, _ = backup.build_portable_archive(source, sections=["users"])
        before = copy.deepcopy(self.runtime.data["users"])
        for mode in ("selective", "full_replace"):
            with self.subTest(mode=mode):
                plan = await self.manager.create_plan(raw, sections=None, mode=mode)
                self.assertFalse(plan["ok"])
                self.assertEqual(["usable_admin_required"], [item["code"] for item in plan["blocking_errors"]])
                result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
                self.assertEqual("restore_plan_invalid", result["errors"][0]["code"])
        # Merge safe keeps the current users, so it remains available.
        self.assertTrue((await self.manager.create_plan(raw, sections=None, mode="merge_safe"))["ok"])
        self.assertEqual(before, self.runtime.data["users"])

    async def test_users_restore_keeps_access_limits_and_working_credentials(self):
        self.runtime.data["users"].append({
            "id": "guest", "name": "Guest", "role": "user", "enabled": True, "pin_hash": "guest-hash",
            "temporary_access": {"enabled": True, "starts_at": None, "ends_at": "2026-01-01T00:00:00+00:00"},
            "absence": {"since": "2026-12-01T00:00:00+00:00", "until": None},
            "rfid_tags": [{"id": "tag", "uid": "04A1B2C3", "label": "Fob", "enabled": True}],
            "fingerprints": [{"id": "finger", "managed_device_id": "dev", "finger_id": 3,
                              "label": "Thumb", "enabled": True}],
        })
        self.runtime._ensure_credential_schema(self.runtime.data)
        source = await self.manager._logical_snapshot()
        raw, _ = backup.build_portable_archive(source, sections=["users", "credentials"])
        # Someone lifts the limit after the backup; the restore brings it back.
        self.runtime.find_user_by_id("guest").pop("temporary_access")
        plan = await self.manager.create_plan(raw, sections=None, mode="full_replace")
        self.assertEqual(1, plan["sections"]["users"]["changed"])
        self.assertEqual("unchanged", plan["sections"]["credentials"]["status"])
        result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        guest = self.runtime.find_user_by_id("guest")
        self.assertEqual("temporary_access_expired", self.runtime.evaluate_user_access_window(guest)["reason"])
        self.assertIn("absence", guest)
        self.assertEqual("guest", self.runtime.find_user_by_rfid("04A1B2C3")[0]["id"])
        self.assertEqual("guest", self.runtime.find_user_by_fingerprint("dev", 3)[0]["id"])
        self.assertEqual([], self.runtime.data["credential_identity"]["relink_required"])

    async def test_preview_of_a_matching_backup_reports_no_changes(self):
        self.runtime.data["activity_log"] = {"2026-12-01": [{"sensor_id": "hall"}]}
        source = await self.manager._logical_snapshot()
        for options in (None, {"include_history": True, "include_sos_incidents": True, "include_rf_evidence": True}):
            with self.subTest(options=options):
                raw, _ = backup.build_portable_archive(source, options=options)
                plan = await self.manager.create_plan(raw, sections=None, mode="selective")
                self.assertEqual({}, {name: row for name, row in plan["sections"].items()
                                      if row["status"] != "unchanged"})

    async def test_admin_pin_is_required_for_every_section_that_guards_disarm_or_sos(self):
        source = await self.manager._logical_snapshot()
        for section in backup.PORTABLE_SECTION_IDS:
            with self.subTest(section=section):
                raw, _ = backup.build_portable_archive(source, sections=[section])
                plan = await self.manager.create_plan(raw, sections=None, mode="selective")
                expected = section in {"users", "sos_duress", "system", "notifications",
                                       "escalation", "recipes", "rf_bridge"}
                self.assertEqual(expected, plan["requires_admin_pin"])
                self.assertEqual(expected, self.manager.plan_requires_admin_pin(plan["plan_id"]))
        self.runtime.data["users"][0]["enabled"] = False  # No administrator left to ask.
        self.assertFalse(self.manager.plan_requires_admin_pin(plan["plan_id"]))
        self.assertFalse(self.manager.status_payload()["recovery_requires_admin_pin"])

    async def test_a_manager_that_cannot_reload_still_leaves_a_completed_rollback(self):
        class Broken:
            async def async_reload(self):
                raise RuntimeError("broker problem")

        reloaded = []

        class Working:
            async def async_reload(self):
                reloaded.append(True)

        snapshot = await self.manager.create_snapshot("manual")
        self.runtime.data["ui"]["language"] = "pt-PT"
        self.runtime._hass.data["home_alarm"] = {"mqtt_manager": Broken(), "camera_manager": Working()}
        with self.assertLogs(level="ERROR"):
            result = await self.manager.restore_snapshot(snapshot["id"])
        self.assertTrue(result["rolled_back"], result)
        self.assertIn("Restart Home Assistant", result["errors"][0]["message"])
        self.assertEqual("rolled_back", self.manager._state["journal"]["status"])
        self.assertEqual("pt-PT", self.runtime.data["ui"]["language"])
        self.assertTrue(reloaded)

    async def test_startup_retries_a_rollback_that_failed(self):
        snapshot = await self.manager.create_snapshot("pre_restore")
        self.runtime.data["ui"]["language"] = "pt-PT"
        self.manager._state["journal"] = {
            "id": "journal", "status": "rollback_failed", "snapshot_id": snapshot["id"],
            "preserve_alarm_runtime": True, "failure": "restore_failed",
        }
        await self.manager._persist_state()
        restarted = backup.SystemBackupManager(self.runtime._hass, self.runtime)
        restarted._store = self.manager._store
        await restarted.async_setup()
        self.assertEqual("rolled_back_on_startup", restarted._state["journal"]["status"])
        self.assertEqual("en", self.runtime.data["ui"]["language"])

    async def test_backup_hashing_and_packing_stay_off_the_event_loop(self):
        threads = {}
        loop_thread = threading.get_ident()

        def watch(name):
            real = getattr(backup, name)

            def call(*args, **kwargs):
                threads.setdefault(name, set()).add(threading.get_ident())
                return real(*args, **kwargs)
            return patch.object(backup, name, call)

        with watch("build_portable_archive"), watch("inspect_portable_archive"), watch("compare_backup"):
            exported = await self.manager.create_archive(["zones"])
            raw = base64.b64decode(exported["archive_base64"])
            self.assertTrue((await self.manager.validate_archive(raw))["ok"])
            await self.manager.create_plan(raw, sections=None, mode="selective")
        with watch("_sha256"):
            await self.manager.create_snapshot("manual")
        self.assertEqual({"build_portable_archive", "inspect_portable_archive", "compare_backup", "_sha256"}, set(threads))
        for name, used in threads.items():
            self.assertNotIn(loop_thread, used, name)

    async def test_restore_rejected_by_storage_still_rolls_back(self):
        # A rejected restore write opens the storage write circuit, which used
        # to refuse the rollback write as well.
        source = await self.manager._logical_snapshot()
        source["users"] = [dict(self.OTHER_INSTALL_ADMIN)]
        raw, _ = backup.build_portable_archive(source, sections=["users"])
        self.manager._restore_admin_error = lambda *args: None  # get past the preview check
        plan = await self.manager.create_plan(raw, sections=None, mode="selective")
        self.assertTrue(plan["ok"], plan)
        def users():
            return [(user["id"], user["enabled"], user.get("pin_hash")) for user in self.runtime.data["users"]]

        before = users()
        with self.assertLogs(level="ERROR"):
            result = await self.manager.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertFalse(result["ok"])
        self.assertTrue(result["rolled_back"], result)
        self.assertNotEqual("rollback_failed", result["errors"][0]["code"])
        self.assertEqual(before, users())
        await self.reopen()
        self.assertEqual(before, users())

