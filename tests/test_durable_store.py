"""The HA-format adapter must not hide failures or abandon stop-time writes."""
import asyncio
import importlib
import unittest
from unittest.mock import AsyncMock, patch

from tests.test_storage_contract_runtime import storage_module

module = importlib.import_module(f"{storage_module.__package__}.durable_store")


class DurableStoreTests(unittest.IsolatedAsyncioTestCase):
    async def test_write_errors_escape_a_log_only_backend_handler(self):
        instance = object.__new__(module.DurableStore)
        with patch.object(module.Store, "_async_write_data", AsyncMock(side_effect=RuntimeError("write failed")), create=True):
            with self.assertRaisesRegex(OSError, "store_write_failed"):
                await instance._async_write_data({"critical": True})

    async def test_deferred_stop_save_is_actually_drained(self):
        instance = object.__new__(module.DurableStore)

        async def defer(_instance, data):
            instance._data = data

        with patch.object(module.Store, "async_save", defer):
            instance._async_handle_write_data = AsyncMock()
            await instance.async_save({"counter": 3})
            instance._async_handle_write_data.assert_awaited_once()

    async def test_cancelled_caller_waits_until_actual_write_completes(self):
        instance = object.__new__(module.DurableStore)
        entered, release = asyncio.Event(), asyncio.Event()
        completed = []

        async def write(_instance, data):
            entered.set()
            await release.wait()
            completed.append(data)

        with patch.object(module.Store, "async_save", write):
            task = asyncio.create_task(instance.async_save({"counter": 4}))
            await entered.wait()
            task.cancel()
            await asyncio.sleep(0)
            self.assertFalse(task.done())
            release.set()
            with self.assertRaises(asyncio.CancelledError):
                await task
            self.assertEqual(completed, [{"counter": 4}])

    async def test_cancelled_reads_and_deletions_finish_before_releasing_ownership(self):
        instance = object.__new__(module.DurableStore)
        for method in ("async_load", "async_remove"):
            with self.subTest(method=method):
                entered, release = asyncio.Event(), asyncio.Event()
                completed = []

                async def operation(_instance):
                    entered.set()
                    await release.wait()
                    completed.append(True)
                    return {"verified": True}

                with patch.object(module.Store, method, operation):
                    task = asyncio.create_task(getattr(instance, method)())
                    await entered.wait()
                    task.cancel()
                    await asyncio.sleep(0)
                    self.assertFalse(task.done())
                    release.set()
                    with self.assertRaises(asyncio.CancelledError):
                        await task
                    self.assertEqual(completed, [True])
