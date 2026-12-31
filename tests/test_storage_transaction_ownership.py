from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from pathlib import Path


spec = importlib.util.spec_from_file_location(
    "storage_transaction_ownership_test",
    (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "storage_transaction.py",
)
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)


class TransactionOwnershipTests(unittest.IsolatedAsyncioTestCase):
    async def test_nested_ownership_is_scoped_to_the_actual_storage_lock(self):
        first = types.SimpleNamespace(_config_transaction_lock=asyncio.Lock())
        second = types.SimpleNamespace(_config_transaction_lock=asyncio.Lock())
        async with module.storage_config_transaction(first):
            self.assertTrue(module.current_config_transaction(first))
            self.assertFalse(module.current_config_transaction(second))
            async with module.storage_config_transaction(second):
                self.assertTrue(second._config_transaction_lock.locked())
                self.assertTrue(first._config_transaction_lock.locked())
            self.assertTrue(module.current_config_transaction(first))

    async def test_delegated_ownership_expires_when_parent_releases_the_lock(self):
        storage = types.SimpleNamespace(_config_transaction_lock=asyncio.Lock())
        release = asyncio.Event()
        async def delayed():
            await release.wait()
            return module.current_config_transaction(storage)
        async with module.storage_config_transaction(storage):
            task = module.create_config_transaction_task(delayed())
        release.set()
        self.assertFalse(await task)

    async def test_delegated_children_are_not_owners_by_inheritance(self):
        storage = types.SimpleNamespace(_config_transaction_lock=asyncio.Lock())
        async def child():
            self.assertTrue(module.current_config_transaction(storage))
            async def grandchild():
                return module.current_config_transaction(storage)
            self.assertFalse(await asyncio.create_task(grandchild()))
        async with module.storage_config_transaction(storage):
            await module.create_config_transaction_task(child())

    async def test_repeated_cancellation_keeps_write_and_lock_until_outcome(self):
        storage = types.SimpleNamespace(_config_transaction_lock=asyncio.Lock())
        started, release = asyncio.Event(), asyncio.Event()
        committed = []
        async def write():
            started.set()
            await release.wait()
            committed.append(module.current_config_transaction(storage))
        async def parent():
            async with module.storage_config_transaction(storage):
                task = module.create_config_transaction_task(write())
                try:
                    await asyncio.shield(task)
                except asyncio.CancelledError:
                    await module.finish_config_transaction_task(task)
                    raise
        parent_task = asyncio.create_task(parent())
        await started.wait()
        for _ in range(3):
            parent_task.cancel()
            await asyncio.sleep(0)
        self.assertTrue(storage._config_transaction_lock.locked())
        self.assertFalse(parent_task.done())
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await parent_task
        self.assertEqual(committed, [True])
        self.assertFalse(storage._config_transaction_lock.locked())


if __name__ == "__main__":
    unittest.main()
