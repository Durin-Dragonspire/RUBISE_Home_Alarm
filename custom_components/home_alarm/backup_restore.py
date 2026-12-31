from __future__ import annotations

import copy
import hashlib
import json
import re
import uuid
from collections.abc import Callable
from datetime import datetime, timezone
from typing import Any

try:
    from .legacy_brand import migrate_legacy_brand
    from .open_sensors import normalize_arming_policy
    from .storage_compat import apply_legacy_delays_to_modes, project_legacy_delays
except ImportError:  # Standalone unit-test execution.
    from legacy_brand import migrate_legacy_brand
    from open_sensors import normalize_arming_policy
    from storage_compat import apply_legacy_delays_to_modes, project_legacy_delays


BACKUP_FORMAT = "rubise_home_alarm_backup"
# Backups made before the RUBISE rebrand (SPIKE Home Alarm) still restore.
LEGACY_BACKUP_FORMAT = "spike_home_alarm_backup"
BACKUP_VERSION = 1

SECTION_IDS = (
    "users",
    "credentials",
    "zones",
    "modes",
    "sensors",
    "sensor_alerts",
    "notifications",
    "notification_templates",
    "escalation",
    "recipes",
    "smart_arm_triggers",
    "sos_duress",
    "rf_bridge",
    "esphome_manager",
    "mqtt",
    "alarm_card",
    "history",
    "audit_log",
    "device_capabilities",
    "resource_lifecycle",
    "mobile_app",
    "system",
)

SCOPE_SECTIONS = {
    "full": SECTION_IDS,
    "core": ("users", "credentials", "zones", "modes", "sensors"),
    "rf_bridge": ("rf_bridge",),
    "notifications": ("notifications", "notification_templates", "escalation"),
    "recipes": ("recipes", "smart_arm_triggers"),
    "sos_duress": ("sos_duress",),
    "esphome_manager": ("esphome_manager",),
    "mqtt": ("mqtt",),
    "ui": ("alarm_card", "history", "system"),
    "audit_log": ("audit_log",),
    "custom": (),
}

SECRET_KEY_FRAGMENTS = (
    "password",
    "token",
    "secret",
    "api_key",
    "access_key",
    "private_key",
    "encryption_key",
    "raw_pin",
    "raw_credential",
    "credential_secret",
)
HASH_CREDENTIAL_KEYS = {"pin_hash", "duress_pin_hash", "sos_pin_hash"}
NOTIFICATION_LOCAL_KEYS = {
    "message_templates", "sensor_alerts", "history", "notification_history",
    "delivery_history", "receipt_diagnostics", "pending_receipts", "runtime",
}
NEVER_EXPORT_KEYS = {
    "password_hash",
    "uid",
    "enrollment_token",
    # Generated ESPHome YAML can contain inline API/OTA/AP credentials even
    # though its field name does not itself look secret.
    "yaml_generated",
    "secrets_generated",
}
# Maps whose keys are record IDs, often made from a name the user chose. An ID
# such as "secretary_office" is not a secret field, whatever words it contains.
_RECORD_ID_MAPS = {
    "anchors", "cameras", "devices", "discovery_exclusions", "excluded_sensors",
    "group_metadata", "groups", "overrides", "paired_sensors", "records",
    "registered_targets", "sensors", "suppression_tombstones", "tombstones", "zones",
}
# The same, for maps that hold plain labels rather than records.
_RECORD_LABEL_MAPS = {"external_sensor_aliases", "group_labels"}


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _deepcopy(value: Any) -> Any:
    return copy.deepcopy(value)


def is_record_id(parent: str, value: Any) -> bool:
    """Whether a key inside the ``parent`` map names a record, not a field.

    Text values stay under the secret filter, except in label-only maps.
    """
    return parent in _RECORD_LABEL_MAPS or (
        parent in _RECORD_ID_MAPS and isinstance(value, (dict, list))
    )


def _is_secret_key(key: str) -> bool:
    key = str(key or "").lower()
    if key in NEVER_EXPORT_KEYS:
        return True
    if key in HASH_CREDENTIAL_KEYS:
        return False
    return any(fragment in key for fragment in SECRET_KEY_FRAGMENTS)


def _sanitize(value: Any, *, include_hashed_credentials: bool = False, parent: str = "") -> Any:
    if isinstance(value, dict):
        out = {}
        for key, child in value.items():
            key_str = str(key)
            if not is_record_id(parent, child):
                if key_str in HASH_CREDENTIAL_KEYS and not include_hashed_credentials:
                    continue
                if _is_secret_key(key_str):
                    continue
            out[key_str] = _sanitize(
                child, include_hashed_credentials=include_hashed_credentials, parent=key_str,
            )
        return out
    if isinstance(value, list):
        return [_sanitize(item, include_hashed_credentials=include_hashed_credentials) for item in value]
    return _deepcopy(value)


_DEPARTURE_HISTORY_PORTABLE_FIELDS = {
    "id", "episode_id", "created_at", "event_type", "category", "outcome",
    "detail_level", "profile_id", "profile_name", "entity_id", "entity_name",
    "old_state", "new_state", "reason", "summary_key", "summary_params", "extra",
}
_HISTORY_TEXT_SECRET_RE = re.compile(
    r"(?i)(password|secret|token|api[_-]?key|latitude|longitude|lat|lon)"
    r"\s*[:=]\s*[^\s,;]+"
)
_COORDINATE_MATERIAL_KEYS = {
    "accuracy", "altitude", "bearing", "coordinate", "coordinates",
    "gps", "heading", "horizontal_accuracy", "lat", "latitude", "lng",
    "lon", "longitude", "position", "speed", "vertical_accuracy",
}


def _strip_coordinate_material(value: Any) -> Any:
    if isinstance(value, dict):
        return {
            str(key): _strip_coordinate_material(child)
            for key, child in value.items()
            if str(key).strip().lower() not in _COORDINATE_MATERIAL_KEYS
        }
    if isinstance(value, list):
        return [_strip_coordinate_material(item) for item in value]
    return copy.deepcopy(value)


def _portable_departure_history_record(record: dict) -> dict:
    """Return portable departure history without coordinate material."""
    selected = {
        key: copy.deepcopy(value)
        for key, value in record.items()
        if key in _DEPARTURE_HISTORY_PORTABLE_FIELDS
    }
    return _redact_history_text(_strip_coordinate_material(selected))


def _redact_history_text(value: Any) -> Any:
    if isinstance(value, str):
        return _HISTORY_TEXT_SECRET_RE.sub("[redacted]", value)[:1000]
    if isinstance(value, dict):
        return {key: _redact_history_text(item) for key, item in value.items()}
    if isinstance(value, list):
        return [_redact_history_text(item) for item in value]
    return copy.deepcopy(value)


def _portable_notification_history_record(record: dict) -> dict:
    """Apply portable secret filtering and redact free-form history text."""
    return _redact_history_text(
        _sanitize(record, include_hashed_credentials=False)
    )


_TEMPORARY_ACCESS_FIELDS = (
    "enabled", "starts_at", "ends_at", "timezone",
    "notify_on_start", "notify_before_expiry", "notify_on_expiry",
    "temporary_access_started_notified_at",
    "temporary_access_expiry_notified_at",
    "temporary_access_expired_notified_at",
)


def _portable_temporary_access(user: dict) -> dict | None:
    access = user.get("temporary_access")
    if not isinstance(access, dict):
        return None
    return {key: access[key] for key in _TEMPORARY_ACCESS_FIELDS if key in access}


def _valid_temporary_access(access: Any) -> bool:
    """Whether a backed-up access window can be enforced exactly as written."""
    if access is None:
        return True
    if not isinstance(access, dict) or type(access.get("enabled")) is not bool:
        return False
    for key in ("starts_at", "ends_at"):
        value = access.get(key)
        if value is None:
            continue
        try:
            if datetime.fromisoformat(value).tzinfo is None:
                return False
        except (TypeError, ValueError):
            return False
    return not access["enabled"] or access.get("ends_at") is not None


def _clean_user(user: dict, *, include_hashed_credentials: bool) -> dict:
    cleaned = {
        "id": user.get("id"),
        "name": user.get("name"),
        "role": user.get("role", "user"),
        "enabled": bool(user.get("enabled", True)),
        "allow_personal_device_registration": user.get("allow_personal_device_registration", True) is True,
        # Always present, so a restore can tell "no time limit" from an older
        # backup that did not record access windows.
        "temporary_access": _portable_temporary_access(user),
    }
    if include_hashed_credentials and user.get("pin_hash"):
        cleaned["pin_hash"] = user.get("pin_hash")
    if include_hashed_credentials and user.get("rfid_tags"):
        cleaned["rfid_tags"] = [
            {
                "id": tag.get("id"),
                "label": tag.get("label"),
                "uid_hash": tag.get("uid_hash"),
                "uid_masked": tag.get("uid_masked"),
                "enabled": bool(tag.get("enabled", True)),
                "allowed_actions": _deepcopy(tag.get("allowed_actions", [])),
            }
            for tag in user.get("rfid_tags", [])
            if isinstance(tag, dict)
        ]
    if include_hashed_credentials and user.get("fingerprints"):
        cleaned["fingerprints"] = [
            {
                "id": fp.get("id"),
                "label": fp.get("label"),
                "managed_device_id": fp.get("managed_device_id"),
                "finger_id": fp.get("finger_id"),
                "enabled": bool(fp.get("enabled", True)),
                "allowed_actions": _deepcopy(fp.get("allowed_actions", [])),
            }
            for fp in user.get("fingerprints", [])
            if isinstance(fp, dict)
        ]
    return cleaned


def _legacy_credential_ids(identity: dict) -> set[str]:
    """IDs of the per-user tag and fingerprint rows an identity stands for."""
    return {
        str(link["legacy_user_credential_id"])
        for field in ("aliases", "bindings")
        for link in (identity.get(field) if isinstance(identity.get(field), list) else [])
        if isinstance(link, dict) and link.get("legacy_user_credential_id")
    }


def _linked_credentials(data: dict) -> tuple[set[str], set[tuple[str, str]]]:
    """Credentials of current users, by ID and by (user, label).

    Backups made before identities exported their ID can only match by label.
    """
    registry = data.get("credential_identity")
    identities = registry.get("identities") if isinstance(registry, dict) else []
    users = {str(user.get("id")): user for user in data.get("users") or [] if isinstance(user, dict)}
    rows = [
        (identity.get("credential_id") or identity.get("id"), identity.get("user_id"), identity.get("label"))
        for identity in identities or []
        if isinstance(identity, dict) and str(identity.get("user_id")) in users
    ]
    rows += [
        (item.get("id"), user_id, item.get("label"))
        for user_id, user in users.items()
        for field in ("rfid_tags", "fingerprints")
        for item in user.get(field) or []
        if isinstance(item, dict)
    ]
    return (
        {str(credential_id) for credential_id, _user, _label in rows if credential_id},
        {(str(user_id), str(label)) for _id, user_id, label in rows if label},
    )


def _credential_relink_metadata(data: dict) -> dict:
    registry = data.get("credential_identity")
    registry = registry if isinstance(registry, dict) else {}
    records = []
    covered = set()
    for identity in registry.get("identities", []):
        if not isinstance(identity, dict):
            continue
        aliases = identity.get("aliases") if isinstance(identity.get("aliases"), list) else []
        covered |= _legacy_credential_ids(identity)
        records.append({
            "credential_id": identity.get("credential_id") or identity.get("id"),
            "label": identity.get("label"),
            "credential_type": identity.get("credential_type") or identity.get("type"),
            "user_id": identity.get("user_id"),
            "enabled": False,
            "requires_relink": True,
            "alias_count": len(aliases),
        })
    for user in data.get("users", []):
        if not isinstance(user, dict):
            continue
        for field, credential_type in (("rfid_tags", "rfid"), ("fingerprints", "fingerprint")):
            for item in user.get(field, []):
                if not isinstance(item, dict) or str(item.get("id") or "") in covered:
                    continue
                records.append({
                    "credential_id": item.get("id"),
                    "label": item.get("label"),
                    "credential_type": credential_type,
                    "user_id": user.get("id"),
                    "enabled": False,
                    "requires_relink": True,
                    "alias_count": 0,
                })
    return {"schema_version": 1, "relink_required": records}


def _mobile_backup_metadata(data: dict) -> dict:
    root = data.get("mobile_app")
    devices = root.get("devices") if isinstance(root, dict) else {}
    records = []
    for record in devices.values() if isinstance(devices, dict) else ():
        if not isinstance(record, dict) or record.get("status") == "revoked":
            continue
        key_metadata = {}
        for purpose in ("identity", "action"):
            key = record.get(f"{purpose}_key")
            if not isinstance(key, dict):
                continue
            key_metadata[purpose] = {
                "registered": True,
                "algorithm": key.get("algorithm"),
                "hardware_backed": bool(key.get("hardware_backed")),
                "authentication_required": bool(
                    key.get("authentication_required")
                ),
                "registered_at": key.get("registered_at"),
            }
        push = record.get("push_status")
        notification_settings = (
            {
                "cloud_registration_previously_enabled": bool(
                    push.get("cloud_registration")
                ),
                "notification_permission": push.get("notification_permission"),
            }
            if isinstance(push, dict)
            else {}
        )
        records.append(
            {
                "record_id": record.get("device_id"),
                "device_name": record.get("device_name"),
                "platform": record.get("platform"),
                "app_version": record.get("app_version"),
                "assigned_user_id": record.get("assigned_user_id"),
                "usage_profile": record.get("usage_profile"),
                "action_policy": _sanitize(record.get("action_policy", {})),
                "sensor_policy": _sanitize(record.get("sensor_policy", {})),
                "location_mode": record.get("location_mode"),
                "notification_settings": notification_settings,
                "public_key_metadata": key_metadata,
            }
        )
    return {"schema_version": 1, "records": records}


def _sensor_manager(data: dict) -> dict:
    manager = data.get("sensor_manager")
    return manager if isinstance(manager, dict) else {}


def _recipes(data: dict) -> dict:
    recipes = _sensor_manager(data).get("recipes")
    return recipes if isinstance(recipes, dict) else {}


_BACKUP_BOOLEAN_OPTIONS = {
    "include_audit_log",
    "include_hashed_credentials",
    "include_history",
    "include_sos_incidents",
    "include_rf_evidence",
}


def _backup_option_bool(options: dict, name: str, default: bool = False) -> bool:
    value = options.get(name, default)
    if not isinstance(value, bool):
        raise ValueError(f"{name}_must_be_boolean")
    return value


def selected_sections(options: dict | None) -> list[str]:
    options = options if isinstance(options, dict) else {}
    for option in _BACKUP_BOOLEAN_OPTIONS:
        if option in options:
            _backup_option_bool(options, option)
    scope = str(options.get("scope") or "full").strip().lower()
    if scope not in {*SCOPE_SECTIONS, "custom"}:
        raise ValueError("invalid_backup_scope")
    include_audit_log = _backup_option_bool(options, "include_audit_log")
    if scope == "custom":
        if not isinstance(options.get("sections"), list):
            raise ValueError("backup_sections_must_be_list")
        requested = options["sections"]
        sections = [str(item) for item in requested if str(item) in SECTION_IDS]
    else:
        sections = list(SCOPE_SECTIONS[scope])
    if "audit_log" in sections and not include_audit_log:
        sections = [section for section in sections if section != "audit_log"]
    if include_audit_log and "audit_log" not in sections:
        sections.append("audit_log")
    return list(dict.fromkeys(sections))


def export_section(data: dict, section: str, options: dict | None = None) -> Any:
    options = options if isinstance(options, dict) else {}
    include_hashed = _backup_option_bool(options, "include_hashed_credentials")
    include_history = _backup_option_bool(options, "include_history")
    include_sos_incidents = _backup_option_bool(options, "include_sos_incidents")
    include_rf_evidence = _backup_option_bool(options, "include_rf_evidence", True)
    notifications = data.get("notifications") if isinstance(data.get("notifications"), dict) else {}
    sensor_manager = _sensor_manager(data)
    recipes = _recipes(data)
    ui = data.get("ui") if isinstance(data.get("ui"), dict) else {}

    if section == "users":
        return [_clean_user(user, include_hashed_credentials=include_hashed) for user in data.get("users", []) if isinstance(user, dict)]
    if section == "credentials":
        return _credential_relink_metadata(data)
    if section == "zones":
        return _sanitize(data.get("zones", {}), include_hashed_credentials=include_hashed, parent="zones")
    if section == "modes":
        modes = data.get("modes", {})
        return _sanitize(
            {
                "modes": modes,
                "delays": project_legacy_delays(modes),
                "arming_policy": normalize_arming_policy(data.get("arming_policy")),
            },
            include_hashed_credentials=include_hashed,
        )
    if section == "sensors":
        return _sanitize({
            "sensors": sensor_manager.get("sensors", {}),
            "camera_registry": data.get("camera_registry", {"version": 1, "cameras": {}}),
            "external_event_sources": sensor_manager.get("external_event_sources", []),
            "action_targets": sensor_manager.get("action_targets", []),
        }, include_hashed_credentials=include_hashed)
    if section == "sensor_alerts":
        return _sanitize(notifications.get("sensor_alerts", {}), include_hashed_credentials=include_hashed)
    if section == "notifications":
        clone = _sanitize(notifications, include_hashed_credentials=include_hashed)
        clone.pop("message_templates", None)
        clone.pop("sensor_alerts", None)
        for key in (
            "history",
            "notification_history",
            "delivery_history",
            "receipt_diagnostics",
            "pending_receipts",
            "runtime",
        ):
            clone.pop(key, None)
        return clone
    if section == "notification_templates":
        return _sanitize(notifications.get("message_templates", {}), include_hashed_credentials=include_hashed)
    if section == "escalation":
        return _sanitize(data.get("escalation", {}), include_hashed_credentials=False)
    if section == "recipes":
        return _sanitize({
            "alarm_reactions": recipes.get("alarm_reactions", []),
            "input_adapters": recipes.get("input_adapters", []),
            "action_schedules": recipes.get("action_schedules", []),
            "vacation_schedules": recipes.get("vacation_schedules", []),
            "alarm_schedules": recipes.get("alarm_schedules", []),
            "action_tags": recipes.get("action_tags", []),
            "action_targets": sensor_manager.get("action_targets", []),
        }, include_hashed_credentials=include_hashed)
    if section == "device_capabilities":
        registry = data.get("device_capability_registry") if isinstance(data.get("device_capability_registry"), dict) else {}
        return _sanitize({
            "registered_targets": registry.get("registered_targets", {}),
            "overrides": registry.get("overrides", {}),
            "discovery_exclusions": registry.get("discovery_exclusions", {}),
        }, include_hashed_credentials=False)
    if section == "mobile_app":
        return _mobile_backup_metadata(data)
    if section == "resource_lifecycle":
        lifecycle = data.get("resource_lifecycle")
        if lifecycle is not None and not isinstance(lifecycle, dict):
            raise ValueError("unsupported_lifecycle_registry_version")
        lifecycle = lifecycle or {}
        return _sanitize({
            "version": lifecycle.get("version", 1),
            "records": lifecycle.get("records", {}),
            "tombstones": lifecycle.get("tombstones", {}),
            "migration": lifecycle.get("migration", {}),
        }, include_hashed_credentials=False)
    if section == "smart_arm_triggers":
        return _sanitize(recipes.get("smart_arm_triggers", {}), include_hashed_credentials=include_hashed)
    if section == "sos_duress":
        sos = _sanitize((data.get("security") or {}).get("sos", {}), include_hashed_credentials=include_hashed)
        if include_sos_incidents:
            sos["recent_incidents"] = _sanitize(data.get("sos_audit_log", []), include_hashed_credentials=include_hashed)
        return sos
    if section == "rf_bridge":
        rf_bridge = data.get("rf_bridge") if isinstance(data.get("rf_bridge"), dict) else {}
        exported = {
            "enabled": rf_bridge.get("enabled", False),
            "emit_compat_events": rf_bridge.get("emit_compat_events", False),
            "create_binary_sensors": rf_bridge.get("create_binary_sensors", False),
            "settings": rf_bridge.get("settings", {}),
            "paired_sensors": rf_bridge.get("paired_sensors", {}),
            "excluded_sensors": rf_bridge.get("excluded_sensors", {}),
            "suppression_tombstones": rf_bridge.get("suppression_tombstones", {}),
            "anchors": rf_bridge.get("anchors", {}),
            "external_sensor_aliases": rf_bridge.get("external_sensor_aliases", {}),
        }
        if "protocol_numbering" in rf_bridge:
            exported["protocol_numbering"] = rf_bridge["protocol_numbering"]
        if include_rf_evidence:
            exported["pairing_reviews"] = rf_bridge.get("pairing_reviews", [])
            exported["bursts"] = rf_bridge.get("bursts", [])
        return _sanitize(exported, include_hashed_credentials=include_hashed)
    if section == "esphome_manager":
        return _sanitize({
            "esphome_manager": data.get("esphome_manager", {}),
            "esphome_builder": data.get("esphome_builder", {}),
        }, include_hashed_credentials=include_hashed)
    if section == "mqtt":
        return _sanitize(data.get("mqtt", {}), include_hashed_credentials=include_hashed)
    if section == "alarm_card":
        return _sanitize({
            "overview_card": ui.get("overview_card", {}),
            "smart_card_setup": ui.get("smart_card_setup", {}),
        }, include_hashed_credentials=include_hashed)
    if section == "history":
        local_history = data.get("history")
        local_history = local_history if isinstance(local_history, dict) else {}
        history = {
            "ui": ui.get("history", {}),
            "ui_panels": data.get("ui_panels", {}),
            "history": {key: value for key, value in local_history.items()
                        if key not in {"purge_recovery", "maintenance"}},
        }
        if include_history:
            history["activity_log"] = data.get("activity_log", {})
            history["alarm_triggers"] = data.get("alarm_triggers", [])
            history["user_activity_log"] = data.get("user_activity_log", {})
            history["sensor_stats"] = data.get("sensor_stats", {})
            departure = data.get("phone_departure_history")
            departure = departure if isinstance(departure, dict) else {}
            history["phone_departure"] = {
                key: copy.deepcopy(departure.get(key))
                for key in (
                    "version", "enabled", "retention_days",
                    "detailed_updates_enabled", "coordinate_policy",
                    "coordinate_capture_scope", "last_cleanup_at",
                    "capacity_warning",
                )
                if key in departure
            }
            history["phone_departure"]["records"] = [
                _portable_departure_history_record(record)
                for record in departure.get("records", [])
                if isinstance(record, dict)
            ]
            notification_history = notifications.get("history")
            notification_history = (
                notification_history
                if isinstance(notification_history, dict)
                else {}
            )
            history["notification_delivery"] = {
                key: copy.deepcopy(notification_history.get(key))
                for key in (
                    "version", "enabled", "retention_days",
                    "store_message_preview", "receipt_threshold_minutes",
                    "last_cleanup_at",
                )
                if key in notification_history
            }
            history["notification_delivery"]["records"] = [
                _portable_notification_history_record(record)
                for record in notification_history.get("records", [])
                if isinstance(record, dict)
            ]
        return _sanitize(history, include_hashed_credentials=include_hashed)
    if section == "audit_log":
        return _sanitize(data.get("audit_log", {}), include_hashed_credentials=False)
    if section == "system":
        cfg_lock = data.get("config_lock") if isinstance(data.get("config_lock"), dict) else {}
        return _sanitize({
            "ui": {
                "language": ui.get("language"),
                "clock_format": ui.get("clock_format"),
                "hidden_tabs": ui.get("hidden_tabs", []),
                "history_tab_enabled": ui.get("history_tab_enabled") is True,
            },
            "compatibility": data.get("compatibility", {}),
            "absence_policy": data.get("absence_policy", {}),
            "config_lock": {
                "was_enabled": bool(cfg_lock.get("enabled", False)),
                "unlock_method": cfg_lock.get("unlock_method", "admin_pin_or_password"),
                "password_set": bool(cfg_lock.get("password_hash")),
            },
        }, include_hashed_credentials=False)
    raise ValueError(f"unknown_section:{section}")


def summarize_sections(sections: dict) -> dict:
    users = sections.get("users") if isinstance(sections.get("users"), list) else []
    credentials = sections.get("credentials") if isinstance(sections.get("credentials"), dict) else {}
    zones = sections.get("zones") if isinstance(sections.get("zones"), dict) else {}
    sensors = sections.get("sensors") if isinstance(sections.get("sensors"), dict) else {}
    rf_bridge = sections.get("rf_bridge") if isinstance(sections.get("rf_bridge"), dict) else {}
    notifications = sections.get("notifications") if isinstance(sections.get("notifications"), dict) else {}
    templates = sections.get("notification_templates") if isinstance(sections.get("notification_templates"), dict) else {}
    escalation = sections.get("escalation") if isinstance(sections.get("escalation"), dict) else {}
    recipes = sections.get("recipes") if isinstance(sections.get("recipes"), dict) else {}
    sos = sections.get("sos_duress") if isinstance(sections.get("sos_duress"), dict) else {}
    esphome = sections.get("esphome_manager") if isinstance(sections.get("esphome_manager"), dict) else {}
    audit_log = sections.get("audit_log") if isinstance(sections.get("audit_log"), dict) else {}
    device_capabilities = sections.get("device_capabilities") if isinstance(sections.get("device_capabilities"), dict) else {}
    registered_targets = device_capabilities.get("registered_targets", {}) if isinstance(device_capabilities.get("registered_targets"), dict) else {}
    mobile = sections.get("mobile_app") if isinstance(sections.get("mobile_app"), dict) else {}
    return {
        "users": len(users),
        "credentials_requiring_relink": len(credentials.get("relink_required", []) if isinstance(credentials.get("relink_required"), list) else []),
        "zones": len(zones),
        "managed_sensors": len(sensors.get("sensors", {}) if isinstance(sensors.get("sensors"), dict) else {}),
        "rf_bridge_sensors": len(rf_bridge.get("paired_sensors", {}) if isinstance(rf_bridge.get("paired_sensors"), dict) else {}),
        "notification_devices": len(notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}),
        "notification_rules": len(notifications.get("rules", {}) if isinstance(notifications.get("rules"), dict) else {}),
        "notification_templates": sum(len(v) for v in templates.get("language_overrides", templates.get("overrides", {})).values() if isinstance(v, dict)) if isinstance(templates, dict) else 0,
        "escalation_enabled": int(bool((escalation.get("alarm") or {}).get("enabled"))) + int(bool((escalation.get("sos") or {}).get("enabled"))) if isinstance(escalation, dict) else 0,
        "recipes": sum(len(recipes.get(key, [])) for key in ("alarm_reactions", "action_schedules", "vacation_schedules", "alarm_schedules", "action_tags") if isinstance(recipes.get(key, []), list)),
        "sos_sources": len(sos.get("trigger_sources", []) if isinstance(sos.get("trigger_sources"), list) else []),
        "esphome_devices": len((esphome.get("esphome_manager", {}) or {}).get("devices", {}) if isinstance((esphome.get("esphome_manager", {}) or {}).get("devices", {}), dict) else {}),
        "audit_entries": len(audit_log.get("entries", []) if isinstance(audit_log.get("entries"), list) else []),
        "registered_action_targets": len(registered_targets),
        "mobile_records_requiring_reconciliation": len(
            mobile.get("records", []) if isinstance(mobile.get("records"), list) else []
        ),
    }


def build_backup(data: dict, options: dict | None = None, metadata: dict | None = None) -> dict:
    options = options if isinstance(options, dict) else {}
    for option_name in _BACKUP_BOOLEAN_OPTIONS:
        _backup_option_bool(
            options,
            option_name,
            True if option_name == "include_rf_evidence" else False,
        )
    metadata = metadata if isinstance(metadata, dict) else {}
    sections = {}
    warnings = []
    for section in selected_sections(options):
        sections[section] = export_section(data, section, options)
    if not _backup_option_bool(options, "include_hashed_credentials"):
        warnings.append({
            "level": "info",
            "code": "credentials_not_included",
            "message": "PIN hashes and configuration passwords were not included by default.",
        })
    if "system" in sections and (data.get("config_lock") or {}).get("enabled"):
        warnings.append({
            "level": "warning",
            "code": "config_lock_review",
            "message": "Config Lock was enabled on the source instance. Review it after restore.",
        })
    if "audit_log" in sections:
        warnings.append({
            "level": "info",
            "code": "audit_log_included",
            "message": "Configuration audit log entries were included for archival review.",
        })
    if "escalation" in sections:
        esc = sections.get("escalation") if isinstance(sections.get("escalation"), dict) else {}
        if bool((esc.get("alarm") or {}).get("enabled")) or bool((esc.get("sos") or {}).get("enabled")):
            warnings.append({
                "level": "warning",
                "code": "escalation_enabled_review",
                "message": "This backup enables escalation settings. Review targets before restoring.",
            })
    backup = {
        "format": BACKUP_FORMAT,
        "version": BACKUP_VERSION,
        "created_at": _now_iso(),
        "created_by": "RUBISE Home Alarm",
        "integration_version": metadata.get("integration_version"),
        "home_assistant_version": metadata.get("home_assistant_version"),
        "backup_id": uuid.uuid4().hex,
        "source_instance": {
            "domain": "home_alarm",
            "alarm_entity": "alarm_control_panel.home_alarm",
            "instance_id_hash": metadata.get("instance_id_hash"),
        },
        "sections": sections,
        "summary": summarize_sections(sections),
        "warnings": warnings,
    }
    backup["checksum"] = checksum_backup(backup)
    return backup


def checksum_backup(backup: dict) -> str:
    clone = {key: value for key, value in backup.items() if key != "checksum"}
    payload = json.dumps(clone, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
    return hashlib.sha256(payload.encode("utf-8")).hexdigest()


def _walk_secret_keys(value: Any, path: str = "", parent: str = "") -> list[str]:
    found = []
    if isinstance(value, dict):
        for key, child in value.items():
            key_str = str(key)
            child_path = f"{path}.{key_str}" if path else key_str
            if _is_secret_key(key_str) and not is_record_id(parent, child):
                found.append(child_path)
            found.extend(_walk_secret_keys(child, child_path, key_str))
    elif isinstance(value, list):
        for index, child in enumerate(value):
            found.extend(_walk_secret_keys(child, f"{path}[{index}]"))
    return found


def rebrand_legacy_backup(backup: Any) -> Any:
    """Return a backup made before the RUBISE rebrand with current identifiers.

    The checksum is verified on the original payload first; it is only
    recomputed for the renamed copy when the original was intact, so a
    damaged legacy backup still reports a checksum mismatch.
    """
    if not isinstance(backup, dict) or backup.get("format") != LEGACY_BACKUP_FORMAT:
        return backup
    original_checksum = backup.get("checksum")
    intact = not original_checksum or original_checksum == checksum_backup(backup)
    migrated, _ = migrate_legacy_brand({k: v for k, v in backup.items() if k != "checksum"})
    migrated["format"] = BACKUP_FORMAT
    if original_checksum:
        migrated["checksum"] = checksum_backup(migrated) if intact else original_checksum
    return migrated


def validate_backup(backup: dict) -> dict:
    backup = rebrand_legacy_backup(backup)
    errors = []
    warnings = []
    if not isinstance(backup, dict):
        return {"ok": False, "errors": [{"code": "invalid_format", "message": "Backup must be a JSON object."}], "warnings": []}
    if backup.get("format") != BACKUP_FORMAT:
        errors.append({"code": "invalid_format", "message": "This is not a RUBISE Home Alarm backup."})
    version = backup.get("version", 0)
    if type(version) is not int or version < 0:
        errors.append({"code": "invalid_version", "message": "Backup version must be a nonnegative integer."})
    elif version > BACKUP_VERSION:
        errors.append({"code": "unsupported_version", "message": "This backup was created by a newer unsupported format version."})
    sections = backup.get("sections")
    if not isinstance(sections, dict):
        errors.append({"code": "missing_sections", "message": "Backup sections are missing or invalid."})
        sections = {}
    unknown = sorted(key for key in sections if key not in SECTION_IDS)
    for key in unknown:
        errors.append({"code": "unknown_section", "section": key, "message": f"Unknown backup section: {key}"})
    for key, value in sections.items():
        expected = list if key == "users" else dict
        if key in SECTION_IDS and not isinstance(value, expected):
            code = {"resource_lifecycle": "unsupported_lifecycle_registry_version",
                    "mobile_app": "unsupported_mobile_backup_version"}.get(key, "section_invalid")
            errors.append({"code": code, "section": key, "message": f"Backup section {key} has an invalid shape."})
    if errors:
        return {"ok": False, "errors": errors, "warnings": warnings, "summary": {}}
    if backup.get("checksum") and backup.get("checksum") != checksum_backup(backup):
        warnings.append({"level": "warning", "code": "checksum_mismatch", "message": "Backup checksum does not match the payload."})
    for path in _walk_secret_keys(sections):
        errors.append({"code": "raw_secret_field", "path": path, "message": f"Backup contains unsafe secret-like field: {path}"})
    if "users" in sections:
        for user in sections["users"]:
            if (isinstance(user, dict)
                    and "allow_personal_device_registration" in user
                    and type(user["allow_personal_device_registration"]) is not bool):
                errors.append({"code": "invalid_user_enrollment_policy", "section": "users",
                               "message": "Device enrollment permission must be a boolean."})
            if isinstance(user, dict) and not _valid_temporary_access(user.get("temporary_access")):
                errors.append({"code": "invalid_user_temporary_access", "section": "users",
                               "message": "A user's temporary access window is invalid."})
        for user in sections.get("users") or []:
            if isinstance(user, dict) and not user.get("pin_hash"):
                warnings.append({"level": "warning", "code": "credentials_not_included", "message": "One or more users do not include PIN hashes and may need PIN reset after restore."})
                break
    if "system" in sections and ((sections.get("system") or {}).get("config_lock") or {}).get("was_enabled"):
        warnings.append({"level": "warning", "code": "config_lock_review", "message": "Config Lock settings require review after restore."})
    if "escalation" in sections:
        esc = sections.get("escalation") if isinstance(sections.get("escalation"), dict) else {}
        if bool((esc.get("alarm") or {}).get("enabled")) or bool((esc.get("sos") or {}).get("enabled")):
            warnings.append({"level": "warning", "code": "escalation_enabled_review", "message": "This backup enables escalation settings. Review targets before restoring."})
    lifecycle = sections.get("resource_lifecycle")
    if lifecycle is not None and not isinstance(lifecycle, dict):
        errors.append({"code": "unsupported_lifecycle_registry_version", "message": "Lifecycle registry must be a version-1 object."})
    elif isinstance(lifecycle, dict):
        if isinstance(lifecycle.get("version"), bool) or not isinstance(lifecycle.get("version"), int) or lifecycle.get("version") != 1:
            errors.append({"code": "unsupported_lifecycle_registry_version", "message": "Unsupported lifecycle registry version."})
        for collection in ("records", "tombstones", "migration"):
            if not isinstance(lifecycle.get(collection), dict):
                errors.append({"code": "unsupported_lifecycle_registry_version", "collection": collection, "message": "Lifecycle registry collections must be objects."})
        for row in (lifecycle.get("records") or {}).values() if isinstance(lifecycle.get("records"), dict) else ():
            recovery = row.get("exclusion_recovery") if isinstance(row, dict) else None
            if isinstance(recovery, dict) and (isinstance(recovery.get("version", 1), bool) or not isinstance(recovery.get("version", 1), int) or recovery.get("version", 1) != 1):
                errors.append({"code": "unsupported_lifecycle_recovery_version", "message": "Unsupported lifecycle recovery version."})
        for row in (lifecycle.get("tombstones") or {}).values() if isinstance(lifecycle.get("tombstones"), dict) else ():
            if isinstance(row, dict) and (isinstance(row.get("version", 1), bool) or not isinstance(row.get("version", 1), int) or row.get("version", 1) != 1):
                errors.append({"code": "unsupported_lifecycle_recovery_version", "message": "Unsupported lifecycle tombstone version."})
    mobile = sections.get("mobile_app")
    if mobile is not None:
        if (
            not isinstance(mobile, dict)
            or mobile.get("schema_version") != 1
            or not isinstance(mobile.get("records"), list)
        ):
            errors.append({
                "code": "unsupported_mobile_backup_version",
                "message": "Mobile backup metadata must be a version-1 record list.",
            })
        else:
            allowed_mobile_fields = {
                "record_id",
                "device_name",
                "platform",
                "app_version",
                "assigned_user_id",
                "usage_profile",
                "action_policy",
                "sensor_policy",
                "location_mode",
                "notification_settings",
                "public_key_metadata",
            }
            for record in mobile["records"]:
                if not isinstance(record, dict) or not set(record).issubset(
                    allowed_mobile_fields
                ):
                    errors.append({
                        "code": "unsafe_mobile_backup_record",
                        "message": "Mobile backup contains unsupported metadata.",
                    })
                    break
    rf = sections.get("rf_bridge")
    if isinstance(rf, dict):
        if "settings" in rf and not isinstance(rf["settings"], dict):
            errors.append({"code": "section_invalid", "section": "rf_bridge", "message": "RF Bridge settings must be an object."})
        collections = {
            name: rf.get(name, {})
            for name in ("paired_sensors", "excluded_sensors", "suppression_tombstones")
        }
        seen_ids: dict[str, str] = {}
        signatures: dict[str, tuple[str, str]] = {}
        for name, collection in collections.items():
            if not isinstance(collection, dict):
                errors.append({"code": "invalid_rf_lifecycle_collection", "collection": name, "message": "RF lifecycle collection must be an object."})
                continue
            for sensor_id, row in collection.items():
                sensor_id = str(sensor_id)
                if sensor_id in seen_ids:
                    errors.append({"code": "rf_lifecycle_duplicate_id", "sensor_id": sensor_id, "collections": [seen_ids[sensor_id], name], "message": "RF sensor ID appears in multiple lifecycle collections."})
                seen_ids[sensor_id] = name
                if name == "excluded_sensors" and isinstance(row, dict) and row.get("enabled") is not False:
                    errors.append({"code": "rf_excluded_sensor_enabled", "sensor_id": sensor_id, "message": "Excluded RF sensors must remain disabled."})
                fingerprint = ""
                if isinstance(row, dict):
                    fingerprint = str(row.get("signature_fingerprint") or "")
                    if not fingerprint and row.get("signature") is not None:
                        fingerprint = _rf_signature_fingerprint(row.get("signature"))
                if fingerprint:
                    if fingerprint in signatures:
                        prior = signatures[fingerprint]
                        errors.append({"code": "rf_lifecycle_signature_conflict", "sensor_id": sensor_id, "other_sensor_id": prior[1], "message": "RF signature appears in multiple lifecycle records."})
                    signatures[fingerprint] = (name, sensor_id)
    return {
        "ok": not errors,
        "metadata": {key: backup.get(key) for key in ("format", "version", "created_at", "created_by", "integration_version", "home_assistant_version", "backup_id")},
        "summary": summarize_sections(sections),
        "warnings": warnings,
        "errors": errors,
    }


def _canonical(value: Any) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), default=str)


def _same_content(left: Any, right: Any) -> bool:
    # Plain equality is far cheaper on long histories; the canonical form still
    # settles differences that JSON doesn't keep, such as tuples.
    return left == right or _canonical(left) == _canonical(right)


def _rf_signature_fingerprint(codes: Any) -> str:
    """Match the RF subsystem's stable suppression/signature fingerprint."""
    normalized = sorted({str(code).strip() for code in (codes or []) if str(code).strip()})
    return hashlib.sha256(json.dumps(normalized, separators=(",", ":")).encode("utf-8")).hexdigest()


def _section_current(data: dict, section: str) -> Any:
    return export_section(data, section, {
        "include_hashed_credentials": True,
        "include_history": True,
        "include_sos_incidents": True,
        "include_rf_evidence": True,
    })


def _rf_numbering_error(incoming: Any) -> dict | None:
    if not isinstance(incoming, dict):
        return None
    marker = incoming.get("protocol_numbering")
    if isinstance(marker, str) and marker in {"esphome_one_based_v1", "rubise_zero_based_v1"}:
        return None
    if marker is not None:
        return {"code": "rf_protocol_numbering_unsupported", "section": "rf_bridge",
                "message": "RF protocol numbering is unsupported. Restore a compatible RF backup."}
    tokens = set()

    def collect(value):
        if isinstance(value, dict):
            for key, child in value.items():
                collect(key)
                collect(child)
        elif isinstance(value, list):
            for child in value:
                collect(child)
        elif isinstance(value, str):
            tokens.update(re.findall(r"(?<!\d)(\d+:[0-7])(?!\d)", value))

    for key in ("anchors", "paired_sensors", "excluded_sensors", "suppression_tombstones",
                "pairing_reviews", "external_sensor_aliases"):
        collect(incoming.get(key))
    if tokens and not any(token.endswith(":0") for token in tokens):
        return {"code": "rf_protocol_numbering_required", "section": "rf_bridge",
                "message": "This RF backup omits protocol numbering and is ambiguous. Export a fresh backup from the source, use protected same-install recovery, or leave RF Bridge unselected."}
    return None


def _applicable_warnings(warnings: list[dict], data: dict) -> list[dict]:
    """Drop the Config Lock review when the lock is on here: restore keeps it."""
    lock = data.get("config_lock")
    if isinstance(lock, dict) and lock.get("enabled"):
        return [item for item in warnings if item.get("code") != "config_lock_review"]
    return list(warnings)


def _changed_item_count(current: list, incoming: list) -> int:
    """Items present on both sides, by ID, whose content differs."""
    def by_id(items):
        return {str(item["id"]): _canonical(item) for item in items
                if isinstance(item, dict) and item.get("id")}

    before, after = by_id(current), by_id(incoming)
    return sum(1 for key in before.keys() & after.keys() if before[key] != after[key])


def compare_backup(
    data: dict,
    backup: dict,
    sections: list[str] | None = None,
    *,
    available_entities: set[str] | None = None,
    current_section: Callable[[str], Any] | None = None,
) -> dict:
    """Preview a restore.

    ``current_section`` returns the live section in the same form as the
    backup, so that content a backup never carries is not counted as a change.
    """
    backup = rebrand_legacy_backup(backup)
    validation = validate_backup(backup)
    if not validation.get("ok"):
        return {"ok": False, "sections": {}, "warnings": validation.get("warnings", []), "blocking_errors": validation.get("errors", [])}
    incoming_sections = backup.get("sections") or {}
    target_sections = list(incoming_sections.keys()) if sections is None else sections
    result_sections = {}
    warnings = _applicable_warnings(validation.get("warnings", []), data)
    blocking_errors = []
    for section in target_sections:
        if section not in incoming_sections:
            result_sections[section] = {"status": "missing", "added": 0, "changed": 0, "removed": 0, "warnings": [{"code": "section_missing", "message": "Section is not present in backup."}]}
            continue
        current = current_section(section) if current_section else _section_current(data, section)
        incoming = incoming_sections[section]
        added = changed = removed = 0
        if isinstance(current, dict) and isinstance(incoming, dict):
            current_keys = set(current)
            incoming_keys = set(incoming)
            added = len(incoming_keys - current_keys)
            removed = len(current_keys - incoming_keys)
            changed = sum(1 for key in current_keys & incoming_keys if not _same_content(current.get(key), incoming.get(key)))
        elif isinstance(current, list) and isinstance(incoming, list):
            current_ids = {str(item.get("id")) for item in current if isinstance(item, dict) and item.get("id")}
            incoming_ids = {str(item.get("id")) for item in incoming if isinstance(item, dict) and item.get("id")}
            if current_ids or incoming_ids:
                added = len(incoming_ids - current_ids)
                removed = len(current_ids - incoming_ids)
                changed = _changed_item_count(current, incoming)
            else:
                changed = 0 if _canonical(current) == _canonical(incoming) else max(1, len(incoming))
        else:
            changed = 0 if _canonical(current) == _canonical(incoming) else 1
        section_warnings = []
        if section == "rf_bridge":
            if numbering_error := _rf_numbering_error(incoming):
                section_warnings.append({"level": "critical", **numbering_error})
                blocking_errors.append(numbering_error)
            conflicts = rf_bridge_signature_conflicts(data, incoming)
            for conflict in conflicts:
                warning = {"level": "critical", "code": "rf_bridge_conflict", "message": "RF Bridge signature conflict detected.", **conflict}
                section_warnings.append(warning)
                blocking_errors.append(warning)
        if section == "device_capabilities" and isinstance(incoming, dict) and available_entities is not None:
            registered = incoming.get("registered_targets", {})
            if isinstance(registered, dict):
                missing = [
                    target.get("entity_id")
                    for target in registered.values()
                    if isinstance(target, dict)
                    and target.get("entity_id")
                    and target.get("entity_id") not in available_entities
                ]
                if missing:
                    section_warnings.append({
                        "level": "warning",
                        "code": "registered_action_targets_missing",
                        "count": len(missing),
                        "entities": missing[:10],
                        "message": f"{len(missing)} registered action target(s) reference entities missing on this Home Assistant instance.",
                    })
        if section == "escalation" and isinstance(incoming, dict):
            missing_targets: list[str] = []
            current_notifications = data.get("notifications") if isinstance(data.get("notifications"), dict) else {}
            current_groups = current_notifications.get("groups") if isinstance(current_notifications.get("groups"), dict) else {}
            current_devices = current_notifications.get("devices") if isinstance(current_notifications.get("devices"), dict) else {}
            for kind in ("alarm", "sos"):
                targets = (incoming.get(kind) or {}).get("targets") if isinstance(incoming.get(kind), dict) else {}
                if not isinstance(targets, dict):
                    continue
                missing_targets.extend([f"group:{group}" for group in targets.get("groups", []) if group != "all" and group not in current_groups])
                missing_targets.extend([f"device:{device}" for device in targets.get("devices", []) if device not in current_devices])
            if missing_targets:
                section_warnings.append({
                    "level": "warning",
                    "code": "escalation_targets_missing",
                    "count": len(missing_targets),
                    "targets": missing_targets[:10],
                    "message": "Some escalation targets do not exist on this Home Assistant instance.",
                })
        status = "unchanged" if not (added or changed or removed) else "changed"
        if added and not changed and not removed:
            status = "added"
        result_sections[section] = {
            "status": status,
            "added": added,
            "changed": changed,
            "removed": removed,
            "warnings": section_warnings,
        }
        warnings.extend(section_warnings)
    return {"ok": not blocking_errors, "sections": result_sections, "warnings": warnings, "blocking_errors": blocking_errors}


def _signature_tuple(sensor: dict) -> tuple[str, ...]:
    sig = sensor.get("signature") if isinstance(sensor, dict) else []
    if not isinstance(sig, list):
        return ()
    return tuple(sorted(str(item) for item in sig if str(item or "").strip()))


def rf_bridge_signature_conflicts(data: dict, rf_section: dict) -> list[dict]:
    current_rf = data.get("rf_bridge") or {}
    incoming_rf = rf_section or {}
    current_collections = {
        name: current_rf.get(name) or {}
        for name in ("paired_sensors", "excluded_sensors")
    }
    incoming_collections = {
        name: incoming_rf.get(name) or {}
        for name in ("paired_sensors", "excluded_sensors")
    }
    conflicts = []
    current_by_signature = {
        _signature_tuple(sensor): (collection, sensor_id)
        for collection, records in current_collections.items()
        for sensor_id, sensor in records.items()
        if isinstance(records, dict) and _signature_tuple(sensor)
    }
    current_ids = {
        str(sensor_id): collection
        for collection, records in current_collections.items()
        for sensor_id in records if isinstance(records, dict)
    }
    for collection, records in incoming_collections.items():
        for sensor_id, sensor in records.items() if isinstance(records, dict) else ():
            sensor_id = str(sensor_id)
            owner_collection = current_ids.get(sensor_id)
            if owner_collection and owner_collection != collection:
                conflicts.append({"sensor_id": sensor_id, "current_collection": owner_collection, "incoming_collection": collection})
            signature = _signature_tuple(sensor)
            owner = current_by_signature.get(signature)
            if owner and owner[1] != sensor_id:
                conflicts.append({"sensor_id": sensor_id, "current_sensor_id": owner[1], "current_collection": owner[0]})
    return conflicts


def _merge_dict_missing(current: dict, incoming: dict) -> dict:
    merged = copy.deepcopy(current)
    for key, value in incoming.items():
        if key not in merged:
            merged[key] = copy.deepcopy(value)
    return merged


def _merge_restore_value(current: Any, incoming: Any) -> Any:
    """Add missing settings/records without replacing existing local values."""
    if isinstance(current, dict) and isinstance(incoming, dict):
        merged = copy.deepcopy(current)
        for key, value in incoming.items():
            merged[key] = (_merge_restore_value(current[key], value)
                           if key in current else copy.deepcopy(value))
        return merged
    if isinstance(current, list) and isinstance(incoming, list):
        def identity(item):
            if isinstance(item, dict) and item.get("id"):
                return ("id", _canonical(item["id"]))
            return ("value", _canonical(item))

        merged = copy.deepcopy(current)
        seen = {identity(item) for item in current}
        for item in incoming:
            key = identity(item)
            if key not in seen:
                merged.append(copy.deepcopy(item))
                seen.add(key)
        return merged
    return copy.deepcopy(current)


def apply_restore(data: dict, backup: dict, *, sections: list[str], mode: str = "selective") -> dict:
    backup = rebrand_legacy_backup(backup)
    validation = validate_backup(backup)
    if not validation.get("ok"):
        return {"ok": False, "restored_sections": [], "skipped_sections": sections, "warnings": validation.get("warnings", []), "errors": validation.get("errors", [])}
    incoming_sections = backup.get("sections") or {}
    mode = str(mode or "selective")
    restored = []
    skipped = []
    warnings = _applicable_warnings(validation.get("warnings", []), data)
    errors = []
    if "rf_bridge" in sections and (numbering_error := _rf_numbering_error(incoming_sections.get("rf_bridge"))):
        return {"ok": False, "restored_sections": [], "skipped_sections": list(sections),
                "warnings": warnings, "errors": [numbering_error]}
    if mode == "merge_safe" and "rf_bridge" in sections and "rf_bridge" in incoming_sections:
        if rf_bridge_signature_conflicts(data, incoming_sections.get("rf_bridge") or {}):
            return {
                "ok": False,
                "restored_sections": [],
                "skipped_sections": list(sections),
                "warnings": warnings,
                "errors": [{
                    "code": "rf_bridge_conflict",
                    "section": "rf_bridge",
                    "message": "RF Bridge conflicts block merge-safe restore.",
                }],
            }
    for section in sections:
        if section not in incoming_sections:
            skipped.append(section)
            continue
        incoming = copy.deepcopy(incoming_sections[section])
        _restore_section(data, section, incoming, mode=mode, warnings=warnings)
        restored.append(section)
    if errors:
        return {"ok": False, "restored_sections": restored, "skipped_sections": skipped, "warnings": warnings, "errors": errors}
    return {
        "ok": True,
        "restored_sections": restored,
        "skipped_sections": skipped,
        "warnings": warnings,
        "post_restore_actions": [
            "Review notification devices",
            "Retest notifications",
            "Review Config Lock",
            *(["Review camera sources and re-link direct ONVIF credentials"]
              if any(item.get("code") == "camera_reconciliation_required"
                     for item in warnings if isinstance(item, dict)) else []),
        ],
    }


def _restore_section(data: dict, section: str, incoming: Any, *, mode: str, warnings: list) -> None:
    sensor_manager = data.setdefault("sensor_manager", {})
    recipes = sensor_manager.setdefault("recipes", {})
    notifications = data.setdefault("notifications", {})
    ui = data.setdefault("ui", {})
    merge = mode == "merge_safe"

    if section == "users":
        current = data.get("users", [])
        current_by_id = {user.get("id"): user for user in current if isinstance(user, dict)}
        restored_users = []
        for user in incoming if isinstance(incoming, list) else []:
            if not isinstance(user, dict):
                continue
            # A person who is still here keeps whatever the backup doesn't
            # carry: PIN, tags, fingerprints, absence and, for backups that
            # predate it, the temporary access window.
            restored = {
                **copy.deepcopy(current_by_id.get(user.get("id")) or {}),
                **copy.deepcopy(user),
            }
            restored["allow_personal_device_registration"] = (
                restored.get("allow_personal_device_registration") is True
            )
            if restored.get("temporary_access") is None:
                restored.pop("temporary_access", None)
            if not restored.get("pin_hash"):
                restored["enabled"] = False
                warnings.append({"level": "warning", "code": "credentials_not_included", "message": f"User {restored.get('name') or restored.get('id')} needs a PIN reset."})
            restored_users.append(restored)
        data["users"] = _merge_dict_missing({u.get("id"): u for u in current if isinstance(u, dict) and u.get("id")}, {u.get("id"): u for u in restored_users if u.get("id")}).values() if merge else restored_users
        if merge:
            data["users"] = list(data["users"])
    elif section == "credentials" and isinstance(incoming, dict):
        registry = data.setdefault("credential_identity", {})
        relink = incoming.get("relink_required")
        relink = relink if isinstance(relink, list) else []
        linked_ids, linked_labels = _linked_credentials(data)
        safe_records = []
        for item in relink:
            if not isinstance(item, dict):
                continue
            credential_id = item.get("credential_id")
            if (str(credential_id) in linked_ids if credential_id
                    else (str(item.get("user_id")), str(item.get("label"))) in linked_labels):
                continue  # Still works on this installation.
            safe_records.append({
                "credential_id": item.get("credential_id"),
                "label": item.get("label"),
                "credential_type": item.get("credential_type"),
                "user_id": item.get("user_id"),
                "enabled": False,
                "requires_relink": True,
                "alias_count": max(0, int(item.get("alias_count") or 0)),
            })
        existing = registry.get("relink_required") if isinstance(registry.get("relink_required"), list) else []
        if merge:
            keyed = {
                str(item.get("credential_id") or f"existing-{index}"): copy.deepcopy(item)
                for index, item in enumerate(existing)
                if isinstance(item, dict)
            }
            for index, item in enumerate(safe_records):
                keyed.setdefault(str(item.get("credential_id") or f"imported-{index}"), item)
            registry["relink_required"] = list(keyed.values())
        else:
            registry["relink_required"] = safe_records
        if safe_records:
            warnings.append({
                "level": "warning",
                "code": "credentials_require_relink",
                "message": f"{len(safe_records)} credential record(s) were restored disabled and require relinking.",
            })
    elif section == "zones":
        data["zones"] = _merge_dict_missing(data.get("zones", {}), incoming) if merge and isinstance(incoming, dict) else incoming
    elif section == "modes":
        if isinstance(incoming, dict):
            data["modes"] = _merge_dict_missing(data.get("modes", {}), incoming.get("modes", {})) if merge else incoming.get("modes", {})
            apply_legacy_delays_to_modes(
                data.get("modes"),
                incoming.get("delays"),
                missing_only=True,
            )
            # Archives from before arming_policy existed leave the current policy as is.
            if isinstance(incoming.get("arming_policy"), dict):
                data["arming_policy"] = normalize_arming_policy(
                    {**normalize_arming_policy(data.get("arming_policy")), **incoming["arming_policy"]}
                    if merge else incoming["arming_policy"]
                )
    elif section == "sensors" and isinstance(incoming, dict):
        sensor_manager["sensors"] = _merge_dict_missing(sensor_manager.get("sensors", {}), incoming.get("sensors", {})) if merge else incoming.get("sensors", {})
        camera_default = {"version": 1, "cameras": {}}
        incoming_cameras = incoming.get("camera_registry", camera_default)
        if merge:
            existing_cameras = data.get("camera_registry", camera_default)
            data["camera_registry"] = {
                "version": 1,
                "cameras": _merge_dict_missing(
                    existing_cameras.get("cameras", {}), incoming_cameras.get("cameras", {}),
                ),
            }
        else:
            data["camera_registry"] = incoming_cameras
        restored_cameras = incoming_cameras.get("cameras", {}) if isinstance(incoming_cameras, dict) else {}
        if restored_cameras:
            direct_count = sum(1 for camera in restored_cameras.values()
                               if isinstance(camera, dict) and camera.get("source_kind") == "onvif")
            warnings.append({
                "level": "warning", "code": "camera_reconciliation_required",
                "message": (
                    f"Review {len(restored_cameras)} restored camera source(s) and their detection "
                    "bindings before relying on camera alarms. "
                    + (f"Re-link credentials for {direct_count} direct ONVIF camera(s)." if direct_count else "")
                ),
            })
        sources = incoming.get("external_event_sources", sensor_manager.get("external_event_sources", []))
        sensor_manager["external_event_sources"] = _merge_restore_value(sensor_manager.get("external_event_sources", []), sources) if merge else sources
        sensor_manager["action_targets"] = _merge_dict_missing({item.get("id"): item for item in sensor_manager.get("action_targets", []) if isinstance(item, dict) and item.get("id")}, {item.get("id"): item for item in incoming.get("action_targets", []) if isinstance(item, dict) and item.get("id")}).values() if merge else incoming.get("action_targets", [])
        if merge:
            sensor_manager["action_targets"] = list(sensor_manager["action_targets"])
    elif section == "sensor_alerts":
        notifications["sensor_alerts"] = _merge_restore_value(notifications.get("sensor_alerts", {}), incoming) if merge else incoming
    elif section == "notifications":
        local = {key: value for key, value in notifications.items() if key in NOTIFICATION_LOCAL_KEYS}
        incoming = {key: value for key, value in incoming.items() if key not in NOTIFICATION_LOCAL_KEYS} if isinstance(incoming, dict) else {}
        if merge:
            incoming = _merge_restore_value({key: value for key, value in notifications.items()
                                             if key not in NOTIFICATION_LOCAL_KEYS}, incoming)
        notifications.clear()
        notifications.update(incoming)
        notifications.update(local)
    elif section == "notification_templates":
        notifications["message_templates"] = _merge_restore_value(notifications.get("message_templates", {}), incoming) if merge else incoming
    elif section == "escalation" and isinstance(incoming, dict):
        data["escalation"] = _merge_restore_value(data.get("escalation", {}), incoming) if merge else incoming
    elif section == "recipes" and isinstance(incoming, dict):
        for key in ("alarm_reactions", "input_adapters", "action_schedules", "vacation_schedules", "alarm_schedules", "action_tags"):
            value = incoming.get(key, recipes.get(key, []))
            recipes[key] = _merge_restore_value(recipes.get(key, []), value) if merge else value
        if "action_targets" in incoming:
            targets = incoming.get("action_targets", [])
            sensor_manager["action_targets"] = _merge_restore_value(sensor_manager.get("action_targets", []), targets) if merge else targets
    elif section == "device_capabilities" and isinstance(incoming, dict):
        registry = data.setdefault("device_capability_registry", {})
        if merge:
            registry["registered_targets"] = _merge_dict_missing(
                registry.get("registered_targets", {}) if isinstance(registry.get("registered_targets"), dict) else {},
                incoming.get("registered_targets", {}) if isinstance(incoming.get("registered_targets"), dict) else {},
            )
            registry["overrides"] = _merge_dict_missing(
                registry.get("overrides", {}) if isinstance(registry.get("overrides"), dict) else {},
                incoming.get("overrides", {}) if isinstance(incoming.get("overrides"), dict) else {},
            )
            registry["discovery_exclusions"] = _merge_dict_missing(
                registry.get("discovery_exclusions", {}) if isinstance(registry.get("discovery_exclusions"), dict) else {},
                incoming.get("discovery_exclusions", {}) if isinstance(incoming.get("discovery_exclusions"), dict) else {},
            )
        else:
            registry["registered_targets"] = incoming.get("registered_targets", {}) if isinstance(incoming.get("registered_targets"), dict) else {}
            registry["overrides"] = incoming.get("overrides", {}) if isinstance(incoming.get("overrides"), dict) else {}
            registry["discovery_exclusions"] = incoming.get("discovery_exclusions", {}) if isinstance(incoming.get("discovery_exclusions"), dict) else {}
    elif section == "resource_lifecycle" and isinstance(incoming, dict):
        if incoming.get("version") != 1:
            raise ValueError("unsupported_lifecycle_registry_version")
        current = data.get("resource_lifecycle") if isinstance(data.get("resource_lifecycle"), dict) else {}
        if merge:
            data["resource_lifecycle"] = {
                "version": 1,
                "records": _merge_dict_missing(
                    current.get("records", {}) if isinstance(current.get("records"), dict) else {},
                    incoming.get("records", {}) if isinstance(incoming.get("records"), dict) else {},
                ),
                "tombstones": _merge_dict_missing(
                    current.get("tombstones", {}) if isinstance(current.get("tombstones"), dict) else {},
                    incoming.get("tombstones", {}) if isinstance(incoming.get("tombstones"), dict) else {},
                ),
                "migration": copy.deepcopy(current.get("migration", {})),
            }
        else:
            data["resource_lifecycle"] = {
                "version": 1,
                "records": copy.deepcopy(incoming.get("records", {})) if isinstance(incoming.get("records"), dict) else {},
                "tombstones": copy.deepcopy(incoming.get("tombstones", {})) if isinstance(incoming.get("tombstones"), dict) else {},
                "migration": copy.deepcopy(incoming.get("migration", {})) if isinstance(incoming.get("migration"), dict) else {},
            }
    elif section == "smart_arm_triggers":
        recipes["smart_arm_triggers"] = _merge_restore_value(recipes.get("smart_arm_triggers", {}), incoming) if merge else incoming
    elif section == "sos_duress":
        incidents = incoming.pop("recent_incidents", None) if isinstance(incoming, dict) else None
        security = data.setdefault("security", {})
        security["sos"] = _merge_restore_value(security.get("sos", {}), incoming) if merge else incoming
        if isinstance(incidents, list):
            data["sos_audit_log"] = _merge_restore_value(data.get("sos_audit_log", []), incidents) if merge else incidents
        data.setdefault("security_runtime", {}).update({"sos_active": False})
    elif section == "rf_bridge" and isinstance(incoming, dict):
        if merge:
            rf_bridge = data.setdefault("rf_bridge", {})
            for key, value in incoming.items():
                if key in {"paired_sensors", "excluded_sensors", "suppression_tombstones"} and isinstance(value, dict):
                    rf_bridge[key] = _merge_dict_missing(rf_bridge.get(key, {}), value)
                elif key not in rf_bridge:
                    rf_bridge[key] = copy.deepcopy(value)
        else:
            data["rf_bridge"] = copy.deepcopy(incoming)
    elif section == "esphome_manager" and isinstance(incoming, dict):
        for key in ("esphome_manager", "esphome_builder"):
            value = incoming.get(key, {})
            data[key] = _merge_restore_value(data.get(key, {}), value) if merge else value
    elif section == "mqtt":
        data["mqtt"] = _merge_restore_value(data.get("mqtt", {}), incoming) if merge else incoming
    elif section == "alarm_card" and isinstance(incoming, dict):
        for key in ("overview_card", "smart_card_setup"):
            value = incoming.get(key, ui.get(key, {}))
            ui[key] = _merge_restore_value(ui.get(key, {}), value) if merge else value
    elif section == "history" and isinstance(incoming, dict):
        value = incoming.get("ui", ui.get("history", {}))
        ui["history"] = _merge_restore_value(ui.get("history", {}), value) if merge else value
        value = incoming.get("ui_panels", data.get("ui_panels", {}))
        data["ui_panels"] = _merge_restore_value(data.get("ui_panels", {}), value) if merge else value
        if isinstance(incoming.get("history"), dict):
            # Recovery archives and purge quotas belong to this installation,
            # not to a portable settings/history section (including older ZIPs).
            local_history = data.setdefault("history", {})
            for key, value in incoming["history"].items():
                if key not in {"purge_recovery", "maintenance"}:
                    local_history[key] = _merge_restore_value(local_history[key], value) if merge and key in local_history else value
        for key in ("activity_log", "alarm_triggers", "user_activity_log", "sensor_stats"):
            if key in incoming:
                data[key] = _merge_restore_value(data[key], incoming[key]) if merge and key in data else incoming[key]
        if isinstance(incoming.get("phone_departure"), dict):
            value = incoming["phone_departure"]
            data["phone_departure_history"] = _merge_restore_value(data.get("phone_departure_history", {}), value) if merge else copy.deepcopy(value)
        if isinstance(incoming.get("notification_delivery"), dict):
            value = incoming["notification_delivery"]
            notifications["history"] = _merge_restore_value(notifications.get("history", {}), value) if merge else copy.deepcopy(value)
    elif section == "audit_log" and isinstance(incoming, dict):
        imported = copy.deepcopy(incoming)
        imported["imported_from_backup"] = True
        data["audit_log_archive"] = data.get("audit_log_archive", [])[-4:] + [imported]
        warnings.append({"level": "info", "code": "audit_log_archived", "message": "Imported audit entries were archived and did not replace the local audit log."})
    elif section == "mobile_app" and isinstance(incoming, dict):
        root = data.setdefault("mobile_app", {})
        root.setdefault("version", 1)
        root.setdefault("server_generation", uuid.uuid4().hex)
        root.setdefault("revision", 0)
        root.setdefault("devices", {})
        root.setdefault("tombstones", {})
        restored = []
        for item in incoming.get("records", []):
            if not isinstance(item, dict):
                continue
            restored.append(
                {
                    "restore_record_id": f"restored_{uuid.uuid4().hex}",
                    "source_record_id": item.get("record_id"),
                    "device_name": item.get("device_name"),
                    "platform": item.get("platform"),
                    "app_version": item.get("app_version"),
                    "assigned_user_id": item.get("assigned_user_id"),
                    "usage_profile": item.get("usage_profile"),
                    "action_policy": copy.deepcopy(item.get("action_policy", {})),
                    "sensor_policy": copy.deepcopy(item.get("sensor_policy", {})),
                    "location_mode": item.get("location_mode"),
                    "notification_settings": copy.deepcopy(
                        item.get("notification_settings", {})
                    ),
                    "public_key_metadata": copy.deepcopy(
                        item.get("public_key_metadata", {})
                    ),
                    "status": "unresolved",
                    "restore_reconciliation_required": True,
                    "home_assistant_registration_required": True,
                    "push_reregistration_required": True,
                    "secure_approval_available": False,
                }
            )
        if merge:
            existing = root.get("restore_records")
            existing = existing if isinstance(existing, list) else []
            root["restore_records"] = existing + restored
        else:
            root["restore_records"] = restored
        warnings.append({
            "level": "warning",
            "code": "mobile_reconciliation_required",
            "message": (
                f"{len(restored)} mobile record(s) were restored as inactive "
                "metadata and require live identity, registration, key, and push "
                "reconciliation."
            ),
        })
    elif section == "system" and isinstance(incoming, dict):
        system_ui = incoming.get("ui") if isinstance(incoming.get("ui"), dict) else {}
        for key in ("language", "clock_format", "hidden_tabs", "history_tab_enabled"):
            if key in system_ui and (not merge or key not in ui):
                ui[key] = system_ui[key]
        if "compatibility" in incoming:
            value = incoming["compatibility"]
            data["compatibility"] = _merge_restore_value(data.get("compatibility", {}), value) if merge else value
        policy = incoming.get("absence_policy")
        if isinstance(policy, dict) and isinstance(policy.get("household_safeguard"), bool):
            if not merge or "absence_policy" not in data:
                data["absence_policy"] = dict(policy)
        # Config Lock stays as it is here. A backup never carries its password,
        # and restoring settings must not switch the protection off.
