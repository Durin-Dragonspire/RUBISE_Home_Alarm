"""Per-setting sync between a phone and the HA panel: the latest change wins.

Each notification device keeps a version stamp per setting, outside
`settings` so the setup revision hash does not change:

    target["settings_seq"]            total number of stamped changes
    target["settings_meta"][path]     {"v": int, "at": epoch seconds, "by": "phone" | "panel"}

A phone sends the version it last saw and how long ago (by its own clock)
the person made the change. If nobody changed the setting since, it applies.
Otherwise the older of the two edits loses. Measuring the age on the phone
means a wrong phone clock cannot make an edit win forever.
"""

from __future__ import annotations

import copy
from typing import Any

from .notification_subscriptions import SUBSCRIPTION_KEYS

SEVERITIES = ("info", "warning", "critical", "emergency")
LANGUAGE_FIELDS = (
    "language", "language_schema_version", "language_mode",
    "language_explicit", "observed_device_locale", "resolved_language",
)
# A change older than this is treated as made exactly this long ago.
MAX_CHANGE_AGE_SECONDS = 30 * 86400
MAX_CHANGES_PER_REQUEST = 64

# Whole values: one path each.
_SCALAR_PATHS = frozenset({
    "enabled", "name", "notification_mode", "action_input", "alarm_presentation", "language",
    "skip_own_actions", "push_fallback",
})


def valid_path(path: Any) -> bool:
    if not isinstance(path, str):
        return False
    if path in _SCALAR_PATHS:
        return True
    head, _, tail = path.partition(".")
    if head == "severity_modes":
        return tail in SEVERITIES
    if head in {"subscriptions", "event_modes"}:
        return tail in SUBSCRIPTION_KEYS
    return False


def all_paths() -> list[str]:
    return sorted(
        list(_SCALAR_PATHS)
        + [f"severity_modes.{severity}" for severity in SEVERITIES]
        + [f"subscriptions.{key}" for key in SUBSCRIPTION_KEYS]
        + [f"event_modes.{key}" for key in SUBSCRIPTION_KEYS]
    )


def read_path(target: dict, path: str) -> Any:
    settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
    if path == "enabled":
        return target.get("enabled") is True
    if path == "name":
        return target.get("name")
    if path == "language":
        return {field: settings[field] for field in LANGUAGE_FIELDS if field in settings} or None
    head, _, tail = path.partition(".")
    if tail:
        container = settings.get(head)
        return copy.deepcopy(container.get(tail)) if isinstance(container, dict) else None
    return copy.deepcopy(settings.get(path))


def write_path(target: dict, path: str, value: Any) -> None:
    """Set one already-validated value. None clears a choice back to its default."""
    settings = target.setdefault("settings", {})
    if path == "enabled":
        target["enabled"] = value
        target["delivery_preference_configured"] = True
        return
    if path == "name":
        target["name"] = value
        return
    if path == "language":
        settings.update(value)
        return
    head, _, tail = path.partition(".")
    if tail:
        container = settings.get(head)
        if not isinstance(container, dict):
            container = settings[head] = {}
        if value is None:
            container.pop(tail, None)
        else:
            container[tail] = value
        if not container and head == "subscriptions":
            settings.pop(head, None)
        return
    if value is None:
        settings.pop(path, None)
    else:
        settings[path] = value


def field_versions(target: dict) -> dict[str, int]:
    meta = target.get("settings_meta") if isinstance(target.get("settings_meta"), dict) else {}
    return {
        path: entry["v"]
        for path, entry in meta.items()
        if isinstance(entry, dict) and type(entry.get("v")) is int
    }


def _meta(target: dict, path: str) -> dict:
    meta = target.get("settings_meta") if isinstance(target.get("settings_meta"), dict) else {}
    entry = meta.get(path)
    return entry if isinstance(entry, dict) else {}


def stamp(target: dict, path: str, *, by: str, at: float) -> int:
    meta = target.setdefault("settings_meta", {})
    previous = _meta(target, path)
    version = int(previous.get("v") or 0) + 1
    previous_at = previous.get("at")
    meta[path] = {
        "v": version,
        # Never move a setting's time backwards; ordering depends on it.
        "at": max(at, previous_at) if isinstance(previous_at, (int, float)) else at,
        "by": by,
    }
    target["settings_seq"] = int(target.get("settings_seq") or 0) + 1
    return version


def change_time(now: float, age_ms: Any) -> float:
    """When the person made the change, from the age the phone measured."""
    if isinstance(age_ms, bool) or not isinstance(age_ms, (int, float)):
        age_ms = 0
    age = min(max(float(age_ms) / 1000.0, 0.0), MAX_CHANGE_AGE_SECONDS)
    return now - age


def wins(target: dict, path: str, *, base_version: Any, changed_at: float) -> bool:
    """Whether a change based on `base_version` should replace the current value."""
    entry = _meta(target, path)
    current = int(entry.get("v") or 0)
    if type(base_version) is int and base_version == current:
        return True
    current_at = entry.get("at")
    # On a tie the later arrival wins.
    return not isinstance(current_at, (int, float)) or changed_at >= current_at


def stamp_differences(before: dict, after: dict, *, by: str, at: float) -> list[str]:
    """Stamp every syncable setting that differs between two copies of a target."""
    changed = [path for path in all_paths() if read_path(before, path) != read_path(after, path)]
    for path in changed:
        stamp(after, path, by=by, at=at)
    return changed
