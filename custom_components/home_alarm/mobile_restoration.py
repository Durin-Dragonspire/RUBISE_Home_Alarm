"""Non-authoritative, allowlisted preferences retained through revocation."""

import copy
import logging
from datetime import datetime, timezone

SETTINGS = frozenset({
    "language", "language_schema_version", "language_mode", "language_explicit",
    "observed_device_locale", "resolved_language", "notification_mode",
    "severity_modes", "alarm_presentation", "action_input", "subscriptions",
    "skip_own_actions", "event_modes", "push_fallback",
})


def capture_restoration_capsule(data, record, generation):
    if record.get("status") == "revoked":
        return
    record.pop("restoration_capsule", None)
    if not record.get("assigned_user_id"):
        return
    try:
        _capture(data, record, generation)
    except (AttributeError, KeyError, TypeError, ValueError):
        # Broken preferences must not prevent revocation, and an older owner's
        # capsule must never be retained as recovery evidence for this owner.
        logging.getLogger(__name__).warning("RUBISE restoration preferences unavailable during revocation")


def _capture(data, record, generation):
    target_id = record.get("native_target_id")
    target = data.get("notifications", {}).get("devices", {}).get(target_id, {})
    reporting = record.get("location_reporting")
    record["restoration_capsule"] = {
        "version": 1, "owner_user_id": record["assigned_user_id"],
        "ha_user_id": record.get("ha_user_id"),
        "installation_id": record.get("installation_id"),
        "server_generation": generation,
        "captured_at": datetime.now(timezone.utc).isoformat(timespec="milliseconds"),
        "target_id": target_id,
        "notification_enabled": target.get("enabled") is True,
        "settings": {key: copy.deepcopy(value)
                     for key, value in (target.get("settings") or {}).items()
                     if key in SETTINGS},
        "location_reporting": copy.deepcopy(reporting) if isinstance(reporting, dict) else None,
        **({"departure_grace_meters": record["departure_grace_meters"]}
           if type(record.get("departure_grace_meters")) is int else {}),
        "groups": [{"id": group_id,
                    "members_after": [member for member in members if member != target_id]}
                   for group_id, members in data.get("notifications", {}).get("groups", {}).items()
                   if group_id not in {"all", "security_admin"} and isinstance(members, list)
                   and target_id in members
                   and data.get("notifications", {}).get("group_metadata", {}).get(group_id, {}).get("self_join") is True],
        "departure_routes": {rule["id"]: {
            "notification_target": copy.deepcopy(rule.get("notification_target")),
            "quick_arm_device_id": rule.get("quick_arm_device_id")}
            for rule in data.get("sensor_manager", {}).get("recipes", {}).get(
                "smart_arm_triggers", {}).get("location_aware_arming", {}).get("profiles", [])
            if isinstance(rule, dict) and rule.get("owner_device_id") == record.get("device_id")},
    }
