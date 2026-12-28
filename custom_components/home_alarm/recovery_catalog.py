"""Keep restore journal writes independent of large private snapshot payloads."""
from __future__ import annotations

import copy
import asyncio
from pathlib import Path
from .history_journal import digest

PAYLOAD_KEYS = ("payload", "fingerprint_module_vault", "profile_auth")


class RecoveryCatalogStore:
    @staticmethod
    def capture(value):
        result = {key: copy.deepcopy(item) for key, item in value.items() if key != "snapshots"}
        result["snapshots"] = [
            {key: item if key in PAYLOAD_KEYS else copy.deepcopy(item)
             for key, item in row.items()} for row in value.get("snapshots", [])]
        return result

    def __init__(self, catalog, archives):
        self.catalog = catalog
        self.archives = archives
        self._fingerprints = None
        self._slot = 0
        self._references = {}
        self._lock = asyncio.Lock()

    async def _load_catalog(self):
        path = getattr(self.catalog, "path", None)
        existed = False
        if path is not None:
            path = Path(path)
            existed = await asyncio.to_thread(path.exists)
        value = await self.catalog.async_load()
        if value is None and path is not None:
            # HA Store quarantines malformed JSON and returns None. That must
            # not bypass the mandatory interrupted-restore recovery gate.
            quarantined = await asyncio.to_thread(
                lambda: any(path.parent.glob(path.name + ".corrupt.*")))
            if existed or quarantined:
                raise ValueError("system_recovery_catalog_corrupt")
        if value is not None and not isinstance(value, dict):
            raise ValueError("system_recovery_catalog_invalid")
        return value

    async def async_load(self):
        value = await self._load_catalog()
        if not isinstance(value, dict) or value.get("recovery_archive_version") != 1:
            return value
        slot = value.get("recovery_archive_slot")
        if slot not in {0, 1}:
            raise ValueError("system_recovery_archive_invalid")
        archive = await self.archives[slot].async_load()
        if not isinstance(archive, dict) or archive.get("version") != 1:
            raise ValueError("system_recovery_archive_missing")
        result = copy.deepcopy(value)
        for row in result.get("snapshots", []):
            content = archive.get("snapshots", {}).get(row["id"])
            if not isinstance(content, dict) or digest(content) != row.get("recovery_payload_checksum"):
                raise ValueError("system_recovery_archive_checksum_mismatch")
            row.update(copy.deepcopy(content))
            self._references[row["id"]] = row["recovery_payload_checksum"]
        self._slot = slot
        self._fingerprints = copy.deepcopy(self._identity(result))
        return result

    @staticmethod
    def _identity(value):
        return [(row["id"], row.get("integrity")) for row in value.get("snapshots", [])]

    async def async_save(self, value):
        async with self._lock:
            task = asyncio.create_task(self._save(value))
            cancellation = None
            while True:
                try:
                    await asyncio.shield(task)
                    break
                except asyncio.CancelledError as err:
                    if task.done() and task.cancelled():
                        raise
                    cancellation = cancellation or err
            if cancellation is not None:
                raise cancellation

    async def _save(self, value):
        # Resolve uncertain catalog publication before reusing an archive slot.
        current = await self._load_catalog()
        if isinstance(current, dict) and current.get("recovery_archive_version") == 1:
            if current.get("recovery_archive_slot") not in {0, 1}:
                raise ValueError("system_recovery_archive_invalid")
            self._slot = current["recovery_archive_slot"]
            self._fingerprints = self._identity(current)
            self._references = {row["id"]: row["recovery_payload_checksum"]
                                for row in current.get("snapshots", [])}
        identity = self._identity(value)
        changed = identity != self._fingerprints
        slot = 1 - self._slot if changed else self._slot
        references = dict(self._references)
        if changed:
            # Stored payloads are never edited, so they are shared, not copied,
            # and hashed and compared outside the event loop.
            snapshots = {row["id"]: {key: row[key] for key in PAYLOAD_KEYS if key in row}
                         for row in value.get("snapshots", [])}
            references.update(await asyncio.to_thread(
                lambda: {key: digest(contents) for key, contents in snapshots.items()}))
            archive = {"version": 1, "snapshots": snapshots}
            await self.archives[slot].async_save(archive)
            saved = await self.archives[slot].async_load()
            if not await asyncio.to_thread(lambda: saved == archive):
                raise ValueError("system_recovery_archive_verification_failed")
        candidate = {key: copy.deepcopy(item) for key, item in value.items() if key != "snapshots"}
        candidate.update(recovery_archive_version=1, recovery_archive_slot=slot)
        candidate["snapshots"] = [
            {**{key: copy.deepcopy(item) for key, item in row.items() if key not in PAYLOAD_KEYS},
             "recovery_payload_checksum": references[row["id"]]}
            for row in value.get("snapshots", [])]
        await self.catalog.async_save(candidate)
        if await self._load_catalog() != candidate:
            raise ValueError("system_recovery_catalog_verification_failed")
        self._slot = slot
        self._references = references
        self._fingerprints = copy.deepcopy(identity)
