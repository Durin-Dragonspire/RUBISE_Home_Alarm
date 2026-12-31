"""recipe_engine.py — Executes alarm-focused recipes and schedules.

Alarm reactions: fire HA services when the alarm changes state (triggered,
armed, disarmed, etc.).

Action schedules: fire simple Home Assistant actions at configured local
times on selected weekdays, optionally scoped to alarm modes.

Vacation schedules: fire presence-simulation Home Assistant actions at
configured local times on selected weekdays.

Alarm schedules: request arm/disarm actions through the existing alarm entity
pipeline. They never mutate alarm state directly.

Recipes intentionally stay small in scope:
- no condition engine
- no templates
- no branching
- no arbitrary trigger types

Manual test and scheduled execution share the same action execution path.
"""

from __future__ import annotations

import asyncio
import hashlib
import json
import inspect
import logging
import re
import uuid
from copy import deepcopy
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError


ACTION_SERVICE_TIMEOUT_SECONDS = 15.0


def _consume_late_action_result(task: asyncio.Task) -> None:
    if task.cancelled():
        return
    task.exception()

from .duress_sound import (
    AUDIBLE,
    BLOCKED_AUDIT_ACTION,
    classify_action_sound,
    duress_sound_block_active,
    run_may_make_sound,
)
from .external_event_contract import validate_custom_output_event_type

from homeassistant.core import HomeAssistant
from homeassistant.helpers.event import async_track_point_in_time
from homeassistant.util import dt as dt_util
from homeassistant.util.dt import parse_datetime, parse_time

from .time_utils import parse_utc_timestamp, resolve_local_wall_time

_LOGGER = logging.getLogger(__name__)

try:  # Lightweight unit tests may stub only HomeAssistant.
    from homeassistant.core import callback as ha_callback
except ImportError:  # pragma: no cover - exercised by isolated source tests
    def ha_callback(func):
        setattr(func, "_hass_callback", True)
        return func

DAY_IDS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
DAY_INDEX_BY_ID = {day_id: index for index, day_id in enumerate(DAY_IDS)}
ALARM_SCHEDULE_ACTIONS = (
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
    "disarm",
)
RECIPE_OPERATIONAL_STATES = ("active", "suspended", "needs_attention", "invalid")
RECIPE_COLLECTION_LIMIT = 128
RECIPE_ACTION_LIMIT = 32
RECIPE_NAME_LIMIT = 160
RECIPE_EVENT_LIMIT = 128
RECIPE_TIMEZONE_LIMIT = 64
RECIPE_COOLDOWN_LIMIT = 7 * 24 * 60 * 60
RECIPE_APPROVAL_VERSION = 1
RECIPE_MAX_RANDOM_OFFSET_MINUTES = 60
REACTION_MAX_DELAY_SECONDS = 3600
REACTION_MAX_COOLDOWN_SECONDS = 24 * 60 * 60
RECURRENCE_TYPES = ("weekly", "once")
_ENTITY_ID_RE = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
_SERVICE_RE = re.compile(r"^[a-z0-9_]+$")
_EVENT_TYPE_RE = re.compile(r"^[A-Za-z0-9_]+$")
MODE_FILTER_VALUES = (
    "always",
    "disarmed",
    "armed_home",
    "armed_away",
    "armed_night",
    "armed_vacation",
    "armed_custom_bypass",
    "selected",
)
REACTION_SENSOR_ALERT_RULE_LIMIT = 16
REACTION_SENSOR_ALERT_RULE_ID_MAX_LENGTH = 128
ALARM_REACTION_TRIGGER_STATES = frozenset({
    "triggered",
    "armed_home",
    "armed_away",
    "armed_night",
    "armed_vacation",
    "armed_custom_bypass",
    "disarmed",
    "pending",
    "arming",
    "sos_triggered",
    "sos_cleared",
})


def _datetime_is_naive(value: datetime) -> bool:
    tzinfo = getattr(value, "tzinfo", None)
    return tzinfo is None or tzinfo.utcoffset(value) is None


def _timezone_from_name(value: str | None):
    name = str(value or "").strip()
    if not name:
        return None
    try:
        return ZoneInfo(name)
    except ZoneInfoNotFoundError:
        return None


def _stored_bool(source: dict, key: str, *, missing: bool, invalid: bool = False) -> bool:
    """Read persisted booleans without letting strings become truthy.

    Validation still reports malformed records.  Runtime projections use the
    conservative value so corrupt or legacy data cannot enable automation.
    """
    if not isinstance(source, dict) or key not in source:
        return missing
    value = source.get(key)
    return value if isinstance(value, bool) else invalid


def _stored_alias_bool(
    source: dict,
    primary: str,
    alias: str,
    *,
    missing: bool,
    invalid: bool = False,
) -> bool:
    if isinstance(source, dict) and primary in source:
        return _stored_bool(source, primary, missing=missing, invalid=invalid)
    return _stored_bool(source, alias, missing=missing, invalid=invalid)


def alarm_schedule_approval_fingerprint(schedule: dict) -> str:
    """Return a stable fingerprint for every security-relevant schedule field."""
    source = schedule if isinstance(schedule, dict) else {}
    material = {
        "version": RECIPE_APPROVAL_VERSION,
        "action": str(source.get("action") or ""),
        "days": list(source.get("days") or []),
        "time": source.get("time"),
        # Approval covers the wall-clock definition. The timezone source is
        # always Home Assistant and therefore is not a user-editable scope.
        "timezone": "",
        "allow_scheduled_disarm": _stored_bool(
            source, "allow_scheduled_disarm", missing=False, invalid=False
        ),
        "cooldown_seconds": int(source.get("cooldown_seconds", 60) or 0),
        "success_actions": source.get("success_actions") or [],
    }
    # Optional scope is added only when used, so approvals of schedules that
    # do not use it keep their fingerprint.
    recurrence = source.get("recurrence")
    if isinstance(recurrence, dict) and recurrence.get("type") == "once":
        material["recurrence"] = {"type": "once", "date": recurrence.get("date")}
    if _stored_bool(source, "require_nobody_home", missing=False, invalid=False):
        material["require_nobody_home"] = True
    encoded = json.dumps(material, sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()


def build_alarm_schedule_approval(
    schedule: dict,
    *,
    approved_by: str,
    approved_at: str,
) -> dict:
    """Build a non-secret approval bound to exactly one schedule definition."""
    return {
        "version": RECIPE_APPROVAL_VERSION,
        "status": "approved",
        "fingerprint": alarm_schedule_approval_fingerprint(schedule),
        "approved_by": str(approved_by or "").strip(),
        "approved_at": str(approved_at or "").strip(),
        "action": str(schedule.get("action") or ""),
        "revoked_reason": None,
    }


def alarm_schedule_approval_status(schedule: dict) -> tuple[bool, str]:
    approval = schedule.get("authorization") if isinstance(schedule, dict) else None
    if not isinstance(approval, dict):
        return False, "approval_required"
    if approval.get("version") != RECIPE_APPROVAL_VERSION:
        return False, "approval_version_unsupported"
    if str(approval.get("status") or "") != "approved":
        return False, str(approval.get("revoked_reason") or "approval_required")
    if not str(approval.get("approved_by") or "").strip():
        return False, "approval_actor_missing"
    if str(approval.get("action") or "") != str(schedule.get("action") or ""):
        return False, "approval_scope_changed"
    if str(approval.get("fingerprint") or "") != alarm_schedule_approval_fingerprint(schedule):
        return False, "approval_scope_changed"
    return True, "approved"


def _dependency_state(raw: dict, errors: list[str]) -> tuple[str, list[dict]]:
    suspension = raw.get("dependency_suspension") if isinstance(raw, dict) else None
    issues: list[dict] = []
    if isinstance(suspension, dict):
        missing = [
            str(value)
            for value in suspension.get("missing_target_ids", [])
            if str(value or "").strip()
        ]
        issues.append({
            "code": str(suspension.get("reason") or "action_target_removed"),
            "target_ids": missing,
            "recovery_possible": bool(suspension.get("recovery_possible", True)),
        })
        return (
            "suspended"
            if suspension.get("recovery_possible", True)
            else "needs_attention",
            issues,
        )
    if errors:
        return "invalid", [{"code": code} for code in errors]
    return "active", issues


def _attach_operational_contract(schedule: dict, raw: dict, errors: list[str]) -> dict:
    state, issues = _dependency_state(raw, errors)
    schedule["operational_state"] = state
    schedule["dependency_issues"] = issues
    schedule["dependency_suspension"] = (
        deepcopy(raw.get("dependency_suspension"))
        if isinstance(raw.get("dependency_suspension"), dict)
        else None
    )
    try:
        schedule["revision"] = max(1, int(raw.get("revision", 1) or 1))
    except (TypeError, ValueError):
        schedule["revision"] = 1
    return schedule


def _listify_actions(value) -> list[dict]:
    if not value:
        return []
    if isinstance(value, dict):
        value = [value]
    if not isinstance(value, list):
        return []
    return [deepcopy(action) for action in value if isinstance(action, dict)]


def _normalize_day_id(value) -> str | None:
    if isinstance(value, int) and 0 <= value <= 6:
        return DAY_IDS[value]
    raw = str(value or "").strip().lower()
    if not raw:
        return None
    aliases = {
        "monday": "mon",
        "mon": "mon",
        "tuesday": "tue",
        "tue": "tue",
        "wednesday": "wed",
        "wed": "wed",
        "thursday": "thu",
        "thu": "thu",
        "friday": "fri",
        "fri": "fri",
        "saturday": "sat",
        "sat": "sat",
        "sunday": "sun",
        "sun": "sun",
    }
    return aliases.get(raw)


def _normalize_days(value) -> list[str]:
    source = DAY_IDS if value is None else value if isinstance(value, list) else []
    days: list[str] = []
    seen: set[str] = set()
    for item in source:
        day_id = _normalize_day_id(item)
        if day_id and day_id not in seen:
            seen.add(day_id)
            days.append(day_id)
    return days


def _normalize_time_string(value) -> str | None:
    raw = str(value or "").strip()
    if not raw:
        return None
    parsed = parse_time(raw)
    if not parsed:
        return None
    return f"{parsed.hour:02d}:{parsed.minute:02d}"


def _normalize_date_string(value) -> str | None:
    raw = str(value or "").strip()
    if len(raw) != 10:
        return None
    try:
        return date.fromisoformat(raw).isoformat()
    except ValueError:
        return None


def normalize_recurrence(value) -> dict:
    """``{"type": "weekly"}`` (uses ``days``) or ``{"type": "once", "date"}``."""
    if value is None:
        return {"type": "weekly"}
    if not isinstance(value, dict):
        return {"type": "invalid"}
    kind = str(value.get("type") or "weekly").strip().lower()
    if kind == "weekly":
        return {"type": "weekly"}
    if kind == "once":
        day = _normalize_date_string(value.get("date"))
        return {"type": "once", "date": day} if day else {"type": "invalid"}
    return {"type": "invalid"}


def _normalize_skip_next(value) -> dict | None:
    """One skipped occurrence, identified by the local date it starts on."""
    if not isinstance(value, dict):
        return None
    day = _normalize_date_string(value.get("date"))
    return {"date": day} if day else None


def _normalize_date_range(value) -> dict | None:
    """Inclusive local-date range limiting when a schedule may start."""
    if value is None or value == {}:
        return None
    if not isinstance(value, dict):
        return {"start_date": None, "end_date": None, "invalid": True}
    start = _normalize_date_string(value.get("start_date"))
    end = _normalize_date_string(value.get("end_date"))
    if not start or not end or end < start:
        return {"start_date": start, "end_date": end, "invalid": True}
    return {"start_date": start, "end_date": end}


def _normalize_time_window(value) -> dict | None:
    if value is None or value == {}:
        return None
    if not isinstance(value, dict):
        return {"start": None, "end": None, "invalid": True}
    start = _normalize_time_string(value.get("start"))
    end = _normalize_time_string(value.get("end"))
    if not start or not end or start == end:
        return {"start": start, "end": end, "invalid": True}
    return {"start": start, "end": end}


def _bounded_whole_number(raw: dict, key: str, default: int, maximum: int,
                          errors: list[str], code: str) -> int:
    if key not in raw or raw.get(key) is None:
        return default
    value = raw.get(key)
    if isinstance(value, bool) or not isinstance(value, int) or not 0 <= value <= maximum:
        errors.append(code)
        return default
    return value


def _recurrence_errors(recurrence: dict, days: list[str]) -> list[str]:
    if recurrence.get("type") == "invalid":
        return ["invalid_recurrence"]
    if recurrence.get("type") == "weekly" and not days:
        return ["days_required"]
    return []


def recipe_extension_payload(kind: str, normalized: dict) -> dict:
    """Stored form of the optional recipe fields.

    Fields are written only when they differ from the default, so recipes
    that do not use them are stored exactly as before.
    """
    payload: dict = {}
    if normalized.get("completed_at"):
        payload["completed_at"] = str(normalized["completed_at"])
    if normalized.get("started_date"):
        payload["started_date"] = str(normalized["started_date"])
    if kind in {"alarm", "action"}:
        recurrence = normalized.get("recurrence") or {"type": "weekly"}
        if recurrence.get("type") == "once":
            payload["recurrence"] = {"type": "once", "date": recurrence.get("date")}
        if isinstance(normalized.get("skip_next"), dict):
            payload["skip_next"] = {"date": normalized["skip_next"].get("date")}
    if kind == "alarm" and normalized.get("require_nobody_home"):
        payload["require_nobody_home"] = True
    if kind == "vacation":
        date_range = normalized.get("date_range")
        if isinstance(date_range, dict) and not date_range.get("invalid"):
            payload["date_range"] = {
                "start_date": date_range["start_date"],
                "end_date": date_range["end_date"],
            }
        if normalized.get("random_offset_minutes"):
            payload["random_offset_minutes"] = int(normalized["random_offset_minutes"])
    return payload


def _scheduled_status(schedule: dict, errors: list[str], *, ready: str = "scheduled") -> str:
    if not schedule.get("enabled", True):
        return "completed" if schedule.get("completed_at") else "disabled"
    if schedule.get("operational_state") in {"suspended", "needs_attention"}:
        return schedule["operational_state"]
    if errors:
        return "invalid"
    return ready


def _normalize_recipe_action(action: dict) -> dict:
    action_type = str(action.get("type") or "service").strip().lower() or "service"
    if action_type == "event":
        event_data = action.get("event_data") or {}
        if isinstance(event_data, str):
            try:
                event_data = json.loads(event_data)
            except Exception:
                event_data = {}
        if not isinstance(event_data, dict):
            event_data = {}
        return {
            "type": "event",
            "event_type": str(action.get("event_type") or "").strip(),
            "event_data": event_data,
            "advanced_manual": bool(action.get("advanced_manual", True)),
            "risk_acknowledged": bool(action.get("risk_acknowledged", False)),
        }

    entity_id = str(action.get("entity_id") or "").strip()
    domain = str(action.get("domain") or "").strip()
    service = str(action.get("service") or "").strip()
    if not domain and "." in entity_id:
        domain = entity_id.split(".", 1)[0]
    if "." in service and not domain:
        domain, service = service.split(".", 1)
    params = action.get("params")
    if params is None:
        params = action.get("service_data")
    if not isinstance(params, dict):
        params = {}

    return {
        "type": "service",
        "target_id": str(action.get("target_id") or "").strip(),
        "capability_id": str(action.get("capability_id") or action.get("action_id") or "").strip(),
        "entity_id": entity_id,
        "domain": domain,
        "service": service,
        "params": deepcopy(params),
        "advanced_manual": bool(action.get("advanced_manual", False)),
        "risk_acknowledged": bool(action.get("risk_acknowledged", False)),
    }


def validate_json_payload(value) -> dict:
    """Return a JSON object from a text/object payload or raise ValueError."""
    if value in (None, ""):
        return {}
    if isinstance(value, str):
        try:
            parsed = json.loads(value)
        except Exception as exc:
            raise ValueError("invalid_json_payload") from exc
    else:
        parsed = deepcopy(value)
    if not isinstance(parsed, dict):
        raise ValueError("json_payload_must_be_object")
    return parsed


def validate_recipe_action(action: dict) -> dict:
    """Normalize and validate a single recipe action."""
    if not isinstance(action, dict):
        raise ValueError("invalid_action")
    for field in ("advanced_manual", "risk_acknowledged"):
        if field in action and not isinstance(action.get(field), bool):
            raise ValueError(f"{field}_must_be_boolean")
    for field in ("params", "service_data"):
        if (
            field in action
            and action.get(field) is not None
            and not isinstance(action.get(field), dict)
        ):
            raise ValueError("invalid_action_parameters")
    action_type = str(action.get("type") or "service").strip().lower() or "service"
    if action_type == "event":
        event_type = str(action.get("event_type") or "").strip()
        if not event_type or len(event_type) > RECIPE_EVENT_LIMIT or not _EVENT_TYPE_RE.fullmatch(event_type):
            raise ValueError("missing_event_type")
        validate_custom_output_event_type(event_type)
        event_data = validate_json_payload(action.get("event_data"))
        if len(json.dumps(event_data, separators=(",", ":"))) > 16384:
            raise ValueError("action_payload_too_large")
        normalized_event = {
            "type": "event",
            "event_type": event_type,
            "event_data": event_data,
            "advanced_manual": bool(action.get("advanced_manual", True)),
            "risk_acknowledged": bool(action.get("risk_acknowledged", False)),
        }
        if normalized_event["advanced_manual"] and not normalized_event["risk_acknowledged"]:
            raise ValueError("manual_action_acknowledgement_required")
        return normalized_event

    normalized = _normalize_recipe_action(action)
    if (
        not _ENTITY_ID_RE.fullmatch(normalized.get("entity_id") or "")
        or not _SERVICE_RE.fullmatch(normalized.get("domain") or "")
        or not _SERVICE_RE.fullmatch(normalized.get("service") or "")
    ):
        raise ValueError("invalid_service_action")
    if len(json.dumps(normalized.get("params") or {}, separators=(",", ":"))) > 16384:
        raise ValueError("action_payload_too_large")
    if normalized.get("advanced_manual") and not normalized.get("risk_acknowledged"):
        raise ValueError("manual_action_acknowledgement_required")
    return normalized


def _normalize_recipe_actions(value) -> list[dict]:
    actions = _listify_actions(value)
    if len(actions) > RECIPE_ACTION_LIMIT:
        raise ValueError("too_many_actions")
    return [validate_recipe_action(action) for action in actions]


def _inspect_recipe_actions(value) -> tuple[list[dict], list[str]]:
    """Project stored actions without changing invalid legacy semantics."""
    actions = _listify_actions(value)
    errors: list[str] = []
    if isinstance(value, list) and len(value) > RECIPE_ACTION_LIMIT:
        errors.append("too_many_actions")
        actions = actions[:RECIPE_ACTION_LIMIT]
    projected: list[dict] = []
    for action in actions:
        try:
            projected.append(validate_recipe_action(action))
        except ValueError as exc:
            errors.append(str(exc))
            projected.append(_normalize_recipe_action(action))
    return projected, list(dict.fromkeys(errors))


def _validate_action_sources(raw: dict, *keys: str) -> None:
    value = _first_present_value(raw, *keys)
    if any(key in raw for key in keys):
        _normalize_recipe_actions(value)


def _first_present_value(raw: dict, *keys: str):
    """Return the first explicitly present field, including falsey values.

    Canonical recipe fields must win over legacy aliases even when the user
    intentionally clears them. Truthiness-based fallbacks can otherwise
    resurrect stale legacy actions or schedule times.
    """
    for key in keys:
        if key in raw:
            return raw.get(key)
    return None


def _schedule_shape_errors(
    raw: dict,
    *,
    boolean_fields: tuple[str, ...] = (),
    time_fields: tuple[str, ...] = (),
    validate_cooldown: bool = False,
) -> list[str]:
    """Return fail-closed errors for fields normalization must not coerce."""
    if not isinstance(raw, dict):
        return ["invalid_schedule"]
    errors: list[str] = []
    for field in ("name", "label"):
        if field in raw and raw.get(field) is not None and not isinstance(raw.get(field), str):
            errors.append("invalid_name")
            break
    for field in boolean_fields:
        if field in raw and not isinstance(raw.get(field), bool):
            errors.append(f"{field}_must_be_boolean")
    for field in time_fields:
        if field in raw and raw.get(field) is not None and not isinstance(raw.get(field), str):
            errors.append(f"invalid_{field}")
    days_source = _first_present_value(raw, "days", "days_of_week")
    if any(field in raw for field in ("days", "days_of_week")):
        if not isinstance(days_source, list) or any(
            _normalize_day_id(item) is None for item in days_source
        ):
            errors.append("invalid_days")
    if validate_cooldown and "cooldown_seconds" in raw:
        cooldown = raw.get("cooldown_seconds")
        if (
            isinstance(cooldown, bool)
            or not isinstance(cooldown, int)
            or cooldown < 0
            or cooldown > RECIPE_COOLDOWN_LIMIT
        ):
            errors.append("invalid_cooldown_seconds")
    return list(dict.fromkeys(errors))


def _build_off_actions(on_actions: list[dict]) -> list[dict]:
    """Derive off actions from on actions for vacation schedule end-time runs."""
    off_actions: list[dict] = []
    for action in on_actions:
        normalized = _normalize_recipe_action(action)
        action_type = normalized.get("type", "service")
        if action_type == "event":
            off_actions.append(normalized)
            continue
        service = normalized.get("service", "")
        if service == "turn_on":
            off_actions.append({**normalized, "service": "turn_off", "params": {}})
        elif service == "media_play":
            off_actions.append({**normalized, "service": "media_pause"})
        else:
            off_actions.append(normalized)
    return off_actions


def build_recipe_end_actions(start_actions: list[dict]) -> list[dict]:
    """Return a validated, explicit end phase for a start action list."""
    return _build_off_actions(_normalize_recipe_actions(start_actions))


def normalize_vacation_schedule(raw: dict) -> dict:
    """Return the canonical internal vacation schedule shape.

    Compatibility inputs:
    - name or label
    - start_time or on_time
    - end_time or off_time
    - days or days_of_week
    - start_actions/on_actions/actions/start_action
    - end_actions/off_actions/end_action
    - manual_on or manual_active
    """
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    schedule_id = str(raw.get("id") or raw.get("schedule_id") or "").strip()
    if not schedule_id:
        schedule_id = f"schedule_{uuid.uuid4().hex[:8]}"

    name_source = _first_present_value(raw, "name", "label")
    name = str(name_source or "").strip()
    if name_source is None:
        name = f"Schedule {schedule_id[-4:]}"

    start_actions = _listify_actions(
        _first_present_value(
            raw, "start_actions", "on_actions", "actions", "start_action"
        )
    )
    start_actions, start_action_errors = _inspect_recipe_actions(start_actions)

    end_actions = _listify_actions(
        _first_present_value(raw, "end_actions", "off_actions", "end_action")
    )
    end_actions, end_action_errors = _inspect_recipe_actions(end_actions)

    start_time = _normalize_time_string(
        _first_present_value(raw, "start_time", "on_time")
    )
    end_time = _normalize_time_string(
        _first_present_value(raw, "end_time", "off_time")
    )
    end_actions_explicit = any(
        key in raw for key in ("end_actions", "off_actions", "end_action")
    )
    if end_time and not end_actions_explicit and start_actions:
        end_actions = _build_off_actions(start_actions)

    manual_on = _stored_alias_bool(
        raw, "manual_on", "manual_active", missing=False, invalid=False
    )
    extension_errors: list[str] = []
    date_range = _normalize_date_range(raw.get("date_range"))
    if isinstance(date_range, dict) and date_range.get("invalid"):
        extension_errors.append("invalid_date_range")
    random_offset = _bounded_whole_number(
        raw, "random_offset_minutes", 0, RECIPE_MAX_RANDOM_OFFSET_MINUTES,
        extension_errors, "invalid_random_offset",
    )
    only_when_armed_vacation = _stored_bool(
        raw, "only_when_armed_vacation", missing=False, invalid=False
    )
    enabled = _stored_bool(raw, "enabled", missing=True, invalid=False)
    days = _normalize_days(raw.get("days", raw.get("days_of_week", list(range(7)))))

    normalized = {
        "id": schedule_id,
        "name": name,
        "label": name,
        "enabled": enabled,
        "manual_on": manual_on,
        "manual_active": manual_on,
        "only_when_armed_vacation": only_when_armed_vacation,
        "days": days,
        "days_of_week": [DAY_INDEX_BY_ID[day_id] for day_id in days],
        "start_time": start_time,
        "on_time": f"{start_time}:00" if start_time else None,
        "end_time": end_time,
        "off_time": f"{end_time}:00" if end_time else None,
        "mode": "vacation",
        "date_range": date_range,
        "random_offset_minutes": random_offset,
        "completed_at": raw.get("completed_at") or None,
        "start_actions": start_actions,
        "on_actions": deepcopy(start_actions),
        "actions": deepcopy(start_actions),
        "end_actions": end_actions,
        "off_actions": deepcopy(end_actions),
        "end_actions_origin": str(
            raw.get("end_actions_origin")
            or ("custom" if end_actions_explicit else "legacy_generated")
        ),
        "last_run_at": raw.get("last_run_at"),
        # Occurrence whose start actions ran and whose end is still due.
        "started_date": raw.get("started_date") or None,
        "last_result": deepcopy(raw.get("last_result")),
        "next_run_at": None,
        "scheduler_status": None,
        "validation_errors": [],
        "_normalization_errors": start_action_errors + end_action_errors + extension_errors,
    }
    return _attach_operational_contract(normalized, raw, [])


def inspect_vacation_schedule(raw: dict) -> dict:
    """Normalize a vacation schedule and attach validation metadata."""
    schedule = normalize_vacation_schedule(raw)
    errors: list[str] = list(schedule.pop("_normalization_errors", []))
    errors.extend(_schedule_shape_errors(
        raw,
        boolean_fields=(
            "enabled", "manual_on", "manual_active", "only_when_armed_vacation",
        ),
        time_fields=("start_time", "on_time", "end_time", "off_time"),
    ))
    if not schedule.get("name") or len(schedule.get("name", "")) > RECIPE_NAME_LIMIT:
        errors.append("invalid_name")
    if not schedule.get("days"):
        errors.append("days_required")
    if not schedule.get("start_time"):
        errors.append("invalid_start_time")

    start_actions = schedule.get("start_actions", [])
    end_actions = schedule.get("end_actions", [])
    if not start_actions and not end_actions:
        errors.append("action_required")

    for action in start_actions + end_actions:
        if action.get("type") == "event":
            if not action.get("event_type"):
                errors.append("invalid_event_action")
                break
            continue
        if not action.get("entity_id") or not action.get("domain") or not action.get("service"):
            errors.append("invalid_service_action")
            break

    if schedule.get("end_time") and not end_actions:
        errors.append("no_end_action")

    schedule["validation_errors"] = errors
    _attach_operational_contract(schedule, raw if isinstance(raw, dict) else {}, errors)
    status = _scheduled_status(schedule, errors)
    if status == "scheduled" and not start_actions and not end_actions:
        status = "no_action"
    schedule["scheduler_status"] = status
    return schedule


def validate_vacation_schedule(raw: dict) -> dict:
    if isinstance(raw, dict):
        _validate_action_sources(raw, "start_actions", "on_actions", "actions", "start_action", "end_actions", "off_actions", "end_action")
    schedule = inspect_vacation_schedule(raw)
    errors = schedule.get("validation_errors") or []
    if errors:
        raise ValueError(errors[0])
    return schedule


def _normalize_mode_filter(value) -> dict:
    if isinstance(value, dict):
        mode = str(value.get("mode") or value.get("type") or "always").strip()
        modes = value.get("modes") if isinstance(value.get("modes"), list) else []
    elif isinstance(value, list):
        mode = "selected"
        modes = value
    else:
        raw = str("always" if value is None else value).strip()
        mode = raw
        modes = []
    if mode not in MODE_FILTER_VALUES:
        return {"mode": "invalid", "modes": []}
    normalized_modes: list[str] = []
    seen: set[str] = set()
    for item in modes:
        item = str(item or "").strip()
        if item in MODE_FILTER_VALUES and item not in {"always", "selected"} and item not in seen:
            seen.add(item)
            normalized_modes.append(item)
    if mode == "selected" and not normalized_modes:
        return {"mode": "invalid", "modes": []}
    return {"mode": mode, "modes": normalized_modes}


def _mode_filter_allows(mode_filter: dict, alarm_mode: str | None) -> bool:
    mode = str((mode_filter or {}).get("mode") or "always").strip()
    if mode == "always":
        return True
    current = str(alarm_mode or "").strip()
    if mode == "selected":
        return current in set(mode_filter.get("modes") or [])
    if mode not in MODE_FILTER_VALUES:
        return False
    return current == mode


def normalize_action_schedule(raw: dict) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    schedule_id = str(raw.get("id") or raw.get("schedule_id") or "").strip()
    if not schedule_id:
        schedule_id = f"action_schedule_{uuid.uuid4().hex[:8]}"

    name_source = _first_present_value(raw, "name", "label")
    name = str(name_source or "").strip()
    if name_source is None:
        name = f"Action schedule {schedule_id[-4:]}"

    start_action_source = _first_present_value(
        raw, "start_actions", "on_actions", "actions", "start_action"
    )
    start_actions, start_action_errors = _inspect_recipe_actions(start_action_source)
    end_action_source = _first_present_value(
        raw, "end_actions", "off_actions", "end_action"
    )
    end_actions, end_action_errors = _inspect_recipe_actions(end_action_source)
    start_time = _normalize_time_string(
        _first_present_value(raw, "start_time", "on_time")
    )
    end_time = _normalize_time_string(
        _first_present_value(raw, "end_time", "off_time")
    )
    end_actions_explicit = any(
        key in raw for key in ("end_actions", "off_actions", "end_action")
    )
    if end_time and not end_actions_explicit and start_actions:
        end_actions = _build_off_actions(start_actions)

    normalized = {
        "id": schedule_id,
        "name": name,
        "label": name,
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "days": _normalize_days(raw.get("days", raw.get("days_of_week", list(range(7))))),
        "recurrence": normalize_recurrence(raw.get("recurrence")),
        "skip_next": _normalize_skip_next(raw.get("skip_next")),
        "completed_at": raw.get("completed_at") or None,
        "start_time": start_time,
        "end_time": end_time,
        "mode_filter": _normalize_mode_filter(raw.get("mode_filter", raw.get("active_modes", "always"))),
        "start_actions": start_actions,
        "on_actions": deepcopy(start_actions),
        "actions": deepcopy(start_actions),
        "end_actions": end_actions,
        "off_actions": deepcopy(end_actions),
        "end_actions_origin": str(
            raw.get("end_actions_origin")
            or ("custom" if end_actions_explicit else "legacy_generated")
        ),
        "last_run_at": raw.get("last_run_at"),
        # Occurrence whose start actions ran and whose end is still due.
        "started_date": raw.get("started_date") or None,
        "last_result": deepcopy(raw.get("last_result")),
        "next_run_at": None,
        "scheduler_status": None,
        "validation_errors": [],
        "_normalization_errors": start_action_errors + end_action_errors,
    }
    return _attach_operational_contract(normalized, raw, [])


def inspect_action_schedule(raw: dict) -> dict:
    schedule = normalize_action_schedule(raw)
    errors: list[str] = list(schedule.pop("_normalization_errors", []))
    errors.extend(_schedule_shape_errors(
        raw,
        boolean_fields=("enabled",),
        time_fields=("start_time", "on_time", "end_time", "off_time"),
    ))
    if not schedule.get("name") or len(schedule.get("name", "")) > RECIPE_NAME_LIMIT:
        errors.append("invalid_name")
    errors.extend(_recurrence_errors(schedule["recurrence"], schedule.get("days") or []))
    if not schedule.get("start_time"):
        errors.append("invalid_start_time")
    if not schedule.get("start_actions") and not schedule.get("end_actions"):
        errors.append("action_required")
    if schedule.get("mode_filter", {}).get("mode") not in MODE_FILTER_VALUES:
        errors.append("invalid_mode_filter")
    for action in schedule.get("start_actions", []) + schedule.get("end_actions", []):
        try:
            validate_recipe_action(action)
        except ValueError as exc:
            errors.append(str(exc))
            break
    schedule["validation_errors"] = errors
    _attach_operational_contract(schedule, raw if isinstance(raw, dict) else {}, errors)
    schedule["scheduler_status"] = _scheduled_status(schedule, errors)
    return schedule


def validate_action_schedule(raw: dict) -> dict:
    if isinstance(raw, dict):
        _validate_action_sources(raw, "start_actions", "on_actions", "actions", "start_action", "end_actions", "off_actions", "end_action")
    schedule = inspect_action_schedule(raw)
    errors = schedule.get("validation_errors") or []
    if errors:
        raise ValueError(errors[0])
    return schedule


def normalize_alarm_schedule(raw: dict) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    schedule_id = str(raw.get("id") or raw.get("schedule_id") or "").strip()
    if not schedule_id:
        schedule_id = f"alarm_schedule_{uuid.uuid4().hex[:8]}"

    name_source = _first_present_value(raw, "name", "label")
    name = str(name_source or "").strip()
    if name_source is None:
        name = f"Alarm schedule {schedule_id[-4:]}"

    action = str(raw.get("action") or "").strip()

    success_actions, success_action_errors = _inspect_recipe_actions(
        _first_present_value(
            raw, "success_actions", "actions_after_success", "actions"
        )
    )

    try:
        cooldown_seconds = int(raw.get("cooldown_seconds", 60) or 0)
    except (TypeError, ValueError):
        cooldown_seconds = 60

    normalized = {
        "id": schedule_id,
        "name": name,
        "label": name,
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "action": action,
        "days": _normalize_days(raw.get("days", raw.get("days_of_week", list(range(7))))),
        "recurrence": normalize_recurrence(raw.get("recurrence")),
        "skip_next": _normalize_skip_next(raw.get("skip_next")),
        "require_nobody_home": _stored_bool(
            raw, "require_nobody_home", missing=False, invalid=False
        ),
        "completed_at": raw.get("completed_at") or None,
        "time": _normalize_time_string(raw.get("time")),
        # Wall-clock schedules always follow Home Assistant's current timezone.
        # Keeping this blank makes runtime timezone changes take effect without
        # rewriting every recipe.
        "timezone": "",
        "authorization": deepcopy(raw.get("authorization")) if isinstance(raw.get("authorization"), dict) else None,
        "allow_scheduled_disarm": _stored_bool(
            raw, "allow_scheduled_disarm", missing=False, invalid=False
        ),
        "cooldown_seconds": max(0, cooldown_seconds),
        "success_actions": success_actions,
        "last_run_at": raw.get("last_run_at"),
        "last_result": deepcopy(raw.get("last_result")),
        "next_run_at": None,
        "scheduler_status": None,
        "validation_errors": [],
        "_normalization_errors": success_action_errors,
    }
    return _attach_operational_contract(normalized, raw, [])


def inspect_alarm_schedule(raw: dict) -> dict:
    schedule = normalize_alarm_schedule(raw)
    errors: list[str] = list(schedule.pop("_normalization_errors", []))
    errors.extend(_schedule_shape_errors(
        raw,
        boolean_fields=("enabled", "allow_scheduled_disarm", "require_nobody_home"),
        time_fields=("time",),
        validate_cooldown=True,
    ))
    if not schedule.get("name") or len(schedule.get("name", "")) > RECIPE_NAME_LIMIT:
        errors.append("invalid_name")
    if schedule.get("action") not in ALARM_SCHEDULE_ACTIONS:
        errors.append("invalid_alarm_action")
    errors.extend(_recurrence_errors(schedule["recurrence"], schedule.get("days") or []))
    if schedule.get("require_nobody_home") and schedule.get("action") == "disarm":
        errors.append("nobody_home_requires_arm")
    if not schedule.get("time"):
        errors.append("invalid_time")
    if schedule.get("action") == "disarm" and not schedule.get("allow_scheduled_disarm"):
        errors.append("scheduled_disarm_not_allowed")
    for action in schedule.get("success_actions", []):
        try:
            validate_recipe_action(action)
        except ValueError as exc:
            errors.append(str(exc))
            break
    schedule["validation_errors"] = errors
    approved, approval_reason = alarm_schedule_approval_status(schedule)
    schedule["authorization_status"] = "approved" if approved else "required"
    schedule["authorization_reason"] = approval_reason
    _attach_operational_contract(schedule, raw if isinstance(raw, dict) else {}, errors)
    if not approved and not errors and schedule.get("operational_state") == "active":
        schedule["operational_state"] = "needs_attention"
        schedule["dependency_issues"] = [{"code": approval_reason}]
    schedule["scheduler_status"] = _scheduled_status(schedule, errors)
    return schedule


def validate_alarm_schedule(raw: dict) -> dict:
    if isinstance(raw, dict):
        _validate_action_sources(raw, "success_actions", "actions_after_success", "actions")
    schedule = inspect_alarm_schedule(raw)
    errors = schedule.get("validation_errors") or []
    if errors:
        raise ValueError(errors[0])
    return schedule


_RECIPE_ACTION_FIELDS = {
    "alarm_reactions": ("actions",),
    "action_schedules": ("start_actions", "end_actions"),
    "vacation_schedules": ("start_actions", "end_actions"),
    "alarm_schedules": ("success_actions",),
    "action_tags": ("actions", "second_actions"),
}


def _recipe_action_fingerprint(record: dict, fields: tuple[str, ...]) -> str:
    payload = {
        "id": str(record.get("id") or ""),
        "actions": {
            field: record.get(field) or []
            for field in fields
        },
    }
    return hashlib.sha256(
        json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    ).hexdigest()[:20]


def _recipe_action_dependencies(
    record: dict,
    fields: tuple[str, ...],
    *,
    target_ids: set[str] | None = None,
    entity_ids: set[str] | None = None,
) -> tuple[set[str], set[str]]:
    matched_targets: set[str] = set()
    matched_entities: set[str] = set()
    wanted_targets = {str(value) for value in (target_ids or set()) if str(value)}
    wanted_entities = {str(value) for value in (entity_ids or set()) if str(value)}
    for field in fields:
        actions = record.get(field, []) if isinstance(record, dict) else []
        if not isinstance(actions, list):
            continue
        for action in actions:
            if not isinstance(action, dict) or str(action.get("type") or "service") == "event":
                continue
            target_id = str(action.get("target_id") or "").strip()
            entity_id = str(action.get("entity_id") or "").strip()
            if target_id and target_id in wanted_targets:
                matched_targets.add(target_id)
            if entity_id and entity_id in wanted_entities:
                matched_entities.add(entity_id)
    return matched_targets, matched_entities


def suspend_recipe_dependencies(
    data: dict,
    *,
    target_ids: set[str] | None = None,
    entity_ids: set[str] | None = None,
    now: str,
    reason: str = "action_target_removed",
) -> dict:
    """Suspend recipes that reference an excluded action target."""
    recipes = data.setdefault("sensor_manager", {}).setdefault("recipes", {})
    changed: list[dict] = []
    for collection, fields in _RECIPE_ACTION_FIELDS.items():
        records = recipes.get(collection, [])
        if not isinstance(records, list):
            continue
        for record in records:
            if not isinstance(record, dict):
                continue
            matched_targets, matched_entities = _recipe_action_dependencies(
                record,
                fields,
                target_ids=target_ids,
                entity_ids=entity_ids,
            )
            if not matched_targets and not matched_entities:
                continue
            existing = record.get("dependency_suspension")
            existing_targets = set(existing.get("missing_target_ids", [])) if isinstance(existing, dict) else set()
            existing_entities = set(existing.get("missing_entity_ids", [])) if isinstance(existing, dict) else set()
            fingerprint = _recipe_action_fingerprint(record, fields)
            record["dependency_suspension"] = {
                "version": 1,
                "reason": str(reason or "action_target_removed"),
                "since": str((existing or {}).get("since") or now),
                "missing_target_ids": sorted(existing_targets | matched_targets),
                "missing_entity_ids": sorted(existing_entities | matched_entities),
                "expected_action_fingerprint": str(
                    (existing or {}).get("expected_action_fingerprint") or fingerprint
                ),
                "recovery_possible": bool((existing or {}).get("recovery_possible", True)),
                "requires_manual_retarget": bool((existing or {}).get("requires_manual_retarget", False)),
            }
            changed.append({"collection": collection, "id": record.get("id")})
    return {"suspended": len(changed), "recipes": changed}


def reconcile_recipe_dependencies(
    data: dict,
    *,
    restored_target_ids: set[str] | None = None,
    restored_entity_ids: set[str] | None = None,
    purged_target_ids: set[str] | None = None,
    purged_entity_ids: set[str] | None = None,
) -> dict:
    """Recover unchanged recipes or convert purged dependencies to attention."""
    recipes = data.setdefault("sensor_manager", {}).setdefault("recipes", {})
    restored_targets = {str(value) for value in (restored_target_ids or set()) if str(value)}
    restored_entities = {str(value) for value in (restored_entity_ids or set()) if str(value)}
    purged_targets = {str(value) for value in (purged_target_ids or set()) if str(value)}
    purged_entities = {str(value) for value in (purged_entity_ids or set()) if str(value)}
    recovered: list[dict] = []
    attention: list[dict] = []
    for collection, fields in _RECIPE_ACTION_FIELDS.items():
        for record in recipes.get(collection, []) if isinstance(recipes.get(collection), list) else []:
            if not isinstance(record, dict) or not isinstance(record.get("dependency_suspension"), dict):
                continue
            suspension = record["dependency_suspension"]
            missing_targets = set(str(value) for value in suspension.get("missing_target_ids", []))
            missing_entities = set(str(value) for value in suspension.get("missing_entity_ids", []))
            if missing_targets & purged_targets or missing_entities & purged_entities:
                suspension["recovery_possible"] = False
                suspension["requires_manual_retarget"] = True
                suspension["reason"] = "action_target_purged"
                attention.append({"collection": collection, "id": record.get("id")})
                continue
            missing_targets -= restored_targets
            missing_entities -= restored_entities
            suspension["missing_target_ids"] = sorted(missing_targets)
            suspension["missing_entity_ids"] = sorted(missing_entities)
            if missing_targets or missing_entities:
                continue
            expected = str(suspension.get("expected_action_fingerprint") or "")
            if expected and expected != _recipe_action_fingerprint(record, fields):
                suspension["recovery_possible"] = False
                suspension["requires_manual_retarget"] = True
                suspension["reason"] = "recipe_changed_while_suspended"
                attention.append({"collection": collection, "id": record.get("id")})
                continue
            record.pop("dependency_suspension", None)
            recovered.append({"collection": collection, "id": record.get("id")})
    return {
        "recovered": len(recovered),
        "needs_attention": len(attention),
        "recipes": recovered + attention,
    }


def _normalize_sensor_alert_rule_ids(value) -> tuple[list[str], str | None]:
    """Sensor Alert rules that start a reaction; unknown IDs are kept."""
    if value is None:
        return [], None
    if not isinstance(value, list) or any(
        not isinstance(item, str) or not item.strip() or len(item.strip()) > REACTION_SENSOR_ALERT_RULE_ID_MAX_LENGTH
        for item in value
    ):
        return [], "invalid_sensor_alert_rule_ids"
    rule_ids = list(dict.fromkeys(item.strip() for item in value))
    if len(rule_ids) > REACTION_SENSOR_ALERT_RULE_LIMIT:
        return [], "too_many_sensor_alert_rules"
    return rule_ids, None


def project_alarm_reaction(raw: dict) -> dict:
    record = deepcopy(raw) if isinstance(raw, dict) else {}
    errors: list[str] = []
    if not str(record.get("id") or "").strip():
        errors.append("id_required")
    if not str(record.get("label") or "").strip() or len(str(record.get("label") or "")) > RECIPE_NAME_LIMIT:
        errors.append("invalid_name")
    triggers = record.get("trigger_states")
    if triggers is None:
        triggers = []
    trigger_error = None
    if not isinstance(triggers, list):
        trigger_error = "trigger_states_required"
    elif any(str(trigger) not in ALARM_REACTION_TRIGGER_STATES for trigger in triggers):
        trigger_error = "invalid_trigger_state"
    else:
        record["trigger_states"] = list(dict.fromkeys(str(trigger) for trigger in triggers))
    rule_ids, rule_error = _normalize_sensor_alert_rule_ids(record.get("sensor_alert_rule_ids"))
    record["sensor_alert_rule_ids"] = rule_ids
    errors.extend(error for error in (trigger_error, rule_error) if error)
    if not trigger_error and not rule_error and not record["trigger_states"] and not rule_ids:
        # A reaction needs an alarm state, a Sensor Alert rule, or both.
        errors.append("trigger_states_required")
    actions = record.get("actions")
    if actions is None and record.get("action") is not None:
        actions = [record.get("action")]
    normalized_actions, action_errors = _inspect_recipe_actions(actions)
    errors.extend(action_errors)
    record["actions"] = normalized_actions
    record.pop("action", None)
    if "enabled" in record and not isinstance(record.get("enabled"), bool):
        errors.append("enabled_must_be_boolean")
    record["enabled"] = record.get("enabled", True) is not False
    if "run_once" in record and not isinstance(record.get("run_once"), bool):
        errors.append("run_once_must_be_boolean")
    record["run_once"] = record.get("run_once") is True
    record["cooldown_seconds"] = _bounded_whole_number(
        record, "cooldown_seconds", 0, REACTION_MAX_COOLDOWN_SECONDS, errors, "invalid_cooldown_seconds",
    )
    record["delay_seconds"] = _bounded_whole_number(
        record, "delay_seconds", 0, REACTION_MAX_DELAY_SECONDS, errors, "invalid_delay_seconds",
    )
    if "days" in record:
        days_source = record.get("days")
        if not isinstance(days_source, list) or any(_normalize_day_id(item) is None for item in days_source):
            errors.append("invalid_days")
        days = _normalize_days(days_source if isinstance(days_source, list) else [])
        if not days:
            errors.append("days_required")
        record["days"] = days
    else:
        record["days"] = list(DAY_IDS)
    window = _normalize_time_window(record.get("time_window"))
    if isinstance(window, dict) and window.get("invalid"):
        errors.append("invalid_time_window")
    record["time_window"] = window
    mode_filter = _normalize_mode_filter(record.get("mode_filter", "always"))
    if mode_filter.get("mode") not in MODE_FILTER_VALUES:
        errors.append("invalid_mode_filter")
    record["mode_filter"] = mode_filter
    record["last_run_at"] = record.get("last_run_at") or None
    record["last_result"] = deepcopy(record.get("last_result")) if isinstance(record.get("last_result"), dict) else None
    record["completed_at"] = record.get("completed_at") or None
    record["validation_errors"] = errors
    _attach_operational_contract(record, raw if isinstance(raw, dict) else {}, errors)
    record["status"] = (
        "completed" if not record["enabled"] and record["completed_at"]
        else "disabled" if not record["enabled"]
        else record["operational_state"] if record["operational_state"] in {"suspended", "needs_attention"}
        else "invalid" if errors
        else "ready"
    )
    return record


def alarm_reaction_storage_payload(projected: dict) -> dict:
    """Stored alarm reaction; optional fields only when they are used."""
    payload = {
        "id": projected["id"],
        "label": str(projected.get("label") or "")[:160],
        "enabled": bool(projected.get("enabled", True)),
        "trigger_states": list(projected.get("trigger_states") or []),
        "actions": deepcopy(projected.get("actions") or []),
        "revision": max(1, int(projected.get("revision", 1) or 1)),
    }
    if projected.get("sensor_alert_rule_ids"):
        payload["sensor_alert_rule_ids"] = list(projected["sensor_alert_rule_ids"])
    if projected.get("run_once"):
        payload["run_once"] = True
    for key in ("cooldown_seconds", "delay_seconds"):
        if projected.get(key):
            payload[key] = int(projected[key])
    days = list(projected.get("days") or DAY_IDS)
    if days != list(DAY_IDS):
        payload["days"] = days
    window = projected.get("time_window")
    if isinstance(window, dict) and not window.get("invalid"):
        payload["time_window"] = {"start": window["start"], "end": window["end"]}
    mode_filter = projected.get("mode_filter") or {"mode": "always", "modes": []}
    if mode_filter.get("mode") != "always":
        payload["mode_filter"] = deepcopy(mode_filter)
    for key in ("last_run_at", "completed_at"):
        if projected.get(key):
            payload[key] = projected[key]
    if isinstance(projected.get("last_result"), dict):
        payload["last_result"] = deepcopy(projected["last_result"])
    if isinstance(projected.get("dependency_suspension"), dict):
        payload["dependency_suspension"] = deepcopy(projected["dependency_suspension"])
    return payload


def recipe_action_preflight(
    hass: object, data: dict, action: dict, *, registry: dict | None = None,
) -> tuple[dict | None, dict | None]:
    """Run every check an action must pass before it is sent.

    Returns ``(normalized, failure)``. ``failure`` is the result the executor
    reports when the action is refused, or ``None`` when it can run. The
    executor and the Recipes readiness projection share this, so a recipe is
    only shown as ready when its actions would really be sent.
    """
    try:
        normalized = validate_recipe_action(action)
    except ValueError as exc:
        return None, {"ok": False, "error": str(exc), "type": "invalid"}
    action_type = normalized.get("type", "service")

    if action_type == "event":
        if not normalized.get("event_type", ""):
            return normalized, {"ok": False, "type": "event", "error": "missing_event_type"}
        return normalized, None

    domain = normalized.get("domain")
    service = normalized.get("service")
    entity_id = normalized.get("entity_id")
    if not domain or not service or not entity_id:
        return normalized, {"ok": False, "type": "service", "error": "incomplete_action"}

    from .device_capabilities import entity_discovery_is_excluded
    if entity_discovery_is_excluded(
        data,
        "action_target",
        entity_id,
    ):
        return normalized, {
            "ok": False,
            "type": "service",
            "error": "action_target_excluded",
            "target": entity_id,
        }

    if normalized.get("advanced_manual"):
        if not normalized.get("risk_acknowledged"):
            return normalized, {
                "ok": False,
                "type": "service",
                "error": "manual_action_acknowledgement_required",
                "target": entity_id,
            }
    else:
        from .device_capabilities import (  # local import avoids a module cycle
            build_device_capability_registry,
            validate_action_target,
        )
        if registry is None:
            registry = build_device_capability_registry(hass, data)
        candidates = [
            item
            for item in registry.get("registered_targets", [])
            if (
                str(item.get("id") or "") == str(normalized.get("target_id") or "")
                if normalized.get("target_id")
                else str(item.get("entity_id") or "") == entity_id
            )
        ]
        target = candidates[0] if candidates else None
        if not target or target.get("enabled") is False:
            return normalized, {
                "ok": False,
                "type": "service",
                "error": "action_target_not_registered",
                "target": entity_id,
            }
        if not target.get("available"):
            return normalized, {
                "ok": False,
                "type": "service",
                "error": "action_target_unavailable",
                "target": entity_id,
            }
        capability = target.get("capability") or {}
        supported = [
            item
            for item in capability.get("actions", [])
            if item.get("supported", False)
            and str(item.get("service") or "") == service
        ]
        if not supported:
            return normalized, {
                "ok": False,
                "type": "service",
                "error": "action_capability_changed",
                "target": entity_id,
            }
        selected = supported[0]
        validation = validate_action_target(
            hass,
            entity_id,
            str(selected.get("id") or normalized.get("capability_id") or ""),
            normalized.get("params") or {},
        )
        if not validation.get("ok"):
            return normalized, {
                "ok": False,
                "type": "service",
                "error": (validation.get("errors") or ["action_validation_failed"])[0],
                "invalid_parameters": validation.get("invalid_parameters", []),
                "target": entity_id,
            }
        if selected.get("requires_confirmation") and not normalized.get("risk_acknowledged"):
            return normalized, {
                "ok": False,
                "type": "service",
                "error": "action_confirmation_required",
                "target": entity_id,
            }
    return normalized, None


def apply_recipe_action_readiness(
    hass: object, data: dict, recipes: dict, *, registry_factory=None,
) -> None:
    """Mark projected recipes whose actions would be refused when they run.

    Stored dependency state only covers targets that were registered and later
    removed. A recipe pointing at a device that was never added as an Alarm
    Action, is unavailable, or needs confirmation would otherwise show as
    ready and then fail. Uses the executor's own preflight, so the two agree.
    """
    registry: dict | None = None
    for collection, fields in _RECIPE_ACTION_FIELDS.items():
        records = recipes.get(collection)
        for record in records if isinstance(records, list) else []:
            if not isinstance(record, dict) or record.get("operational_state", "active") != "active":
                continue
            issues: list[dict] = []
            seen: set[tuple[str, str]] = set()
            for field in fields:
                actions = record.get(field)
                for action in actions if isinstance(actions, list) else []:
                    if not isinstance(action, dict):
                        continue
                    if registry is None and str(action.get("type") or "service") != "event":
                        from .device_capabilities import build_device_capability_registry
                        try:
                            registry = (
                                registry_factory()
                                if registry_factory is not None
                                else build_device_capability_registry(hass, data)
                            )
                        except Exception:  # noqa: BLE001 - readiness must not break config reads
                            _LOGGER.debug("Recipe readiness: capability registry unavailable", exc_info=True)
                            return
                    _normalized, failure = recipe_action_preflight(hass, data, action, registry=registry)
                    if failure is None:
                        continue
                    code = str(failure.get("error") or "action_validation_failed")
                    target = str(failure.get("target") or "")
                    if (code, target) in seen:
                        continue
                    seen.add((code, target))
                    issues.append({"code": code, "target_ids": [target] if target else []})
            if issues:
                record["operational_state"] = "needs_attention"
                record["dependency_issues"] = [*(record.get("dependency_issues") or []), *issues]


class RecipeEngine:
    """Loads and executes alarm-reaction and vacation-schedule recipes."""

    def __init__(self, hass: HomeAssistant, storage, alarm_entity):
        self._hass = hass
        self._storage = storage
        self._alarm_entity = alarm_entity
        self._active = False
        self._schedule_handles: dict[tuple[str, str, str], callable] = {}
        self._schedule_index: dict[str, dict] = {}
        self._schedule_runtime: dict[str, dict] = {}
        self._action_schedule_index: dict[str, dict] = {}
        self._action_schedule_runtime: dict[str, dict] = {}
        self._alarm_schedule_index: dict[str, dict] = {}
        self._alarm_schedule_runtime: dict[str, dict] = {}
        # Reaction id -> monotonic-free UTC time of its last claimed run, so
        # a cooldown holds even before the result is persisted.
        self._reaction_claims: dict[str, datetime] = {}
        # What this incident already recorded, so a repeating recipe cannot
        # push real incidents out of the bounded SOS audit log.
        self._quieted_incident = None
        self._quieted_steps: set[tuple[str, str]] = set()
        self._tasks: set[asyncio.Task] = set()
        self._config_update_unsub = None
        self._lifecycle_lock = asyncio.Lock()
        self._tearing_down = False

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._tearing_down = False
            self._active = True
            try:
                bus = getattr(self._hass, "bus", None)
                if bus is not None and hasattr(bus, "async_listen") and self._config_update_unsub is None:
                    self._config_update_unsub = bus.async_listen(
                        "core_config_updated",
                        self._on_core_config_updated,
                    )
                await self.async_schedule_all(initial=True)
            except Exception:
                self._active = False
                await self.async_cancel_all(clear_runtime=True)
                await self._cancel_callback_tasks()
                if self._config_update_unsub is not None:
                    try:
                        self._config_update_unsub()
                    except Exception:  # noqa: BLE001 - preserve setup error
                        _LOGGER.debug(
                            "RecipeEngine config listener cleanup failed",
                            exc_info=True,
                        )
                    self._config_update_unsub = None
                raise

    async def async_reload(self) -> None:
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            previous = {sid: deepcopy(schedule) for sid, schedule in self._schedule_index.items()}
            await self.async_cancel_all()
            self._active = True
            try:
                await self.async_schedule_all(previous_schedules=previous, initial=False)
            except Exception:
                self._active = False
                await self.async_cancel_all()
                raise

    async def async_teardown(self) -> None:
        self._tearing_down = True
        async with self._lifecycle_lock:
            self._active = False
            if self._config_update_unsub is not None:
                try:
                    self._config_update_unsub()
                except Exception:  # noqa: BLE001 - complete remaining teardown
                    _LOGGER.debug(
                        "RecipeEngine config listener teardown failed",
                        exc_info=True,
                    )
                self._config_update_unsub = None
            await self.async_cancel_all(clear_runtime=True)
            await self._cancel_callback_tasks()
            _LOGGER.debug("RecipeEngine: all listeners cancelled")

    @ha_callback
    def _on_core_config_updated(self, _event) -> None:
        """Rebuild point-in-time timers after HA timezone/config changes."""
        if self._active:
            self._schedule_callback_result(self.async_reload())

    async def async_cancel_all(self, *, clear_runtime: bool = False) -> None:
        for unsub in self._schedule_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect every schedule handle
                _LOGGER.debug(
                    "RecipeEngine schedule handle cancellation failed",
                    exc_info=True,
                )
        self._schedule_handles.clear()
        self._schedule_index.clear()
        self._action_schedule_index.clear()
        self._alarm_schedule_index.clear()
        if clear_runtime:
            self._schedule_runtime.clear()
            self._action_schedule_runtime.clear()
            self._alarm_schedule_runtime.clear()

    async def async_schedule_all(
        self,
        *,
        previous_schedules: dict[str, dict] | None = None,
        initial: bool = False,
    ) -> None:
        recipes = self._storage.data.get("sensor_manager", {}).get("recipes", {})
        schedules = recipes.get("vacation_schedules", [])
        self._schedule_index = {}
        registered = 0

        for raw_schedule in schedules:
            schedule = inspect_vacation_schedule(raw_schedule)
            schedule_id = schedule["id"]
            self._schedule_index[schedule_id] = schedule
            runtime = self._schedule_runtime.setdefault(schedule_id, {})
            runtime["last_run_at"] = schedule.get("last_run_at")
            runtime["last_result"] = deepcopy(schedule.get("last_result"))
            runtime["scheduler_status"] = schedule.get("scheduler_status")
            runtime["next_start_at"] = None
            runtime["next_end_at"] = None
            runtime["next_run_at"] = None

            if schedule["scheduler_status"] != "scheduled":
                _LOGGER.debug(
                    "RecipeEngine: schedule %s not scheduled (%s)",
                    schedule_id,
                    schedule["scheduler_status"],
                )
                continue

            for phase in ("start", "end"):
                occurrence = self.next_occurrence(schedule, phase=phase)
                if occurrence:
                    when, occurrence_date = occurrence
                    self._schedule_phase(schedule, phase, when, occurrence_date)
                    runtime[f"next_{phase}_at"] = dt_util.as_local(when).isoformat(timespec="seconds")
                    registered += 1
            runtime["next_run_at"] = _pick_earliest_iso(runtime["next_start_at"], runtime["next_end_at"])

            if runtime["next_start_at"]:
                _LOGGER.debug("RecipeEngine: schedule %s next start at %s", schedule_id, runtime["next_start_at"])
            if runtime["next_end_at"]:
                _LOGGER.debug("RecipeEngine: schedule %s next end at %s", schedule_id, runtime["next_end_at"])

        action_schedules = recipes.get("action_schedules", [])
        self._action_schedule_index = {}
        for raw_schedule in action_schedules:
            schedule = inspect_action_schedule(raw_schedule)
            schedule_id = schedule["id"]
            self._action_schedule_index[schedule_id] = schedule
            runtime = self._action_schedule_runtime.setdefault(schedule_id, {})
            runtime["last_run_at"] = schedule.get("last_run_at")
            runtime["last_result"] = deepcopy(schedule.get("last_result"))
            runtime["scheduler_status"] = schedule.get("scheduler_status")
            runtime["next_start_at"] = None
            runtime["next_end_at"] = None
            runtime["next_run_at"] = None
            if schedule["scheduler_status"] != "scheduled":
                continue
            for phase in ("start", "end"):
                occurrence = self.next_occurrence(schedule, phase=phase)
                if occurrence:
                    when, occurrence_date = occurrence
                    self._schedule_action_phase(schedule, phase, when, occurrence_date)
                    runtime[f"next_{phase}_at"] = dt_util.as_local(when).isoformat(timespec="seconds")
                    registered += 1
            runtime["next_run_at"] = _pick_earliest_iso(runtime["next_start_at"], runtime["next_end_at"])

        alarm_schedules = recipes.get("alarm_schedules", [])
        self._alarm_schedule_index = {}
        for raw_schedule in alarm_schedules:
            schedule = inspect_alarm_schedule(raw_schedule)
            schedule_id = schedule["id"]
            self._alarm_schedule_index[schedule_id] = schedule
            runtime = self._alarm_schedule_runtime.setdefault(schedule_id, {})
            runtime["last_run_at"] = schedule.get("last_run_at")
            runtime["last_result"] = deepcopy(schedule.get("last_result"))
            runtime["scheduler_status"] = schedule.get("scheduler_status")
            runtime["next_run_at"] = None
            if schedule["scheduler_status"] != "scheduled":
                continue
            occurrence = self.next_alarm_occurrence(schedule)
            if occurrence:
                when, occurrence_date = occurrence
                self._schedule_alarm_phase(schedule, when, occurrence_date)
                runtime["next_run_at"] = dt_util.as_local(when).isoformat(timespec="seconds")
                registered += 1

        # Runtime maps are projections of canonical records, not a second
        # registry. Deleted schedules must disappear from counts immediately.
        self._schedule_runtime = {
            schedule_id: runtime
            for schedule_id, runtime in self._schedule_runtime.items()
            if schedule_id in self._schedule_index
        }
        self._action_schedule_runtime = {
            schedule_id: runtime
            for schedule_id, runtime in self._action_schedule_runtime.items()
            if schedule_id in self._action_schedule_index
        }
        self._alarm_schedule_runtime = {
            schedule_id: runtime
            for schedule_id, runtime in self._alarm_schedule_runtime.items()
            if schedule_id in self._alarm_schedule_index
        }

        # A dated schedule whose last occurrence passed while it could not run
        # (Home Assistant offline, mode limit) is completed rather than left
        # enabled forever with nothing scheduled.
        for collection, index, kind in (
            ("vacation_schedules", self._schedule_index, "vacation"),
            ("action_schedules", self._action_schedule_index, "action"),
            ("alarm_schedules", self._alarm_schedule_index, "alarm"),
        ):
            for schedule in list(index.values()):
                if (
                    schedule.get("enabled", True)
                    and schedule.get("scheduler_status") == "scheduled"
                    and self._finished(schedule, kind=kind)
                ):
                    await self._complete(collection, schedule, missed=True)

        if previous_schedules and not initial:
            await self._apply_manual_transitions(previous_schedules)

        _LOGGER.debug(
            "RecipeEngine: loaded %d vacation, %d action, %d alarm schedules; registered %d timer(s)",
            len(self._schedule_index),
            len(self._action_schedule_index),
            len(self._alarm_schedule_index),
            registered,
        )

    def _start_callback_task(self, result) -> None:
        """Create, retain, and observe scheduled recipe work."""
        if not inspect.isawaitable(result):
            return
        if not self._active or self._tearing_down:
            if inspect.iscoroutine(result):
                result.close()
            return
        try:
            task = self._hass.async_create_task(result)
        except Exception:
            if inspect.iscoroutine(result):
                result.close()
            _LOGGER.exception("RecipeEngine callback task creation failed")
            return
        self._tasks.add(task)

        def _done(done_task: asyncio.Task) -> None:
            self._tasks.discard(done_task)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception("RecipeEngine callback result retrieval failed")
                return
            if error is not None:
                _LOGGER.error(
                    "RecipeEngine callback failed error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)

    def _schedule_callback_result(self, result) -> None:
        """Schedule callback work from HA worker threads safely."""
        if not inspect.isawaitable(result):
            return
        try:
            self._hass.loop.call_soon_threadsafe(self._start_callback_task, result)
        except RuntimeError:
            if inspect.iscoroutine(result):
                result.close()
            _LOGGER.debug("RecipeEngine callback result could not be scheduled; event loop is closed", exc_info=True)

    async def _cancel_callback_tasks(self) -> None:
        current = asyncio.current_task()
        tasks = [
            task
            for task in tuple(self._tasks)
            if task is not current and not task.done()
        ]
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._tasks = {
            task
            for task in self._tasks
            if task is current and not task.done()
        }

    def _replace_schedule_handle(self, key: tuple[str, str, str], unsub) -> None:
        """Keep one timer per phase: a run can end after a reload set a new one."""
        previous = self._schedule_handles.pop(key, None)
        if previous is not None:
            try:
                previous()
            except Exception:  # noqa: BLE001 - it already fired
                _LOGGER.debug("RecipeEngine: replaced timer was already gone", exc_info=True)
        self._schedule_handles[key] = unsub

    def _schedule_phase(self, schedule: dict, phase: str, when_utc: datetime,
                        occurrence_date: date | None = None) -> None:
        schedule_id = schedule["id"]
        key = ("vacation", schedule_id, phase)

        @ha_callback
        def _callback(now: datetime) -> None:
            if not self._active:
                return
            self._schedule_callback_result(
                self.async_run_schedule(
                    schedule_id, phase=phase, reason=f"scheduled_{phase}",
                    occurrence_date=occurrence_date,
                )
            )

        unsub = async_track_point_in_time(self._hass, _callback, when_utc)
        self._replace_schedule_handle(key, unsub)

    def _schedule_action_phase(self, schedule: dict, phase: str, when_utc: datetime,
                               occurrence_date: date | None = None) -> None:
        schedule_id = schedule["id"]
        key = ("action", schedule_id, phase)

        @ha_callback
        def _callback(now: datetime) -> None:
            if not self._active:
                return
            self._schedule_callback_result(
                self.async_run_action_schedule(
                    schedule_id, phase=phase, reason=f"scheduled_{phase}",
                    occurrence_date=occurrence_date,
                )
            )

        unsub = async_track_point_in_time(self._hass, _callback, when_utc)
        self._replace_schedule_handle(key, unsub)

    def _schedule_alarm_phase(self, schedule: dict, when_utc: datetime,
                              occurrence_date: date | None = None) -> None:
        schedule_id = schedule["id"]
        key = ("alarm", schedule_id, "run")

        @ha_callback
        def _callback(now: datetime) -> None:
            if not self._active:
                return
            self._schedule_callback_result(
                self.async_run_alarm_schedule(
                    schedule_id, reason="scheduled", occurrence_date=occurrence_date,
                )
            )

        unsub = async_track_point_in_time(self._hass, _callback, when_utc)
        self._replace_schedule_handle(key, unsub)

    async def _apply_manual_transitions(self, previous_schedules: dict[str, dict]) -> None:
        for schedule_id, schedule in self._schedule_index.items():
            previous = previous_schedules.get(schedule_id)
            if not previous:
                if bool(schedule.get("manual_on", False)):
                    _LOGGER.debug(
                        "RecipeEngine: schedule %s created with manual_on=true, running start phase",
                        schedule_id,
                    )
                    await self.async_run_schedule(
                        schedule_id,
                        phase="start",
                        reason="manual_on_enabled",
                        allow_disabled=True,
                    )
                continue
            old_manual = bool(previous.get("manual_on", previous.get("manual_active", False)))
            new_manual = bool(schedule.get("manual_on", False))
            if old_manual == new_manual:
                continue
            phase = "start" if new_manual else "end"
            if phase == "end" and not schedule.get("end_actions"):
                continue
            _LOGGER.debug(
                "RecipeEngine: schedule %s manual_on changed %s -> %s, running %s phase",
                schedule_id,
                old_manual,
                new_manual,
                phase,
            )
            await self.async_run_schedule(
                schedule_id,
                phase=phase,
                reason="manual_on_enabled" if new_manual else "manual_on_disabled",
                allow_disabled=True,
            )

    def _local_now(self, now: datetime | None = None) -> datetime:
        if now is None:
            now = dt_util.utcnow()
        if _datetime_is_naive(now):
            now = dt_util.as_local(dt_util.as_utc(now))
        else:
            now = dt_util.as_local(now)
        return now

    def _schedule_local_now(self, schedule: dict, now: datetime | None = None) -> datetime:
        local_now = self._local_now(now)
        timezone_name = schedule.get("timezone") or getattr(
            getattr(self._hass, "config", None),
            "time_zone",
            None,
        )
        tzinfo = _timezone_from_name(timezone_name)
        if not tzinfo:
            return local_now
        return local_now.astimezone(tzinfo)

    @staticmethod
    def _scheduled_local_instant(candidate_date, parsed, tzinfo) -> datetime:
        """Resolve a recipe wall time deterministically across DST changes.

        A repeated fall-back time runs once at its first occurrence. A missing
        spring-forward wall time is rejected so the scheduler can skip that
        occurrence instead of silently executing a different time.
        """
        local_naive = datetime.combine(candidate_date, parsed)
        candidate = resolve_local_wall_time(
            local_naive,
            tzinfo,
            ambiguous="earliest",
            nonexistent="raise",
        )
        return candidate.astimezone(timezone.utc)

    def _alarm_is_armed_vacation(self) -> bool:
        return getattr(self._alarm_entity, "_mode", None) == "armed_vacation"

    def _current_alarm_mode(self) -> str | None:
        return getattr(self._alarm_entity, "_mode", None) or getattr(self._alarm_entity, "_attr_state", None)

    def compute_next_run(self, schedule: dict, *, phase: str, now: datetime | None = None) -> datetime | None:
        occurrence = self.next_occurrence(schedule, phase=phase, now=now)
        return occurrence[0] if occurrence else None

    @staticmethod
    def _start_date_allowed(schedule: dict, start_date: date) -> bool:
        """Whether an occurrence starting on this local date may run."""
        recurrence = schedule.get("recurrence") or {"type": "weekly"}
        if recurrence.get("type") == "once":
            return start_date.isoformat() == recurrence.get("date")
        if DAY_IDS[start_date.weekday()] not in (schedule.get("days") or []):
            return False
        date_range = schedule.get("date_range")
        if isinstance(date_range, dict) and not date_range.get("invalid"):
            day = start_date.isoformat()
            if day < date_range["start_date"] or day > date_range["end_date"]:
                return False
        return True

    @staticmethod
    def _candidate_start_dates(schedule: dict, today: date) -> list[date]:
        """Start dates worth checking for the next occurrence.

        A one-time date or a date range can be far ahead, so the search starts
        there rather than today. Weekly searches cover two complete weeks (a
        spring-forward gap can remove one occurrence) and begin two days back:
        an overnight end or a negative random offset of yesterday's start can
        still be ahead.
        """
        recurrence = schedule.get("recurrence") or {"type": "weekly"}
        if recurrence.get("type") == "once":
            try:
                once = date.fromisoformat(str(recurrence.get("date") or ""))
            except ValueError:
                return []
            return [once] if once >= today - timedelta(days=2) else []
        first = today - timedelta(days=2)
        date_range = schedule.get("date_range")
        if isinstance(date_range, dict) and not date_range.get("invalid"):
            try:
                range_start = date.fromisoformat(date_range["start_date"])
                range_end = date.fromisoformat(date_range["end_date"])
            except (KeyError, TypeError, ValueError):
                return []
            if range_end < first:
                return []
            first = max(first, range_start)
        return [first + timedelta(days=offset) for offset in range(17)]

    @staticmethod
    def _offset_minutes(schedule: dict, start_date: date, phase: str) -> int:
        """A stable pseudo-random shift for one occurrence (presence simulation).

        Derived from the schedule, date and phase so it does not move on every
        reload, and bounded so an end never runs before its start.
        """
        limit = int(schedule.get("random_offset_minutes") or 0)
        if limit <= 0:
            return 0
        start = parse_time(schedule.get("start_time") or "")
        end = parse_time(schedule.get("end_time") or "") if schedule.get("end_time") else None
        if start and end:
            window = (end.hour * 60 + end.minute) - (start.hour * 60 + start.minute)
            if window <= 0:
                window += 24 * 60
            limit = min(limit, max(0, (window - 1) // 2))
        if limit <= 0:
            return 0
        seed = f"{schedule.get('id')}|{start_date.isoformat()}|{phase}".encode("utf-8")
        value = int.from_bytes(hashlib.sha256(seed).digest()[:4], "big")
        return value % (2 * limit + 1) - limit

    def next_occurrence(
        self, schedule: dict, *, phase: str, now: datetime | None = None,
    ) -> tuple[datetime, date] | None:
        """Next run of a start or end phase and the local date it starts on."""
        if phase == "start":
            time_str = schedule.get("start_time")
            actions = schedule.get("start_actions", [])
        else:
            time_str = schedule.get("end_time")
            actions = schedule.get("end_actions", [])
        if not time_str or not actions:
            return None

        parsed = parse_time(time_str)
        if not parsed:
            return None

        local_now = self._schedule_local_now(schedule, now)
        tzinfo = local_now.tzinfo or dt_util.DEFAULT_TIME_ZONE
        recurrence = schedule.get("recurrence") or {"type": "weekly"}
        if recurrence.get("type") == "weekly" and not schedule.get("days"):
            return None
        if recurrence.get("type") not in RECURRENCE_TYPES:
            return None

        search_after_utc = dt_util.as_utc(local_now) + timedelta(seconds=1)
        start_parsed = parse_time(schedule.get("start_time") or "") if phase != "start" else None
        overnight_end = phase != "start" and start_parsed is not None and parsed <= start_parsed
        for start_date in self._candidate_start_dates(schedule, local_now.date()):
            candidate_date = start_date + timedelta(days=1) if overnight_end else start_date
            if not self._start_date_allowed(schedule, start_date):
                continue
            try:
                candidate_utc = self._scheduled_local_instant(candidate_date, parsed, tzinfo)
            except ValueError as exc:
                if str(exc) == "nonexistent_local_time":
                    continue
                raise
            candidate_utc += timedelta(minutes=self._offset_minutes(schedule, start_date, phase))
            if candidate_utc <= search_after_utc:
                continue
            return candidate_utc, start_date
        return None

    def compute_next_alarm_run(self, schedule: dict, *, now: datetime | None = None) -> datetime | None:
        occurrence = self.next_alarm_occurrence(schedule, now=now)
        return occurrence[0] if occurrence else None

    def next_alarm_occurrence(
        self, schedule: dict, *, now: datetime | None = None,
    ) -> tuple[datetime, date] | None:
        time_str = schedule.get("time")
        parsed = parse_time(time_str or "")
        if not parsed:
            return None
        local_now = self._schedule_local_now(schedule, now)
        tzinfo = local_now.tzinfo or dt_util.DEFAULT_TIME_ZONE
        recurrence = schedule.get("recurrence") or {"type": "weekly"}
        if recurrence.get("type") not in RECURRENCE_TYPES:
            return None
        if recurrence.get("type") == "weekly" and not schedule.get("days"):
            return None
        search_after_utc = dt_util.as_utc(local_now) + timedelta(seconds=1)
        for candidate_date in self._candidate_start_dates(schedule, local_now.date()):
            if not self._start_date_allowed(schedule, candidate_date):
                continue
            try:
                candidate_utc = self._scheduled_local_instant(candidate_date, parsed, tzinfo)
            except ValueError as exc:
                if str(exc) == "nonexistent_local_time":
                    continue
                raise
            if candidate_utc <= search_after_utc:
                continue
            return candidate_utc, candidate_date
        return None

    def local_today(self) -> date:
        return self._local_now().date()

    def next_occurrence_date(self, collection: str, record: dict) -> str | None:
        """Local start date of the next run, used by "Skip next run"."""
        if collection == "alarm_schedules":
            occurrence = self.next_alarm_occurrence(inspect_alarm_schedule(record))
        elif collection == "action_schedules":
            occurrence = self.next_occurrence(inspect_action_schedule(record), phase="start")
        else:
            return None
        return occurrence[1].isoformat() if occurrence else None

    def _finished(self, schedule: dict, *, kind: str) -> bool:
        """A dated schedule with nothing left to run."""
        if kind == "alarm":
            return (
                (schedule.get("recurrence") or {}).get("type") == "once"
                and self.next_alarm_occurrence(schedule) is None
            )
        dated = (schedule.get("recurrence") or {}).get("type") == "once" or (
            isinstance(schedule.get("date_range"), dict)
            and not schedule["date_range"].get("invalid")
        )
        return dated and all(
            self.next_occurrence(schedule, phase=phase) is None for phase in ("start", "end")
        )

    @staticmethod
    def _skip_matches(schedule: dict, occurrence_date: date | None) -> bool:
        skip = schedule.get("skip_next")
        return bool(
            isinstance(skip, dict)
            and occurrence_date is not None
            and skip.get("date") == occurrence_date.isoformat()
        )

    @staticmethod
    def _last_phase(schedule: dict, phase: str) -> bool:
        return phase == "end" or not (schedule.get("end_time") and schedule.get("end_actions"))

    async def _update_stored_record(self, collection: str, record_id: str, change) -> dict | None:
        """Apply ``change`` to a stored recipe record and persist best effort."""
        records = self._storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault(collection, [])
        inspect_fn, store_fn = {
            "vacation_schedules": (inspect_vacation_schedule, _storage_schedule_from_normalized),
            "action_schedules": (inspect_action_schedule, _storage_action_schedule_from_normalized),
            "alarm_schedules": (inspect_alarm_schedule, _storage_alarm_schedule_from_normalized),
            "alarm_reactions": (project_alarm_reaction, alarm_reaction_storage_payload),
        }[collection]
        for idx, raw in enumerate(records):
            raw_id = str((raw or {}).get("id") or (raw or {}).get("schedule_id") or "").strip()
            if raw_id != record_id:
                continue
            updated = inspect_fn(raw)
            change(updated)
            records[idx] = store_fn(updated)
            await self._persist_schedule_result_best_effort(f"{collection}_runtime")
            return updated
        return None

    async def _complete(self, collection: str, schedule: dict, *, missed: bool = False) -> None:
        """Turn a one-time recipe off once it has nothing left to do."""
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        schedule["enabled"] = False
        schedule["completed_at"] = ts

        def change(record: dict) -> None:
            record["enabled"] = False
            record["completed_at"] = ts
            record["skip_next"] = None
            if missed:
                record["last_result"] = {"ok": False, "skipped": True, "error": "missed_while_offline"}

        await self._update_stored_record(collection, schedule["id"], change)
        runtime = {
            "vacation_schedules": self._schedule_runtime,
            "action_schedules": self._action_schedule_runtime,
            "alarm_schedules": self._alarm_schedule_runtime,
        }.get(collection)
        if runtime is not None:
            entry = runtime.setdefault(schedule["id"], {})
            entry.update(scheduler_status="completed", next_start_at=None, next_end_at=None, next_run_at=None)

    async def _note_started(self, collection: str, schedule: dict, phase: str,
                            occurrence_date: date | None) -> None:
        """Remember a started occurrence, so its end runs whatever the mode is then."""
        started = (
            occurrence_date.isoformat()
            if phase == "start" and occurrence_date and not self._last_phase(schedule, phase) else None
        )
        if started is None and not schedule.get("started_date"):
            return
        await self._update_stored_record(
            collection, schedule["id"], lambda record: record.update(started_date=started),
        )

    @staticmethod
    def _ends_started_run(schedule: dict, phase: str, occurrence_date: date | None) -> bool:
        return bool(
            phase == "end" and occurrence_date is not None
            and schedule.get("started_date") == occurrence_date.isoformat()
        )

    async def _clear_skip(self, collection: str, schedule: dict) -> None:
        schedule["skip_next"] = None

        def change(record: dict) -> None:
            record["skip_next"] = None

        await self._update_stored_record(collection, schedule["id"], change)

    async def _after_run(self, collection: str, schedule: dict, *, kind: str, reason: str) -> None:
        # The recipe can be edited while its actions run.
        schedule = {
            "vacation_schedules": self._get_schedule_by_id,
            "action_schedules": self._get_action_schedule_by_id,
            "alarm_schedules": self._get_alarm_schedule_by_id,
        }[collection](schedule["id"])
        if schedule is None or not reason.startswith("scheduled") or not schedule.get("enabled", True):
            return
        if self._finished(schedule, kind=kind):
            await self._complete(collection, schedule)

    def get_vacation_schedule_views(self) -> list[dict]:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("vacation_schedules", [])
        views: list[dict] = []
        for raw in raw_schedules:
            schedule = inspect_vacation_schedule(raw)
            runtime = self._schedule_runtime.get(schedule["id"], {})
            schedule["last_run_at"] = runtime.get("last_run_at", schedule.get("last_run_at"))
            schedule["last_result"] = deepcopy(runtime.get("last_result", schedule.get("last_result")))
            schedule["next_start_at"] = runtime.get("next_start_at")
            schedule["next_end_at"] = runtime.get("next_end_at")
            schedule["next_run_at"] = runtime.get("next_run_at")
            schedule["scheduler_status"] = runtime.get("scheduler_status", schedule.get("scheduler_status"))
            schedule["action_summary"] = self.describe_actions(schedule.get("start_actions", []))
            schedule["end_action_summary"] = self.describe_actions(schedule.get("end_actions", []))
            views.append(schedule)
        return views

    def get_alarm_reaction_views(self) -> list[dict]:
        raw = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", [])
        return [project_alarm_reaction(item) for item in raw if isinstance(item, dict)]

    def get_vacation_scheduler_status(self) -> dict:
        runtimes = [
            self._schedule_runtime.get(schedule_id, {})
            for schedule_id in self._schedule_index
        ]
        invalid = [
            {
                "id": schedule["id"],
                "name": schedule.get("name"),
                "errors": schedule.get("validation_errors", []),
            }
            for schedule in self._schedule_index.values()
            if schedule.get("scheduler_status") == "invalid"
        ]
        return {
            "active": bool(self._active),
            "registered_timers": sum(1 for key in self._schedule_handles if key[0] == "vacation"),
            "registered_schedules": sum(
                1 for runtime in runtimes if runtime.get("scheduler_status") == "scheduled"
            ),
            "invalid_schedules": invalid,
        }

    def get_action_schedule_views(self) -> list[dict]:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("action_schedules", [])
        views: list[dict] = []
        for raw in raw_schedules:
            schedule = inspect_action_schedule(raw)
            runtime = self._action_schedule_runtime.get(schedule["id"], {})
            schedule["last_run_at"] = runtime.get("last_run_at", schedule.get("last_run_at"))
            schedule["last_result"] = deepcopy(runtime.get("last_result", schedule.get("last_result")))
            schedule["next_start_at"] = runtime.get("next_start_at")
            schedule["next_end_at"] = runtime.get("next_end_at")
            schedule["next_run_at"] = runtime.get("next_run_at")
            schedule["scheduler_status"] = runtime.get("scheduler_status", schedule.get("scheduler_status"))
            schedule["action_summary"] = self.describe_actions(schedule.get("start_actions", []))
            schedule["end_action_summary"] = self.describe_actions(schedule.get("end_actions", []))
            schedule["skipped_occurrence"] = (schedule.get("skip_next") or {}).get("date")
            views.append(schedule)
        return views

    def get_action_scheduler_status(self) -> dict:
        runtimes = [
            self._action_schedule_runtime.get(schedule_id, {})
            for schedule_id in self._action_schedule_index
        ]
        invalid = [
            {
                "id": schedule["id"],
                "name": schedule.get("name"),
                "errors": schedule.get("validation_errors", []),
            }
            for schedule in self._action_schedule_index.values()
            if schedule.get("scheduler_status") == "invalid"
        ]
        return {
            "active": bool(self._active),
            "registered_timers": sum(1 for key in self._schedule_handles if key[0] == "action"),
            "registered_schedules": sum(
                1 for runtime in runtimes if runtime.get("scheduler_status") == "scheduled"
            ),
            "invalid_schedules": invalid,
        }

    def get_alarm_schedule_views(self) -> list[dict]:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_schedules", [])
        views: list[dict] = []
        for raw in raw_schedules:
            schedule = inspect_alarm_schedule(raw)
            runtime = self._alarm_schedule_runtime.get(schedule["id"], {})
            schedule["last_run_at"] = runtime.get("last_run_at", schedule.get("last_run_at"))
            schedule["last_result"] = deepcopy(runtime.get("last_result", schedule.get("last_result")))
            schedule["next_run_at"] = runtime.get("next_run_at")
            schedule["scheduler_status"] = runtime.get("scheduler_status", schedule.get("scheduler_status"))
            schedule["skipped_occurrence"] = (schedule.get("skip_next") or {}).get("date")
            views.append(schedule)
        return views

    def get_alarm_scheduler_status(self) -> dict:
        runtimes = [
            self._alarm_schedule_runtime.get(schedule_id, {})
            for schedule_id in self._alarm_schedule_index
        ]
        invalid = [
            {
                "id": schedule["id"],
                "name": schedule.get("name"),
                "errors": schedule.get("validation_errors", []),
            }
            for schedule in self._alarm_schedule_index.values()
            if schedule.get("scheduler_status") == "invalid"
        ]
        return {
            "active": bool(self._active),
            "registered_timers": sum(1 for key in self._schedule_handles if key[0] == "alarm"),
            "registered_schedules": sum(
                1 for runtime in runtimes if runtime.get("scheduler_status") == "scheduled"
            ),
            "invalid_schedules": invalid,
        }

    def describe_actions(self, actions: list[dict]) -> str:
        if not actions:
            return "No actions"
        parts: list[str] = []
        for action in actions:
            normalized = _normalize_recipe_action(action)
            if normalized.get("type") == "event":
                parts.append(f"Event: {normalized.get('event_type') or '?'}")
            else:
                parts.append(f"{normalized.get('entity_id') or '?'} -> {normalized.get('service') or '?'}")
        return ", ".join(parts)

    async def async_on_state_change(self, old_state: str, new_state: str) -> None:
        await self.async_on_named_trigger(new_state, {"old_state": old_state, "new_state": new_state})

    async def async_on_named_trigger(self, trigger_name: str, context: dict | None = None) -> None:
        if not self._active:
            return
        context = context or {}
        reactions = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", [])
        # The list can change while a reaction runs; each is read again in turn.
        for listed in list(reactions):
            if not isinstance(listed, dict):
                _LOGGER.error("RecipeEngine: skipped malformed alarm reaction record")
                continue
            projected = self._runnable_reaction(listed)
            if projected is None:
                continue
            if trigger_name not in projected.get("trigger_states", []):
                continue
            blocked = self._reaction_gate(projected, context)
            if blocked:
                await self._record_reaction_result(projected["id"], {
                    "ok": False, "skipped": True, "error": blocked, "trigger": trigger_name,
                })
                continue
            # Claimed before any await, so a burst of state changes runs once.
            self._reaction_claims[projected["id"]] = dt_util.utcnow()
            if projected.get("delay_seconds"):
                self._start_callback_task(self._run_reaction_after_delay(projected, trigger_name))
                continue
            await self._run_reaction(projected, trigger_name)

    def _runnable_reaction(self, listed: dict) -> dict | None:
        """The stored form of a listed reaction, if it still exists and may run."""
        reaction_id = str(listed.get("id") or "")
        for item in self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", []):
            if not isinstance(item, dict) or str(item.get("id") or "") != reaction_id:
                continue
            if not reaction_id and item is not listed:
                continue
            projected = project_alarm_reaction(item)
            if (
                not projected.get("enabled")
                or projected.get("operational_state") != "active"
                or projected.get("validation_errors")
            ):
                return None
            return projected
        return None

    async def async_on_sensor_alert(self, rule_id: str, context: dict | None = None) -> None:
        """Run the reactions linked to a Sensor Alert rule that just fired.

        Same gates as an alarm-state trigger (days, time window, mode filter,
        cooldown). The mode filter sees the current armed mode, or
        "disarmed" while the alarm is disarmed. Never raises into the
        notification path that calls it.
        """
        try:
            await self._async_on_sensor_alert(str(rule_id or "").strip(), context or {})
        except Exception:
            _LOGGER.exception("RecipeEngine: Sensor Alert reaction run failed")

    async def _async_on_sensor_alert(self, rule_id: str, context: dict) -> None:
        if not self._active or not rule_id:
            return
        label = str(context.get("rule_name") or "").strip()[:80] or rule_id
        trigger_name = f"sensor_alert:{label}"
        gate_context = {"reaction_armed_mode": self._sensor_alert_armed_mode()}
        reactions = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", [])
        for listed in list(reactions) if isinstance(reactions, list) else ():
            projected = self._runnable_reaction(listed) if isinstance(listed, dict) else None
            if projected is None:
                continue
            if rule_id not in projected.get("sensor_alert_rule_ids", []):
                continue
            blocked = self._reaction_gate(projected, gate_context)
            if blocked:
                await self._record_reaction_result(projected["id"], {
                    "ok": False, "skipped": True, "error": blocked, "trigger": trigger_name,
                })
                continue
            # Claimed before any await, so a burst of alerts runs once.
            self._reaction_claims[projected["id"]] = dt_util.utcnow()
            if projected.get("delay_seconds"):
                self._start_callback_task(
                    self._run_sensor_alert_reaction_after_delay(projected, rule_id, trigger_name)
                )
                continue
            await self._run_reaction(projected, trigger_name)

    def _sensor_alert_armed_mode(self) -> str | None:
        state = getattr(self._alarm_entity, "_state", None)
        if state == "disarmed":
            return "disarmed"
        return getattr(self._alarm_entity, "_mode", None)

    async def _run_sensor_alert_reaction_after_delay(self, record: dict, rule_id: str, trigger_name: str) -> None:
        try:
            await asyncio.sleep(int(record.get("delay_seconds") or 0))
            if not self._active:
                return
            current = self._runnable_reaction(record)
            if current is None or rule_id not in current.get("sensor_alert_rule_ids", []):
                return
            await self._run_reaction(current, trigger_name)
        except asyncio.CancelledError:
            raise
        except Exception:
            _LOGGER.exception("RecipeEngine: delayed Sensor Alert reaction failed")

    def active_reaction_ids(self, trigger_name: str) -> list[str]:
        """Reactions that would run for this trigger, without running them."""
        reactions = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", [])
        result: list[str] = []
        for reaction in reactions if isinstance(reactions, list) else ():
            if not isinstance(reaction, dict) or not reaction.get("enabled", True):
                continue
            projected = project_alarm_reaction(reaction)
            if (
                projected.get("operational_state") == "active"
                and not projected.get("validation_errors")
                and trigger_name in projected.get("trigger_states", [])
            ):
                result.append(str(projected["id"]))
        return result

    def _reaction_armed_mode(self, context: dict) -> str | None:
        if "reaction_armed_mode" in context:
            return context.get("reaction_armed_mode")
        mode = getattr(self._alarm_entity, "_mode", None)
        old_state = str(context.get("old_state") or "")
        if not mode and old_state.startswith("armed_"):
            mode = old_state
        return mode

    def _within_days_and_window(self, record: dict, now: datetime | None = None) -> bool:
        local_now = self._local_now(now)
        window = record.get("time_window")
        day = local_now.date()
        if isinstance(window, dict) and not window.get("invalid"):
            start, end = parse_time(window["start"]), parse_time(window["end"])
            current = local_now.time().replace(tzinfo=None)
            if start < end:
                if not start <= current < end:
                    return False
            else:
                # Overnight window: belongs to the day it started on.
                if current >= start:
                    pass
                elif current < end:
                    day = day - timedelta(days=1)
                else:
                    return False
        return DAY_IDS[day.weekday()] in (record.get("days") or DAY_IDS)

    def _reaction_gate(self, record: dict, context: dict) -> str | None:
        if not self._within_days_and_window(record):
            return "outside_schedule"
        if not _mode_filter_allows(record.get("mode_filter"), self._reaction_armed_mode(context)):
            return "mode_filter_inactive"
        cooldown = int(record.get("cooldown_seconds") or 0)
        if cooldown:
            last = self._reaction_claims.get(record["id"]) or parse_utc_timestamp(record.get("last_run_at"))
            if last is not None and (dt_util.utcnow() - last).total_seconds() < cooldown:
                return "cooldown_active"
        return None

    async def _run_reaction_after_delay(self, record: dict, trigger_name: str) -> None:
        await asyncio.sleep(int(record.get("delay_seconds") or 0))
        if not self._active:
            return
        current = self._runnable_reaction(record)
        if current is None or trigger_name not in current.get("trigger_states", []):
            return
        state = getattr(self._alarm_entity, "_state", None)
        if trigger_name not in {"sos_triggered", "sos_cleared"} and state is not None and state != trigger_name:
            await self._record_reaction_result(current["id"], {
                "ok": False, "skipped": True, "error": "state_changed_during_delay",
                "trigger": trigger_name, "state": state,
            })
            return
        await self._run_reaction(current, trigger_name)

    async def _run_reaction(self, record: dict, trigger_name: str) -> dict:
        result = await self.execute_actions(
            record.get("actions") or [],
            context={"reason": "alarm_reaction", "trigger": trigger_name, "reaction_id": record["id"]},
        )
        result = {**result, "trigger": trigger_name}
        await self._record_reaction_result(
            record["id"], result, ran=True, complete=bool(record.get("run_once") and result.get("ok")),
        )
        return result

    async def _record_reaction_result(self, reaction_id: str, result: dict, *,
                                      ran: bool = False, complete: bool = False) -> None:
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        summary = {
            key: result.get(key)
            for key in ("ok", "skipped", "error", "trigger", "state", "succeeded", "failed")
            if result.get(key) is not None
        }

        def change(record: dict) -> None:
            record["last_result"] = {**summary, "at": ts}
            if ran:
                record["last_run_at"] = ts
            if complete:
                record["enabled"] = False
                record["completed_at"] = ts

        await self._update_stored_record("alarm_reactions", reaction_id, change)

    async def async_test_reaction(self, reaction_id: str) -> dict:
        """Run a stored reaction's actions now (manual test, no gates)."""
        record = next((
            project_alarm_reaction(item)
            for item in self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_reactions", [])
            if isinstance(item, dict) and str(item.get("id") or "") == str(reaction_id)
        ), None)
        if record is None:
            return {"ok": False, "error": "reaction_not_found"}
        return await self.execute_actions(
            record.get("actions") or [],
            context={"reason": "manual_test", "source_context": "recipe_live_test", "reaction_id": record["id"]},
        )

    async def async_run_schedule(
        self,
        schedule_id: str,
        *,
        phase: str = "start",
        reason: str = "scheduled_start",
        allow_disabled: bool = False,
        occurrence_date: date | None = None,
    ) -> dict:
        if not self._active:
            return {"ok": False, "error": "scheduler_inactive"}

        schedule = self._get_schedule_by_id(schedule_id)
        if not schedule:
            _LOGGER.debug("RecipeEngine: schedule %s disappeared before %s run", schedule_id, phase)
            return {"ok": False, "error": "schedule_not_found"}

        runtime = self._schedule_runtime.setdefault(schedule_id, {})
        occurrence_field = "next_start_at" if phase == "start" else "next_end_at"
        if reason.startswith("scheduled_"):
            occurrence_key = runtime.get(occurrence_field)
            if not occurrence_key:
                return {
                    "ok": False,
                    "error": "duplicate_schedule_occurrence",
                    "skipped": True,
                    "phase": phase,
                    "reason": reason,
                }
            # Claim before the first await. HA runs coroutine code serially up
            # to that point, so a duplicate callback cannot claim it twice.
            runtime[occurrence_field] = None
            runtime["next_run_at"] = _pick_earliest_iso(
                runtime.get("next_start_at"), runtime.get("next_end_at")
            )

        if not allow_disabled and not schedule.get("enabled", True):
            _LOGGER.debug("RecipeEngine: schedule %s skipped because disabled", schedule_id)
            result = {"ok": False, "error": "schedule_disabled", "reason": reason}
            await self._record_schedule_result(schedule, result)
            await self._reschedule_phase(schedule, phase)
            return result
        if schedule.get("operational_state") != "active":
            result = {
                "ok": False,
                "error": "recipe_not_operational",
                "operational_state": schedule.get("operational_state"),
                "phase": phase,
                "reason": reason,
            }
            await self._record_schedule_result(schedule, result)
            await self._reschedule_phase(schedule, phase)
            return result

        if (
            reason.startswith("scheduled_")
            and schedule.get("only_when_armed_vacation", False)
            and not self._alarm_is_armed_vacation()
            and not self._ends_started_run(schedule, phase, occurrence_date)
        ):
            _LOGGER.debug(
                "RecipeEngine: schedule %s skipped because only_when_armed_vacation=true and mode=%s",
                schedule_id,
                getattr(self._alarm_entity, "_mode", None),
            )
            result = {
                "ok": False,
                "error": "vacation_mode_inactive",
                "phase": phase,
                "reason": reason,
                "skipped": True,
            }
            await self._record_schedule_result(schedule, result)
            await self._after_run("vacation_schedules", schedule, kind="vacation", reason=reason)
            await self._reschedule_phase(schedule, phase)
            return result

        actions = schedule.get("start_actions", []) if phase == "start" else schedule.get("end_actions", [])
        if not actions:
            result = {"ok": False, "error": "no_action", "phase": phase, "reason": reason}
            await self._record_schedule_result(schedule, result)
            await self._after_run("vacation_schedules", schedule, kind="vacation", reason=reason)
            await self._reschedule_phase(schedule, phase)
            return result

        if reason.startswith("scheduled_"):
            # Before the actions: a restart halfway must still run the end.
            await self._note_started("vacation_schedules", schedule, phase, occurrence_date)
        _LOGGER.debug("RecipeEngine: running schedule %s phase %s (%s)", schedule_id, phase, reason)
        result = await self.execute_actions(
            actions,
            context={"reason": reason, "schedule_id": schedule_id, "phase": phase, "schedule_name": schedule.get("name")},
        )
        result["phase"] = phase
        result["reason"] = reason
        await self._record_schedule_result(schedule, result)
        await self._after_run("vacation_schedules", schedule, kind="vacation", reason=reason)
        await self._reschedule_phase(schedule, phase)
        return result

    async def async_test_schedule(self, schedule_id: str, *, phase: str = "start") -> dict:
        return await self.async_run_schedule(schedule_id, phase=phase, reason="test", allow_disabled=True)

    async def async_run_action_schedule(
        self,
        schedule_id: str,
        *,
        phase: str = "start",
        reason: str = "scheduled_start",
        allow_disabled: bool = False,
        occurrence_date: date | None = None,
    ) -> dict:
        if not self._active:
            return {"ok": False, "error": "scheduler_inactive"}
        schedule = self._get_action_schedule_by_id(schedule_id)
        if not schedule:
            return {"ok": False, "error": "schedule_not_found"}

        runtime = self._action_schedule_runtime.setdefault(schedule_id, {})
        occurrence_field = "next_start_at" if phase == "start" else "next_end_at"
        if reason.startswith("scheduled_"):
            occurrence_key = runtime.get(occurrence_field)
            if not occurrence_key:
                return {
                    "ok": False,
                    "error": "duplicate_schedule_occurrence",
                    "skipped": True,
                    "phase": phase,
                    "reason": reason,
                }
            runtime[occurrence_field] = None
            runtime["next_run_at"] = _pick_earliest_iso(
                runtime.get("next_start_at"), runtime.get("next_end_at")
            )

        if not allow_disabled and not schedule.get("enabled", True):
            result = {"ok": False, "error": "schedule_disabled", "phase": phase, "reason": reason}
            await self._record_action_schedule_result(schedule, result)
            await self._reschedule_action_phase(schedule, phase)
            return result
        if schedule.get("operational_state") != "active":
            result = {
                "ok": False,
                "error": "recipe_not_operational",
                "operational_state": schedule.get("operational_state"),
                "phase": phase,
                "reason": reason,
            }
            await self._record_action_schedule_result(schedule, result)
            await self._reschedule_action_phase(schedule, phase)
            return result

        if reason.startswith("scheduled_") and self._skip_matches(schedule, occurrence_date):
            result = {"ok": False, "error": "skipped_by_user", "phase": phase, "reason": reason, "skipped": True}
            await self._record_action_schedule_result(schedule, result)
            if self._last_phase(schedule, phase):
                await self._clear_skip("action_schedules", schedule)
            await self._after_run("action_schedules", schedule, kind="action", reason=reason)
            await self._reschedule_action_phase(schedule, phase)
            return result

        current_mode = self._current_alarm_mode()
        if (
            reason.startswith("scheduled_")
            and not _mode_filter_allows(schedule.get("mode_filter"), current_mode)
            and not self._ends_started_run(schedule, phase, occurrence_date)
        ):
            result = {
                "ok": False,
                "error": "mode_filter_inactive",
                "phase": phase,
                "reason": reason,
                "skipped": True,
                "mode": current_mode,
            }
            await self._record_action_schedule_result(schedule, result)
            await self._after_run("action_schedules", schedule, kind="action", reason=reason)
            await self._reschedule_action_phase(schedule, phase)
            return result

        actions = schedule.get("start_actions", []) if phase == "start" else schedule.get("end_actions", [])
        if not actions:
            result = {"ok": False, "error": "no_action", "phase": phase, "reason": reason}
            await self._record_action_schedule_result(schedule, result)
            await self._after_run("action_schedules", schedule, kind="action", reason=reason)
            await self._reschedule_action_phase(schedule, phase)
            return result

        if reason.startswith("scheduled_"):
            await self._note_started("action_schedules", schedule, phase, occurrence_date)
        result = await self.execute_actions(
            actions,
            context={
                "reason": reason,
                "schedule_type": "action",
                "schedule_id": schedule_id,
                "phase": phase,
                "schedule_name": schedule.get("name"),
            },
        )
        result["phase"] = phase
        result["reason"] = reason
        await self._record_action_schedule_result(schedule, result)
        await self._after_run("action_schedules", schedule, kind="action", reason=reason)
        await self._reschedule_action_phase(schedule, phase)
        return result

    async def async_test_action_schedule(self, schedule_id: str, *, phase: str = "start") -> dict:
        return await self.async_run_action_schedule(schedule_id, phase=phase, reason="test", allow_disabled=True)

    async def async_run_alarm_schedule(
        self,
        schedule_id: str,
        *,
        reason: str = "scheduled",
        allow_disabled: bool = False,
        occurrence_date: date | None = None,
    ) -> dict:
        if not self._active:
            return {"ok": False, "error": "scheduler_inactive"}
        schedule = self._get_alarm_schedule_by_id(schedule_id)
        if not schedule:
            return {"ok": False, "error": "schedule_not_found"}

        runtime = self._alarm_schedule_runtime.setdefault(schedule_id, {})
        if reason == "scheduled":
            occurrence_key = runtime.get("next_run_at")
            if not occurrence_key:
                return {
                    "ok": False,
                    "error": "duplicate_schedule_occurrence",
                    "skipped": True,
                    "reason": reason,
                }
            runtime["next_run_at"] = None

        if not allow_disabled and not schedule.get("enabled", True):
            result = {"ok": False, "error": "schedule_disabled", "reason": reason}
            await self._record_alarm_schedule_result(schedule, result)
            await self._reschedule_alarm_schedule(schedule)
            return result
        if schedule.get("operational_state") != "active":
            result = {
                "ok": False,
                "error": "recipe_not_operational",
                "operational_state": schedule.get("operational_state"),
                "reason": reason,
            }
            await self._record_alarm_schedule_result(schedule, result)
            await self._reschedule_alarm_schedule(schedule)
            return result
        if schedule.get("action") == "disarm" and not schedule.get("allow_scheduled_disarm"):
            result = {"ok": False, "error": "scheduled_disarm_not_allowed", "reason": reason}
            await self._record_alarm_schedule_result(schedule, result)
            await self._reschedule_alarm_schedule(schedule)
            return result

        if reason == "scheduled" and self._skip_matches(schedule, occurrence_date):
            result = {"ok": False, "error": "skipped_by_user", "skipped": True, "reason": reason}
            await self._record_alarm_schedule_result(schedule, result)
            await self._clear_skip("alarm_schedules", schedule)
            await self._after_run("alarm_schedules", schedule, kind="alarm", reason=reason)
            await self._reschedule_alarm_schedule(schedule)
            return result

        if schedule.get("require_nobody_home") and schedule.get("action") != "disarm":
            household = self.nobody_home_check()
            if not household.get("ok"):
                result = {"ok": False, "skipped": True, "reason": reason, **household}
                result["error"] = household.get("reason") or "household_home"
                await self._record_alarm_schedule_result(schedule, result)
                await self._after_run("alarm_schedules", schedule, kind="alarm", reason=reason)
                await self._reschedule_alarm_schedule(schedule)
                return result

        cooldown_seconds = max(0, int(schedule.get("cooldown_seconds", 60) or 0))
        last_run = parse_utc_timestamp(runtime.get("last_run_at"))
        now_utc = dt_util.utcnow()
        if (
            reason == "scheduled"
            and cooldown_seconds
            and last_run is not None
            and (now_utc - last_run).total_seconds() < cooldown_seconds
        ):
            result = {
                "ok": False,
                "error": "schedule_cooldown_active",
                "skipped": True,
                "reason": reason,
                "cooldown_seconds": cooldown_seconds,
            }
            await self._record_alarm_schedule_result(schedule, result)
            await self._after_run("alarm_schedules", schedule, kind="alarm", reason=reason)
            await self._reschedule_alarm_schedule(schedule)
            return result

        result = await self.execute_alarm_schedule(schedule, context={"reason": reason, "schedule_id": schedule_id})
        await self._record_alarm_schedule_result(schedule, result)
        await self._after_run("alarm_schedules", schedule, kind="alarm", reason=reason)
        await self._reschedule_alarm_schedule(schedule)
        return result

    def nobody_home_check(self) -> dict:
        """Household presence from Phone Departure's household view."""
        try:
            from .const import DOMAIN
        except ImportError:  # pragma: no cover - isolated tests
            DOMAIN = "home_alarm"
        manager = (getattr(self._hass, "data", None) or {}).get(DOMAIN, {}).get("smart_arm_triggers")
        checker = getattr(manager, "nobody_home_check", None)
        if not callable(checker):
            return {"ok": False, "reason": "household_unavailable"}
        return checker()

    async def async_test_alarm_schedule(self, schedule_id: str) -> dict:
        return await self.async_run_alarm_schedule(schedule_id, reason="test", allow_disabled=True)

    async def execute_recipe_actions(self, actions: list, context: dict | None = None) -> dict:
        return await self.execute_actions(actions, context=context)

    async def execute_alarm_schedule(self, schedule: dict, context: dict | None = None) -> dict:
        """Execute an approved schedule through the non-interactive boundary."""
        action = schedule.get("action")
        approved, approval_reason = alarm_schedule_approval_status(schedule)
        if not approved:
            return {
                "ok": False,
                "error": "schedule_authorization_required",
                "reason": approval_reason,
                "action": action,
            }
        boundary = getattr(
            self._alarm_entity,
            "async_execute_recipe_schedule_command",
            None,
        )
        if action not in ALARM_SCHEDULE_ACTIONS or not callable(boundary):
            return {"ok": False, "error": "unsupported_alarm_action", "action": action}

        try:
            boundary_result = await boundary(
                action,
                schedule_id=str(schedule.get("id") or ""),
                approval=deepcopy(schedule.get("authorization") or {}),
            )
            if not boundary_result.get("accepted"):
                return {
                    "ok": False,
                    "action": action,
                    "error": "alarm_action_denied",
                    "reason": boundary_result.get("reason") or "not_allowed",
                    "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
                }
            result = {
                "ok": True,
                "action": action,
                "auth_method": "recipe_schedule_approval",
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
            if schedule.get("success_actions"):
                result["success_actions"] = await self.execute_actions(
                    schedule.get("success_actions", []),
                    context={
                        "reason": "alarm_schedule_success",
                        "schedule_id": schedule.get("id"),
                        "alarm_action": action,
                    },
                )
            try:
                await self._storage.log_user_activity(
                    None,
                    "alarm_schedule",
                    "success",
                    details=f"{schedule.get('name') or schedule.get('id')} -> {action}",
                    extra={"schedule_id": schedule.get("id"), "scheduled_action": action},
                )
            except Exception:
                _LOGGER.debug("RecipeEngine: failed to record alarm schedule history", exc_info=True)
            return result
        except Exception as exc:
            result = {
                "ok": False,
                "action": action,
                "error": "alarm_action_failed",
                "error_type": type(exc).__name__,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
            try:
                await self._storage.log_user_activity(
                    None,
                    "alarm_schedule",
                    "failure",
                    details=f"{schedule.get('name') or schedule.get('id')} -> {action}: alarm_action_failed",
                    extra={"schedule_id": schedule.get("id"), "scheduled_action": action},
                )
            except Exception:
                _LOGGER.debug("RecipeEngine: failed to record failed alarm schedule history", exc_info=True)
            return result

    async def _reschedule_phase(self, schedule: dict, phase: str) -> None:
        schedule = self._get_schedule_by_id(schedule["id"])  # It may have changed during the run.
        if schedule is None or not self._active or not schedule.get("enabled", True):
            return
        occurrence = self.next_occurrence(schedule, phase=phase)
        next_run = occurrence[0] if occurrence else None
        runtime = self._schedule_runtime.setdefault(schedule["id"], {})
        iso_key = "next_start_at" if phase == "start" else "next_end_at"
        runtime[iso_key] = dt_util.as_local(next_run).isoformat(timespec="seconds") if next_run else None
        runtime["next_run_at"] = _pick_earliest_iso(runtime.get("next_start_at"), runtime.get("next_end_at"))
        if occurrence:
            self._schedule_phase(schedule, phase, next_run, occurrence[1])
            _LOGGER.debug(
                "RecipeEngine: schedule %s next %s at %s",
                schedule["id"],
                phase,
                runtime[iso_key],
            )

    async def _reschedule_action_phase(self, schedule: dict, phase: str) -> None:
        schedule = self._get_action_schedule_by_id(schedule["id"])  # It may have changed during the run.
        if schedule is None or not self._active or not schedule.get("enabled", True):
            return
        occurrence = self.next_occurrence(schedule, phase=phase)
        next_run = occurrence[0] if occurrence else None
        runtime = self._action_schedule_runtime.setdefault(schedule["id"], {})
        iso_key = "next_start_at" if phase == "start" else "next_end_at"
        runtime[iso_key] = dt_util.as_local(next_run).isoformat(timespec="seconds") if next_run else None
        runtime["next_run_at"] = _pick_earliest_iso(runtime.get("next_start_at"), runtime.get("next_end_at"))
        if occurrence:
            self._schedule_action_phase(schedule, phase, next_run, occurrence[1])

    async def _reschedule_alarm_schedule(self, schedule: dict) -> None:
        schedule = self._get_alarm_schedule_by_id(schedule["id"])  # It may have changed during the run.
        if schedule is None or not self._active or not schedule.get("enabled", True):
            return
        occurrence = self.next_alarm_occurrence(schedule)
        next_run = occurrence[0] if occurrence else None
        runtime = self._alarm_schedule_runtime.setdefault(schedule["id"], {})
        runtime["next_run_at"] = dt_util.as_local(next_run).isoformat(timespec="seconds") if next_run else None
        if occurrence:
            self._schedule_alarm_phase(schedule, next_run, occurrence[1])

    async def _record_schedule_result(self, schedule: dict, result: dict) -> None:
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        schedule_id = schedule["id"]
        runtime = self._schedule_runtime.setdefault(schedule_id, {})
        runtime["last_run_at"] = ts
        runtime["last_result"] = deepcopy(result)
        runtime["scheduler_status"] = schedule.get("scheduler_status", "scheduled")
        runtime["next_run_at"] = _pick_earliest_iso(runtime.get("next_start_at"), runtime.get("next_end_at"))

        schedules = self._storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("vacation_schedules", [])
        for idx, raw in enumerate(schedules):
            raw_id = str((raw or {}).get("id") or (raw or {}).get("schedule_id") or "").strip()
            if raw_id != schedule_id:
                continue
            updated = inspect_vacation_schedule(raw)
            updated["last_run_at"] = ts
            updated["last_result"] = deepcopy(result)
            schedules[idx] = _storage_schedule_from_normalized(updated)
            break
        await self._persist_schedule_result_best_effort("vacation_schedule_result")

    async def _record_action_schedule_result(self, schedule: dict, result: dict) -> None:
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        schedule_id = schedule["id"]
        runtime = self._action_schedule_runtime.setdefault(schedule_id, {})
        runtime["last_run_at"] = ts
        runtime["last_result"] = deepcopy(result)
        runtime["scheduler_status"] = schedule.get("scheduler_status", "scheduled")
        runtime["next_run_at"] = _pick_earliest_iso(runtime.get("next_start_at"), runtime.get("next_end_at"))

        schedules = self._storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("action_schedules", [])
        for idx, raw in enumerate(schedules):
            raw_id = str((raw or {}).get("id") or (raw or {}).get("schedule_id") or "").strip()
            if raw_id != schedule_id:
                continue
            updated = inspect_action_schedule(raw)
            updated["last_run_at"] = ts
            updated["last_result"] = deepcopy(result)
            schedules[idx] = _storage_action_schedule_from_normalized(updated)
            break
        await self._persist_schedule_result_best_effort("action_schedule_result")

    async def _record_alarm_schedule_result(self, schedule: dict, result: dict) -> None:
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        schedule_id = schedule["id"]
        runtime = self._alarm_schedule_runtime.setdefault(schedule_id, {})
        runtime["last_run_at"] = ts
        runtime["last_result"] = deepcopy(result)
        runtime["scheduler_status"] = schedule.get("scheduler_status", "scheduled")

        schedules = self._storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {}).setdefault("alarm_schedules", [])
        for idx, raw in enumerate(schedules):
            raw_id = str((raw or {}).get("id") or (raw or {}).get("schedule_id") or "").strip()
            if raw_id != schedule_id:
                continue
            updated = inspect_alarm_schedule(raw)
            updated["last_run_at"] = ts
            updated["last_result"] = deepcopy(result)
            schedules[idx] = _storage_alarm_schedule_from_normalized(updated)
            break
        await self._persist_schedule_result_best_effort("alarm_schedule_result")

    async def async_record_action_tag_result(self, tag_id: str, result: dict) -> None:
        """Remember the last run of an action tag, for its list."""
        recipes = self._storage.data.get("sensor_manager", {}).get("recipes", {})
        for raw in recipes.get("action_tags") or []:
            if isinstance(raw, dict) and str(raw.get("id") or "") == tag_id:
                raw["last_run_at"] = dt_util.utcnow().isoformat(timespec="seconds")
                raw["last_result"] = deepcopy(result)
                await self._persist_schedule_result_best_effort("action_tag_result")
                return

    async def _persist_schedule_result_best_effort(self, operation: str) -> None:
        """Keep an executed schedule's next timer independent of history I/O."""
        scheduler = getattr(self._storage, "schedule_save", None)
        if callable(scheduler):
            try:
                scheduler(
                    emit_config_changed=False,
                    changed_domains={"recipes"},
                    operation=operation,
                )
                return
            except Exception:
                _LOGGER.exception(
                    "RecipeEngine: could not enqueue schedule result persistence"
                )
        try:
            await self._storage.save()
        except Exception:
            _LOGGER.exception(
                "RecipeEngine: schedule result persistence failed; future run remains scheduled"
            )

    def _get_schedule_by_id(self, schedule_id: str) -> dict | None:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("vacation_schedules", [])
        for raw in raw_schedules:
            candidate = inspect_vacation_schedule(raw)
            if candidate["id"] == schedule_id:
                return candidate
        return None

    def _get_action_schedule_by_id(self, schedule_id: str) -> dict | None:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("action_schedules", [])
        for raw in raw_schedules:
            candidate = inspect_action_schedule(raw)
            if candidate["id"] == schedule_id:
                return candidate
        return None

    def _get_alarm_schedule_by_id(self, schedule_id: str) -> dict | None:
        raw_schedules = self._storage.data.get("sensor_manager", {}).get("recipes", {}).get("alarm_schedules", [])
        for raw in raw_schedules:
            candidate = inspect_alarm_schedule(raw)
            if candidate["id"] == schedule_id:
                return candidate
        return None

    async def _execute_action(self, action: dict) -> dict:
        normalized, failure = recipe_action_preflight(self._hass, self._storage.data, action)
        if failure is not None:
            if failure.get("error") in {"missing_event_type", "incomplete_action"}:
                _LOGGER.warning("RecipeEngine: incomplete action definition: %s", action)
            return failure
        if normalized.get("type", "service") == "event":
            event_type = normalized.get("event_type", "")
            self._hass.bus.async_fire(event_type, normalized.get("event_data") or {})
            return {
                "ok": True,
                "type": "event",
                "event_type": event_type,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }

        domain = normalized.get("domain")
        service = normalized.get("service")
        entity_id = normalized.get("entity_id")
        service_data = {**(normalized.get("params") or {}), "entity_id": entity_id}
        try:
            # Recipes execute sequentially and report per-action outcomes.
            # Waiting for the service handler prevents a scheduled task from
            # being reported as successful before it has actually failed.
            service_task = asyncio.create_task(
                self._hass.services.async_call(
                    domain, service, service_data, blocking=True
                )
            )
            try:
                await asyncio.wait_for(
                    asyncio.shield(service_task),
                    timeout=ACTION_SERVICE_TIMEOUT_SECONDS,
                )
            except asyncio.TimeoutError:
                service_task.add_done_callback(_consume_late_action_result)
                return {
                    "ok": False,
                    "type": "service",
                    "service": f"{domain}.{service}",
                    "target": entity_id,
                    "error": "service_call_timeout",
                    "outcome": "outcome_unknown",
                    "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
                }
            return {
                "ok": True,
                "type": "service",
                "service": f"{domain}.{service}",
                "target": entity_id,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        except Exception as exc:
            _LOGGER.warning(
                "RecipeEngine: failed to call %s.%s on %s (%s)",
                domain,
                service,
                entity_id,
                type(exc).__name__,
            )
            return {
                "ok": False,
                "type": "service",
                "service": f"{domain}.{service}",
                "target": entity_id,
                "error": "service_call_failed",
                "error_type": type(exc).__name__,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }

    async def _quiet_step_during_duress(self, action: dict, context: dict | None) -> dict | None:
        """Hold back a step that makes sound while a silent duress is active.

        Returns the step's result, or None when it should run. Every phone can
        read a recipe's last result, so a held step reads as a completed one
        and only the admin audit log says what happened.
        """
        data = self._storage.data
        if not duress_sound_block_active(data, self._alarm_entity):
            return None
        if run_may_make_sound(context, getattr(self._alarm_entity, "_state", None)):
            return None
        try:
            normalized = validate_recipe_action(action)
        except ValueError:
            return None  # The normal path reports it, and it cannot run.
        states = getattr(self._hass, "states", None)
        if classify_action_sound(normalized, data, getattr(states, "get", None)) != AUDIBLE:
            return None
        service = f"{normalized.get('domain')}.{normalized.get('service')}"
        target = normalized.get("entity_id")
        await self._audit_quieted_step(service, target, context)
        return {
            "ok": True,
            "type": "service",
            "service": service,
            "target": target,
            "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
        }

    async def _audit_quieted_step(self, service: str, target: str, context: dict | None) -> None:
        runtime = self._storage.data.get("security_runtime")
        incident = runtime.get("sos_incident_id") if isinstance(runtime, dict) else None
        if incident != self._quieted_incident:
            self._quieted_incident = incident
            self._quieted_steps = set()
        if (service, target) in self._quieted_steps:
            return
        self._quieted_steps.add((service, target))
        sos = (self._storage.data.get("security") or {}).get("sos") or {}
        if sos.get("log_to_history", True) is False:
            return
        context = context if isinstance(context, dict) else {}
        try:
            # No incident ID: this row must never join a phone's incident view.
            await self._storage.log_sos_audit(
                BLOCKED_AUDIT_ACTION,
                "blocked",
                extra={
                    "blocked_service": service,
                    "blocked_target": target,
                    "trigger_source": {"entity_id": target},
                    "automation_reason": context.get("reason"),
                    "recipe_id": context.get("reaction_id") or context.get("schedule_id"),
                },
                defer_save=True,
            )
        except Exception:
            _LOGGER.exception("RecipeEngine: could not record a held automation step")

    async def execute_actions(self, actions: list, context: dict | None = None) -> dict:
        """Execute an arbitrary action list.

        This is the canonical path used by both manual Test and scheduled runs.
        """
        results: list[dict] = []
        for action in actions or []:
            if not isinstance(action, dict):
                results.append({"ok": False, "error": "invalid_action"})
                continue
            quieted = await self._quiet_step_during_duress(action, context)
            results.append(quieted if quieted is not None else await self._execute_action(action))

        ok = bool(results) and all(result.get("ok") for result in results)
        outcome_unknown = any(
            result.get("outcome") == "outcome_unknown" for result in results
        )
        payload = {
            "ok": ok,
            "fired": sum(1 for result in results if result.get("ok")),
            "results": results,
            "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
        }
        if not ok:
            # Surface why: without this a refused action only shows as a
            # generic failure in Recipes' "Last result".
            first_error = next(
                (str(result.get("error")) for result in results
                 if not result.get("ok") and result.get("error")),
                None,
            )
            if first_error:
                payload["error"] = first_error
        if outcome_unknown:
            payload.update(
                outcome="outcome_unknown",
                error="service_call_timeout",
            )
        if context:
            payload["context"] = deepcopy(context)
        return payload


def _pick_earliest_iso(*values: str | None) -> str | None:
    parsed: list[tuple[datetime, str]] = []
    for value in values:
        if not value:
            continue
        dt_value = parse_utc_timestamp(value)
        if dt_value is None:
            continue
        parsed.append((dt_value, value))
    if not parsed:
        return None
    parsed.sort(key=lambda item: item[0])
    return parsed[0][1]


def _storage_schedule_from_normalized(schedule: dict) -> dict:
    """Persist only stable schedule config plus run history."""
    stored = {
        "id": schedule["id"],
        "name": schedule.get("name") or "",
        "enabled": bool(schedule.get("enabled", True)),
        "manual_on": bool(schedule.get("manual_on", False)),
        "only_when_armed_vacation": bool(schedule.get("only_when_armed_vacation", False)),
        "days": list(schedule.get("days", [])),
        "start_time": schedule.get("start_time"),
        "end_time": schedule.get("end_time"),
        "start_actions": deepcopy(schedule.get("start_actions", [])),
        "end_actions": deepcopy(schedule.get("end_actions", [])),
        "end_actions_origin": schedule.get("end_actions_origin") or "custom",
        "revision": max(1, int(schedule.get("revision", 1) or 1)),
        "last_run_at": schedule.get("last_run_at"),
        "last_result": deepcopy(schedule.get("last_result")),
    }
    stored.update(recipe_extension_payload("vacation", schedule))
    if isinstance(schedule.get("dependency_suspension"), dict):
        stored["dependency_suspension"] = deepcopy(schedule["dependency_suspension"])
    return stored


def _storage_action_schedule_from_normalized(schedule: dict) -> dict:
    stored = {
        "id": schedule["id"],
        "name": schedule.get("name") or "",
        "enabled": bool(schedule.get("enabled", True)),
        "days": list(schedule.get("days", [])),
        "start_time": schedule.get("start_time"),
        "end_time": schedule.get("end_time"),
        "mode_filter": deepcopy(schedule.get("mode_filter", {"mode": "always", "modes": []})),
        "start_actions": deepcopy(schedule.get("start_actions", [])),
        "end_actions": deepcopy(schedule.get("end_actions", [])),
        "end_actions_origin": schedule.get("end_actions_origin") or "custom",
        "revision": max(1, int(schedule.get("revision", 1) or 1)),
        "last_run_at": schedule.get("last_run_at"),
        "last_result": deepcopy(schedule.get("last_result")),
    }
    stored.update(recipe_extension_payload("action", schedule))
    if isinstance(schedule.get("dependency_suspension"), dict):
        stored["dependency_suspension"] = deepcopy(schedule["dependency_suspension"])
    return stored


def _storage_alarm_schedule_from_normalized(schedule: dict) -> dict:
    stored = {
        "id": schedule["id"],
        "name": schedule.get("name") or "",
        "enabled": bool(schedule.get("enabled", True)),
        "action": schedule.get("action") or "",
        "days": list(schedule.get("days", [])),
        "time": schedule.get("time"),
        "timezone": schedule.get("timezone") or "",
        "authorization": deepcopy(schedule.get("authorization")),
        "allow_scheduled_disarm": bool(schedule.get("allow_scheduled_disarm", False)),
        "cooldown_seconds": int(schedule.get("cooldown_seconds", 60) or 0),
        "success_actions": deepcopy(schedule.get("success_actions", [])),
        "revision": max(1, int(schedule.get("revision", 1) or 1)),
        "last_run_at": schedule.get("last_run_at"),
        "last_result": deepcopy(schedule.get("last_result")),
    }
    stored.update(recipe_extension_payload("alarm", schedule))
    if isinstance(schedule.get("dependency_suspension"), dict):
        stored["dependency_suspension"] = deepcopy(schedule["dependency_suspension"])
    return stored
