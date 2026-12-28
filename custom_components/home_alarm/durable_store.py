"""Retain HA Store format while surfacing write failures and draining stop saves."""
from __future__ import annotations

import asyncio
from homeassistant.helpers.storage import Store


class DurableStore(Store):
    def __init__(self, *args, **kwargs):
        kwargs.setdefault("atomic_writes", True)
        kwargs.setdefault("serialize_in_event_loop", False)
        super().__init__(*args, **kwargs)

    async def _async_write_data(self, data):
        try:
            await super()._async_write_data(data)
        except Exception as error:
            # HA's write handler catches WriteError/SerializationError and logs
            # them. Convert at this boundary so alarm callers cannot acknowledge
            # a failed security write or configuration-pointer publication.
            raise OSError("home_alarm_store_write_failed") from error

    async def async_save(self, data):
        await self._resolve_owned(self._save_owned(data))

    async def async_load(self):
        return await self._resolve_owned(super().async_load())

    async def async_remove(self):
        await self._resolve_owned(super().async_remove())

    async def _resolve_owned(self, operation):
        task = asyncio.create_task(operation)
        cancellation = None
        while True:
            try:
                result = await asyncio.shield(task)
                break
            except asyncio.CancelledError as error:
                if task.done() and task.cancelled():
                    raise
                cancellation = cancellation or error
        if cancellation is not None:
            raise cancellation
        return result

    async def _save_owned(self, data):
        await super().async_save(data)
        if getattr(self, "_data", None) is not None:
            # HA otherwise leaves this for its final-write listener while stopping.
            await self._async_handle_write_data()
