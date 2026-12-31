"""Transparent Store instrumentation shared by tests and the write benchmark."""
from __future__ import annotations

import json


class CountingStore:
    def __init__(self, store, key: str, counters: dict | None = None):
        self.store = store
        self.key = key
        self.counters = counters if counters is not None else {}

    def _count(self, operation: str, value=None) -> None:
        row = self.counters.setdefault(self.key, {
            "loads": 0, "saves": 0, "removes": 0, "read_bytes": 0, "written_bytes": 0})
        row[operation] += 1
        if value is not None:
            size = len(json.dumps(value, separators=(",", ":"), ensure_ascii=True).encode("utf-8"))
            row["read_bytes" if operation == "loads" else "written_bytes"] += size

    async def async_load(self):
        value = await self.store.async_load()
        self._count("loads", value)
        return value

    async def async_save(self, value):
        await self.store.async_save(value)
        self._count("saves", value)

    async def async_remove(self):
        await self.store.async_remove()
        self._count("removes")

    def __getattr__(self, name):
        return getattr(self.store, name)
