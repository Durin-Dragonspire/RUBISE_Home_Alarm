"""Shared classification rules for user-facing Alarm History views."""

from __future__ import annotations

from collections.abc import Iterable, Mapping
from typing import Any


# These records belong to Phone Departure diagnostics. They stay in storage and
# its dedicated diagnostic history, but are not user actions or alarm events.
INTERNAL_PHONE_DEPARTURE_DIAGNOSTIC_ACTIONS = frozenset({
    "location_aware_location_refresh_requested",
    "location_aware_location_refresh_no_timely_response",
    "location_aware_location_refresh_completed",
})

# Authentication attempts are genuine user activity even when the actor cannot
# be resolved (for example, an invalid PIN has no user record by design).
UNATTRIBUTED_USER_ACTIONS = frozenset({
    "command_pin_cancelled",
    "failed_pin",
    "locked",
    "locked_out",
})


def is_internal_history_diagnostic(entry_or_action: Mapping[str, Any] | str | None) -> bool:
    """Return whether a record is one of the explicitly internal diagnostics."""
    if isinstance(entry_or_action, str):
        action = entry_or_action
    elif isinstance(entry_or_action, Mapping):
        action = entry_or_action.get("action")
    else:
        action = None
    return isinstance(action, str) and action in INTERNAL_PHONE_DEPARTURE_DIAGNOSTIC_ACTIONS


def is_genuine_user_activity(entry: Mapping[str, Any] | None) -> bool:
    """Return whether an activity-log record belongs in the Users view."""
    if not isinstance(entry, Mapping) or is_internal_history_diagnostic(entry):
        return False
    action = entry.get("action")
    if isinstance(action, str) and action in UNATTRIBUTED_USER_ACTIONS:
        return True
    return any(entry.get(key) for key in ("user_id", "user_name", "ha_user_id", "ha_user_name"))


def classify_history_event(entry: Mapping[str, Any] | None) -> dict[str, Any]:
    """Return stable view flags for a mixed user/system activity record."""
    internal = is_internal_history_diagnostic(entry)
    user_action = is_genuine_user_activity(entry)
    return {
        "view_category": (
            "phone_departure_diagnostic" if internal
            else "user_action" if user_action
            else "system_event"
        ),
        "is_user_action": user_action,
        "is_internal_diagnostic": internal,
        "show_in_timeline": not internal,
        "show_in_users": user_action,
        "show_in_sensors": False,
        "show_in_alarm_incident": False,
    }


def visible_user_activity_entries(entries: Iterable[Mapping[str, Any]] | None) -> list[Mapping[str, Any]]:
    """Return genuine user records without mutating the input collection."""
    return [entry for entry in entries or () if classify_history_event(entry)["show_in_users"]]


def visible_timeline_activity_entries(entries: Iterable[Mapping[str, Any]] | None) -> list[Mapping[str, Any]]:
    """Return all ordinary timeline records, including unknown system events."""
    return [entry for entry in entries or () if classify_history_event(entry)["show_in_timeline"]]


def count_visible_user_activity(log: Mapping[str, Iterable[Mapping[str, Any]]] | None) -> int:
    """Count user-facing records across a day-keyed user activity log."""
    return sum(len(visible_user_activity_entries(entries)) for entries in (log or {}).values())


def count_visible_timeline_activity(log: Mapping[str, Iterable[Mapping[str, Any]]] | None) -> int:
    """Count mixed user/system records shown in ordinary Timeline history."""
    return sum(len(visible_timeline_activity_entries(entries)) for entries in (log or {}).values())


def count_internal_history_diagnostics(log: Mapping[str, Iterable[Mapping[str, Any]]] | None) -> int:
    """Count retained internal records for accurately labelled maintenance data."""
    return sum(
        1
        for entries in (log or {}).values()
        for entry in entries or ()
        if is_internal_history_diagnostic(entry)
    )
