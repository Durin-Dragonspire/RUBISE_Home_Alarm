"""Display-time sensor activity coalescing helpers.

This module intentionally works on projected activity entries only.  It does
not mutate the raw activity log and it must not be used in the alarm trigger
evaluation path.
"""

from __future__ import annotations

import copy
from datetime import datetime
from typing import Any

try:
    from .time_utils import parse_utc_timestamp
except ImportError:  # pragma: no cover - direct local unit tests
    from time_utils import parse_utc_timestamp


DEFAULT_ACTIVITY_COALESCING: dict[str, Any] = {
    "enabled": True,
    "view_mode": "grouped",
    "defaults": {"gap_seconds": 5, "max_session_seconds": 10},
    "types": {
        "pir": {
            "enabled": True,
            "mode": "default",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
        "motion": {
            "enabled": True,
            "mode": "default",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
        "door": {
            "enabled": False,
            "mode": "disabled",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
        "contact": {
            "enabled": False,
            "mode": "disabled",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
        "window": {
            "enabled": False,
            "mode": "disabled",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
        "generic": {
            "enabled": False,
            "mode": "disabled",
            "gap_seconds": 5,
            "max_session_seconds": 10,
            "effective_gap_seconds": 5,
            "effective_max_session_seconds": 10,
        },
    },
    "sensor_overrides": {},
}

_VIEW_MODES = {"grouped", "raw"}
_TYPE_MODES = {"default", "custom", "disabled"}
_OVERRIDE_MODES = {"default", "enabled", "custom", "disabled"}
_KNOWN_TYPES = tuple(DEFAULT_ACTIVITY_COALESCING["types"].keys())

_ACTIVITY_NOISE_FLAGS = frozenset({
    "historical_replay",
    "initial_state",
    "is_initial",
    "replayed",
    "startup_replay",
})
_ACTIVITY_NOISE_MARKERS = frozenset({
    "bootstrap",
    "entity_registry_sync",
    "history_replay",
    "initial_snapshot",
    "initial_state",
    "replay",
    "retained",
    "startup",
    "startup_initial",
    "startup_replay",
    "state_replay",
})
_ACTIVITY_CONTEXT_KEYS = (
    "context",
    "context_type",
    "event_source",
    "origin",
    "reason",
    "source",
    "source_context",
)


def _activity_marker(value: Any) -> str:
    return str(value or "").strip().lower().replace("-", "_").replace(" ", "_")


def activity_entry_is_displayable(entry: Any) -> bool:
    """Return whether a stored activity row belongs in user-facing timelines.

    Raw history remains untouched. Only explicit producer evidence can suppress
    a row; sensor state names such as ``restored`` remain visible because they
    can be meaningful reliability events.
    """
    if not isinstance(entry, dict) or entry.get("displayable") is False:
        return False
    if any(entry.get(flag) is True for flag in _ACTIVITY_NOISE_FLAGS):
        return False

    markers: set[str] = set()
    for key in _ACTIVITY_CONTEXT_KEYS:
        value = entry.get(key)
        if isinstance(value, dict):
            for nested_key in ("kind", "origin", "reason", "source", "type"):
                nested = _activity_marker(value.get(nested_key))
                if nested:
                    markers.add(nested)
        elif value is not None:
            marker = _activity_marker(value)
            if marker:
                markers.add(marker)
    event_marker = _activity_marker(entry.get("event"))
    if event_marker:
        markers.add(event_marker)
    return not bool(markers.intersection(_ACTIVITY_NOISE_MARKERS))


def default_activity_coalescing_config() -> dict[str, Any]:
    return copy.deepcopy(DEFAULT_ACTIVITY_COALESCING)


def _clamp_int(value: Any, fallback: int, *, minimum: int, maximum: int) -> int:
    if isinstance(value, bool):
        return fallback
    try:
        number = int(value)
    except (TypeError, ValueError):
        return fallback
    return max(minimum, min(maximum, number))


def _normalize_timing(value: Any, fallback: dict[str, Any]) -> dict[str, int]:
    source = value if isinstance(value, dict) else {}
    gap = _clamp_int(source.get("gap_seconds"), int(fallback.get("gap_seconds", 5)), minimum=1, maximum=300)
    max_session = _clamp_int(
        source.get("max_session_seconds"),
        int(fallback.get("max_session_seconds", 10)),
        minimum=gap,
        maximum=3600,
    )
    return {"gap_seconds": gap, "max_session_seconds": max_session}


def _normalize_type_settings(value: Any, fallback: dict[str, Any], defaults: dict[str, int]) -> dict[str, Any]:
    source = value if isinstance(value, dict) else {}
    fallback_mode = str(fallback.get("mode") or "").strip().lower()
    if fallback_mode not in _TYPE_MODES:
        fallback_mode = "default" if fallback.get("enabled", False) else "disabled"

    timing = _normalize_timing(source, fallback)
    raw_mode = str(source.get("mode") or "").strip().lower()
    if raw_mode == "enabled":
        mode = "custom"
    elif raw_mode in _TYPE_MODES:
        mode = raw_mode
    elif "enabled" in source:
        source_enabled = source.get("enabled")
        if not isinstance(source_enabled, bool):
            source_enabled = bool(fallback.get("enabled", False))
        if not source_enabled:
            mode = "disabled"
        elif timing["gap_seconds"] != defaults["gap_seconds"] or timing["max_session_seconds"] != defaults["max_session_seconds"]:
            mode = "custom"
        else:
            mode = "default"
    else:
        mode = fallback_mode

    enabled = mode != "disabled"
    if mode == "custom":
        effective_gap = timing["gap_seconds"]
        effective_max = timing["max_session_seconds"]
    else:
        effective_gap = defaults["gap_seconds"]
        effective_max = defaults["max_session_seconds"]

    return {
        "enabled": enabled,
        "mode": mode,
        "gap_seconds": timing["gap_seconds"],
        "max_session_seconds": timing["max_session_seconds"],
        "effective_gap_seconds": effective_gap,
        "effective_max_session_seconds": effective_max,
    }


def normalize_activity_coalescing_override(value: Any) -> dict[str, Any]:
    source = value if isinstance(value, dict) else {}
    mode = str(source.get("mode") or "default").strip().lower()
    if mode not in _OVERRIDE_MODES:
        mode = "default"
    if mode == "custom":
        mode = "enabled"
    return {
        "mode": mode,
        "gap_seconds": _clamp_int(source.get("gap_seconds"), 5, minimum=1, maximum=300),
        "max_session_seconds": _clamp_int(source.get("max_session_seconds"), 10, minimum=1, maximum=3600),
    }


def normalize_activity_coalescing_config(value: Any) -> dict[str, Any]:
    source = value if isinstance(value, dict) else {}
    defaults = default_activity_coalescing_config()
    source_enabled = source.get("enabled", defaults["enabled"])
    if not isinstance(source_enabled, bool):
        source_enabled = defaults["enabled"]
    result = {
        "enabled": source_enabled,
        "view_mode": str(source.get("view_mode") or defaults["view_mode"]).strip().lower(),
        "defaults": _normalize_timing(source.get("defaults"), defaults["defaults"]),
        "types": {},
        "sensor_overrides": {},
    }
    if result["view_mode"] not in _VIEW_MODES:
        result["view_mode"] = defaults["view_mode"]

    incoming_types = source.get("types") if isinstance(source.get("types"), dict) else {}
    for sensor_type in _KNOWN_TYPES:
        result["types"][sensor_type] = _normalize_type_settings(
            incoming_types.get(sensor_type),
            defaults["types"][sensor_type],
            result["defaults"],
        )

    overrides = source.get("sensor_overrides") if isinstance(source.get("sensor_overrides"), dict) else {}
    for sensor_id, override in overrides.items():
        sid = str(sensor_id or "").strip()
        if sid:
            result["sensor_overrides"][sid] = normalize_activity_coalescing_override(override)
    return result


def merge_activity_coalescing_patch(current: Any, patch: Any) -> dict[str, Any]:
    base = normalize_activity_coalescing_config(current)
    incoming = patch if isinstance(patch, dict) else {}
    merged = copy.deepcopy(base)
    for key in ("enabled", "view_mode"):
        if key in incoming:
            merged[key] = incoming[key]
    if isinstance(incoming.get("defaults"), dict):
        merged["defaults"] = {**merged.get("defaults", {}), **incoming["defaults"]}
    if isinstance(incoming.get("types"), dict):
        for sensor_type, settings in incoming["types"].items():
            if str(sensor_type) in _KNOWN_TYPES:
                merged["types"][str(sensor_type)] = {
                    **merged["types"].get(str(sensor_type), {}),
                    **(settings if isinstance(settings, dict) else {}),
                }
    if isinstance(incoming.get("sensor_overrides"), dict):
        merged["sensor_overrides"].update(incoming["sensor_overrides"])
    return normalize_activity_coalescing_config(merged)


def _parse_ts(value: Any) -> datetime | None:
    return parse_utc_timestamp(value)


def _sort_value(dt: datetime | None) -> float:
    if dt is None:
        return 0.0
    try:
        return dt.timestamp()
    except (OSError, OverflowError, ValueError):
        return 0.0


def _entry_type_key(entry: dict[str, Any]) -> str:
    sensor_type = str(entry.get("sensor_type") or "").strip().lower()
    event = str(entry.get("event") or "").strip().lower()
    if sensor_type in {"pir", "motion"}:
        return sensor_type
    if event == "motion":
        return "motion"
    if sensor_type in {"door", "contact", "window"}:
        return sensor_type
    return "generic"


def _settings_for_entry(
    entry: dict[str, Any],
    config: dict[str, Any],
    sensors_by_id: dict[str, Any] | None,
) -> dict[str, Any] | None:
    if not config.get("enabled", True):
        return None

    sensor_type = _entry_type_key(entry)
    settings = dict(config.get("types", {}).get(sensor_type) or config.get("types", {}).get("generic") or {})
    sensor_id = str(entry.get("sensor_id") or "").strip()
    override = None
    if sensor_id:
        override = (config.get("sensor_overrides") or {}).get(sensor_id)
        managed = (sensors_by_id or {}).get(sensor_id)
        if isinstance(managed, dict) and isinstance(managed.get("activity_coalescing"), dict):
            override = {**(override or {}), **managed["activity_coalescing"]}
    if override:
        normalized = normalize_activity_coalescing_override(override)
        if normalized["mode"] == "disabled":
            return None
        if normalized["mode"] == "enabled":
            settings["enabled"] = True
            settings["mode"] = "custom"
            settings["effective_gap_seconds"] = normalized["gap_seconds"]
            settings["effective_max_session_seconds"] = normalized["max_session_seconds"]

    if not settings.get("enabled", False):
        return None
    gap = _clamp_int(settings.get("effective_gap_seconds", settings.get("gap_seconds")), 5, minimum=1, maximum=300)
    max_session = _clamp_int(
        settings.get("effective_max_session_seconds", settings.get("max_session_seconds")),
        10,
        minimum=gap,
        maximum=3600,
    )
    return {"gap_seconds": gap, "max_session_seconds": max_session}


def _session_key(entry: dict[str, Any]) -> tuple[str, str, str, str, str]:
    return (
        str(entry.get("sensor_id") or ""),
        str(entry.get("sensor_type") or ""),
        str(entry.get("event") or ""),
        str(entry.get("state") or ""),
        str(entry.get("mode") or ""),
    )


def _project_session(session: dict[str, Any]) -> dict[str, Any]:
    base = copy.deepcopy(session["first"])
    count = int(session["count"])
    start = session["start_raw"]
    end = session["end_raw"]
    duration = max(0, int(session.get("sort_value", 0.0) - session.get("start_sort_value", 0.0)))
    base.update(
        {
            "ts": end,
            "session_start": start,
            "session_end": end,
            "first_ts": start,
            "last_ts": end,
            "repeat_count": count,
            "raw_event_count": count,
            "duration_seconds": duration,
            "coalesced": count > 1,
        }
    )
    return base


def coalesce_activity_entries(
    entries: list[dict[str, Any]],
    config: dict[str, Any] | None = None,
    *,
    sensors_by_id: dict[str, Any] | None = None,
) -> list[dict[str, Any]]:
    """Return a grouped projection of activity entries.

    Entries are grouped only when their type policy allows it.  The returned
    entries are copies; the raw input list is never modified.
    """
    normalized_config = normalize_activity_coalescing_config(config or {})
    prepared: list[tuple[datetime, float, int, dict[str, Any]]] = []
    passthrough: list[tuple[float, int, dict[str, Any]]] = []
    for index, entry in enumerate(entries or []):
        if not isinstance(entry, dict):
            continue
        dt = _parse_ts(entry.get("ts"))
        if dt is None:
            passthrough.append((0.0, index, copy.deepcopy(entry)))
            continue
        prepared.append((dt, _sort_value(dt), index, copy.deepcopy(entry)))

    prepared.sort(key=lambda item: (item[1], item[2]))
    sessions: dict[tuple[str, str, str, str, str], dict[str, Any]] = {}
    output: list[tuple[float, int, dict[str, Any]]] = list(passthrough)

    def close_session(key: tuple[str, str, str, str, str]) -> None:
        session = sessions.pop(key, None)
        if session:
            output.append((session["sort_value"], session["index"], _project_session(session)))

    for dt, sort_value, index, entry in prepared:
        settings = _settings_for_entry(entry, normalized_config, sensors_by_id)
        if settings is None:
            output.append((sort_value, index, entry))
            continue

        key = _session_key(entry)
        current = sessions.get(key)
        if current:
            since_last = sort_value - current["sort_value"]
            since_start = sort_value - current["start_sort_value"]
            if since_last <= settings["gap_seconds"] and since_start <= settings["max_session_seconds"]:
                current["end_dt"] = dt
                current["end_raw"] = entry.get("ts")
                current["sort_value"] = sort_value
                current["count"] += 1
                continue
            close_session(key)

        sessions[key] = {
            "first": entry,
            "start_dt": dt,
            "end_dt": dt,
            "start_sort_value": sort_value,
            "sort_value": sort_value,
            "start_raw": entry.get("ts"),
            "end_raw": entry.get("ts"),
            "count": 1,
            "index": index,
        }

    for key in list(sessions.keys()):
        close_session(key)

    output.sort(key=lambda item: (item[0], item[1]))
    return [item[2] for item in output]
