"""Pure compatibility projections for retired live-storage fields.

Compatibility APIs and portable backup version 1 may still expose the old
flat delay shape. The authoritative live store is always ``modes``.
"""

from __future__ import annotations

import copy
from typing import Any, Iterable


def restore_mapping_in_place(target: dict, snapshot: dict) -> None:
    """Restore a nested mapping without invalidating retained container references.

    Websocket RUBISE App registration writes ``mobile_app`` without the Config
    Lock snapshot. Rolling back an unrelated mutation (Devices discover,
    lifecycle apply, a failed config save) must not delete those new device
    keys or the whole ``mobile_app`` root. Existing records still roll back.

    Companion ``companion_security`` on an existing notification target is the
    same class of concurrent write: a setup that finished while another
    wrapped POST was in flight must not lose the Pixel 9 assignment blob.
    New leftover notify cards are not resurrected.
    """

    captured = _capture_concurrent_mobile_app(target, snapshot)
    companion_security = _capture_concurrent_companion_security(target, snapshot)
    _apply_mapping_restore(target, snapshot)
    _restore_concurrent_mobile_app(target, captured)
    _restore_concurrent_companion_security(target, companion_security)


def _apply_mapping_restore(target: dict, snapshot: dict) -> None:
    for key in tuple(target):
        if key not in snapshot:
            del target[key]
    for key, value in snapshot.items():
        current = target.get(key)
        if isinstance(current, dict) and isinstance(value, dict):
            _apply_mapping_restore(current, value)
        elif isinstance(current, list) and isinstance(value, list):
            current[:] = copy.deepcopy(value)
        else:
            target[key] = copy.deepcopy(value)


def _looks_like_mobile_app_tree(value: Any) -> bool:
    if not isinstance(value, dict):
        return False
    if "modes" in value or "notifications" in value or "esphome_manager" in value:
        return False
    devices = value.get("devices")
    if not isinstance(devices, dict):
        return False
    if isinstance(value.get("tombstones"), dict) or "server_generation" in value or "revision" in value:
        return True
    return any(
        isinstance(record, dict)
        and (record.get("profile_id") or record.get("installation_id") or record.get("ha_user_id"))
        for record in devices.values()
    )


def _mobile_app_delta(live: dict, snap: Any) -> dict:
    if not isinstance(snap, dict):
        return {"full": copy.deepcopy(live)}
    live_devices = live.get("devices") if isinstance(live.get("devices"), dict) else {}
    snap_devices = snap.get("devices") if isinstance(snap.get("devices"), dict) else {}
    live_tombstones = live.get("tombstones") if isinstance(live.get("tombstones"), dict) else {}
    snap_tombstones = snap.get("tombstones") if isinstance(snap.get("tombstones"), dict) else {}
    return {
        "full": None,
        "devices": {
            key: copy.deepcopy(record)
            for key, record in live_devices.items()
            if key not in snap_devices
        },
        "tombstones": {
            key: copy.deepcopy(record)
            for key, record in live_tombstones.items()
            if key not in snap_tombstones
        },
        "root": {
            key: copy.deepcopy(value)
            for key, value in live.items()
            if key not in snap
        },
    }


def _capture_concurrent_mobile_app(target: dict, snapshot: dict) -> dict | None:
    if not isinstance(target, dict) or not isinstance(snapshot, dict):
        return None
    live_child = target.get("mobile_app")
    if isinstance(live_child, dict):
        return {"placement": "child", **_mobile_app_delta(live_child, snapshot.get("mobile_app"))}
    if _looks_like_mobile_app_tree(target):
        return {"placement": "self", **_mobile_app_delta(target, snapshot)}
    return None


def _merge_mobile_app_delta(root: dict, captured: dict) -> None:
    devices = root.get("devices")
    if not isinstance(devices, dict):
        root["devices"] = dict(captured.get("devices") or {})
    else:
        devices.update(captured.get("devices") or {})
    tombstones = root.get("tombstones")
    if not isinstance(tombstones, dict):
        root["tombstones"] = dict(captured.get("tombstones") or {})
    else:
        tombstones.update(captured.get("tombstones") or {})
    for key, value in (captured.get("root") or {}).items():
        if key not in root:
            root[key] = value


def _restore_concurrent_mobile_app(target: dict, captured: dict | None) -> None:
    if not captured or not isinstance(target, dict):
        return
    if captured["placement"] == "child":
        if captured.get("full") is not None:
            target["mobile_app"] = captured["full"]
            return
        root = target.get("mobile_app")
        if not isinstance(root, dict):
            target["mobile_app"] = {
                "version": 1,
                "devices": captured.get("devices") or {},
                "tombstones": captured.get("tombstones") or {},
                **(captured.get("root") or {}),
            }
            return
        _merge_mobile_app_delta(root, captured)
        return
    if captured.get("full") is not None:
        _apply_mapping_restore(target, captured["full"])
        return
    _merge_mobile_app_delta(target, captured)


def _notification_devices(value: Any) -> dict:
    if not isinstance(value, dict):
        return {}
    nested = value.get("notifications")
    if isinstance(nested, dict) and isinstance(nested.get("devices"), dict):
        return nested["devices"]
    devices = value.get("devices")
    if isinstance(devices, dict) and "modes" not in value and "tombstones" not in value:
        return devices
    return {}


def _capture_concurrent_companion_security(target: dict, snapshot: dict) -> dict:
    """Keep Companion assignment blobs that the snapshot never had.

    Only fills ``companion_security`` when the snapshot row omitted the field.
    A snapshot that already stored a blob (including disabled) still rolls back.
    """
    if not isinstance(target, dict) or not isinstance(snapshot, dict):
        return {}
    live_devices = _notification_devices(target)
    snap_devices = _notification_devices(snapshot)
    captured = {}
    for device_id, live_target in live_devices.items():
        if not isinstance(live_target, dict) or device_id not in snap_devices:
            continue
        snap_target = snap_devices.get(device_id)
        if not isinstance(snap_target, dict):
            continue
        if "companion_security" in snap_target:
            continue
        live_sec = live_target.get("companion_security")
        if isinstance(live_sec, dict):
            captured[str(device_id)] = copy.deepcopy(live_sec)
    return captured


def _restore_concurrent_companion_security(target: dict, captured: dict) -> None:
    if not captured or not isinstance(target, dict):
        return
    devices = _notification_devices(target)
    for device_id, security in captured.items():
        row = devices.get(device_id)
        if not isinstance(row, dict):
            continue
        if "companion_security" not in row:
            row["companion_security"] = copy.deepcopy(security)


def snapshot_mapping_roots(source: dict, roots: Iterable[str]) -> dict:
    """Copy only storage roots owned by one transaction."""

    return {key: copy.deepcopy(source[key]) for key in roots if key in source}


def restore_mapping_roots_in_place(target: dict, snapshot: dict, roots: Iterable[str]) -> None:
    """Restore selected roots while preserving unrelated concurrent runtime writes."""

    for key in roots:
        if key not in snapshot:
            target.pop(key, None)
            continue
        current = target.get(key)
        value = snapshot[key]
        if isinstance(current, dict) and isinstance(value, dict):
            restore_mapping_in_place(current, value)
        elif isinstance(current, list) and isinstance(value, list):
            current[:] = copy.deepcopy(value)
        else:
            target[key] = copy.deepcopy(value)


_LEGACY_DELAY_TARGETS: dict[str, tuple[tuple[str, str], ...]] = {
    "exit_home": (("armed_home", "exit_delay"),),
    "exit_away": (
        ("armed_away", "exit_delay"),
        ("armed_night", "exit_delay"),
        ("armed_vacation", "exit_delay"),
    ),
    "entry_away": (
        ("armed_away", "entry_delay"),
        ("armed_night", "entry_delay"),
        ("armed_vacation", "entry_delay"),
    ),
    "trigger_watchdog": (
        ("armed_home", "trigger_delay"),
        ("armed_away", "trigger_delay"),
        ("armed_night", "trigger_delay"),
        ("armed_vacation", "trigger_delay"),
        ("armed_custom_bypass", "trigger_delay"),
    ),
    "watchdog_retrigger": (
        ("armed_home", "watchdog_retrigger"),
        ("armed_away", "watchdog_retrigger"),
        ("armed_night", "watchdog_retrigger"),
        ("armed_vacation", "watchdog_retrigger"),
        ("armed_custom_bypass", "watchdog_retrigger"),
    ),
}

_LEGACY_DELAY_DEFAULTS: dict[str, int | bool] = {
    "exit_home": 10,
    "exit_away": 60,
    "entry_away": 60,
    "trigger_watchdog": 300,
    "watchdog_retrigger": False,
}


def project_legacy_delays(modes: Any) -> dict[str, int | bool]:
    """Return the retired flat-delay API shape from canonical mode fields."""

    modes = modes if isinstance(modes, dict) else {}
    projected: dict[str, int | bool] = {}
    for legacy_key, targets in _LEGACY_DELAY_TARGETS.items():
        value: Any = _LEGACY_DELAY_DEFAULTS[legacy_key]
        for mode_id, field_name in targets:
            mode = modes.get(mode_id)
            if isinstance(mode, dict) and field_name in mode:
                value = mode.get(field_name)
                break
        if legacy_key == "watchdog_retrigger":
            projected[legacy_key] = bool(value)
            continue
        if isinstance(value, bool) or not isinstance(value, (int, float)) or value < 0:
            value = _LEGACY_DELAY_DEFAULTS[legacy_key]
        projected[legacy_key] = int(value)
    return projected


def apply_legacy_delays_to_modes(
    modes: Any,
    delays: Any,
    *,
    missing_only: bool = False,
) -> list[str]:
    """Apply a supported legacy delay patch to existing canonical modes.

    No mode is invented and no deprecated top-level field is written. Backup
    imports use ``missing_only`` so explicit modern per-mode values always win.
    """

    if not isinstance(modes, dict) or not isinstance(delays, dict):
        return []
    changed: list[str] = []
    for legacy_key, targets in _LEGACY_DELAY_TARGETS.items():
        if legacy_key not in delays:
            continue
        raw_value = delays.get(legacy_key)
        if legacy_key == "watchdog_retrigger":
            if not isinstance(raw_value, bool):
                continue
            value: int | bool = raw_value
        else:
            if (
                isinstance(raw_value, bool)
                or not isinstance(raw_value, (int, float))
                or raw_value < 0
            ):
                continue
            value = int(raw_value)
        for mode_id, field_name in targets:
            mode = modes.get(mode_id)
            if not isinstance(mode, dict) or (missing_only and field_name in mode):
                continue
            if mode.get(field_name) == value:
                continue
            mode[field_name] = value
            changed.append(f"modes.{mode_id}.{field_name}")
    return changed
