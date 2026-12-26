"""Short-retention Phone Departure Arming activity history.

This is an operational troubleshooting log, not an automation input. All
helpers are best-effort so location-aware arming keeps working if history
storage is unavailable, corrupt, or over capacity.
"""

from __future__ import annotations

import copy
from contextlib import nullcontext
import inspect
import json
import logging
import re
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from homeassistant.util.dt import utcnow

try:
    from .time_utils import parse_utc_timestamp, resolve_local_wall_time
except ImportError:  # pragma: no cover - direct local unit tests
    from time_utils import parse_utc_timestamp, resolve_local_wall_time

_LOGGER = logging.getLogger(__name__)


def _accepts_keyword(callback, keyword: str) -> bool:
    try:
        parameters = inspect.signature(callback).parameters.values()
    except (TypeError, ValueError):
        return False
    return any(
        parameter.kind is inspect.Parameter.VAR_KEYWORD
        or parameter.name == keyword
        for parameter in parameters
    )

HISTORY_VERSION = 1
DEFAULT_RETENTION_DAYS = 7
MIN_RETENTION_DAYS = 1
MAX_RETENTION_DAYS = 90
MAX_RECORDS = 50_000
MAX_STORAGE_BYTES = 25 * 1024 * 1024

VALID_OUTCOMES = {
    "success",
    "failure",
    "blocked",
    "skipped",
    "cancelled",
    "info",
    "pending",
    "no_timely_response",
    "no_response",
}
VALID_DETAIL_LEVELS = {"summary", "detailed"}
VALID_COORDINATE_POLICIES = {"none", "approximate", "exact"}
VALID_COORDINATE_SCOPES = {"significant", "detailed"}
VALID_CATEGORIES = {
    "tracker",
    "refresh",
    "episode",
    "grace",
    "arm",
    "quick_arm",
    "profile",
    "system",
}

EVENT_CATEGORY = {
    "tracker_state_changed": "tracker",
    "tracker_update_observed": "tracker",
    "tracker_stale_detected": "tracker",
    "tracker_recovered": "tracker",
    "wifi_hint_detected": "refresh",
    "wifi_hint_ignored": "refresh",
    "location_refresh_planned": "refresh",
    "location_refresh_preflight_blocked": "refresh",
    "location_refresh_requested": "refresh",
    "location_refresh_accepted": "refresh",
    "location_refresh_failed": "refresh",
    "location_refresh_receipt_confirmed": "refresh",
    "location_refresh_command_accepted": "refresh",
    "location_refresh_command_failed": "refresh",
    "location_refresh_update_trigger_observed": "refresh",
    "location_refresh_tracker_response_timely": "refresh",
    "location_refresh_tracker_response_late": "refresh",
    "location_refresh_no_timely_response": "refresh",
    "location_refresh_no_response_final": "refresh",
    "location_refresh_command_received_no_tracker_yet": "refresh",
    "location_refresh_phone_ack_no_tracker_update": "refresh",
    "location_refresh_no_phone_ack": "refresh",
    "location_refresh_paused_alarm_not_disarmed": "refresh",
    "location_refresh_response_fresh": "refresh",
    "location_refresh_response_late": "refresh",
    "location_refresh_no_response": "refresh",
    "departure_episode_started": "episode",
    "departure_grace_started": "grace",
    "departure_grace_cancelled": "grace",
    "departure_grace_completed": "grace",
    "quick_arm_prompt_sent": "quick_arm",
    "quick_arm_action_used": "quick_arm",
    "auto_arm_requested": "arm",
    "arm_request_accepted": "arm",
    "arm_request_blocked": "arm",
    "arm_request_failed": "arm",
    "arm_request_skipped_already_armed": "arm",
    "profile_paused": "profile",
    "profile_resumed": "profile",
    "profile_needs_attention": "profile",
    "history_capacity_cleanup": "system",
}

SENSITIVE_KEY_RE = re.compile(
    r"(?i)(pin|token|secret|signature|credential|rfid|tag|uid|webhook|password)"
)
COORDINATE_KEY_RE = re.compile(r"(?i)(^|[_.-])(lat|latitude|lon|longitude)($|[_.-])")
SAFE_COORDINATE_STATUS_KEYS = {
    "latitude_available",
    "longitude_available",
    "coordinates_available",
}


def _iso_now() -> str:
    return utcnow().isoformat(timespec="seconds")


def _parse_ts(value: Any):
    return parse_utc_timestamp(value)


def _clamp_int(value: Any, default: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(value)
    except (TypeError, ValueError):
        return default
    return max(minimum, min(maximum, parsed))


def _safe_text(value: Any, limit: int = 200) -> str:
    text = str(value or "").strip()
    text = re.sub(r"\s+", " ", text)
    return text[:limit]


def _list_of_strings(value: Any, *, limit: int = 100) -> list[str]:
    if value is None:
        return []
    if not isinstance(value, (list, tuple, set)):
        value = [value]
    result: list[str] = []
    seen: set[str] = set()
    for item in value:
        text = _safe_text(item, limit)
        if not text or text in seen:
            continue
        seen.add(text)
        result.append(text)
    return result


def _safe_extra(value: Any, *, depth: int = 0) -> Any:
    """Return a small redacted copy of diagnostic metadata."""
    if depth > 3:
        return None
    if isinstance(value, dict):
        clean: dict[str, Any] = {}
        for key, item in value.items():
            k = _safe_text(key, 80)
            if not k:
                continue
            if SENSITIVE_KEY_RE.search(k) or COORDINATE_KEY_RE.search(k):
                if k in SAFE_COORDINATE_STATUS_KEYS:
                    clean[k] = bool(item)
                else:
                    clean[k] = "[redacted]"
                continue
            cleaned = _safe_extra(item, depth=depth + 1)
            if cleaned is not None:
                clean[k] = cleaned
            if len(clean) >= 40:
                break
        return clean
    if isinstance(value, (list, tuple, set)):
        return [_safe_extra(item, depth=depth + 1) for item in list(value)[:20]]
    if isinstance(value, bool) or value is None:
        return value
    if isinstance(value, (int, float)):
        return value
    return _safe_text(value, 240)


def _coordinate_policy(value: Any, *, default: str = "none") -> str:
    text = str(value or default).strip().lower()
    return text if text in VALID_COORDINATE_POLICIES else default


def _coordinate_scope(value: Any) -> str:
    text = str(value or "significant").strip().lower()
    return text if text in VALID_COORDINATE_SCOPES else "significant"


def _outcome(value: Any) -> str:
    text = str(value or "info").strip().lower()
    return text if text in VALID_OUTCOMES else "info"


def _detail_level(value: Any) -> str:
    text = str(value or "summary").strip().lower()
    return text if text in VALID_DETAIL_LEVELS else "summary"


def phone_departure_history_default() -> dict:
    return {
        "version": HISTORY_VERSION,
        "enabled": True,
        "retention_days": DEFAULT_RETENTION_DAYS,
        "detailed_updates_enabled": False,
        "coordinate_policy": "none",
        "coordinate_capture_scope": "significant",
        "records": [],
        "last_cleanup_at": None,
        "capacity_warning": None,
    }


def normalize_phone_departure_history_schema(data_or_history: dict | None) -> dict:
    """Normalize and return the dedicated phone-departure history store."""
    if not isinstance(data_or_history, dict):
        data_or_history = {}

    history_keys = {
        "version",
        "enabled",
        "retention_days",
        "detailed_updates_enabled",
        "coordinate_policy",
        "coordinate_capture_scope",
        "records",
        "last_cleanup_at",
        "capacity_warning",
    }
    looks_like_history = any(key in data_or_history for key in history_keys)
    if "phone_departure_history" in data_or_history or not looks_like_history:
        history = data_or_history.setdefault("phone_departure_history", {})
    else:
        history = data_or_history
    if not isinstance(history, dict):
        history = {}
        data_or_history["phone_departure_history"] = history

    if (data_or_history.get("_storage_layout", {}).get("version") == 3
            and history.get("version") == HISTORY_VERSION
            and isinstance(history.get("records"), list)):
        return history

    history["version"] = HISTORY_VERSION
    raw_enabled = history.get("enabled", True)
    history["enabled"] = raw_enabled if isinstance(raw_enabled, bool) else False
    history["retention_days"] = _clamp_int(
        history.get("retention_days"),
        DEFAULT_RETENTION_DAYS,
        MIN_RETENTION_DAYS,
        MAX_RETENTION_DAYS,
    )
    raw_detailed = history.get("detailed_updates_enabled", False)
    history["detailed_updates_enabled"] = (
        raw_detailed if isinstance(raw_detailed, bool) else False
    )
    history["coordinate_policy"] = _coordinate_policy(history.get("coordinate_policy"))
    history["coordinate_capture_scope"] = _coordinate_scope(history.get("coordinate_capture_scope"))
    records = history.get("records")
    if not isinstance(records, list):
        records = []
    clean_records: list[dict] = []
    for record in records:
        if not isinstance(record, dict):
            continue
        clean = _normalize_record(record)
        if clean:
            clean_records.append(clean)
    history["records"] = clean_records[-MAX_RECORDS:]
    history.setdefault("last_cleanup_at", None)
    if history.get("capacity_warning") is not None:
        history["capacity_warning"] = _safe_extra(history.get("capacity_warning"))
    cleanup_phone_departure_history(history)
    return history


def _normalize_record(record: dict) -> dict | None:
    event_type = _safe_text(record.get("event_type"), 80)
    if not event_type:
        return None
    category = _safe_text(record.get("category"), 40) or EVENT_CATEGORY.get(event_type, "system")
    if category not in VALID_CATEGORIES:
        category = EVENT_CATEGORY.get(event_type, "system")
    clean = {
        "id": _safe_text(record.get("id"), 80) or f"phone_departure_activity_{uuid.uuid4().hex}",
        "episode_id": _safe_text(record.get("episode_id"), 120) or None,
        "created_at": _safe_text(record.get("created_at"), 80) or _iso_now(),
        "event_type": event_type,
        "category": category,
        "outcome": _outcome(record.get("outcome")),
        "detail_level": _detail_level(record.get("detail_level")),
        "profile_id": _safe_text(record.get("profile_id"), 160) or None,
        "profile_name": _safe_text(record.get("profile_name"), 160) or None,
        "entity_id": _safe_text(record.get("entity_id"), 160) or None,
        "entity_name": _safe_text(record.get("entity_name"), 160) or None,
        "departure_actor_name": _safe_text(record.get("departure_actor_name"), 160) or None,
        "departure_actor_type": _safe_text(record.get("departure_actor_type"), 40) or None,
        "departure_person_name": _safe_text(record.get("departure_person_name"), 160) or None,
        "departure_device_name": _safe_text(record.get("departure_device_name"), 160) or None,
        "old_state": _safe_text(record.get("old_state"), 80) or None,
        "new_state": _safe_text(record.get("new_state"), 80) or None,
        "reason": _safe_text(record.get("reason"), 120) or None,
        "summary_key": _safe_text(record.get("summary_key"), 160) or f"recipes.locationAware.history.events.{event_type}",
        "summary_params": _safe_extra(record.get("summary_params")) if isinstance(record.get("summary_params"), dict) else {},
        "extra": _safe_extra(record.get("extra")) if isinstance(record.get("extra"), dict) else {},
        "coordinate_snapshot": _normalize_coordinate_snapshot(record.get("coordinate_snapshot")),
    }
    return clean


def _normalize_coordinate_snapshot(value: Any) -> dict | None:
    if not isinstance(value, dict):
        return None
    policy = _coordinate_policy(value.get("policy"))
    if policy == "none":
        return None
    try:
        lat = float(value.get("latitude"))
        lon = float(value.get("longitude"))
    except (TypeError, ValueError):
        return None
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        return None
    return {
        "policy": policy,
        "latitude": round(lat, 3 if policy == "approximate" else 7),
        "longitude": round(lon, 3 if policy == "approximate" else 7),
        "accuracy_meters": _clamp_int(value.get("accuracy_meters"), 0, 0, 100_000) or None,
    }


def _profile_history_settings(profile: dict | None) -> dict:
    profile = profile if isinstance(profile, dict) else {}
    settings = profile.get("activity_history") if isinstance(profile.get("activity_history"), dict) else {}
    return {
        "record_detailed_updates": bool(
            profile.get("record_detailed_updates", settings.get("record_detailed_updates", False))
        ),
        "coordinate_policy": _coordinate_policy(
            profile.get("coordinate_snapshot_policy", settings.get("coordinate_policy", "global")),
            default="global",
        ) if str(profile.get("coordinate_snapshot_policy", settings.get("coordinate_policy", "global"))).strip().lower() == "global" else _coordinate_policy(profile.get("coordinate_snapshot_policy", settings.get("coordinate_policy"))),
    }


def _effective_coordinate_policy(history: dict, profile: dict | None) -> str:
    profile_settings = _profile_history_settings(profile)
    policy = str(profile_settings.get("coordinate_policy") or "global").strip().lower()
    if policy == "global":
        return _coordinate_policy(history.get("coordinate_policy"))
    return _coordinate_policy(policy)


def coordinate_snapshot_for_state(state_obj: Any, policy: str) -> dict | None:
    policy = _coordinate_policy(policy)
    if policy == "none" or state_obj is None:
        return None
    attrs = getattr(state_obj, "attributes", {}) or {}
    try:
        lat = float(attrs.get("latitude"))
        lon = float(attrs.get("longitude"))
    except (TypeError, ValueError):
        return None
    accuracy = attrs.get("gps_accuracy") if attrs.get("gps_accuracy") is not None else attrs.get("accuracy")
    snapshot = {"policy": policy, "latitude": lat, "longitude": lon, "accuracy_meters": accuracy}
    return _normalize_coordinate_snapshot(snapshot)


def should_record_detailed_update(data: dict, profile: dict | None, event_type: str) -> bool:
    if event_type != "tracker_update_observed":
        return True
    history = data.get("phone_departure_history", {})
    return bool(history.get("detailed_updates_enabled") or _profile_history_settings(profile).get("record_detailed_updates"))


async def record_phone_departure_activity(
    storage,
    *,
    event_type: str,
    profile: dict | None = None,
    episode: dict | None = None,
    entity_id: str | None = None,
    entity_name: str | None = None,
    old_state: Any = None,
    new_state: Any = None,
    outcome: str = "info",
    reason: str | None = None,
    detail_level: str = "summary",
    extra: dict | None = None,
    coordinate_state=None,
) -> str | None:
    """Append a best-effort activity record and return its id."""
    try:
        data = storage.data if hasattr(storage, "data") else storage
        history = data.get("phone_departure_history")
        if history is not getattr(storage, "_phone_departure_history_ready", None) or not isinstance(history, dict):
            history = normalize_phone_departure_history_schema(data)
            storage._phone_departure_history_ready = history
        event_type = _safe_text(event_type, 80)
        if not event_type:
            return None
        if not history.get("enabled", True):
            return None
        if detail_level == "detailed" and not should_record_detailed_update(data, profile, event_type):
            return None
        profile = profile if isinstance(profile, dict) else {}
        episode = episode if isinstance(episode, dict) else {}
        entity_id = entity_id or episode.get("trigger_entity") or profile.get("primary_entity")
        actor_name = episode.get("departure_actor_name") or episode.get("trigger_entity_name") or profile.get("departure_entity_name")
        entity_name = entity_name or actor_name
        coordinate_policy = _effective_coordinate_policy(history, profile)
        snapshot = None
        if history.get("coordinate_capture_scope") == "detailed" or detail_level == "summary":
            snapshot = coordinate_snapshot_for_state(coordinate_state, coordinate_policy)
        record = {
            "id": f"phone_departure_activity_{uuid.uuid4().hex}",
            "episode_id": episode.get("id"),
            "created_at": _iso_now(),
            "event_type": event_type,
            "category": EVENT_CATEGORY.get(event_type, "system"),
            "outcome": _outcome(outcome),
            "detail_level": _detail_level(detail_level),
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "entity_id": entity_id,
            "entity_name": entity_name or entity_id,
            "departure_actor_name": actor_name,
            "departure_actor_type": episode.get("departure_actor_type"),
            "departure_person_name": episode.get("departure_person_name"),
            "departure_device_name": episode.get("departure_device_name"),
            "old_state": old_state,
            "new_state": new_state,
            "reason": reason,
            "summary_key": f"recipes.locationAware.history.events.{event_type}",
            "summary_params": {
                "profile": profile.get("name") or "",
                "entity": entity_name or entity_id or "",
                "departure_actor": actor_name or entity_name or "",
                "reason": reason or "",
            },
            "extra": extra or {},
            "coordinate_snapshot": snapshot,
        }
        history.setdefault("records", []).append(_normalize_record(record))
        recorder = getattr(storage, "record_history_rows", None)
        if callable(recorder):
            recorder(("phone_departure_history", "records"))
        _expired, removed = _cleanup_records(history, storage=storage)
        if removed:
            history["capacity_warning"] = {
                "created_at": _iso_now(),
                "reason": "history_capacity_cleanup",
                "removed": removed,
            }
            # Only journal a warning that exists: under the split storage layout
            # the key is absent otherwise, and the journal reads its value.
            note = getattr(storage, "record_history_change", None)
            if callable(note):
                note(("phone_departure_history", "capacity_warning"))
        await _save_history_best_effort(storage)
        return str(record["id"])
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: phone departure activity history write failed: %s", exc)
        return None


def cleanup_phone_departure_history(history: dict, *, now=None, storage=None) -> int:
    return sum(_cleanup_records(history, now=now, storage=storage))


def _cleanup_records(history: dict, *, now=None, storage=None) -> tuple[int, int]:
    """Remove expired records, then any beyond the safety cap; count each."""
    now = now or utcnow()
    retention_days = _clamp_int(
        history.get("retention_days"),
        DEFAULT_RETENTION_DAYS,
        MIN_RETENTION_DAYS,
        MAX_RETENTION_DAYS,
    )
    cutoff = now - timedelta(days=retention_days)
    kept: list[dict] = []
    removed = 0
    previous = history.get("records", []) if isinstance(history.get("records"), list) else []
    cache = getattr(storage, "_phone_history_capacity", None)
    if storage is not None and cache and cache["records"] is previous and len(previous) >= cache["count"]:
        new = previous[cache["count"]:]
        cache["sizes"].extend(len(json.dumps(row, separators=(",", ":"), ensure_ascii=True)) for row in new)
        cache["total"] += sum(cache["sizes"][cache["count"]:]) + max(0, len(previous) - 1) - max(0, cache["count"] - 1)
        dates = [_parse_ts(row.get("created_at")) for row in new]
        cache["oldest"] = min((date for date in [cache["oldest"], *dates] if date), default=None)
        cache["count"] = len(previous)
        if (len(previous) <= MAX_RECORDS and cache["total"] <= MAX_STORAGE_BYTES
                and (cache["oldest"] is None or cache["oldest"] >= cutoff)):
            history["last_cleanup_at"] = _iso_now()
            note = getattr(storage, "record_history_change", None)
            if callable(note):
                note(("phone_departure_history", "last_cleanup_at"))
            return 0, 0
    for record in previous:
        if not isinstance(record, dict):
            removed += 1
            continue
        created = _parse_ts(record.get("created_at"))
        if created and created < cutoff:
            removed += 1
            continue
        kept.append(record)
    over_capacity = 0
    if len(kept) > MAX_RECORDS:
        over_capacity = len(kept) - MAX_RECORDS
        kept = kept[-MAX_RECORDS:]
    sizes = [len(json.dumps(record, separators=(",", ":"), ensure_ascii=True)) for record in kept]
    total = 2 + sum(sizes) + max(0, len(sizes) - 1)
    dropped = 0
    while total > MAX_STORAGE_BYTES and dropped < len(kept):
        total -= sizes[dropped] + (1 if len(kept) - dropped > 1 else 0)
        dropped += 1
    if dropped:
        kept = kept[dropped:]
        over_capacity += dropped
    prune = getattr(storage, "record_history_prune", None)
    if callable(prune):
        prune(("phone_departure_history", "records"), previous, kept)
    previous[:] = kept
    history["records"] = previous
    if storage is not None:
        dates = [_parse_ts(row.get("created_at")) for row in kept]
        storage._phone_history_capacity = {
            "records": previous, "count": len(kept), "sizes": sizes[dropped:],
            "total": total, "oldest": min((date for date in dates if date), default=None)}
    history["last_cleanup_at"] = _iso_now()
    note = getattr(storage, "record_history_change", None)
    if callable(note):
        note(("phone_departure_history", "last_cleanup_at"))
    return removed, over_capacity


def _estimated_records_size(records: list[dict]) -> int:
    try:
        return len(json.dumps(records, separators=(",", ":"), ensure_ascii=True))
    except Exception:  # noqa: BLE001
        return MAX_STORAGE_BYTES + 1


def public_phone_departure_history_payload(
    data: dict,
    *,
    date: str | None = None,
    days: int | None = None,
    start: str | None = None,
    end: str | None = None,
    profile_id: str | None = None,
    entity_id: str | None = None,
    category: str | None = None,
    outcome: str | None = None,
    detail_level: str | None = None,
    coordinates: str | None = None,
    limit: int | None = None,
    cursor: str | None = None,
    timezone_name: str = "UTC",
) -> dict:
    history = normalize_phone_departure_history_schema(data)
    records = list(history.get("records", []))
    retention_days = int(history.get("retention_days") or DEFAULT_RETENTION_DAYS)
    now = utcnow()
    date_range = _date_bounds(date, timezone_name)
    if date_range:
        start_dt, end_dt = date_range
    elif start:
        start_dt = _parse_ts(start)
    elif days:
        start_dt = now - timedelta(days=_clamp_int(days, retention_days, MIN_RETENTION_DAYS, retention_days))
    else:
        start_dt = now - timedelta(days=1)
    if not date_range:
        end_dt = _parse_ts(end) if end else None
    retention_cutoff = now - timedelta(days=retention_days)
    if not start_dt or start_dt < retention_cutoff:
        start_dt = retention_cutoff

    profile_filter = str(profile_id or "").strip()
    entity_filter = str(entity_id or "").strip()
    category_filter = str(category or "").strip()
    outcome_filter = str(outcome or "").strip().lower()
    detail_filter = str(detail_level or "").strip().lower()
    coordinate_filter = str(coordinates or "").strip().lower()

    filtered: list[dict] = []
    for record in records:
        if not isinstance(record, dict):
            continue
        created = _parse_ts(record.get("created_at"))
        if created:
            if created < start_dt:
                continue
            if end_dt and created >= end_dt:
                continue
        if profile_filter and record.get("profile_id") != profile_filter:
            continue
        if entity_filter and record.get("entity_id") != entity_filter:
            continue
        if category_filter and category_filter in VALID_CATEGORIES and record.get("category") != category_filter:
            continue
        if outcome_filter and outcome_filter in VALID_OUTCOMES and record.get("outcome") != outcome_filter:
            continue
        if detail_filter and detail_filter in VALID_DETAIL_LEVELS and record.get("detail_level") != detail_filter:
            continue
        has_coords = bool(record.get("coordinate_snapshot"))
        if coordinate_filter == "with" and not has_coords:
            continue
        if coordinate_filter == "without" and has_coords:
            continue
        filtered.append(public_phone_departure_history_record(record, include_coordinates=False))

    filtered.sort(key=lambda item: str(item.get("created_at") or ""), reverse=True)
    summary = _summary(filtered)
    page_limit = _clamp_int(limit, 50, 1, 200)
    try:
        offset = max(0, int(cursor or 0))
    except (TypeError, ValueError):
        offset = 0
    page = filtered[offset:offset + page_limit]
    next_cursor = str(offset + page_limit) if offset + page_limit < len(filtered) else None
    return {
        "ok": True,
        "records": page,
        "next_cursor": next_cursor,
        "enabled": bool(history.get("enabled", True)),
        "retention_days": retention_days,
        "detailed_updates_enabled": bool(history.get("detailed_updates_enabled")),
        "coordinate_policy": history.get("coordinate_policy", "none"),
        "coordinate_capture_scope": history.get("coordinate_capture_scope", "significant"),
        "oldest_available_at": retention_cutoff.isoformat(timespec="seconds"),
        "summary": summary,
        "profiles": _profile_options(records),
        "entities": _entity_options(records),
        "categories": sorted(VALID_CATEGORIES),
        "outcomes": sorted(VALID_OUTCOMES),
        "detail_levels": sorted(VALID_DETAIL_LEVELS),
        "capacity_warning": _safe_extra(history.get("capacity_warning")) if history.get("capacity_warning") else None,
    }


def public_phone_departure_history_calendar_payload(
    data: dict,
    *,
    month: str | None = None,
    profile_id: str | None = None,
    entity_id: str | None = None,
    category: str | None = None,
    outcome: str | None = None,
    detail_level: str | None = None,
    coordinates: str | None = None,
    timezone_name: str = "UTC",
) -> dict:
    """Return month/day buckets for the modal calendar without coordinates."""
    history = normalize_phone_departure_history_schema(data)
    month_start, month_end, month_id = _month_bounds(month, timezone_name)
    local_timezone = _history_timezone(timezone_name)
    now = utcnow()
    retention_days = int(history.get("retention_days") or DEFAULT_RETENTION_DAYS)
    retention_cutoff = now - timedelta(days=retention_days)
    if month_start < retention_cutoff:
        month_start = retention_cutoff

    profile_filter = str(profile_id or "").strip()
    entity_filter = str(entity_id or "").strip()
    category_filter = str(category or "").strip()
    outcome_filter = str(outcome or "").strip().lower()
    detail_filter = str(detail_level or "").strip().lower()
    coordinate_filter = str(coordinates or "").strip().lower()

    buckets: dict[str, dict] = {}
    for record in history.get("records", []) if isinstance(history.get("records"), list) else []:
        if not isinstance(record, dict):
            continue
        created = _parse_ts(record.get("created_at"))
        if not created or created < month_start or created >= month_end:
            continue
        if profile_filter and record.get("profile_id") != profile_filter:
            continue
        if entity_filter and record.get("entity_id") != entity_filter:
            continue
        if category_filter and category_filter in VALID_CATEGORIES and record.get("category") != category_filter:
            continue
        if outcome_filter and outcome_filter in VALID_OUTCOMES and record.get("outcome") != outcome_filter:
            continue
        if detail_filter and detail_filter in VALID_DETAIL_LEVELS and record.get("detail_level") != detail_filter:
            continue
        has_coords = bool(record.get("coordinate_snapshot"))
        if coordinate_filter == "with" and not has_coords:
            continue
        if coordinate_filter == "without" and has_coords:
            continue
        day = created.astimezone(local_timezone).date().isoformat()
        bucket = buckets.setdefault(day, {
            "date": day,
            "total": 0,
            "success": 0,
            "failure": 0,
            "failed": 0,
            "blocked": 0,
            "cancelled": 0,
            "pending": 0,
            "info": 0,
            "with_coordinates": 0,
            "has_refresh": False,
            "has_arm_event": False,
            "latest_at": None,
        })
        outcome_name = _outcome(record.get("outcome"))
        category_name = str(record.get("category") or "").strip().lower()
        bucket["total"] += 1
        bucket[outcome_name] = int(bucket.get(outcome_name, 0)) + 1
        if outcome_name == "failure":
            bucket["failed"] = int(bucket.get("failed", 0)) + 1
        if category_name == "refresh":
            bucket["has_refresh"] = True
        if category_name in {"arm", "quick_arm"}:
            bucket["has_arm_event"] = True
        if has_coords:
            bucket["with_coordinates"] += 1
        created_text = str(record.get("created_at") or "")
        if not bucket.get("latest_at") or created_text > str(bucket.get("latest_at") or ""):
            bucket["latest_at"] = created_text

    days = [buckets[key] for key in sorted(buckets)]
    return {
        "ok": True,
        "month": month_id,
        "days": days,
        "summary": _summary([
            {"outcome": outcome, "category": "system", "coordinates_available": False}
            for day in days
            for outcome, count in day.items()
            if outcome in VALID_OUTCOMES
            for _ in range(int(count or 0))
        ]),
        "retention_days": retention_days,
        "oldest_available_at": retention_cutoff.isoformat(timespec="seconds"),
        "oldest_available_date": retention_cutoff.astimezone(local_timezone).date().isoformat(),
        "newest_available_date": now.astimezone(local_timezone).date().isoformat(),
    }


def public_phone_departure_history_record(record: dict, *, include_coordinates: bool = False) -> dict:
    safe = copy.deepcopy(record)
    for key in list(safe):
        if key not in {
            "id", "episode_id", "created_at", "event_type", "category", "outcome",
            "detail_level", "profile_id", "profile_name", "entity_id", "entity_name",
            "old_state", "new_state", "reason", "summary_key", "summary_params",
            "extra", "coordinate_snapshot",
        }:
            safe.pop(key, None)
    safe["coordinates_available"] = bool(safe.get("coordinate_snapshot"))
    if not include_coordinates:
        safe.pop("coordinate_snapshot", None)
    return safe


def phone_departure_history_record_detail(data: dict, record_id: str, *, include_coordinates: bool = False) -> dict | None:
    history = normalize_phone_departure_history_schema(data)
    for record in history.get("records", []):
        if isinstance(record, dict) and record.get("id") == record_id:
            return public_phone_departure_history_record(record, include_coordinates=include_coordinates)
    return None


async def update_phone_departure_history_settings(
    storage,
    *,
    enabled: Any = None,
    retention_days: Any = None,
    detailed_updates_enabled: Any = None,
    coordinate_policy: Any = None,
    coordinate_capture_scope: Any = None,
    allow_long_retention: bool = False,
    allow_exact_coordinates: bool = False,
) -> dict:
    maintenance = getattr(storage, "history_maintenance_transaction", None)
    async with (maintenance() if callable(maintenance) else nullcontext()):
        history = normalize_phone_departure_history_schema(storage.data)
        previous = copy.deepcopy(history)
        previous_generation = storage.data.get("_storage_layout", {}).get("history_generation")
        try:
            result = _apply_phone_departure_history_settings(
                history,
                enabled=enabled,
                retention_days=retention_days,
                detailed_updates_enabled=detailed_updates_enabled,
                coordinate_policy=coordinate_policy,
                coordinate_capture_scope=coordinate_capture_scope,
                allow_long_retention=allow_long_retention,
                allow_exact_coordinates=allow_exact_coordinates,
            )
            commit = getattr(storage, "commit_history_mutation", None)
            if callable(commit):
                await commit(
                    changed_domains={"history"},
                    operation="phone_departure_history_settings",
                )
            else:
                if _accepts_keyword(storage.save, "changed_domains"):
                    await storage.save(
                        emit_config_changed=True,
                        changed_domains={"mobile_app", "history"},
                        change_source="phone_departure_history_settings",
                        operation="phone_departure_history_settings",
                    )
                else:
                    await storage.save(emit_config_changed=True)
            return result
        except BaseException:
            if storage.data.get("_storage_layout", {}).get("history_generation") != previous_generation:
                raise
            history.clear()
            history.update(previous)
            raise


def _apply_phone_departure_history_settings(
    history,
    *,
    enabled=None,
    retention_days=None,
    detailed_updates_enabled=None,
    coordinate_policy=None,
    coordinate_capture_scope=None,
    allow_long_retention=False,
    allow_exact_coordinates=False,
):
    if enabled is not None:
        history["enabled"] = bool(enabled)
    if retention_days is not None:
        try:
            parsed = int(retention_days)
        except (TypeError, ValueError) as exc:
            raise ValueError("retention_days_invalid") from exc
        if parsed < MIN_RETENTION_DAYS or parsed > MAX_RETENTION_DAYS:
            raise ValueError("retention_days_out_of_range")
        if parsed > 30 and not allow_long_retention:
            raise ValueError("long_retention_requires_confirmation")
        history["retention_days"] = parsed
    if detailed_updates_enabled is not None:
        history["detailed_updates_enabled"] = bool(detailed_updates_enabled)
    if coordinate_policy is not None:
        policy = str(coordinate_policy or "").strip().lower()
        if policy not in VALID_COORDINATE_POLICIES:
            raise ValueError("coordinate_policy_invalid")
        if policy == "exact" and history.get("coordinate_policy") != "exact" and not allow_exact_coordinates:
            raise ValueError("exact_coordinates_require_confirmation")
        history["coordinate_policy"] = policy
    if coordinate_capture_scope is not None:
        scope = str(coordinate_capture_scope or "").strip().lower()
        if scope not in VALID_COORDINATE_SCOPES:
            raise ValueError("coordinate_capture_scope_invalid")
        history["coordinate_capture_scope"] = scope
    cleanup_phone_departure_history(history)
    return history


async def clear_phone_departure_history(storage) -> None:
    maintenance = getattr(storage, "history_maintenance_transaction", None)
    async with (maintenance() if callable(maintenance) else nullcontext()):
        history = normalize_phone_departure_history_schema(storage.data)
        previous = copy.deepcopy(history)
        previous_generation = storage.data.get("_storage_layout", {}).get("history_generation")
        try:
            history["records"] = []
            history["capacity_warning"] = None
            history["last_cleanup_at"] = _iso_now()
            commit = getattr(storage, "commit_history_mutation", None)
            if callable(commit):
                await commit(
                    changed_domains={"history"},
                    operation="phone_departure_history_clear",
                )
            else:
                await storage.save(emit_config_changed=False)
        except BaseException:
            if storage.data.get("_storage_layout", {}).get("history_generation") != previous_generation:
                raise
            history.clear()
            history.update(previous)
            raise


def _summary(records: list[dict]) -> dict:
    summary = {key: 0 for key in sorted(VALID_OUTCOMES)}
    summary.update({key: 0 for key in sorted(VALID_CATEGORIES)})
    summary["total"] = len(records)
    summary["with_coordinates"] = 0
    for record in records:
        outcome = _outcome(record.get("outcome"))
        category = str(record.get("category") or "system")
        summary[outcome] = summary.get(outcome, 0) + 1
        summary[category] = summary.get(category, 0) + 1
        if record.get("coordinates_available"):
            summary["with_coordinates"] += 1
    return summary


def _profile_options(records: list[dict]) -> list[dict]:
    seen: dict[str, str] = {}
    for record in records:
        pid = str(record.get("profile_id") or "").strip()
        if pid and pid not in seen:
            seen[pid] = str(record.get("profile_name") or pid)
    return [{"id": pid, "name": name} for pid, name in sorted(seen.items(), key=lambda item: item[1].lower())]


def _entity_options(records: list[dict]) -> list[dict]:
    seen: dict[str, str] = {}
    for record in records:
        eid = str(record.get("entity_id") or "").strip()
        if eid and eid not in seen:
            seen[eid] = str(record.get("entity_name") or eid)
    return [{"id": eid, "name": name} for eid, name in sorted(seen.items(), key=lambda item: item[1].lower())]


def _history_timezone(value: str | None):
    try:
        return ZoneInfo(str(value or "UTC"))
    except ZoneInfoNotFoundError:
        return timezone.utc


def _date_bounds(
    value: str | None,
    timezone_name: str = "UTC",
) -> tuple[datetime, datetime] | None:
    text = str(value or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", text):
        return None
    try:
        local_date = datetime.strptime(text, "%Y-%m-%d")
    except ValueError:
        return None
    tzinfo = _history_timezone(timezone_name)
    start = resolve_local_wall_time(
        local_date, tzinfo, ambiguous="earliest", nonexistent="next_valid"
    ).astimezone(timezone.utc)
    end = resolve_local_wall_time(
        local_date + timedelta(days=1),
        tzinfo,
        ambiguous="earliest",
        nonexistent="next_valid",
    ).astimezone(timezone.utc)
    return start, end


def _month_bounds(
    value: str | None,
    timezone_name: str = "UTC",
) -> tuple[datetime, datetime, str]:
    text = str(value or "").strip()
    tzinfo = _history_timezone(timezone_name)
    if not re.fullmatch(r"\d{4}-\d{2}", text):
        local_now = utcnow().astimezone(tzinfo)
        text = f"{local_now.year:04d}-{local_now.month:02d}"
    try:
        local_start = datetime.strptime(text, "%Y-%m")
    except ValueError:
        local_now = utcnow().astimezone(tzinfo)
        local_start = datetime(local_now.year, local_now.month, 1)
    if local_start.month == 12:
        local_end = datetime(local_start.year + 1, 1, 1)
    else:
        local_end = datetime(local_start.year, local_start.month + 1, 1)
    start = resolve_local_wall_time(
        local_start, tzinfo, ambiguous="earliest", nonexistent="next_valid"
    ).astimezone(timezone.utc)
    end = resolve_local_wall_time(
        local_end, tzinfo, ambiguous="earliest", nonexistent="next_valid"
    ).astimezone(timezone.utc)
    return start, end, f"{local_start.year:04d}-{local_start.month:02d}"

async def _save_history_best_effort(storage) -> None:
    marker = getattr(storage, "mark_history_dirty", None)
    if callable(marker):
        marker("phone_departure_history", config=True, feeds={"activity"})
        return
    if not hasattr(storage, "save"):
        return
    try:
        await storage.save(emit_config_changed=False)
    except TypeError:
        await storage.save()
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: phone departure activity history save failed: %s", exc)
