"""RF learning replay, control atomicity and independent maintenance workers."""
from __future__ import annotations

import asyncio
import copy
import errno
from dataclasses import fields
import importlib
import json
import math
from pathlib import Path
import shutil
import sys
import threading
import types
import unittest
from unittest.mock import AsyncMock, patch
from uuid import uuid4

from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module
from tests.rf_backup_test_support import handlers as rf_backup_handlers, Request as RFRequest

package_name = storage_module.__package__ + ".rf_bridge"
if package_name not in sys.modules:
    package = types.ModuleType(package_name)
    package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
    sys.modules[package_name] = package
pm = importlib.import_module(package_name + ".pairing_manager")
tracking = importlib.import_module(storage_module.__package__ + ".rf_runtime_tracking")
layout = importlib.import_module(storage_module.__package__ + ".storage_layout")
rf_module = importlib.import_module(storage_module.__package__ + ".rf_storage")
backup_module = importlib.import_module(storage_module.__package__ + ".system_backup_manager")


class RFLearningStorageTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.path = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "TEMP" / ("rf-learning-" + uuid4().hex)
        self.path.mkdir(parents=True)
        self.runtime = _runtime(canonical_value())
        await self.runtime.load()
        self.manager = pm.PairingManager()
        self.ownership = {"primary_codes": ["1234567"], "secondary_codes": [],
                          "background_baseline": [], "trigger_capable_codes": ["1234567"]}
        self.manager.ensure_model("sensor", ownership=self.ownership, user_type="pir")
        self.runtime.data["rf_bridge"] = {"enabled": True, "settings": {}, "bursts": [],
            "paired_sensors": {"sensor": {"name": "Test", "type": "pir", "signature": ["1234567"],
                "baseline": ["1234567"], "model": self.manager.export_model("sensor")}}}
        self.runtime._split_layout.journal_root = str(self.path / "history")
        self.runtime._rf_runtime.root = self.path / "rf"
        await self.runtime._admit_journal_storage(rf_learning_release_test=True)
        self.rf = self.runtime._rf_runtime
        self.manager._rf_runtime = self.rf
        self.rf.bind_model(self.manager, "sensor")
        await self.rf.flush("setup")
        self.runtime._store.saves.clear()

    async def asyncTearDown(self):
        await self.runtime.async_shutdown()
        if self.path.resolve().parent != ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "TEMP").resolve():
            raise AssertionError("RF test cleanup escaped its workspace")
        shutil.rmtree(self.path)

    async def _backup_manager(self):
        self.runtime._hass.data = {}
        self.runtime.data["users"][0]["pin_hash"] = "test-only-admin-hash"
        await self.runtime.save(include_history=False)
        manager = backup_module.SystemBackupManager(self.runtime._hass, self.runtime)
        manager._store = type(self.runtime._store)(None)
        await manager.async_setup()
        return manager

    async def test_repeated_deltas_keep_the_existing_flush_deadline_asleep(self):
        model = self.manager._sensor_models["sensor"]
        model.total_recognition_attempts += 1
        runner = self.rf._runner
        await asyncio.sleep(0)
        self.assertFalse(self.rf._wake.is_set())
        dirty_since = self.rf.dirty_since
        for _ in range(20):
            model.total_recognition_attempts += 1
        self.assertIs(self.rf._runner, runner)
        self.assertEqual(self.rf.dirty_since, dirty_since)
        self.assertFalse(self.rf._wake.is_set())
        await self.rf.flush("test")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 21)

    async def test_export_reports_http_limits_without_dropping_learning_evidence(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        view = routes["RFBridgeSensorExportView"](self.runtime._hass)
        limited = RFRequest()
        limited._client_max_size = 100
        response = await view.get(limited)
        self.assertFalse(response.payload["import_compatibility"]["fits_import_limits"])
        self.assertTrue(response.payload["import_compatibility"]["fits_file_import_limits"])
        roomy = RFRequest()
        roomy._client_max_size = 64 * 1024 * 1024
        complete = await view.get(roomy)
        self.assertTrue(complete.payload["import_compatibility"]["fits_import_limits"])
        self.assertEqual(response.payload["paired_sensors"], complete.payload["paired_sensors"])
        unknown = await view.get(RFRequest())
        self.assertIsNone(unknown.payload["import_compatibility"]["fits_import_limits"])

    async def test_bounded_critical_flush_preserves_target_and_concurrent_observations(self):
        journal_module = importlib.import_module(storage_module.__package__ + ".history_journal")
        model = self.manager._sensor_models["sensor"]
        for _ in range(9):
            model.total_recognition_attempts += 1
        entered, release = threading.Event(), threading.Event()
        append = self.rf.journal._append
        calls = 0

        def blocked(owner, batch):
            nonlocal calls
            calls += 1
            if calls == 2:
                entered.set()
                if not release.wait(5):
                    raise TimeoutError("test did not release writer")
            return append(owner, batch)

        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 2), patch.object(self.rf.journal, "_append", blocked):
            flushing = asyncio.create_task(self.rf.flush("critical_backlog"))
            try:
                self.assertTrue(await asyncio.to_thread(entered.wait, 3))
                self.assertFalse(flushing.done())
                model.total_recognition_attempts += 1
                await asyncio.wait_for(self.runtime.save(include_history=False), 1)
                self.assertTrue(await asyncio.wait_for(self.runtime.flush_history("rf_backlog"), 1))
            finally:
                release.set()
            self.assertTrue(await asyncio.wait_for(flushing, 3))
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 9)
        self.assertGreater(self.rf.health()["pending_mutation_count"], 0)
        await self.rf.flush("newer_observation")
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"], 10)

    async def _reopen(self):
        pointer = copy.deepcopy(await self.runtime._store.async_load())
        catalog, recovery = self.rf.catalog, self.rf.recovery
        await self.runtime.async_shutdown()
        replacement = _runtime(pointer)
        replacement._hass.data = {}
        replacement._split_layout.journal_root = str(self.path / "history")
        replacement._rf_runtime.root = self.path / "rf"
        replacement._rf_runtime.catalog = catalog
        replacement._rf_runtime.recovery = recovery
        self.runtime = replacement
        self.rf = replacement._rf_runtime
        await replacement.load()

    async def test_repeated_disk_full_reports_backlog_and_recovers_before_reload(self):
        model = self.manager._sensor_models["sensor"]
        model.total_recognition_attempts = 5
        await self.rf.flush("acknowledged_prefix")
        model.total_recognition_attempts = 6
        since = self.rf.dirty_since
        for attempt in range(5):
            with patch.object(self.rf.journal, "_open_private", side_effect=OSError(errno.ENOSPC, "disk full")):
                with self.assertRaises(OSError):
                    await self.rf.flush("outage")
            health = self.rf.health()
            self.assertEqual(health["consecutive_commit_failures"], attempt + 1)
            self.assertEqual(health["pending_mutation_count"], attempt + 1)
            self.assertGreater(health["pending_mutation_estimated_bytes"], 0)
            self.assertEqual(self.rf.dirty_since, since)
            model.total_recognition_attempts += 1
            # RF failure must not become a config/history persistence lock.
            await asyncio.wait_for(self.runtime.save(include_history=False), 1)
            self.assertTrue(await asyncio.wait_for(self.runtime.flush_history("rf_outage"), 1))
        self.assertTrue(await self.rf.flush("space_restored"))
        self.assertEqual(self.rf.health()["pending_mutation_count"], 0)
        self.assertEqual(self.rf.health()["consecutive_commit_failures"], 0)
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"], 11)

    async def test_stable_evidence_scores_do_not_dispatch_observed_noop_assignments(self):
        model = self.manager._sensor_models["sensor"]
        self.manager._seed_code_evidence_from_ownership(model, 0)
        window = model.recent_detection_window
        for index in range(window.maxlen):
            window.append({"codes": ["1234567"], "bucket": None, "ts": index})
        evidence = model.code_evidence["1234567"]
        evidence.times_seen_recent = window.maxlen
        evidence.reliability_ratio = 1.0
        evidence.confidence_score = round(min(1.0, .6 + self.manager._code_quality_score("1234567") * .4), 3)
        before = evidence.serialize()
        assignments = []
        original = tracking.TrackedRecord.__setattr__

        def observed(record, field, value):
            if record is evidence:
                assignments.append(field)
            return original(record, field, value)

        with patch.object(tracking.TrackedRecord, "__setattr__", observed):
            self.manager._update_code_evidence_for_activation("sensor", ["1234567"], 100)
        self.assertNotIn("times_seen_recent", assignments)
        self.assertNotIn("reliability_ratio", assignments)
        self.assertNotIn("confidence_score", assignments)
        self.assertEqual(evidence.times_seen_total, before["times_seen_total"] + 1)
        self.assertEqual(evidence.last_seen_ts, 100)
        self.assertEqual(evidence.times_seen_recent, before["times_seen_recent"])
        self.assertEqual(evidence.reliability_ratio, before["reliability_ratio"])
        self.assertEqual(evidence.confidence_score, before["confidence_score"])
        await self.rf.flush("stable_evidence")
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]["code_evidence"]["1234567"], evidence.serialize())

    async def test_system_snapshot_restore_is_private_until_commit_and_replays_after_reload(self):
        backup = await self._backup_manager()
        self.manager._sensor_models["sensor"].recognition_mode = "no_trigger_capable_codes"
        target = await backup.create_snapshot("target")
        self.manager._sensor_models["sensor"].recognition_mode = "normal"
        self.manager._sensor_models["sensor"].total_recognition_attempts = 9
        self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"] = "Current"
        await self.runtime.save(include_history=False)
        old_generation = self.rf.active_metadata["generation"]
        entered, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._store.async_save
        reloaded = []

        async def blocked(value):
            if value.get("_rf_storage", {}).get("generation") != old_generation:
                entered.set()
                await release.wait()
            await save(value)

        async def reload_manager():
            # Manager reload is a child task, not the private restore owner.
            model = self.manager._sensor_models["sensor"]
            reloaded.append(model.recognition_mode)
            model.total_recognition_attempts += 1

        self.runtime._hass.data[backup_module.DOMAIN] = {
            "rf_bridge_manager": types.SimpleNamespace(async_reload=reload_manager)}
        with patch.object(self.runtime._store, "async_save", blocked):
            restoring = asyncio.create_task(backup.restore_snapshot(target["id"]))
            try:
                await asyncio.wait_for(entered.wait(), 3)
                self.assertEqual(self.manager._sensor_models["sensor"].recognition_mode, "normal")
                self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"], "Current")
                self.assertEqual(self.rf.active_metadata["generation"], old_generation)
                self.manager._sensor_models["sensor"].total_recognition_attempts += 5
            finally:
                release.set()
            result = await asyncio.wait_for(restoring, 5)
        self.assertTrue(result["ok"], result)
        self.assertEqual(reloaded, ["no_trigger_capable_codes"])
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 1)
        self.assertLessEqual(len(list(self.rf.root.iterdir())), 2)
        await self._reopen()
        restored = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]
        self.assertEqual(restored["name"], "Test")
        self.assertEqual(restored["model"]["total_recognition_attempts"], 1)
        self.assertEqual(restored["model"]["recognition_mode"], "no_trigger_capable_codes")

    async def test_system_restore_failures_roll_back_rf_and_configuration(self):
        for phase in ("config", "activation", "reload", "verification"):
            with self.subTest(phase=phase):
                backup = await self._backup_manager()
                target = await backup.create_snapshot("target")
                self.manager._sensor_models["sensor"].total_recognition_attempts = 9
                self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"] = "Current"
                await self.runtime.save(include_history=False)
                method = {"config": self.runtime._store.async_save,
                          "activation": self.rf.commit_generation,
                          "reload": backup._reload_managers,
                          "verification": backup._verify_restored_data}[phase]
                owner, name = {"config": (self.runtime._store, "async_save"),
                               "activation": (self.rf, "commit_generation"),
                               "reload": (backup, "_reload_managers"),
                               "verification": (backup, "_verify_restored_data")}[phase]
                failed = False

                async def fail_once(*args, **kwargs):
                    nonlocal failed
                    if not failed:
                        failed = True
                        raise OSError("injected " + phase)
                    return await method(*args, **kwargs)

                def fail_verify():
                    raise OSError("injected verification")

                with patch.object(owner, name, fail_verify if phase == "verification" else fail_once):
                    result = await asyncio.wait_for(backup.restore_snapshot(target["id"]), 5)
                self.assertFalse(result["ok"], result)
                self.assertTrue(result["rolled_back"], result)
                self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"], "Current")
                self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 9)
                self.assertEqual(backup._state["journal"]["status"], "rolled_back")
                self.assertEqual(self.runtime._store.value["_rf_storage"], self.rf.active_metadata)
                self.assertLessEqual(len(list(self.rf.root.iterdir())), 2)
                self.assertIsNone(self.rf._staged)
                self.assertFalse(self.runtime._system_restore_active)
                # Cleanup is admitted only after startup recovery in production.
                self.rf._cleanup_admitted = True
                await self.rf.cleanup_generations()

    async def test_interrupted_system_restore_recovers_rf_before_admission(self):
        backup = await self._backup_manager()
        self.manager._sensor_models["sensor"].total_recognition_attempts = 7
        before = await backup.create_snapshot("pre_restore")
        protected = backup._snapshot_by_id(before["id"])
        protected["created_at"] = (backup_module._now() - backup_module.timedelta(days=40)).isoformat()
        protected["expires_at"] = (backup_module._now() - backup_module.timedelta(days=1)).isoformat()
        original = copy.deepcopy(self.runtime.data)
        backup._state["journal"] = {"id": "interrupted", "status": "verifying",
                                    "snapshot_id": before["id"]}
        await backup._persist_state()
        self.runtime.begin_system_restore()
        async with backup._rf_restore_scope():
            changed = copy.deepcopy(original)
            changed["rf_bridge"]["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"] = 99
            backup._stage_restore_data(changed)
            await self.runtime._save_system_restore_state(new_history_generation=True)
        self.runtime._system_restore_active = False
        recovery_store = backup._store
        await self._reopen()
        self.assertFalse(self.rf._cleanup_admitted)
        recovering = backup_module.SystemBackupManager(self.runtime._hass, self.runtime)
        recovering._store = recovery_store
        await recovering.async_setup()
        self.assertEqual(recovering._state["journal"]["status"], "rolled_back_on_startup")
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                         ["total_recognition_attempts"], 7)
        self.assertEqual(self.runtime._store.value["_rf_storage"], self.rf.active_metadata)
        self.assertLessEqual(len(list(self.rf.root.iterdir())), 2)

    async def test_portable_non_rf_restore_preserves_observations_through_preparation(self):
        backup = await self._backup_manager()
        self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
        source = copy.deepcopy(self.runtime.data)
        source["ui"]["language"] = "pt-PT"
        raw, _ = backup_module.build_portable_archive(source, sections=["system"])
        plan = await backup.create_plan(raw, sections=["system"], mode="selective")
        persist = backup._persist_state
        save_catalog = self.rf.catalog.async_save

        async def observe_during_preparation():
            self.manager._sensor_models["sensor"].total_recognition_attempts += 1

        async def persist_with_observation():
            await asyncio.create_task(observe_during_preparation())
            await persist()

        async def catalog_with_observation(value):
            await asyncio.create_task(observe_during_preparation())
            await save_catalog(value)

        with patch.object(backup, "_persist_state", persist_with_observation), patch.object(
                self.rf.catalog, "async_save", catalog_with_observation):
            result = await asyncio.wait_for(backup.apply_plan(plan["plan_id"], plan["plan_checksum"]), 5)
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.runtime.data["ui"]["language"], "pt-PT")
        attempts = self.manager._sensor_models["sensor"].total_recognition_attempts
        self.assertGreaterEqual(attempts, 2)
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], attempts)

    async def test_recovery_restores_raw_rf_history_without_journaling_bulk_model_changes(self):
        backup = await self._backup_manager()
        self.runtime.data["rf_bridge"]["bursts"].append({"id": "saved-burst"})
        target = await backup.create_snapshot("target")
        self.runtime.data["rf_bridge"]["bursts"].append({"id": "discarded-burst"})
        result = await asyncio.wait_for(backup.restore_snapshot(target["id"]), 5)
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.runtime.data["rf_bridge"]["bursts"], [{"id": "saved-burst"}])

    async def test_staging_replacement_does_not_mutate_committed_projection_or_record_bulk_changes(self):
        from_projection = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
        before = copy.deepcopy(from_projection)
        candidate = copy.deepcopy(self.runtime.data)
        candidate["rf_bridge"]["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"] = 123
        async with self.rf.restore_scope():
            self.rf.stage_restore(candidate)
            self.assertEqual(from_projection, before)
            self.assertFalse(self.rf.mutations.pending)
            self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                             ["total_recognition_attempts"], 123)
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"], before)

    async def test_migration_recovery_archive_is_validated_without_overwriting_corruption(self):
        archive = await self.rf._load_recovery_archive()
        self.assertEqual(archive["version"], 1)
        corrupted = copy.deepcopy(archive)
        corrupted["logical_source"]["state"] = "armed_away"
        await self.rf.recovery.async_save(corrupted)
        try:
            with self.assertRaisesRegex(ValueError, "rf_migration_recovery_corrupt"):
                await self.rf._load_recovery_archive()
            self.assertEqual(await self.rf.recovery.async_load(), corrupted)
        finally:
            await self.rf.recovery.async_save(archive)
        quarantine = self.rf.root / "migration_recovery.corrupt.test"
        quarantine.write_text("protected damaged source", encoding="ascii")
        try:
            with self.assertRaisesRegex(ValueError, "rf_migration_recovery_corrupt"):
                await self.rf._load_recovery_archive()
        finally:
            quarantine.unlink()

    async def test_cancelled_interval_task_does_not_spin_shutdown_or_drop_pending_learning(self):
        self.manager._sensor_models["sensor"].total_recognition_attempts += 4
        runner = self.rf._runner
        runner.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await runner
        await asyncio.wait_for(self.rf.close(), 2)
        self.assertTrue(self.rf._closed)
        self.assertFalse(self.rf.mutations.pending)
        self.assertTrue(all(journal._closed for journal in self.rf.journals.values()))

    async def test_cancelled_history_teardown_drains_real_rf_workers_and_pending_learning(self):
        self.manager._sensor_models["sensor"].total_recognition_attempts += 4
        original = self.runtime._split_layout.shutdown_journals
        cancelled = False

        async def close_then_cancel():
            nonlocal cancelled
            await original()
            if not cancelled:
                cancelled = True
                raise asyncio.CancelledError()

        with patch.object(self.runtime._split_layout, "shutdown_journals", close_then_cancel):
            with self.assertRaises(asyncio.CancelledError):
                await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        self.assertTrue(self.runtime._shutdown_complete)
        self.assertTrue(self.rf._closed)
        self.assertFalse(self.rf.mutations.pending)
        for journal in self.rf.journals.values():
            self.assertTrue(journal._closed)
            self.assertFalse(journal._worker_futures)

    async def test_bulk_restore_cannot_inherit_observations_from_another_model_epoch(self):
        candidate = copy.deepcopy(self.runtime.data)
        candidate["_rf_storage"]["epochs"]["sensor"] = "different-incarnation"
        original_model = self.manager._sensor_models["sensor"]
        save_catalog = self.rf.catalog.async_save

        async def observe():
            original_model.total_recognition_attempts += 3

        async def catalog(value):
            await asyncio.create_task(observe())
            await save_catalog(value)

        self.runtime.begin_system_restore()
        try:
            async with self.rf.restore_scope():
                self.rf.stage_restore(candidate)
                with patch.object(self.rf.catalog, "async_save", catalog):
                    await self.runtime._save_system_restore_state(new_history_generation=True)
            self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 0)
            sequence = self.rf.mutations.sequence
            original_model.total_recognition_attempts += 1
            self.assertEqual(self.rf.mutations.sequence, sequence)
        finally:
            await self.runtime.end_system_restore(flush_pending=True)

    async def test_failed_rollback_blocks_a_second_restore_and_recovers_on_startup(self):
        backup = await self._backup_manager()
        snapshot = await backup.create_snapshot("pre_restore")
        record = backup._snapshot_by_id(snapshot["id"])
        journal = {"id": "failed", "status": "verifying", "snapshot_id": snapshot["id"]}
        backup._state["journal"] = journal
        self.runtime.begin_system_restore()
        try:
            async with backup._rf_restore_scope():
                with patch.object(self.runtime, "_save_system_restore_state", side_effect=OSError("rollback disk failure")):
                    result = await backup._rollback_transaction(
                        copy.deepcopy(self.runtime.data), journal, record, "injected")
        finally:
            await self.runtime.end_system_restore(flush_pending=True)
        self.assertFalse(result)
        persisted = await backup._store.async_load()
        self.assertEqual(persisted["journal"]["status"], "rollback_failed")
        saved = next(item for item in persisted["snapshots"] if item["id"] == snapshot["id"])
        self.assertTrue(saved["restore_failed"])
        self.assertGreater(backup_module.datetime.fromisoformat(saved["expires_at"]),
                           backup_module._now() + backup_module.timedelta(days=29))
        rejected = await backup.restore_snapshot(snapshot["id"])
        self.assertFalse(rejected["ok"])
        self.assertIn("system_restore_recovery_required", rejected["errors"][0]["blockers"])
        # Startup only refuses to load while the saved snapshot is damaged.
        damaged = copy.deepcopy(persisted)
        next(item for item in damaged["snapshots"] if item["id"] == snapshot["id"])["payload"]["state"] = "edited"
        blocked = backup_module.SystemBackupManager(self.runtime._hass, self.runtime)
        blocked._store = types.SimpleNamespace(
            async_load=AsyncMock(return_value=damaged), async_save=AsyncMock())
        with self.assertRaisesRegex(RuntimeError, "system_restore_recovery_required"):
            await blocked.async_setup()
        recovering = backup_module.SystemBackupManager(self.runtime._hass, self.runtime)
        recovering._store = backup._store
        await recovering.async_setup()
        self.assertEqual("rolled_back_on_startup", recovering._state["journal"]["status"])
        self.assertIsNotNone(recovering._snapshot_by_id(snapshot["id"]))
        self.assertNotIn("system_restore_recovery_required", recovering.safe_state()["blockers"])

    async def test_selected_recovery_snapshot_is_not_evicted_by_pre_restore_snapshot(self):
        backup = await self._backup_manager()
        target = await backup.create_snapshot("oldest-target")
        for index in range(backup_module.MAX_SNAPSHOTS - 1):
            await backup.create_snapshot("newer-" + str(index))
        self.assertEqual(len(backup._state["snapshots"]), backup_module.MAX_SNAPSHOTS)
        result = await asyncio.wait_for(backup.restore_snapshot(target["id"]), 5)
        self.assertTrue(result["ok"], result)
        self.assertIsNotNone(backup._snapshot_by_id(target["id"]))
        self.assertIsNotNone(backup._snapshot_by_id(result["recovery_snapshot_id"]))
        self.assertEqual(len(backup._state["snapshots"]), backup_module.MAX_SNAPSHOTS)
        self.assertFalse(backup._snapshot_pins)

    async def test_individual_rf_http_backup_restores_learning_before_success(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        self.manager._sensor_models["sensor"].total_recognition_attempts = 5
        await self.rf.flush("before_export")
        response = await routes["RFBridgeSensorExportView"](self.runtime._hass).get(RFRequest())
        self.assertEqual(response.status, 200)
        exported = response.payload
        self.manager._sensor_models["sensor"].total_recognition_attempts = 19
        await self.rf.flush("after_export")
        async with self.rf.control():
            response = await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                RFRequest({"strategy": "full_replace", "data": exported}))
        self.assertEqual(response.status, 200)
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 5)
        self.assertIn("sensor", self.runtime._store.value["sensor_manager"]["sensors"])
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                         ["total_recognition_attempts"], 5)

    async def test_individual_rf_service_backup_restores_learning_before_success(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        routes["BACKUP_DIR"] = self.path

        async def executor(callback, *args):
            return await asyncio.to_thread(callback, *args)

        self.runtime._hass.async_add_executor_job = executor
        self.manager._sensor_models["sensor"].total_recognition_attempts = 6
        await routes["handle_export_sensors"](types.SimpleNamespace(data={"filename": "rf-backup.json"}))
        self.manager._sensor_models["sensor"].total_recognition_attempts = 19
        async with self.rf.control():
            await routes["handle_import_sensors"](types.SimpleNamespace(
                data={"filename": "rf-backup.json", "mode": "replace"}))
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 6)
        self.assertIn("sensor", self.runtime._store.value["sensor_manager"]["sensors"])

    async def test_individual_rf_http_import_commits_new_managed_binding(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        imported = {"format": routes["IMPORT_EXPORT_FORMAT"], "version": 1,
                    "paired_sensors": {"new": {"name": "New", "type": "pir", "signature": ["7654321"]}}}
        async with self.rf.control():
            result = await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                RFRequest({"strategy": "add_safe", "data": imported}))
        self.assertEqual(result.status, 200)
        self.assertIn("new", self.runtime._store.value["sensor_manager"]["sensors"])
        self.assertEqual(self.runtime._store.value["sensor_manager"]["sensors"]["new"]["bindings"][0]["kind"],
                         "rf_bridge_event")
        self.assertIn("new", self.manager._sensor_models)
        self.assertFalse(self.manager._sensor_models["new"].trigger_capable_codes)

    async def test_panel_restore_preview_survives_history_and_rf_observations(self):
        backup = await self._backup_manager()
        self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
        source = copy.deepcopy(self.runtime.data)
        source["ui"]["language"] = "pt-PT"
        raw, _ = backup_module.build_portable_archive(source, sections=["system"])
        plan = await backup.create_plan(raw, sections=["system"], mode="selective")
        self.manager._sensor_models["sensor"].total_recognition_attempts += 1
        self.runtime.data["rf_bridge"]["bursts"].append({"id": "observation"})
        result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.runtime.data["ui"]["language"], "pt-PT")
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 1)

    async def test_panel_restore_preview_survives_its_own_config_lock_authorization(self):
        backup = await self._backup_manager()
        self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
        cfg = self.runtime.get_config_lock()
        cfg.update(enabled=True, failed_attempts=1, lockout_until=None)
        await self.runtime.save(include_history=False)
        raw, _ = backup_module.build_portable_archive(await backup._logical_snapshot(), sections=["rf_bridge"])
        plan = await backup.create_plan(raw, sections=["rf_bridge"], mode="selective")
        config_lock = importlib.import_module(storage_module.__package__ + ".config_lock")
        with patch.object(self.runtime, "find_authorized_admin_by_pin", return_value=self.runtime.data["users"][0]):
            authorized = await config_lock.async_authorize_config_lock_secret(
                self.runtime, "test-only", "admin_pin", "POST /api/home_alarm/backup/restore")
        self.assertTrue(authorized["ok"])
        result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.runtime.data["config_lock"]["failed_attempts"], 0)
        self.assertEqual(self.runtime.data["config_lock"]["last_authorized_action"],
                         "POST /api/home_alarm/backup/restore")

    async def test_individual_rf_import_skips_duplicates_and_replaces_only_conflicts(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        self.manager._sensor_models["sensor"].total_recognition_attempts = 19
        imported = {"paired_sensors": {"incoming": {
            "name": "Imported", "type": "pir", "signature": ["1234567"],
            "model": {**self.manager.export_model("sensor"), "total_recognition_attempts": 5}}}}
        async with self.rf.control():
            result = await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                RFRequest({"strategy": "add_safe", "data": imported}))
        self.assertEqual(result.payload["applied"]["skipped"], ["incoming"])
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 19)
        imported["paired_sensors"]["incoming"]["signature"].append("7654321")
        async with self.rf.control():
            result = await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                RFRequest({"strategy": "replace_conflicts", "data": imported}))
        self.assertEqual(result.payload["applied"]["replaced"], ["sensor"])
        self.assertEqual(set(self.manager._sensor_models), {"sensor"})
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 5)
        self.assertIn("front_contact", self.runtime.data["sensor_manager"]["sensors"])
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["signature"],
                         ["1234567", "7654321"])

    async def test_individual_rf_import_config_failure_restores_models_and_managed_bindings(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        before = copy.deepcopy(self.runtime.data)
        imported = {"paired_sensors": {"new": {
            "name": "New", "type": "pir", "signature": ["7654321"]}}}
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("config denied")):
            with self.assertRaisesRegex(OSError, "config denied"):
                async with self.rf.control():
                    await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                        RFRequest({"strategy": "full_replace", "data": imported}))
        self.assertEqual(self.runtime.data["rf_bridge"], before["rf_bridge"])
        self.assertEqual(self.runtime.data["sensor_manager"], before["sensor_manager"])
        self.assertEqual(set(self.manager._sensor_models), {"sensor"})
        await self._reopen()
        self.assertEqual(set(self.runtime.data["rf_bridge"]["paired_sensors"]), {"sensor"})

    async def test_individual_rf_import_failed_activation_retries_committed_backup(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        imported = {"paired_sensors": {"sensor": {
            "name": "Imported", "type": "pir", "signature": ["1234567"],
            "model": {**self.manager.export_model("sensor"), "total_recognition_attempts": 5}}}}
        original = self.rf.journal.append

        async def fail_activation(owner, changes):
            if any(tuple(change["path"]) == ("activated_transaction",) for change in changes):
                raise OSError("activation denied")
            return await original(owner, changes)

        with patch.object(self.rf.journal, "append", fail_activation):
            with self.assertRaisesRegex(OSError, "activation denied"):
                async with self.rf.control():
                    await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
                        RFRequest({"strategy": "full_replace", "data": imported}))
        self.assertTrue(self.rf.metrics["activation_pending"])
        self.assertEqual(self.runtime._store.value["rf_bridge"]["paired_sensors"]["sensor"]["name"],
                         "Imported")
        async with self.rf.control():
            self.assertFalse(self.rf.metrics["activation_pending"])
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 5)
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                         ["total_recognition_attempts"], 5)

    async def test_individual_rf_backup_access_and_invalid_import_are_nonmutating(self):
        routes = rf_backup_handlers(self.runtime, self.manager)
        before = copy.deepcopy(self.runtime.data)
        for view_name, method, payload in (
            ("RFBridgeSensorExportView", "get", None),
            ("RFBridgeSensorImportValidateView", "post", {}),
            ("RFBridgeSensorImportApplyView", "post", {}),
        ):
            response = await getattr(routes[view_name](self.runtime._hass), method)(
                RFRequest(payload, admin=False))
            self.assertEqual(response.status, 403)
        response = await routes["RFBridgeSensorImportApplyView"](self.runtime._hass).post(
            RFRequest({"strategy": "full_replace", "data": {"paired_sensors": {
                "bad": {"type": "pir", "signature": []}}}}))
        self.assertEqual(response.status, 400)
        self.assertEqual(self.runtime.data, before)
        self.assertFalse(self.runtime._store.saves)

    async def test_panel_rf_restore_modes_commit_and_replay_learning(self):
        for mode in ("selective", "full_replace", "merge_safe"):
            with self.subTest(mode=mode):
                backup = await self._backup_manager()
                self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
                source = copy.deepcopy(self.runtime.data)
                if mode == "merge_safe":
                    source["rf_bridge"]["paired_sensors"]["new"] = {
                        "name": "Merged", "type": "pir", "signature": ["7654321"],
                        "model": {**self.manager.export_model("sensor"), "total_recognition_attempts": 7}}
                else:
                    source["rf_bridge"]["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"] = 7
                raw, _ = backup_module.build_portable_archive(source, sections=["rf_bridge"])
                plan = await backup.create_plan(raw, sections=["rf_bridge"], mode=mode)
                result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
                self.assertTrue(result["ok"], result)
                sensor_id = "new" if mode == "merge_safe" else "sensor"
                self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"][sensor_id]["model"]
                                 ["total_recognition_attempts"], 7)
                self.assertEqual(self.runtime._store.value["_rf_storage"], self.rf.active_metadata)
                self.rf._cleanup_admitted = True
                await self.rf.cleanup_generations()
        await self._reopen()
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["new"]["model"]
                         ["total_recognition_attempts"], 7)

    async def test_individual_rf_import_legacy_layout_restores_and_rolls_back(self):
        legacy = _runtime(canonical_value())
        await legacy.load()
        pairing = pm.PairingManager()
        pairing.ensure_model("sensor", ownership=self.ownership, user_type="pir")
        legacy.data["rf_bridge"] = {"enabled": True, "settings": {}, "bursts": [],
            "paired_sensors": {"sensor": {"name": "Old", "type": "pir", "signature": ["1234567"],
                "model": pairing.export_model("sensor")}}}
        routes = rf_backup_handlers(legacy, pairing)
        imported = {"paired_sensors": {"sensor": {
            "name": "Imported", "type": "pir", "signature": ["1234567"],
            "model": {**pairing.export_model("sensor"), "total_recognition_attempts": 5}}}}
        try:
            self.assertFalse(legacy._rf_runtime.enabled)
            view = routes["RFBridgeSensorImportApplyView"](legacy._hass)
            result = await view.post(RFRequest({"strategy": "full_replace", "data": imported}))
            self.assertEqual(result.status, 200)
            self.assertEqual(legacy._store.value["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                             ["total_recognition_attempts"], 5)
            self.assertIn("sensor", legacy._store.value["sensor_manager"]["sensors"])
            before = copy.deepcopy(legacy.data)
            imported["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"] = 99
            with patch.object(legacy._store, "async_save", side_effect=OSError("denied")):
                with self.assertRaises(OSError):
                    await view.post(RFRequest({"strategy": "full_replace", "data": imported}))
            self.assertEqual(legacy.data, before)
            self.assertEqual(pairing._sensor_models["sensor"].total_recognition_attempts, 5)
        finally:
            await legacy.async_shutdown()

    async def test_panel_restore_commits_managed_rf_mirror_before_manager_reload(self):
        backup = await self._backup_manager()
        routes = rf_backup_handlers(self.runtime, self.manager)
        self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
        source = await backup._logical_snapshot()
        source["rf_bridge"]["paired_sensors"]["new"] = {
            "name": "Restored", "type": "pir", "signature": ["7654321"],
            "model": self.manager.export_model("sensor")}
        raw, _ = backup_module.build_portable_archive(source, sections=["rf_bridge"])
        plan = await backup.create_plan(raw, sections=["rf_bridge"], mode="selective")
        reloaded = []

        async def reload_manager():
            self.assertIn("new", self.runtime._store.value["sensor_manager"]["sensors"])
            for sensor_id, sensor in self.runtime.data["rf_bridge"]["paired_sensors"].items():
                routes["manager"].sync_managed_sensor(sensor_id, sensor)
            reloaded.append(True)

        routes["manager"].async_reload = reload_manager
        result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        self.assertTrue(reloaded)
        self.assertEqual(self.runtime.data["sensor_manager"]["sensors"],
                         self.runtime._store.value["sensor_manager"]["sensors"])
        await self._reopen()
        self.assertIn("new", self.runtime.data["sensor_manager"]["sensors"])

    async def test_individual_rf_import_current_layout3_replays_without_rf_migration(self):
        legacy = _runtime(canonical_value())
        await legacy.load()
        pairing = pm.PairingManager()
        pairing.ensure_model("sensor", ownership=self.ownership, user_type="pir")
        legacy.data["rf_bridge"] = {"enabled": True, "settings": {}, "bursts": [],
            "paired_sensors": {"sensor": {"name": "Old", "type": "pir", "signature": ["1234567"],
                "model": pairing.export_model("sensor")}}}
        journal_root = str(self.path / "layout3-history")
        legacy._split_layout.journal_root = journal_root
        legacy._rf_runtime.root = self.path / "layout3-rf"
        reopened = None
        try:
            await legacy._admit_journal_storage()
            self.assertEqual(legacy.data["_storage_layout"]["version"], 3)
            self.assertFalse(legacy._rf_runtime.enabled)
            routes = rf_backup_handlers(legacy, pairing)
            imported = {"paired_sensors": {"sensor": {
                "name": "Restored", "type": "pir", "signature": ["1234567"],
                "model": {**pairing.export_model("sensor"), "total_recognition_attempts": 5}}}}
            response = await routes["RFBridgeSensorImportApplyView"](legacy._hass).post(
                RFRequest({"strategy": "full_replace", "data": imported}))
            self.assertEqual(response.status, 200)
            legacy._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
            legacy.data["users"][0]["pin_hash"] = "test-only-admin-hash"
            await legacy.save(include_history=False)
            backup = backup_module.SystemBackupManager(legacy._hass, legacy)
            backup._store = type(legacy._store)(None)
            await backup.async_setup()
            source = await backup._logical_snapshot()
            source["ui"]["language"] = "pt-PT"
            raw, _ = backup_module.build_portable_archive(source, sections=["system", "rf_bridge"])
            plan = await backup.create_plan(raw, sections=None, mode="full_replace")

            async def reload_manager():
                for sensor_id, sensor in legacy.data["rf_bridge"]["paired_sensors"].items():
                    routes["manager"].sync_managed_sensor(sensor_id, sensor)

            routes["manager"].async_reload = reload_manager
            result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
            self.assertTrue(result["ok"], result)
            pointer = copy.deepcopy(legacy._store.value)
            await legacy.async_shutdown()
            reopened = _runtime(pointer)
            reopened._split_layout.journal_root = journal_root
            reopened._rf_runtime.root = self.path / "layout3-rf"
            await reopened.load()
            self.assertFalse(reopened._rf_runtime.enabled)
            self.assertEqual(reopened.data["ui"]["language"], "pt-PT")
            self.assertIn("sensor", reopened.data["sensor_manager"]["sensors"])
            self.assertEqual(reopened.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                             ["total_recognition_attempts"], 5)
        finally:
            await legacy.async_shutdown()
            if reopened is not None:
                await reopened.async_shutdown()

    async def test_panel_complete_archive_preserves_private_authority_and_pending_learning(self):
        backup = await self._backup_manager()
        self.runtime._hass.states = types.SimpleNamespace(async_entity_ids=lambda: [])
        self.manager._sensor_models["sensor"].total_recognition_attempts = 7
        self.runtime.data["rf_bridge"]["bursts"].append({"id": "pending-export"})
        source = await backup._logical_snapshot()
        raw, _ = backup_module.build_portable_archive(source, options={"include_rf_evidence": True})
        inspected = backup_module.inspect_portable_archive(raw)
        exported = inspected["backup"]["sections"]["rf_bridge"]
        self.assertEqual(exported["paired_sensors"]["sensor"]["model"]["total_recognition_attempts"], 7)
        self.assertEqual(exported["bursts"], [{"id": "pending-export"}])
        self.assertNotIn("test-only-admin-hash", backup_module._canonical(inspected["backup"]).decode())
        old_hash = self.runtime.data["users"][0]["pin_hash"]
        self.manager._sensor_models["sensor"].total_recognition_attempts = 19
        plan = await backup.create_plan(raw, sections=None, mode="full_replace")
        result = await backup.apply_plan(plan["plan_id"], plan["plan_checksum"])
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.runtime.data["users"][0]["pin_hash"], old_hash)
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 7)
        await self._reopen()
        self.assertEqual(self.runtime.data["users"][0]["pin_hash"], old_hash)
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                         ["total_recognition_attempts"], 7)

    async def test_cancelled_manager_reload_finishes_before_rollback(self):
        backup = await self._backup_manager()
        target = await backup.create_snapshot("target")
        entered, release = asyncio.Event(), asyncio.Event()
        calls = []

        async def reload_manager():
            calls.append("started")
            if len(calls) == 1:
                entered.set()
                await release.wait()
            calls.append("finished")

        self.runtime._hass.data[backup_module.DOMAIN] = {
            "rf_bridge_manager": types.SimpleNamespace(async_reload=reload_manager)}
        restoring = asyncio.create_task(backup.restore_snapshot(target["id"]))
        try:
            await asyncio.wait_for(entered.wait(), 3)
            restoring.cancel()
            await asyncio.sleep(0.02)
            self.assertFalse(restoring.done())
            self.assertEqual(calls, ["started"])
        finally:
            release.set()
        with self.assertRaises(asyncio.CancelledError):
            await asyncio.wait_for(restoring, 5)
        self.assertEqual(calls, ["started", "finished", "started", "finished"])
        self.assertEqual(backup._state["journal"]["status"], "rolled_back")

    async def test_migration_keeps_logical_model_and_removes_it_from_configuration(self):
        self.assertEqual(self.runtime.data["_storage_layout"]["version"], 4)
        self.assertEqual(self.runtime.data["schema_version"], 1)
        self.assertEqual(self.runtime._store.value["schema_version"], 2)
        self.assertNotIn("model", self.runtime._store.value["rf_bridge"]["paired_sensors"]["sensor"])
        self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"],
                         self.manager.export_model("sensor"))
        self.assertFalse((self.rf.journal.directory / "purge_recovery.json").exists())
        archive = await self.rf.recovery.async_load()
        self.assertIn("model", archive["logical_source"]["rf_bridge"]["paired_sensors"]["sensor"])

    async def test_every_model_field_has_audited_ownership(self):
        model = self.manager._sensor_models["sensor"]
        self.assertEqual(set(model.serialize()) - {"model_version"}, tracking.MODEL_FIELDS)
        self.assertEqual({field.name for field in fields(model)},
                         tracking.MODEL_FIELDS | tracking.NONPERSISTED_MODEL_FIELDS)

    async def test_policy_projection_cannot_promote_truthy_strings_to_manual_authority(self):
        policy = rf_module.operator_policy({"model": {
            "anomaly_candidates": {"code": {"associated": "false", "dismissed": "false"}},
            "code_evidence": {"code": {"pinned": "false", "role": "anchor_primary"}}}})
        self.assertEqual(policy, {"associations": {}, "dismissals": {}, "pinned_roles": {}})

    async def test_leaf_observations_replay_without_config_writes_or_model_export(self):
        model = self.manager._sensor_models["sensor"]
        with patch.object(type(model), "serialize", side_effect=AssertionError("whole model export")):
            model.total_recognition_attempts += 1
            model.code_evidence["new"] = pm.CodeEvidence(code="new")
            model.code_evidence["new"].times_seen_total += 1
            model.recent_detection_window.append({"codes": ["new"], "ts": 1.0})
            self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["last_state"] = "motion"
            await self.rf.flush("observation")
        self.assertEqual(len(self.runtime._store.saves), 0)
        payload, recovery = await self.rf.journal.load()
        epoch = self.runtime.data["_rf_storage"]["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())
        self.assertEqual(payload["models"][epoch]["last_state"], "motion")
        self.assertEqual(recovery, [])

    async def test_normal_config_save_does_not_copy_learning_collections(self):
        model = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
        class CannotCopy(dict):
            def __deepcopy__(self, memo): raise AssertionError("RF model copied by config save")
        dict.__setitem__(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"], "model", CannotCopy(model))
        await self.runtime.save(include_history=False)
        self.assertNotIn("model", self.runtime._store.value["rf_bridge"]["paired_sensors"]["sensor"])

    async def test_control_candidate_does_not_change_live_recognition_while_config_save_waits(self):
        started, release = asyncio.Event(), asyncio.Event()
        original_save = self.runtime._store.async_save

        async def blocked(value):
            if value.get("_rf_storage", {}).get("transaction"):
                started.set()
                await release.wait()
            await original_save(value)

        async def change():
            async with self.rf.control():
                self.manager._sensor_models["sensor"].recognition_mode = "no_trigger_capable_codes"
                self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"] = "Renamed"
                await self.runtime.save_rf_configuration()

        with patch.object(self.runtime._store, "async_save", blocked):
            changing = asyncio.create_task(change())
            await asyncio.wait_for(started.wait(), 2)
            live = self.manager._sensor_models["sensor"]
            self.assertEqual(live.recognition_mode, "normal")
            self.assertEqual(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["name"], "Test")
            live.total_recognition_attempts += 5
            await asyncio.wait_for(self.rf.flush("concurrent_observation"), 1)
            release.set()
            await changing
        self.assertEqual(self.manager._sensor_models["sensor"].recognition_mode, "no_trigger_capable_codes")
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 5)
        payload, _ = await self.rf.journal.load()
        epoch = self.runtime.data["_rf_storage"]["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 5)

    async def test_failed_config_commit_preserves_old_model_and_concurrent_observations(self):
        old_epoch = self.runtime.data["_rf_storage"]["epochs"]["sensor"]
        async with self.rf.control():
            self.manager._sensor_models["sensor"].recognition_mode = "no_trigger_capable_codes"
            with patch.object(self.runtime._store, "async_save", side_effect=OSError("config failure")):
                with self.assertRaises(OSError):
                    await self.runtime.save_rf_configuration()
        self.assertEqual(self.manager._sensor_models["sensor"].recognition_mode, "normal")
        self.assertEqual(self.runtime.data["_rf_storage"]["epochs"]["sensor"], old_epoch)

    async def test_blocked_each_rf_merge_stage_cannot_block_journal_or_configuration(self):
        for stage in ("replay", "snapshot_write", "snapshot_verify", "publication", "cleanup"):
            with self.subTest(stage=stage):
                self.manager._sensor_models["sensor"].total_recognition_attempts += 1
                await self.rf.flush("before_merge")
                entered, release = threading.Event(), threading.Event()
                cooperate, atomic = self.rf.journal._cooperate, self.rf.journal._atomic_json
                cleanup = self.rf.journal._release_private_payload

                def at_step(**kwargs):
                    if self.rf.journal.metrics["merge_stage"] == stage and not entered.is_set():
                        entered.set(); release.wait()
                    return cooperate(**kwargs)

                def at_publication(name, *args, **kwargs):
                    if stage == "publication" and name == "checkpoint.json" and not entered.is_set():
                        entered.set(); release.wait()
                    return atomic(name, *args, **kwargs)

                def at_cleanup(payload):
                    if stage == "cleanup" and not entered.is_set():
                        entered.set()
                        release.wait()
                    return cleanup(payload)

                with patch.object(self.rf.journal, "_cooperate", at_step), patch.object(
                        self.rf.journal, "_atomic_json", at_publication), patch.object(
                        self.rf.journal, "_release_private_payload", at_cleanup):
                    merging = asyncio.create_task(self.rf.journal.merge())
                    self.assertTrue(await asyncio.to_thread(entered.wait, 2))
                    try:
                        self.manager._sensor_models["sensor"].total_recognition_attempts += 1
                        await asyncio.wait_for(self.rf.flush("during_merge"), 1)
                        await asyncio.wait_for(self.runtime.save(include_history=False), 1)
                        self.runtime.data["sensor_stats"]["sensor"] = {"count": 2}
                        self.runtime.record_history_change(("sensor_stats", "sensor"))
                        self.assertTrue(await asyncio.wait_for(self.runtime.flush_history("during_rf_merge"), 1))
                    finally:
                        release.set()
                        await merging

    async def test_runtime_projection_preserves_bounded_window_trimming(self):
        model = self.manager._sensor_models["sensor"]
        for index in range(125):
            model.recent_detection_window.append({"codes": [str(index)], "ts": index})
        await self.rf.flush("window")
        payload, _ = await self.rf.journal.load()
        epoch = self.runtime.data["_rf_storage"]["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["recent_detection_window"],
                         model.serialize()["recent_detection_window"])

    async def test_closed_instance_releases_workers_and_rejects_late_writes(self):
        model = self.manager._sensor_models["sensor"]
        model.total_recognition_attempts += 1
        await self.rf.close()
        await self.rf.close()
        self.assertFalse(self.rf.journal._worker_futures)
        self.assertTrue(self.rf.journal._closed)
        self.assertTrue(self.rf._runner is None or self.rf._runner.done())
        with self.assertRaisesRegex(RuntimeError, "closed"):
            model.total_recognition_attempts += 1

    async def test_nested_window_edits_and_set_deltas_replay_exactly(self):
        model = self.manager._sensor_models["sensor"]
        model.recent_detection_window.append({"codes": ["1"], "ts": 1})
        model.recent_detection_window[0]["codes"].append("2")
        model.recent_detection_window.appendleft({"codes": ["3"], "ts": 2})
        model.recent_detection_window[1]["ts"] = 4
        model.recent_detection_window.popleft()
        model.recent_detection_window[0]["ts"] = 5
        model.observed_owned_codes.add("9")
        model.observed_owned_codes.add("8")
        model.observed_owned_codes.discard("9")
        await self.rf.flush("nested")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_nested_record_fields_have_explicit_owners(self):
        for name, expected in tracking.NESTED_MODEL_FIELDS.items():
            record = getattr(pm, name)
            self.assertEqual({field.name for field in fields(record)}, expected, name)

    async def test_record_scalar_fast_path_preserves_types_and_unchanged_fields(self):
        evidence = pm.CodeEvidence(code="1234567")
        changes = []
        tracking.watch(evidence, lambda *change: changes.append(change), ("evidence",))
        for field in fields(evidence):
            setattr(evidence, field.name, getattr(evidence, field.name))
        self.assertEqual(changes, [])
        evidence.times_seen_total = 1
        evidence.times_seen_total = 1.0
        evidence.times_seen_total = True
        self.assertEqual([type(change[2]) for change in changes], [int, float, bool])
        evidence.first_seen_ts = 1.25
        evidence.first_seen_ts = float("1.25")
        evidence.first_seen_ts = None
        self.assertEqual(changes[-2:], [
            ("set", ("evidence", "first_seen_ts"), 1.25),
            ("set", ("evidence", "first_seen_ts"), None),
        ])
        self.assertIsNone(evidence.first_seen_ts)
        evidence.last_seen_ts = 0.0
        evidence.last_seen_ts = -0.0
        self.assertEqual(math.copysign(1, evidence.last_seen_ts), -1)

    async def test_rf_deltas_do_not_collect_unused_history_row_metadata(self):
        model = self.manager._sensor_models["sensor"]
        model.total_recognition_attempts += 1
        model.recent_detection_window.append({"codes": ["1234567"], "ts": 1})
        self.assertTrue(self.rf.mutations.pending)
        self.assertEqual(self.rf.mutations.sources, {})
        self.assertEqual(self.rf.mutations.anchors, {})
        self.assertEqual(self.rf.mutations.appended_rows, {})
        await self.rf.flush("rf_only_metadata")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_repeated_scalar_paths_are_immutable_and_replay_in_order(self):
        model = self.manager._sensor_models["sensor"]
        start = len(self.rf.mutations.pending)
        model.total_recognition_attempts = 11
        model.total_recognition_attempts = 12
        changes = self.rf.mutations.pending[start:]
        self.assertEqual([change["value"] for change in changes], [11, 12])
        self.assertIsInstance(changes[0]["path"], tuple)
        self.assertIs(changes[0]["path"], changes[1]["path"])
        await self.rf.flush("shared_paths")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_scalar_projection_fast_path_matches_replay_after_structural_changes(self):
        expected = copy.deepcopy(self.rf.payload)
        path = rf_module.MutationPath(("anchors", "bridge", "value"))
        operations = [("set", path, 1), ("set", path, 1.25), ("set", path, False),
                      ("set", path, None), ("set", path, "changed"),
                      ("set", ("anchors", "bridge"), {"replacement": True}),
                      ("set", path, 2), ("delete", ("anchors", "bridge"), None),
                      ("set", path, 3)]
        for operation, address, value in operations:
            self.rf.record(operation, address, value)
            rf_module.apply_operations(expected, [self.rf.mutations.pending[-1]])
            self.assertEqual(self.rf.payload, expected)
        await self.rf.flush("scalar_projection")
        payload, _ = await self.rf.journal.load()
        self.assertEqual(payload, expected)

    async def test_synchronous_evidence_coalescing_preserves_projection_and_net_changes(self):
        model = self.manager._sensor_models["sensor"]
        model.code_evidence["1234567"] = pm.CodeEvidence(code="1234567")
        await self.rf.flush("seed")
        evidence = model.code_evidence["1234567"]
        original_role = evidence.role
        projection = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
        with self.rf._coalesce_code_evidence():
            evidence.role = "temporary"
            self.assertEqual(projection["code_evidence"]["1234567"]["role"], "temporary")
            evidence.role = original_role
            with self.rf._coalesce_code_evidence():
                evidence.last_role_change_ts = 42.0
        self.assertEqual(len(self.rf.mutations.pending), 1)
        self.assertEqual(self.rf.mutations.pending[0]["path"][-1], "last_role_change_ts")
        await self.rf.flush("coalesced")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_evidence_coalescing_keeps_structural_and_exception_boundaries(self):
        model = self.manager._sensor_models["sensor"]
        model.code_evidence["1234567"] = pm.CodeEvidence(code="1234567")
        await self.rf.flush("seed")
        with self.assertRaisesRegex(RuntimeError, "calculation"):
            with self.rf._coalesce_code_evidence():
                model.code_evidence["1234567"].times_seen_total = 1
                model.code_evidence["1234567"] = pm.CodeEvidence(code="1234567")
                model.code_evidence["1234567"].times_seen_total = 2
                raise RuntimeError("calculation")
        changes = self.rf.mutations.pending
        self.assertEqual([len(change["path"]) for change in changes], [6, 5, 6])
        self.assertEqual(changes[0]["value"], 1)
        self.assertEqual(changes[1]["value"]["times_seen_total"], 0)
        self.assertEqual(changes[2]["value"], 2)
        self.assertIsNone(self.rf._code_evidence_batch)
        await self.rf.flush("exception")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_evidence_coalescing_never_crosses_flush_or_observation_boundaries(self):
        model = self.manager._sensor_models["sensor"]
        model.code_evidence["1234567"] = pm.CodeEvidence(code="1234567")
        await self.rf.flush("seed")
        evidence = model.code_evidence["1234567"]
        with self.rf._coalesce_code_evidence():
            evidence.times_seen_total = 1
            self.assertTrue(await self.rf.flush("explicit_boundary"))
            payload, _ = await self.rf.journal.load()
            epoch = self.rf.active_metadata["epochs"]["sensor"]
            self.assertEqual(payload["models"][epoch]["model"]["code_evidence"]["1234567"]["times_seen_total"], 1)
            evidence.times_seen_total = 2
        with self.rf._coalesce_code_evidence():
            evidence.times_seen_total = 1
        self.assertEqual([change["value"] for change in self.rf.mutations.pending], [2, 1])
        await self.rf.flush("observations")
        payload, _ = await self.rf.journal.load()
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_trigger_guard_cache_invalidates_for_all_review_map_mutations(self):
        model = self.manager._sensor_models["sensor"]

        def check():
            plain = copy.deepcopy(model)
            expected = self.manager._anomaly_trigger_blocked_codes(plain)
            actual = self.manager._anomaly_trigger_blocked_codes(model)
            self.assertEqual(actual, expected)
            self.assertIsInstance(actual, set)
            self.assertIsNot(actual, self.manager._anomaly_trigger_blocked_codes(model))
            for code in ("one", "two", "three", "four", "five", "six", "missing"):
                self.assertEqual(self.manager._code_blocks_auto_trigger(model, code), code in expected)
            cached = model.__dict__["_rf_trigger_blocked"]
            self.assertIsInstance(cached, frozenset)
            self.manager._code_blocks_auto_trigger(model, "missing")
            self.assertIs(model.__dict__["_rf_trigger_blocked"], cached)

        for field in ("anomaly_candidates", "associated_codes", "dismissed_anomalies"):
            with self.subTest(field=field):
                factory = (lambda code: pm.AnomalyCandidate(code=code)) if field == "anomaly_candidates" else lambda code: {"code": code}
                setattr(model, field, {"one": factory("one"), "two": factory("two")})
                check()
                mapping = getattr(model, field)
                mapping["three"] = factory("three")
                check()
                mapping.pop("one")
                check()
                mapping.setdefault("four", factory("four"))
                check()
                mapping.update({"five": factory("five")})
                check()
                mapping.popitem()
                check()
                mapping |= {"six": factory("six")}
                check()
                del mapping["two"]
                check()
                mapping.clear()
                check()
        await self.rf.flush("guard_mutations")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], model.serialize())

    async def test_trigger_guard_cache_is_private_and_rebinds_without_stale_keys(self):
        model = self.manager._sensor_models["sensor"]
        model.anomaly_candidates["one"] = pm.AnomalyCandidate(code="one")
        self.assertTrue(self.manager._code_blocks_auto_trigger(model, "one"))
        cached = model.__dict__["_rf_trigger_blocked"]
        with self.assertRaises(AttributeError):
            cached.add("other")
        model.anomaly_candidates["one"].times_seen += 1
        self.assertIsNone(model.__dict__["_rf_trigger_blocked"])
        self.assertTrue(self.manager._code_blocks_auto_trigger(model, "one"))
        copied = copy.deepcopy(model)
        self.assertNotIn("_rf_trigger_blocked", copied.__dict__)
        changes = []
        tracking.watch(copied, lambda *change: changes.append(change), ("new",))
        self.assertTrue(self.manager._code_blocks_auto_trigger(copied, "one"))
        copied.anomaly_candidates = {"two": pm.AnomalyCandidate(code="two")}
        self.assertFalse(self.manager._code_blocks_auto_trigger(copied, "one"))
        self.assertTrue(self.manager._code_blocks_auto_trigger(copied, "two"))
        self.assertTrue(self.manager._code_blocks_auto_trigger(model, "one"))
        self.assertEqual(changes[-1][1], ("new", "anomaly_candidates"))

    async def test_trigger_guard_cache_survives_control_rollback_and_replacement(self):
        model = self.manager._sensor_models["sensor"]
        model.anomaly_candidates["one"] = pm.AnomalyCandidate(code="one")
        self.assertTrue(self.manager._code_blocks_auto_trigger(model, "one"))
        cached = model.__dict__["_rf_trigger_blocked"]
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("configuration")):
            with self.assertRaisesRegex(OSError, "configuration"):
                async with self.rf.control():
                    self.manager._sensor_models["sensor"].anomaly_candidates.clear()
                    await self.runtime.save_rf_configuration()
        self.assertIs(self.manager._sensor_models["sensor"], model)
        self.assertIs(model.__dict__["_rf_trigger_blocked"], cached)
        self.assertTrue(self.manager._code_blocks_auto_trigger(model, "one"))
        async with self.rf.control():
            self.manager._sensor_models["sensor"].anomaly_candidates.clear()
            await self.runtime.save_rf_configuration()
        replacement = self.manager._sensor_models["sensor"]
        self.assertFalse(self.manager._code_blocks_auto_trigger(replacement, "one"))
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], replacement.serialize())

    async def test_scalar_path_cache_rebinds_when_records_move(self):
        evidence = pm.CodeEvidence(code="1234567")
        changes = []
        callback = lambda *change: changes.append(change)
        records = tracking.watch([evidence], callback, ("first",))
        evidence.times_seen_total = 1
        original_path = changes[-1][1]
        records.insert(0, pm.CodeEvidence(code="7654321"))
        evidence.times_seen_total = 2
        self.assertEqual(changes[-1][1], ("first", 1, "times_seen_total"))
        tracking.watch(records, callback, ("replacement",))
        evidence.times_seen_total = 3
        self.assertEqual(changes[-1][1], ("replacement", 1, "times_seen_total"))
        self.assertEqual(original_path, ("first", 0, "times_seen_total"))
        self.assertIs(records[1], evidence)

    async def test_scalar_watch_shortcut_preserves_subclass_serialization(self):
        def unexpected_callback(*args):
            self.fail("watching a scalar must not record a mutation")

        for value in (None, True, 100_000, -0.0, "code"):
            self.assertIs(tracking.watch(value, unexpected_callback, ()), value)
            self.assertIs(tracking.serial_value(value), value)

        class SerializedInt(int):
            def serialize(self):
                return {"number": int(self)}

        value = SerializedInt(7)
        self.assertIs(tracking.watch(value, unexpected_callback, ()), value)
        self.assertEqual(tracking.serial_value(value), {"number": 7})

    async def test_configuration_rollback_cannot_journal_learning_deletions(self):
        config_lock = importlib.import_module(storage_module.__package__ + ".config_lock")
        original = layout.configuration_snapshot(self.runtime.data)
        model_projection = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
        self.manager._sensor_models["sensor"].total_recognition_attempts += 3
        sequence = self.rf.mutations.sequence
        config_lock.restore_configuration_snapshot(self.runtime.data, original)
        self.assertEqual(self.rf.mutations.sequence, sequence)
        self.assertIs(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"], model_projection)
        await self.rf.flush("after_rollback")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 3)

    async def test_configuration_normalization_preserves_projection_and_journal(self):
        model_projection = self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
        self.runtime.data["ui"].pop("clock_format", None)
        sequence = self.rf.mutations.sequence
        await self.runtime.save(include_history=False)
        self.assertEqual(self.rf.mutations.sequence, sequence)
        self.assertIs(self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]["model"], model_projection)
        self.manager._sensor_models["sensor"].total_recognition_attempts += 1
        await self.rf.flush("after_repair")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], self.manager.export_model("sensor"))

    async def test_identical_learning_sequences_keep_recognition_and_replay_equal(self):
        plain = pm.PairingManager()
        plain._sensor_models = copy.deepcopy(self.manager._sensor_models)
        for index in range(60):
            codes = ["1234567"] + (["9999999"] if index % 3 == 0 else [])
            for manager in (plain, self.manager):
                manager.record_recognition_attempt("sensor")
                manager.record_recognized_burst("sensor")
                manager.ingest_activation("sensor", codes, 1_000_000 + index * 15)
            self.assertEqual(plain.export_model("sensor"), self.manager.export_model("sensor"))
        await self.rf.flush("learning_sequence")
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"], plain.export_model("sensor"))

    async def test_explicit_reset_does_not_fork_concurrent_old_incarnation_learning(self):
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.runtime._store.async_save

        async def blocked(value):
            entered.set()
            await release.wait()
            await original(value)

        async def reset():
            async with self.rf.control():
                self.manager.reset_sensor_model("sensor")
                await self.runtime.save_rf_configuration()

        with patch.object(self.runtime._store, "async_save", blocked):
            task = asyncio.create_task(reset())
            await asyncio.wait_for(entered.wait(), 2)
            self.manager._sensor_models["sensor"].total_recognition_attempts += 5
            release.set()
            await task
        self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 0)

    async def test_bridge_anchors_are_journaled_without_config_save(self):
        self.runtime.data["rf_bridge"]["anchors"] = {}
        self.rf.attach_data(self.runtime.data)
        self.runtime.data["rf_bridge"]["anchors"]["bridge"] = {"boot_epoch": "now"}
        await self.rf.flush("boot")
        payload, _ = await self.rf.journal.load()
        self.assertEqual(payload["anchors"], {"bridge": {"boot_epoch": "now"}})
        self.assertEqual(self.runtime._store.saves, [])

    async def test_bulk_preparation_preserves_observations_during_catalog_io(self):
        candidate = copy.deepcopy(self.runtime.data)
        original = self.rf.catalog.async_save

        async def observe(value):
            self.manager._sensor_models["sensor"].total_recognition_attempts += 1
            await original(value)

        self.runtime.begin_system_restore()
        try:
            with patch.object(self.rf.catalog, "async_save", observe):
                await self.rf.prepare_generation(candidate)
            self.runtime.data["_rf_storage"] = candidate["_rf_storage"]
            await self.rf.commit_generation()
            self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 1)
            payload, _ = await self.rf.journal.load()
            epoch = self.rf.active_metadata["epochs"]["sensor"]
            self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 1)
        finally:
            self.runtime._system_restore_active = False

    async def test_bulk_append_failure_keeps_observations_for_retry(self):
        candidate = copy.deepcopy(self.runtime.data)
        self.runtime.begin_system_restore()
        try:
            await self.rf.prepare_generation(candidate)
            self.manager._sensor_models["sensor"].total_recognition_attempts += 7
            captured = self.rf.mutations.capture()
            original_paths = [change["path"] for change in captured]
            original_epoch = self.rf.active_metadata["epochs"]["sensor"]
            self.runtime.data["_rf_storage"] = candidate["_rf_storage"]
            old_journal = self.rf.journal
            with patch.object(self.rf._staged["journal"], "append", side_effect=OSError("append")):
                with self.assertRaises(OSError):
                    await self.rf.commit_generation()
            self.assertIs(self.rf.journal, old_journal)
            self.assertTrue(self.rf.mutations.pending)
            self.assertEqual([change["path"] for change in captured], original_paths)
            self.assertTrue(all(path[1] == original_epoch for path in original_paths))
            await self.rf.commit_generation()
            self.assertEqual(self.manager._sensor_models["sensor"].total_recognition_attempts, 7)
            self.assertFalse(self.rf.mutations.pending)
            self.assertEqual([change["path"] for change in captured], original_paths)
            payload, _ = await self.rf.journal.load()
            epoch = self.rf.active_metadata["epochs"]["sensor"]
            self.assertNotEqual(epoch, original_epoch)
            self.assertEqual(payload["models"][epoch]["model"]["total_recognition_attempts"], 7)
        finally:
            self.runtime._system_restore_active = False

    async def test_committed_control_activation_can_be_retried_without_receipt_replay(self):
        original = self.rf.journal.append
        failed = False

        async def fail_activation(owner, changes):
            nonlocal failed
            if any(tuple(change["path"]) == ("activated_transaction",) for change in changes) and not failed:
                failed = True
                raise OSError("activation")
            return await original(owner, changes)

        async with self.rf.control():
            self.manager._sensor_models["sensor"].recognition_mode = "no_trigger_capable_codes"
            with patch.object(self.rf.journal, "append", fail_activation):
                with self.assertRaises(OSError):
                    await self.runtime.save_rf_configuration()
        self.assertTrue(self.rf.metrics["activation_pending"])
        await self.rf.resolve_control(await self.runtime._store.async_load())
        self.assertFalse(self.rf.metrics["activation_pending"])
        payload, _ = await self.rf.journal.load()
        epoch = self.rf.active_metadata["epochs"]["sensor"]
        self.assertEqual(payload["models"][epoch]["model"]["recognition_mode"], "no_trigger_capable_codes")

    async def test_cleanup_failure_does_not_block_commits(self):
        self.rf._cleanup_admitted = True
        await self.rf.catalog.async_save({"version": 1, "cleanup": ["orphan"]})
        orphan = self.rf.journal.directory_for(self.rf.root, "orphan")
        orphan.mkdir()
        with patch.object(rf_module.shutil, "rmtree", side_effect=OSError("denied")):
            await self.rf.cleanup_generations()
            self.manager._sensor_models["sensor"].total_recognition_attempts += 1
            self.assertTrue(await self.rf.flush("cleanup_blocked"))
        self.assertEqual(self.rf.metrics["cleanup_backlog"], 1)
        await self.rf.cleanup_generations()
        self.assertFalse(orphan.exists())
        self.assertEqual(self.rf.metrics["cleanup_backlog"], 0)

    async def test_reload_replays_acknowledged_learning_before_admission(self):
        self.manager._sensor_models["sensor"].total_recognition_attempts += 11
        await self.rf.flush("before_reload")
        pointer = copy.deepcopy(await self.runtime._store.async_load())
        catalog, recovery = self.rf.catalog, self.rf.recovery
        await self.runtime.async_shutdown()
        replacement = _runtime(pointer)
        replacement._split_layout.journal_root = str(self.path / "history")
        replacement._rf_runtime.root = self.path / "rf"
        replacement._rf_runtime.catalog = catalog
        replacement._rf_runtime.recovery = recovery
        self.runtime = replacement
        await replacement.load()
        self.rf = replacement._rf_runtime
        self.assertEqual(replacement.data["rf_bridge"]["paired_sensors"]["sensor"]["model"]
                         ["total_recognition_attempts"], 11)
        self.assertEqual(replacement.data["_rf_storage"]["generation"], pointer["_rf_storage"]["generation"])
        self.assertIsNone(self.rf.journal._scheduler)

    async def test_committed_corruption_does_not_substitute_an_empty_model(self):
        self.manager._sensor_models["sensor"].total_recognition_attempts += 2
        await self.rf.flush("before_corruption")
        pointer = copy.deepcopy(await self.runtime._store.async_load())
        catalog, recovery = self.rf.catalog, self.rf.recovery
        journal_path = next(self.rf.journal.directory.glob("runtime.*.jsonl"))
        await self.runtime.async_shutdown()
        with journal_path.open("r+b") as handle:
            data = handle.read()
            handle.seek(0)
            handle.write(data.replace(b'"operations"', b'"operationx"', 1))
        replacement = _runtime(pointer)
        replacement._split_layout.journal_root = str(self.path / "history")
        replacement._rf_runtime.root = self.path / "rf"
        replacement._rf_runtime.catalog = catalog
        replacement._rf_runtime.recovery = recovery
        self.runtime = replacement
        with self.assertRaises(storage_module.UnsupportedStorageSchemaError):
            await replacement.load()
        self.assertEqual(replacement._store.saves, [])

    async def test_deleted_sensor_cannot_be_recreated_by_an_old_model_callback(self):
        old_model = self.manager._sensor_models["sensor"]
        async with self.rf.control():
            del self.runtime.data["rf_bridge"]["paired_sensors"]["sensor"]
            await self.runtime.save_rf_configuration()
        sequence = self.rf.mutations.sequence
        old_model.total_recognition_attempts += 1
        self.assertEqual(self.rf.mutations.sequence, sequence)
        self.assertNotIn("sensor", self.rf.active_metadata["epochs"])
        self.assertNotIn("sensor", self.manager._sensor_models)

    async def test_waiting_shared_merge_can_stop_without_blocking_either_writer(self):
        history = self.runtime._split_layout._journal(self.runtime._history_generation)
        entered, release = threading.Event(), threading.Event()
        original = history._merge

        def blocked(*args):
            entered.set()
            release.wait()
            return original(*args)

        self.runtime.data["sensor_stats"]["sensor"] = {"count": 1}
        self.runtime.record_history_change(("sensor_stats", "sensor"))
        await self.runtime.flush_history("prime")
        self.manager._sensor_models["sensor"].total_recognition_attempts += 1
        await self.rf.flush("prime")
        with patch.object(history, "_merge", blocked):
            first = asyncio.create_task(history.merge())
            self.assertTrue(await asyncio.to_thread(entered.wait, 2))
            second = asyncio.create_task(self.rf.journal.merge())
            try:
                await asyncio.sleep(.02)
                self.assertEqual(self.rf.journal.metrics["merge_stage"], "waiting")
                self.manager._sensor_models["sensor"].total_recognition_attempts += 1
                await asyncio.wait_for(self.rf.flush("both_merges"), 1)
                await asyncio.wait_for(self.runtime.save(include_history=False), 1)
                self.rf.journal.stop_merges()
                await asyncio.wait_for(second, 1)
            finally:
                release.set()
                await first
                await second

    async def test_control_cannot_acknowledge_a_restore_deferred_preparation(self):
        self.runtime.begin_system_restore()
        try:
            async with self.rf.control():
                self.manager._sensor_models["sensor"].recognition_mode = "no_trigger_capable_codes"
                with self.assertRaisesRegex(RuntimeError, "rf_control_commit_deferred"):
                    await self.runtime.save_rf_configuration()
            self.assertEqual(self.runtime._store.saves, [])
            self.assertEqual(self.manager._sensor_models["sensor"].recognition_mode, "normal")
        finally:
            self.runtime._system_restore_active = False

    async def test_unreleased_layout_does_not_migrate_normal_admission(self):
        runtime = _runtime(canonical_value())
        runtime._rf_runtime.root = self.path / "gated-rf"
        await runtime.load()
        runtime._split_layout.journal_root = str(self.path / "gated-history")
        try:
            await runtime._admit_journal_storage()
            self.assertEqual(runtime.data["_storage_layout"]["version"], 3)
            self.assertFalse(runtime._rf_runtime.enabled)
            self.assertNotIn("_rf_storage", runtime.data)
            self.assertFalse(runtime._rf_runtime.journals)
            self.assertIsNone(getattr(runtime._rf_runtime, "_owned_root", None))
        finally:
            await runtime.async_shutdown()

    async def test_binding_one_model_does_not_change_legacy_dataclass_assignment(self):
        legacy = pm.PairingManager()
        legacy.ensure_model("legacy", ownership=self.ownership, user_type="pir")
        model = legacy._sensor_models["legacy"]
        self.assertIs(type(model), pm.SensorModel)
        self.assertNotIsInstance(model, tracking.TrackedRecord)
        self.assertIs(type(model.code_evidence["1234567"]), pm.CodeEvidence)

    async def test_cleanup_catalog_failure_does_not_block_admission_or_commits(self):
        with patch.object(self.rf, "cleanup_generations", side_effect=OSError("catalog unavailable")):
            await self.runtime.async_admit_history_cleanup()
            self.assertEqual(self.rf.metrics["cleanup_backlog"], 1)
            self.manager._sensor_models["sensor"].total_recognition_attempts += 1
            self.assertTrue(await self.rf.flush("cleanup_catalog_failure"))


if __name__ == "__main__":
    unittest.main()
