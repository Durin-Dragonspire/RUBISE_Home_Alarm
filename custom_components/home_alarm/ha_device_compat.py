"""Compatibility helpers for Home Assistant device-registry ownership.

Home Assistant 2026.8 restricts a device entry to one config entry and may
split older composite entries while loading the registry.  Keep all access to
that evolving contract in one place so runtime code does not depend on the
deprecated ``DeviceEntry.config_entries`` property.
"""

from __future__ import annotations

from collections.abc import Iterable
from typing import Any


def device_config_entry_ids(device: Any) -> tuple[str, ...]:
    """Return config-entry ownership on both new and older HA releases."""
    entry_id = getattr(device, "config_entry_id", None)
    if entry_id:
        return (str(entry_id),)

    # Compatibility with HA releases before the singular ownership contract.
    legacy = getattr(device, "config_entries", None)
    if not legacy:
        return ()
    return tuple(sorted({str(value) for value in legacy if value}))


def registry_devices(registry: Any) -> list[Any]:
    """Return physical device entries without mapping-style registry access.

    HA 2026.10 deprecates treating ``registry.devices`` as a mapping and
    yields entries on iteration; older releases yield device IDs instead.
    """
    devices = getattr(registry, "devices", None)
    if devices is None:
        return []
    items = list(devices)
    if items and isinstance(items[0], str):
        return [devices[device_id] for device_id in items]
    return items


def device_registry_ids(
    registry: Any,
    *,
    retained_ids: Iterable[str] = (),
) -> set[str]:
    """Return live IDs plus retained IDs resolvable through HA lookup APIs.

    In HA 2026.8 direct iteration intentionally exposes the split physical
    entries only.  ``async_get`` remains the compatibility-aware lookup path,
    so retained IDs must be checked through it before being declared removed.
    """
    result = {
        str(getattr(device, "id", "") or "")
        for device in registry_devices(registry)
        if str(getattr(device, "id", "") or "")
    }
    for retained_id in retained_ids:
        retained_id = str(retained_id or "").strip()
        if not retained_id:
            continue
        result.update(device_registry_resolved_ids(registry, retained_id))
        # Keep the saved compatibility ID itself when HA can still resolve it.
        # Credential/source parity compares persisted IDs, while discovery and
        # health use the physical split IDs returned above.
        lookup = getattr(registry, "async_get", None)
        if callable(lookup):
            try:
                if lookup(retained_id) is not None:
                    result.add(retained_id)
            except (KeyError, TypeError, ValueError):
                pass
    return result


def device_registry_resolved_ids(registry: Any, device_id: str) -> set[str]:
    """Resolve a saved device ID to its current physical registry entries.

    Home Assistant 2026.8 splits pre-migration composite devices. Its direct
    ``devices`` container contains only the new physical entries, while
    ``async_get`` can synthesize the old read-only composite entry. The new
    split lookup is therefore preferred whenever it is available.
    """
    device_id = str(device_id or "").strip()
    if not device_id:
        return set()

    resolved: set[str] = set()
    split_lookup = getattr(
        registry, "async_get_devices_for_composite_device_id", None
    )
    if callable(split_lookup):
        try:
            split_devices = split_lookup(device_id) or ()
        except (KeyError, TypeError, ValueError):
            split_devices = ()
        resolved.update(
            str(getattr(device, "id", "") or "")
            for device in split_devices
            if str(getattr(device, "id", "") or "")
        )
        if resolved:
            return resolved

    lookup = getattr(registry, "async_get", None)
    if callable(lookup):
        try:
            device = lookup(device_id)
        except (KeyError, TypeError, ValueError):
            device = None
        resolved_id = str(getattr(device, "id", "") or "") if device else ""
        if resolved_id:
            resolved.add(resolved_id)
    return resolved
