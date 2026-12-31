"""Deadlines for runtime work that may already have crossed a commit boundary."""

from __future__ import annotations

import asyncio
from collections.abc import Awaitable, Callable
from contextvars import ContextVar
import functools
import logging
from typing import Any, TypeVar


_LOGGER = logging.getLogger(__name__)
_T = TypeVar("_T")
_LEFT_RUNNING: set[asyncio.Task] = set()  # asyncio itself doesn't keep a running task alive.
_FINISHING: ContextVar[bool] = ContextVar("home_alarm_finishing", default=False)


def _report_unseen_failure(task: asyncio.Task) -> None:
    if not task.cancelled() and (error := task.exception()) is not None:
        _LOGGER.error("A request failed after its sender had left", exc_info=error)


async def finish_once_started(operation: Callable[[], Awaitable[_T]]) -> _T:
    """Run the operation to its end, also when the caller is cancelled.

    Home Assistant cancels a request as soon as its browser or phone goes away. A
    change could then be saved without being put to use: a new sensor was in the
    list, but nothing listened to it. Work started inside runs in the same task,
    because a configuration transaction belongs to one task.
    """
    if _FINISHING.get():
        return await operation()

    async def run() -> _T:
        _FINISHING.set(True)
        return await operation()

    task = asyncio.create_task(run())
    _LEFT_RUNNING.add(task)
    task.add_done_callback(_LEFT_RUNNING.discard)
    try:
        return await asyncio.shield(task)
    except asyncio.CancelledError:
        if not task.done():
            task.add_done_callback(_report_unseen_failure)
        raise


def finish_requests(view_cls: type) -> type:
    """Make every request that can change something run to its end."""
    for name in ("post", "put", "patch", "delete"):
        original = getattr(view_cls, name, None)
        if original is None or getattr(original, "finishes_requests", False):
            continue

        @functools.wraps(original)
        async def finishing(self, request, *args, __original=original, **kwargs):
            return await finish_once_started(
                functools.partial(__original, self, request, *args, **kwargs)
            )

        finishing.finishes_requests = True
        setattr(view_cls, name, finishing)
    return view_cls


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
