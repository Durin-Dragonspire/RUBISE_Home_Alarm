"""Hash a PIN off the event loop ahead of the synchronous PIN checks."""
from __future__ import annotations


async def async_prime_pin(storage, pin, *scopes: str, ignore_lockout: bool = False) -> None:
    """Hash a PIN off the event loop before the synchronous PIN checks run.

    See ``AlarmStorage.async_prime_pin``. Storage without it still works: its
    checks then hash inline.
    """
    prime = getattr(type(storage), "async_prime_pin", None)
    if prime is not None:
        await prime(storage, pin, *scopes, ignore_lockout=ignore_lockout)


async def async_prime_new_pin(storage, pin, *, compare: bool = True) -> None:
    """Hash a PIN about to be saved, and its in-use checks, off the event loop."""
    prime = getattr(type(storage), "async_prime_new_pin", None)
    if prime is not None:
        await prime(storage, pin, compare=compare)


def hash_new_pin(storage, pin: str) -> str:
    """Return the hash for a new PIN, using the primed one when there is one."""
    primed = getattr(type(storage), "hash_new_pin", None)
    if primed is not None:
        return primed(storage, pin)
    from .const import hash_pin

    return hash_pin(pin)
