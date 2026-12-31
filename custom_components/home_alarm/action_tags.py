"""Action tags: RUBISE tags that say what to do.

An action tag is a recipe that starts with a scan. It never proves who scanned
it: arming and disarming always go through the normal, authorized command, and
the tag's steps follow only after the alarm accepted it (``tag_memory``).

Records live in ``sensor_manager.recipes.action_tags``. ``link`` ties a record
to a real tag. Its value never leaves the server except as a label for an
administrator (``action_tag_links.label_url``).
"""

from __future__ import annotations

import copy
import logging
from datetime import date, datetime
from typing import Any

from .action_tag_links import home_assistant_tags, link_of, records
from .recipe_engine import (
    ALARM_SCHEDULE_ACTIONS,
    DAY_IDS,
    MODE_FILTER_VALUES,
    RECIPE_ACTION_LIMIT,
    RECIPE_NAME_LIMIT,
    REACTION_MAX_COOLDOWN_SECONDS,
    _attach_operational_contract,
    _bounded_whole_number,
    _inspect_recipe_actions,
    _normalize_date_string,
    _normalize_day_id,
    _normalize_days,
    _normalize_mode_filter,
    _normalize_time_window,
)

_LOGGER = logging.getLogger(__name__)

COLLECTION = "action_tags"
ARM_ACTIONS = tuple(item for item in ALARM_SCHEDULE_ACTIONS if item != "disarm")
# "switch" arms while the alarm is off and disarms while it's on.
SWITCH = "switch"
WHO_VALUES = ("identity", "anyone")
# Readers on a wall. A phone's or Alarm Panel's own scan goes through the app.
READER_SOURCES = frozenset({"esphome", "mqtt", "home_assistant_tag"})
DEFAULT_COOLDOWN_SECONDS = 3
MAX_SELECTED = 64
# Steps that would arm, disarm or trigger the alarm around its own checks.
_ALARM_STEP_DOMAINS = frozenset({"alarm_control_panel", "home_alarm"})
# Steps worth a second look: they open the house, or can do anything.
_CONFIRM_DOMAINS = frozenset({"lock", "script", "automation", "valve"})
_CONFIRM_COVER_CLASSES = frozenset({"garage", "gate", "door"})

_OWN_TAG_PREFIX = "rubise-"

# ── Records ────────────────────────────────────────────────────────────────


def _ids(value: Any, code: str, errors: list[str]) -> list[str]:
    if value is None:
        return []
    if not isinstance(value, list) or len(value) > MAX_SELECTED or any(
        not isinstance(item, str) or not item.strip() or len(item) > 128 for item in value
    ):
        errors.append(code)
        return []
    return list(dict.fromkeys(item.strip() for item in value))


def inspect_action_tag(raw: dict) -> dict:
    """Return the record in its full form, link included. Server use only."""
    record = raw if isinstance(raw, dict) else {}
    errors: list[str] = []
    record_id = str(record.get("id") or "").strip()
    if not record_id:
        errors.append("id_required")
    name = record.get("name")
    if not isinstance(name, str) or not name.strip() or len(name.strip()) > RECIPE_NAME_LIMIT:
        errors.append("invalid_name")
    alarm_action = record.get("alarm_action") or None
    arm_action = record.get("arm_action") or None
    if alarm_action not in (None, SWITCH, *ALARM_SCHEDULE_ACTIONS):
        errors.append("invalid_alarm_action")
        alarm_action = None
    if alarm_action != SWITCH:
        arm_action = None
    elif arm_action not in ARM_ACTIONS:
        errors.append("invalid_alarm_action")
        arm_action = None
    actions, action_errors = _inspect_recipe_actions(record.get("actions"))
    errors.extend(action_errors)
    second_actions, action_errors = _inspect_recipe_actions(record.get("second_actions"))
    errors.extend(action_errors)
    if second_actions and alarm_action not in (None, SWITCH):
        # A tag that only arms, or only disarms, has no other turn.
        errors.append("second_actions_not_available")
    if any(action.get("domain") in _ALARM_STEP_DOMAINS for action in (*actions, *second_actions)):
        errors.append("alarm_step_not_allowed")
    who = record.get("who", "identity")
    if who not in WHO_VALUES:
        errors.append("invalid_who")
        who = "identity"
    link = link_of(record)
    for field in ("enabled", "start_home_assistant", "notify_admins"):
        if field in record and not isinstance(record.get(field), bool):
            errors.append(f"{field}_must_be_boolean")
    start_home_assistant = record.get("start_home_assistant") is True
    if (
        not alarm_action and not actions and not second_actions and not start_home_assistant
        and (link or {}).get("type") != "home_assistant"
    ):
        errors.append("action_required")
    days = record.get("days", list(DAY_IDS))
    if not isinstance(days, list) or any(_normalize_day_id(item) is None for item in days):
        errors.append("invalid_days")
        days = []
    days = _normalize_days(days)
    if not days:
        errors.append("days_required")
    window = _normalize_time_window(record.get("time_window"))
    if isinstance(window, dict) and window.get("invalid"):
        errors.append("invalid_time_window")
    mode_filter = _normalize_mode_filter(record.get("mode_filter", "always"))
    if mode_filter.get("mode") not in MODE_FILTER_VALUES:
        errors.append("invalid_mode_filter")
    end_date = record.get("end_date") or None
    if end_date is not None and _normalize_date_string(end_date) != end_date:
        errors.append("invalid_end_date")
        end_date = None
    view = {
        "id": record_id,
        "name": name.strip() if isinstance(name, str) else "",
        "enabled": record.get("enabled", True) is not False,
        "alarm_action": alarm_action,
        "arm_action": arm_action,
        "actions": actions,
        # Every other scan, or the disarming half of a tag that switches.
        "second_actions": second_actions,
        "who": who,
        "user_ids": _ids(record.get("user_ids"), "invalid_people", errors),
        "device_ids": _ids(record.get("device_ids"), "invalid_devices", errors),
        # Readers on the wall. None, unless an administrator chose some.
        "reader_ids": _ids(record.get("reader_ids"), "invalid_readers", errors),
        "days": days,
        "time_window": window,
        "mode_filter": mode_filter,
        "end_date": end_date,
        "cooldown_seconds": _bounded_whole_number(
            record, "cooldown_seconds", DEFAULT_COOLDOWN_SECONDS, REACTION_MAX_COOLDOWN_SECONDS,
            errors, "invalid_cooldown_seconds",
        ),
        "start_home_assistant": start_home_assistant,
        "notify_admins": record.get("notify_admins") is True,
        "link": link,
        "last_run_at": record.get("last_run_at") or None,
        "last_result": copy.deepcopy(record.get("last_result"))
        if isinstance(record.get("last_result"), dict) else None,
        "validation_errors": list(dict.fromkeys(errors)),
    }
    _attach_operational_contract(view, record, view["validation_errors"])
    return view


def project_action_tag(raw: dict) -> dict:
    """Return the record for any reader: what it's linked to, never the code."""
    view = inspect_action_tag(raw)
    link = view["link"]
    view["link"] = {"type": link["type"]} if link else None
    if link and link["type"] == "home_assistant":
        # Everyone who can open Home Assistant can list these IDs already.
        view["link"]["tag_id"] = link["value"]
    view["status"] = (
        "disabled" if not view["enabled"]
        else view["operational_state"] if view["operational_state"] != "active"
        else "ready"
    )
    return view


def action_tag_storage_payload(raw: dict) -> dict:
    """Return the validated stored form, or raise ValueError."""
    view = inspect_action_tag(raw)
    if view["validation_errors"]:
        raise ValueError(view["validation_errors"][0])
    payload = {
        key: copy.deepcopy(view[key])
        for key in ("id", "name", "enabled", "actions", "who", "cooldown_seconds", "revision")
    }
    for key in (
        "alarm_action", "arm_action", "second_actions", "user_ids", "device_ids", "reader_ids",
        "time_window", "end_date", "start_home_assistant", "notify_admins", "link", "last_run_at", "last_result", "dependency_suspension",
    ):
        if view.get(key):
            payload[key] = copy.deepcopy(view[key])
    if view["days"] != list(DAY_IDS):
        payload["days"] = view["days"]
    if view["mode_filter"].get("mode") != "always":
        payload["mode_filter"] = copy.deepcopy(view["mode_filter"])
    return payload


# ── What a scan would do ───────────────────────────────────────────────────


def alarm_change(record: dict, state: str | None, mode: str | None) -> tuple[str | None, bool]:
    """Return (alarm action to run now, whether the alarm is already there)."""
    action = record.get("alarm_action")
    if not action:
        return None, False
    if action == SWITCH:
        return (record["arm_action"] if state == "disarmed" else "disarm"), False
    if action == "disarm":
        return (None, True) if state == "disarmed" else ("disarm", False)
    wanted = f"armed_{action.removeprefix('arm_')}"
    if state == wanted or (state == "arming" and mode == wanted):
        return None, True
    return action, False


def possible_alarm_actions(record: dict) -> set[str]:
    action = record.get("alarm_action")
    if action == SWITCH:
        return {record["arm_action"], "disarm"}
    return {action} if action else set()


def uses_second_actions(record: dict, alarm_action: str | None, last_turn: int | None = None) -> bool:
    """Whether a scan now runs the tag's other actions."""
    if not record["second_actions"]:
        return False
    if record["alarm_action"] == SWITCH:
        return alarm_action == "disarm"
    return (last_turn or (record["last_result"] or {}).get("turn")) == 1


def same_settings(first: dict | None, second: dict | None) -> bool:
    """Whether nobody changed the tag. A run that ended meanwhile is no change."""
    def settings(record):
        return {
            key: value for key, value in (record or {}).items()
            if key not in {"last_run_at", "last_result"}
        }

    return settings(first) == settings(second)


def asks_who(record: dict) -> bool:
    return record["who"] != "anyone" or bool(record["user_ids"])


def needs_confirmation(hass, record: dict) -> bool:
    """Whether a step opens the house, or can do things RUBISE can't see.

    Counts both sets of actions: another scan can change whose turn it is.
    """
    states = getattr(hass, "states", None)
    for action in (*(record.get("actions") or []), *(record.get("second_actions") or [])):
        if action.get("type") == "event" or action.get("domain") in _CONFIRM_DOMAINS:
            return True
        if action.get("domain") == "cover":
            state = states.get(action.get("entity_id")) if hasattr(states, "get") else None
            device_class = (getattr(state, "attributes", None) or {}).get("device_class")
            if device_class in _CONFIRM_COVER_CLASSES:
                return True
    return False


def refusal(
    record: dict, *, engine, now: datetime | None = None, today: date | None = None,
    alarm_mode: str | None = None, check_mode: bool = True,
) -> str | None:
    """Why this tag may not run now, whoever scans it."""
    from .recipe_engine import _mode_filter_allows

    if record["validation_errors"] or record["operational_state"] != "active":
        return "tag_needs_attention"
    if not record["enabled"]:
        return "tag_paused"
    if engine is None:
        return "tag_unavailable"
    if record["end_date"] and (today or engine.local_today()).isoformat() > record["end_date"]:
        return "tag_expired"
    if not engine._within_days_and_window(record, now):
        return "tag_outside_schedule"
    if check_mode and not _mode_filter_allows(record["mode_filter"], alarm_mode):
        return "tag_wrong_mode"
    return None


# ── Home Assistant ─────────────────────────────────────────────────────────


def home_assistant_tag_id(record_id: str) -> str:
    return f"{_OWN_TAG_PREFIX}{record_id}"


def missing_home_assistant_tags(hass, storage) -> list[dict]:
    """The action tags that Home Assistant doesn't list by name yet.

    Automations choose from that list. Only Home Assistant's own ``tag/create``
    and ``tag/update`` commands may change it, so the panel sends those.
    """
    entries = {str(entry.unique_id): entry for entry in home_assistant_tags(hass)}
    missing = []
    for row in records(storage):
        if row.get("start_home_assistant") is not True:
            continue
        tag_id = home_assistant_tag_id(str(row.get("id") or ""))
        entry = entries.get(tag_id)
        # A first scan adds the tag too, but without its name.
        if entry is None or not entry.name:
            missing.append({
                "tag_id": tag_id, "name": str(row.get("name") or "RUBISE"), "exists": entry is not None,
            })
    return missing


def ready_made(hass, storage) -> list[dict]:
    """New tags to start from, filled in with devices this home really has."""
    from .device_capabilities import build_device_capability_registry

    try:
        registry = build_device_capability_registry(hass, storage.data)
    except Exception:  # noqa: BLE001 - only a head start is lost
        _LOGGER.debug("home_alarm: ready-made tags without devices", exc_info=True)
        registry = {}
    states = getattr(hass, "states", None)

    def opens_the_garage(entity_id: str) -> bool:
        state = states.get(entity_id) if hasattr(states, "get") else None
        return (getattr(state, "attributes", None) or {}).get("device_class") in {"garage", "gate"}

    def steps(domain: str, service: str) -> list[dict]:
        found = []
        for target in registry.get("registered_targets") or []:
            entity_id = str(target.get("entity_id") or "")
            if (
                target.get("enabled") is False or entity_id.split(".", 1)[0] != domain
                or domain == "cover" and not opens_the_garage(entity_id)
                or any(step["entity_id"] == entity_id for step in found)
            ):
                continue
            action = next((
                item for item in (target.get("capability") or {}).get("actions") or []
                if item.get("service") == service and item.get("supported") is not False
            ), None)
            if action:
                found.append({
                    "type": "service", "target_id": str(target.get("id") or ""),
                    "capability_id": action.get("id"), "entity_id": entity_id, "domain": domain,
                    "service": service, "params": {},
                })
        return found[:RECIPE_ACTION_LIMIT]

    lights_off = steps("light", "turn_off")
    starts = [
        {"id": "good_night", "record": {"alarm_action": "arm_night", "actions": lights_off}},
        {"id": "leaving", "record": {"alarm_action": "arm_away", "actions": lights_off}},
        {"id": "home", "record": {"alarm_action": "disarm", "actions": []}},
    ]
    if lights_off:
        starts.append({"id": "lights", "record": {
            "actions": lights_off, "second_actions": steps("light", "turn_on"), "who": "anyone",
        }})
    if garage := steps("cover", "open_cover"):
        starts.append({"id": "garage", "record": {
            "actions": garage, "second_actions": steps("cover", "close_cover"), "who": "identity",
        }})
    return [
        {"id": start["id"], "record": {
            "alarm_action": None, "second_actions": [], "who": "identity", **start["record"],
        }} for start in starts
    ]


def editor_options(hass, storage) -> dict:
    """What an administrator can choose from while editing a tag."""
    from .mobile_tags import home_assistant_tag_name, personal_tag

    users = storage.data.get("users") or []
    devices = (storage.data.get("mobile_app") or {}).get("devices") or {}
    registry = storage.data.get("credential_identity") or {}

    def personal(tag_id: str) -> bool:
        # A tag without content has its chip's number as its ID.
        return any(personal_tag(storage, code, tag_id) for code in ("ha_tag_v1", "nfc_uid_v1"))

    linked = {
        link["value"] for row in records(storage)
        if (link := link_of(row)) and link["type"] == "home_assistant"
    }
    return {
        "ready_made": ready_made(hass, storage),
        "readers": [
            {"id": str(reader["reader_id"]), "name": str(reader.get("name") or reader["reader_id"])}
            for reader in registry.get("readers") or []
            if isinstance(reader, dict) and reader.get("reader_id")
            and reader.get("source_type") in READER_SOURCES
            and reader.get("enabled", True) and reader.get("lifecycle_state", "active") == "active"
        ],
        "home_assistant_tags": [
            {
                "tag_id": tag_id, "name": home_assistant_tag_name(hass, tag_id),
                # What RUBISE already uses it for.
                "used_as": "action" if tag_id in linked
                else "personal" if personal(tag_id) else None,
            }
            # RUBISE's own entries exist only to start automations.
            for tag_id in [
                str(entry.unique_id) for entry in home_assistant_tags(hass)
                if not str(entry.unique_id).startswith(_OWN_TAG_PREFIX)
            ][:200]
        ],
        "missing_home_assistant_tags": missing_home_assistant_tags(hass, storage),
        "people": [
            {"id": str(user["id"]), "name": str(user.get("name") or user["id"])}
            for user in (users.values() if isinstance(users, dict) else users)
            if isinstance(user, dict) and user.get("id") and user.get("enabled", True) is not False
        ],
        "devices": [
            {
                "id": str(device_id),
                "name": str(item.get("admin_alias") or item.get("device_name") or device_id),
                "panel": item.get("usage_profile") == "shared_alarm_interface",
            }
            for device_id, item in devices.items()
            if isinstance(item, dict) and item.get("status") == "active"
            and item.get("usage_profile") in {"personal", "shared_alarm_interface"}
        ],
    }
