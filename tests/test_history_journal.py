"""Real-file crash recovery, independent writers and lifecycle ownership."""
from __future__ import annotations

import asyncio
import ast
import copy
from datetime import timedelta
import importlib
import json
from pathlib import Path
import shutil
import threading
import time
import sys
import types
import unittest
from uuid import uuid4
from unittest.mock import AsyncMock, patch

from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module

journal_module = importlib.import_module(f"{storage_module.__package__}.history_journal")
HistoryJournal = journal_module.HistoryJournal
HistoryMutations = journal_module.HistoryMutations


class TemporaryWorkspace:
    def __init__(self):
        self.path = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "TEMP" / ("history-journal-" + uuid4().hex)
        self.path.mkdir(parents=True)
        self.name = str(self.path)

    def cleanup(self):
        shutil.rmtree(self.path)


class HistoryJournalTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temporary = TemporaryWorkspace()
        self.path = Path(self.temporary.name)
        self.journal = HistoryJournal(self.path / "generation", "generation")
        self.payload = {"activity_log": {"2026-10-07": []}, "sensor_stats": {}}
        await self.journal.create(copy.deepcopy(self.payload), [])
        self.mutations = HistoryMutations()

    async def asyncTearDown(self):
        await self.journal.close()
        self.temporary.cleanup()

    async def append(self, operation="append", path=("activity_log", "2026-10-07"), value=None):
        self.mutations.record(operation, path, [{"event": "motion"}] if value is None else value)
        changes = self.mutations.capture()
        sequence = await self.journal.append(self.mutations.owner, changes)
        self.mutations.committed(sequence)

    async def reload(self):
        await self.journal.close()
        self.journal = HistoryJournal(self.path / "generation", "generation")
        return await self.journal.load()

    async def test_replay_all_operation_types_and_snapshot_export(self):
        await self.append()
        await self.append("set", ("sensor_stats", "sensor"), {"count": 2})
        await self.append("set", ("activity_log", "2026-10-07", 0), {"event": "closed"})
        await self.append()
        self.mutations.record("trim", ("activity_log", "2026-10-07"), count=1)
        self.mutations.record("delete", ("sensor_stats", "sensor"))
        await self.journal.append(self.mutations.owner, self.mutations.capture())
        loaded, _ = await self.reload()
        self.assertEqual(loaded["activity_log"]["2026-10-07"], [{"event": "motion"}])
        self.assertEqual(loaded["sensor_stats"], {})
        self.assertTrue(await self.journal.merge())
        loaded, _ = await self.reload()
        self.assertEqual(loaded["activity_log"]["2026-10-07"], [{"event": "motion"}])

    async def test_stream_decoder_preserves_json_numbers_and_unicode_checksums(self):
        value = {"int": 2 ** 100, "float": 1.25e-100, "negative_zero": -0.0,
                 "text": "ol\u00e1 \ud800 \U0001f680", "enabled": True, "absent": None}
        await self.append("set", ("sensor_stats", "compatibility"), value)
        self.assertTrue(await self.journal.merge())
        loaded, _ = await self.reload()
        self.assertEqual(loaded["sensor_stats"]["compatibility"], value)
        self.assertEqual(journal_module.digest(loaded["sensor_stats"]["compatibility"]), journal_module.digest(value))

    async def test_scalar_capture_and_projection_need_no_deepcopy(self):
        payload = {"sensor_stats": {}}
        values = [None, False, True, 2 ** 100, -0.0, 1.25e-100, "value"]
        with patch.object(journal_module.copy, "deepcopy", side_effect=AssertionError("scalar copied")):
            for index, value in enumerate(values):
                self.mutations.record("set", ("sensor_stats", str(index)), value)
            journal_module.apply_operations(payload, self.mutations.capture())
        self.assertEqual(list(payload["sensor_stats"].values()), values)
        self.assertEqual(journal_module.digest(payload["sensor_stats"]),
                         journal_module.digest({str(index): value for index, value in enumerate(values)}))

    async def test_capture_and_projection_still_isolate_mutable_values(self):
        original = {"rows": [{"codes": ["1234567"]}]}
        self.mutations.record("set", ("sensor_stats", "sensor"), original)
        original["rows"][0]["codes"].append("caller mutation")
        payload = {"sensor_stats": {}}
        journal_module.apply_operations(payload, self.mutations.capture())
        payload["sensor_stats"]["sensor"]["rows"][0]["codes"].append("projection mutation")
        self.assertEqual(self.mutations.pending[0]["value"], {"rows": [{"codes": ["1234567"]}]})

    async def test_scalar_subclasses_retain_their_deepcopy_behavior(self):
        copies = []

        class CustomInt(int):
            def __deepcopy__(self, memo):
                copies.append(self)
                return type(self)(self)

        value = CustomInt(3)
        self.mutations.record("set", ("sensor_stats", "count"), value)
        payload = {"sensor_stats": {}}
        journal_module.apply_operations(payload, self.mutations.capture())
        self.assertEqual(len(copies), 2)
        self.assertIsInstance(payload["sensor_stats"]["count"], CustomInt)

    async def test_fast_path_validation_rejects_the_same_invalid_keys(self):
        class CustomInt(int):
            pass

        class CustomStr(str):
            pass

        for path in (None, [], (), ["sensor_stats", -1], ["sensor_stats", True],
                     ["sensor_stats", 1.0], ["sensor_stats", None],
                     ["sensor_stats", CustomInt(0)], [CustomStr("sensor_stats")]):
            with self.subTest(path=path):
                payload = {"sensor_stats": {}}
                with self.assertRaisesRegex(ValueError, "path_invalid"):
                    journal_module.apply_operations(payload, [{"op": "set", "path": path, "value": 1}])
                self.assertEqual(payload, {"sensor_stats": {}})
                if path is not None:
                    with self.assertRaisesRegex(ValueError, "path_invalid"):
                        journal_module.MutationPath(path)
        payload = {"rows": [{}]}
        journal_module.apply_operations(payload, [{"op": "set", "path": ["rows", 0, "value"], "value": 1}])
        self.assertEqual(payload, {"rows": [{"value": 1}]})

    async def test_history_rebasing_metadata_remains_enabled_by_default(self):
        row = {"value": 1}
        self.mutations.record("append", ("rows",), [row], anchors=((0, id(row)),))
        self.assertEqual(self.mutations.sources[1], id(asyncio.current_task()))
        self.assertEqual(self.mutations.anchors[1], ((0, id(row)),))
        self.assertEqual(self.mutations.appended_rows[1], (id(row),))
        compact = HistoryMutations(track_rebases=False)
        compact.record("set", ("count",), 1)
        with self.assertRaisesRegex(RuntimeError, "rebasing_disabled"):
            compact.rebase({}, compact.capture(), {})

    async def test_immutable_paths_preserve_wire_format_and_value_snapshots(self):
        compact = HistoryMutations(track_rebases=False, immutable_paths=True)
        ordinary = HistoryMutations(track_rebases=False)
        path = ("rows", 0, "value")
        value = {"codes": ["one"]}
        for mutations in (compact, ordinary):
            mutations.record("set", path, value)
        value["codes"].append("two")
        self.assertIs(compact.pending[0]["path"], path)
        self.assertIsInstance(ordinary.pending[0]["path"], list)
        self.assertEqual(journal_module.canonical(compact.capture()),
                         journal_module.canonical(ordinary.capture()))
        payload = {"rows": [{}]}
        journal_module.apply_operations(payload, compact.capture())
        self.assertEqual(payload, {"rows": [{"value": {"codes": ["one"]}}]})
        validated = journal_module.MutationPath(path)
        compact.record("set", validated, 2)
        ordinary.record("set", path, 2)
        self.assertIs(compact.pending[-1]["path"], validated)
        self.assertEqual(journal_module.canonical(compact.capture()),
                         journal_module.canonical(ordinary.capture()))
        journal_module.apply_operations(payload, compact.capture())
        self.assertEqual(payload, {"rows": [{"value": 2}]})

    async def test_corrupt_replacement_snapshot_is_not_published(self):
        await self.append()
        original = self.journal._verify_snapshot_file

        def corrupt(name, expected):
            path = self.journal.directory / name
            path.write_bytes(path.read_bytes().replace(b"motion", b"broken"))
            return original(name, expected)

        with patch.object(self.journal, "_verify_snapshot_file", corrupt):
            self.assertFalse(await self.journal.merge())
        self.assertEqual(self.journal._checkpoint["sequence"], 0)
        await self.append()
        loaded, _ = await self.reload()
        self.assertEqual([row["event"] for row in loaded["activity_log"]["2026-10-07"]], ["motion", "motion"])

    async def test_shutdown_drains_each_merge_phase_without_late_writes(self):
        for stage in ("replay", "snapshot_write", "snapshot_verify", "publication", "cleanup"):
            with self.subTest(stage=stage):
                await self.append()
                entered, release = threading.Event(), threading.Event()
                cooperate = self.journal._cooperate
                atomic = self.journal._atomic_json
                cleanup = self.journal._release_private_payload

                def block_once():
                    if not entered.is_set():
                        entered.set()
                        release.wait(5)

                def at_step(**kwargs):
                    if self.journal.metrics["merge_stage"] == stage:
                        block_once()
                    return cooperate(**kwargs)

                def at_publication(name, *args, **kwargs):
                    if stage == "publication" and name == "checkpoint.json":
                        block_once()
                    return atomic(name, *args, **kwargs)

                def at_cleanup(payload):
                    if stage == "cleanup":
                        block_once()
                    return cleanup(payload)

                with patch.object(self.journal, "_cooperate", at_step), patch.object(
                        self.journal, "_atomic_json", at_publication), patch.object(
                        self.journal, "_release_private_payload", at_cleanup):
                    merging = asyncio.create_task(self.journal.merge())
                    self.assertTrue(await asyncio.to_thread(entered.wait, 15))
                    stopping = asyncio.create_task(self.journal.close())
                    try:
                        await asyncio.sleep(0.01)
                        self.assertFalse(stopping.done())
                        await asyncio.wait_for(self.append(), 3)
                    finally:
                        release.set()
                    await merging
                    await stopping
                self.assertFalse(self.journal._worker_futures)
                self.assertTrue(self.journal._merge_task.done())
                self.assertTrue(self.journal._closed)
                with self.assertRaisesRegex(RuntimeError, "closed"):
                    await self.append()
                await self.reload()

    async def test_append_does_not_rewrite_snapshot(self):
        snapshot = self.journal.directory / "history.0.json"
        before = snapshot.read_bytes()
        await self.append()
        self.assertEqual(snapshot.read_bytes(), before)
        self.assertGreater(self.journal.metrics["unmerged_bytes"], 0)

    async def test_staging_cleanup_failure_clears_after_successful_publication(self):
        original = Path.unlink

        def denied(path, *args, **kwargs):
            if path.name == "runtime.json.tmp":
                raise PermissionError("injected_staging_cleanup_failure")
            return original(path, *args, **kwargs)

        with patch.object(Path, "unlink", denied):
            await self.append()
            await self.append()
        self.assertEqual(self.journal.metrics["cleanup_backlog"], 1)
        self.assertEqual(self.journal.metrics["cleanup_failures"], 2)
        await self.append()
        self.assertEqual(self.journal.metrics["cleanup_backlog"], 0)
        self.assertEqual(self.journal.metrics["cleanup_failures"], 2)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 3)

    async def test_lifecycle_cleanup_retries_staging_without_forcing_merge(self):
        path = self.journal.directory / "history.1.json.tmp"
        path.write_bytes(b"abandoned")
        original = Path.unlink

        def denied(target, *args, **kwargs):
            if target == path:
                raise PermissionError("injected_staging_cleanup_failure")
            return original(target, *args, **kwargs)

        with patch.object(Path, "unlink", denied):
            self.journal._remove_staging(path)
        self.journal.start(startup_delay=0.02)
        deadline = time.monotonic() + 2
        while self.journal.metrics["cleanup_backlog"] and time.monotonic() < deadline:
            await asyncio.sleep(0.01)
        self.assertFalse(path.exists())
        self.assertEqual(self.journal.metrics["cleanup_backlog"], 0)
        self.assertEqual(self.journal.metrics["merges"], 0)

    async def test_blocked_merge_staging_cleanup_cannot_block_journal_commits(self):
        path = self.journal.directory / "history.1.json.tmp"
        path.write_bytes(b"abandoned")
        self.journal._merge_staging_pending.add(path.name)
        entered, release = threading.Event(), threading.Event()
        original = self.journal._cleanup_staging

        def blocked(writer):
            if not writer:
                entered.set()
                release.wait(5)
            return original(writer)

        with patch.object(self.journal, "_cleanup_staging", blocked):
            task = asyncio.create_task(self.journal.cleanup_staging())
            self.assertTrue(await asyncio.to_thread(entered.wait, 15))
            try:
                await asyncio.wait_for(self.append(), 3)
                self.assertFalse(task.done())
            finally:
                release.set()
            await task
        self.assertFalse(path.exists())

    async def test_writer_completes_while_merge_construction_is_blocked(self):
        await self.append()
        started, release = threading.Event(), threading.Event()
        original = self.journal._merge

        def blocked(*args):
            started.set()
            release.wait(5)
            return original(*args)

        with patch.object(self.journal, "_merge", blocked):
            task = asyncio.create_task(self.journal.merge())
            await asyncio.to_thread(started.wait, 15)
            try:
                await asyncio.wait_for(self.append(), 3)
                self.assertFalse(task.done())
            finally:
                release.set()
            self.assertTrue(await task)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 2)

    async def test_writer_completes_while_checkpoint_publication_is_blocked(self):
        await self.append()
        started, release = threading.Event(), threading.Event()
        original = self.journal._atomic_json

        def blocked(name, *args, **kwargs):
            if name == "checkpoint.json":
                started.set()
                release.wait(5)
            return original(name, *args, **kwargs)

        with patch.object(self.journal, "_atomic_json", blocked):
            task = asyncio.create_task(self.journal.merge())
            await asyncio.to_thread(started.wait, 15)
            try:
                await asyncio.wait_for(self.append(), 3)
                self.assertFalse(task.done())
            finally:
                release.set()
            self.assertTrue(await task)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 2)

    async def test_uncommitted_tail_is_discarded(self):
        await self.append()
        path = self.journal.directory / "runtime.0.jsonl"
        size = path.stat().st_size
        with path.open("ab") as handle:
            handle.write(b'{"incomplete":')
        loaded, _ = await self.reload()
        self.assertEqual(path.stat().st_size, size)
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 1)

    async def test_corrupt_committed_journal_fails_closed(self):
        await self.append()
        path = self.journal.directory / "runtime.0.jsonl"
        path.write_bytes(path.read_bytes().replace(b"motion", b"broken"))
        with self.assertRaisesRegex(ValueError, "checksum"):
            await self.reload()

    async def test_failed_append_is_retried_without_duplicate(self):
        self.mutations.record("append", ("activity_log", "2026-10-07"), [{"id": "one"}])
        original = self.journal._load_json
        reads = 0

        def uncertain(name):
            nonlocal reads
            if name == "runtime.json":
                reads += 1
                if reads == 2:
                    raise OSError("readback failed after publication")
            return original(name)

        with patch.object(self.journal, "_load_json", uncertain):
            with self.assertRaises(OSError):
                await self.journal.append(self.mutations.owner, self.mutations.capture())
        await self.journal.append(self.mutations.owner, self.mutations.capture())
        loaded, _ = await self.reload()
        self.assertEqual(loaded["activity_log"]["2026-10-07"], [{"id": "one"}])

    async def test_rotation_remains_bounded_and_replays_after_many_merges(self):
        for _ in range(8):
            await self.append()
            self.assertTrue(await self.journal.merge())
        self.assertLessEqual(len(list(self.journal.directory.glob("history.*.json"))), 2)
        self.assertLessEqual(len(list(self.journal.directory.glob("runtime.*.jsonl"))), 2)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 8)

    async def test_low_space_prevents_merge_but_not_append(self):
        await self.append()
        usage = type("Usage", (), {"free": 1})()
        with patch.object(journal_module.shutil, "disk_usage", return_value=usage):
            self.assertFalse(await self.journal.merge())
            await asyncio.wait_for(self.append(), 3)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 2)

    async def test_stop_drains_workers_and_rejects_later_writes(self):
        await self.append()
        self.journal.start(startup_delay=0.02)
        await self.journal.close()
        await self.journal.close()
        self.assertEqual(self.journal._worker_futures, set())
        self.assertTrue(self.journal._scheduler.done())
        with self.assertRaisesRegex(RuntimeError, "closed"):
            await self.append()

    async def test_writes_remain_independent_at_every_merge_stage(self):
        for stage in ("replay", "snapshot_write", "snapshot_verify", "publication", "cleanup"):
            with self.subTest(stage=stage):
                await self.append()
                entered, release = threading.Event(), threading.Event()
                original = self.journal._cooperate
                atomic = self.journal._atomic_json
                load = self.journal._load_json
                cleanup = self.journal._release_private_payload

                def block_once():
                    if not entered.is_set():
                        entered.set()
                        release.wait()

                def cooperate(**kwargs):
                    if self.journal.metrics["merge_stage"] == stage:
                        block_once()
                    return original(**kwargs)

                def write(name, *args, **kwargs):
                    if stage == "publication" and name == "checkpoint.json":
                        block_once()
                    return atomic(name, *args, **kwargs)

                def read(name):
                    if (stage == "snapshot_verify" and name.startswith("history.")
                            and self.journal.metrics["merge_stage"] == stage):
                        block_once()
                    return load(name)

                def at_cleanup(payload):
                    if stage == "cleanup":
                        block_once()
                    return cleanup(payload)

                with patch.object(self.journal, "_cooperate", cooperate), patch.object(
                        self.journal, "_atomic_json", write), patch.object(self.journal, "_load_json", read), patch.object(
                        self.journal, "_release_private_payload", at_cleanup):
                    merging = asyncio.create_task(self.journal.merge())
                    try:
                        self.assertTrue(await asyncio.to_thread(entered.wait, 15))
                        # A recovered backlog spans several durable frames; no
                        # frame may acquire a blocked maintenance dependency.
                        for index in range(9):
                            self.mutations.record("append", ("activity_log", "2026-10-07"), [{"backlog": index}])
                        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 2):
                            await asyncio.wait_for(self.append(), 2)
                        self.assertFalse(merging.done())
                    finally:
                        release.set()
                    self.assertTrue(await merging)

    async def test_uncertain_merge_publication_cannot_overwrite_active_snapshot(self):
        await self.append()
        original = self.journal._load_json
        reads = 0

        def fail_readback(name):
            nonlocal reads
            if name == "checkpoint.json":
                reads += 1
                if reads == 2:
                    raise OSError("published head, unavailable readback")
            return original(name)

        with patch.object(self.journal, "_load_json", fail_readback):
            self.assertFalse(await self.journal.merge())
        await self.append()
        self.assertTrue(await self.journal.merge())
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 2)

    async def test_failure_at_each_append_boundary_preserves_acknowledged_data(self):
        for boundary in ("fsync", "replace", "directory_sync", "head_readback"):
            with self.subTest(boundary=boundary):
                await self.append()
                acknowledged = self.journal._writer["sequence"]
                self.mutations.record("append", ("activity_log", "2026-10-07"), [{"event": boundary}])
                if boundary == "fsync":
                    target, name = journal_module.os, "fsync"
                elif boundary == "replace":
                    target, name = journal_module.os, "replace"
                elif boundary == "directory_sync":
                    target, name = self.journal, "_sync_directory"
                else:
                    target, name = self.journal, "_load_json"
                original = getattr(target, name)
                calls = 0

                def fail_once(*args, **kwargs):
                    nonlocal calls
                    calls += 1
                    if calls == (2 if boundary == "head_readback" else 1):
                        raise OSError(boundary)
                    return original(*args, **kwargs)

                with patch.object(target, name, fail_once):
                    with self.assertRaises(OSError):
                        await self.journal.append(self.mutations.owner, self.mutations.capture())
                sequence = await self.journal.append(self.mutations.owner, self.mutations.capture())
                self.mutations.committed(sequence)
                self.assertGreaterEqual(self.journal._writer["sequence"], acknowledged)
        loaded, _ = await self.reload()
        events = [row["event"] for row in loaded["activity_log"]["2026-10-07"]]
        for boundary in ("fsync", "replace", "directory_sync", "head_readback"):
            self.assertEqual(events.count(boundary), 1)

    async def test_cancelled_shutdown_retains_ownership_until_worker_finishes(self):
        await self.append()
        entered, release = threading.Event(), threading.Event()
        original = self.journal._merge

        def blocked(*args):
            entered.set()
            release.wait()
            return original(*args)

        with patch.object(self.journal, "_merge", blocked):
            merging = asyncio.create_task(self.journal.merge())
            self.assertTrue(await asyncio.to_thread(entered.wait, 15))
            closing = asyncio.create_task(self.journal.close())
            await asyncio.sleep(0.01)
            closing.cancel()
            try:
                with self.assertRaisesRegex(RuntimeError, "predecessor"):
                    HistoryJournal(self.journal.directory, "generation")
                await asyncio.wait_for(self.append(), 3)
                self.assertFalse(closing.done())
            finally:
                release.set()
            await merging
            with self.assertRaises(asyncio.CancelledError):
                await closing
        self.assertFalse(self.journal._worker_futures)
        self.assertTrue(self.journal._closed)
        await self.reload()

    async def test_cancelled_owned_close_is_retryable_without_releasing_worker_ownership(self):
        await self.append()
        entered, release = threading.Event(), threading.Event()
        shutdown = self.journal._writer_executor.shutdown

        def blocked_shutdown(*args, **kwargs):
            entered.set()
            release.wait()
            return shutdown(*args, **kwargs)

        with patch.object(self.journal._writer_executor, "shutdown", blocked_shutdown):
            closing = asyncio.create_task(self.journal.close())
            try:
                self.assertTrue(await asyncio.to_thread(entered.wait, 15))
                self.journal._close_task.cancel()
                with self.assertRaises(asyncio.CancelledError):
                    await asyncio.wait_for(closing, 1)
                self.assertFalse(self.journal._closed)
                with self.assertRaisesRegex(RuntimeError, "predecessor"):
                    HistoryJournal(self.journal.directory, "generation")
                retry = asyncio.create_task(self.journal.close())
                await asyncio.sleep(0.02)
                self.assertFalse(retry.done())
            finally:
                release.set()
            await asyncio.wait_for(retry, 2)
        self.assertTrue(self.journal._closed)
        await self.reload()

    async def test_startup_warmup_and_interval_reschedule(self):
        await self.append()
        self.journal.start(startup_delay=0.08)
        await asyncio.sleep(0.02)
        self.assertEqual(self.journal.metrics["merges"], 0)
        deadline = time.monotonic() + 2
        while not self.journal.metrics["merges"] and time.monotonic() < deadline:
            await asyncio.sleep(0.01)
        self.assertEqual(self.journal.metrics["merges"], 1)
        self.journal.start(30)
        self.assertEqual(self.journal._interval, 1800)

    async def test_clean_startup_inspection_uses_warmup_not_full_interval(self):
        before = self.journal._last_merge_monotonic
        self.journal.start(startup_delay=0.04)
        deadline = time.monotonic() + 2
        while self.journal._last_merge_monotonic <= before and time.monotonic() < deadline:
            await asyncio.sleep(0.01)
        self.assertGreater(self.journal._last_merge_monotonic, before)
        self.assertEqual(self.journal.metrics["merges"], 0)
        await self.append()
        await asyncio.sleep(0.02)
        self.assertEqual(self.journal.metrics["merges"], 0)
        self.journal.start(interval_minutes=0.001)
        deadline = time.monotonic() + 2
        while not self.journal.metrics["merges"] and time.monotonic() < deadline:
            await asyncio.sleep(0.01)
        self.assertEqual(self.journal.metrics["merges"], 1)

    async def test_default_admission_delay_is_120_seconds(self):
        before = time.monotonic()
        self.journal.start()
        self.assertGreaterEqual(self.journal._ready_at, before + 120)
        self.assertEqual(self.journal._interval, 900)

    async def test_empty_batch_cannot_acknowledge_another_instance_mutation_sequence(self):
        await self.append()
        another = HistoryMutations()
        self.assertEqual(await self.journal.append(another.owner, []), 0)
        another.record("append", ("activity_log", "2026-10-07"), [{"event": "new_owner"}])
        await self.journal.append(another.owner, another.capture())
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 2)

    async def test_failed_merges_allow_one_sealed_file_and_unbounded_active_growth(self):
        usage = type("Usage", (), {"free": 1})()
        with patch.object(journal_module, "SOFT_JOURNAL_BYTES", 1), patch.object(
                journal_module.shutil, "disk_usage", return_value=usage):
            for _ in range(6):
                await self.append()
                self.assertFalse(await self.journal.merge())
        self.assertEqual(len(self.journal._writer["segments"]), 2)
        self.assertLessEqual(len(list(self.journal.directory.glob("runtime.*.jsonl"))), 2)
        loaded, _ = await self.reload()
        self.assertEqual(len(loaded["activity_log"]["2026-10-07"]), 6)

    async def test_recovery_cleanup_preserves_minimum_window_and_never_blocks_writer(self):
        from datetime import datetime, timezone
        archive = {"version": 1, "snapshots": [
            {"id": "protected", "created_at": "2026-10-01T00:00:00+00:00", "expires_at": "2026-10-02T00:00:00+00:00"},
            {"id": "expired", "created_at": "2026-08-01T00:00:00+00:00", "expires_at": "2026-09-01T00:00:00+00:00"},
        ]}
        archive["checksum"] = journal_module.digest(archive["snapshots"])
        self.journal._atomic_json("purge_recovery.json", archive)
        started, release = threading.Event(), threading.Event()
        original = self.journal._cleanup_recovery

        def blocked(*args):
            started.set()
            release.wait(5)
            return original(*args)

        with patch.object(self.journal, "_cleanup_recovery", blocked):
            cleanup = asyncio.create_task(self.journal.cleanup_recovery(datetime(2026, 10, 7, tzinfo=timezone.utc)))
            await asyncio.to_thread(started.wait, 15)
            try:
                await asyncio.wait_for(self.append(), 3)
                self.assertFalse(cleanup.done())
            finally:
                release.set()
            await cleanup
        _, snapshots = await self.reload()
        self.assertEqual([row["id"] for row in snapshots], ["protected"])
        self.assertEqual(snapshots[0]["expires_at"], "2026-10-31T00:00:00+00:00")


async def _apply_lifecycle(runtime, operation):
    """Run the real lifecycle apply view against a real storage."""
    from tests.test_config_lock import config_lock
    from resource_lifecycle import UnifiedLifecycleManager

    manager = UnifiedLifecycleManager()
    revision = int(runtime.get_panel_sync_state().get("revision") or 0)
    token = manager.preview(runtime.data, [operation], config_revision=revision)["preview_token"]

    async def save(storage, *_args):
        await storage.save(emit_config_changed=True, changed_domains={"devices"})

    class Request(dict):
        app = {"hass": None}

    async def body(_request):
        return {"preview_token": token, "confirmed": True}

    root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
    tree = ast.parse((root / "api.py").read_text(encoding="utf-8"))
    view = next(node for node in tree.body
                if isinstance(node, ast.ClassDef) and node.name == "AlarmLifecycleApplyView")
    namespace = {
        "HomeAssistantView": object, "HomeAssistant": object, "copy": copy,
        "_require_admin_session": lambda _request: None,
        "_get_storage": lambda _hass: runtime,
        "_get_lifecycle_manager": lambda _hass: manager,
        "_request_json_object": body,
        "_error": lambda message, status=400: (status, message),
        "_no_cache_json": lambda payload: (200, payload),
        "_save_specialized_mutation": save,
        "_audit_actor_from_request": lambda _request, **_kwargs: None,
        "_schedule_lifecycle_runtime_reconciliation": lambda _hass: [],
        "_enrich_lifecycle_availability": lambda _hass, catalog: catalog,
        "build_lifecycle_catalog": lambda _data: {},
        "audit_snapshot_for_section": lambda _data, _section: {},
        "config_lock_transaction": lambda _request, storage: importlib.import_module(
            f"{storage_module.__package__}.storage_transaction").storage_config_transaction(storage),
        "configuration_snapshot": config_lock.configuration_snapshot,
        "restore_configuration_snapshot": config_lock.restore_configuration_snapshot,
        "restore_mapping_in_place": config_lock.restore_mapping_in_place,
        "_LOGGER": types.SimpleNamespace(exception=lambda *args: None),
    }
    exec(compile(ast.Module([view], []), "api.py", "exec"), namespace)
    status, payload = await namespace["AlarmLifecycleApplyView"]().post(Request())
    if status != 200:
        raise AssertionError((status, payload))
    return payload


class JournalRuntimeTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temporary = TemporaryWorkspace()
        self.runtime = _runtime(canonical_value())
        self.runtime._split_layout.journal_root = str(Path(self.temporary.name) / "history")
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()
        await self.runtime.async_admit_history_cleanup()

    async def asyncTearDown(self):
        if not getattr(self.runtime, "_shutdown_complete", False):
            await self.runtime.async_shutdown()
        self.temporary.cleanup()

    async def test_migration_and_runtime_logs_survive_restart(self):
        self.assertEqual(self.runtime.data["_storage_layout"]["version"], 3)
        await self.runtime.log_user_activity(None, "pin", "failure")
        await self.runtime.start_trigger("armed_home", "sensor")
        await self.runtime.append_trigger_event({"sensor": "second"})
        await self.runtime.close_trigger()
        await self.runtime.flush_history()
        expected = copy.deepcopy(self.runtime.data)
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        for key in ("activity_log", "user_activity_log", "alarm_triggers"):
            self.assertEqual(loaded[key], expected[key])

    async def test_config_write_and_journal_flush_do_not_wait_for_merge(self):
        await self.runtime.log_user_activity(None, "pin", "failure")
        await self.runtime.flush_history()
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        started, release = threading.Event(), threading.Event()
        original = journal._merge

        def blocked(*args):
            started.set()
            release.wait(5)
            return original(*args)

        with patch.object(journal, "_merge", blocked):
            task = asyncio.create_task(journal.merge())
            await asyncio.to_thread(started.wait, 15)
            try:
                await self.runtime.log_user_activity(None, "pin", "failure")
                await asyncio.wait_for(self.runtime.save(include_history=False), 3)
                self.assertTrue(await asyncio.wait_for(self.runtime.flush_history(), 3))
                self.assertFalse(task.done())
            finally:
                release.set()
            await task

    async def test_maintenance_is_durable_and_failed_commit_restores_memory(self):
        await self.runtime.log_user_activity(None, "pin", "failure")
        before = copy.deepcopy(self.runtime.data)
        with patch.object(self.runtime._split_layout, "save_history", side_effect=OSError("disk full")):
            with self.assertRaises(OSError):
                await self.runtime.purge_visible_history()
        self.assertEqual(self.runtime.data, before)
        result = await self.runtime.purge_visible_history()
        self.assertTrue(result["ok"])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(loaded["user_activity_log"], self.runtime.data["user_activity_log"])
        self.assertTrue(loaded["history"]["purge_recovery"]["snapshots"])

    async def test_flush_never_copies_whole_history(self):
        await self.runtime.log_user_activity(None, "pin", "failure")
        with patch.object(storage_module, "history_payload", side_effect=AssertionError("whole history copied")):
            self.assertTrue(await self.runtime.flush_history())

    async def test_merge_setting_coercion(self):
        for value, expected in [(None, 15), (True, 15), ("abc", 15), (0, 1), (9999, 1440), (5, 5)]:
            self.runtime.update_history_settings({"merge_interval_minutes": value})
            self.assertEqual(self.runtime.get_history_settings()["merge_interval_minutes"], expected)

    async def test_rejected_settings_do_not_change_worker_intervals(self):
        config_lock = importlib.import_module(f"{storage_module.__package__}.config_lock")
        self.runtime.start_history_merges()
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        original = copy.deepcopy(self.runtime.data)
        self.runtime.update_history_settings({"merge_interval_minutes": 1, "flush_interval_seconds": 2})
        self.assertEqual(journal._interval, 900)
        self.assertEqual(self.runtime._history_flush_interval(), 10)
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("injected_settings_failure")):
            with self.assertRaises(OSError):
                await self.runtime.save(emit_config_changed=True, include_history=False,
                                        changed_domains={"history"}, operation="settings_test")
        config_lock.restore_configuration_snapshot(self.runtime.data, original)
        self.assertEqual(self.runtime.get_history_settings()["merge_interval_minutes"], 15)
        self.assertEqual(journal._interval, 900)
        self.assertEqual(self.runtime._history_flush_interval(), 10)

    async def test_promoted_legacy_fields_retire_only_after_durable_save(self):
        for mode_id, defaults in storage_module.DEFAULT_MODES.items():
            mode = self.runtime.data["modes"].setdefault(mode_id, {})
            for key, value in defaults.items():
                mode.setdefault(key, copy.deepcopy(value))
        self.runtime.data["delays"] = {"exit_away": 999}
        self.runtime.data["armed_modes_policy"] = {"armed_away": {"enabled": False}}
        modes = copy.deepcopy(self.runtime.data["modes"])
        prepare = storage_module.prepare_live_storage

        def normalized_candidate(value):
            normalized, paths, report = prepare(value)
            return normalized, [*paths, "test_normalization"], report

        with patch.object(storage_module, "prepare_live_storage", normalized_candidate), \
                patch.object(self.runtime._store, "async_save", side_effect=OSError("injected_retirement_failure")):
            with self.assertRaises(OSError):
                await self.runtime.save(include_history=False)
        self.assertIn("delays", self.runtime.data)
        self.assertIn("armed_modes_policy", self.runtime.data)
        await self.runtime.save(include_history=False)
        self.assertNotIn("delays", self.runtime.data)
        self.assertNotIn("armed_modes_policy", self.runtime._store.value)
        self.assertEqual(self.runtime.data["modes"], modes)

    async def test_durable_settings_reschedule_without_restarting_warmup(self):
        self.runtime.start_history_merges()
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        ready_at = journal._ready_at
        self.runtime.update_history_settings({"merge_interval_minutes": 1, "flush_interval_seconds": 2})
        await self.runtime.save(emit_config_changed=True, include_history=False,
                                changed_domains={"history"}, operation="settings_test")
        self.assertEqual(journal._interval, 60)
        self.assertEqual(journal._ready_at, ready_at)
        self.assertEqual(self.runtime._history_flush_interval(), 2)

    async def test_cancelled_unwritten_settings_leave_committed_intervals(self):
        config_lock = importlib.import_module(f"{storage_module.__package__}.config_lock")
        self.runtime.start_history_merges()
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        original = copy.deepcopy(self.runtime.data)
        self.runtime.update_history_settings({"merge_interval_minutes": 1, "flush_interval_seconds": 2})
        with patch.object(self.runtime._store, "async_save", side_effect=asyncio.CancelledError()):
            with self.assertRaises(asyncio.CancelledError):
                await self.runtime.save(include_history=False, operation="settings_cancel_test")
        config_lock.restore_configuration_snapshot(self.runtime.data, original)
        self.assertEqual(journal._interval, 900)
        self.assertEqual(self.runtime._history_flush_interval(), 10)
        self.assertEqual(self.runtime.storage_write_health()["history_merge_interval_minutes"], 15)

    async def test_cancelled_durable_settings_commit_applies_written_intervals(self):
        self.runtime.start_history_merges()
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        self.runtime.update_history_settings({"merge_interval_minutes": 1, "flush_interval_seconds": 2})
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.runtime._store.async_save

        async def blocked(value):
            entered.set()
            await release.wait()
            await original(value)

        with patch.object(self.runtime._store, "async_save", blocked):
            task = asyncio.create_task(self.runtime.save(
                emit_config_changed=True, include_history=False,
                changed_domains={"history"}, operation="settings_test"))
            await asyncio.wait_for(entered.wait(), 15)
            task.cancel()
            release.set()
            with self.assertRaises(asyncio.CancelledError):
                await task
        self.assertEqual(journal._interval, 60)
        self.assertEqual(self.runtime._history_flush_interval(), 2)
        self.assertEqual(self.runtime._store.value["history"]["settings"]["merge_interval_minutes"], 1)

    async def test_notification_updates_and_receipts_replay_without_merge(self):
        notifications = importlib.import_module(f"{storage_module.__package__}.notification_history")
        delivery_id = "device_alert_notice_journal_test"
        record_id = await notifications.record_notification_history(
            self.runtime, event_type="sensor_alert", status="pending", device_id="phone",
            delivery_id=delivery_id)
        self.assertEqual(record_id, delivery_id)
        await notifications.update_notification_history(self.runtime, record_id, status="accepted")
        await notifications.update_notification_history_receipt_request(
            self.runtime, record_id, receipt_requested=True, receipt_state="awaiting_receipt",
            delivery_id="token", expected_mobile_device_id="phone")
        await notifications.confirm_notification_receipt(self.runtime, "token", event_device_id="phone", persist=False)
        await self.runtime.save(durable_history=True)
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        records = loaded["notifications"]["history"]["records"]
        self.assertEqual(records, self.runtime.data["notifications"]["history"]["records"])
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]["receipt_state"], "receipt_confirmed")
        self.assertEqual(self.runtime._split_layout.journal_health()["merges"], 0)

    async def test_phone_history_and_stats_replay_with_retention(self):
        phone = importlib.import_module(f"{storage_module.__package__}.phone_departure_history")
        for _ in range(4):
            await phone.record_phone_departure_activity(self.runtime, event_type="departure_grace_started")
        with patch.object(phone, "MAX_RECORDS", 2):
            phone.cleanup_phone_departure_history(self.runtime.data["phone_departure_history"], storage=self.runtime)
        self.runtime.update_sensor_stats("door", storage_module.utcnow())
        self.runtime.set_sensor_alert("door", "2026-10-07T12:00:00+00:00")
        self.runtime.reset_sensor_stats("door")
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        for key in ("phone_departure_history", "sensor_stats"):
            self.assertEqual(loaded[key], self.runtime.data[key])
        self.assertEqual(len(loaded["phone_departure_history"]["records"]), 2)

    async def test_generation_change_preserves_observations_during_snapshot_io(self):
        started, release = asyncio.Event(), asyncio.Event()
        original = self.runtime._split_layout.save_history

        async def blocked(*args, **kwargs):
            result = await original(*args, **kwargs)
            started.set()
            await release.wait()
            return result

        with patch.object(self.runtime._split_layout, "save_history", blocked):
            saving = asyncio.create_task(self.runtime.commit_history_mutation(
                changed_domains={"history"}, operation="test_generation"))
            await started.wait()
            await self.runtime.log_user_activity(None, "during_snapshot", "success")
            release.set()
            await saving
        self.assertTrue(self.runtime._split_layout.mutations.pending)
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(loaded["user_activity_log"], self.runtime.data["user_activity_log"])

    async def test_failed_purge_is_followed_by_valid_journal_commit(self):
        await self.runtime.log_user_activity(None, "before", "success")
        with patch.object(self.runtime._split_layout, "save_history", side_effect=OSError("disk full")):
            with self.assertRaises(OSError):
                await self.runtime.purge_visible_history()
        await self.runtime.log_user_activity(None, "after", "success")
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(loaded["user_activity_log"], self.runtime.data["user_activity_log"])

    async def test_uncertain_configuration_publication_rolls_back_durable_pointer(self):
        await self.runtime.log_user_activity(None, "before", "success")
        await self.runtime.flush_history()
        before_data = copy.deepcopy(self.runtime.data)
        before_configuration = copy.deepcopy(self.runtime._store.value)
        original = self.runtime._store.async_save
        failed = False

        async def uncertain(value):
            nonlocal failed
            await original(value)
            if not failed and value["_storage_layout"] != before_configuration["_storage_layout"]:
                failed = True
                raise OSError("published but acknowledgement failed")

        with patch.object(self.runtime._store, "async_save", uncertain):
            with self.assertRaisesRegex(OSError, "acknowledgement"):
                await self.runtime.purge_visible_history()
        self.assertEqual(self.runtime._store.value, before_configuration)
        self.assertEqual(self.runtime.data, before_data)
        self.assertFalse(self.runtime._split_layout.journal_health()["activation_unresolved"])

    async def test_interrupted_activation_recovers_before_runtime_admission(self):
        layout = self.runtime._split_layout
        previous = copy.deepcopy(self.runtime._store.value)
        await layout.prepare_activation("interrupted")
        candidate = copy.deepcopy(previous)
        candidate["_storage_layout"]["history_generation"] = "interrupted"
        await self.runtime._store.async_save(candidate)
        await layout.resolve_activation()
        self.assertEqual(self.runtime._store.value, previous)
        self.assertIsNone(await layout._activation_store().async_load())

    async def test_corrupt_activation_fails_closed(self):
        layout = self.runtime._split_layout
        await layout.prepare_activation("interrupted")
        state = await layout._activation_store().async_load()
        state["generation"] = "tampered"
        await layout._activation_store().async_save(state)
        with self.assertRaisesRegex(ValueError, "checksum"):
            await layout.resolve_activation()
        await layout._activation_store().async_remove()
        layout._activation_unresolved = False

    async def test_failed_rollback_blocks_writes_until_startup_recovery(self):
        layout = self.runtime._split_layout
        previous = copy.deepcopy(self.runtime._store.value)
        await layout.prepare_activation("interrupted")
        candidate = copy.deepcopy(previous)
        candidate["_storage_layout"]["history_generation"] = "interrupted"
        await self.runtime._store.async_save(candidate)
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("rollback failed")):
            with self.assertRaises(OSError):
                await layout.rollback_activation("interrupted")
        with self.assertRaisesRegex(RuntimeError, "activation_unresolved"):
            await self.runtime.save(include_history=False)
        await layout.resolve_activation()
        self.assertEqual(self.runtime._store.value, previous)
        await self.runtime.save(include_history=False)

    async def test_credential_rollback_discards_only_transaction_mutations(self):
        credentials = importlib.import_module(f"{storage_module.__package__}.credential_manager")
        self.runtime.data.setdefault("credential_audit_log", []).append({"id": "earlier"})
        self.runtime.record_history_rows(("credential_audit_log",))
        before = credentials._snapshot_storage_roots(self.runtime, ("credential_audit_log",))
        self.runtime.data["credential_audit_log"].append({"id": "failed"})
        self.runtime.record_history_rows(("credential_audit_log",))
        credentials._restore_storage_roots(self.runtime, before, ("credential_audit_log",))
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(loaded["credential_audit_log"], [{"id": "earlier"}])

    async def test_failed_purge_rebases_concurrent_trigger_events(self):
        await self.runtime.start_trigger("armed_home", "earlier")
        await self.runtime.close_trigger()
        await self.runtime.flush_history()
        entered, release = asyncio.Event(), asyncio.Event()

        async def failed(*args, **kwargs):
            entered.set()
            await release.wait()
            raise OSError("snapshot failed")

        with patch.object(self.runtime._split_layout, "save_history", failed):
            purging = asyncio.create_task(self.runtime.purge_visible_history())
            await entered.wait()
            await self.runtime.start_trigger("armed_away", "new")
            await self.runtime.append_trigger_event({"sensor": "during_failure"})
            await self.runtime.close_trigger()
            release.set()
            with self.assertRaises(OSError):
                await purging
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        triggers = loaded["alarm_triggers"]
        self.assertEqual([row["initial_sensor"] for row in triggers], ["earlier", "new"])
        self.assertEqual([row["sensor"] for row in triggers[-1]["events"]], ["new", "during_failure"])
        self.assertEqual(len(triggers[0]["events"]), 1)
        self.assertIn("closed", triggers[-1])
        self.assertEqual(triggers, self.runtime.data["alarm_triggers"])

    async def test_failed_purge_keeps_live_alarm_and_security_state(self):
        await self.runtime.start_trigger("armed_home", "earlier")
        await self.runtime.close_trigger()
        await self.runtime.flush_history()
        history_before = copy.deepcopy(self.runtime.data["alarm_triggers"])
        entered, release = asyncio.Event(), asyncio.Event()

        async def failed(*args, **kwargs):
            entered.set()
            await release.wait()
            raise OSError("snapshot failed")

        data = self.runtime.data
        with patch.object(self.runtime._split_layout, "save_history", failed):
            purging = asyncio.create_task(self.runtime.purge_visible_history())
            await entered.wait()
            data["state"] = data["last_armed"] = "armed_away"
            security = data.setdefault("security", {})
            security["failed_attempts"] = 4
            security.setdefault("sos", {}).setdefault("runtime", {})["sos_active"] = True
            data.setdefault("escalation", {}).setdefault("runtime", {})["active_alarm_escalations"] = {"alarm": {}}
            saving = asyncio.create_task(self.runtime.save(include_history=False))
            release.set()
            with self.assertRaises(OSError):
                await purging
            await saving
        for value in (data, self.runtime._store.value):
            self.assertEqual((value["state"], value["last_armed"]), ("armed_away", "armed_away"))
            self.assertEqual(value["security"]["failed_attempts"], 4)
            self.assertTrue(value["security"]["sos"]["runtime"]["sos_active"])
            self.assertIn("alarm", value["escalation"]["runtime"]["active_alarm_escalations"])
        self.assertEqual(data["alarm_triggers"], history_before)

    async def test_lifecycle_apply_keeps_history_updates_durable(self):
        """The apply view keeps the row objects that the journal tracks."""
        data = self.runtime.data
        path = ("notifications", "history", "records")
        rows = data["notifications"].setdefault("history", {}).setdefault("records", [])
        rows.extend({"id": f"n{index}", "status": "pending"} for index in range(3))
        self.runtime.record_history_rows(path)
        self.runtime.record_history_rows(path, [rows[0]])
        await self.runtime.flush_history()

        data["sensor_manager"]["sensors"]["door"] = {
            "sensor_id": "door", "sensor_name": "Door", "enabled": True, "bindings": [],
        }
        await _apply_lifecycle(self.runtime, {
            "resource_type": "alarm_sensor", "resource_id": "door", "action": "exclude",
        })
        self.assertNotIn("door", data["sensor_manager"]["sensors"])

        row = data["notifications"]["history"]["records"][1]
        row["status"] = "delivered"
        self.runtime.record_history_rows(path, [row])
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(
            [item["status"] for item in loaded["notifications"]["history"]["records"]],
            ["pending", "delivered", "pending"],
        )

    async def test_notification_clear_failure_preserves_concurrent_delivery(self):
        notifications = importlib.import_module(f"{storage_module.__package__}.notification_history")
        await notifications.record_notification_history(self.runtime, event_type="sensor_alert", status="accepted")
        await self.runtime.flush_history()
        entered, release = asyncio.Event(), asyncio.Event()

        async def failed(*args, **kwargs):
            entered.set()
            await release.wait()
            raise OSError("snapshot failed")

        with patch.object(self.runtime._split_layout, "save_history", failed):
            clearing = asyncio.create_task(notifications.clear_notification_history(self.runtime))
            await entered.wait()
            await notifications.record_notification_history(self.runtime, event_type="sensor_alert", status="accepted")
            release.set()
            with self.assertRaises(OSError):
                await clearing
        await self.runtime.flush_history()
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(len(loaded["notifications"]["history"]["records"]), 2)
        self.assertEqual(loaded["notifications"]["history"], self.runtime.data["notifications"]["history"])

    async def test_background_generation_cleanup_cannot_block_runtime_commits(self):
        layout = self.runtime._split_layout
        await layout.queue_generation_cleanup("abandoned")
        entered, release = asyncio.Event(), asyncio.Event()
        original = layout.remove_generation

        async def blocked(generation):
            entered.set()
            await release.wait()
            return await original(generation)

        with patch.object(layout, "remove_generation", blocked):
            layout._start_cleanup(startup_delay=0)
            await entered.wait()
            try:
                await self.runtime.log_user_activity(None, "during_cleanup", "success")
                await asyncio.wait_for(self.runtime.save(include_history=False), 3)
                self.assertTrue(await asyncio.wait_for(self.runtime.flush_history(), 3))
            finally:
                release.set()
            await self.runtime.async_shutdown()
        self.assertTrue(layout._cleanup_task.done())
        self.assertFalse(layout._cleanup_task.cancelled())

    async def test_cancelled_cleanup_does_not_strand_shutdown_or_reload(self):
        layout = self.runtime._split_layout
        layout._start_cleanup(startup_delay=120)
        layout._cleanup_task.cancel()
        await asyncio.gather(layout._cleanup_task, return_exceptions=True)
        await self.runtime.log_user_activity(None, "cancelled_cleanup_shutdown", "success")
        await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        await self.runtime.async_shutdown()
        self.assertTrue(self.runtime._shutdown_complete)
        for journal in layout._journals.values():
            self.assertTrue(journal._closed)
            self.assertFalse(journal._worker_futures)
        previous = self.runtime
        self.runtime = _runtime(previous._store.value)
        self.runtime._split_layout.journal_root = layout.journal_root
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()
        actions = [row.get("action") for rows in self.runtime.data["user_activity_log"].values() for row in rows]
        self.assertIn("cancelled_cleanup_shutdown", actions)

    async def test_failed_cleanup_does_not_strand_journal_workers(self):
        layout = self.runtime._split_layout

        async def failed_cleanup():
            raise OSError("injected cleanup failure")

        layout._cleanup_task = asyncio.create_task(failed_cleanup())
        await asyncio.gather(layout._cleanup_task, return_exceptions=True)
        with self.assertLogs(layout.__module__, level="WARNING"):
            await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        self.assertTrue(self.runtime._shutdown_complete)
        self.assertTrue(all(journal._closed for journal in layout._journals.values()))

    async def test_cancelled_cleanup_waits_for_actual_directory_deletion(self):
        layout = self.runtime._split_layout
        await layout.queue_generation_cleanup("abandoned")
        await layout._journal("abandoned").create({"activity_log": {}}, [])
        entered, release = threading.Event(), threading.Event()
        layout_module = importlib.import_module(storage_module.__package__ + ".storage_layout")
        original = layout_module.shutil.rmtree

        def blocked(directory):
            entered.set()
            if not release.wait(5):
                raise TimeoutError("test did not release directory deletion")
            original(directory)

        with patch.object(layout_module.shutil, "rmtree", blocked):
            layout._start_cleanup(startup_delay=0)
            closing = None
            try:
                self.assertTrue(await asyncio.to_thread(entered.wait, 15))
                layout._cleanup_task.cancel()
                closing = asyncio.create_task(self.runtime.async_shutdown())
                await asyncio.sleep(0.02)
                self.assertFalse(layout._cleanup_task.done())
                self.assertFalse(closing.done())
                replacement = layout_module.SplitStorageLayout.__new__(layout_module.SplitStorageLayout)
                replacement.journal_root = layout.journal_root
                with self.assertRaisesRegex(RuntimeError, "predecessor"):
                    replacement._claim_journal_root()
            finally:
                release.set()
                await asyncio.gather(layout._cleanup_task, return_exceptions=True)
                if closing is not None:
                    await asyncio.wait_for(closing, 2)
        self.assertTrue(self.runtime._shutdown_complete)
        self.assertFalse(HistoryJournal.directory_for(layout.journal_root, "abandoned").exists())

    async def test_caller_cancellation_still_drains_cleanup_and_workers(self):
        layout = self.runtime._split_layout
        entered, release = asyncio.Event(), asyncio.Event()

        async def blocked_cleanup():
            entered.set()
            await release.wait()

        layout._cleanup_task = asyncio.create_task(blocked_cleanup())
        await entered.wait()
        closing = asyncio.create_task(layout.shutdown_journals())
        await asyncio.sleep(0)
        closing.cancel()
        await asyncio.sleep(0)
        self.assertFalse(closing.done())
        self.assertFalse(layout._cleanup_task.cancelled())
        try:
            self.assertTrue(any(not journal._closed for journal in layout._journals.values()))
        finally:
            release.set()
        with self.assertRaises(asyncio.CancelledError):
            await asyncio.wait_for(closing, 2)
        self.assertTrue(all(journal._closed for journal in layout._journals.values()))

    async def test_rf_low_battery_fields_survive_clean_shutdown_and_replay(self):
        package_name = storage_module.__package__ + ".rf_bridge"
        if package_name not in sys.modules:
            package = types.ModuleType(package_name)
            package.__path__ = [str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge")]
            sys.modules[package_name] = package
        bridge_module = importlib.import_module(package_name + ".bridge")
        self.runtime.update_sensor_stats("battery-sensor", storage_module.utcnow(), "Old name", "pir")
        await self.runtime.flush_history()
        entry = self.runtime.data["sensor_stats"]["battery-sensor"]
        entry.pop("metadata", None)
        self.runtime.record_history_change(("sensor_stats", "battery-sensor"))
        await self.runtime.flush_history()
        manager = types.SimpleNamespace(storage=self.runtime, hass=self.runtime._hass)
        bridge = bridge_module.RFBridgeNormalizedBridge(manager)
        await bridge.async_process_integrated_low_battery({
            "sensor_id": "battery-sensor", "sensor_name": "Updated name", "sensor_type": "door",
            "battery_code": "LOW", "first_seen": "2026-10-09T12:00:00+00:00",
        })
        self.assertIs(self.runtime.data["sensor_stats"]["battery-sensor"], entry)
        changes = self.runtime._split_layout.mutations.capture()
        self.assertEqual({tuple(change["path"]) for change in changes}, {
            ("sensor_stats", "battery-sensor", "metadata", "low_battery"),
            ("sensor_stats", "battery-sensor", "sensor_name"),
            ("sensor_stats", "battery-sensor", "sensor_type"),
        })
        expected = copy.deepcopy(entry)
        previous = self.runtime
        await previous.async_shutdown()
        self.runtime = _runtime(previous._store.value)
        self.runtime._split_layout.journal_root = previous._split_layout.journal_root
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()
        self.assertEqual(self.runtime.data["sensor_stats"]["battery-sensor"], expected)

    async def test_caller_cancellation_is_preserved_when_cleanup_is_cancelled_too(self):
        layout = self.runtime._split_layout
        layout._cleanup_task = asyncio.create_task(asyncio.sleep(120))
        closing = asyncio.create_task(layout.shutdown_journals())
        await asyncio.sleep(0)
        layout._cleanup_task.cancel()
        closing.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await asyncio.wait_for(closing, 2)
        self.assertTrue(layout._cleanup_task.cancelled())
        self.assertTrue(all(journal._closed for journal in layout._journals.values()))

    async def test_cleanup_waits_for_mandatory_recovery_admission(self):
        layout = self.runtime._split_layout
        layout._cleanup_admitted = False
        await layout.queue_generation_cleanup("unresolved")
        with patch.object(layout, "remove_generation", return_value=True) as remove:
            await layout.cleanup_pending_generations(self.runtime._history_generation)
            remove.assert_not_called()
            await self.runtime.async_admit_history_cleanup()
            remove.assert_awaited_once_with("unresolved")

    async def test_repeated_reload_drains_timers_workers_and_pending_observations(self):
        for index in range(3):
            self.runtime.start_history_merges()
            await self.runtime.log_user_activity(None, f"reload_{index}", "success")
            previous = self.runtime
            await previous.async_shutdown()
            self.assertTrue(previous._split_layout._cleanup_task.done())
            for journal in previous._split_layout._journals.values():
                self.assertTrue(journal._closed)
                self.assertFalse(journal._worker_futures)
                if journal._scheduler is not None:
                    self.assertTrue(journal._scheduler.done())
            self.runtime = _runtime(previous._store.value)
            self.runtime._split_layout.journal_root = previous._split_layout.journal_root
            self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
            await self.runtime.load()
            await self.runtime.async_admit_history_cleanup()
            actions = [row.get("action") for rows in self.runtime.data["user_activity_log"].values() for row in rows]
            self.assertIn(f"reload_{index}", actions)

    async def test_panel_sensor_history_maintenance_is_durable_and_rolls_back(self):
        source = ast.parse(((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8"))
        view = next(node for node in source.body if isinstance(node, ast.ClassDef) and node.name == "AlarmConfigUpdateView")
        handler = next(node for node in view.body if isinstance(node, ast.AsyncFunctionDef) and node.name == "_post_impl")
        branch = next(node for node in ast.walk(handler) if isinstance(node, ast.If)
                      and "sensor_manager_clear_history" in ast.unparse(node.test)
                      and "callable(maintenance)" in ast.unparse(node.test))
        function = ast.parse("async def commit(storage, section, sensor_id, history, operation_id):\n    pass\n").body[0]
        function.body = [ast.parse('maintenance = getattr(storage, "history_maintenance_transaction", None)').body[0],
                         branch, ast.Return(value=ast.Name(id="sync", ctx=ast.Load()))]
        namespace = {"_config_sync_domains": lambda section: {"history", "sensors"}}
        exec(compile(ast.fix_missing_locations(ast.Module(body=[function], type_ignores=[])), "api.py", "exec"), namespace)
        for section in ("sensor_manager_clear_history", "sensor_manager_reset_stats"):
            with self.subTest(section=section):
                await self.runtime.log_activity("door", "door", "contact", "open", "disarmed", "Door")
                self.runtime.update_sensor_stats("door", storage_module.utcnow())
                await self.runtime.flush_history()
                before = copy.deepcopy(self.runtime.data)
                previous_generation = self.runtime._history_generation
                with patch.object(self.runtime._split_layout, "save_history", side_effect=OSError("snapshot failed")):
                    with self.assertRaises(OSError):
                        await namespace["commit"](self.runtime, section, "door", None, "history-test")
                self.assertEqual(self.runtime.data, before)
                await namespace["commit"](self.runtime, section, "door", None, "history-test")
                self.assertNotEqual(self.runtime._history_generation, previous_generation)
                loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
                for key in ("sensor_stats", "activity_log"):
                    self.assertEqual(loaded[key], self.runtime.data[key])

    async def test_snapshot_export_and_shutdown_do_not_require_merge(self):
        await self.runtime.log_user_activity(None, "pending", "success")
        journal = self.runtime._split_layout._journal(self.runtime._history_generation)
        with patch.object(journal, "merge", side_effect=AssertionError("merge must not be required")):
            snapshot = await self.runtime.async_consistent_snapshot()
            self.assertEqual(snapshot["user_activity_log"], self.runtime.data["user_activity_log"])
            await self.runtime.async_shutdown()
            await self.runtime.async_shutdown()
        self.assertFalse(journal._worker_futures)
        self.assertTrue(journal._closed)
        with self.assertRaisesRegex(RuntimeError, "unloaded"):
            await self.runtime.save(include_history=False)

    async def test_replacement_instance_is_refused_until_predecessor_drains(self):
        replacement = _runtime(canonical_value())
        replacement._split_layout.journal_root = self.runtime._split_layout.journal_root
        try:
            with self.assertRaisesRegex(RuntimeError, "predecessor"):
                await replacement.load()
        finally:
            await replacement.async_shutdown()
        await self.runtime.async_shutdown()
        replacement = _runtime(self.runtime._store.value)
        replacement._split_layout.journal_root = self.runtime._split_layout.journal_root
        try:
            await replacement.load()
            self.assertEqual(replacement.data["_storage_layout"]["version"], 3)
        finally:
            await replacement.async_shutdown()

    async def test_outbox_projects_once_and_clears_after_journal_commit(self):
        entry = self.runtime.append_config_audit(
            category="system", action="updated", target_type="setting", target_id="language",
            actor={"ha_user_id": "admin"}, summary="Language updated")
        await self.runtime.save(emit_config_changed=True, changed_domains={"system"}, operation="journal_outbox")
        await self.runtime._history_projection_task
        self.assertEqual(self.runtime._store.value.get("_history_projection_outbox"), [])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        records = [row for rows in loaded["user_activity_log"].values() for row in rows
                   if row.get("correlation_id") == entry["id"]]
        self.assertEqual(len(records), 1)

    async def test_outbox_drains_audits_added_during_journal_commit(self):
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.runtime._split_layout.commit_mutations

        async def blocked(*args):
            entered.set()
            await release.wait()
            return await original(*args)

        with patch.object(self.runtime._split_layout, "commit_mutations", blocked):
            first = self.runtime.append_config_audit(category="system", summary="First audit", force=True)
            await self.runtime.save(include_history=False)
            await asyncio.wait_for(entered.wait(), 15)
            worker = self.runtime._history_projection_task
            second = self.runtime.append_config_audit(category="system", summary="Concurrent audit", force=True)
            try:
                await self.runtime.save(include_history=False)
            finally:
                release.set()
            await asyncio.wait_for(worker, 2)
        self.assertEqual(self.runtime._store.value["_history_projection_outbox"], [])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        ids = [row.get("correlation_id") for rows in loaded["user_activity_log"].values() for row in rows]
        self.assertEqual(ids.count(first["id"]), 1)
        self.assertEqual(ids.count(second["id"]), 1)

    async def test_outbox_clear_failure_restores_intent_and_retries_without_duplicates(self):
        original = self.runtime._store.async_save
        failures = 0

        async def fail_clear_once(value):
            nonlocal failures
            if not value.get("_history_projection_outbox") and failures == 0:
                failures += 1
                raise OSError("outbox clear failed")
            await original(value)

        entry = self.runtime.append_config_audit(category="system", summary="Retry audit", force=True)
        with patch.object(self.runtime._store, "async_save", fail_clear_once), patch.object(
                storage_module, "_STORAGE_WRITE_BACKOFF_SECONDS", (0.01,)):
            await self.runtime.save(include_history=False)
            await asyncio.wait_for(self.runtime._history_projection_task, 2)
        self.assertEqual(failures, 1)
        self.assertEqual(self.runtime._store.value["_history_projection_outbox"], [])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        ids = [row.get("correlation_id") for rows in loaded["user_activity_log"].values() for row in rows]
        self.assertEqual(ids.count(entry["id"]), 1)

    async def test_outbox_retries_failed_journal_commit(self):
        entry = self.runtime.append_config_audit(category="system", summary="Commit retry", force=True)
        original = self.runtime._split_layout.commit_mutations
        calls = 0

        async def fail_once(*args):
            nonlocal calls
            calls += 1
            if calls == 1:
                raise OSError("journal commit failed")
            return await original(*args)

        with patch.object(self.runtime._split_layout, "commit_mutations", fail_once), patch.object(
                storage_module, "_STORAGE_WRITE_BACKOFF_SECONDS", (0.01,)):
            await self.runtime.save(include_history=False)
            await asyncio.wait_for(self.runtime._history_projection_task, 2)
        self.assertGreaterEqual(calls, 2)
        self.assertEqual(self.runtime._store.value["_history_projection_outbox"], [])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        ids = [row.get("correlation_id") for rows in loaded["user_activity_log"].values() for row in rows]
        self.assertEqual(ids.count(entry["id"]), 1)

    async def test_shutdown_retries_failed_config_only_intent_without_history_write(self):
        original = self.runtime._store.async_save
        calls = 0

        async def fail_once(value):
            nonlocal calls
            calls += 1
            if calls == 1:
                raise OSError("transient shutdown failure")
            await original(value)

        self.runtime.data["ui"]["clock_format"] = "24h"
        with patch.object(self.runtime._store, "async_save", fail_once), patch.object(
                self.runtime._split_layout, "commit_mutations", wraps=self.runtime._split_layout.commit_mutations) as commit:
            self.runtime.schedule_save(include_history=False, delay_seconds=0.1)
            await asyncio.wait_for(self.runtime.async_shutdown(), 2)
            commit.assert_not_called()
        self.assertEqual(calls, 2)
        self.assertEqual(self.runtime._store.value["ui"]["clock_format"], "24h")
        self.assertFalse(self.runtime._scheduled_save_requested)
        self.assertTrue(self.runtime._shutdown_complete)

    async def test_shutdown_reports_persistent_config_failure_and_closes_workers(self):
        self.runtime.data["ui"]["clock_format"] = "24h"
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("persistent failure")), patch.object(
                storage_module, "_STORAGE_SHUTDOWN_BACKOFF_SECONDS", 0.01):
            self.runtime.schedule_save(include_history=False, delay_seconds=0.1)
            with self.assertRaisesRegex(OSError, "persistent failure"):
                await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        self.assertTrue(self.runtime._scheduled_save_requested)
        self.assertTrue(self.runtime._shutdown_complete)
        for journal in self.runtime._split_layout._journals.values():
            self.assertTrue(journal._closed)
            self.assertFalse(journal._worker_futures)

        with self.assertRaisesRegex(OSError, "persistent failure"):
            await self.runtime.async_shutdown()

    async def test_shutdown_reports_uncommitted_history_and_closes_workers(self):
        self.runtime._storage_shutting_down = True
        await self.runtime.log_user_activity(None, "shutdown_observation", "success")
        with patch.object(self.runtime._split_layout, "commit_mutations", side_effect=OSError("disk unavailable")):
            with self.assertRaisesRegex(RuntimeError, "shutdown_history_flush_failed"):
                await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        self.assertGreater(self.runtime._history_dirty_seq, self.runtime._history_persisted_seq)
        self.assertTrue(self.runtime._shutdown_complete)
        for journal in self.runtime._split_layout._journals.values():
            self.assertTrue(journal._closed)
            self.assertFalse(journal._worker_futures)

        with self.assertRaisesRegex(RuntimeError, "shutdown_history_flush_failed"):
            await self.runtime.async_shutdown()

    async def test_post_restore_config_failure_retains_config_only_retry(self):
        self.runtime.begin_system_restore()
        self.runtime.data["ui"]["clock_format"] = "24h"
        with self.assertRaisesRegex(RuntimeError, "configuration_persistence_deferred"):
            await self.runtime.save(include_history=False)
        self.runtime._storage_shutting_down = True
        with patch.object(self.runtime._store, "async_save", side_effect=OSError("post-restore failure")):
            with self.assertRaisesRegex(OSError, "post-restore failure"):
                await self.runtime.end_system_restore(flush_pending=True)
        self.assertTrue(self.runtime._scheduled_save_requested)
        self.assertFalse(self.runtime._scheduled_save_history_requested)
        await self.runtime.async_shutdown()
        self.assertEqual(self.runtime._store.value["ui"]["clock_format"], "24h")

    async def test_history_close_cancellation_still_drains_rf_owner(self):
        original = self.runtime._split_layout.shutdown_journals
        cancelled = False

        async def close_then_cancel():
            nonlocal cancelled
            await original()
            if not cancelled:
                cancelled = True
                raise asyncio.CancelledError()

        with patch.object(self.runtime._split_layout, "shutdown_journals", close_then_cancel), patch.object(
                self.runtime._rf_runtime, "close", wraps=self.runtime._rf_runtime.close) as rf_close:
            with self.assertRaises(asyncio.CancelledError):
                await self.runtime.async_shutdown()
            rf_close.assert_awaited_once()
        self.assertTrue(self.runtime._shutdown_complete)

    async def test_cancelled_final_config_save_does_not_spin_or_leave_workers(self):
        self.runtime.data["ui"]["clock_format"] = "24h"
        with patch.object(self.runtime, "save", side_effect=asyncio.CancelledError()):
            self.runtime.schedule_save(include_history=False, delay_seconds=0.1)
            with self.assertRaises(asyncio.CancelledError):
                await asyncio.wait_for(self.runtime.async_shutdown(), 2)
        self.assertTrue(self.runtime._scheduled_save_requested)
        self.assertTrue(self.runtime._shutdown_complete)
        for journal in self.runtime._split_layout._journals.values():
            self.assertTrue(journal._closed)
            self.assertFalse(journal._worker_futures)

    async def test_final_config_diagnostic_deadline_never_abandons_writer(self):
        entered, release = asyncio.Event(), asyncio.Event()
        original_save = self.runtime._store.async_save
        original_wait = asyncio.wait

        async def blocked(value):
            entered.set()
            await release.wait()
            await original_save(value)

        async def short_diagnostic(tasks, *, timeout):
            self.assertEqual(timeout, 10.0)
            return await original_wait(tasks, timeout=0.01)

        self.runtime.data["ui"]["clock_format"] = "24h"
        self.runtime._storage_shutting_down = True
        self.runtime.schedule_save(include_history=False)
        self.assertIsNone(self.runtime._scheduled_save_task)
        with patch.object(self.runtime._store, "async_save", blocked), patch.object(
                storage_module.asyncio, "wait", short_diagnostic):
            with self.assertLogs(storage_module._LOGGER, level="ERROR") as logs:
                shutting_down = asyncio.create_task(self.runtime.async_shutdown())
                try:
                    await asyncio.wait_for(entered.wait(), 15)
                    await asyncio.sleep(0.04)
                    self.assertFalse(shutting_down.done())
                    self.assertFalse(getattr(self.runtime, "_shutdown_complete", False))
                finally:
                    release.set()
                await asyncio.wait_for(shutting_down, 2)
        self.assertTrue(any("retaining ownership" in line for line in logs.output))
        self.assertEqual(self.runtime._store.value["ui"]["clock_format"], "24h")
        self.assertTrue(self.runtime._shutdown_complete)

    async def test_pre_restore_flush_failure_never_publishes_active_recovery_journal(self):
        manager_module = importlib.import_module(f"{storage_module.__package__}.system_backup_manager")
        from tests.test_storage_contract_runtime import _Store

        for route in ("plan", "snapshot"):
            for failure in (False, OSError("preflight failed"), asyncio.CancelledError()):
                with self.subTest(route=route, failure=type(failure).__name__):
                    manager = manager_module.SystemBackupManager(self.runtime._hass, self.runtime)
                    manager._store = _Store(None)
                    now = manager_module._now()
                    manager._state["snapshots"] = [{
                        "id": "target", "payload": copy.deepcopy(self.runtime.data),
                        "created_at": now.isoformat(), "expires_at": (now + timedelta(days=7)).isoformat()}]
                    manager.safe_state = lambda: {"safe": True, "blockers": []}
                    manager.create_snapshot = AsyncMock()
                    manager._cleanup_history_generations = AsyncMock()
                    manager._plans["plan"] = {
                        "plan_checksum": "checksum", "created_at": now,
                        "revision": manager_module.configuration_revision(self.runtime.data)}
                    await manager._persist_state()
                    flush = AsyncMock(return_value=False) if failure is False else AsyncMock(side_effect=failure)
                    error_type = RuntimeError if failure is False else type(failure)
                    with patch.object(self.runtime, "flush_history", flush):
                        with self.assertRaises(error_type):
                            if route == "plan":
                                await manager.apply_plan("plan", "checksum")
                            else:
                                await manager.restore_snapshot("target")
                    manager.create_snapshot.assert_not_called()
                    self.assertIsNone(manager._state["journal"])
                    self.assertIsNone(manager._store.value["journal"])
                    self.runtime.data["ui"]["clock_format"] = "24h"
                    await self.runtime.save(include_history=False)
                    await manager.async_setup()
                    self.assertEqual(self.runtime._store.value["ui"]["clock_format"], "24h")

    async def test_notification_timeouts_are_public_projections_without_unjournaled_mutation(self):
        notifications = importlib.import_module(f"{storage_module.__package__}.notification_history")
        await notifications.record_notification_history(self.runtime, event_type="sensor_alert", status="pending")
        history = self.runtime.data["notifications"]["history"]
        rows = history["records"]
        record = rows[0]
        now = notifications.utcnow()
        record.update(created_at=(now - timedelta(minutes=10)).isoformat(),
                      updated_at=(now - timedelta(minutes=10)).isoformat(),
                      receipt_state="awaiting_receipt",
                      receipt_threshold_at=(now - timedelta(minutes=5)).isoformat())
        self.runtime.record_history_rows(("notifications", "history", "records"), [record])
        await self.runtime.flush_history()
        before = copy.deepcopy(history)
        payload = notifications.public_notification_history_payload(self.runtime.data, result="interrupted")
        self.assertEqual(payload["summary"]["interrupted"], 1)
        public = payload["records"][0]
        self.assertEqual(public["status"], "interrupted")
        self.assertEqual(public["receipt_state"], "no_receipt_observed")
        self.assertEqual(public["device_delivery_status"], "not_confirmed")
        self.assertTrue(public["interrupted_at"])
        later = notifications.public_notification_history_record(record, now=now + timedelta(minutes=1))
        self.assertEqual(later, public)
        self.assertEqual(history, before)
        self.assertIs(history["records"], rows)
        self.assertIs(rows[0], record)
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(loaded["notifications"]["history"]["records"][0]["status"], "pending")
        confirmed = dict(record, status="accepted", receipt_state="receipt_confirmed", device_delivery_status="confirmed")
        self.assertEqual(notifications.public_notification_history_record(confirmed)["receipt_state"], "receipt_confirmed")


if __name__ == "__main__":
    unittest.main()
