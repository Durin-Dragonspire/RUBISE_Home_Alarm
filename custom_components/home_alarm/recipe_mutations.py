"""Recipe record validation, storage form and mutations.

Shared by the config panel (``api.py``) and the RUBISE app
(``recipes_mobile.py``), so both always apply the same rules to the same
stored records.
"""

from __future__ import annotations

import copy
from datetime import date

from homeassistant.util.dt import utcnow

from .action_tag_links import COLLECTION as ACTION_TAGS, new_link, resolve_link
from .action_tags import action_tag_storage_payload, project_action_tag
from .recipe_engine import (
    alarm_reaction_storage_payload,
    alarm_schedule_approval_fingerprint,
    build_alarm_schedule_approval,
    build_recipe_end_actions,
    inspect_action_schedule,
    inspect_alarm_schedule,
    inspect_vacation_schedule,
    project_alarm_reaction,
    recipe_extension_payload,
    validate_action_schedule,
    validate_alarm_schedule,
    validate_vacation_schedule,
)
from .smart_arm_triggers import validate_smart_arm_config_update


def _storage_vacation_schedule_payload(normalized: dict) -> dict:
    payload = {
        "id": normalized["id"],
        "name": normalized.get("name") or "",
        "enabled": bool(normalized.get("enabled", True)),
        "manual_on": bool(normalized.get("manual_on", False)),
        "only_when_armed_vacation": bool(normalized.get("only_when_armed_vacation", False)),
        "days": list(normalized.get("days", [])),
        "start_time": normalized.get("start_time"),
        "start_actions": copy.deepcopy(normalized.get("start_actions", [])),
        "end_actions": copy.deepcopy(normalized.get("end_actions", [])),
        "end_actions_origin": normalized.get("end_actions_origin") or "custom",
        "revision": max(1, int(normalized.get("revision", 1) or 1)),
        "last_run_at": normalized.get("last_run_at"),
        "last_result": copy.deepcopy(normalized.get("last_result")),
    }
    if normalized.get("end_time"):
        payload["end_time"] = normalized.get("end_time")
    payload.update(recipe_extension_payload("vacation", normalized))
    if isinstance(normalized.get("dependency_suspension"), dict):
        payload["dependency_suspension"] = copy.deepcopy(normalized["dependency_suspension"])
    return payload


def _normalize_vacation_schedule_update(data) -> list[dict]:
    if not isinstance(data, list):
        raise ValueError("recipes_vacation_schedules data must be a list")
    normalized: list[dict] = []
    seen_ids: set[str] = set()
    for item in data:
        schedule = validate_vacation_schedule(item)
        schedule_id = schedule["id"]
        if schedule_id in seen_ids:
            raise ValueError("duplicate_schedule_id")
        seen_ids.add(schedule_id)
        normalized.append(_storage_vacation_schedule_payload(schedule))
    return normalized


def _storage_action_schedule_payload(normalized: dict) -> dict:
    payload = {
        "id": normalized["id"],
        "name": normalized.get("name") or "",
        "enabled": bool(normalized.get("enabled", True)),
        "days": list(normalized.get("days", [])),
        "start_time": normalized.get("start_time"),
        "mode_filter": copy.deepcopy(normalized.get("mode_filter", {"mode": "always", "modes": []})),
        "start_actions": copy.deepcopy(normalized.get("start_actions", [])),
        "end_actions": copy.deepcopy(normalized.get("end_actions", [])),
        "end_actions_origin": normalized.get("end_actions_origin") or "custom",
        "revision": max(1, int(normalized.get("revision", 1) or 1)),
        "last_run_at": normalized.get("last_run_at"),
        "last_result": copy.deepcopy(normalized.get("last_result")),
    }
    if normalized.get("end_time"):
        payload["end_time"] = normalized.get("end_time")
    payload.update(recipe_extension_payload("action", normalized))
    if isinstance(normalized.get("dependency_suspension"), dict):
        payload["dependency_suspension"] = copy.deepcopy(normalized["dependency_suspension"])
    return payload


def _normalize_action_schedule_update(data) -> list[dict]:
    if not isinstance(data, list):
        raise ValueError("recipes_action_schedules data must be a list")
    normalized: list[dict] = []
    seen_ids: set[str] = set()
    for item in data:
        schedule = validate_action_schedule(item)
        schedule_id = schedule["id"]
        if schedule_id in seen_ids:
            raise ValueError("duplicate_schedule_id")
        seen_ids.add(schedule_id)
        normalized.append(_storage_action_schedule_payload(schedule))
    return normalized


def _storage_alarm_schedule_payload(normalized: dict) -> dict:
    payload = {
        "id": normalized["id"],
        "name": normalized.get("name") or "",
        "enabled": bool(normalized.get("enabled", True)),
        "action": normalized.get("action") or "",
        "days": list(normalized.get("days", [])),
        "time": normalized.get("time"),
        "timezone": normalized.get("timezone") or "",
        "authorization": copy.deepcopy(normalized.get("authorization")),
        "allow_scheduled_disarm": bool(normalized.get("allow_scheduled_disarm", False)),
        "cooldown_seconds": int(normalized.get("cooldown_seconds", 60) or 0),
        "success_actions": copy.deepcopy(normalized.get("success_actions", [])),
        "revision": max(1, int(normalized.get("revision", 1) or 1)),
        "last_run_at": normalized.get("last_run_at"),
        "last_result": copy.deepcopy(normalized.get("last_result")),
    }
    payload.update(recipe_extension_payload("alarm", normalized))
    if isinstance(normalized.get("dependency_suspension"), dict):
        payload["dependency_suspension"] = copy.deepcopy(normalized["dependency_suspension"])
    return payload


def _normalize_alarm_schedule_update(data, existing=None) -> list[dict]:
    if not isinstance(data, list):
        raise ValueError("recipes_alarm_schedules data must be a list")
    existing_by_id = {
        str((item or {}).get("id") or (item or {}).get("schedule_id") or "").strip(): item
        for item in (existing or [])
        if isinstance(item, dict)
    }
    normalized: list[dict] = []
    seen_ids: set[str] = set()
    for item in data:
        candidate = copy.deepcopy(item) if isinstance(item, dict) else item
        if isinstance(candidate, dict):
            schedule_id = str(candidate.get("id") or candidate.get("schedule_id") or "").strip()
            previous = existing_by_id.get(schedule_id)
            # Approval is server-owned; a client cannot supply one.
            candidate.pop("authorization", None)
            if previous and isinstance(previous.get("authorization"), dict):
                candidate["authorization"] = copy.deepcopy(previous["authorization"])
            candidate.pop("pin", None)
            candidate.pop("pin_policy", None)
        schedule = validate_alarm_schedule(candidate)
        schedule_id = schedule["id"]
        if schedule_id in seen_ids:
            raise ValueError("duplicate_schedule_id")
        seen_ids.add(schedule_id)
        previous = existing_by_id.get(schedule_id)
        if previous and isinstance(schedule.get("authorization"), dict):
            previous_fingerprint = str(
                (previous.get("authorization") or {}).get("fingerprint") or ""
            )
            if previous_fingerprint and previous_fingerprint != alarm_schedule_approval_fingerprint(schedule):
                schedule["authorization"] = {
                    **copy.deepcopy(schedule["authorization"]),
                    "status": "revoked",
                    "revoked_reason": "schedule_changed",
                }
        normalized.append(_storage_alarm_schedule_payload(schedule))
    return normalized


def _normalize_smart_arm_triggers_update(data, existing: dict | None = None) -> dict:
    if not isinstance(data, dict):
        raise ValueError("recipes_smart_arm_triggers data must be an object")
    return validate_smart_arm_config_update(data, existing)


_RECIPE_MUTATION_COLLECTIONS = {
    "alarm_reactions",
    "action_schedules",
    "vacation_schedules",
    "alarm_schedules",
    ACTION_TAGS,
}


def _recipe_record_id(record: dict) -> str:
    return str((record or {}).get("id") or (record or {}).get("schedule_id") or "").strip()


def _storage_alarm_reaction_payload(record: dict) -> dict:
    projected = project_alarm_reaction(record)
    errors = projected.get("validation_errors") or []
    if errors:
        raise ValueError(errors[0])
    return alarm_reaction_storage_payload(projected)


def _recipe_record_payload(collection: str, record: dict) -> dict:
    if collection == "alarm_reactions":
        return _storage_alarm_reaction_payload(record)
    if collection == "action_schedules":
        return _storage_action_schedule_payload(validate_action_schedule(record))
    if collection == "vacation_schedules":
        return _storage_vacation_schedule_payload(validate_vacation_schedule(record))
    if collection == "alarm_schedules":
        return _storage_alarm_schedule_payload(validate_alarm_schedule(record))
    if collection == ACTION_TAGS:
        return action_tag_storage_payload(record)
    raise ValueError("invalid_recipe_collection")


RECIPE_MUTATION_OPERATIONS = frozenset({
    "upsert", "delete", "set_enabled", "set_manual",
    "regenerate_end_actions", "approve", "skip_next", "clear_skip", "rearm",
})
_SKIPPABLE_COLLECTIONS = {"alarm_schedules", "action_schedules"}


def _inspect_record(collection: str, record: dict) -> dict:
    if collection == "alarm_reactions":
        return project_alarm_reaction(record)
    if collection == "action_schedules":
        return inspect_action_schedule(record)
    if collection == "vacation_schedules":
        return inspect_vacation_schedule(record)
    if collection == ACTION_TAGS:
        return project_action_tag(record)
    return inspect_alarm_schedule(record)


def _assert_can_still_run(collection: str, record: dict, *, engine, today: date | None) -> None:
    """An enabled one-time or dated recipe must have a run left."""
    if not record.get("enabled", True):
        return
    inspected = _inspect_record(collection, record)
    recurrence = inspected.get("recurrence") or {}
    if recurrence.get("type") == "once":
        if engine is not None:
            occurrence = (
                engine.next_alarm_occurrence(inspected)
                if collection == "alarm_schedules"
                else engine.next_occurrence(inspected, phase="start")
            )
            if occurrence is None:
                raise ValueError("once_date_in_past")
        elif today is not None and recurrence.get("date") and recurrence["date"] < today.isoformat():
            raise ValueError("once_date_in_past")
    date_range = inspected.get("date_range")
    if isinstance(date_range, dict) and not date_range.get("invalid") and today is not None:
        if date_range["end_date"] < today.isoformat():
            raise ValueError("date_range_in_past")


def _apply_recipe_mutation(
    storage,
    data: dict,
    *,
    approved_by: str | None = None,
    engine=None,
    today: date | None = None,
) -> dict:
    """Apply one recipe change to stored configuration.

    ``engine`` (the running RecipeEngine) resolves next occurrences for
    one-time schedules and "skip next run"; ``today`` is Home Assistant's
    local date for the date checks.
    """
    collection = str(data.get("collection") or "").strip()
    operation = str(data.get("action") or "").strip().lower()
    if collection not in _RECIPE_MUTATION_COLLECTIONS:
        raise ValueError("invalid_recipe_collection")
    if operation not in RECIPE_MUTATION_OPERATIONS:
        raise ValueError("invalid_recipe_mutation")
    if today is None and engine is not None:
        today = engine.local_today()
    recipes = storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})
    records = recipes.setdefault(collection, [])
    if not isinstance(records, list):
        raise ValueError("invalid_recipe_collection_storage")
    record_id = str(data.get("id") or _recipe_record_id(data.get("record") or {})).strip()
    if not record_id:
        raise ValueError("recipe_id_required")
    index = next(
        (idx for idx, item in enumerate(records) if _recipe_record_id(item) == record_id),
        -1,
    )
    current = records[index] if index >= 0 and isinstance(records[index], dict) else None
    expected_revision = data.get("expected_revision")
    if expected_revision is not None:
        if current is None:
            raise KeyError("recipe_not_found")
        try:
            if int(current.get("revision", 1) or 1) != int(expected_revision):
                raise RuntimeError("stale_recipe_revision")
        except (TypeError, ValueError) as exc:
            raise ValueError("invalid_recipe_revision") from exc

    if operation == "delete":
        if current is None:
            raise KeyError("recipe_not_found")
        removed = records.pop(index)
        return {"action": operation, "collection": collection, "id": record_id, "removed": removed}

    if operation == "upsert":
        candidate = copy.deepcopy(data.get("record"))
        if not isinstance(candidate, dict):
            raise ValueError("recipe_record_required")
        candidate["id"] = record_id
        # Server-owned fields never come from the client: run results,
        # completion, the skipped run, dependency suspension and, above all,
        # an alarm schedule's approval, which only "approve" (with an
        # administrator PIN) may create. An edit that turns a completed recipe
        # back on re-arms it; otherwise the completion is kept.
        for key in ("completed_at", "last_run_at", "last_result", "started_date", "skip_next",
                    "dependency_suspension", "authorization", "link"):
            candidate.pop(key, None)
        if collection == ACTION_TAGS:
            # Which real tag this is comes from a scan or a choice, never from
            # the record itself. A new tag gets its own code.
            if data.get("link") is not None:
                candidate["link"] = resolve_link(
                    storage, data["link"], record_id=record_id, hass=getattr(engine, "_hass", None),
                )
            else:
                candidate["link"] = copy.deepcopy((current or {}).get("link")) or new_link()
        if current:
            candidate["last_run_at"] = current.get("last_run_at")
            candidate["started_date"] = current.get("started_date")
            candidate["last_result"] = copy.deepcopy(current.get("last_result"))
            if current.get("completed_at") and candidate.get("enabled") is False:
                candidate["completed_at"] = current["completed_at"]
            if collection in _SKIPPABLE_COLLECTIONS and isinstance(current.get("skip_next"), dict):
                candidate["skip_next"] = copy.deepcopy(current["skip_next"])
            if isinstance(current.get("dependency_suspension"), dict):
                candidate["dependency_suspension"] = copy.deepcopy(current["dependency_suspension"])
            if collection == "alarm_schedules" and isinstance(current.get("authorization"), dict):
                candidate["authorization"] = copy.deepcopy(current["authorization"])
        candidate["revision"] = (
            max(1, int(current.get("revision", 1) or 1)) + 1
            if current is not None
            else 1
        )
        normalized = _recipe_record_payload(collection, candidate)
        _assert_can_still_run(collection, normalized, engine=engine, today=today)
        if collection == "alarm_schedules" and current:
            previous = inspect_alarm_schedule(current)
            if (
                isinstance(normalized.get("authorization"), dict)
                and alarm_schedule_approval_fingerprint(previous)
                != alarm_schedule_approval_fingerprint(normalized)
            ):
                normalized["authorization"] = {
                    **copy.deepcopy(normalized["authorization"]),
                    "status": "revoked",
                    "revoked_reason": "schedule_changed",
                }
                normalized["enabled"] = False
        if current is None:
            if len(records) >= 128:
                raise ValueError("recipe_collection_limit_reached")
            records.append(normalized)
        else:
            records[index] = normalized
        return {"action": operation, "collection": collection, "id": record_id, "record": normalized}

    if current is None:
        raise KeyError("recipe_not_found")
    candidate = copy.deepcopy(current)
    candidate["revision"] = max(1, int(current.get("revision", 1) or 1)) + 1

    if operation == "set_enabled":
        enabled = data.get("enabled")
        if not isinstance(enabled, bool):
            raise ValueError("enabled_must_be_boolean")
        inspected = _inspect_record(collection, candidate)
        if enabled and inspected.get("operational_state") != "active":
            raise RuntimeError("recipe_not_operational")
        candidate["enabled"] = enabled
        if enabled:
            candidate.pop("completed_at", None)
            _assert_can_still_run(collection, candidate, engine=engine, today=today)
    elif operation == "set_manual":
        if collection != "vacation_schedules":
            raise ValueError("manual_state_not_supported")
        manual_on = data.get("manual_on")
        if not isinstance(manual_on, bool):
            raise ValueError("manual_on_must_be_boolean")
        candidate["manual_on"] = manual_on
    elif operation == "regenerate_end_actions":
        if collection not in {"action_schedules", "vacation_schedules"}:
            raise ValueError("end_actions_not_supported")
        candidate["end_actions"] = build_recipe_end_actions(candidate.get("start_actions") or [])
        candidate["end_actions_origin"] = "generated"
    elif operation == "rearm":
        if collection == ACTION_TAGS:
            raise ValueError("rearm_not_supported")
        inspected = _inspect_record(collection, candidate)
        if inspected.get("operational_state") != "active":
            raise RuntimeError("recipe_not_operational")
        candidate["enabled"] = True
        candidate.pop("completed_at", None)
        _assert_can_still_run(collection, candidate, engine=engine, today=today)
    elif operation == "skip_next":
        if collection not in _SKIPPABLE_COLLECTIONS:
            raise ValueError("skip_not_supported")
        if engine is None:
            raise RuntimeError("scheduler_unavailable")
        occurrence = engine.next_occurrence_date(collection, current)
        if not occurrence:
            raise RuntimeError("no_next_run")
        candidate["skip_next"] = {"date": occurrence}
    elif operation == "clear_skip":
        if collection not in _SKIPPABLE_COLLECTIONS:
            raise ValueError("skip_not_supported")
        candidate["skip_next"] = None
    elif operation == "approve":
        if collection != "alarm_schedules":
            raise ValueError("approval_not_supported")
        if not approved_by:
            raise PermissionError("admin_approval_required")
        inspected = validate_alarm_schedule(candidate)
        candidate["authorization"] = build_alarm_schedule_approval(
            inspected,
            approved_by=approved_by,
            approved_at=utcnow().isoformat(timespec="seconds"),
        )
        candidate["enabled"] = False

    normalized = _recipe_record_payload(collection, candidate)
    records[index] = normalized
    return {"action": operation, "collection": collection, "id": record_id, "record": normalized}


# Public names for other callers (the RUBISE app service).
apply_recipe_mutation = _apply_recipe_mutation
RECIPE_MUTATION_COLLECTIONS = _RECIPE_MUTATION_COLLECTIONS
recipe_record_id = _recipe_record_id
