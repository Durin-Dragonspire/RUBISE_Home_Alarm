from __future__ import annotations

import copy
import csv
import io
import json
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any


DEFAULT_AUDIT_LOG = {
    "enabled": True,
    "retention_days": 180,
    "max_entries": 2000,
    "entries": [],
}

SENSITIVE_TERMS = (
    "pin",
    "code",
    "password",
    "secret",
    "token",
    "key",
    "credential",
    "hash",
    "rfid_uid",
    "fingerprint",
    "encryption",
    "api_key",
    "mqtt_password",
    "config_lock_password",
)

SECTION_CATEGORIES = {
    "users_add": "users",
    "users_edit": "users",
    "users_set_pin": "users",
    "users_remove": "users",
    "users_absence": "users",
    "modes": "modes",
    "arming_policy": "modes",
    "zones": "zones",
    "zones_delete": "zones",
    "sensor_manager_add": "sensors",
    "sensor_manager_edit": "sensors",
    "sensor_manager_delete": "sensors",
    "sensor_manager_reset_stats": "sensors",
    "sensor_manager_clear_history": "sensors",
    "sensor_alerts": "sensor_alerts",
    "notifications": "notifications",
    "escalation": "escalation",
    "notification_groups": "notifications",
    "notification_devices": "notifications",
    "notification_templates": "notification_templates",
    "notification_history_settings": "notifications",
    "recipes_alarm_reactions": "recipes",
    "recipes_input_adapters": "recipes",
    "recipes_action_schedules": "recipes",
    "recipes_vacation_schedules": "recipes",
    "recipes_alarm_schedules": "recipes",
    "recipes_smart_arm_triggers": "smart_arm_triggers",
    "action_targets": "recipes",
    "device_capability_registry": "device_capability_registry",
    "device_capability_target": "device_capability_registry",
    "external_event_sources": "recipes",
    "security": "system",
    "security_sos": "sos_duress",
    "security_sos_sources": "sos_duress",
    "security_sos_set_pin": "sos_duress",
    "rf_bridge_settings": "rf_bridge",
    "mqtt": "mqtt",
    "compatibility": "system",
    "ui": "system",
    "activity_coalescing": "history",
    "ui_panels": "history",
    "config_lock": "config_lock",
    "audit_log_settings": "audit_log",
}

CATEGORY_LABELS = {
    "users": "Users",
    "modes": "Modes",
    "zones": "Zones",
    "sensors": "Sensors",
    "sensor_alerts": "Sensor Alerts",
    "notifications": "Notifications",
    "notification_templates": "Notification Templates",
    "escalation": "Escalation",
    "recipes": "Recipes",
    "smart_arm_triggers": "Smart Arm Triggers",
    "sos_duress": "SOS / Duress",
    "rf_bridge": "RF Bridge",
    "esphome": "ESPHome Manager",
    "mqtt": "MQTT",
    "alarm_card": "Alarm Card",
    "system": "System",
    "config_lock": "Config Lock",
    "backup_restore": "Backup / Restore",
    "guided_setup": "Guided Setup",
    "history": "History",
    "audit_log": "Configuration Audit Log",
    "device_capability_registry": "Device Capability Registry",
}

ACTION_LABELS = {
    "created": "created",
    "updated": "updated",
    "deleted": "deleted",
    "enabled": "enabled",
    "disabled": "disabled",
    "exported": "exported",
    "restored": "restored",
    "purged": "purged",
}


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def ensure_audit_log(data: dict | None) -> dict:
    target = data if isinstance(data, dict) else {}
    audit = target.setdefault("audit_log", {})
    if not isinstance(audit, dict):
        audit = {}
        target["audit_log"] = audit
    for key, value in DEFAULT_AUDIT_LOG.items():
        audit.setdefault(key, copy.deepcopy(value))
    if not isinstance(audit.get("entries"), list):
        audit["entries"] = []
    enabled = audit.get("enabled", True)
    audit["enabled"] = enabled if isinstance(enabled, bool) else True
    try:
        audit["retention_days"] = int(audit.get("retention_days", 180))
    except (TypeError, ValueError):
        audit["retention_days"] = 180
    try:
        audit["max_entries"] = int(audit.get("max_entries", 2000))
    except (TypeError, ValueError):
        audit["max_entries"] = 2000
    audit["max_entries"] = max(1, min(10000, audit["max_entries"]))
    return audit


def category_for_section(section: str | None) -> str:
    return SECTION_CATEGORIES.get(str(section or "").strip(), "system")


def _deepcopy(value: Any) -> Any:
    return copy.deepcopy(value)


def snapshot_for_section(data: dict, section: str | None) -> Any:
    section = str(section or "").strip()
    sensor_manager = data.get("sensor_manager") if isinstance(data.get("sensor_manager"), dict) else {}
    recipes = sensor_manager.get("recipes") if isinstance(sensor_manager.get("recipes"), dict) else {}
    notifications = data.get("notifications") if isinstance(data.get("notifications"), dict) else {}
    security = data.get("security") if isinstance(data.get("security"), dict) else {}
    ui = data.get("ui") if isinstance(data.get("ui"), dict) else {}

    if section.startswith("users_"):
        return _deepcopy(data.get("users", []))
    if section in {"modes"}:
        return _deepcopy({"modes": data.get("modes", {})})
    if section == "arming_policy":
        return _deepcopy(data.get("arming_policy", {}))
    if section.startswith("zones"):
        return _deepcopy(data.get("zones", {}))
    if section.startswith("notification_") or section == "notifications":
        if section == "notification_history_settings":
            history = notifications.get("history", {})
            return _deepcopy({key: history.get(key) for key in (
                "retention_days", "store_message_preview", "receipt_threshold_minutes",
            )})
        return _deepcopy(notifications)
    if section == "escalation":
        return _deepcopy(data.get("escalation", {}))
    if section == "sensor_alerts":
        return _deepcopy(notifications.get("sensor_alerts", {}))
    if section.startswith("security_sos"):
        return _deepcopy(security.get("sos", {}))
    if section == "security":
        return _deepcopy(security)
    if section.startswith("sensor_manager"):
        return _deepcopy(sensor_manager.get("sensors", {}))
    if section.startswith("recipes_"):
        snapshot = _deepcopy(recipes)
        for tag in snapshot.get("action_tags") or []:
            # Show that the tag's code changed, never the code.
            if isinstance(tag, dict) and isinstance(tag.get("link"), dict):
                tag["link_code"] = tag.pop("link")
        return snapshot
    if section in {"action_targets", "external_event_sources"}:
        return _deepcopy(sensor_manager.get(section, []))
    if section in {"device_capability_registry", "device_capability_target"}:
        return _deepcopy(data.get("device_capability_registry", {}))
    if section == "rf_bridge_settings":
        return _deepcopy(data.get("rf_bridge", {}))
    if section == "mqtt":
        return _deepcopy(data.get("mqtt", {}))
    if section == "compatibility":
        return _deepcopy(data.get("compatibility", {}))
    if section == "ui":
        return _deepcopy(ui)
    if section == "ui_panels":
        return _deepcopy(data.get("ui_panels", {}))
    if section == "config_lock":
        return _deepcopy(data.get("config_lock", {}))
    if section == "audit_log_settings":
        audit = data.get("audit_log", {})
        return _deepcopy({key: audit.get(key) for key in (
            "enabled", "retention_days", "max_entries",
        )})
    return _deepcopy(data.get(section, {}))


def is_sensitive_path(path: str | None) -> bool:
    normalized = str(path or "").replace("-", "_").lower()
    return any(term in normalized for term in SENSITIVE_TERMS)


def _redact_nested(value: Any) -> Any:
    """Redact sensitive fields nested inside a change value.

    A whole-record change (for example adding a user) is recorded at a
    non-sensitive path such as ``users``, so its value must not carry the
    record's PIN hash, tokens, or other secrets.
    """
    if isinstance(value, dict):
        return {
            key: ("[redacted]" if item not in (None, "", [], {}) else item)
            if is_sensitive_path(str(key)) else _redact_nested(item)
            for key, item in value.items()
        }
    if isinstance(value, list):
        return [_redact_nested(item) for item in value]
    return value


def _sensitive_display(value: Any, changed_pair: bool = False) -> str:
    if changed_pair and value not in (None, "", False, [], {}):
        return "Changed"
    return "Set" if value not in (None, "", False, [], {}) else "Not set"


def _display_value(path: str, value: Any, *, changed_pair: bool = False) -> str:
    if is_sensitive_path(path):
        return _sensitive_display(value, changed_pair=changed_pair)
    if value is None:
        return "Not set"
    if isinstance(value, bool):
        return "Enabled" if value else "Disabled"
    if isinstance(value, (int, float)):
        if path.endswith("_seconds") or path.endswith(".seconds") or path.endswith("_delay") or path.endswith(".delay"):
            return f"{value}s"
        return str(value)
    if isinstance(value, str):
        return value if value else "Empty"
    if isinstance(value, list):
        return f"{len(value)} item(s)"
    if isinstance(value, dict):
        return f"{len(value)} field(s)"
    return str(value)


def _label_from_path(path: str) -> str:
    leaf = str(path or "").split(".")[-1]
    leaf = leaf.replace("_", " ").replace("-", " ").strip()
    return leaf[:1].upper() + leaf[1:] if leaf else "Value"


def _canonical(value: Any) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), default=str)


def _change(path: str, before: Any, after: Any) -> dict:
    sensitive = is_sensitive_path(path)
    changed_pair = sensitive and before not in (None, "", False, [], {}) and after not in (None, "", False, [], {})
    return {
        "path": path,
        "label": _label_from_path(path),
        "before": None if sensitive else _redact_nested(copy.deepcopy(before)),
        "after": None if sensitive else _redact_nested(copy.deepcopy(after)),
        "before_display": _display_value(path, before, changed_pair=changed_pair),
        "after_display": _display_value(path, after, changed_pair=changed_pair),
        "sensitive": sensitive,
    }


def build_config_diff(before: Any, after: Any, *, path: str = "", max_changes: int = 200) -> list[dict]:
    if _canonical(before) == _canonical(after):
        return []
    changes: list[dict] = []

    def walk(left: Any, right: Any, current_path: str) -> None:
        if len(changes) >= max_changes:
            return
        if _canonical(left) == _canonical(right):
            return
        if isinstance(left, dict) and isinstance(right, dict):
            for key in sorted(set(left) | set(right), key=str):
                next_path = f"{current_path}.{key}" if current_path else str(key)
                walk(left.get(key), right.get(key), next_path)
            return
        if isinstance(left, list) and isinstance(right, list):
            if len(left) == len(right) and len(left) <= 20:
                for index, (left_item, right_item) in enumerate(zip(left, right)):
                    next_path = f"{current_path}[{index}]"
                    walk(left_item, right_item, next_path)
                return
        changes.append(_change(current_path or "value", left, right))

    walk(before, after, path)
    if len(changes) >= max_changes:
        changes.append({
            "path": "audit.truncated",
            "label": "Additional changes",
            "before": None,
            "after": None,
            "before_display": "",
            "after_display": "Change list truncated",
            "sensitive": False,
        })
    return changes


def _actor_name(actor: dict | None) -> str:
    actor = actor if isinstance(actor, dict) else {}
    return (
        actor.get("alarm_user_name")
        or actor.get("ha_user_name")
        or actor.get("name")
        or "System"
    )


def format_audit_summary(entry: dict) -> str:
    actor = _actor_name(entry.get("actor"))
    action = str(entry.get("action") or "updated")
    target = entry.get("target") if isinstance(entry.get("target"), dict) else {}
    target_name = target.get("name") or target.get("id")
    category = CATEGORY_LABELS.get(str(entry.get("category") or ""), str(entry.get("category") or "configuration").replace("_", " ").title())
    changes = entry.get("changes") if isinstance(entry.get("changes"), list) else []

    if action == "exported":
        return f"{actor} exported {target_name or category}."
    if action == "restored":
        return f"{actor} restored {target_name or category}."
    if action == "purged":
        return f"{actor} purged {target_name or category}."
    if action == "enabled":
        return f"{actor} enabled {target_name or category}."
    if action == "disabled":
        return f"{actor} disabled {target_name or category}."
    if action == "created":
        return f"{actor} created {target_name or category}."
    if action == "deleted":
        return f"{actor} deleted {target_name or category}."

    subject = target_name or category
    if len(changes) == 1:
        change = changes[0]
        label = change.get("label") or "setting"
        before_display = change.get("before_display")
        after_display = change.get("after_display")
        if change.get("sensitive"):
            return f"{actor} changed {subject} {label}."
        return f"{actor} changed {subject} {label} from {before_display} to {after_display}."
    if changes:
        labels = [str(change.get("label") or change.get("path") or "setting") for change in changes[:3]]
        if len(changes) > 3:
            labels.append(f"{len(changes) - 3} more")
        return f"{actor} updated {subject}: {', '.join(labels)} changed."
    return f"{actor} updated {subject}."


def _sanitize_change(change: dict) -> dict:
    path = str(change.get("path") or "")
    before = change.get("before")
    after = change.get("after")
    if is_sensitive_path(path) or change.get("sensitive"):
        changed_pair = before not in (None, "", False, [], {}) and after not in (None, "", False, [], {})
        return {
            "path": path,
            "label": change.get("label") or _label_from_path(path),
            "before": None,
            "after": None,
            "before_display": change.get("before_display") or _display_value(path, before, changed_pair=changed_pair),
            "after_display": change.get("after_display") or _display_value(path, after, changed_pair=changed_pair),
            "sensitive": True,
        }
    clean = copy.deepcopy(change)
    clean["before"] = _redact_nested(clean.get("before"))
    clean["after"] = _redact_nested(clean.get("after"))
    clean.setdefault("label", _label_from_path(path))
    clean.setdefault("before_display", _display_value(path, before))
    clean.setdefault("after_display", _display_value(path, after))
    clean["sensitive"] = False
    return clean


def prune_audit_log(data: dict) -> None:
    audit = ensure_audit_log(data)
    entries = [entry for entry in audit.get("entries", []) if isinstance(entry, dict)]
    retention = int(audit.get("retention_days", 180) or 0)
    if retention > 0:
        cutoff = datetime.now(timezone.utc) - timedelta(days=retention)
        kept = []
        for entry in entries:
            created_at = _parse_filter_datetime(entry.get("created_at"))
            if created_at is None:
                created_at = datetime.now(timezone.utc)
            if created_at >= cutoff:
                kept.append(entry)
        entries = kept
    max_entries = int(audit.get("max_entries", 2000) or 2000)
    audit["entries"] = [_sanitize_entry(entry) for entry in entries[-max_entries:]]


def _sanitize_entry(entry: dict) -> dict:
    """Re-apply change redaction, including entries stored by older versions."""
    changes = entry.get("changes")
    if not isinstance(changes, list):
        return entry
    clean = dict(entry)
    clean["changes"] = [_sanitize_change(change) for change in changes if isinstance(change, dict)]
    return clean


def record_config_audit(
    data: dict,
    *,
    category: str,
    action: str = "updated",
    target_type: str | None = None,
    target_id: str | None = None,
    target_name: str | None = None,
    before: Any = None,
    after: Any = None,
    changes: list[dict] | None = None,
    actor: dict | None = None,
    metadata: dict | None = None,
    summary: str | None = None,
    force: bool = False,
) -> dict | None:
    audit = ensure_audit_log(data)
    action = str(action or "updated")
    category = str(category or "system")
    if not audit.get("enabled", True) and not force and category not in {"config_lock", "backup_restore", "audit_log"}:
        return None

    if changes is None:
        changes = build_config_diff(before, after, path=category)
    else:
        changes = [_sanitize_change(change) for change in changes if isinstance(change, dict)]

    if action in {"updated", "changed"} and not changes and not summary:
        return None

    entry = {
        "id": uuid.uuid4().hex,
        "created_at": now_iso(),
        "actor": actor if isinstance(actor, dict) else {"type": "unknown", "method": "unknown"},
        "category": category,
        "action": action,
        "target": {
            "type": target_type or category,
            "id": target_id,
            "name": target_name,
        },
        "changes": changes,
        "metadata": metadata if isinstance(metadata, dict) else {},
    }
    entry["summary"] = summary or format_audit_summary(entry)
    audit.setdefault("entries", []).append(entry)
    prune_audit_log(data)
    return entry


def update_audit_settings(data: dict, patch: dict, *, actor: dict | None = None) -> dict | None:
    if not isinstance(patch, dict):
        raise ValueError("audit_settings_must_be_object")
    unknown = sorted(set(patch) - {"enabled", "retention_days", "max_entries"})
    if unknown:
        raise ValueError(f"unknown_audit_setting:{','.join(unknown)}")
    audit = ensure_audit_log(data)
    before = {key: audit.get(key) for key in ("enabled", "retention_days", "max_entries")}
    if "enabled" in patch:
        enabled = patch.get("enabled")
        if not isinstance(enabled, bool):
            raise ValueError("audit_enabled_must_be_boolean")
        audit["enabled"] = enabled
    if "retention_days" in patch:
        raw = patch.get("retention_days")
        if isinstance(raw, bool):
            raise ValueError("invalid_audit_retention_days")
        audit["retention_days"] = 0 if str(raw).lower() in {"forever", "0"} else max(1, int(raw))
    if "max_entries" in patch:
        raw = patch.get("max_entries")
        if isinstance(raw, bool):
            raise ValueError("invalid_audit_max_entries")
        audit["max_entries"] = max(100, min(10000, int(raw)))
    after = {key: audit.get(key) for key in ("enabled", "retention_days", "max_entries")}
    action = "disabled" if before.get("enabled") and not after.get("enabled") else "updated"
    entry = record_config_audit(
        data,
        category="audit_log",
        action=action,
        target_type="audit_log",
        target_name="Configuration Audit Log",
        before=before,
        after=after,
        actor=actor,
        metadata={"source": "audit_settings"},
        force=True,
    )
    prune_audit_log(data)
    return entry


def purge_audit_entries(data: dict, *, older_than_days: int | None = None, actor: dict | None = None) -> tuple[int, dict | None]:
    audit = ensure_audit_log(data)
    entries = [entry for entry in audit.get("entries", []) if isinstance(entry, dict)]
    if older_than_days is None:
        removable = entries
        kept = []
    else:
        cutoff = datetime.now(timezone.utc) - timedelta(days=int(older_than_days))
        removable = []
        kept = []
        for entry in entries:
            created_at = _parse_filter_datetime(entry.get("created_at"))
            if created_at is None:
                created_at = datetime.now(timezone.utc)
            if created_at < cutoff:
                removable.append(entry)
            else:
                kept.append(entry)
    audit["entries"] = kept
    count = len(removable)
    entry = record_config_audit(
        data,
        category="audit_log",
        action="purged",
        target_type="audit_log",
        target_name="Configuration Audit Log",
        changes=[{
            "path": "audit_log.entries",
            "label": "Purged entries",
            "before": count,
            "after": 0,
            "before_display": str(count),
            "after_display": "0",
            "sensitive": False,
        }],
        actor=actor,
        metadata={"source": "audit_purge", "older_than_days": older_than_days},
        summary=f"{_actor_name(actor)} purged {count} configuration audit log entr{'y' if count == 1 else 'ies'}.",
        force=True,
    )
    return count, entry


def _parse_filter_datetime(value: Any, *, end_of_day: bool = False) -> datetime | None:
    text = str(value or "").strip()
    if not text:
        return None
    date_only = len(text) == 10
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    else:
        parsed = parsed.astimezone(timezone.utc)
    if date_only and end_of_day:
        parsed = parsed + timedelta(days=1) - timedelta(microseconds=1)
    return parsed


def _matches_filter(entry: dict, filters: dict) -> bool:
    category = str(filters.get("category") or "").strip()
    if category and category != "all" and entry.get("category") != category:
        return False
    action = str(filters.get("action") or "").strip()
    if action and action != "all" and entry.get("action") != action:
        return False
    target_type = str(filters.get("target_type") or "").strip()
    target = entry.get("target") if isinstance(entry.get("target"), dict) else {}
    if target_type and target_type != "all" and target.get("type") != target_type:
        return False
    actor_filter = str(filters.get("actor") or "").strip().lower()
    if actor_filter:
        actor = entry.get("actor") if isinstance(entry.get("actor"), dict) else {}
        haystack = " ".join(str(actor.get(key) or "") for key in ("ha_user_name", "alarm_user_name", "name", "method")).lower()
        if actor_filter not in haystack:
            return False
    search = str(filters.get("search") or "").strip().lower()
    if search:
        haystack = json.dumps(entry, default=str, ensure_ascii=False).lower()
        if search not in haystack:
            return False
    if filters.get("from") or filters.get("to"):
        created = _parse_filter_datetime(entry.get("created_at"))
        start = _parse_filter_datetime(filters.get("from"))
        end = _parse_filter_datetime(filters.get("to"), end_of_day=True)
        # Invalid boundaries or invalid entry timestamps must not silently
        # broaden a filtered/exported audit query.
        if created is None:
            return False
        if filters.get("from") and start is None:
            return False
        if filters.get("to") and end is None:
            return False
        if start is not None and created < start:
            return False
        if end is not None and created > end:
            return False
    return True


def _matching_audit_entries(audit: dict, filters: dict) -> list[dict]:
    """Every entry that passes the filters, newest first."""
    entries = [_sanitize_entry(copy.deepcopy(entry)) for entry in audit.get("entries", []) if isinstance(entry, dict)]
    entries.sort(key=lambda item: str(item.get("created_at") or ""), reverse=True)
    return [entry for entry in entries if _matches_filter(entry, filters)]


def filter_audit_entries(data: dict, filters: dict | None = None) -> dict:
    audit = ensure_audit_log(data)
    filters = filters if isinstance(filters, dict) else {}
    entries = _matching_audit_entries(audit, filters)
    try:
        offset = max(0, int(filters.get("cursor") or 0))
    except (TypeError, ValueError):
        offset = 0
    try:
        limit = max(1, min(500, int(filters.get("limit") or 100)))
    except (TypeError, ValueError):
        limit = 100
    page = entries[offset:offset + limit]
    next_offset = offset + limit if offset + limit < len(entries) else None
    return {
        "entries": page,
        "next_cursor": str(next_offset) if next_offset is not None else None,
        "total": len(entries),
        "settings": {key: audit.get(key) for key in ("enabled", "retention_days", "max_entries")},
    }


def export_audit_entries(data: dict, filters: dict | None = None, *, fmt: str = "json") -> dict:
    entries = _matching_audit_entries(ensure_audit_log(data), filters if isinstance(filters, dict) else {})
    fmt = str(fmt or "json").strip().lower()
    if fmt == "csv":
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=["created_at", "actor", "category", "action", "target", "summary"])
        writer.writeheader()
        for entry in entries:
            actor = entry.get("actor") if isinstance(entry.get("actor"), dict) else {}
            target = entry.get("target") if isinstance(entry.get("target"), dict) else {}
            writer.writerow({
                "created_at": entry.get("created_at"),
                "actor": _actor_name(actor),
                "category": entry.get("category"),
                "action": entry.get("action"),
                "target": target.get("name") or target.get("id") or "",
                "summary": entry.get("summary"),
            })
        return {"format": "csv", "content": output.getvalue()}
    return {"format": "json", "entries": entries}
