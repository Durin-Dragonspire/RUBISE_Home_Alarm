"""Execute the real storage save methods without a Home Assistant runtime."""

import ast
import asyncio
import copy
import json
import secrets
import time
import unittest
from datetime import datetime, timezone
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
tree = ast.parse((ROOT / "storage.py").read_text(encoding="utf-8"))
names = {"save", "_save_system_restore_state", "_save_system_restore_state_locked", "_save_system_restore_state_locked_impl"}
methods = [node for owner in tree.body if isinstance(owner, ast.ClassDef)
           for node in owner.body if isinstance(node, ast.AsyncFunctionDef)
           and node.name in names]
namespace = dict(asyncio=asyncio, copy=copy, json=json, secrets=secrets, time=time,
                 LAYOUT_VERSION=2, current_specialized_operation=lambda: None,
                 current_config_transaction=lambda _: False,
                 utcnow=lambda: datetime.now(timezone.utc),
                 configuration_payload=lambda data, _: copy.deepcopy(data))
exec(compile(ast.Module(body=methods, type_ignores=[]), str(ROOT / "storage.py"), "exec"), namespace)
Storage = type("Storage", (), {name: namespace[name] for name in names})


class RuntimeObservationPersistenceTests(unittest.IsolatedAsyncioTestCase):
    def make_storage(self):
        storage = Storage()
        storage.data = {"mobile_app": {"status": "connected"}}
        storage._system_restore_active = False
        storage._config_transaction_lock = asyncio.Lock()
        storage._persistence_lock = asyncio.Lock()
        storage._history_io_lock = asyncio.Lock()
        storage._history_epoch = 0
        storage._history_dirty_seq = 0
        storage._history_config_seq = 0
        storage.mark_history_dirty = Mock()
        storage._history_flush_succeeded = Mock()
        storage._canonical_live_storage_loaded = False
        storage._history_generation = "generation"
        storage._store = SimpleNamespace(async_save=AsyncMock())
        storage._split_layout = SimpleNamespace(
            save_history=AsyncMock(), queue_generation_cleanup=AsyncMock(),
            activate_generation=Mock(), cleanup_pending_generations=AsyncMock(),
            last_metrics={},
            layout_version=2, mutations=SimpleNamespace(committed=Mock()),
            persistence_priority=Mock(),
        )
        storage._initialize_history_list_lengths = Mock()
        storage._reset_write_circuit = Mock()
        storage._apply_history_persistence_settings = Mock()
        storage._queue_config_history_projection = Mock()
        storage._persistence_timings = []
        return storage

    async def test_configuration_observation_is_durable_without_history_write(self):
        storage = self.make_storage()
        await storage.save(include_history=False, operation="mobile_push_status_updated")
        storage._store.async_save.assert_awaited_once()
        storage._split_layout.save_history.assert_not_awaited()
        self.assertFalse(storage._persistence_timings[-1]["history_written"])
        self.assertFalse(storage._persistence_lock.locked())
        self.assertFalse(storage._config_transaction_lock.locked())

    async def test_existing_runtime_saves_defer_history(self):
        storage = self.make_storage()
        await storage.save()
        storage._split_layout.save_history.assert_not_awaited()
        storage.mark_history_dirty.assert_called_once()
        self.assertFalse(storage._persistence_timings[-1]["history_written"])

    async def test_new_history_generation_cannot_skip_history(self):
        storage = self.make_storage()
        await storage.save(include_history=False, new_history_generation=True)
        storage._split_layout.save_history.assert_awaited_once()
        storage._split_layout.activate_generation.assert_called_once()

    async def test_failed_configuration_write_propagates_and_releases_ownership(self):
        storage = self.make_storage()
        storage._store.async_save.side_effect = OSError("disk full")
        with self.assertRaises(OSError):
            await storage.save(include_history=False)
        self.assertNotIn("_storage_layout", storage.data)
        self.assertFalse(storage._persistence_lock.locked())
        self.assertFalse(storage._config_transaction_lock.locked())
        self.assertEqual(storage._persistence_timings, [])


if __name__ == "__main__":
    unittest.main()
