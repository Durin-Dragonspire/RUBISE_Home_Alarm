"""Backlog durability, restart replay, capacity and export-boundary checks."""
from __future__ import annotations

import asyncio
import copy
import errno
import importlib
import json
import threading
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

from tests.test_history_journal import TemporaryWorkspace, HistoryJournal, HistoryMutations, journal_module
from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module

capacity_module = importlib.import_module(storage_module.__package__ + ".storage_capacity")


class BacklogTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temporary = TemporaryWorkspace()
        self.path = Path(self.temporary.name)
        self.journal = HistoryJournal(self.path / "journal", "generation")
        await self.journal.create({"rows": []}, [])
        self.mutations = HistoryMutations()

    async def asyncTearDown(self):
        await self.journal.close()
        self.temporary.cleanup()

    async def reopen(self):
        await self.journal.close()
        self.journal = HistoryJournal(self.path / "journal", "generation")
        return (await self.journal.load())[0]

    async def test_large_backlog_has_bounded_frames_and_commits_the_full_target(self):
        for index in range(31):
            self.mutations.record("append", ("rows",), [{"index": index, "text": "x" * 100}])
        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 4), patch.object(journal_module, "MAX_BATCH_PAYLOAD_BYTES", 900):
            sequence = await self.journal.append(self.mutations.owner, self.mutations.capture())
        self.assertEqual(sequence, 31)
        self.mutations.committed(sequence)
        self.assertEqual(self.mutations.health()["pending_mutation_count"], 0)
        self.assertEqual(self.mutations.pending_bytes, 0)
        frames = [json.loads(line) for file in self.journal.directory.glob("runtime.*.jsonl")
                  for line in file.read_bytes().splitlines()]
        self.assertGreater(len(frames), 1)
        for frame in frames:
            self.assertLessEqual(len(frame["operations"]), 4)
            self.assertLessEqual(sum(len(journal_module.canonical(change)) + 1 for change in frame["operations"]), 900)
        self.assertEqual([row["index"] for row in (await self.reopen())["rows"]], list(range(31)))

    async def test_failed_middle_batch_never_acknowledges_partial_durability(self):
        for index in range(9):
            self.mutations.record("append", ("rows",), [index])
        original = self.journal._append
        calls = 0

        def fail(owner, batch):
            nonlocal calls
            calls += 1
            if calls == 2:
                raise OSError("outage")
            return original(owner, batch)

        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 3), patch.object(self.journal, "_append", fail):
            with self.assertRaises(OSError):
                await self.journal.append(self.mutations.owner, self.mutations.capture())
        self.assertEqual(len(self.mutations.pending), 9)
        self.assertGreater(self.mutations.pending_bytes, 0)
        self.assertEqual((await self.reopen())["rows"], [0, 1, 2])
        sequence = await self.journal.append(self.mutations.owner, self.mutations.capture())
        self.assertEqual(sequence, 9)
        self.mutations.committed(sequence)
        self.assertEqual((await self.reopen())["rows"], list(range(9)))

    async def test_atomic_oversized_mutation_is_not_dropped(self):
        self.mutations.record("append", ("rows",), ["x" * 5000])
        with patch.object(journal_module, "MAX_BATCH_PAYLOAD_BYTES", 100):
            self.assertEqual(await self.journal.append(self.mutations.owner, self.mutations.capture()), 1)
        self.assertEqual(self.journal.metrics["oversized_mutations"], 1)
        self.assertEqual((await self.reopen())["rows"], ["x" * 5000])

    async def test_cancellation_drains_the_actual_writer_through_all_batches(self):
        for index in range(9):
            self.mutations.record("append", ("rows",), [index])
        entered, release = threading.Event(), threading.Event()
        original = self.journal._append
        calls = 0

        def blocked(owner, batch):
            nonlocal calls
            calls += 1
            if calls == 2:
                entered.set()
                if not release.wait(5):
                    raise TimeoutError("test did not release writer")
            return original(owner, batch)

        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 3), patch.object(self.journal, "_append", blocked):
            task = asyncio.create_task(self.journal.append(self.mutations.owner, self.mutations.capture()))
            try:
                self.assertTrue(await asyncio.to_thread(entered.wait, 3))
                self.assertFalse(task.done())
                task.cancel()
                await asyncio.sleep(.02)
                self.assertFalse(task.done(), "cancelling a wrapper must not orphan a running writer")
            finally:
                release.set()
            with self.assertRaises(asyncio.CancelledError):
                await task
        self.assertEqual((await self.reopen())["rows"], list(range(9)))
        # The cancelled caller retains its group until a retry verifies the head.
        self.assertEqual(await self.journal.append(self.mutations.owner, self.mutations.capture()), 9)
        self.assertEqual((await self.reopen())["rows"], list(range(9)))

    async def test_pending_accounting_survives_partial_commits_and_rollback_filtering(self):
        for index in range(5):
            self.mutations.record("set", ("rows", index), {"text": "\U0001f680" * index})
        self.mutations.committed(2)
        self.assertEqual(len(self.mutations.pending), 3)
        self.mutations.pending.pop()
        self.mutations.retain_pending()
        self.assertEqual(self.mutations.pending_bytes, sum(self.mutations.sizes.values()))
        self.assertEqual(len(self.mutations.sizes), 2)
        for change in self.mutations.pending:
            self.assertGreaterEqual(self.mutations.sizes[change["sequence"]], len(journal_module.canonical(change)))

    async def test_repeated_disk_full_restart_and_retry_preserve_acknowledged_prefix(self):
        backlog, attempts = 5000, 50
        for boundary in ("append", "sync", "head_before", "head_after"):
            with self.subTest(boundary=boundary):
                await self.journal.close()
                directory = self.path / boundary
                self.journal = HistoryJournal(directory, "generation")
                await self.journal.create({"rows": []}, [])
                changes = HistoryMutations()
                for index in range(5):
                    changes.record("append", ("rows",), [index])
                changes.committed(await self.journal.append(changes.owner, changes.capture()))
                for index in range(5, 5 + backlog):
                    changes.record("append", ("rows",), [index])
                original_append = self.journal._append
                calls = 0

                def exhausted(owner, batch):
                    nonlocal calls
                    calls += 1
                    if calls <= 2:
                        return original_append(owner, batch)
                    error = OSError(errno.ENOSPC, "injected disk full")
                    if boundary == "append":
                        with patch.object(self.journal, "_open_private", side_effect=error):
                            return original_append(owner, batch)
                    if boundary == "sync":
                        with patch.object(journal_module.os, "fsync", side_effect=error):
                            return original_append(owner, batch)
                    atomic = self.journal._atomic_json

                    def publish(name, value, **kwargs):
                        if name == "runtime.json":
                            if boundary == "head_after":
                                atomic(name, value, **kwargs)
                            raise error
                        return atomic(name, value, **kwargs)

                    with patch.object(self.journal, "_atomic_json", publish):
                        return original_append(owner, batch)

                with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 7), patch.object(self.journal, "_append", exhausted):
                    previous_bytes = changes.pending_bytes
                    for attempt in range(attempts):
                        with self.assertRaises(OSError) as caught:
                            await self.journal.append(changes.owner, changes.capture())
                        self.assertEqual(caught.exception.errno, errno.ENOSPC)
                        self.assertEqual(len(changes.pending), backlog + attempt)
                        self.assertGreaterEqual(changes.pending_bytes, previous_bytes)
                        previous_bytes = changes.pending_bytes
                        changes.record("append", ("rows",), [5 + backlog + attempt])
                # A fresh instance replays only the verified head, including
                # uncertain successful publications, never an uncommitted tail.
                head = json.loads((directory / "runtime.json").read_bytes())
                committed = head["mutation_sequence"]
                await self.journal.close()
                self.assertFalse(self.journal._worker_futures)
                self.journal = HistoryJournal(directory, "generation")
                loaded, _ = await self.journal.load()
                self.assertEqual(loaded["rows"], list(range(committed)))
                self.assertEqual(loaded["rows"][:5], list(range(5)))
                # Recovering callers retain the failed group: verified sequence
                # deduplication prevents both loss and repeated append effects.
                target = changes.sequence
                self.assertEqual(await self.journal.append(changes.owner, changes.capture()), target)
                changes.committed(target)
                self.assertEqual(changes.health()["pending_mutation_count"], 0)
                self.assertEqual(changes.pending_bytes, 0)
                await self.journal.merge()
                await self.journal.close()
                self.journal = HistoryJournal(directory, "generation")
                self.assertEqual((await self.journal.load())[0]["rows"], list(range(5 + backlog + attempts)))
                self.assertLessEqual(self.journal.metrics["file_count"], 7)

    async def test_path_estimates_are_bounded_and_include_escaped_unicode(self):
        generated = HistoryMutations()
        generated.record("set", (part for part in ("\U0001f680", "value")), 42)
        self.assertEqual(generated.pending[0]["path"], ["\U0001f680", "value"])
        self.assertGreaterEqual(generated.pending_bytes, len(journal_module.canonical(generated.pending[0])))
        for index in range(9000):
            path = ("models", f"epoch-{index}", "\U0001f680", index)
            changes = HistoryMutations(track_rebases=False)
            changes.record("set", path, index)
            self.assertGreaterEqual(changes.pending_bytes, len(journal_module.canonical(changes.pending[0])))
        self.assertLessEqual(journal_module._estimated_path_bytes.cache_info().currsize, 8192)

    async def test_private_tree_cleanup_yields_and_does_not_change_shared_payloads(self):
        source = {"rows": [{"value": index} for index in range(2048)]}
        private = copy.deepcopy(source)
        with patch.object(journal_module.time, "sleep") as sleeping:
            journal_module.HistoryJournal._release_private_payload(private)
        self.assertEqual(private, {})
        self.assertEqual(len(source["rows"]), 2048)
        self.assertGreaterEqual(sleeping.call_count, 2)
        self.assertTrue(all(call.args == (.001,) for call in sleeping.call_args_list))

    async def test_cancelled_replay_releases_its_private_snapshot_in_bounded_steps(self):
        release = self.journal._release_private_payload
        released = []

        def cleanup(payload):
            release(payload)
            released.append(payload)

        with patch.object(self.journal, "_maintenance_digest", side_effect=journal_module.MergeStopped), patch.object(
                self.journal, "_release_private_payload", cleanup):
            with self.assertRaises(journal_module.MergeStopped):
                await asyncio.to_thread(self.journal._replay, self.journal._checkpoint, self.journal._writer, maintenance=True)
        self.assertEqual(released, [{}])
        self.assertEqual((await self.journal.load())[0], {"rows": []})


class CapacityTests(unittest.TestCase):
    def test_accounting_and_forecast_use_only_owned_files_and_do_not_delete_recovery(self):
        temporary = TemporaryWorkspace()
        root = Path(temporary.name)
        try:
            # File fixture writes are not production persistence.
            (root / "home_alarm_storage").write_bytes(b"x" * 100)
            (root / "home_alarm.system_recovery.archive.0").write_bytes(b"x" * 200)
            (root / "auth").write_bytes(b"x" * 500)
            (root / "home_alarm_history").mkdir()
            (root / "home_alarm_history" / "purge_recovery.json").write_bytes(b"x" * 300)
            (root / "home_alarm_camera_stills").mkdir()
            (root / "home_alarm_camera_stills" / "capture.jpg").write_bytes(b"x" * 50)
            with patch.object(capacity_module.shutil, "disk_usage", return_value=SimpleNamespace(free=64 * 1024 * 1024)):
                result = capacity_module.measure_capacity(root, [(0, [(899, 16 * 1024 * 1024)])], now=900)
            self.assertEqual(result["storage_bytes"], 650)
            self.assertEqual(result["recovery_archive_bytes"], 500)
            self.assertEqual(result["file_count"], 4)
            self.assertTrue(result["warning"])
            self.assertGreater(result["journal_bytes_per_day_no_reclamation"], 0)
            self.assertEqual(len(list(root.iterdir())), 5)
            idle = capacity_module.measure_capacity(root, [], now=900)
            self.assertIsNone(idle["days_until_reserve_no_reclamation"])
            self.assertFalse(capacity_module.measure_capacity(root / "missing", [], now=900)["available"])
        finally:
            temporary.cleanup()


class ExportCapacityTests(unittest.IsolatedAsyncioTestCase):
    async def test_general_backup_reports_archive_and_http_envelope_separately(self):
        import base64
        from tests.test_system_backup_manager import system_backup, sample_data

        manager = SimpleNamespace(hass=SimpleNamespace(config=None),
                                  _logical_snapshot=AsyncMock(return_value=sample_data()))
        create = system_backup.SystemBackupManager.create_archive
        result = await create(manager, ["system"], request_limit=1024 * 1024)
        report = result["import_compatibility"]
        raw = base64.b64decode(result["archive_base64"])
        self.assertEqual(report["sizes"]["archive_bytes"], len(raw))
        self.assertTrue(report["fits_import_limits"])
        self.assertTrue(system_backup.inspect_portable_archive(raw))
        actual_request = json.dumps({"archive_base64": result["archive_base64"], "sections": ["system"], "mode": "selective"})
        self.assertGreaterEqual(report["estimated_apply_request_bytes"], len(actual_request.encode()))
        limited = (await create(manager, ["system"], request_limit=100))["import_compatibility"]
        self.assertTrue(limited["fits_archive_import_limits"])
        self.assertFalse(limited["fits_import_limits"])
        self.assertTrue(limited["near_limit_warning"])
        unknown = (await create(manager, ["system"]))["import_compatibility"]
        self.assertIsNone(unknown["fits_import_limits"])

    async def test_rf_export_checks_actual_schema_file_and_http_limits(self):
        # Reuse the minimal RF package fixture; importing the HA integration is
        # intentionally unnecessary for schema validation.
        from tests.test_rf_learning_storage import pm
        schema = importlib.import_module(pm.__package__ + ".schema")

        payload = {"format": schema.IMPORT_EXPORT_FORMAT, "version": schema.IMPORT_EXPORT_VERSION,
                   "paired_sensors": {"sensor": {"name": "Sensor", "type": "pir", "signature": ["123"]}}}
        report = schema.export_import_compatibility(payload, request_limit=1024 * 1024)
        self.assertTrue(report["fits_import_limits"], report)
        payload["import_compatibility"] = report
        self.assertGreaterEqual(report["estimated_file_bytes"], len(json.dumps(payload, indent=2).encode()))
        self.assertGreaterEqual(report["estimated_apply_request_bytes"], len(json.dumps({"strategy": "replace_conflicts", "data": payload}).encode()))
        self.assertFalse(schema.export_import_compatibility(payload, request_limit=100)["fits_http_import_limits"])
        self.assertIsNone(schema.export_import_compatibility(payload)["fits_import_limits"])
        with patch.object(schema, "MAX_IMPORT_FILE_BYTES", 100):
            self.assertFalse(schema.export_import_compatibility(payload)["fits_file_import_limits"])
        payload["paired_sensors"]["sensor"]["signature"] = ["x" * (schema.MAX_SIGNATURE_CODE_LENGTH + 1)]
        invalid = schema.export_import_compatibility(payload, request_limit=1024 * 1024)
        self.assertFalse(invalid["schema_valid"])
        self.assertFalse(invalid["fits_import_limits"])
