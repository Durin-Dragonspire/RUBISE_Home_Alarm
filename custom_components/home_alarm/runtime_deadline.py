"""Deadlines for runtime work that may already have crossed a commit boundary."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable
from typing import Any, TypeVar


_T = TypeVar("_T")


def _consume_late_result(task: asyncio.Future[Any]) -> None:
    if task.cancelled():
        return
    try:
        task.exception()
    except Exception:
        return


async def await_started_operation(
    hass: Any,
    awaitable: Awaitable[_T],
    *,
    timeout: float,
) -> _T:
    """Stop waiting at the deadline without cancelling dispatched work."""
    creator = getattr(hass, "async_create_task", None)
    task = creator(awaitable) if callable(creator) else asyncio.ensure_future(awaitable)
    try:
        return await asyncio.wait_for(asyncio.shield(task), timeout=timeout)
    except asyncio.TimeoutError:
        task.add_done_callback(_consume_late_result)
        raise
