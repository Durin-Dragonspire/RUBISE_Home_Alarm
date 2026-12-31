"""Durability, coalescing and lock boundaries for interval history commits."""
from __future__ import annotations

import asyncio
import ast
import importlib
import logging
import copy
import time
import unittest
from pathlib import Path
from typing import Any
from types import SimpleNamespace
from unittest.mock import patch

from tests.test_storage_contract_runtime import _runtime, _Store, canonical_value, storage_module
from tests.test_storage_layout import layout, MemoryStore
from tests.storage_io_counter import CountingStore


class HistoryIntervalFlusherTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.runtime = _runtime(canonical_value())
        await self.runtime.load()
        self.generation = self.runtime._history_generation
        self.history = self.runtime._split_layout._generation_store(self.generation)
        self.counters = {}
        self.runtime._split_layout._history_stores = {
            key: CountingStore(store, "history", self.counters)
            for key, store in self.runtime._split_layout._history_stores.items()}
        self.runtime._store = CountingStore(self.runtime._store, "config", self.counters)

    async def asyncTearDown(self):
        await self.runtime.async_shutdown()

    async def test_marks_coalesce_and_events_follow_durability(self):
        for _ in range(100):
            self.runtime.mark_history_dirty("storm", config=True, feeds={"activity"})
        self.assertEqual(self.counters, {})
        self.assertEqual(len(self.runtime._history_mark_times), 1)
        self.assertEqual(self.runtime._hass.bus.events, [])
        self.assertTrue(await self.runtime.flush_history("test"))
        self.assertEqual(self.counters["history"]["saves"], 1)
        self.assertEqual(self.counters["config"]["saves"], 1)
        self.assertEqual(self.runtime._hass.bus.events[-1][1], {"feeds": ["activity"]})
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(self.runtime._history_marks_coalesced, 99)

    async def test_continuous_activity_cannot_starve_fixed_deadline(self):
        self.runtime._history_flush_interval = lambda: 0.04
        now = 100.0
        committed = asyncio.Event()

        async def commit_at_deadline(reason):
            self.assertEqual(reason, "interval")
            self.assertGreaterEqual(now, self.runtime._history_dirty_since + 0.04)
            self.runtime._history_flush_succeeded(self.runtime._history_dirty_seq)
            self.runtime._history_flushes += 1
            committed.set()
            return True

        # Test scheduling independently of host speed and disk latency. The
        # other tests exercise real commit failures and durability boundaries.
        clock = SimpleNamespace(monotonic=lambda: now)
        with patch.object(storage_module, "time", clock), \
             patch.object(self.runtime, "flush_history", commit_at_deadline):
            for expected in (1, 2):
                committed.clear()
                self.runtime.mark_history_dirty("steady", config=True)
                first_mark = self.runtime._history_dirty_since
                await asyncio.sleep(0)
                for _ in range(3):
                    now += 0.01
                    self.runtime.mark_history_dirty("steady", config=True)
                    await asyncio.sleep(0)
                    self.assertEqual(self.runtime._history_dirty_since, first_mark)
                self.assertEqual(self.runtime._history_flushes, expected - 1)
                now += 0.02
                self.runtime.mark_history_dirty("steady", config=True)
                await asyncio.wait_for(committed.wait(), 2)
                self.assertEqual(self.runtime._history_flushes, expected)
                self.assertEqual(self.runtime._history_persisted_seq,
                                 self.runtime._history_dirty_seq)
                if self.runtime._history_flush_task:
                    await self.runtime._history_flush_task

    async def test_runtime_only_has_no_prompt_save_task(self):
        self.runtime.schedule_save(runtime_only=True, operation="sensor")
        self.assertIsNone(self.runtime._scheduled_save_task)
        self.assertTrue(self.runtime.storage_write_health()["history_dirty"])
        self.assertTrue(self.runtime._history_config_seq)

    async def test_config_only_never_projects_or_replaces_history(self):
        rows = self.runtime.data.setdefault("activity_log", {}).setdefault("today", [])
        row = {"id": "identity"}
        rows.append(row)
        with patch.object(storage_module, "history_payload", side_effect=AssertionError("copied history")), \
             patch.object(storage_module, "apply_history_payload", side_effect=AssertionError("replaced history")):
            await self.runtime.save(include_history=False)
        self.assertIs(self.runtime.data["activity_log"]["today"], rows)
        self.assertIs(rows[0], row)
        self.assertNotIn("history", self.counters)

    async def test_wrong_pin_completes_with_one_config_write_no_history(self):
        # Runtime security normalization normally happens before API traffic.
        self.runtime.get_lockout_state()
        async def blocked(*args, **kwargs):
            raise AssertionError("wrong PIN awaited history")
        with patch.object(self.runtime._split_layout, "save_history", blocked):
            async def wrong_pin():
                await self.runtime.log_user_activity(None, "pin", "failure")
                await self.runtime.record_failed_attempt()
                await self.runtime.log_user_activity(None, "arm", "failure")
            started = time.monotonic()
            await asyncio.wait_for(wrong_pin(), 0.25)
            self.assertLess(time.monotonic() - started, 0.25)
        self.assertEqual(self.counters["config"]["saves"], 1)
        self.assertNotIn("history", self.counters)

    async def test_transaction_owner_flush_has_no_deadlock(self):
        async def transaction():
            async with storage_module.storage_config_transaction(self.runtime):
                self.assertTrue(storage_module.current_config_transaction(self.runtime))
                self.runtime.mark_history_dirty("owned", config=True)
                self.assertTrue(await self.runtime.flush_history("owned"))
        await asyncio.wait_for(transaction(), 0.25)

    async def test_expedite_deadline_is_bounded_and_clears_after_commit(self):
        before = time.monotonic()
        self.runtime.mark_history_dirty("trigger", expedite=True)
        self.assertLessEqual(self.runtime._history_expedite_deadline, before + 2.01)
        await self.runtime.flush_history()
        self.assertIsNone(self.runtime._history_expedite_deadline)

    async def test_history_settings_api_payload_roundtrip(self):
        source = Path(storage_module.__file__).with_name("api.py").read_text(encoding="utf-8")
        node = next(node for node in ast.parse(source).body
                    if isinstance(node, ast.FunctionDef) and node.name == "_history_status_payload")
        namespace = {"copy": copy}
        exec(compile(ast.Module(body=[node], type_ignores=[]), "api.py", "exec"), namespace)
        self.runtime.update_history_settings({"flush_interval_seconds": 23, "merge_interval_minutes": 30})
        await self.runtime.save(emit_config_changed=True, changed_domains={"history"}, operation="settings_test")
        payload = namespace["_history_status_payload"](self.runtime)
        self.assertEqual(payload["flush_interval_range"], [2, 60])
        self.assertEqual(payload["merge_interval_range"], [1, 1440])
        self.assertEqual(payload["settings"]["merge_interval_minutes"], 30)
        self.assertEqual(payload["settings"]["flush_interval_seconds"], 23)
        self.assertEqual(self.runtime._store.value["history"]["settings"]["flush_interval_seconds"], 23)

    async def test_config_save_and_backup_proceed_during_blocked_history(self):
        started, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._split_layout.save_history

        async def blocking(*args, **kwargs):
            started.set()
            await release.wait()
            return await save(*args, **kwargs)

        self.runtime.mark_history_dirty("blocked")
        with patch.object(self.runtime._split_layout, "save_history", blocking):
            flush = asyncio.create_task(self.runtime.flush_history("blocked"))
            await started.wait()
            try:
                self.runtime.data["state"] = "armed_home"
                await asyncio.wait_for(self.runtime.save(include_history=False), 0.25)
                snapshot = await asyncio.wait_for(self.runtime.async_consistent_snapshot(), 0.25)
                self.assertEqual(snapshot["state"], "armed_home")
                self.assertFalse(self.runtime._persistence_lock.locked())
            finally:
                release.set()
                self.assertTrue(await flush)

    async def test_marks_during_io_remain_dirty_and_invalidate_only_after_next_flush(self):
        started, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._split_layout.save_history

        async def blocking(*args, **kwargs):
            started.set()
            await release.wait()
            return await save(*args, **kwargs)

        self.runtime.mark_history_dirty("first", feeds={"activity"})
        with patch.object(self.runtime._split_layout, "save_history", blocking):
            flush = asyncio.create_task(self.runtime.flush_history())
            await started.wait()
            self.runtime.mark_history_dirty("second", feeds={"activity"})
            release.set()
            await flush
        self.assertTrue(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(len(self.runtime._hass.bus.events), 1)
        await self.runtime.flush_history()
        self.assertEqual(len(self.runtime._hass.bus.events), 2)

    async def test_failed_flush_retains_dirty_and_retries(self):
        self.runtime.mark_history_dirty("retry", config=True)
        with patch.object(self.runtime._split_layout, "save_history", side_effect=OSError("disk full")):
            self.assertFalse(await self.runtime.flush_history())
        self.assertTrue(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(self.runtime._history_flush_failures, 1)
        self.assertTrue(await self.runtime.flush_history())

    async def test_retry_backoff_and_stop_wakeup(self):
        save = self.runtime._split_layout.save_history
        attempts = 0
        first_failure = asyncio.Event()

        async def flaky(*args, **kwargs):
            nonlocal attempts
            attempts += 1
            if attempts == 1:
                first_failure.set()
                raise OSError("transient")
            return await save(*args, **kwargs)

        self.runtime._history_flush_interval = lambda: 0.001
        with patch.object(self.runtime._split_layout, "save_history", flaky):
            self.runtime.mark_history_dirty("retry_runner")
            await first_failure.wait()
            await asyncio.sleep(0)
            for _ in range(20):
                self.runtime.mark_history_dirty("retry_storm")
            await asyncio.sleep(0.02)
            self.assertEqual(attempts, 1)
            self.runtime.begin_hass_stop()
            await asyncio.wait_for(self.runtime._history_flush_task, 0.25)
        self.assertEqual(attempts, 2)
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])

    async def test_concurrent_flushes_group_commit(self):
        self.runtime.mark_history_dirty("group")
        results = await asyncio.gather(*(self.runtime.flush_history() for _ in range(10)))
        self.assertTrue(all(results))
        self.assertEqual(self.counters["history"]["saves"], 1)

    async def test_cancelled_flush_resolves_io_before_releasing_ownership(self):
        started, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._split_layout.save_history

        async def blocking(*args, **kwargs):
            started.set()
            await release.wait()
            return await save(*args, **kwargs)

        self.runtime.mark_history_dirty("cancel")
        with patch.object(self.runtime._split_layout, "save_history", blocking):
            flush = asyncio.create_task(self.runtime.flush_history())
            await started.wait()
            flush.cancel()
            await asyncio.sleep(0)
            self.assertFalse(flush.done())
            self.assertTrue(self.runtime._history_io_lock.locked())
            release.set()
            with self.assertRaises(asyncio.CancelledError):
                await flush
        self.assertFalse(self.runtime._history_io_lock.locked())
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])
        self.assertNotIn(self.generation, self.runtime._split_layout._head_cache())

    async def test_rf_real_storage_shares_interval_writer(self):
        source = Path(storage_module.__file__).parent / "rf_bridge" / "services.py"
        node = next(node for node in ast.parse(source.read_text(encoding="utf-8")).body
                    if isinstance(node, ast.ClassDef) and node.name == "RFPersistenceCoordinator")
        namespace = {"asyncio": asyncio, "time": time, "Any": Any, "_LOGGER": logging.getLogger(__name__)}
        exec(compile(ast.Module(body=[node], type_ignores=[]), str(source), "exec"), namespace)
        coordinator = namespace["RFPersistenceCoordinator"](self.runtime._hass, self.runtime)
        self.runtime._history_flush_interval = lambda: 0.04
        for _ in range(10):
            coordinator.mark_dirty("bursts")
            self.runtime.schedule_save(runtime_only=True, operation="sensor")
        self.assertIsNone(coordinator.scheduled_task)
        await asyncio.wait_for(self.runtime._history_flush_task, 0.5)
        self.assertEqual(self.counters["history"]["saves"], 1)
        for _ in range(10):
            coordinator.mark_dirty("bursts")
            self.runtime.schedule_save(runtime_only=True, operation="sensor")
        await coordinator.async_unload()
        self.assertEqual(self.counters["history"]["saves"], 2)
        self.assertEqual(coordinator.diagnostics()["dirty_sections"], [])
        self.assertGreater(coordinator.saves_coalesced, 0)

    async def test_phone_departure_does_not_await_save(self):
        module = importlib.import_module(f"{storage_module.__package__}.phone_departure_history")
        with patch.object(self.runtime, "save", side_effect=AssertionError("awaited save")):
            await module._save_history_best_effort(self.runtime)
        self.assertTrue(self.runtime.storage_write_health()["history_dirty"])

    async def test_stable_delivery_id_and_duplicate_wait_for_history_commit(self):
        module = importlib.import_module(f"{storage_module.__package__}.notification_history")
        started, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._split_layout.save_history

        async def blocking(*args, **kwargs):
            started.set()
            await release.wait()
            return await save(*args, **kwargs)

        async def record():
            return await module.record_notification_history(self.runtime, status="pending",
                event_type="sensor_alert", device_id="phone", delivery_id="device_alert_notice_strict")

        with patch.object(self.runtime._split_layout, "save_history", blocking):
            first = asyncio.create_task(record())
            await started.wait()
            duplicate = asyncio.create_task(record())
            await asyncio.sleep(0)
            self.assertFalse(first.done())
            self.assertFalse(duplicate.done())
            release.set()
            self.assertEqual(await asyncio.gather(first, duplicate),
                             ["device_alert_notice_strict", "device_alert_notice_strict"])
        document = await self.runtime._split_layout._generation_store(self.generation).async_load()
        rows = document["payload"]["notifications"]["history"]["records"]
        self.assertEqual(len([row for row in rows if row["id"] == "device_alert_notice_strict"]), 1)

    async def test_restore_defers_then_flushes_runtime_marks(self):
        self.runtime.begin_system_restore()
        self.runtime.data["state"] = "armed_home"
        self.runtime.mark_history_dirty("restore", config=True)
        self.assertFalse(await self.runtime.flush_history())
        self.assertEqual(self.counters, {})
        await self.runtime.end_system_restore(flush_pending=True)
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(self.counters["config"]["saves"], 1)

    async def test_generation_switch_waits_for_io_and_removes_old_file(self):
        started, release = asyncio.Event(), asyncio.Event()
        save = self.runtime._split_layout.save_history

        async def blocking(*args, **kwargs):
            started.set()
            await release.wait()
            return await save(*args, **kwargs)

        self.runtime.mark_history_dirty("old")
        with patch.object(self.runtime._split_layout, "save_history", blocking):
            flush = asyncio.create_task(self.runtime.flush_history())
            await started.wait()
            switch = asyncio.create_task(self.runtime.save(new_history_generation=True))
            await asyncio.sleep(0)
            self.assertFalse(switch.done())
            release.set()
            await asyncio.gather(flush, switch)
        self.assertNotEqual(self.runtime._history_generation, self.generation)
        self.assertIsNone(await self.history.async_load())

    async def test_stale_snapshot_is_skipped(self):
        self.runtime.mark_history_dirty("snapshot")
        await self.runtime._history_io_lock.acquire()
        flush = asyncio.create_task(self.runtime.flush_history())
        while not self.runtime._history_snapshot_id:
            await asyncio.sleep(0)
        self.runtime._history_written_snapshot_id = self.runtime._history_snapshot_id + 1
        self.runtime._history_io_lock.release()
        self.assertFalse(await flush)
        self.assertNotIn("history", self.counters)

    async def test_stop_and_reload_shutdown_flush(self):
        self.runtime.mark_history_dirty("stop", config=True)
        self.runtime.begin_hass_stop()
        await asyncio.wait_for(self.runtime._history_flush_task, 0.25)
        self.runtime.mark_history_dirty("reload", config=True)
        await self.runtime.async_shutdown()
        self.assertFalse(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(self.counters["history"]["saves"], 2)

    async def test_durable_history_raises_on_failure(self):
        with patch.object(self.runtime._split_layout, "save_history", side_effect=OSError("disk full")):
            with self.assertRaisesRegex(RuntimeError, "durable_history_flush_failed"):
                await self.runtime.save(durable_history=True)

    async def test_interval_coercion_and_reschedule(self):
        for value, expected in [(None, 10), (1, 2), (999, 60), ("abc", 10),
                                (True, 10), (float("nan"), 10), (float("inf"), 10), (3.9, 3)]:
            self.runtime.update_history_settings({"flush_interval_seconds": value})
            self.assertEqual(self.runtime.get_history_settings()["flush_interval_seconds"], expected)
        self.assertTrue(self.runtime._history_flush_wakeup.is_set())


class HistoryLayoutCostTests(unittest.IsolatedAsyncioTestCase):
    async def test_overlay_matches_golden_validation_and_does_not_mutate_projection(self):
        fixtures = Path(__file__).parent / "fixtures" / "storage_versions"
        import json
        for fixture in fixtures.glob("*.json"):
            data = json.loads(fixture.read_text(encoding="utf-8"))
            if not isinstance(data, dict) or data.get("schema_version") != 1:
                continue
            projection = layout.configuration_payload(data, "golden")
            before = copy.deepcopy(projection)
            overlay = layout.overlay_history_shapes(projection, layout.history_validation_payload(data))
            _, full_paths, full_report = storage_module.prepare_live_storage(data)
            _, shape_paths, shape_report = storage_module.prepare_live_storage(overlay)
            self.assertEqual(full_paths, shape_paths, fixture.name)
            self.assertEqual(full_report.valid, shape_report.valid, fixture.name)
            self.assertEqual(full_report.errors, shape_report.errors, fixture.name)
            self.assertEqual(projection, before, fixture.name)

    async def test_warm_flush_counts_and_failure_drops_head_cache(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        counters = {}
        generation = "counted"
        await instance.save_history({"activity_log": {}}, generation)
        store = instance._generation_store(generation)
        head = instance._generation_head_store(generation)
        instance._generation_store = lambda _: CountingStore(store, "document", counters)
        instance._generation_head_store = lambda _: CountingStore(head, "head", counters)
        await instance.save_history({"activity_log": {"day": [{"id": 1}]}}, generation)
        self.assertEqual(counters["document"]["loads"], 1)
        self.assertEqual(counters["document"]["saves"], 1)
        self.assertEqual(counters["head"]["loads"], 0)
        self.assertEqual(counters["head"]["saves"], 2)
        with patch.object(store, "async_save", side_effect=OSError("fail")):
            with self.assertRaises(OSError):
                await instance.save_history({"activity_log": {}}, generation)
        self.assertNotIn(generation, instance._head_cache())
        counters.clear()
        await instance.save_history({"activity_log": {}}, generation)
        self.assertGreaterEqual(counters["document"]["loads"], 2)
        self.assertGreaterEqual(counters["head"]["loads"], 1)

    async def test_corrupt_readback_drops_cache(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        await instance.save_history({"activity_log": {}}, "corrupt")
        store = instance._generation_store("corrupt")

        async def corrupt():
            document = copy.deepcopy(store.saved)
            document["payload"]["activity_log"] = {"unexpected": []}
            return document

        with patch.object(store, "async_load", corrupt):
            with self.assertRaisesRegex(ValueError, "checksum_mismatch"):
                await instance.save_history({"activity_log": {}}, "corrupt")
        self.assertNotIn("corrupt", instance._head_cache())

    async def test_checksums_use_executor(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        calls = []

        async def executor(callback, value):
            calls.append(callback)
            return await asyncio.to_thread(callback, value)

        instance._hass = type("Hass", (), {"async_add_executor_job": staticmethod(executor)})()
        await instance.save_history({"activity_log": {}}, "executor")
        calls.clear()
        await instance.save_history({"activity_log": {}}, "executor")
        self.assertEqual(calls, [layout.checksum, layout.checksum])
