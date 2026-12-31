"""Private snapshot archives stay independent from small restore journal writes."""
import asyncio
import copy
import importlib
import unittest
from pathlib import Path
from unittest.mock import patch

from tests.test_storage_contract_runtime import storage_module
from tests.test_history_journal import TemporaryWorkspace

module = importlib.import_module(f"{storage_module.__package__}.recovery_catalog")


class MemoryStore:
    def __init__(self):
        self.value = None
        self.writes = 0
        self.fail_read = False

    async def async_save(self, value):
        self.value = copy.deepcopy(value)
        self.writes += 1

    async def async_load(self):
        if self.fail_read:
            self.fail_read = False
            raise OSError("uncertain publication")
        return copy.deepcopy(self.value)


class RecoveryCatalogTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.catalog = MemoryStore()
        self.archives = [MemoryStore(), MemoryStore()]
        self.store = module.RecoveryCatalogStore(self.catalog, self.archives)
        self.value = {"version": 1, "journal": None, "snapshots": [{
            "id": "first", "integrity": {"checksum": "immutable"},
            "payload": {"private_credentials": "retained"},
            "fingerprint_module_vault": {"secret": "vault"},
            "profile_auth": {"secret": "authority"},
        }]}

    async def test_journal_updates_do_not_rewrite_payload_archive(self):
        await self.store.async_save(self.value)
        writes = sum(archive.writes for archive in self.archives)
        self.value["journal"] = {"status": "applying"}
        await self.store.async_save(self.value)
        self.assertEqual(sum(archive.writes for archive in self.archives), writes)
        self.assertNotIn("payload", self.catalog.value["snapshots"][0])
        loaded = await self.store.async_load()
        for key in module.PAYLOAD_KEYS:
            self.assertEqual(loaded["snapshots"][0][key], self.value["snapshots"][0][key])

    async def test_corrupt_archive_fails_closed(self):
        await self.store.async_save(self.value)
        active = self.archives[self.catalog.value["recovery_archive_slot"]]
        active.value["snapshots"]["first"]["payload"]["private_credentials"] = "corrupt"
        with self.assertRaisesRegex(ValueError, "checksum"):
            await self.store.async_load()

    async def test_uncertain_catalog_publication_resolves_before_slot_reuse(self):
        original = self.catalog.async_save

        async def uncertain(value):
            await original(value)
            self.catalog.fail_read = True

        self.catalog.async_save = uncertain
        with self.assertRaises(OSError):
            await self.store.async_save(self.value)
        old_slot = self.catalog.value["recovery_archive_slot"]
        self.catalog.async_save = original
        self.value["snapshots"].append({"id": "second", "integrity": {}, "payload": {"data": 2}})
        await self.store.async_save(self.value)
        self.assertNotEqual(self.catalog.value["recovery_archive_slot"], old_slot)
        self.assertEqual(len((await self.store.async_load())["snapshots"]), 2)

    async def test_cancellation_resolves_catalog_publication(self):
        started, release = asyncio.Event(), asyncio.Event()
        original = self.catalog.async_save

        async def blocked(value):
            started.set()
            await release.wait()
            await original(value)

        self.catalog.async_save = blocked
        task = asyncio.create_task(self.store.async_save(self.value))
        await started.wait()
        task.cancel()
        await asyncio.sleep(0)
        self.assertFalse(task.done())
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        self.assertEqual(len((await self.store.async_load())["snapshots"]), 1)

    async def test_cancelled_inner_save_propagates_without_retry_spin(self):
        original_shield = asyncio.shield
        calls = 0

        def bounded_shield(task):
            nonlocal calls
            calls += 1
            # Fail promptly on regression instead of wedging the test loop.
            if calls > 1:
                raise AssertionError("retrying an already-cancelled recovery save")
            return original_shield(task)

        async def cancelled(_value):
            raise asyncio.CancelledError()

        with patch.object(self.archives[1], "async_save", cancelled):
            with patch.object(module.asyncio, "shield", bounded_shield):
                with self.assertRaises(asyncio.CancelledError):
                    await self.store.async_save(self.value)
        self.assertIsNone(self.catalog.value)
        await self.store.async_save(self.value)
        self.assertEqual((await self.store.async_load())["snapshots"][0]["id"], "first")

    async def test_legacy_inline_recovery_is_preserved_until_first_verified_save(self):
        self.catalog.value = copy.deepcopy(self.value)
        self.assertEqual(await self.store.async_load(), self.value)
        await self.store.async_save(self.value)
        self.assertEqual((await self.store.async_load())["snapshots"][0]["payload"],
                         self.value["snapshots"][0]["payload"])

    async def test_capture_does_not_copy_large_immutable_payloads(self):
        captured = self.store.capture(self.value)
        self.assertIs(captured["snapshots"][0]["payload"], self.value["snapshots"][0]["payload"])
        self.value["journal"] = {"status": "changed"}
        self.assertIsNone(captured["journal"])

    async def test_quarantined_catalog_blocks_load_save_and_startup_admission(self):
        temporary = TemporaryWorkspace()
        try:
            self.catalog.path = str(Path(temporary.name) / "system_recovery")
            Path(self.catalog.path + ".corrupt.20261008").write_text("malformed", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "catalog_corrupt"):
                await self.store.async_load()
            with self.assertRaisesRegex(ValueError, "catalog_corrupt"):
                await self.store.async_save(self.value)
            self.assertEqual(sum(archive.writes for archive in self.archives), 0)
            manager_module = importlib.import_module(f"{storage_module.__package__}.system_backup_manager")
            manager = manager_module.SystemBackupManager(None, object())
            manager._store = self.store
            with self.assertRaisesRegex(ValueError, "catalog_corrupt"):
                await manager.async_setup()
        finally:
            temporary.cleanup()

    async def test_corruption_quarantined_during_load_is_not_first_install(self):
        temporary = TemporaryWorkspace()
        try:
            path = Path(temporary.name) / "system_recovery"
            self.catalog.path = str(path)
            path.write_text("{broken", encoding="utf-8")

            async def ha_corrupt_load():
                path.rename(path.with_name(path.name + ".corrupt.timestamp"))
                return None

            with patch.object(self.catalog, "async_load", ha_corrupt_load):
                with self.assertRaisesRegex(ValueError, "catalog_corrupt"):
                    await self.store.async_load()
        finally:
            temporary.cleanup()

    async def test_orphan_first_archive_does_not_block_initial_catalog_retry(self):
        temporary = TemporaryWorkspace()
        try:
            self.catalog.path = str(Path(temporary.name) / "system_recovery")
            self.archives[1].value = {"version": 1, "snapshots": {"orphan": {}}}
            self.assertIsNone(await self.store.async_load())
            await self.store.async_save(self.value)
            self.assertEqual(await self.store.async_load(), {
                **self.value, "recovery_archive_version": 1, "recovery_archive_slot": 1,
                "snapshots": [{**self.value["snapshots"][0],
                               "recovery_payload_checksum": self.catalog.value["snapshots"][0]["recovery_payload_checksum"]}]})
        finally:
            temporary.cleanup()
