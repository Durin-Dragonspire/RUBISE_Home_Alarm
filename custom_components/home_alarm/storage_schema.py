"""Canonical live-storage schema validation for RUBISE Home Alarm.

Home Assistant's ``Store`` version is intentionally independent from this
application-level version.  The former controls HA's storage wrapper; this
module controls the shape of the data inside it.
"""

from __future__ import annotations

import copy
from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Any

try:
    from .const import (
        MODE_NOTIFICATION_SEVERITIES,
        PERSISTED_ALARM_STATES,
        SUPPORTED_MODES,
    )
    from .external_event_contract import validate_external_event_sources
    from .zone_membership import zone_overlap_delay_conflicts
except ImportError:  # Standalone audit and unit-test execution.
    from const import MODE_NOTIFICATION_SEVERITIES, PERSISTED_ALARM_STATES, SUPPORTED_MODES
    from external_event_contract import validate_external_event_sources
    from zone_membership import zone_overlap_delay_conflicts

try:
    from .notification_device_lifecycle import (
        LIFECYCLE_ACTIVE,
        LIFECYCLE_EXCLUDED,
        excluded_notification_target_references,
    )
except ImportError:
    from notification_device_lifecycle import (
        LIFECYCLE_ACTIVE,
        LIFECYCLE_EXCLUDED,
        excluded_notification_target_references,
    )


CURRENT_STORAGE_SCHEMA_VERSION = 1
MIN_SUPPORTED_LEGACY_STORAGE_VERSION = 0
SCHEMA_VERSION_KEY = "schema_version"

_REQUIRED_MAPPING_KEYS = (
    "modes",
    "zones",
    "ui",
    "notifications",
    "sensor_manager",
)
_REQUIRED_LIST_KEYS = ("users", "alarm_triggers")
_OPTIONAL_MAPPING_KEYS = (
    "_panel_sync",
    "activity_coalescing",
    "activity_log",
    "camera_registry",
    "audit_log",
    "compatibility",
    "config_lock",
    "credential_identity",
    "device_capability_registry",
    "device_sensor_alerts",
    "escalation",
    "esphome_builder",
    "esphome_manager",
    "history",
    "mobile_app",
    "mqtt",
    "phone_departure_history",
    "rf_bridge",
    "resource_lifecycle",
    "security",
    "security_runtime",
    "sensor_stats",
    "setup_wizard",
    "ui_panels",
    "user_activity_log",
)
_OPTIONAL_LIST_KEYS = ("credential_audit_log", "sos_audit_log")
_DEPRECATED_TOP_LEVEL_KEYS = (
    "pin",
    "armed_modes_policy",
    "delays",
    "sensor_zone_mapping",
)
_VIRTUAL_ZONE_IDS = {"_unassigned", "_sos", "__alert_only__"}
# Configuration/History panels opened inside the RUBISE app (mobile_panel_access).
_APP_ACCESS_MODES = frozenset({"all", "elevation", "disabled"})
_ALLOWED_LAST_ARMED_STATES = frozenset(
    state for state in PERSISTED_ALARM_STATES if state.startswith("armed_")
)
_OPTIONAL_CANONICAL_DEFAULTS: tuple[tuple[tuple[str, ...], Any], ...] = (
    (("last_armed",), None),
    (("ui_panels",), {"history_panel_enabled": False}),
    (("ui_panels", "app_access"), "elevation"),
    (("ui_panels", "app_allow_users_config"), False),
    (("ui_panels", "app_allow_users_history"), False),
    (("compatibility",), {}),
    (("activity_coalescing",), {}),
    (("history",), {}),
    (("activity_log",), {}),
    (("user_activity_log",), {}),
    (("audit_log",), {}),
    (("device_capability_registry",), {"registered_targets": {}, "overrides": {}, "discovery_exclusions": {}}),
    (("sensor_stats",), {}),
    (("setup_wizard",), {}),
    (("config_lock",), {}),
    (("security",), {}),
    (("security_runtime",), {}),
    (("sos_audit_log",), []),
    (("credential_audit_log",), []),
    (("credential_identity",), {}),
    (("escalation",), {}),
    (("esphome_builder",), {"modules": []}),
    (("esphome_manager",), {}),
    (("rf_bridge",), {}),
    (("resource_lifecycle",), {"version": 1, "records": {}, "tombstones": {}, "migration": {}}),
    (("mqtt",), {}),
    (("mobile_app",), {"version": 1, "devices": {}, "tombstones": {}}),
    (("phone_departure_history",), {}),
    (("ui", "clock_format"), "auto"),
    (("ui", "hidden_tabs"), []),
    (("ui", "history_tab_enabled"), False),
    (("ui", "history"), {}),
    (("ui", "overview_card"), {}),
    (("ui", "smart_card_setup"), {}),
    (("ui", "ui_warnings"), {}),
    (("notifications", "devices"), {}),
    (("notifications", "groups"), {"all": [], "security_admin": []}),
    (("notifications", "group_labels"), {}),
    (("notifications", "rules"), {}),
    (("notifications", "event_policies"), {}),
    (("sensor_manager", "sensors"), {}),
    (("sensor_manager", "sensor_stats_archive"), []),
    (("sensor_manager", "pending_sensor_ids"), {}),
    (("sensor_manager", "recent_sensor_deletions"), []),
    (("sensor_manager", "external_event_sources"), []),
    (("sensor_manager", "action_targets"), []),
    (("sensor_manager", "recipes"), {}),
    (("sensor_manager", "recipes", "alarm_reactions"), []),
    (("sensor_manager", "recipes", "input_adapters"), []),
    (("sensor_manager", "recipes", "action_schedules"), []),
    (("sensor_manager", "recipes", "vacation_schedules"), []),
    (("sensor_manager", "recipes", "alarm_schedules"), []),
    (("sensor_manager", "recipes", "smart_arm_triggers"), {}),
    (("sensor_manager", "recipes", "smart_arm_triggers", "rules"), []),
    (("sensor_manager", "recipes", "smart_arm_triggers", "runtime"), {"pending": None}),
    (("sensor_manager", "recipes", "smart_arm_triggers", "location_aware_arming"), {"enabled": False, "profiles": []}),
)

_UI_BOOLEAN_DEFAULTS: dict[tuple[str, ...], bool] = {
    ("hide_disabled_modes",): True,
    ("history_tab_enabled",): False,
    ("ui_warnings", "phone_departure_reliability_warning_dismissed"): False,
    ("overview_card", "fast_feedback"): True,
    ("overview_card", "pin_takeover_enabled"): True,
    ("overview_card", "match_theme_elements"): True,
    ("overview_card", "show_header_icon"): True,
    ("overview_card", "show_sensor_source"): True,
    ("overview_card", "show_sensor_duration"): True,
    ("overview_card", "show_sos_incidents"): True,
    ("overview_card", "show_duress_incidents"): False,
    ("overview_card", "show_sos_button"): False,
    ("overview_card", "show_sos_acknowledge"): True,
    ("overview_card", "show_sos_clear"): True,
}

# Persisted switches below are consumed by runtime managers. They must never
# inherit Python/JavaScript truthiness (for example, ``"false"`` evaluating as
# enabled). Missing keys retain their owning subsystem's normal default; only
# present, malformed values are repaired here. Authority-producing switches
# fail closed, while protection requirements fail secure.
_RUNTIME_BOOLEAN_DEFAULTS: dict[tuple[str, ...], bool] = {
    ("activity_coalescing", "enabled"): True,
    ("audit_log", "enabled"): True,
    ("config_lock", "enabled"): True,
    ("notifications", "enabled"): False,
    ("notifications", "message_templates", "enabled"): False,
    ("notifications", "history", "store_message_preview"): False,
    ("notifications", "actionable", "enabled"): False,
    ("notifications", "actionable", "alarm", "enabled"): False,
    ("notifications", "actionable", "alarm", "show_disarm_with_pin"): False,
    ("notifications", "actionable", "alarm", "show_open_rubise"): False,
    ("notifications", "actionable", "alarm", "show_actions_on_reminders"): False,
    ("notifications", "actionable", "alarm", "require_device_unlock"): True,
    ("notifications", "actionable", "entry_delay", "enabled"): False,
    ("notifications", "actionable", "entry_delay", "show_disarm_with_pin"): False,
    ("notifications", "actionable", "entry_delay", "show_open_rubise"): False,
    ("notifications", "actionable", "entry_delay", "require_device_unlock"): True,
    ("notifications", "actionable", "sos", "enabled"): False,
    ("notifications", "actionable", "sos", "show_acknowledge"): False,
    ("notifications", "actionable", "sos", "show_clear"): False,
    ("notifications", "actionable", "sos", "show_open_rubise"): False,
    ("notifications", "actionable", "sos", "show_actions_on_reminders"): False,
    ("notifications", "actionable", "sos", "require_device_unlock"): True,
    ("notifications", "actionable", "sos", "send_result_for_silent_duress"): False,
    ("notifications", "actionable", "confirmations", "enabled"): False,
    ("notifications", "actionable", "confirmations", "accepted"): False,
    ("notifications", "actionable", "confirmations", "rejected"): False,
    ("notifications", "actionable", "confirmations", "expired"): False,
    ("notifications", "actionable", "confirmations", "also_notify_original_targets"): False,
    ("notifications", "reminder", "enabled"): False,
    ("notifications", "reminder", "require_new_event"): True,
    ("notifications", "reminder", "use_watchdog_delay"): True,
    ("notifications", "reminder", "actionable_reminder"): False,
    ("notifications", "sensor_alerts", "enabled"): False,
    ("mqtt", "enabled"): False,
    ("mqtt", "retain_state"): False,
    ("mqtt", "retain_status"): False,
    ("mqtt", "retain_events"): False,
    ("mqtt", "commands", "enabled"): False,
    ("mqtt", "commands", "require_code"): True,
    ("mqtt", "commands", "allow_arm_without_code"): False,
    ("mqtt", "commands", "allow_disarm_without_code"): False,
    ("mqtt", "commands", "publish_results"): False,
    ("mqtt", "external_sensor_events", "enabled"): False,
    ("mqtt", "external_sensor_events", "allow_unknown_sensors"): False,
    ("mqtt", "external_sensor_events", "auto_promote_sensors"): False,
    ("mqtt", "external_sensor_events", "ignore_retained"): True,
    ("mqtt", "sensor_bindings", "enabled"): False,
    ("mqtt", "discovery", "enabled"): False,
    ("mqtt", "discovery", "publish_alarm_control_panel"): False,
    ("mqtt", "discovery", "publish_binary_sensors"): False,
    ("mqtt", "discovery", "publish_sensor_activity"): False,
    ("mqtt", "discovery", "retain_discovery"): False,
    ("rf_bridge", "enabled"): False,
    ("rf_bridge", "emit_compat_events"): False,
    ("rf_bridge", "create_binary_sensors"): False,
    ("rf_bridge", "settings", "pairing_safety_window_enabled"): True,
    ("sensor_manager", "recipes", "smart_arm_triggers", "enabled"): False,
    (
        "sensor_manager", "recipes", "smart_arm_triggers",
        "location_aware_arming", "enabled",
    ): False,
    ("security", "sos", "enabled"): False,
    ("security", "sos", "pin_enabled"): False,
    ("security", "sos", "duress_pin_enabled"): False,
    ("security", "sos", "sos_pin_enabled"): False,
    ("security", "sos", "allow_lockout_bypass"): False,
    ("security", "sos", "require_admin_to_clear"): True,
    ("security", "sos", "log_to_history"): True,
    ("security", "sos", "block_audible_during_duress"): True,
    ("security", "sos", "include_duress_details_in_events"): False,
    ("security", "sos", "incident_policy", "require_admin_pin_to_clear"): True,
    ("security", "sos", "incident_policy", "allow_acknowledge_without_pin"): False,
    ("security", "sos", "incident_policy", "auto_clear_on_disarm"): False,
    ("security", "sos", "incident_policy", "log_incidents"): True,
    ("security", "sos", "incident_policy", "acknowledge_stops_reminders"): True,
    ("security", "sos", "incident_policy", "acknowledge_stops_escalation"): False,
    ("security", "sos", "incident_policy", "acknowledge_requires_pin"): True,
    ("security", "pin_lockout", "enabled"): True,
    ("security", "pin_lockout", "log_failed_attempts"): True,
    ("phone_departure_history", "enabled"): False,
    ("phone_departure_history", "detailed_updates_enabled"): False,
}


def _runtime_boolean_repairs(data: Any, *, apply: bool) -> list[str]:
    """Find or apply fail-closed repairs for runtime-consumed booleans."""

    if not isinstance(data, dict):
        return []
    repaired: list[str] = []

    def repair(mapping: Any, key: str, path: str, invalid_default: bool) -> None:
        if not isinstance(mapping, dict) or key not in mapping:
            return
        if isinstance(mapping.get(key), bool):
            return
        repaired.append(path)
        if apply:
            mapping[key] = invalid_default

    for path, invalid_default in _RUNTIME_BOOLEAN_DEFAULTS.items():
        node: Any = data
        for key in path[:-1]:
            node = node.get(key) if isinstance(node, dict) else None
        repair(node, path[-1], ".".join(path), invalid_default)

    notifications = data.get("notifications")
    if isinstance(notifications, dict):
        devices = notifications.get("devices")
        if isinstance(devices, dict):
            for device_id, device in devices.items():
                repair(device, "enabled", f"notifications.devices.{device_id}.enabled", False)
        rules = notifications.get("rules")
        if isinstance(rules, dict):
            for rule_id, rule in rules.items():
                repair(rule, "enabled", f"notifications.rules.{rule_id}.enabled", False)
        sensor_alerts = notifications.get("sensor_alerts")
        sensor_rules = sensor_alerts.get("rules") if isinstance(sensor_alerts, dict) else None
        if isinstance(sensor_rules, list):
            for index, rule in enumerate(sensor_rules):
                prefix = f"notifications.sensor_alerts.rules.{index}"
                repair(rule, "enabled", f"{prefix}.enabled", False)
                repair(rule, "notify_when_cleared", f"{prefix}.notify_when_cleared", False)
                repair(rule, "fire_ha_event", f"{prefix}.fire_ha_event", False)

    sensor_manager = data.get("sensor_manager")
    sensors = sensor_manager.get("sensors") if isinstance(sensor_manager, dict) else None
    if isinstance(sensors, dict):
        for sensor_id, sensor in sensors.items():
            repair(sensor, "enabled", f"sensor_manager.sensors.{sensor_id}.enabled", False)

    esphome_manager = data.get("esphome_manager")
    esphome_devices = esphome_manager.get("devices") if isinstance(esphome_manager, dict) else None
    if isinstance(esphome_devices, dict):
        for device_id, device in esphome_devices.items():
            repair(device, "enabled", f"esphome_manager.devices.{device_id}.enabled", False)
    capability_registry = data.get("device_capability_registry")
    registered_targets = capability_registry.get("registered_targets") if isinstance(capability_registry, dict) else None
    if isinstance(registered_targets, dict):
        for target_id, target in registered_targets.items():
            repair(
                target, "enabled",
                f"device_capability_registry.registered_targets.{target_id}.enabled",
                False,
            )

    credential_identity = data.get("credential_identity")
    for collection_name in ("credentials", "readers", "reader_bindings"):
        collection = credential_identity.get(collection_name) if isinstance(credential_identity, dict) else None
        if isinstance(collection, dict):
            records = collection.items()
        elif isinstance(collection, list):
            records = enumerate(collection)
        else:
            records = ()
        for record_id, record in records:
            repair(
                record, "enabled",
                f"credential_identity.{collection_name}.{record_id}.enabled", False,
            )

    return repaired


def _ui_boolean_repairs_required(ui: Any) -> bool:
    if not isinstance(ui, dict):
        return False
    for path, default in _UI_BOOLEAN_DEFAULTS.items():
        node: Any = ui
        for key in path[:-1]:
            node = node.get(key) if isinstance(node, dict) else None
        if isinstance(node, dict):
            value = node.get(path[-1], default)
            if not isinstance(value, bool):
                return True
    return False


def _repair_ui_booleans(ui: Any, repaired: list[str]) -> None:
    if not isinstance(ui, dict):
        return
    for path, default in _UI_BOOLEAN_DEFAULTS.items():
        node: Any = ui
        for key in path[:-1]:
            next_node = node.get(key) if isinstance(node, dict) else None
            if not isinstance(next_node, dict):
                node = None
                break
            node = next_node
        if not isinstance(node, dict):
            continue
        key = path[-1]
        if key in node and not isinstance(node.get(key), bool):
            node[key] = default
            dotted = "ui." + ".".join(path)
            if dotted not in repaired:
                repaired.append(dotted)


@dataclass(slots=True)
class StorageValidationReport:
    """A safe, serializable validation result."""

    valid: bool = True
    schema_version: int | None = None
    errors: list[dict[str, Any]] = field(default_factory=list)
    warnings: list[dict[str, Any]] = field(default_factory=list)
    checked_at: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat(timespec="seconds")
    )

    def error(
        self,
        code: str,
        path: str,
        message: str,
        *,
        expected: str | None = None,
        actual: str | None = None,
    ) -> None:
        self.valid = False
        item = {"code": code, "path": path, "message": message}
        if expected is not None:
            item["expected"] = expected
        if actual is not None:
            item["actual"] = actual
        self.errors.append(item)

    def warning(self, code: str, path: str, message: str) -> None:
        self.warnings.append({"code": code, "path": path, "message": message})

    def as_dict(self) -> dict[str, Any]:
        return {
            "valid": self.valid,
            "schema_version": self.schema_version,
            "errors": copy.deepcopy(self.errors),
            "warnings": copy.deepcopy(self.warnings),
            "checked_at": self.checked_at,
        }


class UnsupportedStorageSchemaError(RuntimeError):
    """Raised when live storage cannot be safely interpreted."""


def detect_storage_schema_version(data: Any) -> int | None:
    """Return the application schema version.

    Existing installations created before the explicit marker are version 0.
    Invalid marker types return ``None`` instead of being guessed.
    """

    if not isinstance(data, dict):
        return None
    if SCHEMA_VERSION_KEY not in data:
        return 0
    value = data.get(SCHEMA_VERSION_KEY)
    if isinstance(value, bool) or not isinstance(value, int):
        return None
    return value


def classify_storage_schema(data: Any) -> str:
    version = detect_storage_schema_version(data)
    if version is None:
        return "invalid"
    if version == CURRENT_STORAGE_SCHEMA_VERSION:
        return "canonical"
    if MIN_SUPPORTED_LEGACY_STORAGE_VERSION <= version < CURRENT_STORAGE_SCHEMA_VERSION:
        return "legacy"
    if version > CURRENT_STORAGE_SCHEMA_VERSION:
        return "future"
    return "unsupported"


def stamp_canonical_schema(data: dict[str, Any]) -> dict[str, Any]:
    data[SCHEMA_VERSION_KEY] = CURRENT_STORAGE_SCHEMA_VERSION
    return data


def normalize_canonical_storage(data: Any) -> tuple[Any, list[str]]:
    """Apply harmless optional defaults to an in-memory canonical copy.

    This function must never rename IDs, move records, or perform structural
    conversion.  Callers intentionally do not save its result during startup.
    """

    if not isinstance(data, dict):
        return data, []

    # Saving is a high-frequency path. Avoid copying the entire store when it
    # is already normalized; copy only when an additive/optional repair is
    # actually required.
    needs_change = False
    for path, _default in _OPTIONAL_CANONICAL_DEFAULTS:
        node: Any = data
        for key in path[:-1]:
            next_node = node.get(key) if isinstance(node, dict) else None
            if not isinstance(next_node, dict):
                node = None
                break
            node = next_node
        if isinstance(node, dict) and path[-1] not in node:
            needs_change = True
            break
    panels_source = data.get("ui_panels")
    if isinstance(panels_source, dict) and not isinstance(panels_source.get("app_allow_users_config", False), bool):
        needs_change = True
    if isinstance(panels_source, dict) and not isinstance(panels_source.get("app_allow_users_history", False), bool):
        needs_change = True
    if isinstance(panels_source, dict) and (not isinstance(panels_source.get("app_access", "elevation"), str)
            or panels_source.get("app_access", "elevation") not in _APP_ACCESS_MODES):
        needs_change = True
    ui_source = data.get("ui")
    if isinstance(ui_source, dict) and (
        ui_source.get("clock_format", "auto") not in {"auto", "12h", "24h"}
        or not isinstance(ui_source.get("hidden_tabs"), list)
        or _ui_boolean_repairs_required(ui_source)
    ):
        needs_change = True
    if _runtime_boolean_repairs(data, apply=False):
        needs_change = True
    rf_bridge_source = data.get("rf_bridge")
    if (
        isinstance(rf_bridge_source, dict)
        and "consume_external_rf_bridge_events" in rf_bridge_source
    ):
        needs_change = True
    recipes_source = (
        ((data.get("sensor_manager") or {}).get("recipes") or {})
        if isinstance(data.get("sensor_manager"), dict)
        else {}
    )
    alarm_schedules_source = (
        recipes_source.get("alarm_schedules", [])
        if isinstance(recipes_source, dict)
        else []
    )
    if isinstance(alarm_schedules_source, list) and any(
        isinstance(record, dict) and ("pin" in record or "pin_policy" in record)
        for record in alarm_schedules_source
    ):
        # This security migration also applies to stores already stamped with
        # the current schema. The scoped-approval feature was introduced
        # without changing the outer storage version, so routing canonical
        # stores directly to validation would otherwise reject them before the
        # legacy migration path had a chance to remove reusable PIN material.
        needs_change = True
    if isinstance(recipes_source, dict):
        for collection in ("vacation_schedules", "action_schedules"):
            records = recipes_source.get(collection, [])
            if isinstance(records, list) and any(
                isinstance(record, dict) and "timezone" in record
                for record in records
            ):
                needs_change = True
                break
        if isinstance(alarm_schedules_source, list) and any(
            isinstance(record, dict) and record.get("timezone") not in (None, "")
            for record in alarm_schedules_source
        ):
            needs_change = True
        smart_arm_source = recipes_source.get("smart_arm_triggers")
        smart_rules_source = smart_arm_source.get("rules", []) if isinstance(smart_arm_source, dict) else []
        if isinstance(smart_rules_source, list) and any(
            isinstance(rule, dict)
            and isinstance(rule.get("schedule"), dict)
            and rule["schedule"].get("timezone") not in (None, "")
            for rule in smart_rules_source
        ):
            needs_change = True
    notifications_source = data.get("notifications")
    sensor_alerts_source = notifications_source.get("sensor_alerts") if isinstance(notifications_source, dict) else None
    sensor_rules_source = sensor_alerts_source.get("rules", []) if isinstance(sensor_alerts_source, dict) else []
    sensor_settings_source = sensor_alerts_source.get("settings") if isinstance(sensor_alerts_source, dict) else None
    if (
        isinstance(sensor_settings_source, dict)
        and sensor_settings_source.get("default_schedule_timezone") not in (None, "")
    ) or (
        isinstance(sensor_rules_source, list)
        and any(
            isinstance(rule, dict)
            and isinstance(rule.get("schedule"), dict)
            and rule["schedule"].get("timezone") not in (None, "")
            for rule in sensor_rules_source
        )
    ):
        needs_change = True
    if not needs_change:
        return data, []

    normalized = copy.deepcopy(data)
    added: list[str] = []
    for path, default in _OPTIONAL_CANONICAL_DEFAULTS:
        node: Any = normalized
        for key in path[:-1]:
            next_node = node.get(key) if isinstance(node, dict) else None
            if not isinstance(next_node, dict):
                node = None
                break
            node = next_node
        if isinstance(node, dict) and path[-1] not in node:
            node[path[-1]] = copy.deepcopy(default)
            added.append(".".join(path))

    # Optional presentation preferences are safe to repair in memory. They
    # must never be able to make the alarm-control store unloadable.
    panels = normalized.get("ui_panels")
    if isinstance(panels, dict) and not isinstance(panels.get("app_allow_users_config", False), bool):
        panels["app_allow_users_config"] = False
        added.append("ui_panels.app_allow_users_config")
    if isinstance(panels, dict) and not isinstance(panels.get("app_allow_users_history", False), bool):
        panels["app_allow_users_history"] = False
        added.append("ui_panels.app_allow_users_history")
    if isinstance(panels, dict) and (not isinstance(panels.get("app_access", "elevation"), str)
            or panels.get("app_access", "elevation") not in _APP_ACCESS_MODES):
        panels["app_access"] = "elevation"
        if "ui_panels.app_access" not in added:
            added.append("ui_panels.app_access")
    ui = normalized.get("ui")
    if isinstance(ui, dict):
        clock_format = ui.get("clock_format", "auto")
        if clock_format not in {"auto", "12h", "24h"}:
            ui["clock_format"] = "auto"
            if "ui.clock_format" not in added:
                added.append("ui.clock_format")
        if not isinstance(ui.get("hidden_tabs"), list):
            ui["hidden_tabs"] = []
            if "ui.hidden_tabs" not in added:
                added.append("ui.hidden_tabs")
        _repair_ui_booleans(ui, added)

    # Runtime authority and operational switches are repaired in the same
    # canonical pipeline used by startup, Storage Health, and persistence.
    # This prevents a current-schema store from bypassing the older migration
    # normalizers and turning the string "false" into an enabled subsystem.
    for path in _runtime_boolean_repairs(normalized, apply=True):
        if path not in added:
            added.append(path)

    rf_bridge = normalized.get("rf_bridge")
    if (
        isinstance(rf_bridge, dict)
        and "consume_external_rf_bridge_events" in rf_bridge
    ):
        rf_bridge.pop("consume_external_rf_bridge_events", None)
        added.append(
            "rf_bridge.consume_external_rf_bridge_events.retired"
        )

    recipes = (
        ((normalized.get("sensor_manager") or {}).get("recipes") or {})
        if isinstance(normalized.get("sensor_manager"), dict)
        else {}
    )
    alarm_schedules = recipes.get("alarm_schedules", []) if isinstance(recipes, dict) else []
    if isinstance(recipes, dict):
        for collection in ("vacation_schedules", "action_schedules"):
            records = recipes.get(collection, [])
            if not isinstance(records, list):
                continue
            for index, schedule in enumerate(records):
                if isinstance(schedule, dict) and "timezone" in schedule:
                    schedule.pop("timezone", None)
                    added.append(
                        f"sensor_manager.recipes.{collection}.{index}.legacy_timezone_override"
                    )
    if isinstance(alarm_schedules, list):
        for index, schedule in enumerate(alarm_schedules):
            if not isinstance(schedule, dict):
                continue
            if schedule.get("timezone") not in (None, ""):
                schedule["timezone"] = ""
                added.append(
                    f"sensor_manager.recipes.alarm_schedules.{index}.legacy_timezone_override"
                )
            had_legacy_authority = "pin" in schedule or "pin_policy" in schedule
            if not had_legacy_authority:
                continue
            schedule.pop("pin", None)
            schedule.pop("pin_policy", None)
            schedule["enabled"] = False
            schedule["authorization"] = {
                "version": 1,
                "status": "revoked",
                "fingerprint": "",
                "approved_by": "",
                "approved_at": None,
                "action": str(schedule.get("action") or ""),
                "revoked_reason": "legacy_pin_migration_review_required",
            }
            added.append(
                f"sensor_manager.recipes.alarm_schedules.{index}.legacy_pin_authority"
            )
    if isinstance(recipes, dict):
        smart_arm = recipes.get("smart_arm_triggers")
        smart_rules = smart_arm.get("rules", []) if isinstance(smart_arm, dict) else []
        if isinstance(smart_rules, list):
            for index, rule in enumerate(smart_rules):
                schedule = rule.get("schedule") if isinstance(rule, dict) else None
                if isinstance(schedule, dict) and schedule.get("timezone") not in (None, ""):
                    schedule["timezone"] = ""
                    added.append(
                        f"sensor_manager.recipes.smart_arm_triggers.rules.{index}.schedule.legacy_timezone_override"
                    )
    notifications = normalized.get("notifications")
    sensor_alerts = notifications.get("sensor_alerts") if isinstance(notifications, dict) else None
    if isinstance(sensor_alerts, dict):
        settings = sensor_alerts.get("settings")
        if isinstance(settings, dict) and settings.get("default_schedule_timezone") not in (None, ""):
            settings["default_schedule_timezone"] = ""
            added.append("notifications.sensor_alerts.settings.legacy_timezone_override")
        sensor_rules = sensor_alerts.get("rules", [])
        if isinstance(sensor_rules, list):
            for index, rule in enumerate(sensor_rules):
                schedule = rule.get("schedule") if isinstance(rule, dict) else None
                if isinstance(schedule, dict) and schedule.get("timezone") not in (None, ""):
                    schedule["timezone"] = ""
                    added.append(
                        f"notifications.sensor_alerts.rules.{index}.schedule.legacy_timezone_override"
                    )
    return normalized, added


def prepare_live_storage(
    data: Any,
) -> tuple[Any, list[str], StorageValidationReport]:
    """Normalize and validate with the one canonical runtime policy.

    Canonical startup, Storage Health, and ordinary saves must all call this
    function. Legacy conversion intentionally remains stricter because it is
    a one-time verified transaction with rollback.
    """

    normalized, normalized_paths = normalize_canonical_storage(data)
    report = validate_canonical_storage(
        normalized,
        require_current_version=True,
        strict_references=False,
    )
    return normalized, normalized_paths, report


def _ids_from_collection(value: Any, *record_keys: str) -> list[str]:
    if isinstance(value, dict):
        return [str(key) for key in value]
    if isinstance(value, list):
        return [
            str(next((item.get(key) for key in (record_keys or ("id",)) if item.get(key) not in (None, "")), ""))
            for item in value
            if isinstance(item, dict)
            and any(item.get(key) not in (None, "") for key in (record_keys or ("id",)))
        ]
    return []


def _check_duplicate_ids(
    report: StorageValidationReport, path: str, value: Any
) -> None:
    ids = _ids_from_collection(value)
    duplicates = sorted({item_id for item_id in ids if ids.count(item_id) > 1})
    if duplicates:
        report.error(
            "duplicate_id",
            path,
            f"Duplicate identifiers were found: {', '.join(duplicates[:5])}.",
        )


def validate_canonical_storage(
    data: Any,
    *,
    require_current_version: bool = True,
    strict_references: bool = False,
) -> StorageValidationReport:
    """Validate canonical live storage without mutating it."""

    report = StorageValidationReport()
    version = detect_storage_schema_version(data)
    report.schema_version = version
    if not isinstance(data, dict):
        report.error(
            "invalid_root",
            "$",
            "Live storage must be an object.",
            expected="object",
            actual=type(data).__name__,
        )
        return report
    if version is None:
        report.error(
            "invalid_schema_version",
            SCHEMA_VERSION_KEY,
            "The storage schema marker must be an integer.",
            expected="integer",
            actual=type(data.get(SCHEMA_VERSION_KEY)).__name__,
        )
        return report
    if require_current_version and version != CURRENT_STORAGE_SCHEMA_VERSION:
        report.error(
            "unsupported_schema_version",
            SCHEMA_VERSION_KEY,
            f"Expected schema {CURRENT_STORAGE_SCHEMA_VERSION}; found {version}.",
            expected=str(CURRENT_STORAGE_SCHEMA_VERSION),
            actual=str(version),
        )

    for key in _REQUIRED_MAPPING_KEYS:
        if not isinstance(data.get(key), dict):
            report.error(
                "invalid_section_type",
                key,
                f"{key} must be an object.",
                expected="object",
                actual=type(data.get(key)).__name__,
            )
    for key in _REQUIRED_LIST_KEYS:
        if not isinstance(data.get(key), list):
            report.error(
                "invalid_section_type",
                key,
                f"{key} must be a list.",
                expected="list",
                actual=type(data.get(key)).__name__,
            )
    for key in _OPTIONAL_MAPPING_KEYS:
        if key in data and not isinstance(data.get(key), dict):
            report.error(
                "invalid_section_type",
                key,
                f"{key} must be an object when present.",
                expected="object",
                actual=type(data.get(key)).__name__,
            )
    for key in _OPTIONAL_LIST_KEYS:
        if key in data and not isinstance(data.get(key), list):
            report.error(
                "invalid_section_type",
                key,
                f"{key} must be a list when present.",
                expected="list",
                actual=type(data.get(key)).__name__,
            )

    esphome_manager = data.get("esphome_manager")
    esphome_excluded = esphome_manager.get("excluded_devices") if isinstance(esphome_manager, dict) else None
    if isinstance(esphome_excluded, dict):
        for device_id, device in esphome_excluded.items():
            if isinstance(device, dict) and device.get("enabled") is not False:
                report.error(
                    "unsafe_lifecycle_enablement",
                    f"esphome_manager.excluded_devices.{device_id}.enabled",
                    "Excluded ESPHome devices must be disabled.",
                )

    lifecycle_registry = data.get("resource_lifecycle")
    if lifecycle_registry is not None and not isinstance(lifecycle_registry, dict):
        report.error(
            "unsupported_lifecycle_registry_version",
            "resource_lifecycle",
            "Unified resource lifecycle registry must be a version-1 object.",
        )
    elif isinstance(lifecycle_registry, dict):
        if isinstance(lifecycle_registry.get("version"), bool) or not isinstance(lifecycle_registry.get("version"), int) or lifecycle_registry.get("version") != 1:
            report.error(
                "unsupported_lifecycle_registry_version",
                "resource_lifecycle.version",
                "Unified resource lifecycle version must be 1.",
            )
        allowed_types = {
            "alarm_sensor", "action_target", "event_source",
            "notification_target", "credential_reader",
        }
        allowed_states = {"active", "excluded", "suppressed"}
        if not isinstance(lifecycle_registry.get("migration", {}), dict):
            report.error("invalid_field_type", "resource_lifecycle.migration", "Lifecycle migration metadata must be an object.")
        for collection in ("records", "tombstones"):
            values = lifecycle_registry.get(collection, {})
            path = f"resource_lifecycle.{collection}"
            if not isinstance(values, dict):
                report.error("invalid_field_type", path, "Lifecycle collection must be an object.")
                continue
            if len(values) > 20000:
                report.error("collection_too_large", path, "Lifecycle collection exceeds 20000 records.")
            for key, record in values.items():
                record_path = f"{path}.{key}"
                if not isinstance(record, dict):
                    report.error("invalid_field_type", record_path, "Lifecycle record must be an object.")
                    continue
                kind = record.get("resource_type")
                identity = str(record.get("resource_id") or "")
                if kind not in allowed_types or not identity or str(key) != f"{kind}:{identity}":
                    report.error("invalid_lifecycle_identity", record_path, "Lifecycle key and stable identity do not match.")
                if len(identity) > 512 or len(str(key)) > 550:
                    report.error("string_too_long", record_path, "Lifecycle stable identity is too long.")
                if collection == "tombstones" and (
                    isinstance(record.get("version", 1), bool)
                    or not isinstance(record.get("version", 1), int)
                    or record.get("version", 1) != 1
                ):
                    report.error(
                        "unsupported_lifecycle_recovery_version",
                        f"{record_path}.version",
                        "Lifecycle tombstone version must be 1.",
                    )
                state = "suppressed" if collection == "tombstones" else record.get("lifecycle_state", "active")
                if state not in allowed_states:
                    report.error("unknown_enum", f"{record_path}.lifecycle_state", "Unknown lifecycle state.")
                revision = record.get("revision", 1)
                if isinstance(revision, bool) or not isinstance(revision, int) or revision < 1:
                    report.error("invalid_field_type", f"{record_path}.revision", "Lifecycle revision must be a positive integer.")
                for text_field, max_length in (("name", 256), ("source_provider", 64), ("source_identity", 512), ("source_fingerprint", 128)):
                    value = record.get(text_field)
                    if value is not None and (not isinstance(value, str) or len(value) > max_length):
                        report.error("invalid_field_type", f"{record_path}.{text_field}", "Lifecycle text field is invalid or too long.")
                recovery = record.get("exclusion_recovery")
                if recovery is not None and not isinstance(recovery, dict):
                    report.error("invalid_field_type", f"{record_path}.exclusion_recovery", "Lifecycle recovery metadata must be an object or null.")
                if isinstance(recovery, dict):
                    recovery_version = recovery.get("version", 1)
                    if isinstance(recovery_version, bool) or not isinstance(recovery_version, int) or recovery_version != 1:
                        report.error("unsupported_lifecycle_recovery_version", f"{record_path}.exclusion_recovery.version", "Lifecycle recovery version must be 1.")
                if collection == "records":
                    if not isinstance(record.get("enabled"), bool):
                        report.error("invalid_field_type", f"{record_path}.enabled", "Lifecycle enablement must be boolean.")
                    if state == "excluded" and record.get("enabled") is not False:
                        report.error("unsafe_lifecycle_enablement", f"{record_path}.enabled", "Excluded resources must be disabled.")

    sensor_manager = data.get("sensor_manager")
    if isinstance(sensor_manager, dict):
        try:
            validate_external_event_sources(
                sensor_manager.get("external_event_sources", [])
            )
        except ValueError as exc:
            # A damaged legacy/restore record is isolated by the runtime
            # adapter manager. Keep the integration available so an admin can
            # repair it through Storage Health instead of failing all setup.
            report.warning(
                "invalid_external_event_sources",
                "sensor_manager.external_event_sources",
                str(exc),
            )

    capability_registry = data.get("device_capability_registry")
    if isinstance(capability_registry, dict):
        exclusions = capability_registry.get("discovery_exclusions", {})
        if not isinstance(exclusions, dict):
            report.error(
                "invalid_field_type",
                "device_capability_registry.discovery_exclusions",
                "Discovery exclusions must be an object.",
            )
        else:
            allowed_categories = {"action_target", "alarm_sensor", "event_source"}
            for category, records in exclusions.items():
                category_path = f"device_capability_registry.discovery_exclusions.{category}"
                if category not in allowed_categories:
                    report.error(
                        "unknown_enum",
                        category_path,
                        "Unknown discovery exclusion category.",
                    )
                    continue
                if not isinstance(records, dict):
                    report.error(
                        "invalid_field_type",
                        category_path,
                        "Discovery exclusion category records must be an object.",
                    )
                    continue
                for entity_id, record in records.items():
                    path = f"{category_path}.{entity_id}"
                    if not isinstance(record, dict):
                        report.error(
                            "invalid_record_type",
                            path,
                            "Discovery exclusion records must be objects.",
                        )
                        continue
                    if str(record.get("entity_id") or "") != str(entity_id) or "." not in str(entity_id):
                        report.error(
                            "invalid_field_type",
                            f"{path}.entity_id",
                            "Discovery exclusion entity IDs must match their storage key.",
                        )
                    try:
                        datetime.fromisoformat(
                            str(record.get("excluded_at") or "").replace("Z", "+00:00")
                        )
                    except (TypeError, ValueError):
                        report.error(
                            "invalid_datetime",
                            f"{path}.excluded_at",
                            "Excluded-at must be a valid ISO timestamp.",
                        )

    state = data.get("state")

    # Transition metadata is recovery input, not configuration authority. A
    # malformed timer record must be visible in Storage Health, but it must not
    # prevent the integration from loading and executing its fail-safe recovery.
    transition_specs = (
        (
            "alarm_transition",
            isinstance(state, str) and state.startswith("arming_"),
            ("transition_id", "target_state", "started_at", "deadline_at"),
        ),
        (
            "entry_transition",
            state == "pending",
            ("transition_id", "mode", "started_at", "deadline_at"),
        ),
        (
            "trigger_runtime",
            state == "triggered",
            ("incident_id", "mode", "triggered_at"),
        ),
    )
    for key, required_for_state, required_fields in transition_specs:
        value = data.get(key)
        if value is None:
            if required_for_state:
                report.warning(
                    "missing_runtime_metadata",
                    key,
                    f"{key} is missing for the persisted transitional state; runtime recovery is required.",
                )
            continue
        if not isinstance(value, dict):
            report.warning(
                "invalid_runtime_metadata",
                key,
                f"{key} is not an object; runtime recovery will ignore it.",
            )
            continue
        for field_name in required_fields:
            if not isinstance(value.get(field_name), str) or not value.get(field_name).strip():
                report.warning(
                    "invalid_runtime_metadata",
                    f"{key}.{field_name}",
                    f"{key}.{field_name} is missing or invalid; runtime recovery is required.",
                )
        if key == "entry_transition":
            events = value.get("events")
            if not isinstance(events, list) or any(
                not isinstance(event, dict) for event in (events or [])
            ):
                report.warning(
                    "invalid_runtime_metadata",
                    "entry_transition.events",
                    "Entry-delay events are invalid; runtime recovery will use a safe empty context.",
                )

    if not isinstance(state, str) or state not in PERSISTED_ALARM_STATES:
        report.error(
            "unknown_enum",
            "state",
            "The alarm state is not recognized.",
            expected="supported alarm state",
            actual=(f"str:{state[:64]}" if isinstance(state, str) else type(state).__name__),
        )

    last_armed = data.get("last_armed")
    if last_armed is not None and last_armed not in _ALLOWED_LAST_ARMED_STATES:
        report.error(
            "unknown_enum",
            "last_armed",
            "The last armed mode is not recognized.",
            expected="supported armed mode or null",
            actual=(
                f"str:{last_armed[:64]}"
                if isinstance(last_armed, str)
                else type(last_armed).__name__
            ),
        )

    ui = data.get("ui")
    if isinstance(ui, dict) and ui.get("clock_format", "auto") not in {
        "auto",
        "12h",
        "24h",
    }:
        report.error("unknown_enum", "ui.clock_format", "Clock format is invalid.")

    ui_panels = data.get("ui_panels")
    if isinstance(ui_panels, dict) and not isinstance(ui_panels.get("app_allow_users_config", False), bool):
        report.error("invalid_type", "ui_panels.app_allow_users_config", "User Configuration access must be boolean.")
    if isinstance(ui_panels, dict) and not isinstance(ui_panels.get("app_allow_users_history", False), bool):
        report.error("invalid_type", "ui_panels.app_allow_users_history", "User History access must be boolean.")
    if isinstance(ui_panels, dict) and (not isinstance(ui_panels.get("app_access", "elevation"), str)
            or ui_panels.get("app_access", "elevation") not in _APP_ACCESS_MODES):
        report.error("unknown_enum", "ui_panels.app_access", "App panel access is invalid.")

    audit_log = data.get("audit_log")
    if isinstance(audit_log, dict):
        retention = audit_log.get("retention_days", 180)
        if isinstance(retention, bool) or not isinstance(retention, int) or retention < 1:
            report.error(
                "invalid_retention",
                "audit_log.retention_days",
                "Audit retention must be a positive whole number.",
            )

    absence_policy = data.get("absence_policy")
    if absence_policy is not None and not (
        isinstance(absence_policy, dict)
        and isinstance(absence_policy.get("household_safeguard", True), bool)
    ):
        report.error(
            "invalid_record_type",
            "absence_policy",
            "The absence policy must be an object with a true or false household_safeguard.",
        )

    users = data.get("users")
    user_ids: set[str] = set()
    if isinstance(users, list):
        _check_duplicate_ids(report, "users", users)
        user_ids = set(_ids_from_collection(users))
        for index, user in enumerate(users):
            if not isinstance(user, dict):
                report.error(
                    "invalid_record_type",
                    f"users.{index}",
                    "User records must be objects.",
                )
                continue
            if not str(user.get("id") or "").strip():
                report.error(
                    "missing_id",
                    f"users.{index}.id",
                    "User records require a stable identifier.",
                )
            if not isinstance(user.get("name"), str) or not user.get("name", "").strip():
                report.error(
                    "missing_name",
                    f"users.{index}.name",
                    "User records require a non-empty display name.",
                )
            role = user.get("role", "guest")
            if role not in {"admin", "user", "guest"}:
                report.error(
                    "unknown_enum",
                    f"users.{index}.role",
                    "User role is not recognized.",
                )
            if "enabled" in user and not isinstance(user.get("enabled"), bool):
                report.error(
                    "invalid_field_type",
                    f"users.{index}.enabled",
                    "User enabled must be a boolean.",
                )
            absence = user.get("absence")
            if absence is not None:
                absence_ok = isinstance(absence, dict)
                for field_name in ("since", "until"):
                    value = absence.get(field_name) if absence_ok else None
                    if not absence_ok or value in (None, "") and field_name == "until":
                        continue
                    try:
                        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
                        absence_ok = parsed.tzinfo is not None
                    except (TypeError, ValueError):
                        absence_ok = False
                if not absence_ok:
                    report.error(
                        "invalid_record_type",
                        f"users.{index}.absence",
                        "An absence needs a start time and an optional end time, both ISO dates with a timezone.",
                    )
            temporary_access = user.get("temporary_access")
            if temporary_access is not None:
                access_path = f"users.{index}.temporary_access"
                if not isinstance(temporary_access, dict):
                    report.error(
                        "invalid_record_type",
                        access_path,
                        "Temporary access must be an object.",
                    )
                else:
                    for field_name in (
                        "enabled",
                        "notify_on_start",
                        "notify_before_expiry",
                        "notify_on_expiry",
                    ):
                        if field_name in temporary_access and not isinstance(
                            temporary_access.get(field_name), bool
                        ):
                            report.error(
                                "invalid_field_type",
                                f"{access_path}.{field_name}",
                                "Temporary-access flags must be booleans.",
                            )
                    for field_name in ("starts_at", "ends_at"):
                        value = temporary_access.get(field_name)
                        if value in (None, ""):
                            continue
                        try:
                            parsed = datetime.fromisoformat(
                                str(value).replace("Z", "+00:00")
                            )
                            if parsed.tzinfo is None or parsed.utcoffset() is None:
                                raise ValueError
                        except (TypeError, ValueError):
                            report.error(
                                "invalid_datetime",
                                f"{access_path}.{field_name}",
                                "Temporary-access times must be timezone-aware ISO timestamps.",
                            )
                    if (
                        temporary_access.get("enabled") is True
                        and not temporary_access.get("ends_at")
                    ):
                        report.error(
                            "missing_required_field",
                            f"{access_path}.ends_at",
                            "Enabled temporary access requires an expiry time.",
                        )
                    timezone_name = temporary_access.get("timezone")
                    if timezone_name is not None and (
                        not isinstance(timezone_name, str)
                        or not timezone_name.strip()
                    ):
                        report.error(
                            "invalid_field_type",
                            f"{access_path}.timezone",
                            "Temporary-access timezone must be a non-empty string.",
                        )
        enabled_admins = [
            user
            for user in users
            if isinstance(user, dict)
            and user.get("enabled", True)
            and user.get("role") == "admin"
        ]
        if not enabled_admins:
            report.error(
                "missing_enabled_admin",
                "users",
                "At least one enabled administrator is required.",
            )
        elif not any(
            not (
                isinstance(user.get("temporary_access"), dict)
                and user["temporary_access"].get("enabled") is True
            )
            for user in enabled_admins
        ):
            # Keep legacy data loadable so an installation can be repaired,
            # while surfacing the administrative lockout risk. New mutations
            # are rejected by the API before reaching this state.
            report.warning(
                "missing_permanent_admin",
                "users",
                "At least one enabled administrator should have unlimited access.",
            )

    for key in ("modes", "zones"):
        _check_duplicate_ids(report, key, data.get(key))
    sensor_manager = data.get("sensor_manager")
    sensors = sensor_manager.get("sensors") if isinstance(sensor_manager, dict) else {}
    if isinstance(sensor_manager, dict) and "sensors" in sensor_manager and not isinstance(sensors, dict):
        report.error(
            "invalid_section_type",
            "sensor_manager.sensors",
            "Managed sensors must be an object.",
        )
    _check_duplicate_ids(report, "sensor_manager.sensors", sensors)
    sensor_ids = set(_ids_from_collection(sensors))
    zones = data.get("zones")
    zone_ids = set(_ids_from_collection(zones)) | _VIRTUAL_ZONE_IDS
    references: list[tuple[str, str]] = []

    if isinstance(sensors, dict):
        for sensor_id, sensor in sensors.items():
            sensor_path = f"sensor_manager.sensors.{sensor_id}"
            if not isinstance(sensor, dict):
                report.error(
                    "invalid_record_type",
                    sensor_path,
                    "Sensor records must be objects.",
                )
                continue
            zone_id = sensor.get("zone_id") or sensor.get("zone")
            if zone_id and str(zone_id) not in zone_ids:
                references.append(
                    (f"{sensor_path}.zone_id", "The sensor references a missing zone.")
                )
            bindings = sensor.get("bindings", [])
            if not isinstance(bindings, list):
                report.error(
                    "invalid_field_type",
                    f"{sensor_path}.bindings",
                    "Sensor bindings must be a list.",
                )
                continue
            for index, binding in enumerate(bindings):
                if not isinstance(binding, dict):
                    report.error(
                        "invalid_record_type",
                        f"{sensor_path}.bindings.{index}",
                        "Sensor binding records must be objects.",
                    )
                    continue
                target_sensor = binding.get("sensor_id")
                if target_sensor and str(target_sensor) not in sensor_ids:
                    references.append(
                        (
                            f"{sensor_path}.bindings.{index}.sensor_id",
                            "The sensor binding references a missing managed sensor.",
                        )
                    )

    camera_registry = data.get("camera_registry")
    if camera_registry is not None:
        try:
            try:
                from .camera_manager import validate_registry
            except ImportError:
                from camera_manager import validate_registry
            validate_registry(camera_registry, sensors if isinstance(sensors, dict) else {})
        except ValueError as exc:
            report.error(str(exc), "camera_registry", "Camera configuration is invalid.")

    if isinstance(zones, dict):
        for zone_id, zone in zones.items():
            zone_path = f"zones.{zone_id}"
            if not isinstance(zone_id, str) or not zone_id.strip():
                report.error(
                    "invalid_id",
                    zone_path,
                    "Zone identifiers must be non-empty strings.",
                )
            if not isinstance(zone, dict):
                report.error(
                    "invalid_record_type",
                    zone_path,
                    "Zone records must be objects.",
                )
                continue
            name = zone.get("name")
            if name is not None and (
                not isinstance(name, str)
                or not name.strip()
                or len(name.strip()) > 64
            ):
                report.error(
                    "invalid_name",
                    f"{zone_path}.name",
                    "Zone names must be non-empty strings of at most 64 characters.",
                )
            if "always_on" in zone and not isinstance(zone.get("always_on"), bool):
                report.error(
                    "invalid_field_type",
                    f"{zone_path}.always_on",
                    "A zone's Always on setting must be true or false.",
                )
            confirmation = zone.get("confirmation")
            if confirmation is not None and (
                not isinstance(confirmation, dict)
                or not isinstance(confirmation.get("enabled", False), bool)
                or isinstance(confirmation.get("window_seconds", 60), bool)
                or not isinstance(confirmation.get("window_seconds", 60), int)
                or not 10 <= confirmation.get("window_seconds", 60) <= 600
            ):
                report.error(
                    "invalid_field_type",
                    f"{zone_path}.confirmation",
                    "Two-sensor confirmation needs enabled true or false and a window of 10 to 600 seconds.",
                )
            members = zone.get("sensors", [])
            if not isinstance(members, list):
                report.error(
                    "invalid_field_type",
                    f"{zone_path}.sensors",
                    "Zone sensor membership must be a list.",
                )
                continue
            string_members = [
                sensor_id for sensor_id in members if isinstance(sensor_id, str)
            ]
            if len(string_members) != len(set(string_members)):
                report.error(
                    "duplicate_reference",
                    f"{zone_path}.sensors",
                    "Zone sensor membership must not contain duplicate sensor IDs.",
                )
            for sensor_id in members:
                if not isinstance(sensor_id, str) or not sensor_id.strip():
                    report.error(
                        "invalid_reference",
                        f"{zone_path}.sensors",
                        "Zone sensor IDs must be non-empty strings.",
                    )
                    continue
                if str(sensor_id) not in sensor_ids:
                    references.append(
                        (
                            f"{zone_path}.sensors",
                            "The zone references a missing managed sensor.",
                        )
                    )

    modes = data.get("modes")
    if isinstance(modes, dict):
        for mode_id, mode in modes.items():
            mode_path = f"modes.{mode_id}"
            if mode_id not in SUPPORTED_MODES:
                report.error(
                    "unknown_enum",
                    mode_path,
                    "Mode identifiers must use a supported Home Assistant alarm mode.",
                )
            if not isinstance(mode, dict):
                report.error(
                    "invalid_record_type",
                    mode_path,
                    "Mode records must be objects.",
                )
                continue
            for field_name in ("enabled", "watchdog_retrigger"):
                if field_name in mode and not isinstance(mode.get(field_name), bool):
                    report.error(
                        "invalid_field_type",
                        f"{mode_path}.{field_name}",
                        "Mode enable and watchdog fields must be booleans.",
                    )
            if "label" in mode and (
                not isinstance(mode.get("label"), str)
                or len(mode.get("label", "").strip()) > 64
            ):
                report.error(
                    "invalid_name",
                    f"{mode_path}.label",
                    "Mode labels must be strings of at most 64 characters.",
                )
            label_source = mode.get("label_source")
            if "label_source" in mode and (
                not isinstance(label_source, str)
                or label_source not in {"custom", "translated_default"}
            ):
                report.error(
                    "unknown_enum",
                    f"{mode_path}.label_source",
                    "Mode label source must be custom or translated_default.",
                )
            trigger_type = mode.get("trigger_type")
            if "trigger_type" in mode and (
                not isinstance(trigger_type, str)
                or trigger_type not in {"instant", "entry"}
            ):
                report.error(
                    "unknown_enum",
                    f"{mode_path}.trigger_type",
                    "Mode trigger type must be instant or entry.",
                )
            notification_severity = mode.get("notification_severity")
            if "notification_severity" in mode and (
                not isinstance(notification_severity, str)
                or notification_severity not in MODE_NOTIFICATION_SEVERITIES
            ):
                report.error(
                    "unknown_enum",
                    f"{mode_path}.notification_severity",
                    "Mode notification severity is not supported.",
                )
            for field_name in ("exit_delay", "entry_delay", "trigger_delay"):
                if field_name not in mode:
                    continue
                value = mode.get(field_name)
                if (
                    isinstance(value, bool)
                    or not isinstance(value, int)
                    or value < 0
                    or value > (86400 if field_name == "trigger_delay" else 3600)
                ):
                    report.error(
                        "invalid_delay",
                        f"{mode_path}.{field_name}",
                        "Alarm delays are outside the supported range.",
                    )
            mode_zones = mode.get("zones")
            if mode_zones is not None and not isinstance(mode_zones, dict):
                report.error(
                    "invalid_field_type",
                    f"{mode_path}.zones",
                    "Mode zone activation must be an object.",
                )
            elif isinstance(mode_zones, dict):
                for zone_id, enabled in mode_zones.items():
                    if not isinstance(enabled, bool):
                        report.error(
                            "invalid_field_type",
                            f"{mode_path}.zones.{zone_id}",
                            "Mode zone activation values must be booleans.",
                        )
                    if str(zone_id) not in zone_ids:
                        references.append(
                            (f"{mode_path}.zones", "The mode references a missing zone.")
                        )
            active_zones = mode.get("active_zones")
            if active_zones is not None:
                report.error(
                    "unsupported_field",
                    f"{mode_path}.active_zones",
                    "Canonical modes must use the zones boolean map.",
                )
            zone_delays = mode.get("zone_trigger_delays")
            if zone_delays is not None and not isinstance(zone_delays, dict):
                report.error(
                    "invalid_field_type",
                    f"{mode_path}.zone_trigger_delays",
                    "Per-zone trigger delays must be an object.",
                )
            elif isinstance(zone_delays, dict):
                for zone_id, value in zone_delays.items():
                    if str(zone_id) not in zone_ids:
                        references.append(
                            (
                                f"{mode_path}.zone_trigger_delays",
                                "A per-zone delay references a missing zone.",
                            )
                        )
                    if (
                        isinstance(value, bool)
                        or not isinstance(value, int)
                        or value < -1
                        or value > 3600
                    ):
                        report.error(
                            "invalid_delay",
                            f"{mode_path}.zone_trigger_delays.{zone_id}",
                            "Per-zone trigger delays must be -1 or 0..3600 seconds.",
                        )
            for list_field, list_label, missing_message in (
                ("excluded_sensors", "Excluded sensors", "The mode excludes a missing managed sensor."),
                ("allow_open_sensors", "Allowed-open sensors", "The mode allows a missing managed sensor to be open."),
            ):
                excluded = mode.get(list_field)
                if excluded is not None and not isinstance(excluded, list):
                    report.error(
                        "invalid_field_type",
                        f"{mode_path}.{list_field}",
                        f"{list_label} must be a list.",
                    )
                elif isinstance(excluded, list):
                    string_exclusions = [
                        sensor_id for sensor_id in excluded if isinstance(sensor_id, str)
                    ]
                    if len(string_exclusions) != len(set(string_exclusions)):
                        report.error(
                            "duplicate_reference",
                            f"{mode_path}.{list_field}",
                            f"{list_label} must not contain duplicate sensor IDs.",
                        )
                    for sensor_id in excluded:
                        if not isinstance(sensor_id, str) or not sensor_id.strip():
                            report.error(
                                "invalid_reference",
                                f"{mode_path}.{list_field}",
                                f"{list_label} IDs must be non-empty strings.",
                            )
                            continue
                        if str(sensor_id) not in sensor_ids:
                            references.append(
                                (
                                    f"{mode_path}.{list_field}",
                                    missing_message,
                                )
                            )

        for conflict in zone_overlap_delay_conflicts(zones, modes):
            delays = ", ".join(
                f"{zone_id}={seconds}s"
                for zone_id, seconds in conflict["effective_delays"].items()
            )
            report.warning(
                "zone_overlap_delay_conflict",
                f"modes.{conflict['mode_id']}.zone_trigger_delays",
                f"Shared sensor {conflict['sensor_id']} has conflicting active-zone delays: {delays}.",
            )

    credential_registry = data.get("credential_identity")
    if isinstance(credential_registry, dict):
        identities = credential_registry.get("identities", [])
        if not isinstance(identities, list):
            report.error(
                "invalid_field_type",
                "credential_identity.identities",
                "Credential identities must be a list.",
            )
        else:
            identity_ids = _ids_from_collection(identities, "credential_id", "id")
            duplicates = sorted({item_id for item_id in identity_ids if identity_ids.count(item_id) > 1})
            if duplicates:
                report.error(
                    "duplicate_id",
                    "credential_identity.identities",
                    f"Duplicate identifiers were found: {', '.join(duplicates[:5])}.",
                )
            for index, identity in enumerate(identities):
                if not isinstance(identity, dict):
                    report.error(
                        "invalid_record_type",
                        f"credential_identity.identities.{index}",
                        "Credential identity records must be objects.",
                    )
                    continue
                user_id = identity.get("user_id")
                if user_id and str(user_id) not in user_ids:
                    references.append(
                        (
                            f"credential_identity.identities.{index}.user_id",
                            "The credential identity references a missing user.",
                        )
                    )

    notifications = data.get("notifications")
    if isinstance(notifications, dict):
        devices = notifications.get("devices", {})
        if not isinstance(devices, dict):
            report.error(
                "invalid_field_type",
                "notifications.devices",
                "Notification devices must be an object.",
            )
            devices = {}
        else:
            for device_id, device in devices.items():
                if not isinstance(device, dict):
                    report.error(
                        "invalid_record_type",
                        f"notifications.devices.{device_id}",
                        "Notification device records must be objects.",
                    )
                else:
                    lifecycle = str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE)
                    if lifecycle not in {LIFECYCLE_ACTIVE, LIFECYCLE_EXCLUDED}:
                        report.error(
                            "unknown_enum",
                            f"notifications.devices.{device_id}.lifecycle_state",
                            "Notification lifecycle state must be active or excluded.",
                        )
                    if lifecycle == LIFECYCLE_EXCLUDED:
                        if device.get("enabled") is not False:
                            report.error(
                                "invalid_excluded_target",
                                f"notifications.devices.{device_id}.enabled",
                                "Excluded notification targets must be disabled.",
                            )
                        excluded_at = device.get("excluded_at")
                        if excluded_at is not None:
                            try:
                                datetime.fromisoformat(str(excluded_at).replace("Z", "+00:00"))
                            except (TypeError, ValueError):
                                report.error(
                                    "invalid_datetime",
                                    f"notifications.devices.{device_id}.excluded_at",
                                    "Excluded-at must be a valid ISO timestamp or null.",
                                )
                        if str(device.get("exclusion_reason") or "") != "user_removed":
                            report.error(
                                "unknown_enum",
                                f"notifications.devices.{device_id}.exclusion_reason",
                                "Excluded notification targets require user_removed reason.",
                            )
        for device_id, device in devices.items():
            if not isinstance(device, dict):
                continue
            lifecycle = str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE)
            recovery = device.get("exclusion_recovery")
            recovery_path = f"notifications.devices.{device_id}.exclusion_recovery"
            if lifecycle != LIFECYCLE_EXCLUDED and recovery is not None:
                report.error("invalid_active_target_recovery", recovery_path, "Active notification targets cannot retain exclusion recovery state.")
            if recovery is None:
                continue
            if not isinstance(recovery, dict):
                report.error("invalid_record_type", recovery_path, "Exclusion recovery must be an object.")
                continue
            if recovery.get("version") != 1:
                report.error("unsupported_schema_version", f"{recovery_path}.version", "Unsupported exclusion recovery version.")
            try:
                datetime.fromisoformat(str(recovery.get("created_at") or "").replace("Z", "+00:00"))
            except (TypeError, ValueError):
                report.error("invalid_datetime", f"{recovery_path}.created_at", "Recovery creation time must be a valid ISO timestamp.")
            for field_name in ("bindings", "manual_dependencies", "affected_sensor_alert_rule_ids"):
                if not isinstance(recovery.get(field_name, []), list):
                    report.error("invalid_field_type", f"{recovery_path}.{field_name}", "Recovery collections must be lists.")
            valid_binding_kinds = {"notification_group", "notification_rule", "sensor_alert_rule", "sos_delivery", "escalation_policy", "smart_arm_profile"}
            for index, binding in enumerate(recovery.get("bindings", []) if isinstance(recovery.get("bindings"), list) else []):
                binding_path = f"{recovery_path}.bindings.{index}"
                if not isinstance(binding, dict) or not all(str(binding.get(key) or "").strip() for key in ("kind", "owner_id", "field", "expected_after_fingerprint")):
                    report.error("invalid_record_type", binding_path, "Recovery bindings require kind, owner, field, and fingerprint.")
                    continue
                if str(binding.get("kind")) not in valid_binding_kinds:
                    report.error("unknown_enum", f"{binding_path}.kind", "Unknown recovery binding kind.")
                expected_members = binding.get("expected_after_members")
                if expected_members is not None and (
                    not isinstance(expected_members, list)
                    or any(not isinstance(value, str) or not value.strip() for value in expected_members)
                ):
                    report.error("invalid_field_type", f"{binding_path}.expected_after_members", "Expected recovery members must be a string list.")
                fingerprint = str(binding.get("expected_after_fingerprint") or "")
                if len(fingerprint) != 20 or any(character not in "0123456789abcdef" for character in fingerprint.lower()):
                    report.error("invalid_field_type", f"{binding_path}.expected_after_fingerprint", "Recovery fingerprints must be 20 hexadecimal characters.")
            manual = recovery.get("manual_dependencies", [])
            if isinstance(manual, list):
                for index, dependency in enumerate(manual):
                    if not isinstance(dependency, dict) or not str(dependency.get("kind") or "").strip() or not str(dependency.get("reason") or "").strip():
                        report.error("invalid_record_type", f"{recovery_path}.manual_dependencies.{index}", "Manual dependency summaries require kind and reason.")
            affected = recovery.get("affected_sensor_alert_rule_ids", [])
            if isinstance(affected, list) and any(not isinstance(value, str) or not value.strip() for value in affected):
                report.error("invalid_field_type", f"{recovery_path}.affected_sensor_alert_rule_ids", "Affected Sensor Alert IDs must be a string list.")

        sensor_alerts = notifications.get("sensor_alerts")
        sensor_rules = sensor_alerts.get("rules") if isinstance(sensor_alerts, dict) else None
        if isinstance(sensor_rules, list):
            for index, rule in enumerate(sensor_rules):
                if not isinstance(rule, dict):
                    continue
                suspension = rule.get("dependency_suspension")
                if suspension is None:
                    continue
                path = f"notifications.sensor_alerts.rules.{index}.dependency_suspension"
                if not isinstance(suspension, dict):
                    report.error("invalid_record_type", path, "Dependency suspension must be an object.")
                    continue
                if not str(suspension.get("reason") or "").strip():
                    report.error("invalid_field_type", f"{path}.reason", "Dependency suspension requires a reason.")
                try:
                    datetime.fromisoformat(str(suspension.get("since") or "").replace("Z", "+00:00"))
                except (TypeError, ValueError):
                    report.error("invalid_datetime", f"{path}.since", "Dependency suspension time must be a valid ISO timestamp.")
                missing = suspension.get("missing_target_ids")
                if not isinstance(missing, list) or any(not isinstance(value, str) or not value.strip() for value in missing):
                    report.error("invalid_field_type", f"{path}.missing_target_ids", "Missing target IDs must be a string list.")
                if not isinstance(suspension.get("recovery_possible"), bool) or not isinstance(suspension.get("requires_manual_retarget"), bool):
                    report.error("invalid_field_type", path, "Dependency recovery flags must be booleans.")
        tombstones = notifications.get("device_discovery_tombstones", {})
        if not isinstance(tombstones, dict):
            report.error(
                "invalid_field_type",
                "notifications.device_discovery_tombstones",
                "Notification discovery tombstones must be an object.",
            )
        else:
            for tombstone_id, tombstone in tombstones.items():
                path = f"notifications.device_discovery_tombstones.{tombstone_id}"
                if not isinstance(tombstone, dict):
                    report.error(
                        "invalid_record_type",
                        path,
                        "Notification discovery tombstones must be objects.",
                    )
                    continue
                match_keys = tombstone.get("match_keys")
                if (
                    not isinstance(match_keys, list)
                    or not match_keys
                    or any(not isinstance(key, str) or not key.strip() for key in match_keys)
                ):
                    report.error(
                        "invalid_field_type",
                        f"{path}.match_keys",
                        "Notification discovery tombstone match keys must be a non-empty string list.",
                    )
                purged_at = tombstone.get("purged_at")
                try:
                    datetime.fromisoformat(str(purged_at).replace("Z", "+00:00"))
                except (TypeError, ValueError):
                    report.error(
                        "invalid_datetime",
                        f"{path}.purged_at",
                        "Purged-at must be a valid ISO timestamp.",
                    )
        device_ids = {
            str(device_id)
            for device_id, device in devices.items()
            if isinstance(device, dict)
            and str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE) != LIFECYCLE_EXCLUDED
        }
        groups = notifications.get("groups", {})
        group_ids: set[str] = set()
        if not isinstance(groups, dict):
            report.error(
                "invalid_field_type",
                "notifications.groups",
                "Notification groups must be an object.",
            )
        else:
            group_ids = set(str(group_id) for group_id in groups)
            for group_id, group in groups.items():
                if isinstance(group, list):
                    members = group
                else:
                    report.error(
                        "invalid_record_type",
                        f"notifications.groups.{group_id}",
                        "Notification group members must be a list.",
                    )
                    continue
                if not isinstance(members, list):
                    report.error(
                        "invalid_field_type",
                        f"notifications.groups.{group_id}",
                        "Notification group device members must be a list.",
                    )
                    continue
                for device_id in members:
                    if str(device_id) not in device_ids:
                        references.append(
                            (
                                f"notifications.groups.{group_id}",
                                "The notification group references a missing device.",
                            )
                        )
        rules = notifications.get("rules", {})
        if not isinstance(rules, dict):
            report.error(
                "invalid_field_type",
                "notifications.rules",
                "Notification rules must be an object.",
            )
        else:
            for rule_id, rule in rules.items():
                if not isinstance(rule, dict):
                    report.error(
                        "invalid_record_type",
                        f"notifications.rules.{rule_id}",
                        "Notification rule records must be objects.",
                    )
                    continue
                target = rule.get("target")
                if target is None:
                    continue
                if not isinstance(target, dict):
                    report.error(
                        "invalid_field_type",
                        f"notifications.rules.{rule_id}.target",
                        "Notification rule targets must be objects.",
                    )
                    continue
                for field_name, known_ids, label in (
                    ("groups", group_ids, "notification group"),
                    ("devices", device_ids, "notification device"),
                ):
                    members = target.get(field_name, [])
                    if not isinstance(members, list):
                        report.error(
                            "invalid_field_type",
                            f"notifications.rules.{rule_id}.target.{field_name}",
                            "Notification rule target members must be a list.",
                        )
                        continue
                    for member_id in members:
                        if str(member_id) not in known_ids:
                            references.append(
                                (
                                    f"notifications.rules.{rule_id}.target.{field_name}",
                                    f"The notification rule references a missing {label}.",
                                )
                            )

    recipes = sensor_manager.get("recipes") if isinstance(sensor_manager, dict) else None
    if recipes is not None and not isinstance(recipes, dict):
        report.error(
            "invalid_field_type",
            "sensor_manager.recipes",
            "Recipes must be an object.",
        )
        recipes = {}
    recipe_collections = (
        "alarm_reactions",
        "action_schedules",
        "vacation_schedules",
        "alarm_schedules",
        "action_tags",
    )
    if isinstance(recipes, dict):
        for collection in recipe_collections:
            records = recipes.get(collection, [])
            collection_path = f"sensor_manager.recipes.{collection}"
            if not isinstance(records, list):
                report.error("invalid_field_type", collection_path, "Recipe collections must be lists.")
                continue
            if len(records) > 128:
                report.error("collection_limit", collection_path, "Recipe collections are limited to 128 records.")
            seen_recipe_ids: set[str] = set()
            for index, record in enumerate(records):
                path = f"{collection_path}.{index}"
                if not isinstance(record, dict):
                    report.error("invalid_record_type", path, "Recipe records must be objects.")
                    continue
                record_id = str(record.get("id") or record.get("schedule_id") or "").strip()
                if not record_id:
                    report.error("missing_id", f"{path}.id", "Recipe records require stable IDs.")
                elif record_id in seen_recipe_ids:
                    report.error("duplicate_id", f"{path}.id", "Recipe IDs must be unique within a collection.")
                seen_recipe_ids.add(record_id)
                if "enabled" in record and not isinstance(record.get("enabled"), bool):
                    report.error("invalid_field_type", f"{path}.enabled", "Recipe enabled state must be boolean.")
                try:
                    revision = int(record.get("revision", 1))
                    if revision < 1:
                        raise ValueError
                except (TypeError, ValueError):
                    report.error("invalid_field_type", f"{path}.revision", "Recipe revision must be a positive integer.")
                if collection == "alarm_schedules" and any(key in record for key in ("pin", "pin_policy")):
                    report.error("plaintext_recipe_authority", path, "Alarm schedules cannot store PIN material or PIN policy.")
                approval = record.get("authorization")
                if approval is not None:
                    approval_path = f"{path}.authorization"
                    if collection != "alarm_schedules" or not isinstance(approval, dict):
                        report.error("invalid_record_type", approval_path, "Recipe authorization must be an alarm schedule object.")
                    elif approval.get("version") != 1 or str(approval.get("status") or "") not in {"approved", "revoked"}:
                        report.error("invalid_recipe_approval", approval_path, "Alarm schedule approval metadata is invalid.")
                suspension = record.get("dependency_suspension")
                if suspension is not None:
                    suspension_path = f"{path}.dependency_suspension"
                    if not isinstance(suspension, dict) or suspension.get("version") != 1:
                        report.error("invalid_record_type", suspension_path, "Recipe dependency suspension must be a version 1 object.")
                    else:
                        for field_name in ("missing_target_ids", "missing_entity_ids"):
                            values = suspension.get(field_name, [])
                            if not isinstance(values, list) or any(not isinstance(value, str) or not value.strip() for value in values):
                                report.error("invalid_field_type", f"{suspension_path}.{field_name}", "Missing dependency IDs must be string lists.")
                        fingerprint = str(suspension.get("expected_action_fingerprint") or "")
                        if len(fingerprint) != 20 or any(char not in "0123456789abcdef" for char in fingerprint.lower()):
                            report.error("invalid_field_type", f"{suspension_path}.expected_action_fingerprint", "Recipe dependency fingerprints must be 20 hexadecimal characters.")
    smart_arm = recipes.get("smart_arm_triggers") if isinstance(recipes, dict) else None
    location_aware = smart_arm.get("location_aware_arming") if isinstance(smart_arm, dict) else None
    profiles = location_aware.get("profiles", []) if isinstance(location_aware, dict) else []
    if isinstance(profiles, list):
        for index, profile in enumerate(profiles):
            if not isinstance(profile, dict):
                report.error(
                    "invalid_record_type",
                    f"sensor_manager.recipes.smart_arm_triggers.location_aware_arming.profiles.{index}",
                    "Phone departure profile records must be objects.",
                )
                continue
            assigned_user = profile.get("assigned_user_id") or profile.get("user_id")
            if assigned_user and str(assigned_user) not in user_ids:
                references.append(
                    (
                        f"sensor_manager.recipes.smart_arm_triggers.location_aware_arming.profiles.{index}.user_id",
                        "The phone departure profile references a missing user.",
                    )
                )

    for excluded_reference in excluded_notification_target_references(data):
        report.error(
            "excluded_notification_target_reference",
            str(excluded_reference.get("path") or "notifications"),
            "A live route references a removed notification target.",
        )
    for path, message in sorted(set(references)):
        if strict_references:
            report.error("dangling_reference", path, message)
        else:
            report.warning("dangling_reference", path, message)

    for key in _DEPRECATED_TOP_LEVEL_KEYS:
        if key in data:
            report.warning(
                "deprecated_field",
                key,
                "A retired live-storage field is still present.",
            )
    return report


def safe_storage_diagnostics(
    data: Any, report: StorageValidationReport
) -> dict[str, Any]:
    """Return diagnostics without configuration values or secrets."""

    source = data if isinstance(data, dict) else {}
    sensor_manager = source.get("sensor_manager")
    sensors = sensor_manager.get("sensors") if isinstance(sensor_manager, dict) else {}
    notifications = source.get("notifications")
    recipes = sensor_manager.get("recipes", {}) if isinstance(sensor_manager, dict) else {}
    lifecycle = source.get("resource_lifecycle")
    lifecycle_records = (
        lifecycle.get("records", {}) if isinstance(lifecycle, dict) else {}
    )
    lifecycle_tombstones = (
        lifecycle.get("tombstones", {}) if isinstance(lifecycle, dict) else {}
    )
    recipe_records = [
        record
        for collection in ("alarm_reactions", "action_schedules", "vacation_schedules", "alarm_schedules", "action_tags")
        for record in (recipes.get(collection, []) if isinstance(recipes, dict) and isinstance(recipes.get(collection), list) else [])
        if isinstance(record, dict)
    ]
    return {
        "schema_version": report.schema_version,
        "current_schema_version": CURRENT_STORAGE_SCHEMA_VERSION,
        "minimum_supported_legacy_version": MIN_SUPPORTED_LEGACY_STORAGE_VERSION,
        "classification": classify_storage_schema(data),
        "valid": report.valid,
        "error_codes": [item["code"] for item in report.errors],
        "warning_codes": [item["code"] for item in report.warnings],
        "counts": {
            "users": len(source.get("users", []))
            if isinstance(source.get("users"), list)
            else 0,
            "modes": len(source.get("modes", {}))
            if isinstance(source.get("modes"), dict)
            else 0,
            "zones": len(source.get("zones", {}))
            if isinstance(source.get("zones"), dict)
            else 0,
            "sensors": len(sensors) if isinstance(sensors, dict) else 0,
            "recipes": len(recipe_records),
            "recipes_with_dependency_suspension": sum(
                1 for record in recipe_records if isinstance(record.get("dependency_suspension"), dict)
            ),
            "alarm_schedules_with_scoped_approval": sum(
                1 for record in (recipes.get("alarm_schedules", []) if isinstance(recipes, dict) and isinstance(recipes.get("alarm_schedules"), list) else [])
                if isinstance(record, dict)
                and isinstance(record.get("authorization"), dict)
                and record["authorization"].get("status") == "approved"
            ),
            "notification_devices": len(notifications.get("devices", {}))
            if isinstance(notifications, dict)
            and isinstance(notifications.get("devices"), dict)
            else 0,
            "active_notification_devices": sum(
                1 for device in notifications.get("devices", {}).values()
                if isinstance(device, dict)
                and str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE) != LIFECYCLE_EXCLUDED
            ) if isinstance(notifications, dict) and isinstance(notifications.get("devices"), dict) else 0,
            "excluded_notification_devices": sum(
                1 for device in notifications.get("devices", {}).values()
                if isinstance(device, dict)
                and str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE) == LIFECYCLE_EXCLUDED
            ) if isinstance(notifications, dict) and isinstance(notifications.get("devices"), dict) else 0,
            "notification_devices_with_recovery": sum(
                1 for device in notifications.get("devices", {}).values()
                if isinstance(device, dict) and isinstance(device.get("exclusion_recovery"), dict)
            ) if isinstance(notifications, dict) and isinstance(notifications.get("devices"), dict) else 0,
            "suspended_sensor_alert_rules": sum(
                1 for rule in (notifications.get("sensor_alerts", {}).get("rules", []) if isinstance(notifications, dict) and isinstance(notifications.get("sensor_alerts"), dict) else [])
                if isinstance(rule, dict) and isinstance(rule.get("dependency_suspension"), dict)
            ),
            "notification_device_tombstones": len(
                notifications.get("device_discovery_tombstones", {})
            )
            if isinstance(notifications, dict)
            and isinstance(notifications.get("device_discovery_tombstones"), dict)
            else 0,
            "entity_discovery_exclusions": sum(
                len(records)
                for records in (
                    source.get("device_capability_registry", {})
                    .get("discovery_exclusions", {})
                    .values()
                )
                if isinstance(records, dict)
            )
            if isinstance(source.get("device_capability_registry"), dict)
            and isinstance(
                source.get("device_capability_registry", {}).get("discovery_exclusions"),
                dict,
            )
            else 0,
            "lifecycle_active_resources": sum(
                1
                for record in lifecycle_records.values()
                if isinstance(record, dict)
                and str(record.get("lifecycle_state") or "active") == "active"
            ) if isinstance(lifecycle_records, dict) else 0,
            "lifecycle_excluded_resources": sum(
                1
                for record in lifecycle_records.values()
                if isinstance(record, dict)
                and str(record.get("lifecycle_state") or "active") == "excluded"
            ) if isinstance(lifecycle_records, dict) else 0,
            "lifecycle_suppression_tombstones": (
                len(lifecycle_tombstones)
                if isinstance(lifecycle_tombstones, dict)
                else 0
            ),
            "lifecycle_resources_needing_attention": sum(
                1
                for record in list(lifecycle_records.values())
                + list(lifecycle_tombstones.values())
                if isinstance(record, dict) and bool(record.get("needs_attention"))
            ) if isinstance(lifecycle_records, dict) and isinstance(lifecycle_tombstones, dict) else 0,
        },
        "checked_at": report.checked_at,
    }
