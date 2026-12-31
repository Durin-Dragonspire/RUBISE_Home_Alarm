"""Lightweight ownership helpers for the canonical configuration transaction."""

from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager
from contextvars import ContextVar
from dataclasses import dataclass


def capture_config_containers(data, keys):
    """Capture affected configuration containers without replacing row identities."""
    missing = object()
    roots = {key: data.get(key, missing) for key in keys}
    containers, seen = [], set()

    def visit(value):
        if not isinstance(value, (dict, list)) or id(value) in seen:
            return
        seen.add(id(value))
        containers.append((value, value.copy()))
        for child in value.values() if isinstance(value, dict) else value:
            visit(child)

    for value in roots.values():
        visit(value)

    def rollback():
        for container, contents in containers:
            if isinstance(container, dict):
                container.clear()
                container.update(contents)
            else:
                container[:] = contents
        for key, value in roots.items():
            if value is missing:
                data.pop(key, None)
            else:
                data[key] = value
    return rollback


@dataclass
class _TransactionLease:
    lock: asyncio.Lock
    active: bool = True


_CONFIG_TRANSACTION_CONTEXT: ContextVar[tuple[_TransactionLease, asyncio.Task] | None] = ContextVar(
    "home_alarm_config_transaction", default=None
)


def current_config_transaction(storage=None) -> bool:
    """Return whether this task owns the canonical configuration transaction."""
    binding = _CONFIG_TRANSACTION_CONTEXT.get()
    if binding is None:
        return False
    lease, owner = binding
    return (
        lease.active
        and owner is asyncio.current_task()
        and (storage is None or lease.lock is getattr(storage, "_config_transaction_lock", None))
    )


@asynccontextmanager
async def storage_config_transaction(storage, *, fallback_lock=None):
    """Acquire a storage transaction and make nested saves reentrant for its owner."""
    lock = (
        getattr(storage, "_config_transaction_lock", None)
        if storage is not None
        else None
    )
    lock = lock or fallback_lock
    if lock is None:
        yield
        return
    binding = _CONFIG_TRANSACTION_CONTEXT.get()
    if current_config_transaction() and binding[0].lock is lock:
        yield
        return
    async with lock:
        lease = _TransactionLease(lock)
        token = _CONFIG_TRANSACTION_CONTEXT.set((lease, asyncio.current_task()))
        try:
            yield
        finally:
            lease.active = False
            _CONFIG_TRANSACTION_CONTEXT.reset(token)


def create_config_transaction_task(coro):
    """Create an explicitly delegated child task for the transaction owner."""
    if not current_config_transaction():
        return asyncio.create_task(coro)
    lease = _CONFIG_TRANSACTION_CONTEXT.get()[0]

    async def delegated():
        token = _CONFIG_TRANSACTION_CONTEXT.set((lease, asyncio.current_task()))
        try:
            return await coro
        finally:
            _CONFIG_TRANSACTION_CONTEXT.reset(token)

    return asyncio.create_task(delegated())


async def finish_config_transaction_task(task):
    """Finish an already dispatched write despite repeated caller cancellation.

    Used only inside a cancellation handler, which re-raises the original
    cancellation after recording the commit result or performing rollback.
    """
    while True:
        try:
            return await asyncio.shield(task)
        except asyncio.CancelledError:
            if task.done():
                return task.result()


def capture_containers(data, keys):
    """Rollback only affected domains while retaining existing row identities."""
    missing = object()
    roots = {key: data.get(key, missing) for key in keys}
    containers, seen = [], set()

    def visit(value):
        if not isinstance(value, (dict, list)) or id(value) in seen:
            return
        seen.add(id(value))
        containers.append((value, value.copy()))
        for child in value.values() if isinstance(value, dict) else value:
            visit(child)

    for value in roots.values():
        visit(value)

    def rollback():
        for container, contents in containers:
            if isinstance(container, dict):
                container.clear()
                container.update(contents)
            else:
                container[:] = contents
        for key, value in roots.items():
            if value is missing:
                data.pop(key, None)
            else:
                data[key] = value

    def keep_changed():
        """Call right before the save: later changes elsewhere are not ours to undo."""
        containers[:] = [(container, contents) for container, contents in containers
                         if container != contents]
        for key, value in list(roots.items()):
            if data.get(key, missing) is value:
                roots.pop(key)

    rollback.keep_changed = keep_changed
    return rollback
