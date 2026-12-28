import asyncio
import copy
import hmac
import hashlib
import json
import logging
import math
from pathlib import Path
from contextlib import asynccontextmanager
from functools import wraps
import re
import secrets
import time
from collections import Counter
from uuid import uuid4
from datetime import datetime, timedelta, timezone
from typing import Any
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from .durable_store import DurableStore as Store
from homeassistant.util.dt import utcnow, parse_datetime

from .const import (
    STORAGE_KEY,
    STORAGE_VERSION,
    DEFAULT_STORAGE,
    DEFAULT_USERS,
    DEFAULT_MODES,
    DEFAULT_ZONES,
    DEFAULT_MQTT_CONFIG,
    DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY,
    normalize_external_platform_pin_policy,
    SUPPORTED_MODES,
    UNASSIGNED_ZONE,
    SOS_ZONE,
    ALERT_ONLY_ZONE,
    ACTIVITY_RETENTION_DAYS,
    TRIGGER_RETENTION_DAYS,
    MAX_TRIGGER_EVENTS_PER_INCIDENT,
    USER_ACTIVITY_RETENTION_DAYS,
    BRUTEFORCE_THRESHOLD,
    BRUTEFORCE_LOCKOUT_SECONDS,
    PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
    PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS,
    PIN_LOCKOUT_DEFAULT_MULTIPLIER,
    SOS_DURESS_DEFAULT_PIN,
    SOS_PIN_DEFAULT_PIN,
    SOS_ACK_CLEAR_DEFAULT_PIN,
    CREDENTIAL_ACTIONS,
    ARM_ACTIONS,
    user_can,
    hash_pin,
    verify_pin,
    pin_hash_needs_upgrade,
)
from .notification_i18n import is_panel_language_supported, normalize_language
from .notification_templates import normalize_message_templates_schema
from .open_sensors import normalize_arming_policy
from .pin_checks import async_prime_pin
from .notification_history import normalize_notification_history_schema
from .notification_device_lifecycle import (
    normalize_notification_device_lifecycle,
    notification_target_id_is_valid,
)
from .notification_targets import (
    TARGET_EVENT_OUTPUT,
    TARGET_HTML5_PUSH,
    TARGET_NOTIFY_ENTITY,
    ensure_target_schema,
    normalize_target_type,
)
from .phone_departure_history import normalize_phone_departure_history_schema
from .time_utils import resolve_local_wall_time
from .history_classification import (
    count_internal_history_diagnostics,
    count_visible_timeline_activity,
    count_visible_user_activity,
    is_internal_history_diagnostic,
)
from .activity_coalescer import (
    default_activity_coalescing_config,
    normalize_activity_coalescing_config,
)
from .config_audit import (
    DEFAULT_AUDIT_LOG,
    ensure_audit_log,
    record_config_audit,
    update_audit_settings,
    purge_audit_entries,
    prune_audit_log,
)
from .config_lock import current_specialized_operation
from .storage_transaction import current_config_transaction, storage_config_transaction
from .device_capabilities import (
    ensure_device_capability_registry,
    normalize_registered_target,
    registered_targets_list,
    sync_legacy_action_targets,
)
from .escalation_manager import normalize_escalation_schema
from .legacy_brand import migrate_legacy_brand
from .legacy_storage_bridge import LegacyStorageBridge
from .resource_lifecycle import ensure_resource_lifecycle, resource_is_suppressed
from .storage_schema import (
    UnsupportedStorageSchemaError,
    classify_storage_schema,
    detect_storage_schema_version,
    prepare_live_storage,
    safe_storage_diagnostics,
    stamp_canonical_schema,
    validate_canonical_storage,
)
from .storage_compat import (
    apply_legacy_delays_to_modes,
    project_legacy_delays,
    restore_mapping_in_place,
    restore_mapping_roots_in_place,
)
from .storage_layout import (
    HISTORY_PATHS,
    LAYOUT_VERSION,
    SplitStorageLayout,
    apply_history_payload,
    configuration_payload,
    history_payload,
    history_validation_payload,
    overlay_history_shapes,
)
from .fingerprint_component_release import (
    FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
    FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
    fingerprint_release_metadata,
    normalize_fingerprint_security_method,
    uses_enhanced_fingerprint_component,
)


_MAX_SENSOR_ACTIVE_DATES = 365
_MAX_SENSOR_INTERVALS = 30
_MAX_SENSOR_STATS_ENTRIES = 4096
_MAX_ACTIVITY_EVENTS_PER_DAY = 10000
_MAX_USER_ACTIVITY_EVENTS_PER_DAY = 5000
_MAX_ALARM_TRIGGER_INCIDENTS = 5000
_MAX_CREDENTIAL_AUDIT_ENTRIES = 10000
_MAX_SOS_AUDIT_ENTRIES = 10000
_NOTIFICATION_MODES = {"silent", "vibrate", "sound"}
_NOTIFICATION_OVERRIDE_PROFILES = {"critical", "android_alarm_stream", "ios_critical"}
_SUPPORTED_CLOCK_FORMATS = {"auto", "12h", "24h"}
_RF_PROTOCOL_NUMBERING = "esphome_one_based_v1"
_RF_LEGACY_PROTOCOL_NUMBERING = "rubise_zero_based_v1"
_RF_PROTOCOL_CODE_RE = re.compile(r"(?<!\d)(\d+:[0-7])(?!\d)")
_PANEL_SYNC_DOMAINS = (
    "alarm", "users", "modes", "zones", "sensors", "sensor_alerts",
    "sos", "notifications", "recipes", "devices", "mqtt", "rf_bridge",
    "esphome", "alarm_card", "system",
)
_SUPPORTED_HISTORY_THEMES = {"blue", "noir", "red", "pink", "gold", "green", "barebones"}
_HISTORY_THEME_ALIASES = {"black": "noir", "wine": "red"}
_SUPPORTED_HISTORY_THEME_UI_ELEMENTS = {"semantic", "themed"}
_HISTORY_RECOVERY_DAYS = 31
_HISTORY_RECOVERY_MIN_DAYS = 30
# An action follows its PIN at once; later ones are not about those failures.
_PRIOR_FAILURES_MAX_AGE = timedelta(seconds=60)
_HISTORY_RECOVERY_MAX_SNAPSHOTS = 8
_HISTORY_PURGE_LIMIT_PER_MONTH = 5
_HISTORY_CLEANUP_MIN_DAYS = 14
SENSOR_ALERT_RECENT_DEFAULT_MAX_ENTRIES = 100
SENSOR_ALERT_RECENT_DEFAULT_RETENTION_DAYS = 30
SENSOR_ALERT_RECENT_MIN_ENTRIES = 10
PIN_LOCKOUT_MAX_DURATION_SECONDS = 86400
# An admin PIN still works during a lockout so the owner is never shut out,
# but only this many wrong PINs may be tried against it per lockout episode.
PIN_LOCKOUT_OVERRIDE_MAX_MISSES = 3
# Wrong PINs in this rolling window lock the system even when valid PINs are
# entered in between, so one household member cannot keep resetting the
# per-episode counter while guessing someone else's PIN.
PIN_ROLLING_WINDOW_SECONDS = 3600
# How long a PIN check hashed off the event loop stays usable, and how many are kept.
PIN_CHECK_MEMO_SECONDS = 30.0
PIN_CHECK_MEMO_MAX = 256
PIN_ROLLING_MAX_FAILURES = 15


def _stored_boolean(
    source: dict | None,
    key: str,
    *,
    missing: bool,
    invalid: bool = False,
) -> bool:
    """Read a persisted boolean without granting authority through truthiness."""
    if not isinstance(source, dict) or key not in source:
        return missing
    value = source.get(key)
    return value if isinstance(value, bool) else invalid


def _normalize_pin_lockout_settings(value: Any) -> dict:
    """Repair persisted PIN-lockout settings without weakening protection."""
    source = value if isinstance(value, dict) else {}
    raw_multiplier = source.get("multiplier", PIN_LOCKOUT_DEFAULT_MULTIPLIER)
    try:
        if isinstance(raw_multiplier, bool):
            raise ValueError
        multiplier = float(raw_multiplier)
        if not math.isfinite(multiplier):
            raise ValueError
    except (TypeError, ValueError):
        multiplier = PIN_LOCKOUT_DEFAULT_MULTIPLIER
    return {
        "enabled": _stored_boolean(source, "enabled", missing=True, invalid=True),
        "log_failed_attempts": _stored_boolean(
            source, "log_failed_attempts", missing=True, invalid=True
        ),
        "max_failures": _clamp_int(
            source.get("max_failures"),
            PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
            1,
            50,
        ),
        "initial_lockout_seconds": _clamp_int(
            source.get("initial_lockout_seconds"),
            PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS,
            1,
            86400,
        ),
        "multiplier": min(100.0, max(1.0, multiplier)),
    }


def _normalize_notification_dispatch_authority(
    notifications: dict,
    rule_defaults: dict[str, dict] | None = None,
) -> None:
    """Normalize all persisted switches that can cause a notification send."""
    defaults = rule_defaults or {}
    notifications["enabled"] = _stored_boolean(
        notifications, "enabled", missing=False, invalid=False
    )
    devices = notifications.get("devices")
    if isinstance(devices, dict):
        for device in devices.values():
            if isinstance(device, dict):
                device["enabled"] = _stored_boolean(
                    device, "enabled", missing=False, invalid=False
                )
    rules = notifications.get("rules")
    if isinstance(rules, dict):
        for event, rule in rules.items():
            if not isinstance(rule, dict):
                continue
            rule["enabled"] = _stored_boolean(
                rule,
                "enabled",
                missing=bool(defaults.get(event, {}).get("enabled", False)),
                invalid=False,
            )
    reminder = notifications.get("reminder")
    if isinstance(reminder, dict):
        reminder["enabled"] = _stored_boolean(
            reminder, "enabled", missing=False, invalid=False
        )
        reminder["require_new_event"] = _stored_boolean(
            reminder, "require_new_event", missing=True, invalid=True
        )
        reminder["use_watchdog_delay"] = _stored_boolean(
            reminder, "use_watchdog_delay", missing=True, invalid=True
        )
        reminder["actionable_reminder"] = _stored_boolean(
            reminder, "actionable_reminder", missing=True, invalid=False
        )
    sensor_alerts = notifications.get("sensor_alerts")
    if not isinstance(sensor_alerts, dict):
        return
    sensor_alerts["enabled"] = _stored_boolean(
        sensor_alerts, "enabled", missing=False, invalid=False
    )
    sensor_rules = sensor_alerts.get("rules")
    if not isinstance(sensor_rules, list):
        return
    for rule in sensor_rules:
        if not isinstance(rule, dict):
            continue
        rule["enabled"] = _stored_boolean(
            rule, "enabled", missing=True, invalid=False
        )
        rule["notify_when_cleared"] = _stored_boolean(
            rule, "notify_when_cleared", missing=False, invalid=False
        )
        rule["fire_ha_event"] = _stored_boolean(
            rule, "fire_ha_event", missing=True, invalid=False
        )
SENSOR_ALERT_RECENT_MAX_ENTRIES = 1000
SENSOR_ALERT_RECENT_MIN_RETENTION_DAYS = 1
SENSOR_ALERT_RECENT_MAX_RETENTION_DAYS = 365
_HISTORY_LOG_KEYS = ("activity_log", "alarm_triggers", "user_activity_log", "sensor_stats")
_HISTORY_CLEANUP_SCOPES = {
    "sensor_activity",
    "activity_sessions",
    "heatmap_analytics",
    "security_events",
    "all",
}


def _normalize_panel_sync_state(value: Any) -> dict:
    source = value if isinstance(value, dict) else {}
    try:
        revision = max(0, int(source.get("revision", 0)))
    except (TypeError, ValueError):
        revision = 0
    source_domains = source.get("domain_revisions")
    source_domains = source_domains if isinstance(source_domains, dict) else {}
    domain_revisions = {}
    for domain in _PANEL_SYNC_DOMAINS:
        try:
            domain_revisions[domain] = max(0, int(source_domains.get(domain, 0)))
        except (TypeError, ValueError):
            domain_revisions[domain] = 0
    return {
        "revision": revision,
        "domain_revisions": domain_revisions,
        "updated_at": str(source.get("updated_at") or ""),
        "source": str(source.get("source") or "storage"),
        "operation_id": str(source.get("operation_id") or ""),
        "retired_settings": ["ui.background_saves"],
    }

_DEFAULT_HISTORY_SETTINGS = {
    "flush_interval_seconds": 10,
    "merge_interval_minutes": 15,
    "security_retention_days": -1,
    "sensor_activity_retention_days": ACTIVITY_RETENTION_DAYS,
    "activity_session_retention_days": ACTIVITY_RETENTION_DAYS,
    "heatmap_retention_days": 180,
    "default_view": "grouped",
    "hide_archived_sensors_from_analytics": True,
    "hide_sensors_without_activity_in_range": True,
    "heatmap_display": {
        "show_all_analytics": False,
        "show_hidden": False,
        "hidden_sensor_ids": [],
    },
    "require_admin_pin_for_history_changes": True,
    "recoverable_purge_days": _HISTORY_RECOVERY_DAYS,
    "heatmap_analysis": {
        "enabled": True,
        "baseline_days": 30,
        "minimum_events": 3,
        "weekend_weekday_split": True,
    },
}


def _coerce_history_flush_interval(value) -> int:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return 10
    if not math.isfinite(value):
        return 10
    return int(max(2, min(60, value)))


def _coerce_history_merge_interval(value) -> int:
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        return 15
    return int(max(1, min(1440, value)))


# Everything a history purge, cleanup or settings change edits. The alarm keeps
# running meanwhile, so a rollback leaves every other path as it is.
_HISTORY_MAINTENANCE_PATHS = (
    ("activity_log",), ("alarm_triggers",), ("user_activity_log",), ("sensor_stats",),
    ("credential_audit_log",), ("sos_audit_log",), ("phone_departure_history",),
    ("notifications", "history"), ("rf_bridge", "bursts"), ("history",), ("_storage_layout",),
)


def _restore_history_maintenance_paths(data: dict, before: dict) -> None:
    for *parents, leaf in _HISTORY_MAINTENANCE_PATHS:
        target, source = data, before
        for key in parents:
            target, source = target.setdefault(key, {}), source.get(key, {})
        restore_mapping_roots_in_place(target, source, (leaf,))


@asynccontextmanager
async def _history_maintenance_transaction(self):
    async with storage_config_transaction(self):
        before = copy.deepcopy(self.data)
        mutations = self._split_layout.mutations
        sequence = mutations.sequence
        pending = list(mutations.pending)
        source = id(asyncio.current_task())
        row_indexes = {}
        for path in HISTORY_PATHS:
            value = self.data
            for key in path:
                value = value.get(key, {}) if isinstance(value, dict) else {}
            if isinstance(value, list):
                row_indexes[path] = {id(row): index for index, row in enumerate(value)}
            elif path in {("activity_log",), ("user_activity_log",)} and isinstance(value, dict):
                for day, rows in value.items():
                    row_indexes[(*path, day)] = {id(row): index for index, row in enumerate(rows)}
        try:
            yield
        except BaseException:
            if (self.data.get("_storage_layout", {}).get("history_generation") !=
                    before.get("_storage_layout", {}).get("history_generation")):
                # A completed publication cannot be undone by memory rollback.
                raise
            concurrent = [item for item in mutations.pending if item["sequence"] > sequence
                          and mutations.sources.get(item["sequence"]) != source]
            if concurrent:
                concurrent = mutations.rebase(before, concurrent, row_indexes)
            _restore_history_maintenance_paths(self.data, before)
            mutations.pending[:] = pending + concurrent
            mutations.retain_pending()
            self._initialize_history_list_lengths()
            self._touch_mobile_activity()
            raise


def _durable_history_maintenance(function):
    @wraps(function)
    async def guarded(self, *args, **kwargs):
        async with _history_maintenance_transaction(self):
            return await function(self, *args, **kwargs)
    return guarded

_SUPPORTED_OVERVIEW_CARD_KEYPAD_MODES = {"auto", "always", "hidden"}
_SUPPORTED_OVERVIEW_CARD_KEYPAD_BUTTON_SIZES = {"auto", "small", "medium", "large", "xl", "custom"}
_SUPPORTED_OVERVIEW_CARD_KEYPAD_DENSITIES = {"compact", "balanced", "comfortable"}
_SUPPORTED_OVERVIEW_CARD_LAYOUTS = {"auto", "compact", "standard", "monitor", "wall_panel"}
_SUPPORTED_OVERVIEW_CARD_PIN_PROMPTS = {"system", "always", "on_reject"}
_SUPPORTED_OVERVIEW_CARD_THEMES = {"rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"}
_SUPPORTED_OVERVIEW_CARD_GLOW = {"off", "soft", "full"}
_DEFAULT_OVERVIEW_CARD = {
    "size": 100,
    "active_sensor_limit": 0,
    "recent_activity_limit": 1,
    "keypad_mode": "always",
    "pin_prompt_arm": "system",
    "pin_prompt_disarm": "system",
    "fast_feedback": True,
    "pin_takeover_enabled": True,
    "pin_takeover_timeout": 30,
    "keypad_button_size": "auto",
    "keypad_density": "balanced",
    "theme": "rubise",
    "match_theme_elements": True,
    "show_header_icon": True,
    "theme_glow": "soft",
    "show_sensor_source": True,
    "show_sensor_duration": True,
    "layout": "standard",
    "show_sos_incidents": True,
    "show_duress_incidents": False,
    "show_sos_button": False,
    "sos_button_hold_seconds": 3,
    "show_sos_acknowledge": True,
    "show_sos_clear": True,
}
_DEFAULT_SMART_CARD_SETUP = {
    "resource_url": None,
    "resource_registered": False,
    "target_dashboard": "lovelace",
    "target_view": None,
    "hide_default_alarm_card": False,
    "installed_cards": [],
    "backups": [],
    "last_check": None,
    "last_result": None,
}
_DEFAULT_SETUP_WIZARD = {
    "completed_at": None,
    "dismissed_at": None,
    "last_started_at": None,
    "last_step": None,
    "completed_steps": [],
    "skipped_steps": [],
    "readiness_snapshot": None,
    "notification_test": None,
    "action_test": None,
    "reviewed_tabs": {},
}
_DEFAULT_CONFIG_LOCK = {
    "enabled": False,
    "unlock_method": "admin_pin_or_password",
    "password_hash": None,
    "last_enabled_at": None,
    "last_disabled_at": None,
    "last_authorized_at": None,
    "last_authorized_action": None,
    "failed_attempts": 0,
    "lockout_until": None,
}
_DEFAULT_CONFIG_AUDIT_LOG = copy.deepcopy(DEFAULT_AUDIT_LOG)
_DEFAULT_NOTIFICATION_OVERRIDE_SEVERITIES = {
    "info": False,
    "warning": False,
    "critical": False,
    "emergency": True,
}
_BINARY_SENSOR_SOURCE_CLASSIFICATION = {
    "mqtt": {
        "label": "MQTT",
        "manager": "mqtt",
        "action_label": "Manage in MQTT Manager",
    },
    "integrated_rf_bridge": {
        "label": "RF Bridge",
        "manager": "rf_bridge",
        "action_label": "Manage in RF Bridge",
    },
    "external_rf_bridge": {
        "label": "External RF Bridge",
        "manager": "rf_bridge",
        "action_label": "Manage in RF Bridge",
    },
    "ha_entity": {
        "label": "HA entity",
        "manager": "sensors",
        "action_label": "Manage in Sensors",
    },
    "rubise_internal": {
        "label": "RUBISE",
        "manager": None,
        "action_label": "Internal source",
    },
    "unknown": {
        "label": "Unknown",
        "manager": None,
        "action_label": "Unknown source",
    },
}


def _normalize_notification_mode_value(value, fallback="sound") -> str:
    mode = str(value or "").strip().lower()
    if mode == "critical":
        mode = "sound"
    if mode in _NOTIFICATION_MODES:
        return mode
    return fallback if fallback in _NOTIFICATION_MODES else "sound"


def _default_notification_severity_modes(settings: dict | None = None) -> dict[str, str]:
    # Only fills entries a device has not set: from its usual mode, never
    # louder than it. Stored values are the phone's settings and stay.
    settings = settings or {}
    base = _normalize_notification_mode_value(
        settings.get("notification_mode") or settings.get("mode"),
        "vibrate",
    )
    return {
        "info": "silent",
        "warning": base,
        "critical": base,
        "emergency": base,
    }


def _normalize_notification_override_profile_value(value, fallback="critical") -> str:
    profile = str(value or "").strip().lower()
    if profile in _NOTIFICATION_OVERRIDE_PROFILES:
        return profile
    return fallback if fallback in _NOTIFICATION_OVERRIDE_PROFILES else "critical"


def _default_notification_override_severities() -> dict[str, bool]:
    return dict(_DEFAULT_NOTIFICATION_OVERRIDE_SEVERITIES)


def _normalize_notification_override_authority(settings: dict) -> dict:
    """Normalize persisted critical-delivery authority without truthiness."""
    settings["allow_volume_override"] = _stored_boolean(
        settings,
        "allow_volume_override",
        missing=False,
        invalid=False,
    )
    override_severities = settings.get("override_severities")
    if not isinstance(override_severities, dict):
        override_severities = {}
        settings["override_severities"] = override_severities
    for severity, enabled in _default_notification_override_severities().items():
        override_severities[severity] = _stored_boolean(
            override_severities,
            severity,
            missing=enabled,
            invalid=False,
        )
    return settings


def _legacy_notification_mode_value(settings: dict | None = None) -> str:
    settings = settings or {}
    if settings.get("silent"):
        return "silent"
    if not settings.get("vibration", True):
        return "vibrate"
    return "sound"


def _clamp_int(value, fallback: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(value)
    except (TypeError, ValueError):
        parsed = fallback
    return max(minimum, min(maximum, parsed))


def normalize_sensor_alert_recent_settings(settings: dict | None) -> dict:
    """Normalize Sensor Alerts recent-feed retention settings in-place."""
    if not isinstance(settings, dict):
        settings = {}
    recent = settings.get("recent_alerts") if isinstance(settings.get("recent_alerts"), dict) else {}
    # Accept legacy flat keys if an experimental build wrote them before the
    # nested shape existed.
    max_entries = recent.get("max_entries", settings.get("recent_alert_max_entries"))
    retention_days = recent.get("retention_days", settings.get("recent_alert_retention_days"))
    normalized = {
        "max_entries": _clamp_int(
            max_entries,
            SENSOR_ALERT_RECENT_DEFAULT_MAX_ENTRIES,
            SENSOR_ALERT_RECENT_MIN_ENTRIES,
            SENSOR_ALERT_RECENT_MAX_ENTRIES,
        ),
        "retention_days": _clamp_int(
            retention_days,
            SENSOR_ALERT_RECENT_DEFAULT_RETENTION_DAYS,
            SENSOR_ALERT_RECENT_MIN_RETENTION_DAYS,
            SENSOR_ALERT_RECENT_MAX_RETENTION_DAYS,
        ),
    }
    settings["recent_alerts"] = normalized
    settings.pop("recent_alert_max_entries", None)
    settings.pop("recent_alert_retention_days", None)
    return normalized


def _sensor_alert_recent_timestamp(entry: dict):
    if not isinstance(entry, dict):
        return None
    raw = entry.get("ts") or entry.get("timestamp") or entry.get("created_at")
    if not raw:
        return None
    try:
        parsed = parse_datetime(str(raw))
    except Exception:
        parsed = None
    if parsed is None:
        try:
            parsed = datetime.fromisoformat(str(raw).replace("Z", "+00:00"))
        except Exception:
            return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def _sensor_alerts_block(config: dict) -> dict:
    if not isinstance(config, dict):
        return {}
    if isinstance(config.get("notifications"), dict):
        return config.setdefault("notifications", {}).setdefault("sensor_alerts", {})
    if isinstance(config.get("sensor_alerts"), dict):
        return config.setdefault("sensor_alerts", {})
    return config


def prune_sensor_alert_recent_alerts(config: dict, now=None) -> dict:
    """Prune the lightweight Sensor Alerts recent feed by age and count.

    Only notifications.sensor_alerts.runtime.recent_alerts is changed. Rules,
    notification settings, alarm history, sensor history, and audit data are
    intentionally untouched.
    """
    sa = _sensor_alerts_block(config)
    settings = sa.get("settings") if isinstance(sa.get("settings"), dict) else {}
    if sa.get("settings") is not settings:
        sa["settings"] = settings
    limits = normalize_sensor_alert_recent_settings(settings)
    runtime = sa.get("runtime") if isinstance(sa.get("runtime"), dict) else {}
    if sa.get("runtime") is not runtime:
        sa["runtime"] = runtime
    raw_recent = runtime.get("recent_alerts")
    if not isinstance(raw_recent, list):
        raw_recent = []

    now_dt = now or utcnow()
    if now_dt.tzinfo is None:
        now_dt = now_dt.replace(tzinfo=timezone.utc)
    now_dt = now_dt.astimezone(timezone.utc)
    cutoff = now_dt - timedelta(days=limits["retention_days"])

    decorated: list[tuple[int, float, int, dict]] = []
    malformed = 0
    expired = 0
    for index, entry in enumerate(raw_recent):
        if not isinstance(entry, dict):
            malformed += 1
            continue
        ts = _sensor_alert_recent_timestamp(entry)
        if ts is not None and ts < cutoff:
            expired += 1
            continue
        if ts is None:
            decorated.append((1, 0.0, index, entry))
        else:
            decorated.append((0, -ts.timestamp(), index, entry))

    decorated.sort(key=lambda item: item[:3])
    kept = [item[3] for item in decorated[: limits["max_entries"]]]
    trimmed = max(0, len(decorated) - len(kept))
    runtime["recent_alerts"] = kept
    return {
        "kept": len(kept),
        "removed": malformed + expired + trimmed,
        "removed_malformed": malformed,
        "removed_expired": expired,
        "removed_by_limit": trimmed,
        "max_entries": limits["max_entries"],
        "retention_days": limits["retention_days"],
    }


def is_integrated_rf_bridge_sensor(sensor_record: dict | None) -> bool:
    """Return whether a managed sensor record belongs to the integrated RF Bridge.

    Integrated RF Bridge records are internal RUBISE managed sensors mirrored from
    `rf_bridge.paired_sensors`. They are not generic HA entity bindings and
    should not be re-exposed through MQTT discovery or rebound from Devices.
    """

    if not isinstance(sensor_record, dict):
        return False

    origin = str(sensor_record.get("origin") or sensor_record.get("source") or "").strip().lower()
    if origin in {"integrated_rf_bridge", "rf_bridge_internal"}:
        return True

    for binding in sensor_record.get("bindings", []) or []:
        if not isinstance(binding, dict):
            continue
        if str(binding.get("kind") or "").strip().lower() != "rf_bridge_event":
            continue
        cfg = binding.get("config", {}) or {}
        source = str(cfg.get("source") or "").strip().lower()
        if source not in {"external", "standalone"}:
            return True

    return False


def rf_bridge_expose_binary_sensors_enabled(config_or_store) -> bool:
    """Return whether integrated RF Bridge sensors should be exposed as HA entities.

    This is intentionally only the binary-sensor exposure setting. It is not the
    integrated RF Bridge runtime enable flag; RF pairing and recognition can stay
    active internally while HA binary_sensor exposure is disabled.
    """

    data = getattr(config_or_store, "data", config_or_store)
    if not isinstance(data, dict):
        return False

    rf_bridge = data.get("rf_bridge", data)
    if not isinstance(rf_bridge, dict):
        return False

    return bool(rf_bridge.get("create_binary_sensors", False))


def classify_managed_sensor_source(sensor_record: dict | None) -> str:
    """Classify the owning source of a managed sensor record."""

    if not isinstance(sensor_record, dict):
        return "unknown"

    if is_integrated_rf_bridge_sensor(sensor_record):
        return "integrated_rf_bridge"

    origin = str(sensor_record.get("origin") or sensor_record.get("source") or "").strip().lower()
    if origin == "camera":
        return "camera"
    if origin in {"external_rf_bridge", "rf_bridge_external", "rf_bridge"}:
        return "external_rf_bridge"
    if origin in {"mqtt", "mqtt_manager", "mqtt_sensor_event", "mqtt_binding"}:
        return "mqtt"
    if origin in {"ha_entity", "home_assistant_entity", "ha_entity_state"}:
        return "ha_entity"
    if origin in {"custom", "manual", "external_event"}:
        return "rubise_internal"

    for binding in sensor_record.get("bindings", []) or []:
        if not isinstance(binding, dict):
            continue
        kind = str(binding.get("kind") or "").strip().lower()
        cfg = binding.get("config", {}) or {}
        source = str(cfg.get("source") or "").strip().lower()

        if kind == "rf_bridge_event":
            if source in {"external", "standalone"}:
                return "external_rf_bridge"
            return "integrated_rf_bridge"
        if kind in {"mqtt_state", "mqtt_event", "mqtt_sensor_event"}:
            return "mqtt"
        if kind == "ha_entity_state":
            return "ha_entity"

    return "rubise_internal"


def classify_binary_sensor_source(
    entity: dict,
    sensor_record: dict | None = None,
    storage_data: dict | None = None,
) -> dict:
    """Classify a HA binary_sensor row for Devices and related UIs."""

    source = "unknown"
    confidence = "low"
    reason = "no_source_metadata"

    if isinstance(sensor_record, dict):
        source = classify_managed_sensor_source(sensor_record)
        confidence = "high"
        origin = str(sensor_record.get("origin") or sensor_record.get("source") or "").strip().lower()
        if source == "mqtt":
            reason = "origin:mqtt" if origin in {"mqtt", "mqtt_manager", "mqtt_sensor_event", "mqtt_binding"} else "binding_kind:mqtt_state"
        elif source == "integrated_rf_bridge":
            reason = "origin:integrated_rf_bridge" if origin in {"integrated_rf_bridge", "rf_bridge_internal"} else "binding_kind:rf_bridge_event"
        elif source == "external_rf_bridge":
            reason = "origin:external_rf_bridge" if origin in {"external_rf_bridge", "rf_bridge_external", "rf_bridge"} else "binding_kind:rf_bridge_event"
        elif source == "ha_entity":
            reason = "origin:ha_entity" if origin in {"ha_entity", "home_assistant_entity", "ha_entity_state"} else "binding_kind:ha_entity_state"
        else:
            reason = f"origin:{origin}" if origin else "managed_sensor_record"
    else:
        row = entity if isinstance(entity, dict) else {}
        entity_id = str(row.get("entity_id") or "").strip().lower()
        unique_id = str(row.get("unique_id") or "").strip().lower()
        platform = str(row.get("platform") or "").strip().lower()
        manufacturer = str(row.get("manufacturer") or "").strip().lower()
        model = str(row.get("model") or "").strip().lower()
        device_name = str(row.get("device_name") or "").strip().lower()
        sensor_id = str(row.get("sensor_id") or "").strip()
        text = " ".join(
            str(row.get(key) or "")
            for key in ("entity_id", "unique_id", "platform", "device_name", "manufacturer", "model")
        ).lower()

        if unique_id.startswith("home_alarm_rf_bridge_"):
            source = "integrated_rf_bridge"
            confidence = "high"
            reason = "unique_id:home_alarm_rf_bridge"
        elif entity_id.startswith("binary_sensor.integrated_rf_bridge_"):
            source = "integrated_rf_bridge"
            confidence = "medium"
            reason = "entity_id:integrated_rf_bridge"
        elif sensor_id and isinstance(storage_data, dict):
            paired = (storage_data.get("rf_bridge", {}) or {}).get("paired_sensors", {}) or {}
            if sensor_id in paired:
                source = "integrated_rf_bridge"
                confidence = "high"
                reason = "rf_bridge_paired_sensor"
        elif platform == "home_alarm" and manufacturer == "home alarm" and model == "rf bridge":
            source = "integrated_rf_bridge"
            confidence = "high"
            reason = "device_identifiers:integrated_rf_bridge"
        elif platform == "home_alarm" and device_name == "integrated rf bridge":
            source = "integrated_rf_bridge"
            confidence = "medium"
            reason = "device_name:integrated_rf_bridge"
        elif (
            entity_id.startswith("binary_sensor.spike_home_alarm_")
            or unique_id.startswith("spike_home_alarm_sensor_")
            or "spike_home_alarm" in text
            or "rubise_home_alarm" in text
            or platform == "home_alarm"
        ):
            source = "rubise_internal"
            confidence = "low"
            reason = "rubise_created_entity"
        elif "rf_bridge" in text:
            source = "external_rf_bridge"
            confidence = "low"
            reason = "entity_metadata:rf_bridge"

    meta = _BINARY_SENSOR_SOURCE_CLASSIFICATION.get(
        source,
        _BINARY_SENSOR_SOURCE_CLASSIFICATION["unknown"],
    )
    source_managed = source in {
        "mqtt",
        "integrated_rf_bridge",
        "external_rf_bridge",
        "ha_entity",
        "rubise_internal",
    }

    return {
        "source": source,
        "label": meta["label"],
        "manager": meta["manager"],
        "action_label": meta["action_label"],
        "confidence": confidence,
        "reason": reason,
        "source_managed": source_managed,
    }


def _date_key_from_iso(value: str | None) -> str | None:
    if not value:
        return None
    value = str(value)
    try:
        if len(value) == 10:
            return datetime.fromisoformat(value).date().isoformat()
    except ValueError:
        pass
    try:
        dt = parse_datetime(value)
    except (TypeError, ValueError):
        dt = None
    if dt:
        return dt.date().isoformat()
    return None


def _datetime_from_iso(value: str | None) -> datetime | None:
    if not value:
        return None
    try:
        if len(str(value)) == 10:
            return datetime.fromisoformat(str(value)).replace(tzinfo=timezone.utc)
    except ValueError:
        pass
    try:
        dt = parse_datetime(str(value))
    except (TypeError, ValueError):
        dt = None
    if dt:
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    try:
        dt = datetime.fromisoformat(str(value))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except ValueError:
        return None


def _coerce_history_days(value, fallback: int, *, minimum: int = -1, maximum: int = 3650) -> int:
    try:
        days = int(value)
    except (TypeError, ValueError):
        days = fallback
    if days < 0:
        return -1 if minimum <= -1 else minimum
    return min(max(days, max(0, minimum)), maximum)


def _validate_history_cleanup_days(value, fallback: int = 90, *, maximum: int = 3650) -> int:
    try:
        days = int(value)
    except (TypeError, ValueError):
        days = fallback
    if days < _HISTORY_CLEANUP_MIN_DAYS:
        raise ValueError("cleanup_days_must_be_at_least_14")
    return min(days, maximum)


def _coerce_history_retention_days(
    value,
    fallback: int,
    *,
    allow_forever: bool = False,
    minimum: int = _HISTORY_RECOVERY_MIN_DAYS,
    maximum: int = 3650,
) -> int:
    try:
        days = int(value)
    except (TypeError, ValueError):
        days = fallback
    if allow_forever and days < 0:
        return -1
    return min(max(days, minimum), maximum)


def _history_month_key(value: datetime | None = None) -> str:
    return (value or utcnow()).strftime("%Y-%m")


def _history_event_ts(entry: dict | None, fallback_day: str | None = None) -> datetime | None:
    if isinstance(entry, dict):
        dt = _datetime_from_iso(entry.get("ts") or entry.get("start") or entry.get("last_seen"))
        if dt:
            return dt
    return _datetime_from_iso(fallback_day)


def _history_fingerprint(entry: dict | None, fallback: str = "") -> tuple:
    entry = entry if isinstance(entry, dict) else {}
    return (
        entry.get("ts") or entry.get("start") or fallback,
        entry.get("sensor_id") or entry.get("initial_sensor") or entry.get("user_id"),
        entry.get("action") or entry.get("event") or entry.get("mode"),
        entry.get("state") or entry.get("result"),
    )


def _merge_sensor_stats(current: dict | None, restored: dict) -> dict:
    """Bring back what a sensor had learned without undoing anything newer."""
    if not isinstance(restored, dict):
        return current if isinstance(current, dict) else {}
    if not isinstance(current, dict):
        return copy.deepcopy(restored)
    current_first = _datetime_from_iso(current.get("first_seen"))
    current_last = _datetime_from_iso(current.get("last_seen"))
    restored_last = _datetime_from_iso(restored.get("last_seen"))
    if restored_last and (current_last is None or current_last < restored_last):
        return copy.deepcopy(restored)
    merged = {**copy.deepcopy(restored), **current}
    if not (current_first and restored_last and restored_last <= current_first):
        # Both cover the same time, so the live record already has it all.
        return merged
    # The live record began again after the snapshot: add the two periods.
    for key in ("sample_count", "weekday_events", "weekend_events"):
        merged[key] = int(restored.get(key) or 0) + int(current.get(key) or 0)
    merged["first_seen"] = restored.get("first_seen") or current.get("first_seen")
    merged["active_dates"] = _normalise_active_dates(
        [*(restored.get("active_dates") or []), *(current.get("active_dates") or [])]
    )
    merged["intervals_days"] = _intervals_from_active_dates(merged["active_dates"])[-_MAX_SENSOR_INTERVALS:]
    _refresh_sensor_activity_profile(merged)
    return merged


def history_retention_patch(current: dict, patch: dict, *, confirm_security: bool = False) -> dict:
    """Check retention values an administrator typed. Blank means unchanged."""
    patch = dict(patch)
    for key in (
        "security_retention_days", "sensor_activity_retention_days", "activity_session_retention_days",
        "heatmap_retention_days", "recoverable_purge_days",
    ):
        if key not in patch:
            continue
        value = patch[key]
        if value is None or (isinstance(value, str) and not value.strip()):
            del patch[key]
            continue
        try:
            days = None if isinstance(value, bool) or (isinstance(value, float) and value != int(value)) else int(value)
        except (TypeError, ValueError, OverflowError):
            days = None
        if days is None or (days < _HISTORY_RECOVERY_MIN_DAYS and not (days == -1 and key == "security_retention_days")):
            raise ValueError("history_retention_invalid")
        patch[key] = days
    days = patch.get("security_retention_days", -1)
    previous = current.get("security_retention_days", -1)
    if days != -1 and (previous == -1 or days < previous) and not confirm_security:
        raise ValueError("security_retention_confirmation_required")
    return patch


def _normalise_active_dates(values) -> list[str]:
    if not isinstance(values, list):
        return []
    dates = {
        day
        for day in (_date_key_from_iso(str(value)) for value in values if value)
        if day
    }
    return sorted(dates)[-_MAX_SENSOR_ACTIVE_DATES:]


def _normalise_intervals(values) -> list[int]:
    if not isinstance(values, list):
        return []
    intervals: list[int] = []
    for value in values:
        try:
            days = int(value)
        except (TypeError, ValueError):
            continue
        if days > 0:
            intervals.append(days)
    return intervals[-_MAX_SENSOR_INTERVALS:]


def _active_date_counts(active_dates: list[str]) -> tuple[int, int]:
    weekday_days = 0
    weekend_days = 0
    for day in sorted(set(active_dates)):
        try:
            wd = datetime.fromisoformat(day).weekday()
        except ValueError:
            continue
        if wd >= 5:
            weekend_days += 1
        else:
            weekday_days += 1
    return weekday_days, weekend_days


def _activity_pattern(active_dates: list[str]) -> tuple[str, float]:
    dates = sorted(set(d for d in active_dates if d))
    total = len(dates)
    if total <= 0:
        return "both", 0.0

    weekday_days, weekend_days = _active_date_counts(dates)
    confidence = max(weekday_days, weekend_days) / total
    if total < 3:
        return "limited", confidence
    if weekday_days > 0 and weekend_days == 0:
        return "weekdays", confidence
    if weekend_days > 0 and weekday_days == 0:
        return "weekends", confidence
    if weekday_days / total >= 0.80:
        return "mostly_weekdays", weekday_days / total
    if weekend_days / total >= 0.65:
        return "mostly_weekends", weekend_days / total
    return "both", confidence


def _intervals_from_active_dates(active_dates: list[str]) -> list[int]:
    dates = sorted(set(d for d in active_dates if d))
    intervals: list[int] = []
    previous = None
    for day in dates:
        try:
            current = datetime.fromisoformat(day).date()
        except ValueError:
            continue
        if previous is not None:
            delta = (current - previous).days
            if delta > 0:
                intervals.append(delta)
        previous = current
    return intervals


def _estimate_first_seen(entry: dict) -> str | None:
    existing = entry.get("first_seen")
    if existing and parse_datetime(existing):
        return existing

    last_seen = entry.get("last_seen")
    last_dt = parse_datetime(last_seen) if last_seen else None
    if not last_dt:
        return None

    intervals = _normalise_intervals(entry.get("intervals_days", []))
    if intervals:
        return (last_dt - timedelta(days=sum(intervals))).isoformat(timespec="seconds")
    return last_dt.isoformat(timespec="seconds")


def _refresh_sensor_activity_profile(entry: dict) -> None:
    active_dates = _normalise_active_dates(entry.get("active_dates", []))
    if not active_dates and entry.get("last_seen") and int(entry.get("sample_count", 0) or 0) > 0:
        last_day = _date_key_from_iso(entry.get("last_seen"))
        if last_day:
            active_dates = [last_day]

    intervals = _normalise_intervals(entry.get("intervals_days", []))
    if not intervals:
        intervals = _intervals_from_active_dates(active_dates)[-_MAX_SENSOR_INTERVALS:]

    weekday_days, weekend_days = _active_date_counts(active_dates)
    pattern, confidence = _activity_pattern(active_dates)

    entry["active_dates"] = active_dates
    entry["active_day_count"] = len(active_dates)
    entry["weekday_active_days"] = weekday_days
    entry["weekend_active_days"] = weekend_days
    entry["intervals_days"] = intervals
    entry["interval_count"] = len(intervals)
    entry["avg_days"] = (sum(intervals) / len(intervals)) if intervals else 0.0
    entry["pattern"] = pattern
    entry["pattern_confidence"] = confidence
    if active_dates:
        first_active_day = active_dates[0]
        current_first_day = _date_key_from_iso(entry.get("first_seen"))
        if not current_first_day or current_first_day > first_active_day:
            entry["first_seen"] = f"{first_active_day}T00:00:00"
    if not entry.get("first_seen"):
        entry["first_seen"] = _estimate_first_seen(entry)
    entry.setdefault("anomaly_monitoring_enabled", True)


_RFID_UID_RE = re.compile(r"[^A-F0-9]+")
_CREDENTIAL_HEX_RE = re.compile(r"[^A-Fa-f0-9]+")
_CREDENTIAL_READER_SOURCE_TYPES = {
    "home_assistant_tag",
    "companion_app",
    "mqtt",
    "esphome",
    "rf_bridge",
    "service",
}
_CREDENTIAL_READER_OPERATION_MODES = {
    "authenticate_pending_action",
    "identity_only",
    "direct_action",
}
_CREDENTIAL_READER_TRUST_LEVELS = {"trusted", "untrusted", "enrollment_only"}
_CREDENTIAL_AUTH_POLICIES = {"tag_only", "tag_then_pin"}
_CREDENTIAL_ADDITIONAL_VERIFICATION = {"credential_only", "credential_then_pin"}
_CREDENTIAL_AUTHORIZATION_BEHAVIORS = {
    "inherit", "identify_only", "authorize_next_action", "direct_action",
}
_CREDENTIAL_READER_MODE_BY_BEHAVIOR = {
    "identify_only": "identity_only",
    "authorize_next_action": "authenticate_pending_action",
    "direct_action": "direct_action",
}
_CREDENTIAL_READER_TRUST_POLICIES = {
    "untrusted", "identity_only", "trusted_authentication", "trusted_direct_action",
}
_CREDENTIAL_READER_SECURITY_CAPABILITIES = {
    "untrusted", "identity_only", "authentication", "direct_action",
}
_CREDENTIAL_READER_LIFECYCLE_STATES = {
    "active", "disabled", "unavailable", "removed", "orphaned", "replaced",
}
_FINGERPRINT_SECURITY_METHODS = {
    "enhanced_github", "enhanced_local_copy", "native_two_flash",
    "unprotected_native",
}
_FINGERPRINT_PROVISIONING_STAGES = {
    "secret_staged", "factory_authenticated", "persisted_pair_authenticated",
    "password_write_pending", "password_written", "password_verified",
    "address_write_pending", "address_written", "final_pair_verified",
    "inventory_verified", "protected_ready",
}
_CREDENTIAL_GRANT_SCOPES = {
    "linked_control_surface", "selected_control_surfaces", "any_rubise_control_surface",
}
_CREDENTIAL_DIRECT_ACTION_TYPES = {"single", "state_aware"}
_CREDENTIAL_READER_ACCESS_MODES = {"all_compatible", "selected", "none"}
_CREDENTIAL_AUTHORIZATION_WINDOW_DEFAULT = 30
_CREDENTIAL_AUTHORIZATION_WINDOW_MIN = 5
_CREDENTIAL_AUTHORIZATION_WINDOW_MAX = 120
_CREDENTIAL_FORMATS = {
    "ha_tag_id",
    "rfid_uid",
    "nfc_uid",
    "mqtt_uid",
    "esphome_rfid_uid",
    "external_uid",
    "fingerprint_template",
}
# Formats that hold a tag's own serial number (UID).
_TAG_UID_FORMATS = {"rfid_uid", "nfc_uid", "mqtt_uid", "esphome_rfid_uid"}
_CREDENTIAL_ALIAS_KINDS = {
    "home_assistant_tag",
    "hardware_uid",
    "mqtt_uid",
    "esphome_rfid_uid",
    "rfid_uid",
    "external_uid",
}
_CREDENTIAL_NORMALIZATION_PROFILES = {
    "raw",
    "trim",
    "upper_hex",
    "lower",
    "lower_hex",
    "strip_separators",
}
_TAG_MATERIAL_BINDING_VERSION = 1
_TAG_MATERIAL_CANONICALIZATION_VERSION = 1
_TAG_MATERIAL_MODES = {"uid_only", "uid_ndef_composite"}
_TAG_MATERIAL_HASH_RE = re.compile(r"^[0-9a-f]{64}$")
_CREDENTIAL_PUBLIC_AUDIT_KEYS = {
    "ts",
    "action",
    "result",
    "details",
    "credential_type",
    "credential_id",
    "credential_label",
    "alias_id",
    "alias_kind",
    "alias_format",
    "masked_value",
    "reader_id",
    "reader_name",
    "source_type",
    "source",
    "source_device_id",
    "user_id",
    "user_name",
    "requested_action",
    "reason",
    "managed_device_id",
    "esphome_node_name",
    "finger_id",
    "confidence",
    "tag_uid_masked",
    "cancelled_by",
    "verification_required",
    "scan_count",
    "compatibility",
    "source_device_name",
}
_CREDENTIAL_PRIVATE_FIELD_NAMES = {
    "admin_pin",
    "api_key",
    "credential",
    "credential_value",
    "encryption_key",
    "enrollment_token",
    "last_verified_secret_ref",
    "ndef_payload",
    "password",
    "pin",
    "raw_value",
    "secret",
    "secret_ref",
    "tag_uid",
    "token",
}


def _credential_public_copy(value):
    """Copy reader metadata while excluding credential and secret material."""
    if isinstance(value, dict):
        return {
            key: _credential_public_copy(item)
            for key, item in value.items()
            if str(key).strip().lower() not in _CREDENTIAL_PRIVATE_FIELD_NAMES
        }
    if isinstance(value, list):
        return [_credential_public_copy(item) for item in value]
    return copy.deepcopy(value)


def _normalize_rfid_uid(uid: str | None) -> str:
    value = str(uid or "").strip().upper()
    value = _RFID_UID_RE.sub("", value)
    return value


def _mask_rfid_uid(uid: str | None) -> str:
    value = _normalize_rfid_uid(uid)
    if not value:
        return ""
    if len(value) <= 2:
        return "•" * len(value)
    if len(value) <= 4:
        return f"{'•' * (len(value) - 1)}{value[-1:]}"
    if len(value) <= 6:
        return f"{value[:2]}••{value[-2:]}"
    return f"{value[:4]}••••{value[-2:]}"


def _hash_rfid_uid(uid: str | None) -> str:
    normalized = _normalize_rfid_uid(uid)
    if not normalized:
        return ""
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


def _normalize_credential_value(value: str | None, profile: str | None = "raw") -> str:
    text = str(value or "").strip()
    profile = str(profile or "raw").strip() or "raw"
    if profile in {"upper_hex", "strip_separators"}:
        return _CREDENTIAL_HEX_RE.sub("", text).upper()
    if profile == "lower_hex":
        return _CREDENTIAL_HEX_RE.sub("", text).lower()
    if profile == "lower":
        return text.lower()
    return text


def _mask_credential_value(value: str | None, profile: str | None = "raw") -> str:
    normalized = _normalize_credential_value(value, profile)
    if not normalized:
        return ""
    # A value that is already masked may be normalized repeatedly while the
    # canonical storage schema is checked. Preserve it instead of gradually
    # changing the display representation.
    if "•" in normalized or "*" in normalized:
        return normalized
    if len(normalized) <= 2:
        return "•" * len(normalized)
    if len(normalized) <= 6:
        return f"{'•' * (len(normalized) - 2)}{normalized[-2:]}"
    if len(normalized) <= 12:
        return f"{normalized[:3]}••••{normalized[-3:]}"
    return f"{normalized[:6]}••••{normalized[-4:]}"


def redact_credential_mask(value: str | None) -> str:
    """Return a safe display value for historical or already-masked data."""
    return _mask_credential_value(value, "raw")


def _hmac_credential_value(secret: str, kind: str, value_format: str, value: str | None, profile: str | None = "raw") -> str:
    normalized = _normalize_credential_value(value, profile)
    if not secret or not normalized:
        return ""
    message = f"{kind}:{value_format}:{profile}:{normalized}".encode("utf-8")
    return hmac.new(secret.encode("utf-8"), message, hashlib.sha256).hexdigest()


def _credential_now() -> str:
    return utcnow().isoformat(timespec="seconds")


def _default_allowed_actions_for_user(user: dict | None) -> list[str]:
    if not user:
        return []
    allowed: list[str] = []
    if user_can(user, "arm"):
        allowed.extend(ARM_ACTIONS)
    if user_can(user, "disarm"):
        allowed.append("disarm")
    return allowed


def _normalize_allowed_actions(values, user: dict | None = None) -> list[str]:
    if not isinstance(values, list):
        values = _default_allowed_actions_for_user(user)
    seen: set[str] = set()
    result: list[str] = []
    for value in values:
        action = str(value or "").strip()
        if action in CREDENTIAL_ACTIONS and action not in seen:
            seen.add(action)
            result.append(action)
    if not result:
        result = _default_allowed_actions_for_user(user)
    return result


_TEMPORARY_ACCESS_STATUSES = {"unlimited", "scheduled", "active", "expired", "disabled"}

_LOGGER = logging.getLogger(__name__)
_STORAGE_WRITE_BACKOFF_SECONDS = (5.0, 30.0, 120.0, 600.0)
# Home Assistant waits on tracked tasks while it stops; never sleep longer.
_STORAGE_SHUTDOWN_BACKOFF_SECONDS = 5.0


def _called_off_running_loop(loop) -> bool:
    """True when a worker thread calls in while the owning loop is running."""
    if not isinstance(loop, asyncio.AbstractEventLoop) or not loop.is_running():
        return False
    try:
        asyncio.get_running_loop()
    except RuntimeError:
        return True
    return False


def _rf_protocol_tokens(value: Any) -> set[str]:
    """Return RF code tokens embedded in one persisted RF value."""
    tokens: set[str] = set()
    if isinstance(value, dict):
        for key, item in value.items():
            tokens.update(_rf_protocol_tokens(key))
            tokens.update(_rf_protocol_tokens(item))
    elif isinstance(value, (list, tuple, set)):
        for item in value:
            tokens.update(_rf_protocol_tokens(item))
    elif isinstance(value, str):
        tokens.update(_RF_PROTOCOL_CODE_RE.findall(value))
    return tokens


def _rewrite_rf_protocol_tokens(value: Any, mapping: dict[str, str]) -> tuple[Any, int]:
    """Rewrite known legacy RF tokens without interpreting unrelated strings."""
    replacements = 0
    if isinstance(value, dict):
        rewritten: dict[Any, Any] = {}
        for key, item in value.items():
            new_key, key_count = _rewrite_rf_protocol_tokens(key, mapping)
            new_item, item_count = _rewrite_rf_protocol_tokens(item, mapping)
            replacements += key_count + item_count
            # A pre-migration store may already contain a few frames emitted by
            # v3. If an old key migrates onto that canonical key, retain the
            # first authoritative record instead of replacing it with a later
            # transport/history fragment.
            if new_key not in rewritten:
                rewritten[new_key] = new_item
        return rewritten, replacements
    if isinstance(value, list):
        rewritten_list = []
        for item in value:
            new_item, item_count = _rewrite_rf_protocol_tokens(item, mapping)
            rewritten_list.append(new_item)
            replacements += item_count
        return rewritten_list, replacements
    if isinstance(value, tuple):
        rewritten_tuple, replacements = _rewrite_rf_protocol_tokens(
            list(value), mapping
        )
        return tuple(rewritten_tuple), replacements
    if isinstance(value, set):
        rewritten_set, replacements = _rewrite_rf_protocol_tokens(
            list(value), mapping
        )
        return set(rewritten_set), replacements
    if isinstance(value, str):
        def replace(match: re.Match[str]) -> str:
            nonlocal replacements
            token = match.group(1)
            replacement = mapping.get(token)
            if replacement is None:
                return token
            replacements += 1
            return replacement

        return _RF_PROTOCOL_CODE_RE.sub(replace, value), replacements
    return value, replacements


def _refresh_rf_signature_fingerprints(value: Any) -> None:
    if isinstance(value, dict):
        signature = value.get("signature")
        if "signature_fingerprint" in value and isinstance(signature, list):
            normalized = sorted({
                str(code).strip() for code in signature if str(code).strip()
            })
            value["signature_fingerprint"] = hashlib.sha256(
                json.dumps(normalized, separators=(",", ":")).encode("utf-8")
            ).hexdigest()
        for item in value.values():
            _refresh_rf_signature_fingerprints(item)
    elif isinstance(value, list):
        for item in value:
            _refresh_rf_signature_fingerprints(item)


def _migrate_rf_protocol_numbering(rf_bridge: dict) -> tuple[bool, int]:
    """Migrate durable zero-based RF identities to ESPHome's one-based IDs.

    The migration derives its mapping from authoritative and recoverable RF
    records, then applies that mapping across history and diagnostic mirrors.
    This safely coalesces stores that received a few native v3 frames before
    migration: an existing ``code:1`` stays ``code:1`` while its legacy
    ``code:0`` counterpart is upgraded to the same canonical identity.
    """
    current = str(rf_bridge.get("protocol_numbering") or "").strip()
    if current == _RF_PROTOCOL_NUMBERING:
        return False, 0
    if current not in {"", _RF_LEGACY_PROTOCOL_NUMBERING}:
        rf_bridge["protocol_numbering_migration"] = {
            "status": "needs_review",
            "from": current,
            "to": _RF_PROTOCOL_NUMBERING,
        }
        return False, 0

    authoritative = {
        key: rf_bridge.get(key)
        for key in (
            "anchors",
            "paired_sensors",
            "excluded_sensors",
            "suppression_tombstones",
            "pairing",
            "pairing_reviews",
            "external_sensor_aliases",
        )
    }
    legacy_tokens = _rf_protocol_tokens(authoritative)
    mapping = {}
    for token in legacy_tokens:
        code, protocol = token.rsplit(":", 1)
        mapping[token] = f"{code}:{int(protocol) + 1}"

    if not mapping:
        # Empty/new stores need the contract marker but no migration audit
        # record or startup write.
        rf_bridge["protocol_numbering"] = _RF_PROTOCOL_NUMBERING
        return True, 0

    rewritten, replacement_count = _rewrite_rf_protocol_tokens(
        rf_bridge, mapping
    )
    rf_bridge.clear()
    rf_bridge.update(rewritten)
    _refresh_rf_signature_fingerprints(rf_bridge)
    rf_bridge["protocol_numbering"] = _RF_PROTOCOL_NUMBERING
    rf_bridge["protocol_numbering_migration"] = {
        "status": "complete",
        "from": current or _RF_LEGACY_PROTOCOL_NUMBERING,
        "to": _RF_PROTOCOL_NUMBERING,
        "migrated_identity_count": len(mapping),
        "replacement_count": replacement_count,
        "migrated_at": utcnow().isoformat(timespec="seconds"),
    }
    return True, len(mapping)


def _panel_language(language: object) -> str:
    """The panel language for a Home Assistant language, such as es-419 or de-CH."""
    tag = str(language or "")
    for candidate in (tag, tag.split("-", 1)[0]):
        if is_panel_language_supported(candidate):
            return normalize_language(candidate)
    return "en"


class AlarmStorage:
    @property
    def data(self) -> dict | None:
        return getattr(self, "_data", None)

    @data.setter
    def data(self, value: dict | None) -> None:
        self._touch_mobile_activity()
        self._data = value

    def _touch_mobile_activity(self) -> None:
        """Invalidate before mutation, independent of persistence success."""
        self._mobile_activity_revision = getattr(self, "_mobile_activity_revision", 0) + 1
        self._mobile_activity_signature = None
        self._mobile_activity_projections = None

    def mobile_activity_generation(self) -> int | None:
        """Verify inputs because external owners retain and mutate raw mappings.

        Do not wrap storage containers: audit rollback relies on row identity.
        The signature catches direct config edits and in-place restore/rollback
        before a projection can be reused, even without a subsequent save.
        """
        if not isinstance(self.data, dict) or getattr(self, "_system_restore_active", False):
            self._mobile_activity_projections = None
            return None
        try:
            manager = self.data.get("sensor_manager")
            inputs = [self.data.get("activity_log"), self.data.get("user_activity_log"),
                      self.data.get("activity_coalescing"),
                      manager.get("sensors") if isinstance(manager, dict) else manager]
            # JSON maps numeric and string keys to the same representation.
            # Only canonical JSON inputs can supply a reliable generation.
            pending = [inputs]
            seen = set()
            while pending:
                value = pending.pop()
                if type(value) in (dict, list):
                    if id(value) in seen:
                        continue
                    seen.add(id(value))
                    if type(value) is dict:
                        if any(type(key) is not str for key in value):
                            self._touch_mobile_activity()
                            return None
                        pending.extend(value.values())
                    else:
                        pending.extend(value)
                elif type(value) not in (str, int, float, bool, type(None)):
                    self._touch_mobile_activity()
                    return None
            signature = hashlib.sha256(json.dumps(
                inputs, ensure_ascii=True, separators=(",", ":"), allow_nan=False,
            ).encode()).digest()
        except (TypeError, ValueError, OverflowError, RecursionError):
            self._touch_mobile_activity()
            return None
        previous = getattr(self, "_mobile_activity_signature", None)
        if previous is not None and previous != signature:
            self._touch_mobile_activity()
        self._mobile_activity_signature = signature
        return self._mobile_activity_revision

    def __init__(self, hass, *, initial_admin_pin_hash: str | None = None):
        self._hass  = hass
        self._initial_admin_pin_hash = str(initial_admin_pin_hash or "").strip() or None
        self._store = Store(hass, STORAGE_VERSION, STORAGE_KEY, atomic_writes=True,
                            serialize_in_event_loop=False)
        self._split_layout = SplitStorageLayout(hass, self._store)
        from .rf_storage import RFLearningStorage
        self._rf_runtime = RFLearningStorage(self, self._split_layout.maintenance)
        self.data: dict | None = None
        self._system_restore_lock = asyncio.Lock()
        self._config_transaction_lock = asyncio.Lock()
        self._persistence_lock = asyncio.Lock()
        self._history_io_lock = asyncio.Lock()
        self._history_epoch = 0
        self._history_dirty_seq = 0
        self._history_persisted_seq = 0
        self._history_dirty_since: float | None = None
        self._history_mark_times: dict[int, float] = {}
        self._history_last_capture_seq = 0
        self._history_config_seq = 0
        self._history_feed_sequences: dict[str, int] = {}
        self._history_expedite_deadline: float | None = None
        self._history_expedite_seq = 0
        self._history_flush_task: asyncio.Task | None = None
        self._history_flush_wakeup = asyncio.Event()
        self._history_snapshot_id = 0
        self._history_written_snapshot_id = 0
        self._history_flushes = 0
        self._history_flush_failures = 0
        self._history_marks_coalesced = 0
        self._history_last_flush_at: str | None = None
        self._history_last_flush_ms = 0.0
        self._system_restore_active = False
        self._system_restore_pending_save = False
        self._system_restore_pending_event = False
        self._system_restore_pending_history = False
        self._legacy_storage_bridge = LegacyStorageBridge(hass, self._store)
        self._storage_validation_report = None
        self._storage_migration_report = None
        self._canonical_defaults_applied: list[str] = []
        self._canonical_live_storage_loaded = False
        self._write_circuit_open_until = 0.0
        self._write_circuit_failures = 0
        self._write_circuit_suppressed = 0
        self._write_circuit_first_failure_at: str | None = None
        self._write_circuit_last_failure_at: str | None = None
        self._write_circuit_last_operation: str | None = None
        self._write_circuit_last_report: dict | None = None
        self._write_circuit_last_summary_monotonic = 0.0
        self._write_circuit_last_reported_suppressed = 0
        self._scheduled_save_task: asyncio.Task | None = None
        self._scheduled_save_requested = False
        self._scheduled_save_emit_event = False
        self._scheduled_save_history_requested = False
        self._scheduled_save_history_in_flight = False
        self._scheduled_save_new_history_generation = False
        self._scheduled_save_history_requested_at: float | None = None
        self._scheduled_save_domains: set[str] = set()
        self._scheduled_save_feed_invalidations: set[str] = set()
        self._scheduled_save_operation = "background_save"
        self._scheduled_save_wakeup = asyncio.Event()
        self._storage_shutting_down = False
        # Home Assistant is stopping: pending writes flush now and retries stay
        # short, because HA waits on this tracked writer before it can exit.
        self._hass_stopping = False
        self._persistence_timings: list[dict] = []
        self._history_generation = ""
        self._history_projection_task: asyncio.Task | None = None
        self._history_list_lengths = {}

    def _default_timezone_name(self) -> str:
        return str(getattr(getattr(self._hass, "config", None), "time_zone", None) or "UTC")

    def _coerce_timezone_name(self, value: str | None) -> str:
        timezone_name = str(value or self._default_timezone_name() or "UTC").strip() or "UTC"
        try:
            ZoneInfo(timezone_name)
            return timezone_name
        except ZoneInfoNotFoundError:
            return "UTC"

    def _temporary_access_to_utc_iso(
        self,
        value,
        timezone_name: str,
        *,
        ambiguous: str,
    ) -> str | None:
        if value in (None, ""):
            return None
        dt = value if isinstance(value, datetime) else parse_datetime(str(value))
        if dt is None:
            try:
                dt = datetime.fromisoformat(str(value))
            except (TypeError, ValueError):
                raise ValueError("invalid_temporary_access_datetime") from None
        if dt.tzinfo is None:
            try:
                dt = resolve_local_wall_time(
                    dt,
                    ZoneInfo(self._coerce_timezone_name(timezone_name)),
                    ambiguous=ambiguous,
                    nonexistent="raise",
                )
            except ValueError as exc:
                if str(exc) == "nonexistent_local_time":
                    raise ValueError("temporary_access_nonexistent_local_time") from None
                raise
        return dt.astimezone(timezone.utc).isoformat(timespec="seconds")

    def normalize_temporary_access(
        self,
        incoming: dict | None,
        *,
        existing: dict | None = None,
    ) -> dict:
        existing = existing if isinstance(existing, dict) else {}
        incoming = incoming if isinstance(incoming, dict) else {}

        def _boolean(name: str, default: bool = False) -> bool:
            value = incoming.get(name, existing.get(name, default))
            if not isinstance(value, bool):
                raise ValueError(f"temporary_access_{name}_must_be_boolean")
            return value

        # The submitted timezone is parsing context captured when the editor
        # opened. This prevents a Home Assistant timezone change during an open
        # dialog from silently shifting the visible wall time. It is not a
        # persisted override: public state follows Home Assistant after save.
        input_timezone_name = self._coerce_timezone_name(
            incoming.get("timezone", self._default_timezone_name())
        )
        timezone_name = self._default_timezone_name()
        enabled = _boolean("enabled")
        starts_raw = incoming.get("starts_at", existing.get("starts_at"))
        ends_raw = incoming.get("ends_at", existing.get("ends_at"))
        # Conservative fold policy: access starts at the later repeated instant
        # and expires at the earlier one, never widening a grant during DST fall-back.
        starts_at = self._temporary_access_to_utc_iso(
            starts_raw,
            input_timezone_name,
            ambiguous="latest",
        )
        ends_at = self._temporary_access_to_utc_iso(
            ends_raw,
            input_timezone_name,
            ambiguous="earliest",
        )
        if enabled and not ends_at:
            raise ValueError("temporary_access_end_required")
        starts_dt = _datetime_from_iso(starts_at)
        ends_dt = _datetime_from_iso(ends_at)
        if enabled and starts_dt and ends_dt and ends_dt <= starts_dt:
            raise ValueError("temporary_access_invalid_range")
        normalized = {
            "enabled": enabled,
            "starts_at": starts_at,
            "ends_at": ends_at,
            "timezone": timezone_name,
            "notify_on_start": _boolean("notify_on_start"),
            "notify_before_expiry": _boolean("notify_before_expiry"),
            "notify_on_expiry": _boolean("notify_on_expiry"),
        }
        for marker in (
            "temporary_access_started_notified_at",
            "temporary_access_expiry_notified_at",
            "temporary_access_expired_notified_at",
        ):
            if marker in existing and marker not in incoming:
                normalized[marker] = existing.get(marker)
            elif marker in incoming:
                normalized[marker] = incoming.get(marker)
        return normalized

    def normalize_user_temporary_access(self, user: dict | None) -> dict | None:
        if not isinstance(user, dict):
            return None
        access = user.get("temporary_access")
        if access is None:
            return None
        if not isinstance(access, dict):
            user.pop("temporary_access", None)
            return None
        normalized = self.normalize_temporary_access(access, existing=access)
        if not normalized.get("enabled") and not access.get("starts_at") and not access.get("ends_at"):
            user.pop("temporary_access", None)
            return None
        user["temporary_access"] = normalized
        return normalized

    def evaluate_user_access_window(self, user: dict | None, now_utc: datetime | None = None) -> dict:
        now = now_utc or utcnow()
        if now.tzinfo is None:
            now = now.replace(tzinfo=timezone.utc)
        now = now.astimezone(timezone.utc)
        if not isinstance(user, dict) or not user.get("enabled", True):
            return {
                "allowed": False,
                "status": "disabled",
                "reason": "user_disabled",
                "starts_at": None,
                "ends_at": None,
                "starts_in_seconds": None,
                "ends_in_seconds": None,
            }
        access = user.get("temporary_access")
        if not isinstance(access, dict) or not access.get("enabled", False):
            return {
                "allowed": True,
                "status": "unlimited",
                "reason": None,
                "starts_at": None,
                "ends_at": None,
                "starts_in_seconds": None,
                "ends_in_seconds": None,
            }
        starts_at = access.get("starts_at")
        ends_at = access.get("ends_at")
        starts_dt = _datetime_from_iso(starts_at)
        ends_dt = _datetime_from_iso(ends_at)
        if not ends_dt:
            return {
                "allowed": False,
                "status": "expired",
                "reason": "temporary_access_invalid",
                "starts_at": starts_at,
                "ends_at": ends_at,
                "starts_in_seconds": None,
                "ends_in_seconds": None,
            }
        starts_in = int((starts_dt - now).total_seconds()) if starts_dt else 0
        ends_in = int((ends_dt - now).total_seconds())
        if now >= ends_dt:
            return {
                "allowed": False,
                "status": "expired",
                "reason": "temporary_access_expired",
                "starts_at": starts_at,
                "ends_at": ends_at,
                "starts_in_seconds": 0,
                "ends_in_seconds": 0,
            }
        if starts_dt and now < starts_dt:
            return {
                "allowed": False,
                "status": "scheduled",
                "reason": "temporary_access_scheduled",
                "starts_at": starts_at,
                "ends_at": ends_at,
                "starts_in_seconds": max(0, starts_in),
                "ends_in_seconds": max(0, ends_in),
            }
        return {
            "allowed": True,
            "status": "active",
            "reason": None,
            "starts_at": starts_at,
            "ends_at": ends_at,
            "starts_in_seconds": 0,
            "ends_in_seconds": max(0, ends_in),
        }

    def absence_policy_payload(self) -> dict:
        """The household safeguard and whether Absent is on hold now."""
        from .user_absence import absence_policy_payload

        return absence_policy_payload(self)

    def absence_public_payload(self, user: dict | None) -> dict | None:
        """The person's current absence for the panel, or None when present."""
        from .user_absence import absence_on_hold, user_absence

        record = user_absence(user)
        if not record:
            return None
        # on_hold: the whole household is marked Absent, so it is not in effect.
        return {"since": record.get("since"), "until": record.get("until"), "on_hold": absence_on_hold(self)}

    def temporary_access_public_payload(self, user: dict | None) -> dict:
        access = user.get("temporary_access") if isinstance(user, dict) else {}
        access = access if isinstance(access, dict) else {}
        status = self.evaluate_user_access_window(user)
        return {
            "enabled": bool(access.get("enabled", False)),
            "starts_at": access.get("starts_at"),
            "ends_at": access.get("ends_at"),
            "timezone": self._default_timezone_name(),
            "notify_on_start": bool(access.get("notify_on_start", False)),
            "notify_before_expiry": bool(access.get("notify_before_expiry", False)),
            "notify_on_expiry": bool(access.get("notify_on_expiry", False)),
            "status": status.get("status"),
            "reason": status.get("reason"),
            "starts_in_seconds": status.get("starts_in_seconds"),
            "ends_in_seconds": status.get("ends_in_seconds"),
            "allowed": bool(status.get("allowed")),
        }

    async def log_temporary_access_denied(
        self,
        user: dict | None,
        action: str | None,
        *,
        source_context: dict | None = None,
        access_result: dict | None = None,
        defer_save: bool = False,
    ) -> None:
        access_result = access_result or self.evaluate_user_access_window(user)
        source_context = source_context or {}
        extra = {
            "access_status": access_result.get("status"),
            "access_reason": access_result.get("reason"),
            "starts_at": access_result.get("starts_at"),
            "ends_at": access_result.get("ends_at"),
            "reader_id": source_context.get("credential_reader_id") or source_context.get("reader_id"),
            "reader_name": source_context.get("credential_reader_name") or source_context.get("reader_name"),
            "source": source_context.get("source"),
        }
        await self.log_user_activity(
            user,
            "temporary_access_denied",
            "failure",
            details=str(action or ""),
            extra={k: v for k, v in extra.items() if v not in (None, "")},
            defer_save=defer_save,
        )
        self._hass.bus.async_fire(
            "home_alarm_temporary_access_denied",
            {
                "user_id": user.get("id") if isinstance(user, dict) else None,
                "user_name": user.get("name") if isinstance(user, dict) else None,
                "action": action,
                "access_status": access_result.get("status"),
                "reason": access_result.get("reason"),
                "reader_id": extra.get("reader_id"),
                "reader_name": extra.get("reader_name"),
                "source": extra.get("source"),
                "ts": utcnow().isoformat(timespec="seconds"),
            },
        )

    async def load(self):
        self._touch_mobile_activity()
        # Tests and recovery tooling may replace the primary Store after
        # construction. Keep the layout coordinator bound to the active store.
        self._split_layout.main_store = self._store
        await self._split_layout.resolve_activation()
        await self._rf_runtime.resolve_migration()
        stored = await self._store.async_load()
        primary_path = getattr(self._store, "path", None)
        if stored is None and isinstance(primary_path, (str, Path)):
            def existing_config_evidence():
                path = Path(primary_path)
                return (path.exists()
                        or any(path.parent.glob(path.name + ".corrupt.*"))
                        or any(path.parent.glob("home_alarm_history_storage.*")))

            # HA quarantines malformed JSON and returns None, just like a new
            # install. Never replace an existing installation with defaults.
            if await asyncio.to_thread(existing_config_evidence):
                raise UnsupportedStorageSchemaError(
                    "Configuration is missing or unreadable; existing storage was not changed.")
        if stored is None and self._split_layout.journal_root and await asyncio.to_thread(
                lambda: any(Path(self._split_layout.journal_root).glob("*/runtime.json"))):
            raise UnsupportedStorageSchemaError("History exists but its configuration pointer is missing.")
        first_install = stored is None
        source_snapshot = copy.deepcopy(stored) if isinstance(stored, dict) else None
        layout_upgrade_source = None
        if isinstance(stored, dict) and "_storage_layout" in stored:
            layout = stored["_storage_layout"]
            if (not isinstance(layout, dict)
                    or type(layout.get("version")) is not int
                    or layout["version"] not in {LAYOUT_VERSION, 3, 4}):
                raise UnsupportedStorageSchemaError(
                    "Storage layout is unsupported or invalid; the stored data was not changed.")
        if (
            isinstance(stored, dict)
            and isinstance(stored.get("_storage_layout"), dict)
            and stored["_storage_layout"].get("version") in {LAYOUT_VERSION, 3, 4}
        ):
            self._history_generation = str(
                stored["_storage_layout"].get("history_generation") or ""
            )
            try:
                stored = await self._split_layout.load_composed(stored)
                if stored["_storage_layout"].get("version") == 4:
                    stored = await self._rf_runtime.load(stored)
            except ValueError as err:
                raise UnsupportedStorageSchemaError(
                    f"RUBISE split storage cannot be loaded safely ({err}). "
                    "The stored data was not changed."
                ) from err
        elif isinstance(stored, dict) and stored.get("schema_version") == 1:
            # Schema 1 is canonical logical data. Admit it through the current
            # validator, then activate the split layout after normalization.
            layout_upgrade_source = copy.deepcopy(stored)
            stored = copy.deepcopy(stored)
            stored["schema_version"] = 1
        # Identifiers saved before the RUBISE rebrand (SPIKE names) are renamed
        # before validation, which only accepts the current names.
        legacy_brand_renamed = 0
        if isinstance(stored, dict):
            stored, legacy_brand_renamed = migrate_legacy_brand(stored)
        if isinstance(layout_upgrade_source, dict):
            layout_upgrade_source, _ = migrate_legacy_brand(layout_upgrade_source)
        source_classification = (
            "first_install" if first_install else classify_storage_schema(stored)
        )
        if source_classification in {"invalid", "future", "unsupported"}:
            version = detect_storage_schema_version(stored)
            raise UnsupportedStorageSchemaError(
                "RUBISE live storage cannot be loaded safely "
                f"(classification={source_classification}, schema={version}). "
                "The stored data was not changed."
            )

        if source_classification == "canonical":
            (
                self.data,
                self._canonical_defaults_applied,
                report,
            ) = prepare_live_storage(
                stored,
            )
            self._storage_validation_report = report
            if not report.valid:
                safe_issues = ", ".join(
                    f"{str(issue.get('code') or 'invalid')}@{str(issue.get('path') or '$')}"
                    for issue in report.errors[:8]
                    if isinstance(issue, dict)
                ) or "unknown_validation_error"
                raise UnsupportedStorageSchemaError(
                    "RUBISE canonical live storage failed validation "
                    f"({safe_issues}). "
                    "The stored data was not changed."
                )
            if layout_upgrade_source is not None:
                self.data, self._storage_migration_report = (
                    await self._migrate_split_layout(
                        layout_upgrade_source,
                        self.data,
                    )
                )
                self._history_generation = str(
                    (self.data.get("_storage_layout") or {}).get(
                        "history_generation"
                    )
                    or ""
                )
            self._canonical_live_storage_loaded = True
            if "background_saves" in self.data.get("ui", {}):
                self.data["ui"].pop("background_saves", None)
                await self.save(operation="retire_panel_background_saves")
            if legacy_brand_renamed:
                _LOGGER.info(
                    "Renamed %s identifiers saved before the RUBISE rebrand",
                    legacy_brand_renamed,
                )
            rf_numbering_before = str(
                (self.data.get("rf_bridge", {}) or {}).get("protocol_numbering")
                or ""
            ).strip()
            rf_bridge = self.data.setdefault("rf_bridge", {})
            _migrate_rf_protocol_numbering(rf_bridge)
            rf_migration = rf_bridge.get("protocol_numbering_migration", {})
            _rf_protocol_migrated = bool(
                rf_numbering_before != _RF_PROTOCOL_NUMBERING
                and isinstance(rf_migration, dict)
                and rf_migration.get("status") == "complete"
                and int(rf_migration.get("migrated_identity_count") or 0) > 0
            )
            _authority_migrated = any(
                path.endswith(".legacy_pin_authority")
                for path in self._canonical_defaults_applied
            )
            _runtime_authority_repaired = any(
                path.endswith(".enabled")
                or path.rsplit(".", 1)[-1] in {
                    "accepted", "acknowledge_requires_pin",
                    "acknowledge_stops_escalation", "acknowledge_stops_reminders",
                    "actionable_reminder", "allow_acknowledge_without_pin",
                    "allow_arm_without_code", "allow_disarm_without_code",
                    "allow_lockout_bypass", "allow_unknown_sensors",
                    "also_notify_original_targets", "auto_clear_on_disarm",
                    "block_audible_during_duress",
                    "include_duress_details_in_events",
                    "auto_promote_sensors",
                    "create_binary_sensors", "detailed_updates_enabled",
                    "emit_compat_events", "expired", "fire_ha_event",
                    "ignore_retained", "log_failed_attempts", "log_incidents",
                    "log_to_history", "notify_when_cleared",
                    "pairing_safety_window_enabled", "publish_alarm_control_panel",
                    "publish_binary_sensors", "publish_results",
                    "publish_sensor_activity", "rejected", "require_code",
                    "require_admin_pin_to_clear", "require_admin_to_clear",
                    "require_device_unlock", "require_new_event",
                    "retain_discovery", "retain_events", "retain_state",
                    "retain_status", "send_result_for_silent_duress",
                    "show_acknowledge", "show_actions_on_reminders", "show_clear",
                    "show_disarm_with_pin", "show_open_rubise",
                    "store_message_preview", "use_watchdog_delay",
                }
                for path in self._canonical_defaults_applied
            )
            _timezone_migrated = any(
                path.endswith(".legacy_timezone_override")
                for path in self._canonical_defaults_applied
            )
            if (
                _authority_migrated
                or _runtime_authority_repaired
                or _timezone_migrated
                or _rf_protocol_migrated
            ):
                # Persist security/time normalization through the observed
                # retrying writer. Startup must not be blocked by a transient
                # disk failure, but obsolete authority and timezone overrides
                # must not return on every restart.
                self.schedule_save(
                    operation=(
                        "alarm_schedule_authority_migration"
                        if _authority_migrated
                        else "canonical_boolean_authority_repair"
                        if _runtime_authority_repaired
                        else "rf_protocol_numbering_migration"
                        if _rf_protocol_migrated
                        else "schedule_timezone_migration"
                    ),
                    changed_domains=(
                        {"rf_bridge"}
                        if _rf_protocol_migrated
                        else {"recipes", "notifications"}
                    ),
                    delay_seconds=0.0,
                )
            ensure_resource_lifecycle(self.data)
            # Lifecycle projection is idempotent and remains in the canonical
            # in-memory snapshot immediately. Do not start an independent
            # migration writer here: it would race/coalesce with unrelated
            # background intent and make a read-only startup add a surprise
            # save. The next authoritative configuration write persists the
            # projection; legacy input and first installs are committed by the
            # normal migration/install boundary below.
            await self._admit_journal_storage()
            if legacy_brand_renamed:
                # History rows live in their own store, which a configuration
                # save leaves as it was. A store that was already split gets a
                # new history generation, so renamed history rows are written
                # once instead of renamed again on every start. A layout
                # upgrade above has already written history from renamed data.
                await self.save(
                    operation="migrate_legacy_brand_identifiers",
                    new_history_generation=layout_upgrade_source is None,
                )
            return self.data

        # ─────────────────────────────────────────────
        # First install
        # ─────────────────────────────────────────────
        if stored is None:
            stored = copy.deepcopy(DEFAULT_STORAGE)
            stored.setdefault("notifications", {}).setdefault("actionable", {})[
                "default_protected_action_policy"
            ] = "secure_device_with_pin_fallback"
            stored["users"] = [u.copy() for u in DEFAULT_USERS]
            if self._initial_admin_pin_hash:
                stored["users"][0]["pin_hash"] = self._initial_admin_pin_hash
            stored["modes"]  = copy.deepcopy(DEFAULT_MODES)
            stored["zones"]  = copy.deepcopy(DEFAULT_ZONES)
            stored["ui"]     = {
                "hide_disabled_modes": True,
                # Open in the language of the installer. Unknown ones use English.
                "language": _panel_language(
                    getattr(getattr(self._hass, "config", None), "language", None)
                ),
                "clock_format": "auto",
                "history": {"theme": "blue", "theme_ui_elements": "semantic"},
                "overview_card": copy.deepcopy(_DEFAULT_OVERVIEW_CARD),
                "ui_warnings": {"phone_departure_reliability_warning_dismissed": False},
                "hidden_tabs": [],
                "history_tab_enabled": False,
            }

        # ─────────────────────────────────────────────
        # Migrate legacy single PIN → users list
        # ─────────────────────────────────────────────
        if "pin" in stored and "users" not in stored:
            old_pin = stored.pop("pin")
            stored["users"] = [
                {
                    "id": "admin",
                    "name": "Admin",
                    "pin": old_pin,
                    "role": "admin",
                    "enabled": True,
                }
            ]
        elif "pin" in stored:
            stored.pop("pin")

        # ─────────────────────────────────────────────
        # Base schema evolution — seed any entirely missing top-level keys
        # ─────────────────────────────────────────────
        for key, value in DEFAULT_STORAGE.items():
            stored.setdefault(key, copy.deepcopy(value))

        stored.setdefault("users", [u.copy() for u in DEFAULT_USERS])
        stored.setdefault("user_activity_log", {})
        stored.setdefault("sensor_stats", {})
        self._ensure_setup_wizard_schema(stored)
        self._ensure_config_lock_schema(stored)
        self._ensure_audit_log_schema(stored)
        self._ensure_device_capability_registry_schema(stored)
        self._ensure_activity_coalescing_schema(stored)
        ui = stored.setdefault("ui", {})
        ui.setdefault("hide_disabled_modes", True)
        ui.setdefault("language", "en")
        ui.setdefault("clock_format", "auto")
        ui.pop("background_saves", None)
        ui_warnings = ui.setdefault("ui_warnings", {})
        if not isinstance(ui_warnings, dict):
            ui_warnings = {}
            ui["ui_warnings"] = ui_warnings
        ui_warnings.setdefault("phone_departure_reliability_warning_dismissed", False)
        history_ui = ui.setdefault("history", {})
        if not isinstance(history_ui, dict):
            history_ui = {}
            ui["history"] = history_ui
        history_ui.setdefault("theme", "blue")
        history_ui.setdefault("theme_ui_elements", "semantic")
        self._ensure_history_schema(stored)
        overview_card = ui.setdefault("overview_card", {})
        if not isinstance(overview_card, dict):
            overview_card = {}
            ui["overview_card"] = overview_card
        legacy_overview_defaults = (
            "pin_prompt_arm" not in overview_card
            and "pin_prompt_disarm" not in overview_card
            and str(overview_card.get("layout", "auto") or "auto").strip().lower() == "auto"
            and str(overview_card.get("active_sensor_limit", 3)).strip() == "3"
            and str(overview_card.get("recent_activity_limit", 3)).strip() == "3"
        )
        if legacy_overview_defaults:
            overview_card["active_sensor_limit"] = _DEFAULT_OVERVIEW_CARD["active_sensor_limit"]
            overview_card["recent_activity_limit"] = _DEFAULT_OVERVIEW_CARD["recent_activity_limit"]
            overview_card["layout"] = _DEFAULT_OVERVIEW_CARD["layout"]
        legacy_fast_feedback_defaults = (
            "fast_feedback" not in overview_card
            and str(overview_card.get("layout", "standard") or "standard").strip().lower() in {"auto", "standard"}
            and str(overview_card.get("active_sensor_limit", 0)).strip() == "0"
            and str(overview_card.get("recent_activity_limit", 1)).strip() == "1"
            and str(overview_card.get("keypad_mode", "auto") or "auto").strip().lower() == "auto"
        )
        if legacy_fast_feedback_defaults:
            overview_card["keypad_mode"] = _DEFAULT_OVERVIEW_CARD["keypad_mode"]
        for key, value in _DEFAULT_OVERVIEW_CARD.items():
            overview_card.setdefault(key, value)
        smart_card_setup = ui.setdefault("smart_card_setup", {})
        if not isinstance(smart_card_setup, dict):
            smart_card_setup = {}
            ui["smart_card_setup"] = smart_card_setup
        for key, value in _DEFAULT_SMART_CARD_SETUP.items():
            smart_card_setup.setdefault(key, copy.deepcopy(value))
        ui.setdefault("hidden_tabs", [])
        ui.setdefault("history_tab_enabled", False)

        # ─────────────────────────────────────────────
        # Sensor Manager — managed sensor records + recipes
        # ─────────────────────────────────────────────
        _sm = stored.setdefault("sensor_manager", {})
        _sm.setdefault("sensors", {})
        stored.setdefault("camera_registry", {"version": 1, "cameras": {}})
        _sm.setdefault("sensor_stats_archive", [])
        _sm.setdefault("pending_sensor_ids", {})
        _sm.setdefault("recent_sensor_deletions", [])
        _sm.setdefault("external_event_sources", [])
        _sm.setdefault("action_targets", [])
        self._ensure_device_capability_registry_schema(stored)
        _r = _sm.setdefault("recipes", {})
        _r.setdefault("alarm_reactions", [])
        _r.setdefault("input_adapters", [])
        _r.setdefault("action_schedules", [])
        _r.setdefault("vacation_schedules", [])
        _r.setdefault("alarm_schedules", [])
        _r.setdefault("smart_arm_triggers", {"enabled": True, "rules": [], "runtime": {"pending": None}})
        # All wall-clock recipe schedules follow Home Assistant's live
        # timezone. Remove obsolete per-record overrides so persisted state,
        # backups, the editor, and runtime cannot disagree about their source.
        for _collection in ("vacation_schedules", "action_schedules"):
            for _schedule in _r.get(_collection, []):
                if isinstance(_schedule, dict):
                    _schedule.pop("timezone", None)
        # Alarm schedule PINs were historically stored as reusable plaintext
        # values. They are never carried into the scoped-approval model.
        for _alarm_schedule in _r.get("alarm_schedules", []):
            if not isinstance(_alarm_schedule, dict):
                continue
            _alarm_schedule["timezone"] = ""
            _had_legacy_authority = (
                "pin" in _alarm_schedule
                or "pin_policy" in _alarm_schedule
            )
            _alarm_schedule.pop("pin", None)
            _alarm_schedule.pop("pin_policy", None)
            try:
                _alarm_schedule["revision"] = max(
                    1, int(_alarm_schedule.get("revision", 1) or 1)
                )
            except (TypeError, ValueError):
                _alarm_schedule["revision"] = 1
            if _had_legacy_authority and not isinstance(
                _alarm_schedule.get("authorization"), dict
            ):
                _alarm_schedule["enabled"] = False
                _alarm_schedule["authorization"] = {
                    "version": 1,
                    "status": "revoked",
                    "fingerprint": "",
                    "approved_by": "",
                    "approved_at": None,
                    "action": str(_alarm_schedule.get("action") or ""),
                    "revoked_reason": "legacy_pin_migration_review_required",
                }
        if not isinstance(_r.get("smart_arm_triggers"), dict):
            _r["smart_arm_triggers"] = {"enabled": True, "rules": [], "runtime": {"pending": None}}
        _r["smart_arm_triggers"].setdefault("enabled", True)
        _r["smart_arm_triggers"].setdefault("rules", [])
        _r["smart_arm_triggers"].setdefault("runtime", {"pending": None})
        if not isinstance(_r["smart_arm_triggers"].get("runtime"), dict):
            _r["smart_arm_triggers"]["runtime"] = {"pending": None}
        _r["smart_arm_triggers"]["runtime"].setdefault("pending", None)
        for _smart_rule in _r["smart_arm_triggers"].get("rules", []):
            if not isinstance(_smart_rule, dict):
                continue
            _smart_schedule = _smart_rule.get("schedule")
            if isinstance(_smart_schedule, dict):
                _smart_schedule["timezone"] = ""
        _r["smart_arm_triggers"].setdefault("location_aware_arming", {"enabled": False, "profiles": []})
        if not isinstance(_r["smart_arm_triggers"].get("location_aware_arming"), dict):
            _r["smart_arm_triggers"]["location_aware_arming"] = {"enabled": False, "profiles": []}
        _r["smart_arm_triggers"]["location_aware_arming"].setdefault("enabled", False)
        _r["smart_arm_triggers"]["location_aware_arming"].setdefault("profiles", [])

        # A public sensor_id may be reused after deletion. The immutable
        # instance id keeps stale edits and historical lifetimes separate.
        _seen_sensor_instances: set[str] = set()
        _generated_instance_ids = 0
        _orphan_bindings_removed = 0
        for _sid, _sensor in list(_sm.get("sensors", {}).items()):
            if not isinstance(_sensor, dict):
                continue
            _sensor["sensor_id"] = str(_sid)
            _instance_id = str(_sensor.get("sensor_instance_id") or "").strip()
            if not _instance_id or _instance_id in _seen_sensor_instances:
                _instance_id = f"sensor_instance_{uuid4().hex}"
                _sensor["sensor_instance_id"] = _instance_id
                _generated_instance_ids += 1
            _seen_sensor_instances.add(_instance_id)
            try:
                _sensor["revision"] = max(1, int(_sensor.get("revision", 1)))
            except (TypeError, ValueError):
                _sensor["revision"] = 1
            owned_bindings = []
            for _binding in _sensor.get("bindings", []) or []:
                if not isinstance(_binding, dict):
                    _orphan_bindings_removed += 1
                    continue
                _binding_instance = str(_binding.get("sensor_instance_id") or "").strip()
                if _binding_instance and _binding_instance != _instance_id:
                    _orphan_bindings_removed += 1
                    continue
                _binding["sensor_instance_id"] = _instance_id
                owned_bindings.append(_binding)
            _sensor["bindings"] = owned_bindings

        # Older development builds could retain deleted public IDs in one of
        # these auxiliary collections. Active ownership is now authoritative;
        # historical/tombstone collections never reserve a public ID.
        _active_sensor_ids = set(_sm.get("sensors", {}))
        _pending_sensor_ids = set(_sm.get("pending_sensor_ids", {}))
        _released_orphan_ids: set[str] = set()
        for _legacy_key in ("reserved_sensor_ids", "deleted_sensor_ids", "sensor_id_reservations"):
            _legacy = _sm.pop(_legacy_key, None)
            _legacy_ids = _legacy.keys() if isinstance(_legacy, dict) else (_legacy or [])
            for _legacy_id in _legacy_ids:
                _legacy_id = str(_legacy_id or "").strip()
                if _legacy_id and _legacy_id not in _active_sensor_ids and _legacy_id not in _pending_sensor_ids:
                    _released_orphan_ids.add(_legacy_id)
        _orphan_source_refs_removed = 0
        _sources = _sm.get("external_event_sources", [])
        if isinstance(_sources, list):
            _retained_sources = []
            for _source in _sources:
                _cfg = _source.get("config", {}) if isinstance(_source, dict) else {}
                _managed_id = str(
                    (_source.get("managed_sensor_id") if isinstance(_source, dict) else "")
                    or (_cfg.get("managed_sensor_id") if isinstance(_cfg, dict) else "")
                    or ""
                ).strip()
                if _managed_id and _managed_id not in _active_sensor_ids:
                    _orphan_source_refs_removed += 1
                    continue
                _retained_sources.append(_source)
            _sm["external_event_sources"] = _retained_sources
        _sm["reconciliation"] = {
            "orphan_ids_released": len(_released_orphan_ids),
            "orphan_bindings_removed": _orphan_bindings_removed,
            "orphan_source_refs_removed": _orphan_source_refs_removed,
            "generated_instance_ids": _generated_instance_ids,
        }

        # ─────────────────────────────────────────────
        # ESPHome YAML Builder - panel-only hardware module projects
        # ─────────────────────────────────────────────
        self._ensure_esphome_builder_schema(stored)
        self._ensure_esphome_manager_schema(stored)
        self._ensure_rf_bridge_schema(stored)
        self._ensure_mqtt_schema(stored)
        self._ensure_compatibility_schema(stored)

        # ─────────────────────────────────────────────
        # PIN hashing migration (plain "pin" → PBKDF2 "pin_hash")
        # ─────────────────────────────────────────────
        for _user in stored.get("users", []):
            _user.setdefault("allow_personal_device_registration", True)
            if "pin" in _user:
                if "pin_hash" not in _user:
                    _user["pin_hash"] = hash_pin(_user["pin"])
                del _user["pin"]
            try:
                self.normalize_user_temporary_access(_user)
            except ValueError:
                # Preserve integration availability without granting access
                # when a restored/legacy temporary-access record is malformed.
                # An expired canonical window is intentionally visible and
                # repairable while remaining fail closed.
                _user["temporary_access"] = {
                    "enabled": True,
                    "starts_at": None,
                    "ends_at": "1970-01-01T00:00:00+00:00",
                    "timezone": self._default_timezone_name(),
                    "notify_on_start": False,
                    "notify_before_expiry": False,
                    "notify_on_expiry": False,
                }

        # ─────────────────────────────────────────────
        # Security / bruteforce tracking
        # ─────────────────────────────────────────────
        stored.setdefault("security", {
            "failed_attempts": 0,
            "last_failed_ts": None,
            "lock_until": None,
            "lockout_count": 0,
            "users": {},
            "pin_lockout": {
                "enabled": True,
                "log_failed_attempts": True,
                "max_failures": PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
                "initial_lockout_seconds": PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS,
                "multiplier": PIN_LOCKOUT_DEFAULT_MULTIPLIER,
            },
        })
        sec = stored["security"]
        sec.setdefault("failed_attempts", 0)
        sec.setdefault("last_failed_ts", None)
        sec.setdefault("lock_until", None)
        sec.setdefault("lockout_count", 0)
        sec["failed_attempts"] = _clamp_int(
            sec.get("failed_attempts"), 0, 0, 50
        )
        sec["lockout_count"] = _clamp_int(
            sec.get("lockout_count"), 0, 0, 64
        )
        sec.setdefault("users", {})
        sec["pin_lockout"] = _normalize_pin_lockout_settings(
            sec.get("pin_lockout")
        )
        stored["arming_policy"] = normalize_arming_policy(stored.get("arming_policy"))
        self._ensure_sos_schema(stored)
        self._ensure_credential_schema(stored)
        normalize_escalation_schema(stored)

        # ─────────────────────────────────────────────
        # Notifications
        # ─────────────────────────────────────────────
        stored.setdefault("notifications", {})
        notif = stored["notifications"]
        notif["enabled"] = _stored_boolean(
            notif, "enabled", missing=False, invalid=False
        )
        notif.setdefault("devices", {})
        notif.setdefault("device_discovery_tombstones", {})
        notif.setdefault("groups", {"all": [], "security_admin": []})
        notif.setdefault("group_labels", {})
        notif.setdefault("rules", {})
        normalize_message_templates_schema(notif)
        normalize_notification_history_schema(stored)
        normalize_phone_departure_history_schema(stored)
        self.ensure_notification_actionable_schema(notif)
        notif["groups"].setdefault("all", [])
        notif["groups"].setdefault("security_admin", [])
        notif["group_labels"].setdefault("all", "All devices")
        notif["group_labels"].setdefault("security_admin", "Security Admin")
        _RULE_DEFAULTS = {
            "alarm_triggered": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
            "alarm_still_triggered_reminder": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
            "entry_delay_started": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
            "alarm_armed":     {"enabled": False, "target": {"groups": [],      "devices": []}},
            "alarm_disarmed":  {"enabled": False, "target": {"groups": [],      "devices": []}},
            "failed_pin":      {"enabled": False, "target": {"groups": [],      "devices": []}},
            "locked_out":      {"enabled": False, "target": {"groups": [],      "devices": []}},
            "sensor_anomaly":  {"enabled": True,  "target": {"groups": ["security_admin"], "devices": []}},
            "sos_triggered":   {"enabled": False, "target": {"groups": [],      "devices": []}},
        }
        rules = notif["rules"]
        # Migrate legacy list-format rules → object format
        for rk in list(rules.keys()):
            rv = rules[rk]
            if isinstance(rv, list):
                rules[rk] = {"enabled": bool(rv), "target": {"groups": rv, "devices": []}}
        if "entry_delay_started" not in rules:
            alarm_rule = rules.get("alarm_triggered")
            entry_rule = copy.deepcopy(_RULE_DEFAULTS["entry_delay_started"])
            if isinstance(alarm_rule, dict):
                entry_rule["enabled"] = bool(alarm_rule.get("enabled", True))
                if isinstance(alarm_rule.get("target"), dict):
                    entry_rule["target"] = copy.deepcopy(alarm_rule.get("target"))
            elif isinstance(alarm_rule, list):
                entry_rule = {"enabled": bool(alarm_rule), "target": {"groups": list(alarm_rule), "devices": []}}
            rules["entry_delay_started"] = entry_rule
        if "alarm_still_triggered_reminder" not in rules:
            alarm_rule = rules.get("alarm_triggered")
            reminder_rule = copy.deepcopy(_RULE_DEFAULTS["alarm_still_triggered_reminder"])
            if isinstance(alarm_rule, dict):
                reminder_rule["enabled"] = bool(alarm_rule.get("enabled", True))
                if isinstance(alarm_rule.get("target"), dict):
                    reminder_rule["target"] = copy.deepcopy(alarm_rule.get("target"))
            elif isinstance(alarm_rule, list):
                reminder_rule = {"enabled": bool(alarm_rule), "target": {"groups": list(alarm_rule), "devices": []}}
            rules["alarm_still_triggered_reminder"] = reminder_rule
        # Seed any missing keys
        for event, default_val in _RULE_DEFAULTS.items():
            rules.setdefault(event, copy.deepcopy(default_val))
        for event, rule in rules.items():
            if not isinstance(rule, dict):
                continue
            default_enabled = bool(
                _RULE_DEFAULTS.get(event, {}).get("enabled", False)
            )
            rule["enabled"] = _stored_boolean(
                rule,
                "enabled",
                missing=default_enabled,
                invalid=False,
            )
        _DEFAULT_ESCALATION = {
            "enabled": False, "interval_seconds": 30,
            "max_repeats": 0, "mode_override": None,
        }
        devices = notif.get("devices", {})
        for dev_id in list(devices):
            if not notification_target_id_is_valid(dev_id):
                devices.pop(dev_id, None)
        # A browser event once saved as a member ("[object PointerEvent]")
        # must not stay in a group or rule after its device record is gone.
        for members in notif["groups"].values():
            if isinstance(members, list):
                members[:] = [m for m in members if notification_target_id_is_valid(m)]
        for rule in rules.values():
            target = rule.get("target") if isinstance(rule, dict) else None
            if isinstance(target, dict) and isinstance(target.get("devices"), list):
                target["devices"] = [d for d in target["devices"] if notification_target_id_is_valid(d)]
        for dev_id, dev in devices.items():
            ensure_target_schema(str(dev_id), dev)
            normalize_notification_device_lifecycle(dev)
            dev["enabled"] = _stored_boolean(
                dev, "enabled", missing=False, invalid=False
            )
            target_type = normalize_target_type(
                dev.get("target_type"),
                device_id=str(dev_id),
                service=str(dev.get("service") or ""),
            )
            dev.setdefault("name", str(dev_id).replace("mobile_app_", "").replace("_", " ").title())
            dev.setdefault("enabled", False)
            if target_type == TARGET_EVENT_OUTPUT:
                dev.setdefault("source", "manual")
                dev.setdefault("auto_discovered", False)
                dev.setdefault("available", True)
                dev.setdefault("event_type", str(dev_id).replace("event_", "", 1))
                dev.setdefault("event_data", {})
            elif target_type in {TARGET_NOTIFY_ENTITY, TARGET_HTML5_PUSH}:
                dev.setdefault("entity_id", str(dev_id))
                dev.setdefault("source", "auto_discovery")
                dev.setdefault("auto_discovered", True)
                dev.setdefault("available", False)
            else:
                service = str(dev.get("service") or dev_id).strip()
                if service.startswith("notify."):
                    service = service.split(".", 1)[1]
                dev["service"] = service
                dev.setdefault("source", "auto_discovery" if service.startswith("mobile_app_") else "manual")
                dev.setdefault("auto_discovered", bool(service.startswith("mobile_app_")))
                dev.setdefault("available", False)
            dev.setdefault("settings", {})
            settings = dev["settings"] if isinstance(dev.get("settings"), dict) else {}
            if dev.get("settings") is not settings:
                dev["settings"] = settings
            settings.setdefault("language", "en")
            # Concrete legacy values represent an intentional selection. New
            # native targets are seeded as follow_app when they are created.
            settings.setdefault("language_schema_version", 2)
            settings.setdefault("language_mode", "explicit")
            settings.setdefault("language_explicit", settings["language"])
            settings.setdefault("resolved_language", settings["language"])
            settings.setdefault("ttl", 0)
            settings.setdefault("channel", "default")
            settings.setdefault("priority", "normal")
            settings.setdefault("sound", True)
            settings.setdefault("vibration", True)
            settings.setdefault("silent", False)
            settings["notification_mode"] = _normalize_notification_mode_value(
                settings.get("notification_mode"),
                _legacy_notification_mode_value(settings),
            )
            severity_modes = settings.get("severity_modes")
            if not isinstance(severity_modes, dict):
                severity_modes = {}
                settings["severity_modes"] = severity_modes
            for severity, mode in _default_notification_severity_modes(settings).items():
                severity_modes[severity] = _normalize_notification_mode_value(
                    severity_modes.get(severity),
                    mode,
                )
            _normalize_notification_override_authority(settings)
            settings["override_profile"] = _normalize_notification_override_profile_value(
                settings.get("override_profile"),
                "critical",
            )
            settings["platform_override"] = str(settings.get("platform_override") or "auto").strip().lower()
            if settings["platform_override"] not in {"auto", "android", "ios", "unknown"}:
                settings["platform_override"] = "auto"
            runtime = dev.get("runtime") if isinstance(dev.get("runtime"), dict) else {}
            if dev.get("runtime") is not runtime:
                dev["runtime"] = runtime
            runtime["detected_platform"] = str(runtime.get("detected_platform") or "unknown").strip().lower()
            if runtime["detected_platform"] not in {"android", "ios", "unknown"}:
                runtime["detected_platform"] = "unknown"
            runtime["detected_platform_source"] = str(runtime.get("detected_platform_source") or "unknown").strip() or "unknown"
            if runtime["detected_platform_source"] not in {"manual", "mobile_app_device_info", "mobile_app_entities", "service_name", "unknown"}:
                runtime["detected_platform_source"] = "unknown"
            runtime["detected_platform_confidence"] = str(runtime.get("detected_platform_confidence") or "low").strip().lower()
            if runtime["detected_platform_confidence"] not in {"high", "medium", "low"}:
                runtime["detected_platform_confidence"] = "low"
            runtime.setdefault("detected_platform_updated_at", None)
            dev.setdefault("escalation", _DEFAULT_ESCALATION.copy())
        reminder = notif.setdefault("reminder", {})
        if not isinstance(reminder, dict):
            reminder = {}
            notif["reminder"] = reminder
        reminder["enabled"] = _stored_boolean(
            reminder, "enabled", missing=False, invalid=False
        )
        reminder.setdefault("delay_seconds",      300)
        reminder["require_new_event"] = _stored_boolean(
            reminder, "require_new_event", missing=True, invalid=True
        )
        reminder["use_watchdog_delay"] = _stored_boolean(
            reminder, "use_watchdog_delay", missing=True, invalid=True
        )
        reminder["actionable_reminder"] = _stored_boolean(
            reminder, "actionable_reminder", missing=True, invalid=False
        )
        # ── Sensor Alerts ─────────────────────────────────────────────────
        sa = notif.setdefault("sensor_alerts", {})
        if not isinstance(sa, dict):
            sa = {}
            notif["sensor_alerts"] = sa
        sa["enabled"] = _stored_boolean(
            sa, "enabled", missing=False, invalid=False
        )
        sa.setdefault("rules",   [])
        sa.setdefault("settings", {})
        _sa_settings = sa["settings"] if isinstance(sa.get("settings"), dict) else {}
        if sa.get("settings") is not _sa_settings:
            sa["settings"] = _sa_settings
        _sa_settings.setdefault("default_group", "security_admin")
        _sa_settings.setdefault("default_severity", "warning")
        _sa_settings.setdefault("default_cooldown_seconds", 60)
        _sa_settings.setdefault("fire_events", True)
        _sa_settings.setdefault("show_acknowledged", True)
        _sa_settings["default_schedule_timezone"] = ""
        normalize_sensor_alert_recent_settings(_sa_settings)
        _sa_runtime = sa.setdefault("runtime", {})
        if not isinstance(_sa_runtime, dict):
            _sa_runtime = {}
            sa["runtime"] = _sa_runtime
        _sa_runtime.setdefault("recent_alerts", [])
        for _rule in sa.get("rules", []):
            if not isinstance(_rule, dict):
                continue
            _rtype = str(_rule.get("source_type") or _rule.get("type") or "").strip().lower()
            if _rtype == "zone":
                _rule["source_type"] = "zone"
                _zone_ids = [
                    str(v).strip()
                    for v in (_rule.get("zone_ids") or _rule.get("zones") or [])
                    if str(v or "").strip()
                ]
                _rule["zone_ids"] = list(dict.fromkeys(_zone_ids))
                _rule["zones"] = list(_rule["zone_ids"])
                _rule.setdefault("source", "managed_sensor")
            else:
                _rule.setdefault("source_type", "sensor")
                _source = str(_rule.get("source") or "").strip()
                if _source == "binary_sensor":
                    _rule["source"] = "monitoring_binary_sensor"
                elif not _source:
                    _rule["source"] = "managed_sensor"
                if _rule.get("source") == "monitoring_binary_sensor":
                    _entities = [
                        str(v).strip()
                        for v in (_rule.get("entity_ids") or _rule.get("entities") or [])
                        if str(v or "").strip()
                    ]
                    _rule["entity_ids"] = list(dict.fromkeys(_entities))
                    _rule["entities"] = list(_rule["entity_ids"])
                    _rule["sensor_ids"] = list(_rule["entity_ids"])
                else:
                    _sensors = [
                        str(v).strip()
                        for v in (_rule.get("sensor_ids") or _rule.get("sensors") or [])
                        if str(v or "").strip()
                    ]
                    _rule["sensor_ids"] = list(dict.fromkeys(_sensors))
                    _rule["sensors"] = list(_rule["sensor_ids"])
            _target = _rule.get("targets") if isinstance(_rule.get("targets"), dict) else _rule.get("target")
            if not isinstance(_target, dict):
                _target = {"groups": ["security_admin"], "devices": []}
            _target["groups"] = list(dict.fromkeys(str(v).strip() for v in _target.get("groups", []) if str(v or "").strip()))
            _target["devices"] = list(dict.fromkeys(str(v).strip() for v in _target.get("devices", []) if str(v or "").strip()))
            _target["users"] = list(dict.fromkeys(str(v).strip() for v in _target.get("users", []) or [] if str(v or "").strip()))
            _rule["target"] = _target
            _rule["targets"] = _target
            _rule["enabled"] = _stored_boolean(
                _rule, "enabled", missing=True, invalid=False
            )
            _schedule = _rule.setdefault("schedule", {"mode": "always", "timezone": "", "windows": []})
            if isinstance(_schedule, dict):
                _schedule["timezone"] = ""
            _rule.setdefault("last_triggered_by_source", {})
            _rule["notify_when_cleared"] = _stored_boolean(
                _rule, "notify_when_cleared", missing=False, invalid=False
            )
            _rule["fire_ha_event"] = _stored_boolean(
                _rule, "fire_ha_event", missing=True, invalid=False
            )
        _normalize_notification_dispatch_authority(notif, _RULE_DEFAULTS)
        prune_sensor_alert_recent_alerts(sa)

        # ─────────────────────────────────────────────
        # Unified modes migration
        #
        # Reads legacy armed_modes_policy + delays and promotes them into the
        # per-mode "modes" dict.  Idempotent: setdefault guards ensure missing
        # fields are filled without overwriting existing user config.
        # ─────────────────────────────────────────────
        stored.setdefault("modes", {})
        _old_policy = stored.get("armed_modes_policy", {})
        _old_delays = stored.get("delays", {})

        for _mk, _md in DEFAULT_MODES.items():
            if _mk not in stored["modes"]:
                # Build from old policy + old flat delays
                _op = _old_policy.get(_mk, {})

                if _mk == "armed_home":
                    _exit_d  = _old_delays.get("exit_home",  _md["exit_delay"])
                    _entry_d = 0
                elif _mk == "armed_away":
                    _exit_d  = _old_delays.get("exit_away",  _md["exit_delay"])
                    _entry_d = _old_delays.get("entry_away", _md["entry_delay"])
                elif _mk in ("armed_night", "armed_vacation"):
                    _exit_d  = _old_delays.get("exit_away",  _md["exit_delay"])
                    _entry_d = _old_delays.get("entry_away", _md["entry_delay"])
                else:  # armed_custom_bypass — no legacy equivalent
                    _exit_d  = _md["exit_delay"]
                    _entry_d = _md["entry_delay"]

                # Migrate old per-mode exclusions → excluded_sensors
                _old_exc = _op.get("exclusions", [])

                stored["modes"][_mk] = {
                    "enabled":            _op.get("enabled",      _md["enabled"]),
                    "label":              _md["label"],
                    "label_source":       "translated_default",
                    "exit_delay":         _exit_d,
                    "entry_delay":        _entry_d,
                    "trigger_delay":      _old_delays.get("trigger_watchdog", 300),
                    "watchdog_retrigger": _old_delays.get("watchdog_retrigger", False),
                    "trigger_type":       _op.get("trigger_type", _md["trigger_type"]),
                    "notification_severity": "device_default",
                    "zones":              copy.deepcopy(_md["zones"]),
                    "zone_trigger_delays": {},
                    "excluded_sensors":   list(_old_exc),
                    "allow_open_sensors": [],
                }
            else:
                # Mode already exists — forward-compat: fill any missing fields
                _m = stored["modes"][_mk]
                _m.setdefault("enabled",            _md["enabled"])
                _m.setdefault("label",              _md["label"])
                _label_text = str(_m.get("label") or "").strip()
                _default_label = str(_md.get("label") or _mk).strip()
                _default_like = {
                    _mk.lower(),
                    _default_label.lower(),
                    f"armed {_default_label}".lower(),
                    f"arm {_default_label}".lower(),
                }
                _source = str(_m.get("label_source") or "").strip().lower()
                if _source not in {"custom", "translated_default"}:
                    _m["label_source"] = "custom" if _label_text and _label_text.lower() not in _default_like else "translated_default"
                _m.setdefault("exit_delay",         _md["exit_delay"])
                _m.setdefault("entry_delay",        _md["entry_delay"])
                _m.setdefault("trigger_delay",      300)
                _m.setdefault("watchdog_retrigger", False)
                _m.setdefault("trigger_type",       _md["trigger_type"])
                _m.setdefault("notification_severity", "device_default")
                _m.setdefault("zones",              copy.deepcopy(_md["zones"]))
                _m.setdefault("zone_trigger_delays", {})
                _m.setdefault("excluded_sensors",   [])
                _m.setdefault("allow_open_sensors", [])
                # Ensure _unassigned virtual zone is present in existing zone maps
                _m["zones"].setdefault(UNASSIGNED_ZONE, True)
                # One-time: migrate old "exclusions" field if present
                if "exclusions" in _m and not _m["excluded_sensors"]:
                    _m["excluded_sensors"] = list(_m.pop("exclusions"))
                else:
                    _m.pop("exclusions", None)

        # ─────────────────────────────────────────────
        # Zones migration
        # ─────────────────────────────────────────────
        stored.setdefault("zones", {})
        for _zk, _zd in DEFAULT_ZONES.items():
            stored["zones"].setdefault(_zk, {"name": _zd["name"], "sensors": []})
            stored["zones"][_zk].setdefault("name", _zd["name"])
            stored["zones"][_zk].setdefault("sensors", [])

        self.sync_alert_only_zone(stored, create=False)
        self.sync_sos_zone(stored)

        # ─────────────────────────────────────────────
        # UI settings migration (handles old hide_disabled_arm_modes key)
        # ─────────────────────────────────────────────
        _old_ui = stored.get("ui", {})
        if not isinstance(_old_ui, dict):
            _old_ui = {}
        stored["ui"] = dict(_old_ui)
        hide_disabled_modes = stored["ui"].get(
            "hide_disabled_modes",
            stored["ui"].get("hide_disabled_arm_modes", True),
        )
        stored["ui"]["hide_disabled_modes"] = (
            hide_disabled_modes if isinstance(hide_disabled_modes, bool) else True
        )
        stored["ui"].pop("hide_disabled_arm_modes", None)
        stored["ui"].setdefault("language", "en")
        clock_format = str(stored["ui"].get("clock_format", "auto") or "auto").strip().lower()
        stored["ui"]["clock_format"] = clock_format if clock_format in _SUPPORTED_CLOCK_FORMATS else "auto"
        stored["ui"].pop("background_saves", None)
        ui_warnings = stored["ui"].get("ui_warnings")
        if not isinstance(ui_warnings, dict):
            ui_warnings = {}
        ui_warnings["phone_departure_reliability_warning_dismissed"] = _stored_boolean(
            ui_warnings,
            "phone_departure_reliability_warning_dismissed",
            missing=False,
            invalid=False,
        )
        stored["ui"]["ui_warnings"] = ui_warnings
        history_ui = stored["ui"].get("history")
        if not isinstance(history_ui, dict):
            history_ui = {}
        history_theme = str(history_ui.get("theme", "blue") or "blue").strip().lower()
        history_theme = _HISTORY_THEME_ALIASES.get(history_theme, history_theme)
        history_ui["theme"] = history_theme if history_theme in _SUPPORTED_HISTORY_THEMES else "blue"
        history_ui_elements = str(history_ui.get("theme_ui_elements", "semantic") or "semantic").strip().lower()
        history_ui["theme_ui_elements"] = (
            history_ui_elements
            if history_ui_elements in _SUPPORTED_HISTORY_THEME_UI_ELEMENTS
            else "semantic"
        )
        stored["ui"]["history"] = history_ui
        self._ensure_history_schema(stored)
        overview_card = stored["ui"].get("overview_card")
        if not isinstance(overview_card, dict):
            overview_card = {}
        legacy_overview_defaults = (
            "pin_prompt_arm" not in overview_card
            and "pin_prompt_disarm" not in overview_card
            and str(overview_card.get("layout", "auto") or "auto").strip().lower() == "auto"
            and str(overview_card.get("active_sensor_limit", 3)).strip() == "3"
            and str(overview_card.get("recent_activity_limit", 3)).strip() == "3"
        )
        if legacy_overview_defaults:
            overview_card["active_sensor_limit"] = _DEFAULT_OVERVIEW_CARD["active_sensor_limit"]
            overview_card["recent_activity_limit"] = _DEFAULT_OVERVIEW_CARD["recent_activity_limit"]
            overview_card["layout"] = _DEFAULT_OVERVIEW_CARD["layout"]
        legacy_fast_feedback_defaults = (
            "fast_feedback" not in overview_card
            and str(overview_card.get("layout", "standard") or "standard").strip().lower() in {"auto", "standard"}
            and str(overview_card.get("active_sensor_limit", 0)).strip() == "0"
            and str(overview_card.get("recent_activity_limit", 1)).strip() == "1"
            and str(overview_card.get("keypad_mode", "auto") or "auto").strip().lower() == "auto"
        )
        if legacy_fast_feedback_defaults:
            overview_card["keypad_mode"] = _DEFAULT_OVERVIEW_CARD["keypad_mode"]
        for key, value in _DEFAULT_OVERVIEW_CARD.items():
            overview_card.setdefault(key, value)
        for key in ("active_sensor_limit", "recent_activity_limit"):
            try:
                normalized_limit = int(overview_card.get(key, _DEFAULT_OVERVIEW_CARD[key]))
            except (TypeError, ValueError):
                normalized_limit = _DEFAULT_OVERVIEW_CARD[key]
            overview_card[key] = min(10, max(0, normalized_limit))
        try:
            normalized_size = float(overview_card.get("size", _DEFAULT_OVERVIEW_CARD["size"]))
        except (TypeError, ValueError):
            normalized_size = _DEFAULT_OVERVIEW_CARD["size"]
        normalized_size = min(250, max(50, normalized_size))
        overview_card["size"] = int(normalized_size) if normalized_size.is_integer() else round(normalized_size, 2)
        keypad_mode = str(overview_card.get("keypad_mode", _DEFAULT_OVERVIEW_CARD["keypad_mode"]) or _DEFAULT_OVERVIEW_CARD["keypad_mode"]).strip().lower()
        overview_card["keypad_mode"] = (
            keypad_mode if keypad_mode in _SUPPORTED_OVERVIEW_CARD_KEYPAD_MODES else _DEFAULT_OVERVIEW_CARD["keypad_mode"]
        )
        layout = str(overview_card.get("layout", "auto") or "auto").strip().lower()
        overview_card["layout"] = layout if layout in _SUPPORTED_OVERVIEW_CARD_LAYOUTS else _DEFAULT_OVERVIEW_CARD["layout"]
        overview_theme = str(overview_card.get("theme") or _DEFAULT_OVERVIEW_CARD["theme"]).strip().lower()
        overview_card["theme"] = (
            overview_theme
            if overview_theme in _SUPPORTED_OVERVIEW_CARD_THEMES
            else _DEFAULT_OVERVIEW_CARD["theme"]
        )
        stored_glow = overview_card.get("theme_glow", _DEFAULT_OVERVIEW_CARD["theme_glow"])
        if isinstance(stored_glow, bool):
            stored_glow = "soft" if stored_glow else "off"
        stored_glow = str(stored_glow or "").strip().lower()
        overview_card["theme_glow"] = (
            stored_glow if stored_glow in _SUPPORTED_OVERVIEW_CARD_GLOW else _DEFAULT_OVERVIEW_CARD["theme_glow"]
        )
        for key in ("pin_prompt_arm", "pin_prompt_disarm"):
            prompt = str(overview_card.get(key, "system") or "system").strip().lower()
            overview_card[key] = (
                prompt if prompt in _SUPPORTED_OVERVIEW_CARD_PIN_PROMPTS else "system"
            )
        for key in (
            "show_sensor_source",
            "show_sensor_duration",
            "fast_feedback",
            "match_theme_elements",
            "show_header_icon",
            "pin_takeover_enabled",
            "show_sos_incidents",
            "show_duress_incidents",
            "show_sos_button",
            "show_sos_acknowledge",
            "show_sos_clear",
        ):
            overview_card[key] = _stored_boolean(
                overview_card,
                key,
                missing=bool(_DEFAULT_OVERVIEW_CARD[key]),
                invalid=bool(_DEFAULT_OVERVIEW_CARD[key]),
            )
        try:
            takeover_timeout = int(overview_card.get("pin_takeover_timeout", _DEFAULT_OVERVIEW_CARD["pin_takeover_timeout"]))
        except (TypeError, ValueError):
            takeover_timeout = _DEFAULT_OVERVIEW_CARD["pin_takeover_timeout"]
        overview_card["pin_takeover_timeout"] = min(120, max(10, takeover_timeout))
        try:
            sos_hold_seconds = int(overview_card.get("sos_button_hold_seconds", _DEFAULT_OVERVIEW_CARD["sos_button_hold_seconds"]))
        except (TypeError, ValueError):
            sos_hold_seconds = _DEFAULT_OVERVIEW_CARD["sos_button_hold_seconds"]
        overview_card["sos_button_hold_seconds"] = min(10, max(2, sos_hold_seconds))
        keypad_button_size = str(overview_card.get("keypad_button_size", _DEFAULT_OVERVIEW_CARD["keypad_button_size"]) or _DEFAULT_OVERVIEW_CARD["keypad_button_size"]).strip().lower()
        overview_card["keypad_button_size"] = (
            keypad_button_size if keypad_button_size in _SUPPORTED_OVERVIEW_CARD_KEYPAD_BUTTON_SIZES else _DEFAULT_OVERVIEW_CARD["keypad_button_size"]
        )
        keypad_density = str(overview_card.get("keypad_density", _DEFAULT_OVERVIEW_CARD["keypad_density"]) or _DEFAULT_OVERVIEW_CARD["keypad_density"]).strip().lower()
        overview_card["keypad_density"] = (
            keypad_density if keypad_density in _SUPPORTED_OVERVIEW_CARD_KEYPAD_DENSITIES else _DEFAULT_OVERVIEW_CARD["keypad_density"]
        )
        stored["ui"]["overview_card"] = overview_card
        smart_card_setup = stored["ui"].get("smart_card_setup")
        if not isinstance(smart_card_setup, dict):
            smart_card_setup = {}
        for key, value in _DEFAULT_SMART_CARD_SETUP.items():
            smart_card_setup.setdefault(key, copy.deepcopy(value))
        smart_card_setup["resource_url"] = (
            str(smart_card_setup.get("resource_url")).strip()
            if smart_card_setup.get("resource_url") not in (None, "")
            else None
        )
        smart_card_setup["resource_registered"] = bool(smart_card_setup.get("resource_registered", False))
        smart_card_setup["target_dashboard"] = str(smart_card_setup.get("target_dashboard") or "lovelace").strip() or "lovelace"
        smart_card_setup["target_view"] = (
            str(smart_card_setup.get("target_view")).strip()
            if smart_card_setup.get("target_view") not in (None, "")
            else None
        )
        smart_card_setup["hide_default_alarm_card"] = bool(smart_card_setup.get("hide_default_alarm_card", False))
        smart_card_setup["installed_cards"] = [
            item for item in smart_card_setup.get("installed_cards", [])
            if isinstance(item, dict)
        ][-10:]
        smart_card_setup["backups"] = [
            item for item in smart_card_setup.get("backups", [])
            if isinstance(item, dict)
        ][-5:]
        stored["ui"]["smart_card_setup"] = smart_card_setup
        stored["ui"].setdefault("hidden_tabs", [])
        stored["ui"].setdefault("history_tab_enabled", False)

        self._ensure_activity_coalescing_schema(stored)

        # ─────────────────────────────────────────────
        # UI panels migration (native panel + history panel toggle)
        # ─────────────────────────────────────────────
        _uip = stored.setdefault("ui_panels", {})
        _uip.setdefault("history_panel_enabled", False)
        if not isinstance(_uip.get("app_access"), str) or _uip.get("app_access") not in {"all", "elevation", "disabled"}:
            _uip["app_access"] = "elevation"

        # ─────────────────────────────────────────────
        # Sensor stats: forward-migrate profile fields
        # ─────────────────────────────────────────────
        for _sid, _se in stored.get("sensor_stats", {}).items():
            _se.setdefault("sensor_name",        _sid)
            _se.setdefault("sensor_type",        "unknown")
            _se.setdefault("weekday_events",     0)
            _se.setdefault("weekend_events",     0)
            _se.setdefault("pattern",            "both")
            _se.setdefault("pattern_confidence", 0.0)
            _se.setdefault("last_alert_ts",      None)
            _se.setdefault("heatmap_excluded",   False)
            _se.setdefault("active_dates",       [])
            _se.setdefault("active_day_count",   0)
            _se.setdefault("weekday_active_days", 0)
            _se.setdefault("weekend_active_days", 0)
            _se.setdefault("interval_count",     0)
            _se.setdefault("first_seen",         _estimate_first_seen(_se))
            _se.setdefault("anomaly_monitoring_enabled", True)

        # ─────────────────────────────────────────────
        # Activity log: repair structured entries
        # ─────────────────────────────────────────────
        _type_events = {
            "pir": "motion", "door": "contact", "contact": "contact",
            "window": "contact", "rf": "signal", "vibration": "vibration",
        }
        _stateful = {"door", "contact", "window"}
        _activity_dates_by_sensor: dict[str, set[str]] = {}

        for _day, entries in stored.get("activity_log", {}).items():
            for e in entries:
                if "sensor_id" not in e:
                    continue
                _sid = e.get("sensor_id")
                if _sid:
                    _day_key = _date_key_from_iso(e.get("ts")) or _date_key_from_iso(_day)
                    if _day_key:
                        _activity_dates_by_sensor.setdefault(_sid, set()).add(_day_key)
                if not e.get("sensor_type"):
                    e["sensor_type"] = "unknown"
                if not e.get("sensor_name"):
                    e["sensor_name"] = e.get("sensor_id", "")
                stype = e.get("sensor_type", "unknown")
                if not e.get("event"):
                    old_state = e.get("state")
                    e["event"] = _type_events.get(stype) or old_state or "activity"
                if stype not in _stateful:
                    e["state"] = None

        _managed_sensors = stored.get("sensor_manager", {}).get("sensors", {})
        for _sid, _se in stored.get("sensor_stats", {}).items():
            _existing_dates = set(_normalise_active_dates(_se.get("active_dates", [])))
            _merged_dates = sorted(_existing_dates | _activity_dates_by_sensor.get(_sid, set()))
            _se["active_dates"] = _merged_dates[-_MAX_SENSOR_ACTIVE_DATES:]
            _refresh_sensor_activity_profile(_se)

            _managed = _managed_sensors.get(_sid)
            if _managed and not _managed.get("enabled", True):
                _se["anomaly_monitoring_enabled"] = False
                _se["anomaly_monitoring_disabled_reason"] = "managed_sensor_disabled"
                _se["last_alert_ts"] = None

        self.data = stored
        normalize_escalation_schema(self.data)
        normalize_phone_departure_history_schema(self.data)
        ensure_resource_lifecycle(self.data)
        stamp_canonical_schema(self.data)
        report = validate_canonical_storage(
            self.data,
            require_current_version=True,
            strict_references=source_classification == "legacy",
        )
        self._storage_validation_report = report
        if not report.valid:
            safe_issues = ", ".join(
                f"{str(issue.get('code') or 'invalid')}@{str(issue.get('path') or '$')}"
                for issue in report.errors[:8]
                if isinstance(issue, dict)
            ) or "unknown_validation_error"
            raise UnsupportedStorageSchemaError(
                "RUBISE live storage failed canonical validation "
                f"({safe_issues}). "
                "The stored data was not changed."
            )

        if first_install:
            generation = secrets.token_hex(16)
            async with storage_config_transaction(self):
                async with self._persistence_lock:
                    async with self._history_io_lock:
                        self._history_epoch += 1
                        await self._split_layout.save_history(self.data, generation)
                        await self._split_layout.save_configuration(self.data, generation)
                        self._split_layout.activate_generation(generation)
            self.data["_storage_layout"] = {
                "version": LAYOUT_VERSION,
                "history_schema_version": 1,
                "history_generation": generation,
            }
            self._history_generation = generation
        elif source_classification == "legacy":
            self.data, self._storage_migration_report = (
                await self._legacy_storage_bridge.commit(
                    source=source_snapshot,
                    normalized=self.data,
                )
            )
            self.data, layout_report = await self._migrate_split_layout(
                source_snapshot,
                self.data,
            )
            self._storage_migration_report = {
                **(self._storage_migration_report or {}),
                "layout": layout_report,
            }
            self._history_generation = str(
                (self.data.get("_storage_layout") or {}).get(
                    "history_generation"
                )
                or ""
            )
        self._canonical_live_storage_loaded = True
        await self._admit_journal_storage()
        try:
            await self._split_layout.cleanup_pending_generations(
                self._history_generation
            )
        except Exception:
            _LOGGER.warning(
                "Unable to finish superseded history cleanup",
                exc_info=True,
            )
        self._queue_config_history_projection()
        # Canonical startup is intentionally read-only. In-memory harmless
        # defaults are persisted only with the next real configuration change.
        return self.data

    async def _admit_journal_storage(self, *, rf_learning_release_test=False):
        if self._split_layout.journal_root:
            self._ensure_history_schema()
            if not self._split_layout.journal_enabled:
                normalize_notification_history_schema(self.data)
                normalize_phone_departure_history_schema(self.data)
        if self._split_layout.journal_root and not self._split_layout.journal_enabled:
            async with storage_config_transaction(self):
                async with self._persistence_lock:
                    async with self._history_io_lock:
                        self.data = await self._split_layout.migrate_to_journal(self.data)
                        self._history_generation = self.data["_storage_layout"]["history_generation"]
        from .rf_storage import RF_LEARNING_MIGRATION_ENABLED
        if self._rf_runtime.root is not None and (
                self._rf_runtime.enabled or RF_LEARNING_MIGRATION_ENABLED or rf_learning_release_test):
            if not self._rf_runtime.enabled:
                async with storage_config_transaction(self):
                    async with self._persistence_lock:
                        self.data = await self._rf_runtime.migrate(self.data)
            self._split_layout.rf_enabled = True
            self._rf_runtime.attach_data(self.data)
        self._initialize_history_list_lengths()

        self._apply_history_persistence_settings(self.get_history_settings())

    def _initialize_history_list_lengths(self):
        self._history_list_lengths = {}
        self._history_row_indexes = {}
        self._notification_history_ready = self.data.get("notifications", {}).get("history")
        self._phone_departure_history_ready = self.data.get("phone_departure_history")
        for path in HISTORY_PATHS:
            value = self.data
            for key in path:
                value = value.get(key, {}) if isinstance(value, dict) else {}
            if isinstance(value, list):
                self._history_list_lengths[path] = len(value)
                if path in {("alarm_triggers",), ("notifications", "history", "records"), ("phone_departure_history", "records")}:
                    self._history_row_indexes[path] = (value, {id(row): index for index, row in enumerate(value)})
            elif path in {("activity_log",), ("user_activity_log",)} and isinstance(value, dict):
                for day, rows in value.items():
                    if isinstance(rows, list):
                        self._history_list_lengths[(*path, day)] = len(rows)

    def record_history_change(self, path, *, operation="set", value=None, count=None):
        if not self._split_layout.journal_enabled:
            return
        path = tuple(path)
        if operation == "set" and value is None:
            value = self.data
            for key in path:
                value = value[key]
        anchors = []
        node = self.data
        for position, key in enumerate(path):
            if isinstance(key, int) and isinstance(node, list) and key < len(node):
                anchors.append((position, id(node[key])))
            if isinstance(node, dict):
                node = node.get(key)
            elif isinstance(node, list) and isinstance(key, int) and key < len(node):
                node = node[key]
            else:
                break
        self._split_layout.record_mutation(operation, path, value, count=count, anchors=anchors)
        self.mark_history_dirty("history_mutation", feeds={"notifications"} if path[0] == "notifications" else {"activity"})
        if operation == "set" and isinstance(value, list):
            self._history_list_lengths[path] = len(value)
        elif operation == "trim":
            self._history_list_lengths[path] = max(0, self._history_list_lengths.get(path, 0) - count)
            self._history_row_indexes.pop(path, None)
        elif operation == "delete" and isinstance(path[-1], int):
            parent = path[:-1]
            self._history_list_lengths[parent] = max(0, self._history_list_lengths.get(parent, 0) - 1)
            self._history_row_indexes.pop(parent, None)
        elif operation == "set":
            self._history_row_indexes.pop(path[:-1] if isinstance(path[-1], int) else path, None)

    def record_history_rows(self, path, records=()):
        if not self._split_layout.journal_enabled:
            return
        path = tuple(path)
        rows = self.data
        for key in path:
            rows = rows[key]
        previous = self._history_list_lengths.get(path, 0)
        if len(rows) < previous:
            raise RuntimeError("history_list_mutation_not_recorded")
        if len(rows) > previous:
            self._split_layout.record_mutation("append", path, rows[previous:])
            self.mark_history_dirty("history_append", feeds={"notifications"} if path[0] == "notifications" else {"activity"})
        self._history_list_lengths[path] = len(rows)
        cached = self._history_row_indexes.get(path)
        if cached is not None and cached[0] is rows:
            for index in range(previous, len(rows)):
                cached[1][id(rows[index])] = index
        if records:
            if cached is None or cached[0] is not rows:
                cached = (rows, {id(row): index for index, row in enumerate(rows)})
                self._history_row_indexes[path] = cached
            for row in records:
                index = cached[1].get(id(row))
                if index is not None and index < previous:
                    self._split_layout.record_mutation("set", (*path, index), row,
                                                       anchors=[(len(path), id(row))])
                    self.mark_history_dirty("history_record_update", feeds={"notifications"} if path[0] == "notifications" else {"activity"})

    def record_history_prune(self, path, previous, kept):
        if self._split_layout.journal_enabled and len(previous) != len(kept):
            retained = {id(row) for row in kept}
            for index in range(len(previous) - 1, -1, -1):
                if id(previous[index]) not in retained:
                    self.record_history_change((*path, index), operation="delete")

    def history_mutation_checkpoint(self):
        return self._split_layout.mutations.sequence

    def rollback_history_recording(self, roots, checkpoint):
        source = id(asyncio.current_task())
        mutations = self._split_layout.mutations
        mutations.pending[:] = [item for item in mutations.pending if not (
            item["sequence"] > checkpoint and item["path"][0] in roots
            and mutations.sources.get(item["sequence"]) == source)]
        mutations.retain_pending()
        self._initialize_history_list_lengths()

    def start_history_merges(self):
        self._split_layout._cleanup_runtime_allowed = lambda: not self._system_restore_active
        interval = getattr(self, "_history_committed_merge_interval", None)
        if interval is None:
            interval = self.get_history_settings()["merge_interval_minutes"]
        self._split_layout.start_merges(interval)
        self._rf_runtime.start(interval)

    async def flush_rf_runtime(self, reason="explicit") -> bool:
        return await self._rf_runtime.flush(reason)

    async def save_rf_configuration(self, *, emit_event=True):
        if self._rf_runtime.enabled and self._system_restore_active:
            raise RuntimeError("rf_control_commit_deferred")
        if not self._rf_runtime.enabled:
            return await self.save(
                emit_event=emit_event, changed_domains={"rf_bridge", "sensors"},
                change_source="rf_bridge_store_adapter", operation="rf_bridge_store_save")
        async with storage_config_transaction(self):
            async with self._rf_runtime.control():
                return await self._rf_runtime.commit_control(lambda: self.save(
                    emit_event=emit_event, changed_domains={"rf_bridge", "sensors"},
                    change_source="rf_bridge_store_adapter", operation="rf_bridge_store_save",
                    include_history=False))

    async def async_admit_history_cleanup(self):
        """Recovery must resolve its references before abandoned files are removed."""
        self._split_layout._cleanup_admitted = True
        self._rf_runtime._cleanup_admitted = True
        try:
            await self._split_layout.cleanup_pending_generations(self._history_generation)
        except Exception:
            _LOGGER.warning("History generation cleanup will be retried", exc_info=True)
        try:
            await self._rf_runtime.cleanup_generations()
        except Exception:
            self._rf_runtime.metrics["cleanup_backlog"] = max(1, self._rf_runtime.metrics["cleanup_backlog"])
            _LOGGER.warning("RF generation cleanup will be retried", exc_info=True)

    def history_maintenance_transaction(self):
        return _history_maintenance_transaction(self)

    async def _migrate_split_layout(self, source: dict, normalized: dict):
        async with storage_config_transaction(self):
            async with self._persistence_lock:
                async with self._history_io_lock:
                    self._history_epoch += 1
                    return await self._split_layout.migrate(source, normalized)

    def validate_live_storage(self) -> dict:
        """Return a fresh, privacy-safe live storage health report."""

        normalized, normalized_paths, report = prepare_live_storage(
            self.data,
        )
        if normalized_paths:
            # Runtime managers keep references to canonical subtrees. Replacing
            # the root here would leave those managers mutating detached state
            # after a health check repaired harmless defaults.
            self._touch_mobile_activity()
            restore_mapping_in_place(self.data, normalized)
        self._canonical_defaults_applied = list(dict.fromkeys(
            [*self._canonical_defaults_applied, *normalized_paths]
        ))
        self._storage_validation_report = report
        if report.valid:
            # An explicit health check is also a safe repair probe. This keeps
            # the displayed result and the next save decision consistent.
            self._reset_write_circuit()
            # Wake the single retained background writer so repaired storage
            # flushes promptly instead of waiting out a previous 10-minute
            # invalid-schema backoff.
            self._scheduled_save_wakeup.set()
        return {
            "health": safe_storage_diagnostics(self.data, report),
            "validation": report.as_dict(),
            "write_circuit": self.storage_write_health(),
            "last_migration": copy.deepcopy(self._storage_migration_report),
            "canonical_startup_writes": False,
            "in_memory_defaults": list(self._canonical_defaults_applied),
            "storage_layout": self.storage_layout_status(),
            "persistence_timings": copy.deepcopy(self._persistence_timings[-20:]),
        }

    def storage_layout_status(self) -> dict:
        layout = self.data.get("_storage_layout") if isinstance(self.data, dict) else {}
        layout = layout if isinstance(layout, dict) else {}
        report = self._storage_migration_report
        if isinstance(report, dict) and isinstance(report.get("layout"), dict):
            report = report["layout"]
        return {
            "version": int(layout.get("version") or 0),
            "history_schema_version": int(
                layout.get("history_schema_version") or 0
            ),
            "history_generation_present": bool(layout.get("history_generation")),
            "migration": {
                key: report.get(key)
                for key in (
                    "ok", "committed", "source_schema_version",
                    "layout_version", "recovery_retained",
                )
            } if isinstance(report, dict) else None,
        }

    async def async_storage_layout_status(self) -> dict:
        """Return layout and retained-recovery status without private data."""
        status = self.storage_layout_status()
        private_status = await self._split_layout.recovery_status()
        migration = private_status.get("migration")
        recovery = private_status.get("recovery")
        status["migration_journal"] = migration
        status["recovery"] = {
            "present": isinstance(recovery, dict),
            "created_at": recovery.get("created_at") if isinstance(recovery, dict) else None,
            "source_schema_version": (
                recovery.get("source_schema_version")
                if isinstance(recovery, dict)
                else None
            ),
            "removable": bool(
                isinstance(recovery, dict)
                and isinstance(migration, dict)
                and migration.get("status") in {
                    "complete", "complete_after_restart"
                }
            ),
        }
        return status

    async def async_storage_capacity(self) -> dict:
        from .storage_capacity import measure_capacity
        lock = getattr(self, "_storage_capacity_lock", None)
        if lock is None:
            self._storage_capacity_lock = lock = asyncio.Lock()
        async with lock:
            now = time.monotonic()
            if now - getattr(self, "_storage_capacity_sampled_monotonic", float("-inf")) < 60:
                return dict(self._storage_capacity)
            path = getattr(getattr(self._hass, "config", None), "path", None)
            if not callable(path):
                result = {"available": False, "error": "storage_path_unavailable"}
            else:
                journals = set(self._split_layout._journals.values()) | set(self._rf_runtime.journals.values())
                growth = [(journal._growth_started_at, tuple(journal._growth)) for journal in journals
                          if not journal._closed]
                result = await asyncio.to_thread(measure_capacity, path(".storage"), growth)
            self._storage_capacity = result
            self._storage_capacity_sampled_monotonic = now
            return dict(result)

    async def async_consistent_snapshot(self) -> dict:
        """Return one immutable composed snapshot for backup/export."""
        if current_config_transaction(self) or current_specialized_operation():
            async with self._persistence_lock:
                return copy.deepcopy(self.data)
        async with self._config_transaction_lock:
            async with self._persistence_lock:
                return copy.deepcopy(self.data)

    async def async_consistent_recovery_snapshot(self, exporters) -> tuple[dict, list]:
        """Capture logical and private recovery state under one config boundary."""
        async def capture() -> tuple[dict, list]:
            async with self._persistence_lock:
                payload = copy.deepcopy(self.data)
            related = [await exporter() for exporter in exporters]
            return payload, related

        if current_config_transaction(self) or current_specialized_operation():
            return await capture()
        async with self._config_transaction_lock:
            return await capture()

    def legacy_delays_projection(self) -> dict[str, int | bool]:
        """Expose the retired flat-delay shape without storing it."""

        modes = self.data.get("modes", {}) if isinstance(self.data, dict) else {}
        return project_legacy_delays(modes)

    def update_legacy_delays(self, patch: dict | None) -> dict[str, int | bool]:
        """Translate a legacy flat-delay API write into canonical modes."""

        if not isinstance(self.data, dict):
            raise ValueError("storage_not_loaded")
        apply_legacy_delays_to_modes(self.data.get("modes"), patch or {})
        return self.legacy_delays_projection()

    def delete_zone(self, zone_id: str) -> dict | None:
        """Delete a zone and every active per-mode reference to it."""

        if not isinstance(self.data, dict):
            raise ValueError("storage_not_loaded")
        zone_key = str(zone_id or "").strip()
        if not zone_key:
            raise ValueError("zone_id_required")
        removed = self.data.get("zones", {}).pop(zone_key, None)
        sensors = self.data.get("sensor_manager", {}).get("sensors", {})
        if isinstance(sensors, dict):
            for sensor in sensors.values():
                if not isinstance(sensor, dict):
                    continue
                for field_name in ("zone_id", "zone"):
                    if str(sensor.get(field_name) or "") == zone_key:
                        sensor.pop(field_name, None)
        for mode in self.data.get("modes", {}).values():
            if not isinstance(mode, dict):
                continue
            mode_zones = mode.get("zones")
            if isinstance(mode_zones, dict):
                mode_zones.pop(zone_key, None)
            active_zones = mode.get("active_zones")
            if isinstance(active_zones, list):
                # This pre-canonical shape is not consumed by the runtime.
                mode.pop("active_zones", None)
            zone_delays = mode.get("zone_trigger_delays")
            if isinstance(zone_delays, dict):
                zone_delays.pop(zone_key, None)
        return copy.deepcopy(removed) if isinstance(removed, dict) else None

    def storage_write_health(self) -> dict:
        """Return privacy-safe canonical-write circuit diagnostics."""
        now = time.monotonic()
        dirty_since = min((value for value in (
            self._history_dirty_since, self._scheduled_save_history_requested_at)
            if value is not None), default=None)
        return {
            "journal": self._split_layout.journal_health(),
            "capacity": dict(getattr(self, "_storage_capacity", {})),
            **self._split_layout.mutations.health(),
            "rf_learning": self._rf_runtime.health(),
            "history_merge_interval_minutes": getattr(self, "_history_committed_merge_interval", _coerce_history_merge_interval(
                (self.data.get("history", {}).get("settings", {}) if isinstance(self.data.get("history"), dict)
                 and isinstance(self.data["history"].get("settings"), dict) else {}).get("merge_interval_minutes"))),
            "persistence_timings": copy.deepcopy(self._persistence_timings[-20:]),
            "history_dirty": self._history_dirty_seq > self._history_persisted_seq,
            "history_flush_interval_seconds": self._history_flush_interval(),
            "last_history_flush_at": self._history_last_flush_at,
            "last_history_flush_ms": self._history_last_flush_ms,
            "history_flushes": self._history_flushes,
            "history_flush_failures": self._history_flush_failures,
            "history_marks_coalesced": self._history_marks_coalesced,
            "blocked": self._write_circuit_open_until > now,
            "consecutive_failures": self._write_circuit_failures,
            "suppressed_failures": self._write_circuit_suppressed,
            "first_failure_at": self._write_circuit_first_failure_at,
            "last_failure_at": self._write_circuit_last_failure_at,
            "last_operation": self._write_circuit_last_operation,
            "next_retry_seconds": max(0, round(self._write_circuit_open_until - now, 1)),
            "validation": copy.deepcopy(self._write_circuit_last_report),
            "background_save_active": bool(
                self._scheduled_save_task and not self._scheduled_save_task.done()
            ),
            "history_save_pending": bool(
                self._history_dirty_seq > self._history_persisted_seq
                or
                self._scheduled_save_history_requested
                or self._scheduled_save_history_in_flight
                or self._scheduled_save_new_history_generation
            ),
            "oldest_unsaved_history_seconds": (
                max(0.0, round(now - dirty_since, 1))
                if dirty_since is not None
                else 0.0
            ),
        }

    def _reset_write_circuit(self) -> None:
        if self._write_circuit_failures:
            _LOGGER.info(
                "RUBISE canonical storage writes recovered after %s failure(s); "
                "%s duplicate attempt(s) were suppressed.",
                self._write_circuit_failures,
                self._write_circuit_suppressed,
            )
        self._write_circuit_open_until = 0.0
        self._write_circuit_failures = 0
        self._write_circuit_suppressed = 0
        self._write_circuit_first_failure_at = None
        self._write_circuit_last_failure_at = None
        self._write_circuit_last_operation = None
        self._write_circuit_last_report = None
        self._write_circuit_last_summary_monotonic = 0.0
        self._write_circuit_last_reported_suppressed = 0

    def _suppress_write_attempt(self, *, operation: str) -> UnsupportedStorageSchemaError:
        """Count one circuit-blocked write and emit at most one summary per minute."""
        self._write_circuit_suppressed += 1
        self._write_circuit_last_failure_at = utcnow().isoformat(timespec="seconds")
        self._write_circuit_last_operation = operation
        now = time.monotonic()
        if now - self._write_circuit_last_summary_monotonic >= 60.0:
            since_last = (
                self._write_circuit_suppressed
                - self._write_circuit_last_reported_suppressed
            )
            report = self._write_circuit_last_report or {}
            errors = report.get("errors") if isinstance(report, dict) else []
            first = errors[0] if isinstance(errors, list) and errors else {}
            _LOGGER.warning(
                "RUBISE storage remains invalid: operation=%s section=%s path=%s "
                "first_failure_at=%s last_failure_at=%s suppressed_since_last=%s "
                "suppressed_total=%s next_retry_seconds=%s",
                operation,
                str(first.get("path") or "$").split(".", 1)[0],
                first.get("path") or "$",
                self._write_circuit_first_failure_at,
                self._write_circuit_last_failure_at,
                since_last,
                self._write_circuit_suppressed,
                max(0, round(self._write_circuit_open_until - now, 1)),
            )
            self._write_circuit_last_summary_monotonic = now
            self._write_circuit_last_reported_suppressed = self._write_circuit_suppressed
        return UnsupportedStorageSchemaError(
            "storage_schema_invalid: canonical writes are temporarily "
            f"blocked; operation={operation}"
        )

    def _record_write_validation_failure(
        self,
        report,
        *,
        operation: str,
    ) -> UnsupportedStorageSchemaError:
        raw_report = report.as_dict()
        report_dict = {
            "valid": bool(raw_report.get("valid")),
            "schema_version": raw_report.get("schema_version"),
            "checked_at": raw_report.get("checked_at"),
            "errors": [
                {
                    key: item.get(key)
                    for key in ("code", "path", "expected", "actual")
                    if item.get(key) is not None
                }
                for item in raw_report.get("errors", [])
                if isinstance(item, dict)
            ],
            "warnings": [
                {key: item.get(key) for key in ("code", "path") if item.get(key) is not None}
                for item in raw_report.get("warnings", [])
                if isinstance(item, dict)
            ],
        }
        if (
            self._write_circuit_open_until > time.monotonic()
            and self._write_circuit_last_report
            and self._write_circuit_last_report.get("errors") == report_dict.get("errors")
        ):
            return self._suppress_write_attempt(operation=operation)
        now_dt = utcnow().isoformat(timespec="seconds")
        self._write_circuit_failures += 1
        self._write_circuit_first_failure_at = self._write_circuit_first_failure_at or now_dt
        self._write_circuit_last_failure_at = now_dt
        self._write_circuit_last_operation = operation
        self._write_circuit_last_report = report_dict
        backoff_index = min(
            self._write_circuit_failures - 1,
            len(_STORAGE_WRITE_BACKOFF_SECONDS) - 1,
        )
        backoff = _STORAGE_WRITE_BACKOFF_SECONDS[backoff_index]
        now_mono = time.monotonic()
        self._write_circuit_open_until = now_mono + backoff
        self._write_circuit_last_summary_monotonic = now_mono
        self._write_circuit_last_reported_suppressed = self._write_circuit_suppressed
        first = report.errors[0] if report.errors else {
            "code": "storage_schema_invalid",
            "path": "$",
            "message": "Canonical storage validation failed.",
        }
        _LOGGER.error(
            "RUBISE storage validation blocked write: operation=%s section=%s path=%s "
            "reason=%s schema_version=%s expected=%s safe_actual=%s "
            "retry_in_seconds=%s",
            operation,
            str(first.get("path") or "$").split(".", 1)[0],
            first.get("path"),
            first.get("code"),
            report.schema_version,
            first.get("expected") or "canonical value",
            first.get("actual") or "redacted",
            int(backoff),
            stack_info=True,
        )
        return UnsupportedStorageSchemaError(
            "storage_schema_invalid: "
            f"operation={operation} path={first.get('path')} reason={first.get('code')}"
        )

    def _history_flush_interval(self) -> int:
        committed = getattr(self, "_history_committed_flush_interval", None)
        if committed is not None:
            return committed
        data = self.data if isinstance(self.data, dict) else {}
        history = data.get("history")
        settings = history.get("settings") if isinstance(history, dict) else None
        settings = settings if isinstance(settings, dict) else {}
        return _coerce_history_flush_interval(settings.get("flush_interval_seconds", 10))

    def _apply_history_persistence_settings(self, settings) -> None:
        """Change worker deadlines only from admitted or durably written settings."""
        settings = settings if isinstance(settings, dict) else {}
        flush = _coerce_history_flush_interval(settings.get("flush_interval_seconds"))
        merge = _coerce_history_merge_interval(settings.get("merge_interval_minutes"))
        previous_flush = getattr(self, "_history_committed_flush_interval", None)
        previous_merge = getattr(self, "_history_committed_merge_interval", None)
        self._history_committed_flush_interval = flush
        self._history_committed_merge_interval = merge
        if flush != previous_flush:
            self._history_flush_wakeup.set()
            self._rf_runtime._wake.set()
        if merge != previous_merge and getattr(self._split_layout, "_merges_admitted", False):
            self._split_layout.start_merges(merge)
            self._rf_runtime.start(merge)

    def mark_history_dirty(self, operation: str, *, config: bool = False,
                           expedite: bool = False, feeds=None) -> None:
        """Coalesce informational observations on the HA event loop."""
        loop = getattr(self._hass, "loop", None)
        if _called_off_running_loop(loop):
            loop.call_soon_threadsafe(lambda: self.mark_history_dirty(
                operation, config=config, expedite=expedite, feeds=feeds))
            return
        now = time.monotonic()
        if self._history_dirty_seq > self._history_persisted_seq:
            self._history_marks_coalesced += 1
        self._history_dirty_seq += 1
        seq = self._history_dirty_seq
        # One timestamp per captured batch, not per RF frame. A disk outage
        # must not turn this bookkeeping into an unbounded observation log.
        if not self._history_mark_times or seq - 1 == self._history_last_capture_seq:
            self._history_mark_times[seq] = now
        if self._history_dirty_since is None:
            self._history_dirty_since = now
        if config:
            self._history_config_seq = seq
        for feed in feeds or ():
            if feed in {"activity", "notifications"}:
                self._history_feed_sequences[feed] = seq
        if expedite:
            self._history_expedite_seq = seq
            deadline = now + 2.0
            self._history_expedite_deadline = min(
                self._history_expedite_deadline or deadline, deadline)
        self._history_flush_wakeup.set()
        self._ensure_history_flush_runner()

    def _ensure_history_flush_runner(self) -> None:
        if self._storage_shutting_down:
            return
        try:
            running_loop = asyncio.get_running_loop()
        except RuntimeError:
            # Synchronous schema/pruning callers still retain dirty bookkeeping.
            # Their next admitted save or event-loop mark starts persistence.
            return
        if self._history_flush_task and not self._history_flush_task.done():
            return
        # A background task must not keep HA's ordinary task-drain waiting
        # through the flush interval; shutdown explicitly owns its drain.
        bound_loop = getattr(self._history_flush_wakeup, "_loop", None)
        if bound_loop is not None and bound_loop is not running_loop:
            self._history_flush_wakeup = asyncio.Event()
        self._history_flush_task = asyncio.create_task(self._history_flush_runner())

    async def _history_flush_runner(self) -> None:
        failures = 0
        try:
            while self._history_dirty_seq > self._history_persisted_seq:
                self._history_flush_wakeup.clear()
                if self._system_restore_active:
                    await self._history_flush_wakeup.wait()
                    continue
                deadline = (self._history_dirty_since or time.monotonic()) + self._history_flush_interval()
                if self._history_expedite_deadline is not None:
                    deadline = min(deadline, self._history_expedite_deadline)
                wait = 0.0 if self._hass_stopping or self._storage_shutting_down else max(0.0, deadline - time.monotonic())
                if wait:
                    try:
                        await asyncio.wait_for(self._history_flush_wakeup.wait(), wait)
                        continue
                    except asyncio.TimeoutError:
                        pass
                if await self.flush_history("interval"):
                    failures = 0
                    continue
                failures += 1
                if self._storage_shutting_down:
                    return
                delay = _STORAGE_WRITE_BACKOFF_SECONDS[min(failures - 1, len(_STORAGE_WRITE_BACKOFF_SECONDS) - 1)]
                # Ordinary marks must not defeat the failure backoff.
                retry_deadline = time.monotonic() + self._background_wait_seconds(delay)
                while not self._hass_stopping and not self._storage_shutting_down:
                    remaining = retry_deadline - time.monotonic()
                    if remaining <= 0:
                        break
                    self._history_flush_wakeup.clear()
                    try:
                        await asyncio.wait_for(self._history_flush_wakeup.wait(), remaining)
                    except asyncio.TimeoutError:
                        break
        except asyncio.CancelledError:
            raise
        except Exception:
            _LOGGER.exception("History flush runner failed; observations remain pending")
        finally:
            self._history_flush_task = None

    def _history_flush_succeeded(self, seq: int, committed_feeds=None) -> None:
        self._history_persisted_seq = max(self._history_persisted_seq, seq)
        self._history_mark_times = {key: value for key, value in self._history_mark_times.items()
                                    if key > self._history_persisted_seq}
        self._history_dirty_since = min(self._history_mark_times.values(), default=None)
        if self._history_expedite_seq <= self._history_persisted_seq:
            self._history_expedite_deadline = None
        feeds = set(committed_feeds or ())
        feeds.update(feed for feed, feed_seq in self._history_feed_sequences.items()
                     if feed_seq <= self._history_persisted_seq)
        for feed in feeds:
            if self._history_feed_sequences.get(feed, 0) <= self._history_persisted_seq:
                self._history_feed_sequences.pop(feed, None)
        if feeds:
            self._hass.bus.async_fire("home_alarm_notification_history_invalidated", {"feeds": sorted(feeds)})

    async def flush_history(self, reason: str = "explicit") -> bool:
        """Group commit through the caller's sequence, outside persistence locks."""
        target = self._history_dirty_seq
        if target <= self._history_persisted_seq:
            return True
        started = time.monotonic()

        async def capture():
            async with self._persistence_lock:
                if self._system_restore_active:
                    return None
                seq = self._history_dirty_seq
                if seq <= self._history_persisted_seq:
                    return None
                self._history_last_capture_seq = seq
                if self._history_config_seq:
                    config_seq = self._history_config_seq
                    await self._save_system_restore_state_locked(
                        operation=f"history_runtime_{reason}", include_history=False)
                    if self._history_config_seq <= config_seq:
                        self._history_config_seq = 0
                self._history_snapshot_id += 1
                snapshot_started = time.monotonic()
                payload = (self._split_layout.mutations.capture() if self._split_layout.journal_enabled
                           else history_payload(self.data))
                committed_feeds = set(self._history_feed_sequences)
                snapshot_ms = (time.monotonic() - snapshot_started) * 1000
                return (self._history_generation, self._history_epoch, seq,
                        self._history_snapshot_id, payload, snapshot_ms, committed_feeds)

        try:
            if current_config_transaction(self) or current_specialized_operation() is not None:
                snapshot = await capture()
            else:
                async with self._config_transaction_lock:
                    snapshot = await capture()
            if snapshot is None:
                return target <= self._history_persisted_seq
            generation, epoch, seq, snap_id, payload, snapshot_ms, committed_feeds = snapshot
            async with self._history_io_lock:
                if epoch != self._history_epoch or generation != self._history_generation:
                    return target <= self._history_persisted_seq
                if snap_id <= self._history_written_snapshot_id or seq <= self._history_persisted_seq:
                    return target <= self._history_persisted_seq
                write = asyncio.create_task(
                    self._split_layout.commit_mutations(generation, payload)
                    if self._split_layout.journal_enabled else
                    self._split_layout.save_history({}, generation, payload=payload))
                cancellation = None
                try:
                    await asyncio.shield(write)
                except asyncio.CancelledError as err:
                    cancellation = err
                    while not write.done():
                        try:
                            await asyncio.shield(write)
                        except asyncio.CancelledError:
                            continue
                    await write
                self._history_written_snapshot_id = snap_id
                self._history_flush_succeeded(seq, committed_feeds)
                self._history_flushes += 1
                self._history_last_flush_at = utcnow().isoformat(timespec="seconds")
                self._history_last_flush_ms = round((time.monotonic() - started) * 1000, 2)
                metrics = dict(self._split_layout.last_metrics)
                metrics["snapshot_ms"] += snapshot_ms
                self._persistence_timings.append({
                    "operation": f"history_flush_{reason}"[:80], "kind": "history",
                    "duration_ms": self._history_last_flush_ms, "history_written": True,
                    "phases": metrics, "recorded_at": self._history_last_flush_at})
                self._persistence_timings = self._persistence_timings[-50:]
                if cancellation is not None:
                    self._split_layout._head_cache().pop(generation, None)
                    raise cancellation
            return target <= self._history_persisted_seq
        except asyncio.CancelledError:
            raise
        except Exception:
            self._history_flush_failures += 1
            _LOGGER.exception("History flush failed: reason=%s; observations remain pending", reason)
            self._ensure_history_flush_runner()
            return False

    def schedule_save(
        self,
        *,
        emit_config_changed: bool = False,
        changed_domains: set[str] | list[str] | tuple[str, ...] | None = None,
        operation: str = "background_save",
        delay_seconds: float = 0.25,
        notification_feed_invalidations: set[str] | list[str] | tuple[str, ...] | None = None,
        new_history_generation: bool = False,
        include_history: bool = True,
        runtime_only: bool = False,
        runtime_config: bool = True,
    ) -> None:
        """Coalesce optional runtime/history persistence into one observed task.

        ``include_history=False`` marks a request that changed configuration
        only; it never causes a history write on its own.
        """
        loop = getattr(self._hass, "loop", None)
        if _called_off_running_loop(loop):
            # Save state belongs to the event loop. A caller on a worker thread
            # hands the request over instead of mutating it concurrently.
            loop.call_soon_threadsafe(
                lambda: self.schedule_save(
                    emit_config_changed=emit_config_changed,
                    changed_domains=changed_domains,
                    operation=operation,
                    delay_seconds=delay_seconds,
                    notification_feed_invalidations=notification_feed_invalidations,
                    new_history_generation=new_history_generation,
                    include_history=include_history,
                    runtime_only=runtime_only,
                    runtime_config=runtime_config,
                )
            )
            return
        if runtime_only and not emit_config_changed and not new_history_generation:
            self.mark_history_dirty(operation, config=runtime_config, feeds=notification_feed_invalidations)
            return
        wants_history = bool(include_history) and not bool(emit_config_changed)
        self._scheduled_save_requested = True
        self._scheduled_save_emit_event = (
            self._scheduled_save_emit_event or bool(emit_config_changed)
        )
        self._scheduled_save_history_requested = (
            self._scheduled_save_history_requested or wants_history
        )
        self._scheduled_save_new_history_generation = (
            self._scheduled_save_new_history_generation or bool(new_history_generation)
        )
        if (
            (wants_history or new_history_generation)
            and self._scheduled_save_history_requested_at is None
        ):
            self._scheduled_save_history_requested_at = time.monotonic()
        self._scheduled_save_domains.update(
            str(item) for item in (changed_domains or {"system"}) if str(item)
        )
        self._scheduled_save_feed_invalidations.update(
            str(feed)
            for feed in (notification_feed_invalidations or ())
            if str(feed) in {"activity", "notifications"}
        )
        self._scheduled_save_operation = str(operation or "background_save")
        if self._storage_shutting_down:
            return
        if self._scheduled_save_task and not self._scheduled_save_task.done():
            return
        self._scheduled_save_wakeup.clear()

        async def _runner() -> None:
            transient_failure_count = 0
            try:
                try:
                    await asyncio.wait_for(
                        self._scheduled_save_wakeup.wait(),
                        timeout=self._background_wait_seconds(
                            max(0.0, float(delay_seconds)), retry=False
                        ),
                    )
                except asyncio.TimeoutError:
                    pass
                while self._scheduled_save_requested:
                    self._scheduled_save_requested = False
                    emit_event = self._scheduled_save_emit_event
                    history_requested = self._scheduled_save_history_requested
                    new_history_generation = self._scheduled_save_new_history_generation
                    self._scheduled_save_history_in_flight = history_requested or new_history_generation
                    domains = set(self._scheduled_save_domains) or {"system"}
                    feed_invalidations = set(
                        self._scheduled_save_feed_invalidations
                    )
                    save_operation = self._scheduled_save_operation
                    self._scheduled_save_emit_event = False
                    self._scheduled_save_history_requested = False
                    self._scheduled_save_new_history_generation = False
                    self._scheduled_save_domains.clear()
                    self._scheduled_save_feed_invalidations.clear()

                    def retain_intent() -> None:
                        had_new_request = self._scheduled_save_requested
                        self._scheduled_save_requested = True
                        self._scheduled_save_emit_event |= emit_event
                        self._scheduled_save_history_requested |= history_requested
                        self._scheduled_save_new_history_generation |= new_history_generation
                        self._scheduled_save_domains.update(domains)
                        self._scheduled_save_feed_invalidations.update(feed_invalidations)
                        if not had_new_request:
                            self._scheduled_save_operation = save_operation

                    try:
                        await self.save(
                            emit_config_changed=emit_event,
                            changed_domains=domains,
                            operation=save_operation,
                            new_history_generation=new_history_generation,
                            include_history=history_requested or emit_event,
                        )
                        if new_history_generation and feed_invalidations:
                            self._hass.bus.async_fire("home_alarm_notification_history_invalidated", {"feeds": sorted(feed_invalidations)})
                        elif not new_history_generation and (history_requested or feed_invalidations):
                            self.mark_history_dirty(save_operation, feeds=feed_invalidations)
                        transient_failure_count = 0
                        self._scheduled_save_history_in_flight = False
                        if (
                            not self._scheduled_save_history_requested
                            and not self._scheduled_save_new_history_generation
                        ):
                            self._scheduled_save_history_requested_at = None
                    except UnsupportedStorageSchemaError:
                        retain_intent()
                        if self._storage_shutting_down:
                            _LOGGER.error(
                                "RUBISE pending background write could not be drained because canonical storage is invalid"
                            )
                            return
                        # Keep one coalesced desired write pending. The canonical
                        # circuit supplies the bounded retry delay; no caller or
                        # RF frame gets its own retry task.
                        retry_after = self.storage_write_health().get("next_retry_seconds", 5.0)
                        self._scheduled_save_wakeup.clear()
                        try:
                            await asyncio.wait_for(
                                self._scheduled_save_wakeup.wait(),
                                timeout=self._background_wait_seconds(
                                    max(0.25, float(retry_after or 5.0))
                                ),
                            )
                        except asyncio.TimeoutError:
                            pass
                        continue
                    except asyncio.CancelledError:
                        retain_intent()
                        raise
                    except Exception:
                        _LOGGER.exception(
                            "RUBISE optional background persistence failed: operation=%s",
                            save_operation,
                        )
                        # A transient Store.async_save failure must not silently
                        # strand the latest runtime/history state in memory. Merge
                        # the failed intent with any request that arrived while the
                        # write was awaiting I/O, then retry through this single
                        # coalesced worker.
                        retain_intent()
                        if self._storage_shutting_down:
                            return
                        transient_failure_count += 1
                        retry_index = min(
                            transient_failure_count - 1,
                            len(_STORAGE_WRITE_BACKOFF_SECONDS) - 1,
                        )
                        retry_after = _STORAGE_WRITE_BACKOFF_SECONDS[retry_index]
                        self._scheduled_save_wakeup.clear()
                        try:
                            await asyncio.wait_for(
                                self._scheduled_save_wakeup.wait(),
                                timeout=self._background_wait_seconds(retry_after),
                            )
                        except asyncio.TimeoutError:
                            pass
                        continue
            finally:
                self._scheduled_save_history_in_flight = False
                self._scheduled_save_task = None

        creator = getattr(self._hass, "async_create_task", None)
        runner_coro = _runner()
        try:
            self._scheduled_save_task = (
                creator(runner_coro) if callable(creator) else asyncio.create_task(runner_coro)
            )
        except Exception:
            close = getattr(runner_coro, "close", None)
            if callable(close):
                close()
            self._scheduled_save_task = None
            raise
        scheduled_task = self._scheduled_save_task

        def _retrieve_background_result(done_task: asyncio.Task) -> None:
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.debug(
                    "RUBISE background-save result retrieval failed",
                    exc_info=True,
                )
                return
            if error:
                _LOGGER.error(
                    "RUBISE background-save task failed unexpectedly: error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        scheduled_task.add_done_callback(_retrieve_background_result)

    def _background_wait_seconds(self, seconds: float, *, retry: bool = True) -> float:
        if not self._hass_stopping:
            return seconds
        return min(seconds, _STORAGE_SHUTDOWN_BACKOFF_SECONDS) if retry else 0.0

    def begin_hass_stop(self) -> None:
        """Flush pending writes now and keep retries short while HA stops."""
        self._hass_stopping = True
        self._split_layout.stop_merges()
        self._rf_runtime.stop_merges()
        self._scheduled_save_wakeup.set()
        self._history_flush_wakeup.set()

    async def async_shutdown(self) -> None:
        lock = getattr(self, "_shutdown_lock", None)
        if lock is None:
            self._shutdown_lock = lock = asyncio.Lock()
        async with lock:
            if getattr(self, "_shutdown_complete", False):
                if getattr(self, "_shutdown_error", None) is not None:
                    raise self._shutdown_error
                return
            await self._async_shutdown_owned()

    async def _async_shutdown_owned(self) -> None:
        """Drain the optional background-save owner before unload."""
        self._storage_shutting_down = True
        self._split_layout.stop_merges()
        self._rf_runtime.stop_merges()
        self._hass_stopping = True
        self._history_flush_wakeup.set()
        self._scheduled_save_wakeup.set()
        task = self._scheduled_save_task
        pending_cancellation: asyncio.CancelledError | None = None
        if task and not task.done():
            try:
                await asyncio.wait_for(asyncio.shield(task), timeout=10.0)
            except asyncio.TimeoutError:
                _LOGGER.error(
                    "RUBISE background persistence did not drain before shutdown; cancelling"
                )
                task.cancel()
                try:
                    await task
                except asyncio.CancelledError:
                    pass
            except asyncio.CancelledError as err:
                # The shield protects the writer from incidental caller
                # cancellation, so explicitly reclaim ownership before
                # propagating cancellation. Otherwise the old storage object
                # can write after a replacement integration has loaded.
                pending_cancellation = err
                if not task.done():
                    task.cancel()
                try:
                    await task
                except asyncio.CancelledError:
                    pass
        self._scheduled_save_history_in_flight = False
        self._scheduled_save_task = None
        projection_task = self._history_projection_task
        if projection_task and not projection_task.done():
            if pending_cancellation is not None:
                projection_task.cancel()
            try:
                await asyncio.wait_for(asyncio.shield(projection_task), timeout=10.0)
            except asyncio.TimeoutError:
                projection_task.cancel()
                try:
                    await projection_task
                except asyncio.CancelledError:
                    pass
            except asyncio.CancelledError as err:
                pending_cancellation = pending_cancellation or err
                if not projection_task.done():
                    projection_task.cancel()
                try:
                    await projection_task
                except asyncio.CancelledError:
                    pass
        self._history_projection_task = None
        history_task = self._history_flush_task
        if history_task and not history_task.done():
            if pending_cancellation is not None:
                history_task.cancel()
            try:
                await asyncio.wait_for(asyncio.shield(history_task), timeout=10.0)
            except (asyncio.TimeoutError, asyncio.CancelledError) as err:
                if isinstance(err, asyncio.CancelledError):
                    pending_cancellation = pending_cancellation or err
                history_task.cancel()
                try:
                    await history_task
                except asyncio.CancelledError:
                    pass
        async def final_writes() -> bool:
            # The journal can already be clean while a config-only save failed.
            # Retry that retained intent before draining history, without a merge.
            failures = 0
            config_error = None
            while self._scheduled_save_requested:
                self._scheduled_save_requested = False
                emit_event = self._scheduled_save_emit_event
                history_requested = self._scheduled_save_history_requested
                new_generation = self._scheduled_save_new_history_generation
                domains = set(self._scheduled_save_domains) or {"system"}
                feeds = set(self._scheduled_save_feed_invalidations)
                operation = self._scheduled_save_operation
                self._scheduled_save_emit_event = False
                self._scheduled_save_history_requested = False
                self._scheduled_save_new_history_generation = False
                self._scheduled_save_domains.clear()
                self._scheduled_save_feed_invalidations.clear()
                try:
                    await self.save(
                        emit_config_changed=emit_event, changed_domains=domains,
                        operation=operation, new_history_generation=new_generation,
                        include_history=history_requested or emit_event)
                except BaseException as err:
                    self._scheduled_save_requested = True
                    self._scheduled_save_emit_event |= emit_event
                    self._scheduled_save_history_requested |= history_requested
                    self._scheduled_save_new_history_generation |= new_generation
                    self._scheduled_save_domains.update(domains)
                    self._scheduled_save_feed_invalidations.update(feeds)
                    if not isinstance(err, Exception):
                        raise
                    failures += 1
                    if failures >= 2:
                        config_error = err
                        break
                    await asyncio.sleep(_STORAGE_SHUTDOWN_BACKOFF_SECONDS)
                    continue
                if new_generation and feeds:
                    self._hass.bus.async_fire("home_alarm_notification_history_invalidated", {"feeds": sorted(feeds)})
                elif history_requested or feeds:
                    self.mark_history_dirty(operation, feeds=feeds)
                self._scheduled_save_history_requested_at = None
            flushed = await self.flush_history("shutdown")
            if config_error is not None:
                raise config_error
            return flushed

        final_flush = asyncio.create_task(final_writes())
        final_error = None
        diagnostic_wait = True
        while True:
            try:
                if diagnostic_wait:
                    diagnostic_wait = False
                    done, _ = await asyncio.wait({final_flush}, timeout=10.0)
                    if not done:
                        _LOGGER.error("Final persistence did not drain within the shutdown diagnostic deadline; retaining ownership")
                flushed = await asyncio.shield(final_flush)
                break
            except asyncio.CancelledError as err:
                pending_cancellation = pending_cancellation or err
                if final_flush.cancelled():
                    final_error = RuntimeError("shutdown_final_write_cancelled")
                    flushed = False
                    _LOGGER.error("Final storage write was cancelled before shutdown completed")
                    break
            except Exception as err:
                final_error = err
                flushed = False
                _LOGGER.exception("Pending configuration could not be saved before shutdown")
                break
        if not flushed:
            _LOGGER.error("Pending storage writes could not be drained before shutdown")
            final_error = final_error or RuntimeError("shutdown_history_flush_failed")
        close_failed = False
        for owner, close in (("history", self._split_layout.shutdown_journals),
                             ("RF", self._rf_runtime.close)):
            while True:
                try:
                    await close()
                    break
                except asyncio.CancelledError as err:
                    # Each owner's close is retryable. Finish actual worker
                    # teardown before propagating cancellation to HA.
                    pending_cancellation = pending_cancellation or err
                except Exception as err:
                    close_failed = True
                    final_error = final_error or err
                    _LOGGER.exception("%s storage owner could not finish shutdown", owner)
                    break
        self._shutdown_error = final_error
        self._shutdown_complete = not close_failed
        if pending_cancellation is not None:
            raise pending_cancellation
        if final_error is not None:
            raise final_error

    def _ensure_activity_coalescing_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        if target is None:
            return default_activity_coalescing_config()
        normalized = normalize_activity_coalescing_config(target.get("activity_coalescing"))
        if target.get("activity_coalescing") != normalized:
            if target is self.data:
                self._touch_mobile_activity()
            target["activity_coalescing"] = normalized
        return target["activity_coalescing"]

    def get_activity_coalescing(self) -> dict:
        return self._ensure_activity_coalescing_schema(self.data)

    def _ensure_history_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        if target is None:
            return {
                "settings": copy.deepcopy(_DEFAULT_HISTORY_SETTINGS),
                "purge_recovery": {"snapshots": []},
                "maintenance": {},
            }
        history = target.setdefault("history", {})
        if not isinstance(history, dict):
            history = {}
            target["history"] = history

        settings = history.setdefault("settings", {})
        if not isinstance(settings, dict):
            settings = {}
            history["settings"] = settings
        for key, value in _DEFAULT_HISTORY_SETTINGS.items():
            settings.setdefault(key, copy.deepcopy(value))
        settings["flush_interval_seconds"] = _coerce_history_flush_interval(settings.get("flush_interval_seconds"))
        settings["merge_interval_minutes"] = _coerce_history_merge_interval(settings.get("merge_interval_minutes"))
        for key, fallback in (
            ("security_retention_days", -1),
            ("sensor_activity_retention_days", ACTIVITY_RETENTION_DAYS),
            ("activity_session_retention_days", ACTIVITY_RETENTION_DAYS),
            ("heatmap_retention_days", 180),
            ("recoverable_purge_days", _HISTORY_RECOVERY_DAYS),
        ):
            settings[key] = _coerce_history_retention_days(
                settings.get(key),
                fallback,
                allow_forever=(key == "security_retention_days"),
            )
        settings["default_view"] = (
            str(settings.get("default_view") or "grouped").strip().lower()
            if str(settings.get("default_view") or "").strip().lower() in {"grouped", "raw"}
            else "grouped"
        )
        settings["hide_archived_sensors_from_analytics"] = bool(settings.get("hide_archived_sensors_from_analytics", True))
        settings["hide_sensors_without_activity_in_range"] = bool(settings.get("hide_sensors_without_activity_in_range", True))
        settings["require_admin_pin_for_history_changes"] = _stored_boolean(
            settings,
            "require_admin_pin_for_history_changes",
            missing=True,
            invalid=True,
        )
        display = settings.setdefault("heatmap_display", {})
        if not isinstance(display, dict):
            display = {}
            settings["heatmap_display"] = display
        display_defaults = _DEFAULT_HISTORY_SETTINGS["heatmap_display"]
        display["show_all_analytics"] = bool(display.get("show_all_analytics", display_defaults["show_all_analytics"]))
        display["show_hidden"] = bool(display.get("show_hidden", display_defaults["show_hidden"]))
        hidden_ids = display.get("hidden_sensor_ids")
        if not isinstance(hidden_ids, list):
            hidden_ids = []
        display["hidden_sensor_ids"] = sorted({
            str(sensor_id).strip()
            for sensor_id in hidden_ids
            if str(sensor_id or "").strip()
        })
        analysis = settings.setdefault("heatmap_analysis", {})
        if not isinstance(analysis, dict):
            analysis = {}
            settings["heatmap_analysis"] = analysis
        defaults = _DEFAULT_HISTORY_SETTINGS["heatmap_analysis"]
        analysis["enabled"] = bool(analysis.get("enabled", defaults["enabled"]))
        analysis["weekend_weekday_split"] = bool(analysis.get("weekend_weekday_split", defaults["weekend_weekday_split"]))
        analysis["baseline_days"] = _coerce_history_days(analysis.get("baseline_days"), defaults["baseline_days"], minimum=1, maximum=365)
        analysis["minimum_events"] = _coerce_history_days(analysis.get("minimum_events"), defaults["minimum_events"], minimum=1, maximum=1000)

        recovery = history.setdefault("purge_recovery", {})
        if not isinstance(recovery, dict):
            recovery = {}
            history["purge_recovery"] = recovery
        snapshots = recovery.get("snapshots")
        if not isinstance(snapshots, list):
            snapshots = []
        recovery["snapshots"] = [
            item for item in snapshots
            if isinstance(item, dict) and item.get("id")
        ][-_HISTORY_RECOVERY_MAX_SNAPSHOTS:]

        maintenance = history.setdefault("maintenance", {})
        if not isinstance(maintenance, dict):
            maintenance = {}
            history["maintenance"] = maintenance
        maintenance.setdefault("last_purge", None)
        maintenance.setdefault("last_cleanup", None)
        maintenance.setdefault("last_restore", None)
        usage = maintenance.setdefault("purge_monthly_usage", {})
        if not isinstance(usage, dict):
            usage = {}
            maintenance["purge_monthly_usage"] = usage
        clean_usage = {}
        for month, count in usage.items():
            if not isinstance(month, str) or not re.match(r"^\d{4}-\d{2}$", month):
                continue
            try:
                clean_usage[str(month)] = max(0, int(count or 0))
            except (TypeError, ValueError):
                clean_usage[str(month)] = 0
        maintenance["purge_monthly_usage"] = clean_usage
        return history

    def get_history_settings(self) -> dict:
        return self._ensure_history_schema().setdefault("settings", {})

    def update_history_settings(self, patch: dict | None) -> dict:
        history = self._ensure_history_schema()
        settings = history.setdefault("settings", {})
        patch = patch if isinstance(patch, dict) else {}
        if "merge_interval_minutes" in patch:
            settings["merge_interval_minutes"] = _coerce_history_merge_interval(patch["merge_interval_minutes"])
        if "flush_interval_seconds" in patch:
            settings["flush_interval_seconds"] = _coerce_history_flush_interval(patch["flush_interval_seconds"])
        for key in (
            "security_retention_days",
            "sensor_activity_retention_days",
            "activity_session_retention_days",
            "heatmap_retention_days",
            "recoverable_purge_days",
        ):
            if key in patch:
                fallback = settings.get(key, _DEFAULT_HISTORY_SETTINGS.get(key, 30))
                settings[key] = _coerce_history_retention_days(
                    patch.get(key),
                    fallback,
                    allow_forever=(key == "security_retention_days"),
                )
        if "default_view" in patch:
            view = str(patch.get("default_view") or "").strip().lower()
            if view in {"grouped", "raw"}:
                settings["default_view"] = view
        for key in (
            "hide_archived_sensors_from_analytics",
            "hide_sensors_without_activity_in_range",
            "require_admin_pin_for_history_changes",
        ):
            if key in patch:
                settings[key] = bool(patch.get(key))
        display_patch = patch.get("heatmap_display")
        if isinstance(display_patch, dict):
            self.update_heatmap_display_options(display_patch)
        analysis_patch = patch.get("heatmap_analysis")
        if isinstance(analysis_patch, dict):
            analysis = settings.setdefault("heatmap_analysis", {})
            if "enabled" in analysis_patch:
                analysis["enabled"] = bool(analysis_patch.get("enabled"))
            if "weekend_weekday_split" in analysis_patch:
                analysis["weekend_weekday_split"] = bool(analysis_patch.get("weekend_weekday_split"))
            if "baseline_days" in analysis_patch:
                analysis["baseline_days"] = _coerce_history_days(
                    analysis_patch.get("baseline_days"),
                    analysis.get("baseline_days", 30),
                    minimum=1,
                    maximum=365,
                )
            if "minimum_events" in analysis_patch:
                analysis["minimum_events"] = _coerce_history_days(
                    analysis_patch.get("minimum_events"),
                    analysis.get("minimum_events", 3),
                    minimum=1,
                    maximum=1000,
                )
        return self._ensure_history_schema()

    def get_heatmap_display_settings(self) -> dict:
        settings = self._ensure_history_schema().setdefault("settings", {})
        return copy.deepcopy(settings.get("heatmap_display") or {})

    def update_heatmap_display_options(self, patch: dict | None) -> dict:
        history = self._ensure_history_schema()
        settings = history.setdefault("settings", {})
        display = settings.setdefault("heatmap_display", {})
        patch = patch if isinstance(patch, dict) else {}
        for key in ("show_all_analytics", "show_hidden"):
            if key in patch:
                display[key] = bool(patch.get(key))
        if "hidden_sensor_ids" in patch:
            hidden = patch.get("hidden_sensor_ids")
            if isinstance(hidden, list):
                display["hidden_sensor_ids"] = sorted({
                    str(sensor_id).strip()
                    for sensor_id in hidden
                    if str(sensor_id or "").strip()
                })
        return self.get_heatmap_display_settings()

    def hide_heatmap_sensor(self, sensor_id: str) -> dict:
        sid = str(sensor_id or "").strip()
        if not sid:
            raise ValueError("sensor_id_required")
        display = self.get_heatmap_display_settings()
        hidden = set(display.get("hidden_sensor_ids") or [])
        hidden.add(sid)
        return self.update_heatmap_display_options({"hidden_sensor_ids": sorted(hidden)})

    def unhide_heatmap_sensor(self, sensor_id: str) -> dict:
        sid = str(sensor_id or "").strip()
        if not sid:
            raise ValueError("sensor_id_required")
        display = self.get_heatmap_display_settings()
        hidden = set(display.get("hidden_sensor_ids") or [])
        hidden.discard(sid)
        return self.update_heatmap_display_options({"hidden_sensor_ids": sorted(hidden)})

    def _managed_sensor_entry(self, sensor_id: str) -> dict | None:
        manager = self.data.get("sensor_manager", {}) if isinstance(self.data, dict) else {}
        sensors = manager.get("sensors", {}) if isinstance(manager, dict) else {}
        entry = sensors.get(sensor_id) if isinstance(sensors, dict) else None
        return entry if isinstance(entry, dict) else None

    def heatmap_sensor_lifecycle_status(self, sensor_id: str, stats_entry: dict | None = None) -> str:
        sid = str(sensor_id or "").strip()
        if not sid:
            return "history_only"
        if self._managed_sensor_entry(sid):
            return "current"
        stats_entry = stats_entry if isinstance(stats_entry, dict) else (
            self.data.get("sensor_stats", {}).get(sid)
            if isinstance(self.data.get("sensor_stats"), dict)
            else None
        )
        if isinstance(stats_entry, dict):
            reason = str(stats_entry.get("anomaly_monitoring_disabled_reason") or "").strip()
            if reason in {"managed_sensor_deleted", "removed_from_heatmap"}:
                return "removed"
            return "analytics_only"
        return "history_only"

    def heatmap_hidden_sensor_rows(self) -> list[dict]:
        display = self.get_heatmap_display_settings()
        hidden_ids = display.get("hidden_sensor_ids") or []
        stats = self.data.get("sensor_stats", {}) if isinstance(self.data.get("sensor_stats"), dict) else {}
        rows = []
        for sid in hidden_ids:
            entry = stats.get(sid, {}) if isinstance(stats.get(sid), dict) else {}
            managed = self._managed_sensor_entry(sid) or {}
            rows.append({
                "sensor_id": sid,
                "sensor_name": entry.get("sensor_name") or managed.get("name") or sid,
                "sensor_type": entry.get("sensor_type") or managed.get("type") or managed.get("device_class") or "",
                "last_seen": entry.get("last_seen"),
                "lifecycle_status": self.heatmap_sensor_lifecycle_status(sid, entry),
                "hidden": True,
            })
        return rows

    def _history_payload(self) -> dict:
        return {
            key: copy.deepcopy(self.data.get(key, {} if key != "alarm_triggers" else []))
            for key in _HISTORY_LOG_KEYS
        }

    def _history_counts(self, payload: dict | None = None) -> dict:
        payload = payload if isinstance(payload, dict) else self.data
        activity = payload.get("activity_log", {}) if isinstance(payload.get("activity_log"), dict) else {}
        users = payload.get("user_activity_log", {}) if isinstance(payload.get("user_activity_log"), dict) else {}
        triggers = payload.get("alarm_triggers", []) if isinstance(payload.get("alarm_triggers"), list) else []
        stats = payload.get("sensor_stats", {}) if isinstance(payload.get("sensor_stats"), dict) else {}
        trigger_events = sum(len(item.get("events", []) or []) for item in triggers if isinstance(item, dict))
        visible_user_events = count_visible_user_activity(users)
        visible_timeline_events = count_visible_timeline_activity(users)
        diagnostic_events = count_internal_history_diagnostics(users)
        return {
            "activity_days": len(activity),
            "activity_events": sum(len(entries or []) for entries in activity.values()),
            "user_activity_days": len(users),
            "user_events": visible_user_events,
            "diagnostic_events": diagnostic_events,
            "alarm_triggers": len(triggers),
            "alarm_trigger_events": trigger_events,
            "sensor_stats": len(stats),
            "visible_events": (
                sum(len(entries or []) for entries in activity.values())
                + visible_timeline_events
                + len(triggers)
                + trigger_events
            ),
        }

    def _history_actor(self, actor: dict | None = None) -> dict:
        actor = actor if isinstance(actor, dict) else {}
        return {
            "user_id": actor.get("alarm_user_id") or actor.get("user_id"),
            "user_name": actor.get("alarm_user_name") or actor.get("user_name") or actor.get("ha_user_name"),
            "ha_user_id": actor.get("ha_user_id"),
            "ha_user_name": actor.get("ha_user_name"),
            "method": actor.get("method") or "ui",
        }

    def _append_history_marker(self, action: str, result: str, details: str, actor: dict | None = None, extra: dict | None = None) -> None:
        self._touch_mobile_activity()
        now = utcnow()
        day = now.date().isoformat()
        safe_actor = self._history_actor(actor)
        entry = {
            "ts": now.isoformat(timespec="milliseconds"),
            "user_id": safe_actor.get("user_id"),
            "user_name": safe_actor.get("user_name"),
            "action": action,
            "result": result,
            "details": details,
            "history_maintenance": True,
            "ha_user_id": safe_actor.get("ha_user_id"),
            "ha_user_name": safe_actor.get("ha_user_name"),
        }
        if extra:
            entry.update(extra)
        self.data.setdefault("user_activity_log", {}).setdefault(day, []).append(entry)
        self.record_history_rows(("user_activity_log", day))

    def _expire_history_recovery_snapshots(self) -> None:
        history = self._ensure_history_schema()
        recovery = history.setdefault("purge_recovery", {})
        now = utcnow()
        kept = []
        for snapshot in recovery.get("snapshots", []):
            created = _datetime_from_iso(snapshot.get("created_at"))
            expires = _datetime_from_iso(snapshot.get("expires_at"))
            if created:
                minimum_expires = created + timedelta(days=_HISTORY_RECOVERY_MIN_DAYS)
                if not expires or expires < minimum_expires:
                    expires = minimum_expires
                    snapshot["expires_at"] = expires.isoformat(timespec="seconds")
            if expires and expires < now:
                continue
            kept.append(snapshot)
        recovery["snapshots"] = kept[-_HISTORY_RECOVERY_MAX_SNAPSHOTS:]

    def _history_purge_quota(self) -> dict:
        history = self._ensure_history_schema()
        maintenance = history.setdefault("maintenance", {})
        usage = maintenance.setdefault("purge_monthly_usage", {})
        month = _history_month_key()
        used = max(0, int(usage.get(month, 0) or 0))
        remaining = max(0, _HISTORY_PURGE_LIMIT_PER_MONTH - used)
        return {
            "month": month,
            "limit": _HISTORY_PURGE_LIMIT_PER_MONTH,
            "used": used,
            "remaining": remaining,
            "blocked": remaining <= 0,
        }

    def _record_history_purge_use(self) -> dict:
        history = self._ensure_history_schema()
        maintenance = history.setdefault("maintenance", {})
        usage = maintenance.setdefault("purge_monthly_usage", {})
        month = _history_month_key()
        usage[month] = max(0, int(usage.get(month, 0) or 0)) + 1
        return self._history_purge_quota()

    def list_history_recovery_snapshots(self) -> list[dict]:
        self._expire_history_recovery_snapshots()
        snapshots = self._ensure_history_schema().setdefault("purge_recovery", {}).setdefault("snapshots", [])
        return [
            {
                "id": item.get("id"),
                "reason": item.get("reason"),
                "created_at": item.get("created_at"),
                "expires_at": item.get("expires_at"),
                "created_by": item.get("created_by"),
                "counts": item.get("counts", {}),
                "removed_counts": item.get("removed_counts", {}),
            }
            for item in snapshots
        ]

    def create_history_recovery_snapshot(
        self,
        reason: str,
        actor: dict | None = None,
        *,
        removed_counts: dict | None = None,
        data: dict | None = None,
    ) -> dict:
        self._expire_history_recovery_snapshots()
        history = self._ensure_history_schema()
        settings = history.setdefault("settings", {})
        retention_days = _coerce_history_retention_days(
            settings.get("recoverable_purge_days"),
            _HISTORY_RECOVERY_DAYS,
        )
        now = utcnow()
        payload = data if isinstance(data, dict) else self._history_payload()
        snapshot = {
            "id": f"hist_{uuid4().hex[:12]}",
            "reason": str(reason or "history_maintenance"),
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": (now + timedelta(days=retention_days)).isoformat(timespec="seconds"),
            "created_by": self._history_actor(actor),
            "counts": self._history_counts(payload),
            "removed_counts": removed_counts or {},
            "data": copy.deepcopy(payload),
        }
        snapshots = history.setdefault("purge_recovery", {}).setdefault("snapshots", [])
        snapshots.append(snapshot)
        history["purge_recovery"]["snapshots"] = snapshots[-_HISTORY_RECOVERY_MAX_SNAPSHOTS:]
        return {
            key: snapshot.get(key)
            for key in ("id", "reason", "created_at", "expires_at", "created_by", "counts", "removed_counts")
        }

    def _cleanup_scope_set(self, scopes) -> set[str]:
        if isinstance(scopes, str):
            scopes = [scopes]
        if scopes is None:
            scopes = ["sensor_activity", "heatmap_analytics"]
        if not isinstance(scopes, list):
            raise ValueError("history_cleanup_scope_required")
        result = {str(item or "").strip().lower() for item in scopes}
        result = {item for item in result if item in _HISTORY_CLEANUP_SCOPES}
        if "all" in result:
            return {"sensor_activity", "activity_sessions", "heatmap_analytics", "security_events"}
        if not result:
            raise ValueError("history_cleanup_scope_required")
        return result

    def preview_history_purge(self) -> dict:
        self._expire_history_recovery_snapshots()
        settings = self.get_history_settings()
        counts = self._history_counts()
        return {
            "counts": counts,
            "recoverable_days": settings.get("recoverable_purge_days", _HISTORY_RECOVERY_DAYS),
            "expires_at": (utcnow() + timedelta(days=settings.get("recoverable_purge_days", _HISTORY_RECOVERY_DAYS))).isoformat(timespec="seconds"),
            "snapshots": self.list_history_recovery_snapshots(),
            "purge_quota": self._history_purge_quota(),
        }

    @_durable_history_maintenance
    async def purge_visible_history(self, actor: dict | None = None) -> dict:
        self._touch_mobile_activity()
        before = self._history_counts()
        quota = self._history_purge_quota()
        if quota.get("blocked"):
            raise ValueError("history_purge_monthly_limit_reached")
        if before.get("visible_events", 0) <= 0:
            return {"ok": True, "snapshot": None, "before": before, "after": before, "purge_quota": quota}
        snapshot = self.create_history_recovery_snapshot("recoverable_purge", actor, removed_counts=before)
        self.data["activity_log"] = {}
        self.data["alarm_triggers"] = []
        self.data["user_activity_log"] = {}
        self.data["sensor_stats"] = {}
        self._initialize_history_list_lengths()
        self._append_history_marker(
            "history_purge_recoverable",
            "success",
            f"Snapshot {snapshot['id']} recoverable until {snapshot['expires_at']}",
            actor,
            {"snapshot_id": snapshot["id"], "recovery_expires_at": snapshot["expires_at"]},
        )
        history = self._ensure_history_schema()
        history.setdefault("maintenance", {})["last_purge"] = {
            "ts": utcnow().isoformat(timespec="seconds"),
            "snapshot_id": snapshot["id"],
            "counts": before,
        }
        quota = self._record_history_purge_use()
        await self.commit_history_mutation(changed_domains={"history"}, operation="history_purge")
        return {"ok": True, "snapshot": snapshot, "before": before, "after": self._history_counts(), "purge_quota": quota}

    def preview_history_cleanup(self, older_than_days=90, scopes=None) -> dict:
        days = _validate_history_cleanup_days(older_than_days, 90)
        cutoff = utcnow() - timedelta(days=days)
        scope_set = self._cleanup_scope_set(scopes)
        counts = {
            "activity_events": 0,
            "activity_sessions": 0,
            "heatmap_analytics": 0,
            "alarm_triggers": 0,
            "user_events": 0,
            "security_events": 0,
        }
        if "sensor_activity" in scope_set:
            for day, entries in (self.data.get("activity_log", {}) or {}).items():
                for entry in entries or []:
                    ts = _history_event_ts(entry, day)
                    if ts and ts < cutoff:
                        counts["activity_events"] += 1
        if "activity_sessions" in scope_set:
            counts["activity_sessions"] = 0
        if "heatmap_analytics" in scope_set:
            for entry in (self.data.get("sensor_stats", {}) or {}).values():
                ts = _history_event_ts(entry)
                if ts and ts < cutoff:
                    counts["heatmap_analytics"] += 1
        if "security_events" in scope_set:
            for trigger in self.data.get("alarm_triggers", []) or []:
                ts = _history_event_ts(trigger)
                if ts and ts < cutoff:
                    counts["alarm_triggers"] += 1
            for day, entries in (self.data.get("user_activity_log", {}) or {}).items():
                for entry in entries or []:
                    ts = _history_event_ts(entry, day)
                    if ts and ts < cutoff:
                        counts["user_events"] += 1
            counts["security_events"] = counts["alarm_triggers"] + counts["user_events"]
        total = counts["activity_events"] + counts["activity_sessions"] + counts["heatmap_analytics"] + counts["security_events"]
        current_visible = self._history_counts().get("visible_events", 0)
        return {
            "older_than_days": days,
            "cutoff": cutoff.isoformat(timespec="seconds"),
            "scopes": sorted(scope_set),
            "counts": counts,
            "total": total,
            "requires_security_confirmation": "security_events" in scope_set,
            "requires_full_confirmation": bool(current_visible > 0 and total >= current_visible),
        }

    @_durable_history_maintenance
    async def run_history_cleanup(
        self,
        older_than_days=90,
        scopes=None,
        actor: dict | None = None,
        *,
        confirm_security: bool = False,
        confirm_full_cleanup: bool = False,
    ) -> dict:
        self._touch_mobile_activity()
        preview = self.preview_history_cleanup(older_than_days, scopes)
        scope_set = set(preview["scopes"])
        if "security_events" in scope_set and not confirm_security:
            raise ValueError("security_cleanup_confirmation_required")
        if preview.get("requires_full_confirmation") and not bool(confirm_full_cleanup):
            raise ValueError("full_cleanup_confirmation_required")
        if preview["total"] <= 0:
            return {"ok": True, "preview": preview, "snapshot": None, "removed": preview["counts"]}

        snapshot = self.create_history_recovery_snapshot("cleanup", actor, removed_counts=preview["counts"])
        cutoff = _datetime_from_iso(preview["cutoff"]) or (utcnow() - timedelta(days=preview["older_than_days"]))

        if "sensor_activity" in scope_set:
            cleaned_activity = {}
            for day, entries in (self.data.get("activity_log", {}) or {}).items():
                kept = [
                    entry for entry in entries or []
                    if not ((_history_event_ts(entry, day) or cutoff) < cutoff)
                ]
                if kept:
                    cleaned_activity[day] = kept
            self.data["activity_log"] = cleaned_activity

        if "heatmap_analytics" in scope_set:
            self.data["sensor_stats"] = {
                sid: entry
                for sid, entry in (self.data.get("sensor_stats", {}) or {}).items()
                if not ((_history_event_ts(entry) or cutoff) < cutoff)
            }

        if "security_events" in scope_set:
            self.data["alarm_triggers"] = [
                trigger for trigger in self.data.get("alarm_triggers", []) or []
                if not ((_history_event_ts(trigger) or cutoff) < cutoff)
            ]
            cleaned_users = {}
            for day, entries in (self.data.get("user_activity_log", {}) or {}).items():
                kept = [
                    entry for entry in entries or []
                    if not ((_history_event_ts(entry, day) or cutoff) < cutoff)
                ]
                if kept:
                    cleaned_users[day] = kept
            self.data["user_activity_log"] = cleaned_users

        self._initialize_history_list_lengths()
        self._append_history_marker(
            "history_cleanup",
            "success",
            f"Cleaned history older than {preview['older_than_days']} days",
            actor,
            {"snapshot_id": snapshot["id"], "cleanup_scopes": sorted(scope_set), "removed_counts": preview["counts"]},
        )
        history = self._ensure_history_schema()
        history.setdefault("maintenance", {})["last_cleanup"] = {
            "ts": utcnow().isoformat(timespec="seconds"),
            "snapshot_id": snapshot["id"],
            "older_than_days": preview["older_than_days"],
            "scopes": sorted(scope_set),
            "removed_counts": preview["counts"],
        }
        await self.commit_history_mutation(changed_domains={"history"}, operation="history_cleanup")
        return {"ok": True, "preview": preview, "snapshot": snapshot, "removed": preview["counts"]}

    def _merge_history_payload(self, payload: dict) -> None:
        self._touch_mobile_activity()
        for key in ("activity_log", "user_activity_log"):
            current = self.data.setdefault(key, {})
            for day, entries in (payload.get(key, {}) or {}).items():
                target = current.setdefault(day, [])
                # The same event can really happen twice in one second, so
                # restore as many of each as the snapshot holds.
                present = Counter(_history_fingerprint(entry, day) for entry in target)
                for entry in entries or []:
                    fp = _history_fingerprint(entry, day)
                    if present[fp] > 0:
                        present[fp] -= 1
                    else:
                        target.append(copy.deepcopy(entry))
                target.sort(key=lambda item: str(item.get("ts") or ""))
        current_triggers = self.data.setdefault("alarm_triggers", [])
        present_triggers = Counter(_history_fingerprint(trigger) for trigger in current_triggers)
        for trigger in payload.get("alarm_triggers", []) or []:
            fp = _history_fingerprint(trigger)
            if present_triggers[fp] > 0:
                present_triggers[fp] -= 1
            else:
                current_triggers.append(copy.deepcopy(trigger))
        current_triggers.sort(key=lambda item: str(item.get("start") or ""))
        current_stats = self.data.setdefault("sensor_stats", {})
        for sensor_id, entry in (payload.get("sensor_stats", {}) or {}).items():
            current_stats[sensor_id] = _merge_sensor_stats(current_stats.get(sensor_id), entry)

    @_durable_history_maintenance
    async def restore_history_recovery_snapshot(self, snapshot_id: str, actor: dict | None = None, *, mode: str = "merge") -> dict:
        self._touch_mobile_activity()
        self._expire_history_recovery_snapshots()
        snapshots = self._ensure_history_schema().setdefault("purge_recovery", {}).setdefault("snapshots", [])
        snapshot = next((item for item in snapshots if item.get("id") == snapshot_id), None)
        if not snapshot:
            raise KeyError("snapshot_not_found")
        payload = copy.deepcopy(snapshot.get("data") or {})
        self._merge_history_payload(payload)
        self._initialize_history_list_lengths()
        self._append_history_marker(
            "history_restore",
            "success",
            f"Restored history snapshot {snapshot_id}",
            actor,
            {"snapshot_id": snapshot_id, "restore_mode": "merge"},
        )
        self._ensure_history_schema().setdefault("maintenance", {})["last_restore"] = {
            "ts": utcnow().isoformat(timespec="seconds"),
            "snapshot_id": snapshot_id,
            "mode": "merge",
        }
        await self.commit_history_mutation(changed_domains={"history"}, operation="history_recovery")
        return {"ok": True, "snapshots": self.list_history_recovery_snapshots(), "counts": self._history_counts()}

    def _ensure_setup_wizard_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        setup = target.setdefault("setup_wizard", {})
        if not isinstance(setup, dict):
            setup = {}
            target["setup_wizard"] = setup
        for key, value in _DEFAULT_SETUP_WIZARD.items():
            setup.setdefault(key, copy.deepcopy(value))
        for key in ("completed_steps", "skipped_steps"):
            value = setup.get(key)
            if not isinstance(value, list):
                setup[key] = []
            else:
                seen = set()
                cleaned = []
                for item in value:
                    step = str(item or "").strip()
                    if step and step not in seen:
                        cleaned.append(step)
                        seen.add(step)
                setup[key] = cleaned
        for key in ("readiness_snapshot", "notification_test", "action_test"):
            if setup.get(key) is not None and not isinstance(setup.get(key), dict):
                setup[key] = None
        reviewed_tabs = setup.get("reviewed_tabs")
        if not isinstance(reviewed_tabs, dict):
            setup["reviewed_tabs"] = {}
        else:
            setup["reviewed_tabs"] = {
                str(tab).strip(): str(ts).strip()
                for tab, ts in reviewed_tabs.items()
                if str(tab).strip() and str(ts).strip()
            }
        last_step = setup.get("last_step")
        setup["last_step"] = str(last_step).strip() if last_step else None
        return setup

    def get_setup_wizard(self) -> dict:
        return self._ensure_setup_wizard_schema()

    def _ensure_config_lock_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        cfg = target.setdefault("config_lock", {})
        if not isinstance(cfg, dict):
            cfg = {}
            target["config_lock"] = cfg
        for key, value in _DEFAULT_CONFIG_LOCK.items():
            cfg.setdefault(key, copy.deepcopy(value))
        # An explicitly malformed persisted lock flag must not disable a lock.
        # Missing legacy state retains the historical disabled default.
        cfg["enabled"] = _stored_boolean(
            cfg,
            "enabled",
            missing=False,
            invalid=True,
        )
        method = str(cfg.get("unlock_method") or "admin_pin_or_password").strip().lower()
        if method not in {"admin_pin", "password", "admin_pin_or_password"}:
            method = "admin_pin_or_password"
        cfg["unlock_method"] = method
        password_hash = cfg.get("password_hash")
        cfg["password_hash"] = password_hash if isinstance(password_hash, str) and password_hash else None
        for key in (
            "last_enabled_at",
            "last_disabled_at",
            "last_authorized_at",
            "last_authorized_action",
            "lockout_until",
        ):
            value = cfg.get(key)
            cfg[key] = str(value) if value not in (None, "") else None
        try:
            cfg["failed_attempts"] = max(0, int(cfg.get("failed_attempts") or 0))
        except (TypeError, ValueError):
            cfg["failed_attempts"] = 0
        return cfg

    def get_config_lock(self) -> dict:
        return self._ensure_config_lock_schema()

    def config_lock_password_set(self) -> bool:
        return bool(self.get_config_lock().get("password_hash"))

    def set_config_lock_password(self, password: str | None) -> None:
        cfg = self.get_config_lock()
        password = str(password or "")
        if len(password) > 256:
            raise ValueError("config_lock_password_too_long")
        cfg["password_hash"] = self.hash_new_pin(password) if password else None

    def verify_config_lock_password(self, password: str) -> bool:
        cfg = self.get_config_lock()
        password_hash = cfg.get("password_hash")
        if not password or not password_hash:
            return False
        return self._pin_matches(str(password), password_hash)

    def config_lock_has_enabled_admin_pin(self) -> bool:
        """Return whether Config Lock has a durable administrator PIN.

        Temporary administrators cannot be the only recovery authority because
        their access may be scheduled, expired, or revoked automatically.
        """
        return any(
            bool(user.get("pin_hash"))
            for user in self.data.get("users", [])
            if self.is_permanent_admin(user)
        )

    def _ensure_audit_log_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        audit = ensure_audit_log(target)
        for key, value in _DEFAULT_CONFIG_AUDIT_LOG.items():
            audit.setdefault(key, copy.deepcopy(value))
        prune_audit_log(target)
        return audit

    def get_config_audit_log(self) -> dict:
        return self._ensure_audit_log_schema()

    def append_config_audit(
        self,
        *,
        category: str,
        action: str = "updated",
        target_type: str | None = None,
        target_id: str | None = None,
        target_name: str | None = None,
        before=None,
        after=None,
        changes: list[dict] | None = None,
        actor: dict | None = None,
        metadata: dict | None = None,
        summary: str | None = None,
        force: bool = False,
    ) -> dict | None:
        entry = record_config_audit(
            self.data,
            category=category,
            action=action,
            target_type=target_type,
            target_id=target_id,
            target_name=target_name,
            before=before,
            after=after,
            changes=changes,
            actor=actor,
            metadata=metadata,
            summary=summary,
            force=force,
        )
        if entry:
            created_at = str(entry.get("created_at") or utcnow().isoformat())
            target = entry.get("target") if isinstance(entry.get("target"), dict) else {}
            event = {
                "event_id": str(entry.get("id") or ""),
                "day": created_at[:10],
                "entry": {
                    "ts": created_at,
                    "action": f"configuration_{str(entry.get('action') or 'updated')}",
                    "result": "success",
                    "details": str(entry.get("category") or "system")[:80],
                    "correlation_id": str(entry.get("id") or ""),
                    "source": "configuration_audit",
                    "target_id": str(target.get("id") or "")[:160] or None,
                },
            }
            outbox = self.data.setdefault("_history_projection_outbox", [])
            if isinstance(outbox, list):
                outbox.append(event)
                del outbox[:-2048]
        return entry

    def _queue_config_history_projection(self) -> None:
        """Project durable configuration activity without delaying its commit."""
        if self._storage_shutting_down or not isinstance(self.data, dict):
            return
        outbox = self.data.get("_history_projection_outbox")
        if not isinstance(outbox, list) or not outbox:
            return
        if self._history_projection_task and not self._history_projection_task.done():
            return

        async def worker() -> None:
            failures = 0
            while True:
                try:
                    async with self._config_transaction_lock:
                        async with self._persistence_lock:
                            pending = copy.deepcopy(self.data.get("_history_projection_outbox") or [])
                            if not pending:
                                return
                            existing_ids = {
                                str(item.get("correlation_id") or "")
                                for records in self.data.get("user_activity_log", {}).values()
                                if isinstance(records, list)
                                for item in records
                                if isinstance(item, dict)
                            }
                            for item in pending:
                                if not isinstance(item, dict):
                                    continue
                                event_id = str(item.get("event_id") or "")
                                entry = item.get("entry")
                                day = str(item.get("day") or "")
                                if not event_id or event_id in existing_ids or not isinstance(entry, dict) or len(day) != 10:
                                    continue
                                self._touch_mobile_activity()
                                self.data.setdefault("user_activity_log", {}).setdefault(day, []).append(copy.deepcopy(entry))
                                self.record_history_rows(("user_activity_log", day))
                                existing_ids.add(event_id)
                            self._prune_user_activity()
                            self.mark_history_dirty("config_history_projection", feeds={"activity"})
                    if not await self.flush_history("config_history_projection"):
                        raise OSError("config_history_projection_flush_failed")
                    async with self._config_transaction_lock:
                        async with self._persistence_lock:
                            projected_ids = {
                                str(item.get("event_id") or "")
                                for item in pending if isinstance(item, dict)
                            }
                            current = self.data.get("_history_projection_outbox")
                            if not isinstance(current, list):
                                return
                            remaining = [
                                item for item in current
                                if not isinstance(item, dict)
                                or str(item.get("event_id") or "") not in projected_ids
                            ]
                            if len(remaining) == len(current):
                                return
                            before = list(current)
                            current[:] = remaining
                            try:
                                await self._save_system_restore_state_locked(
                                    include_history=False, operation="config_history_projection_clear")
                            except BaseException:
                                current[:] = before
                                self.data["_history_projection_outbox"] = current
                                raise
                    failures = 0
                    # A config save can enqueue another audit while the journal
                    # commit is in flight. Drain it through this same owner.
                except asyncio.CancelledError:
                    raise
                except Exception:
                    _LOGGER.exception(
                        "Configuration history projection failed; durable outbox retained"
                    )
                    if self._storage_shutting_down:
                        return
                    retry = _STORAGE_WRITE_BACKOFF_SECONDS[
                        min(failures, len(_STORAGE_WRITE_BACKOFF_SECONDS) - 1)]
                    failures += 1
                    await asyncio.sleep(self._background_wait_seconds(retry))

        creator = getattr(self._hass, "async_create_task", None)
        coro = worker()
        self._history_projection_task = (
            creator(coro) if callable(creator) else asyncio.create_task(coro)
        )

    async def log_config_audit(self, **kwargs) -> dict | None:
        entry = self.append_config_audit(**kwargs)
        if entry:
            # The entry and its projection outbox row are configuration; the
            # projection worker writes the history side.
            await self.save(emit_config_changed=False, include_history=False)
        return entry

    def update_config_audit_settings(self, patch: dict, *, actor: dict | None = None) -> dict | None:
        return update_audit_settings(self.data, patch, actor=actor)

    def purge_config_audit(self, *, older_than_days: int | None = None, actor: dict | None = None) -> tuple[int, dict | None]:
        return purge_audit_entries(self.data, older_than_days=older_than_days, actor=actor)

    def _ensure_device_capability_registry_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        registry = ensure_device_capability_registry(target)
        sync_legacy_action_targets(target)
        return registry

    def get_device_capability_registry(self) -> dict:
        return self._ensure_device_capability_registry_schema()

    def get_registered_action_targets(self) -> list[dict]:
        self._ensure_device_capability_registry_schema()
        return registered_targets_list(self.data)

    def upsert_registered_action_target(self, payload: dict, *, target_id: str | None = None) -> dict:
        if not isinstance(payload, dict):
            raise ValueError("target_payload_must_be_object")
        for field in ("enabled", "auto_added"):
            if field in payload and not isinstance(payload.get(field), bool):
                raise ValueError(f"{field}_must_be_boolean")
        for field in ("default_parameters", "params"):
            if (
                field in payload
                and payload.get(field) is not None
                and not isinstance(payload.get(field), dict)
            ):
                raise ValueError("default_parameters_must_be_object")
        registry = self._ensure_device_capability_registry_schema()
        normalized = normalize_registered_target(payload, target_id=target_id)
        if not normalized.get("entity_id"):
            raise ValueError("entity_id_required")
        if resource_is_suppressed(
            self.data,
            "action_target",
            resource_id=str(normalized.get("id") or ""),
            source_identity=str(normalized.get("entity_id") or ""),
        ):
            raise ValueError("lifecycle_resource_suppressed_forget_required")
        registry.setdefault("registered_targets", {})[normalized["id"]] = normalized
        sync_legacy_action_targets(self.data)
        return normalized

    def delete_registered_action_target(self, target_id: str) -> dict:
        registry = self._ensure_device_capability_registry_schema()
        targets = registry.setdefault("registered_targets", {})
        removed = targets.pop(str(target_id), None)
        if not removed:
            raise KeyError("target_not_found")
        sensor_manager = self.data.setdefault("sensor_manager", {})
        sensor_manager["action_targets"] = [
            item for item in sensor_manager.get("action_targets", [])
            if not (isinstance(item, dict) and (item.get("id") == target_id or item.get("entity_id") == removed.get("entity_id")))
        ]
        sync_legacy_action_targets(self.data)
        return removed

    def update_registered_action_target_test(self, target_id: str, result: dict) -> dict:
        registry = self._ensure_device_capability_registry_schema()
        targets = registry.setdefault("registered_targets", {})
        target = targets.get(str(target_id))
        if not isinstance(target, dict):
            raise KeyError("target_not_found")
        target["last_tested_at"] = result.get("tested_at")
        target["last_test_result"] = {
            "ok": bool(result.get("ok")),
            "result": result.get("result"),
            "errors": list(result.get("errors") or []),
            "warnings": list(result.get("warnings") or []),
        }
        sync_legacy_action_targets(self.data)
        return target

    def _ensure_panel_sync_state(self) -> dict:
        if not isinstance(self.data, dict):
            return _normalize_panel_sync_state(None)
        normalized = _normalize_panel_sync_state(self.data.get("_panel_sync"))
        self.data["_panel_sync"] = normalized
        return normalized

    def get_panel_sync_state(self) -> dict:
        """Return a safe copy of the current panel synchronization revision."""
        return copy.deepcopy(self._ensure_panel_sync_state())

    def _advance_panel_sync_state(
        self,
        *,
        changed_domains: set[str] | list[str] | tuple[str, ...] | None,
        source: str,
        operation_id: str | None,
    ) -> dict:
        sync = self._ensure_panel_sync_state()
        domains = {str(item) for item in (changed_domains or {"system"}) if str(item)}
        if "all" in domains:
            domains = set(_PANEL_SYNC_DOMAINS)
        domains &= set(_PANEL_SYNC_DOMAINS)
        if not domains:
            domains = {"system"}
        sync["revision"] = int(sync.get("revision", 0)) + 1
        domain_revisions = sync.setdefault("domain_revisions", {})
        for domain in domains:
            domain_revisions[domain] = int(domain_revisions.get(domain, 0)) + 1
        sync["updated_at"] = utcnow().isoformat(timespec="milliseconds")
        sync["source"] = str(source or "storage")
        sync["operation_id"] = str(operation_id or "")
        return {
            "revision": sync["revision"],
            "domains": sorted(domains),
            "domain_revisions": copy.deepcopy(domain_revisions),
            "updated_at": sync["updated_at"],
            "source": sync["source"],
            "operation_id": sync["operation_id"],
        }
    async def save(
        self,
        *,
        emit_event: bool | None = None,
        emit_config_changed: bool | None = None,
        changed_domains: set[str] | list[str] | tuple[str, ...] | None = None,
        change_source: str = "storage_save",
        operation_id: str | None = None,
        operation: str | None = None,
        new_history_generation: bool = False,
        include_history: bool = True,
        durable_history: bool = False,
    ) -> dict | None:
        specialized_operation = current_specialized_operation()
        if specialized_operation:
            if operation_id is None:
                operation_id = specialized_operation.get("operation_id")
            if change_source == "storage_save":
                change_source = "specialized_panel_api"
        if emit_config_changed is None:
            emit_config_changed = bool(emit_event) if emit_event is not None else False
        domains = {str(item) for item in (changed_domains or {"system"}) if str(item)}
        if self._system_restore_active:
            if emit_config_changed:
                raise RuntimeError("configuration_write_during_system_restore")
            self._system_restore_pending_history = (
                self._system_restore_pending_history or include_history
            )
            self._system_restore_pending_save = True
            self._system_restore_pending_event = (
                self._system_restore_pending_event or bool(emit_config_changed)
            )
            self._system_restore_pending_domains.update(domains)
            self._system_restore_pending_source = str(change_source or "system_restore")
            self._system_restore_pending_operation_id = str(operation_id or "")
            if include_history or durable_history:
                self.mark_history_dirty(operation or "restore_runtime", config=True)
            if durable_history:
                raise RuntimeError("durable_history_during_system_restore")
            if not include_history:
                # Security reservations and replay claims must not execute an
                # action on the strength of a write that was only queued.
                raise RuntimeError("configuration_persistence_deferred_during_system_restore")
            return None
        result = await self._save_system_restore_state(
            emit_config_changed=bool(emit_config_changed),
            changed_domains=domains,
            change_source=change_source,
            operation_id=operation_id,
            operation=operation,
            new_history_generation=new_history_generation,
            include_history=include_history,
        )
        if durable_history:
            self.mark_history_dirty(operation or "durable_history")
            if not await self.flush_history(operation or "durable_history"):
                raise RuntimeError("durable_history_flush_failed")
        return result

    async def _save_system_restore_state(
        self,
        *,
        emit_config_changed: bool = False,
        changed_domains: set[str] | list[str] | tuple[str, ...] | None = None,
        change_source: str = "storage_save",
        operation_id: str | None = None,
        operation: str | None = None,
        new_history_generation: bool = False,
        include_history: bool = True,
    ) -> dict | None:
        """Persist current state and publish one revisioned config event."""
        # Runtime/history writers wait for the configuration transaction. This
        # prevents them from persisting an in-memory candidate before its
        # configuration operation is committed or rolled back.
        if (
            current_specialized_operation() is None
            and not current_config_transaction(self)
        ):
            async with self._config_transaction_lock:
                async with self._persistence_lock:
                    return await self._save_system_restore_state_locked(
                        emit_config_changed=emit_config_changed,
                        changed_domains=changed_domains,
                        change_source=change_source,
                        operation_id=operation_id,
                        operation=operation,
                        new_history_generation=new_history_generation,
                        include_history=include_history,
                    )
        async with self._persistence_lock:
            return await self._save_system_restore_state_locked(
                emit_config_changed=emit_config_changed,
                changed_domains=changed_domains,
                change_source=change_source,
                operation_id=operation_id,
                operation=operation,
                new_history_generation=new_history_generation,
                include_history=include_history,
            )

    async def commit_history_mutation(
        self,
        *,
        changed_domains,
        operation: str,
        operation_id: str | None = None,
    ) -> dict | None:
        """Durably publish a history mutation through a fresh generation."""
        self._initialize_history_list_lengths()
        return await self._save_system_restore_state(
            emit_config_changed=True,
            changed_domains=changed_domains,
            change_source="history_mutation",
            operation_id=operation_id,
            operation=operation,
            new_history_generation=True,
        )

    async def _save_system_restore_state_locked(
        self, *, new_history_generation: bool = False, **kwargs
    ) -> dict | None:
        if getattr(self, "_shutdown_complete", False):
            raise RuntimeError("storage_unloaded")
        if getattr(self._split_layout, "_activation_unresolved", False):
            raise RuntimeError("history_activation_unresolved")
        self._split_layout.persistence_priority(True)
        rf_runtime = getattr(self, "_rf_runtime", None)
        if rf_runtime is not None:
            rf_runtime.persistence_priority(True)
        try:
            if not new_history_generation:
                return await self._save_system_restore_state_locked_impl(**kwargs)
            async with self._history_io_lock:
                self._history_epoch += 1
                return await self._save_system_restore_state_locked_impl(
                    new_history_generation=True, **kwargs)
        finally:
            self._split_layout.persistence_priority(False)
            if rf_runtime is not None:
                rf_runtime.persistence_priority(False)

    async def _save_system_restore_state_locked_impl(
        self,
        *,
        emit_config_changed: bool = False,
        changed_domains: set[str] | list[str] | tuple[str, ...] | None = None,
        change_source: str = "storage_save",
        operation_id: str | None = None,
        operation: str | None = None,
        new_history_generation: bool = False,
        include_history: bool = True,
    ) -> dict | None:
        """Persist one validated snapshot while holding the write lock."""
        operation_name = str(operation or change_source or "storage_save")
        save_started = time.monotonic()
        previous_sync = copy.deepcopy(self.data.get("_panel_sync")) if isinstance(self.data, dict) else None
        previous_layout_present = (
            isinstance(self.data, dict) and "_storage_layout" in self.data
        )
        previous_layout = (
            copy.deepcopy(self.data.get("_storage_layout"))
            if previous_layout_present
            else None
        )
        previous_rf_metadata = copy.deepcopy(self.data.get("_rf_storage"))
        rf_generation_started = False
        previous_generation = str(
            (self.data.get("_storage_layout") or {}).get("history_generation")
            or self._history_generation
        )
        generation = (
            secrets.token_hex(16)
            if new_history_generation
            else previous_generation
        )
        wrote_history = new_history_generation
        history_seq = self._history_dirty_seq
        if wrote_history:
            self._history_last_capture_seq = history_seq
        if include_history and not emit_config_changed and current_specialized_operation() is None and not wrote_history:
            self.mark_history_dirty(operation_name, config=True)
        config_seq = self._history_config_seq
        event_payload = None
        pending_cancellation: asyncio.CancelledError | None = None
        phase_timings: dict[str, float] = {
            "snapshot_ms": 0.0, "checksum_ms": 0.0, "readback_ms": 0.0, "head_ms": 0.0}
        config_projection = None
        activation_started = False
        if emit_config_changed:
            event_payload = self._advance_panel_sync_state(
                changed_domains=changed_domains,
                source=change_source,
                operation_id=operation_id,
            )
        try:
            if self._canonical_live_storage_loaded:
                if (
                    self._write_circuit_open_until > time.monotonic()
                    and not emit_config_changed
                ):
                    raise self._suppress_write_attempt(operation=operation_name)
                if wrote_history:
                    validation_input = self.data
                else:
                    # Validation only checks the shape of history roots, so a
                    # config-only save validates the projection with empty
                    # placeholders and never copies history rows.
                    snapshot_started = time.perf_counter()
                    config_projection = configuration_payload(self.data, generation)
                    phase_timings["snapshot_ms"] += (time.perf_counter() - snapshot_started) * 1000
                    validation_input = overlay_history_shapes(
                        config_projection,
                        history_validation_payload(self.data),
                    )
                    # The projection stamps its on-disk schema; validation
                    # must still reject a missing or invalid live marker.
                    if "schema_version" in self.data:
                        validation_input["schema_version"] = self.data["schema_version"]
                    else:
                        validation_input.pop("schema_version", None)
                validate_started = time.perf_counter()
                normalized, normalized_paths, report = prepare_live_storage(
                    validation_input,
                )
                self._touch_mobile_activity()
                if normalized_paths:
                    # Preserve the canonical root and nested mapping identities
                    # held by long-lived managers while applying normalized
                    # defaults before persistence.
                    if wrote_history:
                        restore_mapping_in_place(self.data, normalized)
                    else:
                        # Normalization repaired the candidate; rebuild the
                        # compact projection once from the repaired tree.
                        live_history = history_payload(self.data)
                        config_projection = configuration_payload(
                            normalized, generation
                        )
                        pending_retirement = {
                            key: self.data[key] for key in ("armed_modes_policy", "delays")
                            if key in self.data and key not in config_projection
                        }
                        from .rf_storage import preserve_rf_runtime
                        with preserve_rf_runtime(self.data):
                            restore_mapping_in_place(self.data, config_projection)
                        self.data.update(pending_retirement)
                        apply_history_payload(self.data, live_history)
                self._canonical_defaults_applied = list(dict.fromkeys(
                    [*self._canonical_defaults_applied, *normalized_paths]
                ))
                self._storage_validation_report = report
                phase_timings["validate_ms"] = round(
                    (time.perf_counter() - validate_started) * 1000, 2
                )
                if not report.valid:
                    raise self._record_write_validation_failure(
                        report,
                        operation=operation_name,
                    )
            if not generation:
                raise UnsupportedStorageSchemaError(
                    "RUBISE split storage history generation is missing."
                )
            self.data["_storage_layout"] = {
                "version": self._split_layout.layout_version,
                "history_schema_version": 1,
                "history_generation": generation,
            }
            if wrote_history:
                history_started = time.monotonic()
                if new_history_generation:
                    await self._split_layout.queue_generation_cleanup(
                        previous_generation,
                        generation,
                    )
                    activation_started = self._split_layout.layout_version in {3, 4}
                    if activation_started:
                        await self._split_layout.prepare_activation(generation)
                    if getattr(self, "_rf_runtime", None) is not None and self._rf_runtime.enabled and (
                            self._system_restore_active or self._rf_runtime.restore_requested):
                        rf_generation_started = True
                        await self._rf_runtime.prepare_generation(self.data)
                history_task = asyncio.create_task(self._split_layout.save_history(self.data, generation))
                try:
                    await asyncio.shield(history_task)
                except asyncio.CancelledError:
                    while not history_task.done():
                        try:
                            await asyncio.shield(history_task)
                        except asyncio.CancelledError:
                            continue
                    try:
                        await history_task
                    finally:
                        self._split_layout._head_cache().pop(generation, None)
                    raise
                phase_timings["history_ms"] = round(
                    (time.monotonic() - history_started) * 1000, 2
                )
                phase_timings.update(self._split_layout.last_metrics)
            # Store receives an immutable compact projection. Mutations that
            # arrive while I/O is pending cannot change the bytes being saved.
            # Reuse the earlier projection when normalization left config intact.
            if wrote_history or config_projection is None:
                snapshot_started = time.perf_counter()
                snapshot = configuration_payload(self.data, generation)
                phase_timings["snapshot_ms"] += (time.perf_counter() - snapshot_started) * 1000
            else:
                snapshot = config_projection
            store_started = time.perf_counter()
            if emit_config_changed:
                save_task = asyncio.create_task(self._store.async_save(snapshot))
                try:
                    await asyncio.shield(save_task)
                except asyncio.CancelledError as err:
                    # Once an acknowledged configuration Store write starts,
                    # cancellation must not make its receipt outcome unknown.
                    pending_cancellation = err
                    while not save_task.done():
                        try:
                            await asyncio.shield(save_task)
                        except asyncio.CancelledError:
                            continue
                    await save_task
            else:
                # Runtime batching remains owned and cancellable by shutdown.
                await self._store.async_save(snapshot)
            phase_timings["store_ms"] = round(
                (time.perf_counter() - store_started) * 1000, 2
            )
            if activation_started:
                if await self._store.async_load() != snapshot:
                    raise ValueError("history_activation_configuration_verification_failed")
                await self._split_layout.commit_activation(generation)
        except BaseException:
            if isinstance(self.data, dict):
                if previous_sync is None:
                    self.data.pop("_panel_sync", None)
                else:
                    self.data["_panel_sync"] = previous_sync
                if previous_layout_present:
                    self.data["_storage_layout"] = previous_layout
                else:
                    self.data.pop("_storage_layout", None)
            if activation_started:
                rollback = asyncio.create_task(self._split_layout.rollback_activation(generation))
                while not rollback.done():
                    try:
                        await asyncio.shield(rollback)
                    except asyncio.CancelledError:
                        continue
                await rollback
            if rf_generation_started:
                await self._rf_runtime.discard_generation()
                if previous_rf_metadata is not None:
                    self.data["_rf_storage"] = previous_rf_metadata
            raise
        if rf_generation_started:
            await self._rf_runtime.commit_generation()
            self._rf_runtime.restore_requested = False
        self._history_generation = generation
        for retired_key in ("armed_modes_policy", "delays"):
            if retired_key not in snapshot:
                self.data.pop(retired_key, None)
        self._apply_history_persistence_settings(snapshot.get("history", {}).get("settings"))
        if self._history_config_seq <= config_seq:
            self._history_config_seq = 0
        if new_history_generation:
            self._split_layout.mutations.committed(
                getattr(self._split_layout, "_last_snapshot_mutation_sequence", 0))
            self._initialize_history_list_lengths()
            self._split_layout.activate_generation(generation)
            self._history_flush_succeeded(history_seq)
            if activation_started:
                await self._split_layout.clear_activation()
            try:
                if not self._system_restore_active:
                    await self._split_layout.cleanup_pending_generations(generation)
            except Exception:
                _LOGGER.warning(
                    "Superseded history cleanup remains pending",
                    exc_info=True,
                )
        self._reset_write_circuit()
        self._persistence_timings.append({
            "operation": operation_name[:80],
            "kind": "runtime_and_history" if wrote_history else "configuration",
            "duration_ms": round((time.monotonic() - save_started) * 1000, 2),
            "history_written": wrote_history,
            "phases": phase_timings,
            "recorded_at": utcnow().isoformat(timespec="seconds"),
        })
        self._persistence_timings = self._persistence_timings[-50:]
        if event_payload is not None:
            self._hass.bus.async_fire("home_alarm_config_changed", event_payload)
        self._queue_config_history_projection()
        refresh_weak_pins = getattr(self, "refresh_weak_pin_hash_issue", None)
        if callable(refresh_weak_pins):
            refresh_weak_pins()
        if pending_cancellation is not None:
            raise pending_cancellation
        return copy.deepcopy(event_payload)

    def weak_pin_hash_holders(self) -> list[str]:
        """Names of PINs still stored in a pre-PBKDF2-v2 format.

        Unsalted SHA-256 and the old 100,000-round format are quick to crack
        for a 4 to 10 digit PIN if storage ever leaks. They cannot be upgraded
        without the PIN itself, so each upgrades the next time it is used.
        """
        def weak(stored) -> bool:
            return bool(stored) and isinstance(stored, str) and not stored.startswith("pbkdf2_sha256$")

        holders = [
            str(user.get("name") or user.get("id") or "user")
            for user in self.data.get("users", []) or []
            if isinstance(user, dict) and weak(user.get("pin_hash"))
        ]
        security = self.data.get("security") if isinstance(self.data.get("security"), dict) else {}
        sos = security.get("sos") if isinstance(security.get("sos"), dict) else {}
        control = sos.get("incident_control_pin") if isinstance(sos.get("incident_control_pin"), dict) else {}
        for label, stored in (
            ("Duress PIN", sos.get("duress_pin_hash")),
            ("SOS PIN", sos.get("sos_pin_hash")),
            ("SOS incident control PIN", control.get("pin_hash") or sos.get("ack_clear_pin_hash")),
        ):
            if weak(stored):
                holders.append(label)
        return holders

    def refresh_weak_pin_hash_issue(self) -> None:
        """Raise or clear the Repairs warning for PINs in an old hash format."""
        try:
            holders = self.weak_pin_hash_holders()
        except Exception:  # noqa: BLE001 - a diagnostic must never break a save
            return
        if holders == getattr(self, "_weak_pin_hash_issue_state", None):
            return
        self._weak_pin_hash_issue_state = holders
        try:
            from homeassistant.helpers import issue_registry as ir

            if not holders:
                ir.async_delete_issue(self._hass, "home_alarm", "legacy_pin_hashes")
            else:
                ir.async_create_issue(
                    self._hass, "home_alarm", "legacy_pin_hashes",
                    is_fixable=False,
                    severity=ir.IssueSeverity.WARNING,
                    translation_key="legacy_pin_hashes",
                    translation_placeholders={
                        "holders": ", ".join(holders),
                    },
                )
        except Exception:  # noqa: BLE001 - runs after every save; never fail one
            self._weak_pin_hash_issue_state = None
            _LOGGER.debug("Home Assistant repair registry is unavailable", exc_info=True)

    async def remove_storage_migration_recovery(self) -> bool:
        """Remove the retained exact migration source after verification."""
        async with storage_config_transaction(self):
            async with self._persistence_lock:
                async with self._history_io_lock:
                    self._history_epoch += 1
                    return await self._split_layout.remove_recovery()

    async def remove_superseded_history_generation(self, generation: str) -> bool:
        """Remove a non-active restore generation after journal completion."""
        async def remove():
            async with self._persistence_lock:
                async with self._history_io_lock:
                    self._history_epoch += 1
                    return await self._split_layout.remove_generation(generation)
        if current_config_transaction(self) or current_specialized_operation() is not None:
            return await remove()
        async with self._config_transaction_lock:
            return await remove()

    def begin_system_restore(self) -> None:
        """Pause ordinary persistence while a restore transaction is active."""
        self._touch_mobile_activity()
        self._system_restore_active = True
        self._history_epoch += 1
        self._history_flush_wakeup.set()
        self._system_restore_pending_save = False
        self._system_restore_pending_event = False
        self._system_restore_pending_history = False
        self._system_restore_pending_domains = {"all"}
        self._system_restore_pending_source = "system_restore"
        self._system_restore_pending_operation_id = ""

    async def end_system_restore(self, *, flush_pending: bool = False) -> None:
        """Resume persistence and optionally flush one coalesced background save."""
        self._touch_mobile_activity()
        pending = self._system_restore_pending_save
        emit_event = self._system_restore_pending_event
        history_requested = self._system_restore_pending_history
        domains = self._system_restore_pending_domains or {"all"}
        source = self._system_restore_pending_source
        operation_id = self._system_restore_pending_operation_id
        self._system_restore_active = False
        self._system_restore_pending_save = False
        self._system_restore_pending_event = False
        self._system_restore_pending_history = False
        self._system_restore_pending_domains = set()
        self._system_restore_pending_source = "system_restore"
        self._system_restore_pending_operation_id = ""
        if flush_pending and pending:
            try:
                await self._save_system_restore_state(
                    emit_config_changed=emit_event,
                    changed_domains=domains,
                    change_source=source,
                    operation_id=operation_id,
                    include_history=history_requested,
                )
            except BaseException:
                self.schedule_save(
                    emit_config_changed=emit_event,
                    changed_domains=domains,
                    include_history=history_requested,
                    operation="system_restore_persistence_retry",
                    delay_seconds=0.0,
                )
                raise
        self._history_flush_wakeup.set()
        if flush_pending and not await self.flush_history("post_restore"):
            raise RuntimeError("post_restore_history_flush_failed")
        if flush_pending and not await self.flush_rf_runtime("post_restore"):
            raise RuntimeError("post_restore_rf_flush_failed")
        try:
            await self._rf_runtime.cleanup_generations()
        except Exception:
            self._rf_runtime.metrics["cleanup_backlog"] = max(1, self._rf_runtime.metrics["cleanup_backlog"])
            _LOGGER.warning("RF generation cleanup will be retried", exc_info=True)
    def prune_sensor_alert_recent_alerts(self, now=None) -> dict:
        return prune_sensor_alert_recent_alerts(self.data, now=now)

    def clear_sensor_alert_recent_alerts(self) -> dict:
        sa = (
            self.data
            .setdefault("notifications", {})
            .setdefault("sensor_alerts", {})
        )
        runtime = sa.setdefault("runtime", {})
        if not isinstance(runtime, dict):
            runtime = {}
            sa["runtime"] = runtime
        removed = len(runtime.get("recent_alerts", [])) if isinstance(runtime.get("recent_alerts"), list) else 0
        runtime["recent_alerts"] = []
        normalize_sensor_alert_recent_settings(sa.setdefault("settings", {}))
        return {"removed": removed, "recent_alerts": []}

    # ─────────────────────────────────────────────
    # ESPHome YAML Builder schema
    # ─────────────────────────────────────────────

    def _ensure_esphome_builder_schema(self, data: dict | None = None) -> dict:
        """Ensure the additive panel-only ESPHome builder schema exists."""
        target = data if data is not None else self.data
        builder = target.setdefault("esphome_builder", {})
        if not isinstance(builder.get("modules"), list):
            builder["modules"] = []
        else:
            builder.setdefault("modules", [])
        if not isinstance(builder.get("archived_modules"), list):
            builder["archived_modules"] = []

        # Relay firmware v3 can prove only the integrated RUBISE ingress route.
        # Preserve legacy standalone definitions verbatim for recovery, while
        # leaving a non-generated integrated draft with the same physical node
        # identity, pins, board, and credentials.
        migrated: list[dict] = []
        for module in builder["modules"]:
            config = module.get("config") if isinstance(module, dict) else None
            if (
                not isinstance(module, dict)
                or module.get("type") != "relay"
                or not isinstance(config, dict)
                or str(config.get("rf_bridge_target") or "integrated").strip().lower()
                != "standalone"
            ):
                migrated.append(module)
                continue

            archived = copy.deepcopy(module)
            archived["archived_reason"] = "standalone_rf_bridge_retired_for_relay_v3"
            archived["archived_at"] = utcnow().isoformat(timespec="seconds")
            archived["replacement_module_id"] = str(module.get("id") or "")
            builder["archived_modules"].append(archived)

            replacement = copy.deepcopy(module)
            replacement.setdefault("config", {})["rf_bridge_target"] = "integrated"
            replacement["yaml_generated"] = None
            replacement["secrets_generated"] = None
            replacement["last_validated"] = None
            replacement["lifecycle_state"] = "inactive_draft"
            replacement["replacement_for_archive_id"] = str(module.get("id") or "")
            replacement["validation"] = {
                "ok": False,
                "errors": [],
                "warnings": [
                    "Retired external relay definition archived; review and generate the integrated v3 replacement."
                ],
            }
            migrated.append(replacement)
        # In place: callers keep this list while they look a module up again,
        # and a new list here would drop what they save into the old one.
        builder["modules"][:] = migrated
        return builder

    def get_esphome_builder(self) -> dict:
        return self._ensure_esphome_builder_schema()

    # ─────────────────────────────────────────────
    # ESPHome Manager schema
    # ─────────────────────────────────────────────

    def _ensure_esphome_manager_schema(self, data: dict | None = None) -> dict:
        """Ensure the additive panel-only ESPHome manager schema exists."""
        target = data if data is not None else self.data
        manager = target.setdefault("esphome_manager", {})
        if not isinstance(manager.get("devices"), dict):
            manager["devices"] = {}
        else:
            manager.setdefault("devices", {})
        for collection in ("excluded_devices", "suppression_tombstones"):
            if not isinstance(manager.get(collection), dict):
                manager[collection] = {}
        if not isinstance(manager.get("command_ledger"), dict):
            manager["command_ledger"] = {}
        for device in manager["devices"].values():
            if isinstance(device, dict):
                device["enabled"] = _stored_boolean(
                    device, "enabled", missing=True, invalid=False
                )
        for device in manager["excluded_devices"].values():
            if isinstance(device, dict):
                device["enabled"] = False
        return manager

    def get_esphome_manager(self) -> dict:
        return self._ensure_esphome_manager_schema()

    # ─────────────────────────────────────────────
    # Integrated RF Bridge schema
    # ─────────────────────────────────────────────

    def _ensure_rf_bridge_schema(self, data: dict | None = None) -> dict:
        from .rf_bridge.const import STORAGE_DEFAULT as RF_BRIDGE_DEFAULT

        target = data if data is not None else self.data
        rf_bridge = target.setdefault("rf_bridge", {})

        _migrate_rf_protocol_numbering(rf_bridge)

        # Standalone RF Bridge event ingress is retired. Remove the persisted
        # switch during every schema pass so an old backup cannot reactivate
        # public-event listeners after an upgrade or restore.
        rf_bridge.pop("consume_external_rf_bridge_events", None)
        rf_bridge.setdefault("enabled", RF_BRIDGE_DEFAULT["enabled"])
        rf_bridge.setdefault(
            "protocol_numbering",
            RF_BRIDGE_DEFAULT["protocol_numbering"],
        )
        rf_bridge.setdefault(
            "emit_compat_events",
            RF_BRIDGE_DEFAULT["emit_compat_events"],
        )
        rf_bridge.setdefault(
            "create_binary_sensors",
            RF_BRIDGE_DEFAULT["create_binary_sensors"],
        )

        settings = rf_bridge.setdefault("settings", {})
        default_settings = RF_BRIDGE_DEFAULT.get("settings", {})
        for key, value in default_settings.items():
            settings.setdefault(key, value)

        if not isinstance(rf_bridge.get("anchors"), dict):
            rf_bridge["anchors"] = {}
        else:
            rf_bridge.setdefault("anchors", {})
        if not isinstance(rf_bridge.get("external_sensor_aliases"), dict):
            rf_bridge["external_sensor_aliases"] = {}
        else:
            rf_bridge.setdefault("external_sensor_aliases", {})

        if not isinstance(rf_bridge.get("bursts"), list):
            rf_bridge["bursts"] = []
        else:
            rf_bridge.setdefault("bursts", [])

        if not isinstance(rf_bridge.get("paired_sensors"), dict):
            rf_bridge["paired_sensors"] = {}
        else:
            rf_bridge.setdefault("paired_sensors", {})
        for collection in ("excluded_sensors", "suppression_tombstones"):
            if not isinstance(rf_bridge.get(collection), dict):
                rf_bridge[collection] = {}
        for sensor in rf_bridge["excluded_sensors"].values():
            if isinstance(sensor, dict):
                sensor["enabled"] = False

        if not isinstance(rf_bridge.get("pairing_reviews"), list):
            rf_bridge["pairing_reviews"] = []
        else:
            rf_bridge.setdefault("pairing_reviews", [])

        rf_bridge.setdefault("pairing", None)
        for key in (
            "enabled",
            "emit_compat_events",
            "create_binary_sensors",
        ):
            rf_bridge[key] = _stored_boolean(
                rf_bridge,
                key,
                missing=bool(RF_BRIDGE_DEFAULT[key]),
                invalid=False,
            )
        settings["pairing_safety_window_enabled"] = _stored_boolean(
            settings,
            "pairing_safety_window_enabled",
            missing=bool(default_settings.get("pairing_safety_window_enabled", True)),
            invalid=True,
        )
        return rf_bridge

    def get_rf_bridge(self) -> dict:
        return self._ensure_rf_bridge_schema()

    # ─────────────────────────────────────────────
    # MQTT Bridge schema
    # ─────────────────────────────────────────────

    def _ensure_mqtt_schema(self, data: dict | None = None) -> dict:
        """Ensure the additive MQTT bridge schema exists without overwriting user settings."""
        target = data if data is not None else self.data
        mqtt_cfg = target.setdefault("mqtt", {})

        def merge_defaults(dst: dict, defaults: dict, path: tuple[str, ...] = ()) -> None:
            for key, value in defaults.items():
                if isinstance(value, dict):
                    child = dst.setdefault(key, {})
                    if not isinstance(child, dict):
                        dst[key] = {}
                        child = dst[key]
                    merge_defaults(child, value, (*path, key))
                elif isinstance(value, list):
                    existing = dst.setdefault(key, list(value))
                    if not isinstance(existing, list):
                        dst[key] = list(value)
                else:
                    dst.setdefault(key, value)
                    if isinstance(value, bool) and not isinstance(dst.get(key), bool):
                        # Invalid outbound/authority switches fail closed.
                        # Protection requirements retain their secure default.
                        full_path = (*path, key)
                        dst[key] = full_path in {
                            ("commands", "require_code"),
                            ("external_sensor_events", "ignore_retained"),
                        }

        merge_defaults(mqtt_cfg, copy.deepcopy(DEFAULT_MQTT_CONFIG))
        return mqtt_cfg

    def get_mqtt(self) -> dict:
        return self._ensure_mqtt_schema()

    # ─────────────────────────────────────────────
    # External platform compatibility schema
    # ─────────────────────────────────────────────

    def _ensure_compatibility_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        compatibility = target.setdefault("compatibility", {})
        external = compatibility.setdefault("external_platforms", {})
        external["pin_policy"] = normalize_external_platform_pin_policy(
            external.get("pin_policy", DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY)
        )
        return compatibility

    def get_compatibility(self) -> dict:
        return self._ensure_compatibility_schema()

    # ─────────────────────────────────────────────
    # Credential schema and helpers
    # ─────────────────────────────────────────────

    def _ensure_credential_schema(self, data: dict | None = None) -> None:
        target = data if data is not None else self.data
        if not target:
            return

        for user in target.get("users", []):
            user.setdefault("rfid_tags", [])
            user.setdefault("fingerprints", [])

            normalized_tags: list[dict] = []
            for tag in user.get("rfid_tags", []):
                if not isinstance(tag, dict):
                    continue
                uid = _normalize_rfid_uid(tag.get("uid"))
                legacy_id = str(tag.get("id") or "").strip()
                if not uid and not legacy_id:
                    continue
                normalized = {
                    "id": legacy_id or f"rfid_{uuid4().hex[:10]}",
                    "label": str(tag.get("label") or "RFID tag").strip() or "RFID tag",
                    "uid_masked": str(
                        tag.get("uid_masked")
                        or (_mask_rfid_uid(uid) if uid else "")
                    ),
                    "enabled": _stored_boolean(tag, "enabled", missing=True),
                    "allowed_actions": _normalize_allowed_actions(tag.get("allowed_actions"), user),
                    "created_at": tag.get("created_at"),
                    "last_used_at": tag.get("last_used_at"),
                }
                # Retain raw input only long enough to migrate into the
                # install-secret HMAC alias registry below.
                if uid:
                    normalized["uid"] = uid
                normalized_tags.append(normalized)
            user["rfid_tags"] = normalized_tags
            normalized_fingerprints: list[dict] = []
            for fp in user.get("fingerprints", []):
                if not isinstance(fp, dict):
                    continue
                managed_device_id = str(fp.get("managed_device_id") or "").strip()
                try:
                    finger_id = int(fp.get("finger_id"))
                except (TypeError, ValueError):
                    continue
                if not managed_device_id or finger_id < 0:
                    continue
                confidence = fp.get("last_confidence")
                try:
                    confidence = float(confidence) if confidence is not None else None
                except (TypeError, ValueError):
                    confidence = None
                try:
                    module_generation = max(0, int(fp.get("module_generation") or 0))
                except (TypeError, ValueError):
                    module_generation = 0
                try:
                    enrollment_protocol_version = max(
                        0, int(fp.get("enrollment_protocol_version") or 0)
                    )
                except (TypeError, ValueError):
                    enrollment_protocol_version = 0
                normalized_fingerprints.append({
                    "id": str(fp.get("id") or f"finger_{uuid4().hex[:10]}"),
                    "label": str(fp.get("label") or f"Finger {finger_id}").strip() or f"Finger {finger_id}",
                    "managed_device_id": managed_device_id,
                    "finger_id": finger_id,
                    "enabled": _stored_boolean(fp, "enabled", missing=True),
                    "allowed_actions": _normalize_allowed_actions(fp.get("allowed_actions"), user),
                    "created_at": fp.get("created_at"),
                    "last_used_at": fp.get("last_used_at"),
                    "last_confidence": confidence,
                    "module_binding_id": str(fp.get("module_binding_id") or "").strip() or None,
                    "module_generation": module_generation,
                    "owner_incarnation_id": str(
                        fp.get("owner_incarnation_id") or ""
                    ).strip() or None,
                    "physical_delete_supported": bool(
                        fp.get("physical_delete_supported", False)
                    ),
                    "enrollment_component_version": str(
                        fp.get("enrollment_component_version") or ""
                    ).strip() or None,
                    "enrollment_protocol_version": enrollment_protocol_version,
                    "lifecycle_state": str(
                        fp.get("lifecycle_state") or "active"
                    ).strip(),
                    "retired_at": fp.get("retired_at"),
                    "retired_reason": str(
                        fp.get("retired_reason") or ""
                    ).strip() or None,
                })
            user["fingerprints"] = normalized_fingerprints

        runtime = target.setdefault("security_runtime", {})
        enrollment = runtime.setdefault("credential_enrollment", {})
        enrollment.setdefault("active", False)
        enrollment.setdefault("enrollment_token", None)
        enrollment.setdefault("enrollment_id", enrollment.get("enrollment_token"))
        enrollment.setdefault("state", None)
        enrollment.setdefault("type", None)
        enrollment.setdefault("user_id", None)
        enrollment.setdefault("managed_device_id", None)
        enrollment.setdefault("owner_ha_user_id", None)
        enrollment.setdefault("started_at", None)
        enrollment.setdefault("scan_expires_at", enrollment.get("expires_at"))
        enrollment.setdefault("confirmation_expires_at", None)
        enrollment.setdefault("expires_at", None)
        enrollment.setdefault("verification_ready", False)
        enrollment.setdefault("finger_id", None)
        enrollment.setdefault("num_scans", None)
        enrollment.setdefault("initiated_by", None)
        enrollment.setdefault("label", None)

        target.setdefault("credential_audit_log", [])
        self._ensure_credential_identity_schema(target)
        for user in target.get("users", []) or []:
            for tag in user.get("rfid_tags", []) or []:
                # The canonical HMAC alias is authoritative after migration.
                tag.pop("uid", None)
                tag.pop("uid_hash", None)

    def _ensure_credential_identity_schema(self, data: dict | None = None) -> dict:
        target = data if data is not None else self.data
        if not target:
            return {}

        registry = target.setdefault("credential_identity", {})
        registry["schema_version"] = max(5, int(registry.get("schema_version") or 1))
        activity_settings = registry.setdefault("activity_settings", {})
        try:
            retention_days = int(activity_settings.get("retention_days", 30))
        except (TypeError, ValueError):
            retention_days = 30
        activity_settings["retention_days"] = max(1, min(90, retention_days))
        try:
            max_records = int(activity_settings.get("max_records", 1000))
        except (TypeError, ValueError):
            max_records = 1000
        activity_settings["max_records"] = max(20, min(1000, max_records))
        secret = str(registry.get("hmac_secret") or "").strip()
        if not secret:
            registry["hmac_secret"] = secrets.token_hex(32)
        registry.setdefault("active_enrollment", {
            "active": False,
            "enrollment_id": None,
            "enrollment_token": None,
            "state": None,
            "user_id": None,
            "credential_id": None,
            "label": None,
            "reader_id": None,
            "expected_source_type": None,
            "expected_alias_kind": None,
            "expected_alias_format": None,
            "expected_normalization": None,
            "started_at": None,
            "scan_expires_at": None,
            "confirmation_expires_at": None,
            "expires_at": None,
            "scan_count": 0,
            "verification_ready": False,
            "masked_value": None,
            "source_device_id": None,
            "alias_kind": None,
            "alias_format": None,
        })
        registry.setdefault("pending_actions", [])
        registry.setdefault("consumed_actions", [])
        registry.setdefault("recent_scans", [])
        defaults = registry.setdefault("authorization_defaults", {})
        if not isinstance(defaults, dict):
            defaults = {}
            registry["authorization_defaults"] = defaults
        defaults["behavior"] = self._normalize_credential_behavior(
            defaults.get("behavior"), fallback="authorize_next_action", allow_inherit=False
        )
        defaults["authorization_window_seconds"] = self._normalize_credential_window(
            defaults.get("authorization_window_seconds")
        )
        defaults["grant_scope"] = self._normalize_credential_grant_scope(defaults.get("grant_scope"))
        relink_required = registry.setdefault("relink_required", [])
        if not isinstance(relink_required, list):
            registry["relink_required"] = []
        readers = registry.setdefault("readers", [])
        if not any(isinstance(row, dict) and row.get("reader_id") == "ha_tag_default" for row in readers):
            readers.append({
                "reader_id": "ha_tag_default",
                "name": "Home Assistant tags",
                "enabled": True,
                "source_type": "home_assistant_tag",
                "source_binding": {
                    "device_id": "",
                    "normalization": "raw",
                },
                "capabilities": {
                    "accepted_formats": ["ha_tag_id"],
                    "normalization": "raw",
                },
                "operation_mode": "identity_only",
                "trust_level": "trusted",
                "allowed_user_roles": ["admin", "user"],
                "allowed_credential_kinds": ["tag_identity"],
                "scan_cooldown_seconds": 2,
                "created_at": _credential_now(),
            })

        normalized_readers: list[dict] = []
        for reader in registry.get("readers", []) or []:
            if not isinstance(reader, dict):
                continue
            forgotten_mode = self._forgotten_mqtt_reader_mode(reader)
            normalized = self._normalize_credential_reader(reader)
            if normalized:
                if forgotten_mode:
                    normalized["unapplied_operation_mode"] = forgotten_mode
                normalized_readers.append(normalized)
        registry["readers"] = normalized_readers

        normalized_identities: list[dict] = []
        for identity in registry.get("identities", []) or []:
            if not isinstance(identity, dict):
                continue
            normalized = self._normalize_credential_identity(identity, target)
            if normalized:
                normalized_identities.append(normalized)
        registry["identities"] = normalized_identities
        normalized_reader_bindings: list[dict] = []
        for binding in registry.get("reader_bindings", []) or []:
            if not isinstance(binding, dict):
                continue
            normalized_binding = self._normalize_credential_reader_binding(binding)
            if normalized_binding:
                normalized_reader_bindings.append(normalized_binding)
        registry["reader_bindings"] = normalized_reader_bindings
        # Once per installation. Repeating it would pin every newly enrolled tag
        # to the reader's settings of that moment, over its own policy.
        if registry.get("reader_bindings_migrated") is not True:
            self._migrate_legacy_credential_reader_bindings(registry)
            registry["reader_bindings_migrated"] = True
        self._sync_legacy_credential_identities(target, registry)
        return registry

    @staticmethod
    def _open_unlinked_mqtt_reader_scope(source_type: Any, policy: Any) -> None:
        """An MQTT reader has no controls of its own, so "linked" would match none."""
        if (
            source_type == "mqtt"
            and isinstance(policy, dict)
            and policy.get("behavior") == "authorize_next_action"
            and policy.get("grant_scope") in (None, "", "linked_control_surface")
        ):
            policy["grant_scope"] = "any_rubise_control_surface"

    def _migrate_legacy_credential_reader_bindings(self, registry: dict) -> None:
        """Preserve proven legacy reader behavior without retaining reader-owned authorization."""
        for row in registry.get("readers", []) or []:
            if isinstance(row, dict):
                # Tags enrolled on it later used to receive this scope here.
                self._open_unlinked_mqtt_reader_scope(
                    row.get("source_type"), row.get("authorization_policy")
                )
        bindings = registry.setdefault("reader_bindings", [])
        existing = {
            (str(row.get("credential_id") or ""), str(row.get("reader_id") or ""))
            for row in bindings
            if isinstance(row, dict)
        }
        readers = {
            str(row.get("reader_id") or ""): row
            for row in registry.get("readers", []) or []
            if isinstance(row, dict) and row.get("reader_id")
        }
        for identity in registry.get("identities", []) or []:
            credential_id = str(identity.get("credential_id") or "")
            linked_reader_ids = {
                str(alias.get("reader_id") or "")
                for alias in identity.get("aliases", []) or []
                if isinstance(alias, dict) and alias.get("reader_id")
            }
            for reader_id in linked_reader_ids:
                if (credential_id, reader_id) in existing:
                    continue
                reader = readers.get(reader_id)
                if not reader:
                    continue
                policy = reader.get("authorization_policy") if isinstance(reader.get("authorization_policy"), dict) else {}
                legacy_behavior = policy.get("behavior") or "inherit"
                legacy_scope = policy.get("grant_scope")
                if (
                    str(reader.get("operation_mode") or "") == "authenticate_pending_action"
                    and legacy_behavior in {"inherit", "authorize_next_action"}
                ):
                    # Before scoped grants existed, a recognized scan could be
                    # consumed by the next interactive RUBISE control surface.
                    legacy_scope = "any_rubise_control_surface"
                migrated = self._normalize_credential_reader_binding({
                    "credential_id": credential_id,
                    "reader_id": reader_id,
                    "behavior": policy.get("behavior") or "inherit",
                    "authorization_window_seconds": policy.get("authorization_window_seconds"),
                    "grant_scope": legacy_scope,
                    "control_surface_ids": policy.get("control_surface_ids") or [],
                    "direct_action_type": policy.get("direct_action_type"),
                    "direct_action": policy.get("direct_action") or reader.get("direct_action"),
                    "state_aware_arm_action": policy.get("state_aware_arm_action"),
                    "migration_source": "legacy_reader_alias",
                })
                if migrated:
                    bindings.append(migrated)
                    existing.add((credential_id, reader_id))

    @staticmethod
    def _normalize_credential_behavior(value: Any, *, fallback: str, allow_inherit: bool = True) -> str:
        behavior = str(value or "").strip()
        allowed = _CREDENTIAL_AUTHORIZATION_BEHAVIORS if allow_inherit else (_CREDENTIAL_AUTHORIZATION_BEHAVIORS - {"inherit"})
        return behavior if behavior in allowed else fallback

    @staticmethod
    def _validate_credential_choice(
        value: Any,
        allowed: set[str],
        field: str,
        *,
        allow_none: bool = False,
    ) -> str | None:
        """Validate policy input without applying migration-style fallbacks."""
        if value is None and allow_none:
            return None
        normalized = str(value or "").strip()
        if normalized not in allowed:
            raise ValueError(f"{field} is invalid")
        return normalized

    @staticmethod
    def _normalize_credential_window(value: Any, *, strict: bool = False) -> int:
        if strict:
            if isinstance(value, bool):
                raise ValueError("Credential authorization window must be an integer")
            if isinstance(value, int):
                seconds = value
            elif isinstance(value, str) and value.strip().lstrip("+-").isdigit():
                seconds = int(value.strip())
            else:
                raise ValueError("Credential authorization window must be an integer")
            return max(
                _CREDENTIAL_AUTHORIZATION_WINDOW_MIN,
                min(_CREDENTIAL_AUTHORIZATION_WINDOW_MAX, seconds),
            )
        try:
            seconds = int(value)
        except (TypeError, ValueError):
            seconds = _CREDENTIAL_AUTHORIZATION_WINDOW_DEFAULT
        return max(_CREDENTIAL_AUTHORIZATION_WINDOW_MIN, min(_CREDENTIAL_AUTHORIZATION_WINDOW_MAX, seconds))

    @staticmethod
    def _normalize_credential_grant_scope(value: Any) -> str:
        scope = str(value or "linked_control_surface").strip()
        return scope if scope in _CREDENTIAL_GRANT_SCOPES else "linked_control_surface"

    @staticmethod
    def _normalize_fingerprint_module_protection(value: Any, *, capable: bool) -> dict:
        """Normalize physical ownership without inventing a security method.

        A fingerprint-capable reader is not necessarily running RUBISE''s
        enhanced component.  Missing or malformed legacy values therefore
        remain non-authorizing until an exact Builder association or an
        administrator selects one of the four supported methods.
        """
        raw = value if isinstance(value, dict) else {}
        expected_raw = (
            raw.get("expected_firmware")
            if isinstance(raw.get("expected_firmware"), dict)
            else {}
        )
        method_value = (
            raw.get("desired_method")
            if "desired_method" in raw
            else raw.get("security_method")
        )
        method = str(method_value or "").strip().lower()
        explicit_invalid_method = bool(method_value) and method not in _FINGERPRINT_SECURITY_METHODS
        expected_method = str(
            expected_raw.get("security_method") or ""
        ).strip().lower()
        if not method and expected_method in _FINGERPRINT_SECURITY_METHODS:
            method = expected_method
        if method not in _FINGERPRINT_SECURITY_METHODS:
            method = ""

        if "enabled" in raw:
            enabled_value = raw.get("enabled")
            enabled = enabled_value if isinstance(enabled_value, bool) else False
            invalid_enabled = not isinstance(enabled_value, bool)
        else:
            enabled = bool(method and method != "unprotected_native")
            invalid_enabled = False

        raw_version = raw.get("version", 1 if raw else 2)
        unsupported_version = (
            isinstance(raw_version, bool)
            or not isinstance(raw_version, int)
            or raw_version not in {1, 2}
        )
        release = fingerprint_release_metadata(method) if method else {
            "component_version": "",
            "protocol_version": 0,
            "component_protocol_version": 0,
            "release_tag": "",
            "release_commit": "",
            "protection_capabilities": [],
        }
        # The ESPHome-to-HA manifest protocol and the enhanced component ABI
        # are deliberately independent. Storage written before schema v2
        # used protocol_version for the component ABI, so migrate that
        # ambiguous field only when it exactly matches the selected release.
        legacy_protocol_value = (
            raw.get("protocol_version")
            if raw.get("protocol_version") is not None
            else expected_raw.get("protocol_version")
        )
        component_protocol_value = (
            raw.get("component_protocol_version")
            if raw.get("component_protocol_version") is not None
            else expected_raw.get("component_protocol_version")
        )
        firmware_protocol_value = (
            raw.get("firmware_protocol_version")
            if raw.get("firmware_protocol_version") is not None
            else expected_raw.get("firmware_protocol_version")
        )
        if component_protocol_value is None:
            try:
                legacy_protocol_number = int(legacy_protocol_value)
            except (TypeError, ValueError):
                legacy_protocol_number = None
            component_protocol_value = (
                legacy_protocol_number
                if legacy_protocol_number
                == int(release["component_protocol_version"])
                else release["component_protocol_version"]
            )
        if firmware_protocol_value is None:
            try:
                legacy_protocol_number = int(legacy_protocol_value)
            except (TypeError, ValueError):
                legacy_protocol_number = None
            firmware_protocol_value = (
                legacy_protocol_number
                if legacy_protocol_number == int(release["protocol_version"])
                else release["protocol_version"]
            )
        try:
            component_protocol_version = int(component_protocol_value)
        except (TypeError, ValueError):
            component_protocol_version = -1
        try:
            firmware_protocol_version = int(firmware_protocol_value)
        except (TypeError, ValueError):
            firmware_protocol_version = -1
        unsupported_component_protocol = (
            bool(method)
            and uses_enhanced_fingerprint_component(method)
            and component_protocol_version
            != int(release["component_protocol_version"])
        )
        unsupported_firmware_protocol = (
            bool(method)
            and firmware_protocol_version != int(release["protocol_version"])
        )
        try:
            native_stage = int(
                raw.get("native_stage")
                if raw.get("native_stage") is not None
                else expected_raw.get("native_stage", 1)
            )
        except (TypeError, ValueError):
            native_stage = 0
        if method == "native_two_flash" and native_stage not in {1, 2}:
            explicit_invalid_method = True
        if method != "native_two_flash":
            native_stage = 1

        default_state = (
            "needs_review"
            if not method
            else "unprotected"
            if method == "unprotected_native"
            else "native_stage2_ready"
            if method == "native_two_flash" and native_stage == 2
            else "native_stage2_required"
            if method == "native_two_flash"
            else "provisioning_required"
        )
        state = str(raw.get("state") or default_state).strip()
        allowed_states = {
            "protected_verified", "provisioning_required", "provisioning",
            "disabling",
            "verification_unavailable", "replacement_suspected",
            "inventory_mismatch", "recovery_required", "unprotected",
            "native_stage2_required", "native_stage2_ready",
            "firmware_manifest_unavailable", "firmware_mismatch",
            "component_failed", "action_registration_pending", "offline",
            "needs_review", "ha_actions_disabled", "waiting_for_firmware",
            "grow_initialization_failed", "incompatible_firmware",
        }
        if state not in allowed_states:
            state = "recovery_required" if enabled and method else "needs_review"
        if (
            unsupported_version
            or unsupported_component_protocol
            or unsupported_firmware_protocol
            or explicit_invalid_method
            or invalid_enabled
        ):
            enabled = False
            state = "recovery_required"
        elif not method:
            enabled = False
            state = "needs_review"
        elif method == "unprotected_native":
            enabled = False
            state = "unprotected"
        try:
            generation = max(0, int(raw.get("generation") or 0))
        except (TypeError, ValueError):
            generation = 0
        inventory = raw.get("expected_inventory") if isinstance(raw.get("expected_inventory"), dict) else {}
        slots: list[int] = []
        for slot in inventory.get("occupied_slots", []) if isinstance(inventory.get("occupied_slots"), list) else []:
            try:
                number = int(slot)
            except (TypeError, ValueError):
                continue
            if 0 <= number <= 1000 and number not in slots:
                slots.append(number)
        slots.sort()
        # Slots RUBISE itself is filling or emptying. No credential owns them.
        pending_slots = sorted({
            value
            for value in (raw.get("pending_slots") if isinstance(raw.get("pending_slots"), list) else [])
            if isinstance(value, int) and not isinstance(value, bool) and 0 <= value <= 1000
        })

        def _bounded_int(name: str, default: int = 0, maximum: int = 10000) -> int:
            try:
                return max(0, min(maximum, int(inventory.get(name) or default)))
            except (TypeError, ValueError):
                return default

        def _safe_bounded_int(value, default: int = 0, maximum: int = 10000) -> int:
            try:
                return max(0, min(maximum, int(value or default)))
            except (TypeError, ValueError):
                return default

        provisioning_state = str(raw.get("provisioning_state") or "").strip()
        if provisioning_state and provisioning_state not in _FINGERPRINT_PROVISIONING_STAGES:
            provisioning_state = ""
            if enabled:
                state = "recovery_required"

        recovery_candidates: list[dict] = []
        for candidate in raw.get("recovery_candidates", []) if isinstance(raw.get("recovery_candidates"), list) else []:
            if not isinstance(candidate, dict):
                continue
            secret_ref = str(candidate.get("secret_ref") or "").strip()
            if not secret_ref:
                continue
            try:
                candidate_generation = max(
                    0, min(1_000_000, int(candidate.get("generation") or 0))
                )
            except (TypeError, ValueError):
                candidate_generation = 0
            recovery_candidates.append({
                "stage": str(candidate.get("stage") or "unknown")[:40],
                "secret_ref": secret_ref[:128],
                "binding_id": str(candidate.get("binding_id") or "").strip()[:128]
                or None,
                "generation": candidate_generation,
                "address_verifier": str(candidate.get("address_verifier") or "").strip()[:128] or None,
                "verified": bool(candidate.get("verified", False)),
            })
            if len(recovery_candidates) >= 8:
                break

        reconciliation_raw = (
            raw.get("last_reconciliation")
            if isinstance(raw.get("last_reconciliation"), dict)
            else {}
        )
        reconciliation_inventory = (
            reconciliation_raw.get("inventory")
            if isinstance(reconciliation_raw.get("inventory"), dict)
            else {}
        )
        last_reconciliation = {
            "classification": str(
                reconciliation_raw.get("classification") or "unknown"
            )[:48],
            "recommended_action": str(
                reconciliation_raw.get("recommended_action") or "none"
            )[:48],
            "automatic": bool(reconciliation_raw.get("automatic", False)),
            "operation_stage": str(
                reconciliation_raw.get("operation_stage") or ""
            )[:48] or None,
            "inventory": {
                "count": _safe_bounded_int(
                    reconciliation_inventory.get("count"), maximum=1000
                ),
                "capacity": _safe_bounded_int(
                    reconciliation_inventory.get("capacity"), maximum=10000
                ),
                "digest": str(
                    reconciliation_inventory.get("digest") or ""
                )[:128] or None,
            },
            "reason": str(reconciliation_raw.get("reason") or "")[:96] or None,
            "updated_at": reconciliation_raw.get("updated_at"),
        }

        expected_firmware = {
            "security_method": method or None,
            "native_stage": native_stage if method else None,
            "component_version": str(
                expected_raw.get("component_version")
                or raw.get("component_version")
                or release["component_version"]
            )[:32],
            "component_protocol_version": component_protocol_version,
            "firmware_protocol_version": firmware_protocol_version,
            # Compatibility projection for clients that predate the explicit
            # name. It now consistently denotes the manifest/status protocol.
            "protocol_version": firmware_protocol_version,
            "release_tag": str(
                expected_raw.get("release_tag")
                or raw.get("release_tag")
                or release["release_tag"]
            )[:64],
            "release_commit": str(
                expected_raw.get("release_commit")
                or raw.get("release_commit")
                or release["release_commit"]
            )[:64],
            "artifact_id": str(expected_raw.get("artifact_id") or "").strip()[:96] or None,
            "checksum": str(expected_raw.get("checksum") or "").strip()[:128] or None,
        }

        return {
            "version": 2,
            "supported": bool(capable),
            "enabled": bool(enabled),
            "state": state,
            "desired_method": method or None,
            # Kept for one storage generation as a read-only compatibility
            # projection. New code must use desired_method.
            "security_method": method or None,
            "native_stage": native_stage if method else None,
            "expected_firmware": expected_firmware,
            "component_version": expected_firmware["component_version"],
            "component_protocol_version": component_protocol_version,
            "firmware_protocol_version": firmware_protocol_version,
            "protocol_version": firmware_protocol_version,
            "release_tag": expected_firmware["release_tag"],
            "release_commit": expected_firmware["release_commit"],
            "protection_capabilities": list(release["protection_capabilities"]),
            "provisioning_state": provisioning_state or None,
            "recovery_candidates": recovery_candidates,
            "module_binding_id": str(raw.get("module_binding_id") or "").strip() or None,
            "generation": generation,
            "address_verifier": str(raw.get("address_verifier") or "").strip() or None,
            "secret_ref": str(raw.get("secret_ref") or "").strip() or None,
            "expected_inventory": {
                "occupied_slots": slots,
                "count": _bounded_int("count", len(slots), 1000),
                "capacity": _bounded_int("capacity", 0, 10000),
                "security_level": _bounded_int("security_level", 0, 10),
                "digest": str(inventory.get("digest") or "").strip() or None,
            },
            "pending_slots": pending_slots,
            "last_verified_at": raw.get("last_verified_at"),
            "last_inventory_at": raw.get("last_inventory_at"),
            "last_verified_secret_ref": str(
                raw.get("last_verified_secret_ref") or ""
            ).strip()[:128] or None,
            "last_verified_binding_id": str(
                raw.get("last_verified_binding_id") or ""
            ).strip()[:128] or None,
            "last_verified_generation": _safe_bounded_int(
                raw.get("last_verified_generation"), maximum=1_000_000
            ),
            "failure_reason": (
                "unsupported_fingerprint_module_protection_version"
                if unsupported_version
                else "unsupported_fingerprint_component_protocol"
                if unsupported_component_protocol
                else "unsupported_fingerprint_firmware_protocol"
                if unsupported_firmware_protocol
                else "fingerprint_security_method_invalid"
                if explicit_invalid_method
                else "fingerprint_protection_enabled_invalid"
                if invalid_enabled
                else "fingerprint_security_method_review_required"
                if not method
                else str(raw.get("failure_reason") or "").strip() or None
            ),
            "staged_operation": dict(raw.get("staged_operation")) if isinstance(raw.get("staged_operation"), dict) else None,
            "last_reconciliation": last_reconciliation,
        }

    @staticmethod
    def _forgotten_mqtt_reader_mode(reader: dict) -> str | None:
        """Return a mode chosen on the MQTT page that never took effect.

        Older versions stored that choice but kept enforcing the policy. It is
        only reported, so the administrator decides which of the two is right.
        The default mode is skipped: nobody has to have chosen it.
        """
        mode = str(reader.get("operation_mode") or "").strip()
        policy = reader.get("authorization_policy")
        behavior = policy.get("behavior") if isinstance(policy, dict) else None
        if (
            reader.get("source_type") == "mqtt"
            and mode in {"identity_only", "direct_action"}
            and behavior in _CREDENTIAL_READER_MODE_BY_BEHAVIOR
            and _CREDENTIAL_READER_MODE_BY_BEHAVIOR[behavior] != mode
        ):
            return mode
        return None

    def _normalize_credential_reader(self, reader: dict) -> dict | None:
        reader_id = str(reader.get("reader_id") or reader.get("id") or "").strip()
        if not reader_id:
            reader_id = f"reader_{uuid4().hex[:10]}"
        source_type_raw = str(reader.get("source_type") or "mqtt").strip()
        source_type_valid = source_type_raw in _CREDENTIAL_READER_SOURCE_TYPES
        source_type = source_type_raw
        if not source_type_valid:
            source_type = "mqtt"
        operation_mode_raw = str(reader.get("operation_mode") or "").strip()
        operation_mode_valid = (
            not operation_mode_raw
            or operation_mode_raw in _CREDENTIAL_READER_OPERATION_MODES
        )
        operation_mode = operation_mode_raw
        if not operation_mode_valid:
            operation_mode = "identity_only"
        elif operation_mode not in _CREDENTIAL_READER_OPERATION_MODES:
            operation_mode = "identity_only" if source_type == "companion_app" else "authenticate_pending_action"
        trust_level_raw = str(reader.get("trust_level") or "trusted").strip()
        trust_level_valid = trust_level_raw in _CREDENTIAL_READER_TRUST_LEVELS
        trust_level = trust_level_raw
        if not trust_level_valid:
            # An explicitly malformed trust value can never become trusted.
            trust_level = "untrusted"
        capabilities = reader.get("capabilities") if isinstance(reader.get("capabilities"), dict) else {}
        accepted_formats = capabilities.get("accepted_formats") if isinstance(capabilities.get("accepted_formats"), list) else None
        if not accepted_formats:
            accepted_formats = ["ha_tag_id"] if source_type in {"home_assistant_tag", "companion_app"} else ["mqtt_uid"]
        accepted_formats = [
            str(fmt).strip()
            for fmt in accepted_formats
            if str(fmt).strip() in _CREDENTIAL_FORMATS
        ] or ["external_uid"]
        source_binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
        normalization = str(source_binding.get("normalization") or capabilities.get("normalization") or "raw").strip()
        if normalization not in _CREDENTIAL_NORMALIZATION_PROFILES:
            normalization = "raw"
        source_binding["normalization"] = normalization
        payload_format = str(source_binding.get("payload_format") or "plain").strip()
        source_binding["payload_format"] = payload_format if payload_format in {"plain", "json"} else "plain"
        source_binding.setdefault("json_path", "credential")
        source_binding.setdefault("topic", "")
        source_binding.setdefault("device_id", "")

        try:
            cooldown = int(reader.get("scan_cooldown_seconds", 2))
        except (TypeError, ValueError):
            cooldown = 2
        cooldown = max(0, min(3600, cooldown))

        direct_action = str(reader.get("direct_action") or "").strip()
        if direct_action and direct_action not in CREDENTIAL_ACTIONS:
            direct_action = ""
        roles_present = "allowed_user_roles" in reader
        roles_valid = isinstance(reader.get("allowed_user_roles"), list)
        allowed_roles = reader.get("allowed_user_roles") if roles_valid else []
        allowed_roles = [str(role).strip() for role in allowed_roles if str(role).strip()]
        if not roles_present:
            allowed_roles = ["admin", "user"]
        kinds_present = "allowed_credential_kinds" in reader
        kinds_valid = isinstance(reader.get("allowed_credential_kinds"), list)
        allowed_kinds = reader.get("allowed_credential_kinds") if kinds_valid else []
        allowed_kinds = [str(kind).strip() for kind in allowed_kinds if str(kind).strip()]
        if not kinds_present:
            allowed_kinds = ["tag_identity", "rfid", "fingerprint"]
        policy_input = reader.get("authorization_policy") if isinstance(reader.get("authorization_policy"), dict) else {}
        legacy_behavior = {
            "identity_only": "identify_only",
            "authenticate_pending_action": "authorize_next_action",
            "direct_action": "direct_action",
        }.get(operation_mode, "authorize_next_action")
        behavior = self._normalize_credential_behavior(
            policy_input.get("behavior"), fallback=legacy_behavior, allow_inherit=True
        )
        canonical_trust = str(policy_input.get("trust_level") or "").strip()
        if canonical_trust not in _CREDENTIAL_READER_TRUST_POLICIES:
            if trust_level in {"untrusted", "enrollment_only"}:
                canonical_trust = "untrusted"
            elif behavior == "identify_only":
                canonical_trust = "identity_only"
            elif behavior == "direct_action":
                canonical_trust = "trusted_direct_action"
            else:
                canonical_trust = "trusted_authentication"
        capability = {
            "untrusted": "untrusted",
            "identity_only": "identity_only",
            "trusted_authentication": "authentication",
            "trusted_direct_action": "direct_action",
        }.get(canonical_trust, "untrusted")
        if capability not in _CREDENTIAL_READER_SECURITY_CAPABILITIES:
            capability = "untrusted"
        direct_action_type = str(policy_input.get("direct_action_type") or "single").strip()
        if direct_action_type not in _CREDENTIAL_DIRECT_ACTION_TYPES:
            direct_action_type = "single"
        state_aware_arm_action = str(policy_input.get("state_aware_arm_action") or direct_action or "arm_away").strip()
        if state_aware_arm_action not in CREDENTIAL_ACTIONS or state_aware_arm_action == "disarm":
            state_aware_arm_action = "arm_away"
        auth_policy = str(
            policy_input.get("authentication_policy") or reader.get("authentication_policy") or "tag_only"
        ).strip()
        if auth_policy not in _CREDENTIAL_AUTH_POLICIES:
            auth_policy = "tag_only"
        additional_verification = str(
            policy_input.get("additional_verification")
            or reader.get("additional_verification")
            or {"tag_only": "credential_only", "tag_then_pin": "credential_then_pin"}.get(
                auth_policy, "credential_only"
            )
        ).strip()
        if additional_verification not in _CREDENTIAL_ADDITIONAL_VERIFICATION:
            additional_verification = "credential_only"
        auth_policy = {
            "credential_only": "tag_only",
            "credential_then_pin": "tag_then_pin",
        }[additional_verification]
        lifecycle_raw = str(reader.get("lifecycle_state") or "active").strip()
        lifecycle_valid = lifecycle_raw in _CREDENTIAL_READER_LIFECYCLE_STATES
        lifecycle_state = lifecycle_raw if lifecycle_valid else "disabled"
        malformed_security_contract = not (
            source_type_valid
            and operation_mode_valid
            and trust_level_valid
            and (roles_valid or not roles_present)
            and (kinds_valid or not kinds_present)
            and lifecycle_valid
        )
        enabled = _stored_boolean(reader, "enabled", missing=True)
        if malformed_security_contract:
            enabled = False
        if lifecycle_state in {"removed", "orphaned", "replaced"}:
            enabled = False
        elif not enabled and lifecycle_state == "active":
            lifecycle_state = "disabled"
        elif enabled and lifecycle_state == "disabled":
            lifecycle_state = "active"
        authorization_policy = {
            "behavior": behavior,
            "trust_level": canonical_trust,
            "security_capability": capability,
            "authorization_window_seconds": self._normalize_credential_window(
                policy_input.get("authorization_window_seconds")
            ),
            "grant_scope": self._normalize_credential_grant_scope(policy_input.get("grant_scope")),
            "control_surface_ids": [
                str(value).strip() for value in (policy_input.get("control_surface_ids") or [])
                if str(value).strip()
            ][:50],
            "authentication_policy": auth_policy,
            "additional_verification": additional_verification,
            "direct_action_type": direct_action_type,
            "direct_action": direct_action or None,
            "state_aware_arm_action": state_aware_arm_action,
        }
        credential_inputs = {
            str(value or "").strip().lower()
            for value in (capabilities.get("credential_inputs") or [])
            if str(value or "").strip()
        }
        fingerprint_capable = (
            "fingerprint" in credential_inputs
            or "fingerprint_template" in accepted_formats
        )
        protection_input = reader.get("fingerprint_module_protection")
        if fingerprint_capable and not isinstance(protection_input, dict):
            # Only an exact Builder association may migrate an ambiguous
            # legacy reader. Runtime observations describe what answered; they
            # do not silently choose the administrator''s desired policy.
            expected_method = str(
                capabilities.get("expected_fingerprint_security_method") or ""
            ).strip().lower()
            expected_stage = capabilities.get("expected_fingerprint_native_stage", 1)
            if expected_method in _FINGERPRINT_SECURITY_METHODS:
                protection_input = {
                    "desired_method": expected_method,
                    "security_method": expected_method,
                    "enabled": expected_method != "unprotected_native",
                    "native_stage": expected_stage,
                    "expected_firmware": {
                        "security_method": expected_method,
                        "native_stage": expected_stage,
                    },
                    "state": (
                        "native_stage2_ready"
                        if expected_method == "native_two_flash" and int(expected_stage or 1) == 2
                        else "native_stage2_required"
                        if expected_method == "native_two_flash"
                        else "unprotected"
                        if expected_method == "unprotected_native"
                        else "provisioning_required"
                    ),
                }
        fingerprint_protection = self._normalize_fingerprint_module_protection(
            protection_input, capable=fingerprint_capable
        )
        managed_device = None
        if source_type == "esphome" and source_binding.get("device_id"):
            managed_device = self.find_managed_esphome_device(
                str(source_binding.get("device_id") or "")
            )
        # ESPHome Manager owns the physical reader incarnation. A logical
        # Credential Manager projection must never be able to invent or
        # replace that identity from a client-supplied reader payload.
        owner_incarnation_id = str(
            (managed_device or {}).get("owner_incarnation_id")
            or reader.get("owner_incarnation_id")
            or ""
        ).strip() or None
        if source_type == "esphome" and fingerprint_capable and not owner_incarnation_id:
            owner_incarnation_id = f"esphome_reader_owner_{uuid4().hex}"
            if isinstance(managed_device, dict):
                managed_device["owner_incarnation_id"] = owner_incarnation_id
        if isinstance(managed_device, dict):
            source_binding["ha_device_id"] = str(
                source_binding.get("ha_device_id")
                or managed_device.get("ha_device_id")
                or ""
            ).strip() or None
            source_binding["node_name"] = str(
                source_binding.get("node_name")
                or managed_device.get("esphome_node_name")
                or ""
            ).strip() or None
        # The policy decides; this older field only mirrors it.
        operation_mode = _CREDENTIAL_READER_MODE_BY_BEHAVIOR.get(behavior, operation_mode)
        unapplied_mode = reader.get("unapplied_operation_mode")
        if unapplied_mode not in _CREDENTIAL_READER_OPERATION_MODES or unapplied_mode == operation_mode:
            unapplied_mode = None
        return {
            "reader_id": reader_id,
            "reader_id_aliases": [
                str(value).strip()
                for value in (reader.get("reader_id_aliases") or [])
                if str(value).strip() and str(value).strip() != reader_id
            ][:8],
            "name": str(reader.get("name") or reader_id).strip() or reader_id,
            "enabled": enabled,
            "lifecycle_state": lifecycle_state,
            "lifecycle_reason": str(reader.get("lifecycle_reason") or "").strip() or None,
            "removed_at": reader.get("removed_at"),
            "replaced_by_reader_id": str(reader.get("replaced_by_reader_id") or "").strip() or None,
            "owner_fingerprint": str(reader.get("owner_fingerprint") or "").strip() or None,
            "owner_incarnation_id": owner_incarnation_id,
            "security_capability": capability,
            "source_type": source_type,
            "source_binding": source_binding,
            "capabilities": {
                **capabilities,
                "accepted_formats": accepted_formats,
                "normalization": normalization,
            },
            "trust_level": trust_level,
            "operation_mode": operation_mode,
            "unapplied_operation_mode": unapplied_mode,
            "direct_action": direct_action or None,
            "authorization_policy": authorization_policy,
            "authentication_policy": auth_policy,
            "additional_verification": additional_verification,
            "allowed_user_roles": allowed_roles,
            "allowed_credential_kinds": allowed_kinds,
            "allow_unknown_scanner": _stored_boolean(
                reader, "allow_unknown_scanner", missing=False
            ),
            "scan_cooldown_seconds": cooldown,
            "enrollment_enabled": _stored_boolean(
                reader, "enrollment_enabled", missing=True
            ),
            "location": str(reader.get("location") or "").strip(),
            "created_at": reader.get("created_at") or _credential_now(),
            "updated_at": reader.get("updated_at"),
            "last_scan_at": reader.get("last_scan_at"),
            "fingerprint_module_protection": fingerprint_protection,
            "mobile_panel_device_ids": [
                str(value).strip()
                for value in (reader.get("mobile_panel_device_ids") or [])
                if str(value).strip()
            ][:50],
            "mobile_panel_link_policy_configured": _stored_boolean(
                reader, "mobile_panel_link_policy_configured", missing=False
            ),
        }

    def _normalize_credential_identity(self, identity: dict, target: dict | None = None) -> dict | None:
        user_id = str(identity.get("user_id") or "").strip()
        users = (target or self.data or {}).get("users", [])
        user = next((row for row in users if row.get("id") == user_id), None)
        if not user:
            return None
        credential_id = str(identity.get("credential_id") or identity.get("id") or "").strip()
        if not credential_id:
            credential_id = f"cred_{uuid4().hex[:10]}"
        aliases: list[dict] = []
        for alias in identity.get("aliases", []) or []:
            if not isinstance(alias, dict):
                continue
            normalized = self._normalize_credential_alias(alias)
            if normalized:
                aliases.append(normalized)
        credential_type = str(identity.get("credential_type") or "").strip()
        if credential_type not in {"tag", "rfid", "fingerprint"}:
            credential_type = "rfid" if any(alias.get("format") == "rfid_uid" for alias in aliases) else "tag"
        bindings: list[dict] = []
        for binding in identity.get("bindings", []) or []:
            if not isinstance(binding, dict):
                continue
            normalized_binding = self._normalize_credential_binding(binding)
            if normalized_binding:
                bindings.append(normalized_binding)
        direct_action = str(identity.get("direct_action") or "").strip()
        if direct_action and direct_action not in CREDENTIAL_ACTIONS:
            direct_action = ""
        direct_action_type = str(identity.get("direct_action_type") or "single").strip()
        if direct_action_type not in _CREDENTIAL_DIRECT_ACTION_TYPES:
            direct_action_type = "single"
        state_aware_arm_action = str(
            identity.get("state_aware_arm_action") or direct_action or "arm_away"
        ).strip()
        if state_aware_arm_action not in CREDENTIAL_ACTIONS or state_aware_arm_action == "disarm":
            state_aware_arm_action = "arm_away"
        reader_access_raw = str(
            identity.get("reader_access_mode") or "all_compatible"
        ).strip()
        reader_access_valid = reader_access_raw in _CREDENTIAL_READER_ACCESS_MODES
        reader_access_mode = (
            reader_access_raw if reader_access_valid else "selected"
        )
        tag_material_binding = self._normalize_tag_material_binding(
            identity.get("tag_material_binding")
        )
        return {
            "credential_id": credential_id,
            "user_id": user_id,
            "label": str(identity.get("label") or "Tag identity").strip() or "Tag identity",
            "credential_type": credential_type,
            "enabled": _stored_boolean(identity, "enabled", missing=True),
            "revoked": _stored_boolean(
                identity, "revoked", missing=False, invalid=True
            ),
            "allowed_actions": _normalize_allowed_actions(identity.get("allowed_actions"), user),
            # A malformed explicit scope becomes an empty selected-reader
            # allow-list instead of broadening to every compatible reader.
            "reader_access_mode": reader_access_mode,
            "allowed_reader_ids": [
                str(value).strip() for value in (identity.get("allowed_reader_ids") or [])
                if str(value).strip()
            ][:100],
            "default_behavior": self._normalize_credential_behavior(
                identity.get("default_behavior"), fallback="inherit", allow_inherit=True
            ),
            "authorization_window_seconds": self._normalize_credential_window(
                identity.get("authorization_window_seconds")
            ),
            "grant_scope": self._normalize_credential_grant_scope(identity.get("grant_scope")),
            "control_surface_ids": [
                str(value).strip() for value in (identity.get("control_surface_ids") or [])
                if str(value).strip()
            ][:50],
            "direct_action_type": direct_action_type,
            "direct_action": direct_action or None,
            "state_aware_arm_action": state_aware_arm_action,
            "aliases": aliases,
            "bindings": bindings,
            "tag_material_binding": tag_material_binding,
            "created_at": identity.get("created_at") or _credential_now(),
            "updated_at": identity.get("updated_at"),
            "last_used_at": identity.get("last_used_at"),
            "last_used_reader_id": identity.get("last_used_reader_id"),
        }

    @staticmethod
    def _normalize_tag_material_binding(value: Any) -> dict | None:
        """Validate the non-secret, HMAC-only composite tag binding."""
        if value in (None, {}):
            return None
        if not isinstance(value, dict):
            raise ValueError("tag_material_binding_invalid")
        if value.get("version") != _TAG_MATERIAL_BINDING_VERSION:
            raise ValueError("unsupported_tag_material_binding_version")
        mode = str(value.get("mode") or "").strip()
        if mode not in _TAG_MATERIAL_MODES:
            raise ValueError("tag_material_binding_mode_invalid")

        def _hash(name: str, *, required: bool) -> str | None:
            digest = str(value.get(name) or "").strip().lower()
            if not digest:
                if required:
                    raise ValueError("tag_material_binding_hash_missing")
                return None
            if not _TAG_MATERIAL_HASH_RE.fullmatch(digest):
                raise ValueError("tag_material_binding_hash_invalid")
            return digest

        try:
            uid_byte_length = int(value.get("uid_byte_length") or 0)
            record_count = int(value.get("ndef_record_count") or 0)
            canonicalization_version = int(
                value.get("canonicalization_version")
                or _TAG_MATERIAL_CANONICALIZATION_VERSION
            )
        except (TypeError, ValueError) as exc:
            raise ValueError("tag_material_binding_metadata_invalid") from exc
        if mode == "uid_ndef_composite":
            if uid_byte_length not in {4, 7, 10}:
                raise ValueError("tag_material_binding_uid_length_invalid")
        elif uid_byte_length < 0 or uid_byte_length > 32:
            # UID-only mode also represents legacy MQTT/HA aliases whose
            # provider identifier is not necessarily an ISO 14443-A UID.
            # Preserve those identities without weakening strict composite
            # hardware validation.
            raise ValueError("tag_material_binding_uid_length_invalid")
        if record_count < 0 or record_count > 4:
            raise ValueError("tag_material_binding_record_count_invalid")
        if canonicalization_version != _TAG_MATERIAL_CANONICALIZATION_VERSION:
            raise ValueError("unsupported_tag_material_canonicalization_version")
        composite = mode == "uid_ndef_composite"
        has_ha_tag_uuid = _stored_boolean(
            value, "has_ha_tag_uuid", missing=False, invalid=True
        )
        return {
            "version": _TAG_MATERIAL_BINDING_VERSION,
            "mode": mode,
            "canonicalization_version": canonicalization_version,
            "uid_hash": _hash("uid_hash", required=True),
            "ha_tag_uuid_hash": _hash(
                "ha_tag_uuid_hash", required=composite and has_ha_tag_uuid
            ),
            "ndef_fingerprint": _hash(
                "ndef_fingerprint", required=composite
            ),
            "composite_hash": _hash("composite_hash", required=composite),
            "has_ha_tag_uuid": has_ha_tag_uuid,
            "uid_byte_length": uid_byte_length,
            "ndef_record_count": record_count,
            "tag_technology": str(value.get("tag_technology") or "unknown")[:64],
            "enrolled_reader_id": str(value.get("enrolled_reader_id") or "")[:128] or None,
            "created_at": value.get("created_at") or _credential_now(),
            "last_verified_at": value.get("last_verified_at"),
        }

    def _normalize_credential_reader_binding(self, binding: dict) -> dict | None:
        credential_id = str(binding.get("credential_id") or "").strip()
        reader_id = str(binding.get("reader_id") or "").strip()
        if not credential_id or not reader_id:
            return None
        direct_action = str(binding.get("direct_action") or "").strip()
        if direct_action and direct_action not in CREDENTIAL_ACTIONS:
            direct_action = ""
        direct_action_type = str(binding.get("direct_action_type") or "single").strip()
        if direct_action_type not in _CREDENTIAL_DIRECT_ACTION_TYPES:
            direct_action_type = "single"
        state_aware_arm_action = str(binding.get("state_aware_arm_action") or direct_action or "arm_away").strip()
        if state_aware_arm_action not in CREDENTIAL_ACTIONS or state_aware_arm_action == "disarm":
            state_aware_arm_action = "arm_away"
        orphaned = _stored_boolean(
            binding, "orphaned", missing=False, invalid=True
        )
        additional_verification = str(binding.get("additional_verification") or "inherit").strip()
        if additional_verification not in (_CREDENTIAL_ADDITIONAL_VERIFICATION | {"inherit"}):
            additional_verification = "inherit"
        legacy_auth = str(binding.get("authentication_policy") or "inherit").strip()
        if additional_verification == "inherit" and legacy_auth in _CREDENTIAL_AUTH_POLICIES:
            additional_verification = {
                "tag_only": "credential_only",
                "tag_then_pin": "credential_then_pin",
            }[legacy_auth]
        authentication_policy = {
            "credential_only": "tag_only",
            "credential_then_pin": "tag_then_pin",
        }.get(additional_verification, "inherit")
        return {
            "binding_id": str(binding.get("binding_id") or f"credential_reader_binding_{uuid4().hex[:10]}").strip(),
            "credential_id": credential_id,
            "reader_id": reader_id,
            "enabled": _stored_boolean(binding, "enabled", missing=True)
            and not orphaned,
            "orphaned": orphaned,
            "orphaned_at": binding.get("orphaned_at"),
            "orphan_reason": str(binding.get("orphan_reason") or "").strip() or None,
            "behavior": self._normalize_credential_behavior(
                binding.get("behavior"), fallback="inherit", allow_inherit=True
            ),
            "authentication_policy": authentication_policy,
            "additional_verification": additional_verification,
            "authorization_window_seconds": self._normalize_credential_window(binding.get("authorization_window_seconds")),
            "grant_scope": self._normalize_credential_grant_scope(binding.get("grant_scope")),
            "control_surface_ids": [str(value).strip() for value in (binding.get("control_surface_ids") or []) if str(value).strip()][:50],
            "direct_action_type": direct_action_type,
            "direct_action": direct_action or None,
            "state_aware_arm_action": state_aware_arm_action,
            "created_at": binding.get("created_at") or _credential_now(),
            "updated_at": binding.get("updated_at"),
            "migration_source": str(binding.get("migration_source") or "").strip() or None,
        }

    def _normalize_credential_binding(self, binding: dict) -> dict | None:
        binding_type = str(binding.get("binding_type") or "fingerprint_template").strip()
        if binding_type != "fingerprint_template":
            return None
        managed_device_id = str(binding.get("managed_device_id") or "").strip()
        raw_template_slot = (
            binding.get("template_slot")
            if binding.get("template_slot") is not None
            else binding.get("finger_id")
        )
        try:
            template_slot = int(raw_template_slot)
        except (TypeError, ValueError):
            template_slot = -1
        if not managed_device_id or template_slot < 0:
            return None
        status = str(binding.get("status") or "confirmed").strip()
        if status not in {"confirmed", "pending_cleanup", "offline", "needs_attention", "retired"}:
            status = "confirmed"
        try:
            module_generation = max(0, int(binding.get("module_generation") or 0))
        except (TypeError, ValueError):
            module_generation = 0
        return {
            "binding_id": str(binding.get("binding_id") or binding.get("id") or f"binding_{uuid4().hex[:10]}"),
            "binding_type": binding_type,
            "reader_id": str(binding.get("reader_id") or "").strip() or None,
            "managed_device_id": managed_device_id,
            "template_slot": template_slot,
            "enabled": _stored_boolean(binding, "enabled", missing=True),
            "verified": _stored_boolean(binding, "verified", missing=True),
            "status": status,
            "created_at": binding.get("created_at") or _credential_now(),
            "updated_at": binding.get("updated_at"),
            "last_used_at": binding.get("last_used_at"),
            "last_confidence": binding.get("last_confidence"),
            "legacy_user_credential_id": binding.get("legacy_user_credential_id"),
            "cleanup_requested_at": binding.get("cleanup_requested_at"),
            "module_binding_id": str(binding.get("module_binding_id") or "").strip() or None,
            "module_generation": module_generation,
            "owner_incarnation_id": str(binding.get("owner_incarnation_id") or "").strip() or None,
            "retired_at": binding.get("retired_at"),
            "retired_reason": str(binding.get("retired_reason") or "").strip() or None,
        }

    def _normalize_credential_alias(self, alias: dict) -> dict | None:
        kind = str(alias.get("kind") or alias.get("alias_kind") or "external_uid").strip()
        if kind not in _CREDENTIAL_ALIAS_KINDS:
            kind = "external_uid"
        value_format = str(alias.get("format") or alias.get("value_format") or "external_uid").strip()
        if value_format not in _CREDENTIAL_FORMATS:
            value_format = "external_uid"
        normalization = str(alias.get("normalization") or "raw").strip()
        if normalization not in _CREDENTIAL_NORMALIZATION_PROFILES:
            normalization = "raw"
        value_hash = str(alias.get("value_hash") or "").strip()
        if not value_hash:
            return None
        normalized = {
            "alias_id": str(alias.get("alias_id") or alias.get("id") or f"alias_{uuid4().hex[:10]}"),
            "kind": kind,
            "format": value_format,
            "normalization": normalization,
            "value_hash": value_hash,
            "masked_value": str(alias.get("masked_value") or ""),
            "source": str(alias.get("source") or "").strip() or None,
            "reader_id": str(alias.get("reader_id") or "").strip() or None,
            "verified": _stored_boolean(alias, "verified", missing=True),
            "enabled": _stored_boolean(alias, "enabled", missing=True),
            "revoked": _stored_boolean(
                alias, "revoked", missing=False, invalid=True
            ),
            "revoked_at": alias.get("revoked_at"),
            "created_at": alias.get("created_at") or _credential_now(),
            "last_seen_at": alias.get("last_seen_at"),
            "legacy_user_credential_id": alias.get("legacy_user_credential_id"),
        }
        # Only aliases registered since each tag has its own content check
        # carry this key; see tag_material_binding_for_alias.
        if "tag_material_binding" in alias:
            normalized["tag_material_binding"] = self._normalize_tag_material_binding(
                alias.get("tag_material_binding")
            )
        return normalized

    def _sync_legacy_credential_identities(self, target: dict, registry: dict) -> None:
        secret = str(registry.get("hmac_secret") or "")
        if not secret:
            return
        identities = registry.setdefault("identities", [])
        existing_legacy_ids = {
            str(alias.get("legacy_user_credential_id"))
            for identity in identities
            for alias in identity.get("aliases", []) or []
            if alias.get("legacy_user_credential_id")
        }
        for user in target.get("users", []) or []:
            for tag in user.get("rfid_tags", []) or []:
                legacy_id = str(tag.get("id") or "")
                uid = _normalize_rfid_uid(tag.get("uid"))
                if not legacy_id or not uid or legacy_id in existing_legacy_ids:
                    continue
                value_hash = _hmac_credential_value(secret, "hardware_uid", "rfid_uid", uid, "upper_hex")
                if not value_hash:
                    continue
                credential_id = f"cred_{legacy_id}"
                identities.append({
                    "credential_id": credential_id,
                    "user_id": user.get("id"),
                    "label": tag.get("label") or "RFID tag",
                    "credential_type": "rfid",
                    "enabled": _stored_boolean(
                        tag, "enabled", missing=True, invalid=False
                    ),
                    "revoked": False,
                    "allowed_actions": _normalize_allowed_actions(tag.get("allowed_actions"), user),
                    "aliases": [{
                        "alias_id": f"alias_{legacy_id}",
                        "kind": "hardware_uid",
                        "format": "rfid_uid",
                        "normalization": "upper_hex",
                        "value_hash": value_hash,
                        "masked_value": tag.get("uid_masked") or _mask_rfid_uid(uid),
                        "source": "legacy_rfid",
                        "reader_id": None,
                        "verified": True,
                        "created_at": tag.get("created_at") or _credential_now(),
                        "last_seen_at": tag.get("last_used_at"),
                        "legacy_user_credential_id": legacy_id,
                    }],
                    "bindings": [],
                    "created_at": tag.get("created_at") or _credential_now(),
                    "updated_at": None,
                    "last_used_at": tag.get("last_used_at"),
                })
                existing_legacy_ids.add(legacy_id)
        existing_fingerprint_ids = {
            str(binding.get("legacy_user_credential_id"))
            for identity in identities
            for binding in identity.get("bindings", []) or []
            if binding.get("legacy_user_credential_id")
        }
        for user in target.get("users", []) or []:
            for fingerprint in user.get("fingerprints", []) or []:
                legacy_id = str(fingerprint.get("id") or "")
                if not legacy_id or legacy_id in existing_fingerprint_ids:
                    continue
                managed_device_id = str(fingerprint.get("managed_device_id") or "").strip()
                try:
                    template_slot = int(fingerprint.get("finger_id"))
                except (TypeError, ValueError):
                    template_slot = -1
                if not managed_device_id or template_slot < 0:
                    continue
                identities.append({
                    "credential_id": f"cred_{legacy_id}",
                    "user_id": user.get("id"),
                    "label": fingerprint.get("label") or f"Fingerprint {template_slot}",
                    "credential_type": "fingerprint",
                    "enabled": _stored_boolean(
                        fingerprint, "enabled", missing=True, invalid=False
                    ),
                    "revoked": False,
                    "allowed_actions": _normalize_allowed_actions(fingerprint.get("allowed_actions"), user),
                    "aliases": [],
                    "bindings": [{
                        "binding_id": f"binding_{legacy_id}",
                        "binding_type": "fingerprint_template",
                        "reader_id": f"esphome_{managed_device_id}",
                        "managed_device_id": managed_device_id,
                        "template_slot": template_slot,
                        "enabled": _stored_boolean(
                            fingerprint, "enabled", missing=True, invalid=False
                        ),
                        "verified": True,
                        "status": "confirmed",
                        "created_at": fingerprint.get("created_at") or _credential_now(),
                        "last_used_at": fingerprint.get("last_used_at"),
                        "last_confidence": fingerprint.get("last_confidence"),
                        "module_binding_id": fingerprint.get("module_binding_id"),
                        "module_generation": fingerprint.get("module_generation") or 0,
                        "owner_incarnation_id": fingerprint.get("owner_incarnation_id"),
                        "legacy_user_credential_id": legacy_id,
                    }],
                    "created_at": fingerprint.get("created_at") or _credential_now(),
                    "updated_at": None,
                    "last_used_at": fingerprint.get("last_used_at"),
                })
                existing_fingerprint_ids.add(legacy_id)

    def get_credential_runtime(self) -> dict:
        self._ensure_credential_schema()
        return self.data.setdefault("security_runtime", {}).setdefault("credential_enrollment", {})

    def clear_credential_enrollment(self) -> None:
        runtime = self.get_credential_runtime()
        runtime.update({
            "active": False,
            "enrollment_token": None,
            "enrollment_id": None,
            "state": None,
            "type": None,
            "credential_type": None,
            "user_id": None,
            "credential_id": None,
            "managed_device_id": None,
            "owner_ha_user_id": None,
            "expected_reader_id": None,
            "expected_source_type": None,
            "expected_alias_kind": None,
            "expected_alias_format": None,
            "expected_normalization": None,
            "first_scan_hash": None,
            "first_scan_masked_value": None,
            "first_scan_source_device_id": None,
            "first_scan_at": None,
            "scan_count": 0,
            "verification_required": True,
            "verification_ready": False,
            "last_error": None,
            "started_at": None,
            "scan_expires_at": None,
            "confirmation_expires_at": None,
            "expires_at": None,
            "finger_id": None,
            "module_binding_id": None,
            "module_generation": 0,
            "num_scans": None,
            "initiated_by": None,
            "label": None,
            "alias_id": None,
            "completed_at": None,
        })
        registry = self.get_credential_identity_registry()
        registry["active_enrollment"] = self.credential_enrollment_public_payload()

    def update_credential_identity_enrollment(self, runtime: dict | None = None) -> dict:
        registry = self.get_credential_identity_registry()
        registry["active_enrollment"] = self.credential_enrollment_public_payload(runtime)
        return registry["active_enrollment"]

    def credential_enrollment_public_payload(self, runtime: dict | None = None) -> dict:
        runtime = runtime if runtime is not None else self.get_credential_runtime()
        enrollment_id = runtime.get("enrollment_id") or runtime.get("enrollment_token")
        return {
            "active": bool(runtime.get("active")),
            "enrollment_id": enrollment_id,
            # Kept for old open panels; both values are the same opaque identifier.
            "enrollment_token": enrollment_id,
            "state": runtime.get("state"),
            "type": runtime.get("type"),
            "credential_type": runtime.get("credential_type"),
            "user_id": runtime.get("user_id"),
            "credential_id": runtime.get("credential_id"),
            "managed_device_id": runtime.get("managed_device_id"),
            "reader_id": runtime.get("expected_reader_id") or runtime.get("reader_id"),
            "expected_source_type": runtime.get("expected_source_type"),
            "expected_alias_kind": runtime.get("expected_alias_kind"),
            "expected_alias_format": runtime.get("expected_alias_format"),
            "expected_normalization": runtime.get("expected_normalization"),
            "verification_required": bool(runtime.get("verification_required", True)),
            "verification_ready": bool(runtime.get("verification_ready", False)),
            "scan_count": int(runtime.get("scan_count") or 0),
            "tag_material_mode": runtime.get("tag_material_mode") or "uid_only",
            "uid_read": bool(runtime.get("uid_read")),
            "ndef_read": bool(runtime.get("ndef_read")),
            "ha_tag_uuid_present": bool(runtime.get("ha_tag_uuid_present")),
            "masked_value": redact_credential_mask(
                runtime.get("first_scan_masked_value") or runtime.get("masked_value")
            ),
            "source_device_id": runtime.get("first_scan_source_device_id"),
            "started_at": runtime.get("started_at"),
            "scan_expires_at": runtime.get("scan_expires_at"),
            "confirmation_expires_at": runtime.get("confirmation_expires_at"),
            "expires_at": runtime.get("expires_at"),
            "finger_id": runtime.get("finger_id"),
            "module_binding_id": runtime.get("module_binding_id"),
            "module_generation": int(runtime.get("module_generation") or 0),
            "num_scans": int(runtime.get("num_scans") or 0),
            "initiated_by": runtime.get("initiated_by"),
            "label": runtime.get("label"),
            "alias_id": runtime.get("alias_id"),
            "completed_at": runtime.get("completed_at"),
            "last_error": runtime.get("last_error"),
            "last_error_reader": copy.deepcopy(runtime.get("last_error_reader")),
        }

    def get_credential_audit_log(self) -> list[dict]:
        self._ensure_credential_schema()
        return self.data.setdefault("credential_audit_log", [])

    def credential_activity_retention_days(self) -> int:
        registry = self.get_credential_identity_registry()
        settings = registry.setdefault("activity_settings", {})
        try:
            value = int(settings.get("retention_days", 30))
        except (TypeError, ValueError):
            value = 30
        value = max(1, min(90, value))
        settings["retention_days"] = value
        return value

    def credential_activity_max_records(self) -> int:
        settings = self.get_credential_identity_registry().setdefault("activity_settings", {})
        try:
            value = int(settings.get("max_records", 1000))
        except (TypeError, ValueError):
            value = 1000
        value = max(20, min(1000, value))
        settings["max_records"] = value
        return value

    def update_credential_activity_settings(self, *, retention_days: int, max_records: int | None = None) -> dict:
        try:
            value = int(retention_days)
        except (TypeError, ValueError) as exc:
            raise ValueError("Credential activity retention must be an integer") from exc
        if value < 1 or value > 90:
            raise ValueError("Credential activity retention must be between 1 and 90 days")
        settings = self.get_credential_identity_registry().setdefault("activity_settings", {})
        settings["retention_days"] = value
        if max_records is not None:
            try:
                record_limit = int(max_records)
            except (TypeError, ValueError) as exc:
                raise ValueError("Credential activity record limit must be an integer") from exc
            if record_limit < 20 or record_limit > 1000:
                raise ValueError("Credential activity record limit must be between 20 and 1000")
            settings["max_records"] = record_limit
        self._prune_credential_audit()
        return dict(settings)

    def clear_credential_activity(self) -> int:
        entries = self.get_credential_audit_log()
        removed = len(entries)
        self.record_history_prune(("credential_audit_log",), entries, [])
        entries.clear()
        return removed

    def delete_credential_activity(self, predicate) -> int:
        entries = self.get_credential_audit_log()
        kept = [entry for entry in entries if not predicate(entry)]
        removed = len(entries) - len(kept)
        self.record_history_prune(("credential_audit_log",), entries, kept)
        entries[:] = kept
        return removed

    def get_credential_identity_registry(self) -> dict:
        self._ensure_credential_schema()
        return self.data.setdefault("credential_identity", {})

    def credential_identity_public_payload(self) -> dict:
        registry = self.get_credential_identity_registry()
        users_by_id = {str(user.get("id")): user for user in self.data.get("users", [])}
        identities: list[dict] = []
        for identity in registry.get("identities", []) or []:
            user = users_by_id.get(str(identity.get("user_id")))
            access = self.evaluate_user_access_window(user)
            public_aliases = []
            for alias in identity.get("aliases", []) or []:
                public_aliases.append({
                    "alias_id": alias.get("alias_id"),
                    "kind": alias.get("kind"),
                    "format": alias.get("format"),
                    "normalization": alias.get("normalization"),
                    "masked_value": redact_credential_mask(alias.get("masked_value")),
                    "source": alias.get("source"),
                    "reader_id": alias.get("reader_id"),
                    "verified": bool(alias.get("verified", True)),
                    "enabled": bool(alias.get("enabled", True)),
                    "revoked": bool(alias.get("revoked", False)),
                    "revoked_at": alias.get("revoked_at"),
                    "created_at": alias.get("created_at"),
                    "last_seen_at": alias.get("last_seen_at"),
                    "legacy_user_credential_id": alias.get("legacy_user_credential_id"),
                    "tag_material_mode": (
                        self.tag_material_binding_for_alias(identity, alias) or {}
                    ).get("mode") or "uid_only",
                })
            identities.append({
                "credential_id": identity.get("credential_id"),
                "credential_type": identity.get("credential_type") or "tag",
                "user_id": identity.get("user_id"),
                "user_name": user.get("name") if user else None,
                "user_role": user.get("role") if user else None,
                "label": identity.get("label"),
                "enabled": bool(identity.get("enabled", True)),
                "revoked": bool(identity.get("revoked", False)),
                "allowed_actions": list(identity.get("allowed_actions") or []),
                "reader_access_mode": identity.get("reader_access_mode") or "all_compatible",
                "allowed_reader_ids": list(identity.get("allowed_reader_ids") or []),
                "default_behavior": identity.get("default_behavior") or "inherit",
                "authorization_window_seconds": self._normalize_credential_window(
                    identity.get("authorization_window_seconds")
                ),
                "grant_scope": self._normalize_credential_grant_scope(identity.get("grant_scope")),
                "control_surface_ids": list(identity.get("control_surface_ids") or []),
                "direct_action_type": identity.get("direct_action_type") or "single",
                "direct_action": identity.get("direct_action"),
                "state_aware_arm_action": identity.get("state_aware_arm_action") or "arm_away",
                "reader_binding_count": sum(
                    1 for binding in registry.get("reader_bindings", []) or []
                    if isinstance(binding, dict)
                    and binding.get("credential_id") == identity.get("credential_id")
                ),
                "aliases": public_aliases,
                "bindings": [
                    {
                        key: binding.get(key)
                        for key in (
                            "binding_id", "binding_type", "reader_id", "managed_device_id",
                            "template_slot", "enabled", "verified", "status", "created_at",
                            "updated_at", "last_used_at", "last_confidence",
                            "module_binding_id", "module_generation",
                            "legacy_user_credential_id", "cleanup_requested_at",
                        )
                    }
                    for binding in identity.get("bindings", []) or []
                    if isinstance(binding, dict)
                ],
                "tag_material_binding": self._tag_material_public_payload(identity),
                "access": access,
                "effective_status": self._credential_effective_status(identity, user, access),
                "created_at": identity.get("created_at"),
                "updated_at": identity.get("updated_at"),
                "last_used_at": identity.get("last_used_at"),
                "last_used_reader_id": identity.get("last_used_reader_id"),
            })
        summary = {
            "total": len(identities),
            "enabled": sum(1 for row in identities if row.get("effective_status") == "active"),
            "disabled": sum(1 for row in identities if row.get("effective_status") == "disabled"),
            "expired": sum(1 for row in identities if row.get("effective_status") == "expired"),
            "scheduled": sum(1 for row in identities if row.get("effective_status") == "scheduled"),
            "needs_attention": sum(1 for row in identities if row.get("effective_status") == "needs_attention"),
        }
        return {
            "schema_version": int(registry.get("schema_version") or 5),
            "summary": summary,
            "authorization_defaults": {
                "behavior": (registry.get("authorization_defaults") or {}).get("behavior"),
                "authorization_window_seconds": (registry.get("authorization_defaults") or {}).get("authorization_window_seconds"),
                "grant_scope": (registry.get("authorization_defaults") or {}).get("grant_scope"),
            },
            "readers": [self._credential_reader_public_payload(reader) for reader in registry.get("readers", []) or []],
            "reader_bindings": [
                {
                    key: binding.get(key)
                    for key in (
                            "binding_id", "credential_id", "reader_id", "enabled", "behavior",
                            "authentication_policy", "additional_verification", "orphaned",
                            "orphaned_at", "orphan_reason",
                        "authorization_window_seconds", "grant_scope", "control_surface_ids",
                        "direct_action_type", "direct_action", "state_aware_arm_action",
                        "created_at", "updated_at", "migration_source",
                    )
                }
                for binding in registry.get("reader_bindings", []) or []
                if isinstance(binding, dict)
            ],
            "identities": identities,
            "relink_required": [
                {
                    key: item.get(key)
                    for key in (
                        "credential_id", "label", "credential_type", "user_id",
                        "enabled", "requires_relink", "alias_count",
                    )
                }
                for item in registry.get("relink_required", [])
                if isinstance(item, dict)
            ],
            "active_enrollment": self.credential_enrollment_public_payload(),
            "pending_action_count": len(self._active_credential_pending_actions()),
            "recent_scans": [
                {
                    key: (
                        redact_credential_mask(value)
                        if key in {"masked_value", "tag_uid_masked"}
                        else value
                    )
                    for key, value in dict(entry).items()
                    if key in _CREDENTIAL_PUBLIC_AUDIT_KEYS
                }
                for entry in (registry.get("recent_scans", []) or [])[-50:]
                if isinstance(entry, dict)
            ],
            "metadata": {
                "supported_source_types": sorted(_CREDENTIAL_READER_SOURCE_TYPES),
                "supported_operation_modes": sorted(_CREDENTIAL_READER_OPERATION_MODES),
                "supported_authorization_behaviors": sorted(_CREDENTIAL_AUTHORIZATION_BEHAVIORS),
                "supported_reader_trust_policies": sorted(_CREDENTIAL_READER_TRUST_POLICIES),
                "supported_reader_security_capabilities": sorted(_CREDENTIAL_READER_SECURITY_CAPABILITIES),
                "supported_reader_lifecycle_states": sorted(_CREDENTIAL_READER_LIFECYCLE_STATES),
                "supported_grant_scopes": sorted(_CREDENTIAL_GRANT_SCOPES),
                "supported_direct_action_types": sorted(_CREDENTIAL_DIRECT_ACTION_TYPES),
                "authorization_window_min_seconds": _CREDENTIAL_AUTHORIZATION_WINDOW_MIN,
                "authorization_window_max_seconds": _CREDENTIAL_AUTHORIZATION_WINDOW_MAX,
                "supported_authentication_policies": sorted(_CREDENTIAL_AUTH_POLICIES),
                "supported_additional_verification": sorted(_CREDENTIAL_ADDITIONAL_VERIFICATION),
                "supported_reader_access_modes": sorted(_CREDENTIAL_READER_ACCESS_MODES),
                "supported_formats": sorted(_CREDENTIAL_FORMATS),
                "supported_normalization_profiles": sorted(_CREDENTIAL_NORMALIZATION_PROFILES),
                "supported_tag_material_modes": sorted(_TAG_MATERIAL_MODES),
                "tag_material_binding_version": _TAG_MATERIAL_BINDING_VERSION,
                "tag_material_canonicalization_version": _TAG_MATERIAL_CANONICALIZATION_VERSION,
                "control_surfaces": self._credential_control_surface_catalog(),
            },
        }

    @staticmethod
    def tag_material_binding_for_alias(identity: dict, alias: dict | None) -> dict | None:
        """Return the content check of one tag, or None when it has none.

        Older registrations kept a single check for the whole credential. It
        still applies to their hardware UID aliases, the only ones a
        content-checking reader could have registered.
        """
        alias = alias or {}
        if "tag_material_binding" in alias:
            binding = alias["tag_material_binding"]
        elif alias.get("format") == "rfid_uid":
            binding = identity.get("tag_material_binding")
        else:
            binding = None
        return binding if isinstance(binding, dict) else None

    @classmethod
    def _tag_material_public_payload(cls, identity: dict) -> dict:
        bindings = [
            cls.tag_material_binding_for_alias(identity, alias)
            for alias in identity.get("aliases", []) or []
            if isinstance(alias, dict) and not alias.get("revoked", False)
        ] or [identity.get("tag_material_binding")]
        # A credential is only as strong as its weakest tag.
        binding = next(
            (row for row in bindings if (row or {}).get("mode") != "uid_ndef_composite"),
            bindings[-1],
        )
        if not isinstance(binding, dict):
            return {
                "mode": "uid_only",
                "legacy_weaker": identity.get("credential_type") in {"tag", "rfid"},
                "upgrade_available": identity.get("credential_type") in {"tag", "rfid"},
            }
        return {
            "version": binding.get("version"),
            "mode": binding.get("mode"),
            "legacy_weaker": binding.get("mode") == "uid_only",
            "upgrade_available": binding.get("mode") == "uid_only",
            "canonicalization_version": binding.get("canonicalization_version"),
            "has_ha_tag_uuid": bool(binding.get("has_ha_tag_uuid")),
            "uid_byte_length": binding.get("uid_byte_length"),
            "ndef_record_count": binding.get("ndef_record_count"),
            "tag_technology": binding.get("tag_technology"),
            "enrolled_reader_id": binding.get("enrolled_reader_id"),
            "uid_fingerprint": str(binding.get("uid_hash") or "")[:12],
            "ndef_fingerprint": str(binding.get("ndef_fingerprint") or "")[:12],
            "composite_fingerprint": str(binding.get("composite_hash") or "")[:12],
            "created_at": binding.get("created_at"),
            "last_verified_at": binding.get("last_verified_at"),
        }

    def _credential_control_surface_catalog(self) -> list[dict]:
        """Return the real interactive destinations that can consume a grant."""
        surfaces = [
            {"id": "smart_alarm_card", "name": "RUBISE Smart Alarm Card", "type": "dashboard_card"},
            {"id": "home_assistant_alarm_control_panel", "name": "Home Assistant alarm controls", "type": "home_assistant"},
            {"id": "rubise_control_api", "name": "RUBISE authenticated control API", "type": "api"},
        ]
        devices = self.data.get("esphome_manager", {}).get("devices", {})
        for managed_id, device in (devices.items() if isinstance(devices, dict) else []):
            if not isinstance(device, dict) or str(device.get("role") or "") != "alarm_panel":
                continue
            surfaces.append({
                "id": str(managed_id),
                "name": str(device.get("label") or device.get("esphome_node_name") or managed_id),
                "type": "managed_alarm_panel",
            })
        mobile_devices = self.data.get("mobile_app", {}).get("devices", {})
        for device_id, device in (
            mobile_devices.items() if isinstance(mobile_devices, dict) else []
        ):
            if (
                not isinstance(device, dict)
                or device.get("status") != "active"
                or device.get("usage_profile") != "shared_alarm_interface"
                or not str(device.get("profile_id") or "").strip()
            ):
                continue
            surfaces.append({
                "id": str(device["profile_id"]),
                "name": str(
                    device.get("admin_alias")
                    or device.get("device_name")
                    or f"Mobile Alarm Panel {str(device_id)[-8:]}"
                ),
                "type": "mobile_alarm_panel",
                "registration_id": str(device_id),
            })
        return surfaces

    def _credential_effective_status(self, identity: dict, user: dict | None, access: dict) -> str:
        if identity.get("revoked"):
            return "revoked"
        if not identity.get("enabled", True) or not user or not user.get("enabled", True):
            return "disabled"
        access_status = str((access or {}).get("status") or "")
        if access_status in {"expired", "scheduled", "disabled"}:
            return access_status
        bindings = identity.get("bindings", []) or []
        if any(binding.get("status") in {"pending_cleanup", "offline", "needs_attention"} for binding in bindings):
            return "needs_attention"
        if not identity.get("aliases") and not bindings:
            return "needs_attention"
        return "active"

    def _credential_reader_public_payload(self, reader: dict) -> dict:
        payload = _credential_public_copy(reader or {})
        source_binding = payload.get("source_binding") if isinstance(payload.get("source_binding"), dict) else {}
        if payload.get("source_type") == "esphome" and source_binding.get("device_id"):
            # The managed ID is a safe stable owner key and is required by the
            # fingerprint-module operation API. Keep it explicit so clients do
            # not have to infer ownership from the reader_id.
            payload["managed_device_id"] = str(source_binding["device_id"])
            payload["reader_ref"] = {
                "reader_id": str(payload.get("reader_id") or ""),
                "managed_device_id": str(source_binding.get("device_id") or ""),
                "owner_incarnation_id": str(
                    payload.get("owner_incarnation_id") or ""
                ),
                "ha_device_id": str(source_binding.get("ha_device_id") or ""),
                "node_name": str(source_binding.get("node_name") or ""),
            }
        protection = payload.get("fingerprint_module_protection")
        if isinstance(protection, dict):
            protection.pop("secret_ref", None)
            protection.pop("last_verified_secret_ref", None)
            protection.pop("staged_operation", None)
            protection.pop("recovery_candidates", None)
            protection.pop("pending_slots", None)
            protection["requires_provisioning"] = bool(
                protection.get("enabled")
                and protection.get("state") != "protected_verified"
            )
        source_type = str(payload.get("source_type") or "")
        policy = payload.get("authorization_policy") if isinstance(payload.get("authorization_policy"), dict) else {}
        behavior = str(policy.get("behavior") or "inherit")
        trust_level = str(policy.get("trust_level") or "untrusted")
        capability = str(payload.get("security_capability") or "untrusted")
        lifecycle = str(payload.get("lifecycle_state") or "active")
        accepted_formats = []
        capabilities = payload.get("capabilities") if isinstance(payload.get("capabilities"), dict) else {}
        if isinstance(capabilities.get("accepted_formats"), list):
            accepted_formats = list(capabilities.get("accepted_formats") or [])
        payload["metadata"] = {
            "can_identify": capability != "untrusted" and lifecycle not in {"removed", "orphaned", "replaced"},
            "can_authorize_next_action": capability in {"authentication", "direct_action"} and lifecycle == "active",
            "can_run_direct_action": capability == "direct_action" and lifecycle == "active",
            "configured_behavior": behavior,
            "trust_policy": trust_level,
            "security_capability": capability,
            "lifecycle_state": lifecycle,
            "can_enroll": bool(payload.get("enrollment_enabled", True)),
            "compatibility": self._credential_reader_compatibility(source_type, accepted_formats),
        }
        return payload

    def _credential_reader_compatibility(self, source_type: str, accepted_formats: list[str]) -> list[str]:
        labels: list[str] = []
        formats = set(accepted_formats or [])
        if source_type in {"home_assistant_tag", "companion_app"} or "ha_tag_id" in formats:
            labels.append("home_assistant_tag")
        if formats.intersection({"rfid_uid", "nfc_uid", "esphome_rfid_uid"}):
            labels.append("hardware_uid")
        if source_type == "mqtt" or "mqtt_uid" in formats:
            labels.append("mqtt_uid")
        return labels or ["external_uid"]

    def normalize_credential_value(self, value: str | None, profile: str | None = "raw") -> str:
        return _normalize_credential_value(value, profile)

    def mask_credential_value(self, value: str | None, profile: str | None = "raw") -> str:
        return _mask_credential_value(value, profile)

    def credential_value_hash(
        self,
        kind: str,
        value_format: str,
        value: str | None,
        normalization: str | None = "raw",
    ) -> str:
        registry = self.get_credential_identity_registry()
        return _hmac_credential_value(
            str(registry.get("hmac_secret") or ""),
            kind,
            value_format,
            value,
            normalization,
        )

    def find_credential_reader(self, reader_id: str | None) -> dict | None:
        if not reader_id:
            return None
        wanted = str(reader_id)
        registry = self.get_credential_identity_registry()
        for reader in registry.get("readers", []) or []:
            if not isinstance(reader, dict):
                continue
            if reader.get("reader_id") == wanted:
                return reader
            aliases = reader.get("reader_id_aliases") or []
            if wanted in {str(value) for value in aliases}:
                return reader
        return None

    def find_credential_reader_exact(
        self,
        reader_id: str | None,
        owner_incarnation_id: str | None,
    ) -> dict | None:
        """Resolve a reader only when both server-issued identity parts match."""
        normalized_reader_id = str(reader_id or "").strip()
        normalized_incarnation = str(owner_incarnation_id or "").strip()
        if not normalized_reader_id or not normalized_incarnation:
            return None
        reader = self.find_credential_reader(normalized_reader_id)
        if not reader or not hmac.compare_digest(
            str(reader.get("owner_incarnation_id") or ""),
            normalized_incarnation,
        ):
            return None
        return reader

    def find_credential_reader_by_source(
        self,
        source_type: str,
        source_key: str,
        source_value: str,
        *,
        allow_fallback: bool = False,
        owner_incarnation_id: str | None = None,
    ) -> dict | None:
        registry = self.get_credential_identity_registry()
        source_value = str(source_value or "").strip()
        incarnation = str(owner_incarnation_id or "").strip()
        fallback = None
        matches: list[dict] = []
        for reader in registry.get("readers", []) or []:
            if reader.get("source_type") != source_type:
                continue
            binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
            binding_value = str(binding.get(source_key) or "").strip()
            if source_value and binding_value == source_value:
                if incarnation and not hmac.compare_digest(
                    str(reader.get("owner_incarnation_id") or ""), incarnation
                ):
                    continue
                matches.append(reader)
                continue
            if allow_fallback and not binding_value and fallback is None:
                fallback = reader
        live = [
            row for row in matches
            if str(row.get("lifecycle_state") or "active")
            not in {"removed", "orphaned", "replaced"}
        ]
        if len(live) == 1:
            return live[0]
        if len(matches) == 1:
            return matches[0]
        if matches:
            return None
        return fallback if allow_fallback else None

    def fingerprint_module_protection_for_device(
        self,
        managed_device_id: str,
        *,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict | None, dict | None]:
        """Return an unambiguous ESPHome reader projection and protection."""
        managed_id = str(managed_device_id or "").strip()
        incarnation = str(owner_incarnation_id or "").strip()
        candidates = []
        for reader in self.get_credential_identity_registry().get("readers", []) or []:
            if not isinstance(reader, dict) or reader.get("source_type") != "esphome":
                continue
            binding = reader.get("source_binding") if isinstance(
                reader.get("source_binding"), dict
            ) else {}
            if str(binding.get("device_id") or "").strip() != managed_id:
                continue
            if incarnation and not hmac.compare_digest(
                str(reader.get("owner_incarnation_id") or ""), incarnation
            ):
                continue
            candidates.append(reader)
        if len(candidates) != 1:
            return None, None
        reader = candidates[0]
        protection = reader.get("fingerprint_module_protection")
        return reader, protection if isinstance(protection, dict) else None

    def fingerprint_module_protection_for_reader(
        self,
        reader_id: str,
        owner_incarnation_id: str,
    ) -> tuple[dict | None, dict | None]:
        reader = self.find_credential_reader_exact(reader_id, owner_incarnation_id)
        if not reader or reader.get("source_type") != "esphome":
            return None, None
        protection = reader.get("fingerprint_module_protection")
        return reader, protection if isinstance(protection, dict) else None

    def tag_material_hash(self, purpose: str, value: str | None) -> str:
        """Return a domain-separated HMAC without retaining raw tag material."""
        registry = self.get_credential_identity_registry()
        secret = str(registry.get("hmac_secret") or "")
        normalized_purpose = str(purpose or "").strip().lower()
        material = str(value or "")
        if not secret or not normalized_purpose or not material:
            return ""
        return hmac.new(
            secret.encode("utf-8"),
            f"tag-material:v1:{normalized_purpose}:{material}".encode("utf-8"),
            hashlib.sha256,
        ).hexdigest()

    def set_tag_material_binding(
        self, credential_id: str, binding: dict, *, alias_id: str
    ) -> dict:
        """Store what one tag must contain. Other tags keep their own check."""
        identity = self.get_credential_identity_by_id(credential_id)
        if not identity:
            raise KeyError("Credential identity not found")
        alias = next(
            (row for row in identity.get("aliases", []) or [] if row.get("alias_id") == alias_id),
            None,
        )
        if not alias:
            raise KeyError("Credential alias not found")
        normalized = self._normalize_tag_material_binding(binding)
        if not normalized:
            raise ValueError("tag_material_binding_invalid")
        alias["tag_material_binding"] = normalized
        identity["updated_at"] = _credential_now()
        return normalized

    def update_fingerprint_module_protection(
        self,
        managed_device_id: str,
        protection: dict,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict, dict]:
        if reader_id or owner_incarnation_id:
            reader, _current = self.fingerprint_module_protection_for_reader(
                str(reader_id or ""), str(owner_incarnation_id or "")
            )
            if reader:
                binding = reader.get("source_binding") if isinstance(
                    reader.get("source_binding"), dict
                ) else {}
                if not hmac.compare_digest(
                    str(binding.get("device_id") or ""),
                    str(managed_device_id or ""),
                ):
                    reader = None
        else:
            reader, _current = self.fingerprint_module_protection_for_device(
                managed_device_id
            )
        if not reader:
            raise KeyError("fingerprint_reader_not_found")
        updated = dict(reader)
        updated["fingerprint_module_protection"] = protection
        normalized = self.upsert_credential_reader(updated)
        return normalized, normalized["fingerprint_module_protection"]

    def suspend_fingerprint_bindings_for_device(
        self, managed_device_id: str, *, reason: str = "replacement_suspected"
    ) -> int:
        changed = 0
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            for binding in identity.get("bindings", []) or []:
                if not isinstance(binding, dict):
                    continue
                if str(binding.get("managed_device_id") or "") != str(managed_device_id):
                    continue
                if (
                    not binding.get("enabled", True)
                    or binding.get("status", "confirmed") == "retired"
                ):
                    continue
                binding["verified"] = False
                binding["status"] = "needs_attention"
                binding["failure_reason"] = str(reason or "replacement_suspected")[:80]
                binding["updated_at"] = _credential_now()
                changed += 1
        return changed

    @staticmethod
    def _apply_reader_field_changes(incoming: dict, existing: dict) -> None:
        """Carry a changed top-level field into the policy that is enforced.

        The MQTT page sends the reader back with only the older top-level
        field changed. The nested policy wins when the reader is normalized,
        so without this the change would be dropped. A policy value changed
        in the same request keeps priority.
        """
        policy = incoming.get("authorization_policy")
        stored = existing.get("authorization_policy")
        if not isinstance(policy, dict) or not isinstance(stored, dict):
            return
        verification = {"tag_only": "credential_only", "tag_then_pin": "credential_then_pin"}
        behaviors = {
            "identity_only": "identify_only",
            "authenticate_pending_action": "authorize_next_action",
            "direct_action": "direct_action",
        }

        def changed(field: str) -> bool:
            return field in incoming and incoming.get(field) != existing.get(field)

        def untouched(*fields: str) -> bool:
            return all(policy.get(field) == stored.get(field) for field in fields)

        if untouched("authentication_policy", "additional_verification"):
            value = (
                verification.get(incoming.get("authentication_policy"))
                if changed("authentication_policy")
                else incoming.get("additional_verification")
                if changed("additional_verification")
                else None
            )
            if value:
                policy["additional_verification"] = value
        if changed("operation_mode") and untouched("behavior"):
            behavior = behaviors.get(incoming.get("operation_mode"))
            if behavior:
                policy["behavior"] = behavior
                if untouched("grant_scope"):
                    AlarmStorage._open_unlinked_mqtt_reader_scope(
                        existing.get("source_type"), policy
                    )
        if policy.get("behavior") != stored.get("behavior"):
            # Choosing a mode anywhere settles which one is right.
            incoming["unapplied_operation_mode"] = None

    def upsert_credential_reader(self, reader: dict) -> dict:
        registry = self.get_credential_identity_registry()
        incoming = copy.deepcopy(reader)
        incoming_reader_id = str(
            incoming.get("reader_id") or incoming.get("id") or ""
        ).strip()
        existing = self.find_credential_reader(incoming_reader_id)
        if existing:
            stored_incarnation = str(
                existing.get("owner_incarnation_id") or ""
            ).strip()
            supplied_incarnation = str(
                incoming.get("owner_incarnation_id") or ""
            ).strip()
            if (
                supplied_incarnation
                and stored_incarnation
                and not hmac.compare_digest(
                    supplied_incarnation, stored_incarnation
                )
            ):
                raise ValueError("credential_reader_incarnation_immutable")
            if stored_incarnation:
                incoming["owner_incarnation_id"] = stored_incarnation
            existing_binding = existing.get("source_binding") if isinstance(
                existing.get("source_binding"), dict
            ) else {}
            incoming_binding = incoming.get("source_binding") if isinstance(
                incoming.get("source_binding"), dict
            ) else {}
            stored_device_id = str(existing_binding.get("device_id") or "").strip()
            supplied_device_id = str(incoming_binding.get("device_id") or "").strip()
            if (
                existing.get("source_type") == "esphome"
                and supplied_device_id
                and stored_device_id
                and not hmac.compare_digest(supplied_device_id, stored_device_id)
            ):
                raise ValueError("credential_reader_owner_immutable")
            self._apply_reader_field_changes(incoming, existing)
        normalized = self._normalize_credential_reader(incoming)
        if not normalized:
            raise ValueError("Reader configuration is invalid")
        if resource_is_suppressed(
            self.data,
            "credential_reader",
            resource_id=str(normalized.get("reader_id") or ""),
            source_identity=str(normalized.get("reader_id") or ""),
        ):
            raise ValueError("lifecycle_resource_suppressed_forget_required")
        normalized["updated_at"] = _credential_now()
        readers = registry.setdefault("readers", [])
        for idx, existing in enumerate(readers):
            if existing.get("reader_id") == normalized.get("reader_id"):
                normalized["created_at"] = existing.get("created_at") or normalized["created_at"]
                existing_lifecycle = str(existing.get("lifecycle_state") or "active")
                if (
                    existing_lifecycle in {"removed", "orphaned", "replaced"}
                    and not bool(incoming.get("restore_removed", False))
                ):
                    normalized["enabled"] = False
                    normalized["lifecycle_state"] = existing_lifecycle
                    normalized["lifecycle_reason"] = existing.get("lifecycle_reason")
                    normalized["removed_at"] = existing.get("removed_at")
                    normalized["replaced_by_reader_id"] = existing.get("replaced_by_reader_id")
                readers[idx] = normalized
                return normalized
        readers.append(normalized)
        return normalized

    def remove_credential_reader(
        self,
        reader_id: str,
        *,
        reason: str = "owner_removed",
    ) -> dict:
        """Retire a reader without destroying identity policy or audit history."""
        registry = self.get_credential_identity_registry()
        readers = registry.setdefault("readers", [])
        reader = next((row for row in readers if row.get("reader_id") == reader_id), None)
        if not reader:
            raise KeyError("Reader not found")
        now = _credential_now()
        reader["enabled"] = False
        reader["lifecycle_state"] = "removed"
        reader["lifecycle_reason"] = str(reason or "owner_removed")[:64]
        reader["removed_at"] = now
        for row in registry.get("reader_bindings", []) or []:
            if isinstance(row, dict) and row.get("reader_id") == reader_id:
                row["enabled"] = False
                row["orphaned"] = True
                row["orphaned_at"] = now
                row["orphan_reason"] = "reader_removed"
        registry["pending_actions"] = [
            row for row in registry.get("pending_actions", []) or []
            if not isinstance(row, dict) or row.get("reader_id") != reader_id
        ]
        return reader

    def _reconcile_orphaned_esphome_fingerprint_authority(self) -> dict:
        """Retire fingerprint authority whose stable ESPHome owner is gone.

        A same-named or rediscovered node is a new security incarnation. Old
        slot credentials must remain historical and must never bind to it.
        """
        manager = self.get_esphome_manager()
        active = manager.get("devices", {})
        excluded = manager.get("excluded_devices", {})
        active = active if isinstance(active, dict) else {}
        excluded = excluded if isinstance(excluded, dict) else {}
        known_owner_ids = {
            str(value)
            for value in (*active.keys(), *excluded.keys())
            if str(value)
        }
        now = _credential_now()
        retired_ids: set[str] = set()

        for user in self.data.get("users", []) or []:
            if not isinstance(user, dict):
                continue
            for fingerprint in user.get("fingerprints", []) or []:
                if not isinstance(fingerprint, dict):
                    continue
                owner_id = str(fingerprint.get("managed_device_id") or "").strip()
                if (
                    not owner_id.startswith("esphome_dev_")
                    or owner_id in known_owner_ids
                    or str(fingerprint.get("lifecycle_state") or "active") == "retired"
                ):
                    continue
                fingerprint.update({
                    "enabled": False,
                    "lifecycle_state": "retired",
                    "retired_at": now,
                    "retired_reason": "source_device_missing",
                    "module_binding_id": None,
                    "module_generation": 0,
                })
                legacy_id = str(fingerprint.get("id") or "").strip()
                if legacy_id:
                    retired_ids.add(legacy_id)

        registry = self.get_credential_identity_registry()
        for identity in registry.get("identities", []) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            identity_changed = False
            for binding in identity.get("bindings", []) or []:
                if not isinstance(binding, dict):
                    continue
                owner_id = str(binding.get("managed_device_id") or "").strip()
                if (
                    not owner_id.startswith("esphome_dev_")
                    or owner_id in known_owner_ids
                    or str(binding.get("status") or "confirmed") == "retired"
                ):
                    continue
                binding.update({
                    "enabled": False,
                    "verified": False,
                    "status": "retired",
                    "retired_at": now,
                    "retired_reason": "source_device_missing",
                    "module_binding_id": None,
                    "module_generation": 0,
                })
                identity_changed = True
            if identity_changed:
                credential_id = str(identity.get("credential_id") or "").strip()
                if credential_id:
                    retired_ids.add(credential_id)
                usable = any(
                    isinstance(item, dict)
                    and item.get("enabled", True)
                    and item.get("verified", True)
                    and item.get("status", "confirmed") == "confirmed"
                    for item in identity.get("bindings", []) or []
                )
                if not usable:
                    identity.update({
                        "enabled": False,
                        "revoked": True,
                        "revoked_at": now,
                        "revocation_reason": "source_device_missing",
                    })

        runtime = self.get_credential_runtime()
        runtime_owner_id = str(runtime.get("managed_device_id") or "").strip()
        enrollment_cleared = bool(
            runtime_owner_id.startswith("esphome_dev_")
            and runtime_owner_id not in known_owner_ids
        )
        if enrollment_cleared:
            self.clear_credential_enrollment()
        return {
            "changed": bool(retired_ids or enrollment_cleared),
            "retired_fingerprint_credential_ids": sorted(retired_ids),
            "orphaned_enrollment_cleared": enrollment_cleared,
        }


    def reconcile_credential_reader_source_owners(
        self,
        *,
        ha_device_ids: set[str] | None = None,
    ) -> dict:
        """Fail closed when a derived reader no longer has its source owner.

        ESPHome readers mirror the canonical managed-device registry. Home
        Assistant and Companion readers mirror HA's device registry when that
        registry was available to the caller. MQTT readers own their topic
        binding directly, so only an invalid binding is suspended here.
        """
        registry = self.get_credential_identity_registry()
        managed = self.get_esphome_manager().get("devices", {})
        managed = managed if isinstance(managed, dict) else {}
        excluded_managed = self.get_esphome_manager().get("excluded_devices", {})
        excluded_managed = excluded_managed if isinstance(excluded_managed, dict) else {}
        known_ha_devices = (
            {str(value) for value in ha_device_ids if str(value)}
            if ha_device_ids is not None
            else None
        )
        retirements: list[tuple[str, str]] = []
        suspended: list[str] = []
        recovered: list[str] = []
        now = _credential_now()

        for reader in list(registry.get("readers", []) or []):
            if not isinstance(reader, dict):
                continue
            reader_id = str(reader.get("reader_id") or "")
            lifecycle = str(reader.get("lifecycle_state") or "active")
            if lifecycle in {"removed", "orphaned", "replaced"}:
                continue
            source_type = str(reader.get("source_type") or "")
            binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
            device_id = str(binding.get("device_id") or "").strip()

            retire_reason = None
            suspend_reason = None
            if source_type == "esphome" and device_id:
                owner = managed.get(device_id)
                excluded_owner = excluded_managed.get(device_id)
                if not isinstance(owner, dict) and isinstance(excluded_owner, dict):
                    suspend_reason = "source_device_excluded"
                elif not isinstance(owner, dict):
                    retire_reason = "source_device_removed"
                elif str(owner.get("role") or "") not in {"alarm_panel", "credential_reader"}:
                    retire_reason = "source_role_changed"
                elif not owner.get("enabled", True):
                    suspend_reason = "source_device_disabled"
            elif (
                source_type in {"home_assistant_tag", "companion_app"}
                and device_id
                and known_ha_devices is not None
                and device_id not in known_ha_devices
            ):
                retire_reason = "source_device_removed"
            elif source_type == "mqtt":
                topic = str(binding.get("topic") or "").strip()
                if not topic or "+" in topic or "#" in topic:
                    suspend_reason = "source_binding_invalid"

            if retire_reason:
                retirements.append((reader_id, retire_reason))
                continue
            if suspend_reason:
                if lifecycle != "unavailable" or reader.get("enabled", True) or reader.get("lifecycle_reason") != suspend_reason:
                    reader["enabled"] = False
                    reader["lifecycle_state"] = "unavailable"
                    reader["lifecycle_reason"] = suspend_reason
                    reader["updated_at"] = now
                    suspended.append(reader_id)
                continue
            if lifecycle == "unavailable" and str(reader.get("lifecycle_reason") or "") in {
                "source_device_disabled", "source_binding_invalid",
                "source_device_excluded",
            }:
                # Source recovery never restores authority automatically.
                reader["enabled"] = False
                reader["lifecycle_state"] = "disabled"
                reader["lifecycle_reason"] = None
                reader["updated_at"] = now
                recovered.append(reader_id)

        # Retiring rebuilds every registry row, so it must follow the edits
        # above: they would otherwise land on discarded copies.
        for reader_id, reason in retirements:
            self.remove_credential_reader(reader_id, reason=reason)
        retired = [reader_id for reader_id, _reason in retirements]

        orphaned = self._reconcile_orphaned_esphome_fingerprint_authority()
        return {
            "changed": bool(
                retired or suspended or recovered or orphaned.get("changed")
            ),
            "purged_reader_ids": [],
            "retired_reader_ids": retired,
            "suspended_reader_ids": suspended,
            "recovered_reader_ids": recovered,
            "retired_fingerprint_credential_ids": orphaned.get(
                "retired_fingerprint_credential_ids", []
            ),
            "orphaned_enrollment_cleared": bool(
                orphaned.get("orphaned_enrollment_cleared")
            ),
        }

    def purge_esphome_fingerprint_reader_dependencies(
        self,
        managed_device_id: str,
        *,
        owner_incarnation_id: str | None = None,
        cleanup: list[str] | tuple[str, ...] | None = None,
        delete_slot: int | None = None,
    ) -> dict:
        """Retire fingerprint authority while preserving redacted history."""
        managed_id = str(managed_device_id or "").strip()
        incarnation = str(owner_incarnation_id or "").strip()
        now = _credential_now()
        registry = self.get_credential_identity_registry()
        reader, protection = self.fingerprint_module_protection_for_device(
            managed_id,
            owner_incarnation_id=incarnation or None,
        )
        if not reader and managed_id:
            matching = [
                row
                for row in registry.get("readers", []) or []
                if isinstance(row, dict)
                and row.get("source_type") == "esphome"
                and str((row.get("source_binding") or {}).get("device_id") or "")
                == managed_id
            ]
            if matching and incarnation:
                raise ValueError("fingerprint_reader_reference_not_found")
            if len(matching) > 1:
                raise ValueError("fingerprint_reader_reference_ambiguous")
            # No reader at all: a relay, siren or sensor board has none to retire.
        reader_id = str((reader or {}).get("reader_id") or "")
        source_binding = (
            (reader or {}).get("source_binding")
            if isinstance((reader or {}).get("source_binding"), dict)
            else {}
        )
        protection = protection or {}
        secret_ref = str(protection.get("secret_ref") or "").strip()

        retired_legacy = 0
        for user in self.data.get("users", []) or []:
            for fingerprint in user.get("fingerprints", []) or []:
                if str(fingerprint.get("managed_device_id") or "") != managed_id:
                    continue
                binding_incarnation = str(fingerprint.get("owner_incarnation_id") or "").strip()
                if incarnation and binding_incarnation and binding_incarnation != incarnation:
                    continue
                fingerprint.update({
                    "enabled": False,
                    "lifecycle_state": "retired",
                    "retired_at": now,
                    "retired_reason": "reader_purged",
                    "owner_incarnation_id": binding_incarnation or incarnation or None,
                })
                retired_legacy += 1

        retired_bindings = 0
        retired_credentials: set[str] = set()
        for identity in registry.get("identities", []) or []:
            identity_changed = False
            for binding in identity.get("bindings", []) or []:
                if str(binding.get("managed_device_id") or "") != managed_id:
                    continue
                binding_incarnation = str(binding.get("owner_incarnation_id") or "").strip()
                if incarnation and binding_incarnation and binding_incarnation != incarnation:
                    continue
                binding.update({
                    "enabled": False, "verified": False, "status": "retired",
                    "retired_at": now, "retired_reason": "reader_purged",
                    "owner_incarnation_id": binding_incarnation or incarnation or None,
                    "module_binding_id": None, "module_generation": 0,
                })
                retired_bindings += 1
                identity_changed = True
            if identity_changed:
                credential_id = str(identity.get("credential_id") or "")
                if credential_id:
                    retired_credentials.add(credential_id)
                usable = any(
                    item.get("enabled", True) and item.get("status") == "confirmed"
                    for item in identity.get("bindings", []) or []
                )
                if not usable:
                    identity.update({
                        "enabled": False, "revoked": True, "revoked_at": now,
                        "revocation_reason": "reader_purged",
                    })

        if reader_id:
            self.remove_credential_reader(reader_id, reason="source_device_purged")
            self.forget_credential_reader(reader_id)
        runtime = self.get_credential_runtime()
        enrollment_cancelled = bool(
            runtime.get("active")
            and str(runtime.get("managed_device_id") or "") == managed_id
        )
        if enrollment_cancelled:
            self.clear_credential_enrollment()
        return {
            "reader_ids": [reader_id] if reader_id else [],
            "credential_ids": sorted(retired_credentials),
            "secret_refs": [secret_ref] if secret_ref else [],
            "owner_incarnation_id": incarnation or str(
                (reader or {}).get("owner_incarnation_id") or ""
            ) or None,
            "ha_device_id": str(
                source_binding.get("ha_device_id") or ""
            ) or None,
            "node_name": str(
                source_binding.get("node_name")
                or source_binding.get("esphome_node_name")
                or ""
            ) or None,
            "module_binding_id": str(
                protection.get("module_binding_id") or ""
            ) or None,
            "module_generation": int(protection.get("generation") or 0),
            "security_method": str(
                protection.get("desired_method")
                or protection.get("security_method")
                or ""
            ) or None,
            "component_protocol_version": (
                int(protection.get("component_protocol_version") or 0)
                or None
            ),
            "firmware_protocol_version": (
                int(
                    protection.get("firmware_protocol_version")
                    or protection.get("protocol_version")
                    or 0
                )
                or None
            ),
            "pending_hardware_cleanup": bool(secret_ref),
            "cleanup": list(cleanup) if cleanup is not None else ["delete_all", "reset_security"],
            "delete_slot": (
                int(delete_slot) if delete_slot is not None else None
            ),
            "retired_legacy_fingerprints": retired_legacy,
            "retired_fingerprint_bindings": retired_bindings,
            "enrollment_cancelled": enrollment_cancelled,
        }

    def restore_credential_reader(self, reader_id: str) -> dict:
        """Restore a retained reader as disabled and non-authorizing."""
        registry = self.get_credential_identity_registry()
        reader = self.find_credential_reader(reader_id)
        if not reader:
            raise KeyError("Reader not found")
        if str(reader.get("lifecycle_state") or "active") not in {"removed", "orphaned", "replaced"}:
            return reader
        reader["enabled"] = False
        reader["lifecycle_state"] = "disabled"
        reader["lifecycle_reason"] = None
        reader["removed_at"] = None
        reader["replaced_by_reader_id"] = None
        reader["updated_at"] = _credential_now()
        # Pair overrides stay disabled/orphaned. Restoring transport must never
        # silently restore authorization; an administrator reviews each pair.
        for row in registry.get("reader_bindings", []) or []:
            if isinstance(row, dict) and row.get("reader_id") == reader_id:
                row["enabled"] = False
        return reader

    def forget_credential_reader(self, reader_id: str) -> dict:
        registry = self.get_credential_identity_registry()
        readers = registry.setdefault("readers", [])
        reader = next((row for row in readers if row.get("reader_id") == reader_id), None)
        if not reader:
            raise KeyError("Reader not found")
        if str(reader.get("lifecycle_state") or "active") not in {"removed", "orphaned", "replaced"}:
            raise ValueError("Only removed, orphaned, or replaced readers can be forgotten")
        readers.remove(reader)
        registry["reader_bindings"] = [
            row for row in registry.get("reader_bindings", []) or []
            if not isinstance(row, dict) or row.get("reader_id") != reader_id
        ]
        return reader

    def get_credential_reader_binding(self, credential_id: str, reader_id: str) -> dict | None:
        registry = self.get_credential_identity_registry()
        return next((
            row for row in registry.get("reader_bindings", []) or []
            if isinstance(row, dict)
            and row.get("credential_id") == credential_id
            and row.get("reader_id") == reader_id
        ), None)

    def upsert_credential_reader_binding(self, binding: dict) -> dict:
        registry = self.get_credential_identity_registry()
        normalized = self._normalize_credential_reader_binding(binding)
        if not normalized:
            raise ValueError("Credential reader binding is invalid")
        if not self.get_credential_identity_by_id(normalized["credential_id"]):
            raise KeyError("Credential identity not found")
        reader = self.find_credential_reader(normalized["reader_id"])
        if not reader:
            raise KeyError("Credential reader not found")
        if str(reader.get("lifecycle_state") or "active") != "active" or not reader.get("enabled", True):
            raise ValueError("Credential reader is not active")
        normalized["updated_at"] = _credential_now()
        rows = registry.setdefault("reader_bindings", [])
        for index, existing in enumerate(rows):
            same_id = existing.get("binding_id") == normalized.get("binding_id")
            same_pair = (
                existing.get("credential_id") == normalized.get("credential_id")
                and existing.get("reader_id") == normalized.get("reader_id")
            )
            if same_id or same_pair:
                normalized["binding_id"] = existing.get("binding_id") or normalized["binding_id"]
                normalized["created_at"] = existing.get("created_at") or normalized["created_at"]
                rows[index] = normalized
                return normalized
        rows.append(normalized)
        return normalized

    def remove_credential_reader_binding(self, binding_id: str) -> dict:
        rows = self.get_credential_identity_registry().setdefault("reader_bindings", [])
        binding = next((row for row in rows if row.get("binding_id") == binding_id), None)
        if not binding:
            raise KeyError("Credential reader binding not found")
        rows.remove(binding)
        return binding

    def update_credential_authorization_defaults(self, payload: dict) -> dict:
        defaults = self.get_credential_identity_registry().setdefault("authorization_defaults", {})
        candidate = copy.deepcopy(defaults)
        if "behavior" in payload:
            candidate["behavior"] = self._validate_credential_choice(
                payload.get("behavior"),
                _CREDENTIAL_AUTHORIZATION_BEHAVIORS - {"inherit"},
                "Credential authorization behavior",
            )
        if "authorization_window_seconds" in payload:
            candidate["authorization_window_seconds"] = self._normalize_credential_window(
                payload.get("authorization_window_seconds"), strict=True
            )
        if "grant_scope" in payload:
            candidate["grant_scope"] = self._validate_credential_choice(
                payload.get("grant_scope"),
                _CREDENTIAL_GRANT_SCOPES,
                "Credential grant scope",
            )
        restore_mapping_in_place(defaults, candidate)
        return defaults

    def credential_effective_authorization_policy(self, reader: dict, identity: dict) -> dict:
        """Resolve pair override, credential default, reader default, then system fallback."""
        registry = self.get_credential_identity_registry()
        defaults = registry.get("authorization_defaults") if isinstance(registry.get("authorization_defaults"), dict) else {}
        binding = self.get_credential_reader_binding(
            str(identity.get("credential_id") or ""), str(reader.get("reader_id") or "")
        )
        binding = binding if binding and binding.get("enabled", True) and not binding.get("orphaned") else None
        binding_behavior = self._normalize_credential_behavior(
            (binding or {}).get("behavior"), fallback="inherit", allow_inherit=True
        )
        reader_policy = reader.get("authorization_policy") if isinstance(reader.get("authorization_policy"), dict) else {}
        reader_behavior = self._normalize_credential_behavior(
            reader_policy.get("behavior"), fallback="inherit", allow_inherit=True
        )
        identity_behavior = self._normalize_credential_behavior(
            identity.get("default_behavior"), fallback="inherit", allow_inherit=True
        )
        if binding_behavior != "inherit":
            owner = binding
            behavior = binding_behavior
            source = "reader_binding"
        elif identity_behavior != "inherit":
            owner = identity
            behavior = identity_behavior
            source = "credential"
        elif reader_behavior != "inherit":
            owner = reader_policy
            behavior = reader_behavior
            source = "reader_default"
        else:
            owner = defaults
            behavior = self._normalize_credential_behavior(
                defaults.get("behavior"), fallback="identify_only", allow_inherit=False
            )
            source = "system_default"
        binding_verification = str((binding or {}).get("authentication_policy") or "inherit")
        authentication_policy = (
            binding_verification if binding_verification in _CREDENTIAL_AUTH_POLICIES
            else str(reader_policy.get("authentication_policy") or reader.get("authentication_policy") or "tag_only")
        )
        additional_verification = {
            "tag_only": "credential_only",
            "tag_then_pin": "credential_then_pin",
        }.get(authentication_policy, "credential_only")
        lifecycle = str(reader.get("lifecycle_state") or "active")
        capability = str(reader.get("security_capability") or "untrusted")
        access_mode = str(identity.get("reader_access_mode") or "all_compatible")
        allowed_reader_ids = [str(value) for value in identity.get("allowed_reader_ids", []) or []]
        reader_access_allowed = access_mode == "all_compatible" or (
            access_mode == "selected" and str(reader.get("reader_id") or "") in allowed_reader_ids
        )
        return {
            "behavior": behavior,
            "source": source,
            "binding_id": (binding or {}).get("binding_id"),
            "trust_level": str(reader_policy.get("trust_level") or "untrusted"),
            "authentication_policy": authentication_policy,
            "additional_verification": additional_verification,
            "security_capability": capability,
            "reader_lifecycle_state": lifecycle,
            "reader_access_mode": access_mode,
            "reader_access_allowed": reader_access_allowed,
            "reader_ready": bool(reader.get("enabled", True)) and lifecycle == "active",
            "authorization_window_seconds": self._normalize_credential_window(
                owner.get("authorization_window_seconds")
            ),
            "grant_scope": self._normalize_credential_grant_scope(owner.get("grant_scope")),
            "control_surface_ids": list(owner.get("control_surface_ids") or []),
            "direct_action_type": str(owner.get("direct_action_type") or reader_policy.get("direct_action_type") or "single"),
            "direct_action": owner.get("direct_action") or reader_policy.get("direct_action"),
            "state_aware_arm_action": owner.get("state_aware_arm_action") or reader_policy.get("state_aware_arm_action") or "arm_away",
        }

    def _active_credential_pending_actions(self) -> list[dict]:
        registry = self.get_credential_identity_registry()
        now = utcnow()
        candidates: list[dict] = []
        for pending in registry.get("pending_actions", []) or []:
            if not isinstance(pending, dict):
                continue
            pending_id = str(pending.get("pending_action_id") or "").strip()
            expires_at = _datetime_from_iso(pending.get("expires_at"))
            # Pending actions are security capabilities. Corrupt legacy rows
            # without an identity or a valid expiry must fail closed rather
            # than remain usable forever.
            if not pending_id or not expires_at or expires_at <= now:
                continue
            candidates.append(pending)
        counts: dict[str, int] = {}
        for pending in candidates:
            pending_id = str(pending.get("pending_action_id") or "").strip()
            counts[pending_id] = counts.get(pending_id, 0) + 1
        # Ambiguous duplicated capabilities are also unusable. New writes
        # reject duplicates below, while this handles damaged older stores.
        active = [
            pending
            for pending in candidates
            if counts.get(str(pending.get("pending_action_id") or "").strip()) == 1
        ]
        registry["pending_actions"] = active[-25:]
        return registry["pending_actions"]

    def start_credential_pending_action(
        self,
        *,
        reader_id: str,
        action: str,
        mode: str | None = None,
        source_device_id: str | None = None,
        pending_action_id: str | None = None,
        expires_at: str | None = None,
        ttl_seconds: int = 30,
    ) -> dict:
        reader = self.find_credential_reader(reader_id)
        if not reader:
            raise KeyError("Reader not found")
        action = str(action or "").strip()
        if action not in CREDENTIAL_ACTIONS:
            raise ValueError("Credential action is invalid")
        now = utcnow().replace(microsecond=0)
        parsed_expires = _datetime_from_iso(expires_at)
        if expires_at and not parsed_expires:
            raise ValueError("Credential action expiry is invalid")
        if parsed_expires and (
            parsed_expires <= now
            or parsed_expires > now + timedelta(seconds=120)
        ):
            raise ValueError("Credential action expiry is outside the allowed window")
        if not parsed_expires:
            ttl = max(10, min(120, int(ttl_seconds or 30)))
            parsed_expires = now + timedelta(seconds=ttl)
        normalized_pending_id = str(pending_action_id or "").strip()
        if not normalized_pending_id:
            normalized_pending_id = f"pending_{uuid4().hex[:10]}"
        actions = self._active_credential_pending_actions()
        if any(
            str(row.get("pending_action_id") or "") == normalized_pending_id
            for row in actions
        ):
            raise ValueError("Credential pending action identifier already exists")
        pending = {
            "pending_action_id": normalized_pending_id,
            "reader_id": reader_id,
            "action": action,
            "mode": str(mode or "").strip() or None,
            "source_device_id": str(source_device_id or "").strip() or None,
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": parsed_expires.isoformat(timespec="seconds"),
            "requires_authentication": True,
        }
        actions.append(pending)
        self.get_credential_identity_registry()["pending_actions"] = actions[-25:]
        return pending

    def find_credential_pending_action(
        self,
        *,
        reader_id: str,
        pending_action_id: str | None = None,
    ) -> dict | None:
        reader_id = str(reader_id or "").strip()
        pending_action_id = str(pending_action_id or "").strip()
        matches = [
            pending
            for pending in self._active_credential_pending_actions()
            if str(pending.get("reader_id") or "") == reader_id
            and (not pending_action_id or str(pending.get("pending_action_id") or "") == pending_action_id)
        ]
        if not matches:
            return None
        return matches[-1]

    def consume_credential_pending_action(self, pending_action_id: str) -> dict | None:
        pending_action_id = str(pending_action_id or "").strip()
        if not pending_action_id:
            return None
        registry = self.get_credential_identity_registry()
        actions = self._active_credential_pending_actions()
        match = next((row for row in actions if row.get("pending_action_id") == pending_action_id), None)
        if match:
            registry["pending_actions"] = [row for row in actions if row.get("pending_action_id") != pending_action_id]
        return match

    def _active_consumed_credential_actions(self) -> list[dict]:
        registry = self.get_credential_identity_registry()
        now = utcnow()
        active: list[dict] = []
        for record in registry.get("consumed_actions", []) or []:
            if not isinstance(record, dict):
                continue
            action_id = str(record.get("pending_action_id") or "").strip()
            scope = str(record.get("scope") or "").strip()
            expires_at = _datetime_from_iso(record.get("expires_at"))
            if not action_id or not scope or not expires_at or expires_at <= now:
                continue
            active.append(record)
        registry["consumed_actions"] = active
        return registry["consumed_actions"]

    def credential_action_was_consumed(
        self, pending_action_id: str, *, scope: str
    ) -> bool:
        pending_action_id = str(pending_action_id or "").strip()
        scope = str(scope or "").strip()
        if not pending_action_id or not scope:
            return False
        return any(
            str(record.get("pending_action_id") or "") == pending_action_id
            and str(record.get("scope") or "") == scope
            for record in self._active_consumed_credential_actions()
        )

    def record_consumed_credential_action(
        self, pending_action_id: str, *, scope: str
    ) -> dict:
        pending_action_id = str(pending_action_id or "").strip()
        scope = str(scope or "").strip()
        if not pending_action_id or not scope:
            raise ValueError("Credential action replay identity is invalid")
        if self.credential_action_was_consumed(pending_action_id, scope=scope):
            raise ValueError("Credential action was already consumed")
        actions = self._active_consumed_credential_actions()
        if len(actions) >= 2048:
            raise ValueError("Credential action replay ledger is full")
        now = utcnow().replace(microsecond=0)
        record = {
            "pending_action_id": pending_action_id,
            "scope": scope,
            "consumed_at": now.isoformat(timespec="seconds"),
            "expires_at": (now + timedelta(minutes=10)).isoformat(timespec="seconds"),
        }
        actions.append(record)
        self.get_credential_identity_registry()["consumed_actions"] = actions
        return record

    def get_credential_identity_by_id(self, credential_id: str | None) -> dict | None:
        credential_id = str(credential_id or "").strip()
        if not credential_id:
            return None
        return next(
            (
                row
                for row in self.get_credential_identity_registry().get("identities", []) or []
                if row.get("credential_id") == credential_id
            ),
            None,
        )

    def get_credential_alias_by_id(self, alias_id: str | None) -> tuple[dict | None, dict | None]:
        alias_id = str(alias_id or "").strip()
        if not alias_id:
            return None, None
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            for alias in identity.get("aliases", []) or []:
                if alias.get("alias_id") == alias_id:
                    return identity, alias
        return None, None

    def find_credential_alias_by_hash(
        self,
        kind: str,
        value_format: str,
        value_hash: str,
        normalization: str = "raw",
    ) -> tuple[dict | None, dict | None]:
        """Find an alias by its protected deterministic lookup value."""
        value_hash = str(value_hash or "").strip()
        if not value_hash:
            return None, None
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            for alias in identity.get("aliases", []) or []:
                if (
                    alias.get("kind") == kind
                    and alias.get("format") == value_format
                    and alias.get("normalization") == normalization
                    and hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash)
                ):
                    return identity, alias
        return None, None

    def find_credential_identity_by_alias(
        self,
        kind: str,
        value_format: str,
        value: str | None,
        normalization: str | None = "raw",
    ) -> tuple[dict | None, dict | None, dict | None]:
        value_hash = self.credential_value_hash(kind, value_format, value, normalization)
        if not value_hash:
            return None, None, None
        registry = self.get_credential_identity_registry()
        for identity in registry.get("identities", []) or []:
            if not identity.get("enabled", True) or identity.get("revoked", False):
                continue
            for alias in identity.get("aliases", []) or []:
                if alias.get("enabled", True) is False or alias.get("revoked", False):
                    continue
                if (
                    alias.get("kind") == kind
                    and alias.get("format") == value_format
                    and alias.get("normalization") == normalization
                    and hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash)
                ):
                    user = self.find_user_by_id(identity.get("user_id"))
                    if not user or not user.get("enabled", True):
                        return None, None, None
                    return user, identity, alias
        return None, None, None

    def _inactive_credential_reason(self, identity: dict) -> tuple[dict, dict, str] | None:
        user = self.find_user_by_id(identity.get("user_id"))
        if not user or identity.get("revoked", False):
            return None
        if not user.get("enabled", True):
            return user, identity, "user_disabled"
        if not identity.get("enabled", True):
            return user, identity, "credential_disabled"
        return None

    def find_inactive_credential_by_alias(
        self, kind: str, value_format: str, value: str | None, normalization: str | None = "raw",
    ) -> tuple[dict, dict, str] | None:
        """Explain a known but switched-off tag. Only the scan test asks this."""
        value_hash = self.credential_value_hash(kind, value_format, value, normalization)
        if not value_hash:
            return None
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            for alias in identity.get("aliases", []) or []:
                if (
                    not alias.get("revoked", False)
                    and alias.get("kind") == kind
                    and alias.get("format") == value_format
                    and alias.get("normalization") == normalization
                    and hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash)
                    and (found := self._inactive_credential_reason(identity))
                ):
                    return found
        return None

    def find_inactive_credential_by_fingerprint(
        self,
        managed_device_id: str,
        finger_id: int,
        *,
        module_binding_id: str | None = None,
        module_generation: int | None = None,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict, dict, str] | None:
        """Explain a known but switched-off fingerprint. Only the scan test asks this.

        A slot number alone names nobody: the binding must be from this reader
        and module, and be the only one that claims the slot.
        """
        claims: list[dict] = []
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    isinstance(binding, dict)
                    and str(binding.get("managed_device_id") or "") == str(managed_device_id)
                    and str(binding.get("template_slot")) == str(finger_id)
                    and binding.get("status", "confirmed") == "confirmed"
                    and not identity.get("revoked", False)
                    and (
                        not owner_incarnation_id
                        or str(binding.get("owner_incarnation_id") or "")
                        == str(owner_incarnation_id)
                    )
                    and (
                        not module_binding_id
                        or (
                            str(binding.get("module_binding_id") or "") == str(module_binding_id)
                            and int(binding.get("module_generation") or 0)
                            == int(module_generation or 0)
                        )
                    )
                ):
                    claims.append(identity)
        return self._inactive_credential_reason(claims[0]) if len(claims) == 1 else None

    def add_credential_identity(
        self,
        user_id: str,
        *,
        label: str | None = None,
        credential_type: str = "tag",
        allowed_actions: list[str] | None = None,
        default_behavior: str | None = None,
        authorization_window_seconds: int | None = None,
        grant_scope: str | None = None,
        control_surface_ids: list[str] | None = None,
        direct_action_type: str | None = None,
        direct_action: str | None = None,
        state_aware_arm_action: str | None = None,
    ) -> dict:
        user = self.find_user_by_id(user_id)
        if not user:
            raise KeyError("User not found")
        credential_type = str(credential_type or "tag").strip()
        if credential_type not in {"tag", "rfid", "fingerprint"}:
            raise ValueError("Credential type is invalid")
        normalized_window = self._normalize_credential_window(
            authorization_window_seconds
            if authorization_window_seconds is not None
            else _CREDENTIAL_AUTHORIZATION_WINDOW_DEFAULT,
            strict=True,
        )
        normalized_behavior = self._validate_credential_choice(
            default_behavior or "inherit",
            _CREDENTIAL_AUTHORIZATION_BEHAVIORS,
            "Credential default behavior",
        )
        normalized_scope = self._validate_credential_choice(
            grant_scope or "linked_control_surface",
            _CREDENTIAL_GRANT_SCOPES,
            "Credential grant scope",
        )
        normalized_direct_type = self._validate_credential_choice(
            direct_action_type or "single",
            _CREDENTIAL_DIRECT_ACTION_TYPES,
            "Credential direct action type",
        )
        normalized_direct_action = self._validate_credential_choice(
            direct_action,
            set(CREDENTIAL_ACTIONS),
            "Credential direct action",
            allow_none=True,
        )
        normalized_state_action = self._validate_credential_choice(
            state_aware_arm_action or "arm_away",
            set(CREDENTIAL_ACTIONS) - {"disarm"},
            "Credential state-aware arm action",
        )
        default_labels = {
            "tag": "Tag identity",
            "rfid": "RFID credential",
            "fingerprint": "Fingerprint",
        }
        default_label = default_labels[credential_type]
        identity = {
            "credential_id": f"cred_{uuid4().hex[:10]}",
            "user_id": user.get("id"),
            "label": str(label or default_label).strip() or default_label,
            "credential_type": credential_type,
            "enabled": True,
            "revoked": False,
            "allowed_actions": _normalize_allowed_actions(allowed_actions, user),
            "default_behavior": normalized_behavior,
            "authorization_window_seconds": normalized_window,
            "grant_scope": normalized_scope,
            "control_surface_ids": control_surface_ids or [],
            "direct_action_type": normalized_direct_type,
            "direct_action": normalized_direct_action,
            "state_aware_arm_action": normalized_state_action,
            "aliases": [],
            "bindings": [],
            "created_at": _credential_now(),
            "updated_at": None,
            "last_used_at": None,
        }
        identity = self._normalize_credential_identity(identity)
        if not identity:
            raise ValueError("Credential identity is invalid")
        self.get_credential_identity_registry().setdefault("identities", []).append(identity)
        return identity

    def update_credential_identity(
        self,
        credential_id: str,
        *,
        label: str | None = None,
        user_id: str | None = None,
        allowed_actions: list[str] | None = None,
        enabled: bool | None = None,
        reader_access_mode: str | None = None,
        allowed_reader_ids: list[str] | None = None,
        default_behavior: str | None = None,
        authorization_window_seconds: int | None = None,
        grant_scope: str | None = None,
        control_surface_ids: list[str] | None = None,
        direct_action_type: str | None = None,
        direct_action: str | None = None,
        state_aware_arm_action: str | None = None,
    ) -> dict:
        # Every registry read rebuilds its rows, so read the readers and the
        # possible slot conflict before taking the row that is edited here.
        known_reader_ids = {
            str(reader.get("reader_id") or "")
            for reader in self.get_credential_identity_registry().get("readers", []) or []
            if isinstance(reader, dict)
        }
        if enabled:
            self._require_free_fingerprint_slots(credential_id)
        identity = self.get_credential_identity_by_id(credential_id)
        if not identity:
            raise KeyError("Credential identity not found")
        user = self.find_user_by_id(user_id or identity.get("user_id"))
        if not user:
            raise KeyError("User not found")
        candidate = copy.deepcopy(identity)
        if label is not None:
            candidate["label"] = str(label).strip() or candidate.get("label") or "Credential"
        if reader_access_mode is not None:
            candidate["reader_access_mode"] = self._validate_credential_choice(
                reader_access_mode,
                _CREDENTIAL_READER_ACCESS_MODES,
                "Credential reader access mode",
            )
        if allowed_reader_ids is not None:
            candidate["allowed_reader_ids"] = [
                str(value).strip() for value in allowed_reader_ids
                if str(value).strip() in known_reader_ids
            ][:100]
        if default_behavior is not None:
            candidate["default_behavior"] = self._validate_credential_choice(
                default_behavior,
                _CREDENTIAL_AUTHORIZATION_BEHAVIORS,
                "Credential default behavior",
            )
        if authorization_window_seconds is not None:
            candidate["authorization_window_seconds"] = self._normalize_credential_window(
                authorization_window_seconds, strict=True
            )
        if grant_scope is not None:
            candidate["grant_scope"] = self._validate_credential_choice(
                grant_scope,
                _CREDENTIAL_GRANT_SCOPES,
                "Credential grant scope",
            )
        if control_surface_ids is not None:
            candidate["control_surface_ids"] = [
                str(value).strip() for value in control_surface_ids if str(value).strip()
            ][:50]
        if direct_action_type is not None:
            candidate["direct_action_type"] = self._validate_credential_choice(
                direct_action_type,
                _CREDENTIAL_DIRECT_ACTION_TYPES,
                "Credential direct action type",
            )
        if direct_action is not None:
            candidate["direct_action"] = self._validate_credential_choice(
                direct_action,
                set(CREDENTIAL_ACTIONS),
                "Credential direct action",
            )
        if state_aware_arm_action is not None:
            candidate["state_aware_arm_action"] = self._validate_credential_choice(
                state_aware_arm_action,
                set(CREDENTIAL_ACTIONS) - {"disarm"},
                "Credential state-aware arm action",
            )
        if user_id is not None:
            candidate["user_id"] = user.get("id")
        if allowed_actions is not None:
            candidate["allowed_actions"] = _normalize_allowed_actions(allowed_actions, user)
        if enabled is not None:
            if enabled and candidate.get("revoked"):
                raise ValueError("Revoked credential identity cannot be enabled")
            candidate["enabled"] = bool(enabled)
            for alias in candidate.get("aliases", []) or []:
                alias["enabled"] = bool(enabled)
            for binding in candidate.get("bindings", []) or []:
                # A retired slot no longer holds this person's finger.
                if not enabled or binding.get("status") != "retired":
                    binding["enabled"] = bool(enabled)
        candidate["updated_at"] = _credential_now()
        restore_mapping_in_place(identity, candidate)
        if enabled is not None:
            self._sync_identity_enabled_to_legacy(identity, bool(enabled))
        if enabled:
            # An administrator who enables a QR credential that was never
            # confirmed accepts it, so its expiry must not delete it later.
            for issuance in self.data["credential_identity"].get("mobile_issuances", []) or []:
                if (
                    isinstance(issuance, dict)
                    and issuance.get("status") == "prepared"
                    and issuance.get("credential_id") == credential_id
                ):
                    issuance["status"] = "active"
                    issuance["confirmed_at"] = _credential_now()
        return identity

    def _sync_identity_enabled_to_legacy(self, identity: dict, enabled: bool) -> None:
        user = self.find_user_by_id(identity.get("user_id"))
        if not user:
            return
        legacy_ids = {
            str(alias.get("legacy_user_credential_id"))
            for alias in identity.get("aliases", []) or []
            if alias.get("legacy_user_credential_id")
        }
        legacy_ids.update(
            str(binding.get("legacy_user_credential_id"))
            for binding in identity.get("bindings", []) or []
            if binding.get("legacy_user_credential_id")
        )
        for key in ("rfid_tags", "fingerprints"):
            for record in user.get(key, []) or []:
                if str(record.get("id")) in legacy_ids:
                    if enabled and str(record.get("lifecycle_state") or "active") == "retired":
                        continue
                    record["enabled"] = enabled

    def _require_free_fingerprint_slots(
        self, credential_id: str, *, binding_id: str | None = None
    ) -> None:
        """Refuse to enable a fingerprint whose slot now belongs to another one."""
        identities = [
            row
            for row in self.get_credential_identity_registry().get("identities", []) or []
            if row.get("credential_type") == "fingerprint"
        ]
        wanted = [
            binding
            for row in identities
            if row.get("credential_id") == credential_id
            for binding in row.get("bindings", []) or []
            if binding.get("status") != "retired"
            and (binding_id is None or binding.get("binding_id") == binding_id)
        ]
        for row in identities:
            if (
                row.get("credential_id") == credential_id
                or not row.get("enabled", True)
                or row.get("revoked", False)
            ):
                continue
            for other in row.get("bindings", []) or []:
                if other.get("enabled", True) and any(
                    self._same_fingerprint_slot(binding, other) for binding in wanted
                ):
                    raise ValueError("fingerprint_slot_in_use")

    @staticmethod
    def _same_fingerprint_slot(first: dict, second: dict) -> bool:
        """Compare two stored bindings; an unknown reader incarnation may match."""
        if "retired" in (first.get("status"), second.get("status")):
            return False
        owners = {
            str(row.get("owner_incarnation_id") or "") for row in (first, second)
        } - {""}
        return (
            first.get("managed_device_id") == second.get("managed_device_id")
            and first.get("template_slot") == second.get("template_slot")
            and len(owners) < 2
        )

    def retire_fingerprint_slot(
        self,
        managed_device_id: str,
        slot: int,
        *,
        reason: str,
    ) -> list[str]:
        """Withdraw every fingerprint whose template was erased from one slot."""
        now = _credential_now()
        retired: list[str] = []
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            changed = False
            for binding in identity.get("bindings", []) or []:
                if (
                    str(binding.get("managed_device_id") or "") != str(managed_device_id)
                    or binding.get("template_slot") != int(slot)
                    or binding.get("status") == "retired"
                ):
                    continue
                binding.update({
                    "enabled": False, "verified": False, "status": "retired",
                    "retired_at": now, "retired_reason": reason, "updated_at": now,
                    "module_binding_id": None, "module_generation": 0,
                })
                changed = True
            if not changed:
                continue
            retired.append(str(identity.get("credential_id") or ""))
            if all(
                binding.get("status") == "retired"
                for binding in identity.get("bindings", []) or []
            ):
                identity.update({
                    "enabled": False, "revoked": True, "revoked_at": now,
                    "revocation_reason": reason,
                })
        for user in self.data.get("users", []) or []:
            for record in user.get("fingerprints", []) or []:
                if (
                    str(record.get("managed_device_id") or "") == str(managed_device_id)
                    and record.get("finger_id") == int(slot)
                    and str(record.get("lifecycle_state") or "active") != "retired"
                ):
                    record.update({
                        "enabled": False, "lifecycle_state": "retired",
                        "retired_at": now, "retired_reason": reason,
                    })
        return retired

    def _sync_binding_enabled_to_legacy(
        self, identity: dict, binding: dict, enabled: bool
    ) -> None:
        """Mirror one canonical binding without changing sibling credentials."""
        legacy_id = str(binding.get("legacy_user_credential_id") or "").strip()
        if not legacy_id:
            return
        user = self.find_user_by_id(identity.get("user_id"))
        if not user:
            return
        for key in ("rfid_tags", "fingerprints"):
            for record in user.get(key, []) or []:
                if hmac.compare_digest(str(record.get("id") or ""), legacy_id):
                    record["enabled"] = bool(enabled)

    def _remove_legacy_credential_records(
        self,
        identity: dict,
        *,
        legacy_ids: set[str] | None = None,
    ) -> None:
        """Remove compatibility records after a canonical credential is deleted."""
        user = self.find_user_by_id(identity.get("user_id"))
        if not user:
            return
        linked_ids = set(legacy_ids or ())
        if not linked_ids:
            linked_ids.update(
                str(alias.get("legacy_user_credential_id"))
                for alias in identity.get("aliases", []) or []
                if alias.get("legacy_user_credential_id")
            )
            linked_ids.update(
                str(binding.get("legacy_user_credential_id"))
                for binding in identity.get("bindings", []) or []
                if binding.get("legacy_user_credential_id")
            )
        if not linked_ids:
            return
        for key in ("rfid_tags", "fingerprints"):
            user[key] = [
                record
                for record in user.get(key, []) or []
                if str(record.get("id")) not in linked_ids
            ]

    def set_credential_binding_enabled(self, binding_id: str, enabled: bool) -> dict:
        if enabled:
            for identity in self.get_credential_identity_registry().get("identities", []) or []:
                if any(row.get("binding_id") == binding_id for row in identity.get("bindings", []) or []):
                    self._require_free_fingerprint_slots(
                        str(identity.get("credential_id") or ""), binding_id=binding_id
                    )
                    break
        for identity in self.get_credential_identity_registry().get("identities", []) or []:
            for binding in identity.get("bindings", []) or []:
                if binding.get("binding_id") != binding_id:
                    continue
                if enabled and binding.get("status") == "retired":
                    raise ValueError("Retired credential binding cannot be enabled")
                binding["enabled"] = bool(enabled)
                binding["updated_at"] = _credential_now()
                identity["updated_at"] = _credential_now()
                self._sync_binding_enabled_to_legacy(identity, binding, bool(enabled))
                return binding
        raise KeyError("Credential binding not found")

    def mark_fingerprint_binding_pending_cleanup(self, user_id: str, legacy_credential_id: str) -> dict | None:
        credential_id = f"cred_{legacy_credential_id}"
        identity = self.get_credential_identity_by_id(credential_id)
        if not identity:
            self._ensure_credential_identity_schema()
            identity = self.get_credential_identity_by_id(credential_id)
        if not identity or str(identity.get("user_id")) != str(user_id):
            return None
        binding = next(
            (
                row for row in identity.get("bindings", []) or []
                if str(row.get("legacy_user_credential_id")) == str(legacy_credential_id)
            ),
            None,
        )
        if binding:
            binding["status"] = "pending_cleanup"
            binding["cleanup_requested_at"] = _credential_now()
            binding["updated_at"] = _credential_now()
            identity["updated_at"] = _credential_now()
        return binding

    def add_credential_alias(
        self,
        credential_id: str,
        *,
        kind: str,
        value_format: str,
        value: str,
        normalization: str = "raw",
        source: str | None = None,
        reader_id: str | None = None,
        verified: bool = True,
    ) -> dict:
        if kind not in _CREDENTIAL_ALIAS_KINDS:
            raise ValueError("Credential alias kind is invalid")
        if value_format not in _CREDENTIAL_FORMATS:
            raise ValueError("Credential alias format is invalid")
        if normalization not in _CREDENTIAL_NORMALIZATION_PROFILES:
            raise ValueError("Credential normalization profile is invalid")
        normalized_value = _normalize_credential_value(value, normalization)
        if not normalized_value:
            raise ValueError("Credential value is required")
        value_hash = self.credential_value_hash(kind, value_format, normalized_value, normalization)
        for existing in self.get_credential_identity_registry().get("identities", []) or []:
            for alias in existing.get("aliases", []) or []:
                if (
                    alias.get("kind") == kind
                    and alias.get("format") == value_format
                    and alias.get("normalization") == normalization
                    and hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash)
                ):
                    raise ValueError("Credential alias is already assigned")
        identity = next(
            (
                row
                for row in self.get_credential_identity_registry().get("identities", []) or []
                if row.get("credential_id") == credential_id
            ),
            None,
        )
        if not identity:
            raise KeyError("Credential identity not found")
        alias = {
            "alias_id": f"alias_{uuid4().hex[:10]}",
            "kind": kind,
            "format": value_format,
            "normalization": normalization,
            "value_hash": value_hash,
            "masked_value": _mask_credential_value(normalized_value, normalization),
            "source": source,
            "reader_id": reader_id,
            "verified": bool(verified),
            "enabled": True,
            "revoked": False,
            "revoked_at": None,
            "created_at": _credential_now(),
            "last_seen_at": None,
            "tag_material_binding": None,
        }
        identity.setdefault("aliases", []).append(alias)
        identity["updated_at"] = _credential_now()
        return alias

    def add_credential_alias_hash(
        self,
        credential_id: str,
        *,
        kind: str,
        value_format: str,
        value_hash: str,
        masked_value: str,
        normalization: str = "raw",
        source: str | None = None,
        reader_id: str | None = None,
        verified: bool = True,
    ) -> dict:
        if kind not in _CREDENTIAL_ALIAS_KINDS:
            raise ValueError("Credential alias kind is invalid")
        if value_format not in _CREDENTIAL_FORMATS:
            raise ValueError("Credential alias format is invalid")
        if normalization not in _CREDENTIAL_NORMALIZATION_PROFILES:
            raise ValueError("Credential normalization profile is invalid")
        value_hash = str(value_hash or "").strip()
        if not value_hash:
            raise ValueError("Credential value hash is required")
        for existing in self.get_credential_identity_registry().get("identities", []) or []:
            for alias in existing.get("aliases", []) or []:
                if (
                    alias.get("kind") == kind
                    and alias.get("format") == value_format
                    and alias.get("normalization") == normalization
                    and hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash)
                ):
                    raise ValueError("Credential alias is already assigned")
        identity = self.get_credential_identity_by_id(credential_id)
        if not identity:
            raise KeyError("Credential identity not found")
        alias = {
            "alias_id": f"alias_{uuid4().hex[:10]}",
            "kind": kind,
            "format": value_format,
            "normalization": normalization,
            "value_hash": value_hash,
            "masked_value": str(masked_value or ""),
            "source": source,
            "reader_id": reader_id,
            "verified": bool(verified),
            "enabled": True,
            "revoked": False,
            "revoked_at": None,
            "created_at": _credential_now(),
            "last_seen_at": None,
            "tag_material_binding": None,
        }
        identity.setdefault("aliases", []).append(alias)
        identity["updated_at"] = _credential_now()
        return alias

    def revoke_credential_alias(self, alias_id: str, *, revoked_by: str | None = None) -> dict:
        identity, alias = self.get_credential_alias_by_id(alias_id)
        if not identity or not alias:
            raise KeyError("Credential alias not found")
        alias["enabled"] = False
        alias["revoked"] = True
        alias["revoked_at"] = _credential_now()
        if revoked_by:
            alias["revoked_by"] = str(revoked_by)
        legacy_id = alias.get("legacy_user_credential_id")
        if legacy_id:
            user = self.find_user_by_id(identity.get("user_id"))
            if user:
                for record in user.get("rfid_tags", []) or []:
                    if str(record.get("id")) == str(legacy_id):
                        record["enabled"] = False
        identity["updated_at"] = _credential_now()
        return alias

    def restore_credential_alias(self, alias_id: str) -> dict:
        """Make a revoked tag work again after it was registered again."""
        identity, alias = self.get_credential_alias_by_id(alias_id)
        if not identity or not alias:
            raise KeyError("Credential alias not found")
        alias["enabled"] = True
        alias["revoked"] = False
        alias["revoked_at"] = None
        legacy_id = alias.get("legacy_user_credential_id")
        if legacy_id:
            user = self.find_user_by_id(identity.get("user_id"))
            for record in (user or {}).get("rfid_tags", []) or []:
                if str(record.get("id")) == str(legacy_id):
                    record["enabled"] = bool(identity.get("enabled", True))
        identity["updated_at"] = _credential_now()
        return alias

    def delete_credential_alias(self, alias_id: str) -> dict:
        identity, alias = self.get_credential_alias_by_id(alias_id)
        if not identity or not alias:
            raise KeyError("Credential alias not found")
        legacy_id = alias.get("legacy_user_credential_id")
        if legacy_id:
            self._remove_legacy_credential_records(
                identity,
                legacy_ids={str(legacy_id)},
            )
        identity["aliases"] = [row for row in identity.get("aliases", []) if row.get("alias_id") != alias_id]
        identity["updated_at"] = _credential_now()
        return alias

    def delete_credential_identity(self, credential_id: str) -> dict:
        registry = self.get_credential_identity_registry()
        identity = self.get_credential_identity_by_id(credential_id)
        if not identity:
            raise KeyError("Credential identity not found")
        self._remove_legacy_credential_records(identity)
        registry["identities"] = [
            row for row in registry.get("identities", []) or [] if row.get("credential_id") != credential_id
        ]
        registry["reader_bindings"] = [
            row
            for row in registry.get("reader_bindings", []) or []
            if str(row.get("credential_id") or "") != str(credential_id)
        ]
        return identity

    def mark_credential_identity_used(
        self, identity: dict | None, alias: dict | None = None, reader_id: str | None = None
    ) -> None:
        now = _credential_now()
        used = {"last_used_at": now, **({"last_used_reader_id": str(reader_id)} if reader_id else {})}
        if identity is not None:
            identity.update(used)
        if alias is not None:
            alias["last_seen_at"] = now
        # Reading the registry rebuilds its rows, so the caller usually holds
        # an older copy. Mark the stored row too.
        stored = self.get_credential_identity_by_id((identity or {}).get("credential_id"))
        if stored is not None:
            stored.update(used)
            for row in stored.get("aliases", []) or []:
                if alias is not None and row.get("alias_id") == alias.get("alias_id"):
                    row["last_seen_at"] = now

    def log_credential_scan(self, entry: dict) -> None:
        registry = self.get_credential_identity_registry()
        public_entry = {
            key: value
            for key, value in dict(entry or {}).items()
            if key in _CREDENTIAL_PUBLIC_AUDIT_KEYS
        }
        public_entry.setdefault("ts", _credential_now())
        registry.setdefault("recent_scans", []).append(public_entry)
        registry["recent_scans"] = registry["recent_scans"][-100:]

    def find_user_by_id(self, user_id: str | None) -> dict | None:
        if not user_id:
            return None
        wanted = str(user_id)
        users = self.data.get("users", [])
        if isinstance(users, dict):
            users = users.values()
        return next(
            (
                user
                for user in users
                if isinstance(user, dict) and str(user.get("id") or "") == wanted
            ),
            None,
        )

    def find_managed_esphome_device(self, managed_device_id: str | None) -> dict | None:
        if not managed_device_id:
            return None
        return self.get_esphome_manager().get("devices", {}).get(str(managed_device_id))

    def find_other_tag_uid_owner(self, uid: str | None, *, user_id: str | None) -> dict | None:
        """Return another person's credential for this physical tag.

        Each kind of reader stores the same UID under its own format, so an
        exact alias lookup misses a tag registered on a different kind.
        """
        normalized = _normalize_rfid_uid(uid)
        if not re.fullmatch(r"(?:[0-9A-F]{8}|[0-9A-F]{14}|[0-9A-F]{20})", normalized):
            return None
        registry = self.get_credential_identity_registry()
        secret = str(registry.get("hmac_secret") or "")
        spellings = {str(uid).strip(), normalized, normalized.lower()}
        hashes: dict[tuple[str, str, str], set[str]] = {}
        for identity in registry.get("identities", []) or []:
            if identity.get("revoked", False) or str(identity.get("user_id")) == str(user_id):
                continue
            for alias in identity.get("aliases", []) or []:
                if alias.get("revoked", False) or alias.get("format") not in _TAG_UID_FORMATS:
                    continue
                key = (alias["kind"], alias["format"], alias["normalization"])
                if key not in hashes:
                    hashes[key] = {
                        _hmac_credential_value(secret, key[0], key[1], value, key[2])
                        for value in spellings
                    }
                if alias.get("value_hash") in hashes[key]:
                    return identity
        return None

    def is_rfid_uid_unique(
        self,
        uid: str,
        *,
        exclude_user_id: str | None = None,
        exclude_credential_id: str | None = None,
    ) -> bool:
        normalized = _normalize_rfid_uid(uid)
        if not normalized:
            return False
        registry = self.get_credential_identity_registry()
        value_hash = _hmac_credential_value(
            str(registry.get("hmac_secret") or ""),
            "hardware_uid",
            "rfid_uid",
            normalized,
            "upper_hex",
        )
        for identity in registry.get("identities", []) or []:
            for alias in identity.get("aliases", []) or []:
                if not hmac.compare_digest(str(alias.get("value_hash") or ""), value_hash):
                    continue
                excluded_ids = {
                    str(identity.get("credential_id") or ""),
                    str(alias.get("legacy_user_credential_id") or ""),
                }
                if (
                    exclude_credential_id
                    and str(exclude_credential_id) in excluded_ids
                    and str(identity.get("user_id")) == str(exclude_user_id)
                ):
                    continue
                return False
        # Compatibility fallback for data not yet passed through migration.
        return not any(
            _normalize_rfid_uid(tag.get("uid")) == normalized
            for user in self.data.get("users", [])
            for tag in user.get("rfid_tags", [])
        )
    def is_fingerprint_unique(
        self,
        managed_device_id: str,
        finger_id: int,
        *,
        exclude_user_id: str | None = None,
        exclude_credential_id: str | None = None,
    ) -> bool:
        for user in self.data.get("users", []):
            for fp in user.get("fingerprints", []):
                # A disabled fingerprint still owns its slot.
                if str(fp.get("lifecycle_state") or "active") == "retired":
                    continue
                if user.get("id") == exclude_user_id and fp.get("id") == exclude_credential_id:
                    continue
                if (
                    str(fp.get("managed_device_id") or "") == str(managed_device_id)
                    and int(fp.get("finger_id") or 0) == int(finger_id)
                ):
                    return False
        return True

    def next_free_fingerprint_id(self, managed_device_id: str, *, start: int = 0, max_slots: int = 127) -> int | None:
        used = {
            int(fp.get("finger_id") or 0)
            for user in self.data.get("users", [])
            for fp in user.get("fingerprints", [])
            if str(fp.get("managed_device_id") or "") == str(managed_device_id)
            and str(fp.get("lifecycle_state") or "active") != "retired"
        }
        for candidate in range(max(0, int(start)), max_slots + 1):
            if candidate not in used:
                return candidate
        return None

    def backfill_fingerprint_owner_incarnation(
        self, managed_device_id: str, owner_incarnation_id: str
    ) -> int:
        """Bind pre-incarnation active credentials to their existing owner once.

        Retired credentials are deliberately excluded: a purge followed by
        rediscovery must never attach historical slots to the new incarnation.
        """
        managed_id = str(managed_device_id or "").strip()
        incarnation = str(owner_incarnation_id or "").strip()
        if not managed_id or not incarnation:
            return 0
        changed = 0
        for user in self.data.get("users", []) or []:
            for fingerprint in user.get("fingerprints", []) or []:
                if (
                    str(fingerprint.get("managed_device_id") or "") != managed_id
                    or not fingerprint.get("enabled", True)
                    or str(fingerprint.get("lifecycle_state") or "active") == "retired"
                    or fingerprint.get("owner_incarnation_id")
                ):
                    continue
                fingerprint["owner_incarnation_id"] = incarnation
                changed += 1
        registry = self.get_credential_identity_registry()
        for identity in registry.get("identities", []) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    not isinstance(binding, dict)
                    or str(binding.get("managed_device_id") or "") != managed_id
                    or not binding.get("enabled", True)
                    or str(binding.get("status") or "confirmed") == "retired"
                    or binding.get("owner_incarnation_id")
                ):
                    continue
                binding["owner_incarnation_id"] = incarnation
                changed += 1
        return changed

    def find_user_by_rfid(self, uid: str) -> tuple[dict | None, dict | None]:
        normalized = _normalize_rfid_uid(uid)
        if not normalized:
            return None, None
        user, identity, alias = self.find_credential_identity_by_alias(
            "hardware_uid", "rfid_uid", normalized, "upper_hex"
        )
        if user and identity and alias:
            legacy_id = str(alias.get("legacy_user_credential_id") or "")
            tag = next(
                (
                    row
                    for row in user.get("rfid_tags", []) or []
                    if str(row.get("id") or "") == legacy_id
                ),
                None,
            )
            if tag is None:
                tag = {
                    "id": identity.get("credential_id"),
                    "label": identity.get("label"),
                    "uid_masked": alias.get("masked_value"),
                    "enabled": identity.get("enabled", True),
                    "allowed_actions": list(identity.get("allowed_actions") or []),
                    "created_at": identity.get("created_at"),
                    "last_used_at": identity.get("last_used_at"),
                }
            return user, tag
        # Compatibility fallback for callers holding pre-migration data.
        for legacy_user in self.data.get("users", []):
            for tag in legacy_user.get("rfid_tags", []):
                if tag.get("enabled", True) and _normalize_rfid_uid(tag.get("uid")) == normalized:
                    return legacy_user, tag
        return None, None
    def find_user_by_fingerprint(
        self,
        managed_device_id: str,
        finger_id: int,
        *,
        owner_incarnation_id: str | None = None,
        include_disabled: bool = False,
    ) -> tuple[dict | None, dict | None]:
        """Find the active fingerprint in a slot.

        ``include_disabled`` answers who owns the slot instead: a disabled
        fingerprint, or one from before reader incarnations, still does.
        """
        for user in self.data.get("users", []):
            for fp in user.get("fingerprints", []):
                if not include_disabled and not fp.get("enabled", True):
                    continue
                if str(fp.get("lifecycle_state") or "active") == "retired":
                    continue
                if (
                    str(fp.get("managed_device_id") or "") == str(managed_device_id)
                    and int(fp.get("finger_id") or 0) == int(finger_id)
                    and (
                        not owner_incarnation_id
                        or (include_disabled and not fp.get("owner_incarnation_id"))
                        or hmac.compare_digest(
                            str(fp.get("owner_incarnation_id") or ""),
                            str(owner_incarnation_id),
                        )
                    )
                ):
                    return user, fp
        return None, None

    def find_credential_identity_by_fingerprint_binding(
        self,
        managed_device_id: str,
        finger_id: int,
        *,
        module_binding_id: str | None = None,
        module_generation: int | None = None,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict | None, dict | None, dict | None]:
        """Resolve a device-local fingerprint slot to its canonical identity."""
        _reader, protection = self.fingerprint_module_protection_for_device(
            managed_device_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        if owner_incarnation_id and not _reader:
            return None, None, None
        protection_enabled = bool(protection and protection.get("enabled", True))
        security_method = str((protection or {}).get("security_method") or "")
        enhanced_protected = protection_enabled and uses_enhanced_fingerprint_component(
            security_method
        )
        native_protected = protection_enabled and security_method == "native_two_flash"
        if enhanced_protected:
            try:
                presented_generation = int(module_generation or 0)
            except (TypeError, ValueError):
                presented_generation = 0
            if (
                protection.get("state") != "protected_verified"
                or not module_binding_id
                or not hmac.compare_digest(
                    str(protection.get("module_binding_id") or ""),
                    str(module_binding_id),
                )
                or presented_generation != int(protection.get("generation") or 0)
                or int(finger_id) not in set(
                    (protection.get("expected_inventory") or {}).get("occupied_slots") or []
                )
            ):
                return None, None, None
        elif native_protected and protection.get("state") != "native_stage2_ready":
            return None, None, None
        registry = self.get_credential_identity_registry()
        match: tuple[dict | None, dict | None, dict | None] = (None, None, None)
        for identity in registry.get("identities", []) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            if not identity.get("enabled", True) or identity.get("revoked", False):
                continue
            for binding in identity.get("bindings", []) or []:
                if not isinstance(binding, dict):
                    continue
                try:
                    binding_slot = int(binding.get("template_slot") or 0)
                except (TypeError, ValueError):
                    binding_slot = 0
                if (
                    str(binding.get("managed_device_id") or "") == str(managed_device_id)
                    and binding_slot == int(finger_id)
                    and binding.get("enabled", True)
                    and binding.get("verified", True)
                    and binding.get("status", "confirmed") == "confirmed"
                    and (
                        not owner_incarnation_id
                        or hmac.compare_digest(
                            str(binding.get("owner_incarnation_id") or ""),
                            str(owner_incarnation_id),
                        )
                    )
                    and (
                        not enhanced_protected
                        or (
                            hmac.compare_digest(
                                str(binding.get("module_binding_id") or ""),
                                str(module_binding_id or ""),
                            )
                            and int(binding.get("module_generation") or 0)
                            == int(module_generation or 0)
                        )
                    )
                ):
                    if match[1] is not None:
                        # Two fingerprints claim this slot. Nobody can say
                        # whose finger it holds, so it identifies nobody.
                        return None, None, None
                    match = (
                        self.find_user_by_id(identity.get("user_id")), identity, binding
                    )
        return match

    def add_rfid_credential(self, user: dict, uid: str, *, label: str | None = None) -> dict:
        normalized = _normalize_rfid_uid(uid)
        if not normalized:
            raise ValueError("RFID UID is required")
        if not self.is_rfid_uid_unique(normalized, exclude_user_id=user.get("id")):
            raise ValueError("RFID tag is already assigned")
        record = {
            "id": f"rfid_{uuid4().hex[:10]}",
            "label": str(label or "RFID tag").strip() or "RFID tag",
            "uid": normalized,
            "uid_hash": _hash_rfid_uid(normalized),
            "uid_masked": _mask_rfid_uid(normalized),
            "enabled": True,
            "allowed_actions": _default_allowed_actions_for_user(user),
            "created_at": utcnow().isoformat(timespec="seconds"),
            "last_used_at": None,
        }
        user.setdefault("rfid_tags", []).append(record)
        self._sync_legacy_credential_identities(self.data, self.get_credential_identity_registry())
        record.pop("uid", None)
        record.pop("uid_hash", None)
        return record

    def add_fingerprint_credential(
        self,
        user: dict,
        managed_device_id: str,
        finger_id: int,
        *,
        label: str | None = None,
        module_binding_id: str | None = None,
        module_generation: int = 0,
        owner_incarnation_id: str | None = None,
        physical_delete_supported: bool = False,
        enrollment_component_version: str | None = None,
        enrollment_protocol_version: int = 0,
    ) -> dict:
        if not self.is_fingerprint_unique(managed_device_id, finger_id, exclude_user_id=user.get("id")):
            raise ValueError("Fingerprint slot is already assigned")
        record = {
            "id": f"finger_{uuid4().hex[:10]}",
            "label": str(label or f"Finger {finger_id}").strip() or f"Finger {finger_id}",
            "managed_device_id": str(managed_device_id),
            "finger_id": int(finger_id),
            "enabled": True,
            "allowed_actions": _default_allowed_actions_for_user(user),
            "created_at": utcnow().isoformat(timespec="seconds"),
            "last_used_at": None,
            "last_confidence": None,
            "module_binding_id": str(module_binding_id or "").strip() or None,
            "module_generation": max(0, int(module_generation or 0)),
            "owner_incarnation_id": str(owner_incarnation_id or "").strip() or None,
            "physical_delete_supported": bool(physical_delete_supported),
            "enrollment_component_version": str(
                enrollment_component_version or ""
            ).strip() or None,
            "enrollment_protocol_version": max(
                0, int(enrollment_protocol_version or 0)
            ),
        }
        user.setdefault("fingerprints", []).append(record)
        self._sync_legacy_credential_identities(self.data, self.get_credential_identity_registry())
        return record

    def toggle_credential(self, user_id: str, credential_type: str, credential_id: str, enabled: bool) -> dict:
        user = self.find_user_by_id(user_id)
        if not user:
            raise KeyError("User not found")
        key = "rfid_tags" if credential_type == "rfid" else "fingerprints" if credential_type == "fingerprint" else None
        if not key:
            raise ValueError("Invalid credential type")
        for credential in user.get(key, []):
            if credential.get("id") == credential_id:
                if enabled and str(credential.get("lifecycle_state") or "active") == "retired":
                    raise ValueError("Retired credential cannot be enabled")
                identity = self.get_credential_identity_by_id(f"cred_{credential_id}")
                if identity:
                    self.update_credential_identity(identity.get("credential_id"), enabled=bool(enabled))
                # The registry read above rebuilt the rows of this user.
                credential = next(
                    row for row in user.get(key, []) if row.get("id") == credential_id
                )
                credential["enabled"] = bool(enabled)
                return credential
        raise KeyError("Credential not found")

    def remove_rfid_credential(self, user_id: str, credential_id: str) -> dict:
        user = self.find_user_by_id(user_id)
        if not user:
            raise KeyError("User not found")
        tags = user.get("rfid_tags", [])
        credential = next((tag for tag in tags if tag.get("id") == credential_id), None)
        if not credential:
            raise KeyError("Credential not found")
        tags.remove(credential)
        identity = self.get_credential_identity_by_id(f"cred_{credential_id}")
        if identity:
            self.get_credential_identity_registry().setdefault("identities", []).remove(identity)
        return credential

    def remove_fingerprint_credential(self, user_id: str, credential_id: str) -> dict:
        user = self.find_user_by_id(user_id)
        if not user:
            raise KeyError("User not found")
        fps = user.get("fingerprints", [])
        credential = next((fp for fp in fps if fp.get("id") == credential_id), None)
        if not credential:
            raise KeyError("Credential not found")
        fps.remove(credential)
        identity = self.get_credential_identity_by_id(f"cred_{credential_id}")
        if identity:
            self.get_credential_identity_registry().setdefault("identities", []).remove(identity)
        return credential

    async def log_credential_audit(
        self,
        action: str,
        result: str = "success",
        *,
        details: str | None = None,
        extra: dict | None = None,
        emit_config_changed: bool = False,
        changed_domains: set[str] | None = None,
        change_source: str = "credential_audit",
        persist: bool = True,
    ) -> None:
        self._ensure_credential_schema()
        entry: dict = {
            "ts": utcnow().isoformat(timespec="milliseconds"),
            "action": action,
            "result": result,
        }
        if details:
            entry["details"] = details
        if extra:
            entry.update(extra)
        audit = self.get_credential_audit_log()
        audit.append(entry)
        self.record_history_rows(("credential_audit_log",))
        self._prune_credential_audit()
        if persist:
            self.mark_history_dirty("credential_audit", config=True, expedite=True, feeds={"activity"})
            if emit_config_changed:
                await self.save(emit_config_changed=True, include_history=False,
                                changed_domains=changed_domains, change_source=change_source)

    def _prune_credential_audit(self) -> None:
        cutoff = utcnow() - timedelta(days=self.credential_activity_retention_days())
        kept: list[dict] = []
        for entry in self.data.get("credential_audit_log", []):
            ts = _datetime_from_iso(entry.get("ts", ""))
            if ts and ts >= cutoff:
                kept.append(entry)
        limit = min(_MAX_CREDENTIAL_AUDIT_ENTRIES, self.credential_activity_max_records())
        kept = kept[-limit:]
        self.record_history_prune(("credential_audit_log",), self.data.get("credential_audit_log", []), kept)
        self.data["credential_audit_log"] = kept

    # ─────────────────────────────────────────────
    # SOS / Duress schema and audit helpers
    # ─────────────────────────────────────────────

    def _ensure_sos_schema(self, data: dict | None = None) -> dict:
        """Ensure the additive SOS schema exists and return the SOS config block."""
        target = data if data is not None else self.data
        sec = target.setdefault("security", {})
        sos = sec.setdefault("sos", {})
        sos["enabled"] = _stored_boolean(
            sos, "enabled", missing=False, invalid=False
        )
        sos.setdefault("active_incident_id", None)
        if "duress_pin_hash" not in sos:
            legacy_pin_hash = sos.get("sos_pin_hash") or hash_pin(SOS_DURESS_DEFAULT_PIN)
            sos["duress_pin_hash"] = legacy_pin_hash
            sos["sos_pin_hash"] = hash_pin(SOS_PIN_DEFAULT_PIN)
        sos["pin_enabled"] = _stored_boolean(
            sos, "pin_enabled", missing=True, invalid=False
        )
        sos["duress_pin_enabled"] = _stored_boolean(
            sos,
            "duress_pin_enabled",
            missing=sos["pin_enabled"],
            invalid=False,
        )
        sos["sos_pin_enabled"] = _stored_boolean(
            sos, "sos_pin_enabled", missing=False, invalid=False
        )
        if "sos_pin_hash" not in sos:
            sos["sos_pin_hash"] = hash_pin(SOS_PIN_DEFAULT_PIN)
        legacy_ack_clear_enabled = _stored_boolean(
            sos, "ack_clear_pin_enabled", missing=False, invalid=False
        )
        legacy_ack_clear_hash = sos.get("ack_clear_pin_hash")
        control_pin = sos.get("incident_control_pin")
        if not isinstance(control_pin, dict):
            control_pin = {}
            sos["incident_control_pin"] = control_pin
        control_pin.setdefault("enabled", legacy_ack_clear_enabled)
        if "pin_hash" not in control_pin:
            control_pin["pin_hash"] = legacy_ack_clear_hash or hash_pin(SOS_ACK_CLEAR_DEFAULT_PIN)
        control_pin["default_pin_confirmed"] = _stored_boolean(
            control_pin, "default_pin_confirmed", missing=False, invalid=False
        )
        control_pin.setdefault(
            "mode",
            "acknowledge_then_clear" if legacy_ack_clear_enabled else "disabled",
        )
        if str(control_pin.get("mode") or "disabled") not in {
            "disabled",
            "acknowledge",
            "clear",
            "acknowledge_then_clear",
        }:
            control_pin["mode"] = "disabled"
        control_pin["enabled"] = _stored_boolean(
            control_pin,
            "enabled",
            missing=legacy_ack_clear_enabled,
            invalid=False,
        )
        if not control_pin["enabled"]:
            control_pin["mode"] = "disabled"
        elif control_pin.get("mode") == "disabled":
            control_pin["mode"] = "acknowledge_then_clear"
        control_pin["allow_during_lockout"] = _stored_boolean(
            control_pin, "allow_during_lockout", missing=False, invalid=False
        )
        control_pin["requires_active_incident"] = _stored_boolean(
            control_pin, "requires_active_incident", missing=True, invalid=True
        )
        # Compatibility aliases for older frontend/backend callers. The
        # incident_control_pin block above is the canonical storage shape.
        sos["ack_clear_pin_enabled"] = control_pin["enabled"]
        sos["ack_clear_pin_hash"] = control_pin.get("pin_hash") or hash_pin(SOS_ACK_CLEAR_DEFAULT_PIN)
        if (
            self._is_default_pin(SOS_DURESS_DEFAULT_PIN, sos.get("sos_pin_hash", ""))
            and not self._is_default_pin(SOS_PIN_DEFAULT_PIN, sos.get("sos_pin_hash", ""))
        ):
            sos["sos_pin_hash"] = hash_pin(SOS_PIN_DEFAULT_PIN)
        sos["allow_lockout_bypass"] = _stored_boolean(
            sos, "allow_lockout_bypass", missing=True, invalid=False
        )
        sos["silent_success"] = _stored_boolean(
            sos, "silent_success", missing=True, invalid=True
        )
        sos.setdefault("pin_behavior", "silent_disarm")
        sos.setdefault("duress_behavior", "silent_duress" if sos.get("pin_behavior") == "silent_disarm" else sos.get("pin_behavior", "silent_duress"))
        sos.setdefault("sos_behavior", "loud_panic")
        sos.setdefault("source_behavior", "standalone_sos")
        sos.setdefault("source_defaults", {
            "duress_behavior": "silent_duress",
            "sos_behavior": "loud_panic",
        })
        sos["require_admin_to_clear"] = _stored_boolean(
            sos, "require_admin_to_clear", missing=True, invalid=True
        )
        sos["log_to_history"] = _stored_boolean(
            sos, "log_to_history", missing=True, invalid=True
        )
        sos["block_audible_during_duress"] = _stored_boolean(
            sos, "block_audible_during_duress", missing=True, invalid=True
        )
        sos["include_duress_details_in_events"] = _stored_boolean(
            sos, "include_duress_details_in_events", missing=False, invalid=False
        )
        sos.setdefault("trigger_sources", [])
        if not isinstance(sos.get("notification_targets"), dict):
            sos["notification_targets"] = {}
        sos["notification_targets"].setdefault("groups", [])
        sos["notification_targets"].setdefault("devices", [])
        sos["notification_targets"].setdefault("users", [])
        if not isinstance(sos.get("notification_settings"), dict):
            sos["notification_settings"] = {}
        notification_settings = sos["notification_settings"]
        notification_defaults = {
            "severity": "emergency",
            "repeat_until": "cleared",
            "repeat_interval_seconds": 300,
            "escalation_enabled": False,
            "escalate_after_seconds": 600,
            "escalate_to_groups": [],
            "escalate_to_devices": [],
        }
        for key, default in notification_defaults.items():
            notification_settings.setdefault(key, default)
        notification_settings["escalation_enabled"] = _stored_boolean(
            notification_settings,
            "escalation_enabled",
            missing=False,
            invalid=False,
        )
        if not isinstance(sos.get("incident_policy"), dict):
            sos["incident_policy"] = {}
        policy = sos["incident_policy"]
        policy_defaults = {
            "require_admin_pin_to_clear": sos["require_admin_to_clear"],
            "allow_acknowledge_without_pin": True,
            "auto_clear_on_disarm": False,
            "log_incidents": sos["log_to_history"],
            "keep_history_days": 90,
            "recent_display_days": 14,
            "recent_hidden_before": None,
            "acknowledge_stops_reminders": True,
            "acknowledge_stops_escalation": False,
            "send_acknowledgement_confirmation": True,
            "acknowledge_requires_pin": False,
        }
        for key, default in policy_defaults.items():
            policy.setdefault(key, default)
        policy["require_admin_pin_to_clear"] = _stored_boolean(
            policy, "require_admin_pin_to_clear", missing=sos["require_admin_to_clear"], invalid=True
        )
        policy["allow_acknowledge_without_pin"] = _stored_boolean(
            policy, "allow_acknowledge_without_pin", missing=True, invalid=False
        )
        policy["auto_clear_on_disarm"] = _stored_boolean(
            policy, "auto_clear_on_disarm", missing=False, invalid=False
        )
        policy["log_incidents"] = _stored_boolean(
            policy, "log_incidents", missing=sos["log_to_history"], invalid=True
        )
        policy["acknowledge_stops_reminders"] = _stored_boolean(
            policy, "acknowledge_stops_reminders", missing=True, invalid=True
        )
        policy["acknowledge_stops_escalation"] = _stored_boolean(
            policy, "acknowledge_stops_escalation", missing=False, invalid=False
        )
        policy["send_acknowledgement_confirmation"] = _stored_boolean(
            policy, "send_acknowledgement_confirmation", missing=True, invalid=True
        )
        policy["acknowledge_requires_pin"] = _stored_boolean(
            policy, "acknowledge_requires_pin", missing=False, invalid=True
        )

        runtime = target.setdefault("security_runtime", {})
        runtime.setdefault("sos_active", False)
        runtime.setdefault("sos_incident_state", "active" if runtime.get("sos_active") else None)
        runtime.setdefault("sos_triggered_at", None)
        runtime.setdefault("sos_trigger_type", None)
        runtime.setdefault("sos_trigger_source", None)
        runtime.setdefault("sos_last_alarm_state", None)
        runtime.setdefault("sos_incident_id", None)
        runtime.setdefault("sos_profile", None)
        runtime.setdefault("sos_behavior", None)
        runtime.setdefault("sos_acknowledged_at", None)
        runtime.setdefault("sos_acknowledged_by", None)
        runtime.setdefault("sos_last_notification_at", None)
        runtime.setdefault("sos_next_notification_at", None)
        runtime.setdefault("sos_escalated_at", None)
        runtime.setdefault("sos_notified_devices", [])
        runtime.setdefault("sos_origin_target_ids", [])
        runtime.setdefault("sos_origin_identified", False)
        # The origins never sent this incident, so a restart cannot send them its clear.
        runtime.setdefault("sos_origin_unalerted_target_ids", [])
        # Only a panel test sets these. Anything unknown counts as real.
        runtime.setdefault("sos_is_test", False)
        runtime.setdefault("alarm_test_incident_id", None)

        target.setdefault("sos_audit_log", [])
        return sos

    def _sos_sensor_ids(self, data: dict | None = None) -> set[str]:
        """Return sensor ids claimed by SOS trigger sources."""
        target = data if data is not None else self.data
        if not target:
            return set()

        managed = target.get("sensor_manager", {}).get("sensors", {})
        sources = (
            target
            .get("security", {})
            .get("sos", {})
            .get("trigger_sources", [])
        )

        claimed: set[str] = set()
        for source in sources:
            if not isinstance(source, dict):
                continue
            if source.get("alarm_participation", "emergency_only") == "also_alarm_sensor":
                continue
            cfg = source.get("config", {})
            if not isinstance(cfg, dict):
                cfg = {}

            for candidate in (cfg.get("managed_sensor_id"), source.get("managed_sensor_id")):
                sensor_id = str(candidate or "").strip()
                if sensor_id and sensor_id in managed:
                    claimed.add(sensor_id)

            cfg_sensor_id = str(cfg.get("sensor_id") or "").strip()
            if cfg_sensor_id:
                claimed.add(cfg_sensor_id)

            if source.get("kind") == "ha_entity_state":
                entity_id = str(cfg.get("entity_id") or "").strip()
                if not entity_id:
                    continue
                for sensor_id, sensor in managed.items():
                    for binding in sensor.get("bindings", []):
                        bcfg = binding.get("config", {})
                        if (
                            binding.get("kind") == "ha_entity_state"
                            and str(bcfg.get("entity_id") or "").strip() == entity_id
                        ):
                            claimed.add(sensor_id)

        return claimed

    def sync_sos_zone(self, data: dict | None = None) -> None:
        """Keep the hidden SOS zone in sync with managed SOS sources.

        Sensors used as SOS sources are dedicated emergency inputs:
        they are removed from normal zones and placed in a hidden system zone
        that is forced inactive for every arm mode.  When no managed SOS
        sources exist, the system zone is removed again.
        """
        target = data if data is not None else self.data
        if not target:
            return

        zones = target.setdefault("zones", {})
        modes = target.setdefault("modes", {})
        claimed = self._sos_sensor_ids(target)

        if not claimed:
            zone = zones.get(SOS_ZONE)
            if isinstance(zone, dict) and zone.get("system") == "sos":
                zones.pop(SOS_ZONE, None)
            for mode_cfg in modes.values():
                mode_cfg.setdefault("zones", {}).pop(SOS_ZONE, None)
                mode_cfg.setdefault("zone_trigger_delays", {}).pop(SOS_ZONE, None)
            return

        sos_zone = zones.setdefault(SOS_ZONE, {})
        sos_zone["name"] = "SOS"
        sos_zone["hidden"] = True
        sos_zone["system"] = "sos"
        sos_zone["purpose"] = "sos"
        sos_zone["sensors"] = sorted(claimed)

        for zone_key, zone_data in zones.items():
            if zone_key == SOS_ZONE:
                continue
            sensors = zone_data.setdefault("sensors", [])
            zone_data["sensors"] = [sid for sid in sensors if sid not in claimed]

        for mode_cfg in modes.values():
            mode_cfg.setdefault("zones", {})[SOS_ZONE] = False
            mode_cfg.setdefault("zone_trigger_delays", {}).pop(SOS_ZONE, None)

    def sync_alert_only_zone(self, data: dict | None = None, *, create: bool = False) -> dict | None:
        """Ensure the hidden alert-only zone is marked non-triggering.

        The zone is created only on demand.  If it already exists, this method
        backfills the system metadata and forces every arm mode to keep it
        inactive.
        """
        target = data if data is not None else self.data
        if not target:
            return None

        zones = target.setdefault("zones", {})
        modes = target.setdefault("modes", {})
        zone = zones.get(ALERT_ONLY_ZONE)
        if zone is None and create:
            zone = zones.setdefault(ALERT_ONLY_ZONE, {})
        if not isinstance(zone, dict):
            return None

        zone["name"] = "Alert-only sensors"
        zone["label"] = "Alert-only sensors"
        zone["hidden"] = True
        zone["system"] = "alert_only"
        zone["purpose"] = "sensor_alerts"
        zone["non_triggering"] = True
        zone["description"] = (
            "Sensors in this zone can send Sensor Alerts but do not trigger the alarm."
        )
        zone.setdefault("sensors", [])

        for mode_cfg in modes.values():
            mode_cfg.setdefault("zones", {})[ALERT_ONLY_ZONE] = False
            mode_cfg.setdefault("zone_trigger_delays", {}).pop(ALERT_ONLY_ZONE, None)

        return zone

    def is_alert_only_zone(self, zone_id: str | None) -> bool:
        return str(zone_id or "") == ALERT_ONLY_ZONE

    def sensor_zone_key(self, sensor_id: str) -> str | None:
        for zone_key, zone_data in self.data.get("zones", {}).items():
            if sensor_id in zone_data.get("sensors", []):
                return zone_key
        return None

    def move_sensors_to_alert_only(
        self,
        sensor_ids,
        *,
        confirm_move_from_zones: bool = False,
    ) -> dict:
        """Move managed sensors to the hidden alert-only zone.

        Moving a sensor out of a normal user zone requires explicit
        confirmation from the caller.  This keeps normal zone configuration
        from being changed silently.
        """
        managed = self.data.get("sensor_manager", {}).get("sensors", {})
        requested = [
            str(sensor_id or "").strip()
            for sensor_id in (sensor_ids or [])
            if str(sensor_id or "").strip() in managed
        ]
        requested = list(dict.fromkeys(requested))

        zones = self.data.setdefault("zones", {})
        normal_zone_sensors: list[dict] = []
        already_alert_only: list[str] = []
        for sensor_id in requested:
            zone_key = self.sensor_zone_key(sensor_id)
            if zone_key == ALERT_ONLY_ZONE:
                already_alert_only.append(sensor_id)
            elif zone_key == SOS_ZONE:
                continue
            elif zone_key and zone_key != SOS_ZONE:
                zone = zones.get(zone_key, {})
                normal_zone_sensors.append({
                    "sensor_id": sensor_id,
                    "zone_key": zone_key,
                    "zone_name": zone.get("name") or zone_key,
                })

        if normal_zone_sensors and not confirm_move_from_zones:
            return {
                "ok": False,
                "requires_confirmation": True,
                "error": "confirm_move_from_zones_required",
                "sensors": normal_zone_sensors,
                "already_alert_only": already_alert_only,
            }

        alert_zone = self.sync_alert_only_zone(create=True)
        if not alert_zone:
            return {"ok": False, "error": "alert_only_zone_unavailable"}

        moved: list[str] = []
        for sensor_id in requested:
            if self.sensor_zone_key(sensor_id) == SOS_ZONE:
                continue
            for zone_key, zone_data in zones.items():
                if zone_key == ALERT_ONLY_ZONE:
                    continue
                sensors = zone_data.setdefault("sensors", [])
                if sensor_id in sensors:
                    zone_data["sensors"] = [sid for sid in sensors if sid != sensor_id]
            alert_sensors = alert_zone.setdefault("sensors", [])
            if sensor_id not in alert_sensors:
                alert_sensors.append(sensor_id)
                moved.append(sensor_id)

        alert_zone["sensors"] = sorted(alert_zone.get("sensors", []))
        self.sync_alert_only_zone(create=True)
        return {
            "ok": True,
            "moved": moved,
            "already_alert_only": already_alert_only,
            "requires_confirmation": False,
        }

    def release_alert_only_sensors_of_deleted_rule(self, deleted_rule, remaining_rules) -> dict:
        """Return a deleted rule's alert-only sensors to Unassigned.

        Without this a deleted alert-only rule leaves its sensors in the hidden
        non-triggering zone, where nothing alerts on them and the zone editor
        cannot reclaim them. Sensors still used by another managed-sensor rule
        stay alert-only.
        """
        if not isinstance(deleted_rule, dict) or deleted_rule.get("source") != "managed_sensor":
            return {"ok": True, "unassigned": []}
        still_used = {
            str(sensor_id)
            for rule in remaining_rules or ()
            if isinstance(rule, dict) and rule.get("source") == "managed_sensor"
            for sensor_id in rule.get("sensors") or ()
        }
        released = [
            str(sensor_id)
            for sensor_id in deleted_rule.get("sensors") or ()
            if str(sensor_id) not in still_used
        ]
        return self.unassign_alert_only_sensors(released)

    def unassign_alert_only_sensors(self, sensor_ids) -> dict:
        """Remove selected sensors only from the alert-only system zone."""
        zone = self.data.get("zones", {}).get(ALERT_ONLY_ZONE)
        if not isinstance(zone, dict):
            return {"ok": True, "unassigned": []}
        requested = {
            str(sensor_id or "").strip()
            for sensor_id in (sensor_ids or [])
            if str(sensor_id or "").strip()
        }
        before = list(zone.get("sensors", []))
        zone["sensors"] = [sid for sid in before if sid not in requested]
        unassigned = [sid for sid in before if sid in requested]
        self.sync_alert_only_zone(create=True)
        return {"ok": True, "unassigned": unassigned}

    def get_sos_config(self) -> dict:
        return self._ensure_sos_schema()

    def get_sos_runtime(self) -> dict:
        self._ensure_sos_schema()
        return self.data.setdefault("security_runtime", {})

    def get_escalation_config(self) -> dict:
        return normalize_escalation_schema(self.data)

    def ensure_notification_actionable_schema(self, notifications: dict | None = None) -> dict:
        """Normalize optional mobile-app notification action settings.

        These settings are intentionally disabled by default. Runtime action
        records store action ids and safe routing metadata only; PINs and
        notification reply text must never be written here.
        """
        notif = notifications if isinstance(notifications, dict) else self.data.setdefault("notifications", {})
        actionable = notif.get("actionable")
        if not isinstance(actionable, dict):
            actionable = {}
            notif["actionable"] = actionable

        actionable["enabled"] = _stored_boolean(
            actionable, "enabled", missing=False, invalid=False
        )
        display_mode = str(actionable.get("display_mode") or "compatibility").strip()
        if display_mode not in {"compatibility", "replace_per_incident", "clear_then_replace"}:
            display_mode = "compatibility"
        actionable["display_mode"] = display_mode
        actionable.setdefault("open_rubise_uri", "/lovelace")
        default_policy = str(
            actionable.get("default_protected_action_policy") or "rubise_pin"
        ).strip()
        if default_policy not in {
            "rubise_pin", "secure_device", "secure_device_with_pin_fallback"
        }:
            default_policy = "rubise_pin"
        actionable["default_protected_action_policy"] = default_policy

        try:
            expiration_policy_version = int(
                actionable.get("expiration_policy_version") or 0
            )
        except (TypeError, ValueError):
            expiration_policy_version = 0

        def _bounded_seconds(value, default: int, minimum: int = 60, maximum: int = 3600) -> int:
            try:
                seconds = int(value)
            except (TypeError, ValueError):
                seconds = default
            return max(minimum, min(maximum, seconds))

        def _action_expiration(value, *, legacy_default: int) -> int:
            """Normalize maximum action age; zero means no time expiry."""
            if expiration_policy_version < 2 and (
                value is None or value == legacy_default
            ):
                return 0
            try:
                seconds = int(value)
            except (TypeError, ValueError):
                return 0
            if seconds == 0:
                return 0
            return max(60, min(604800, seconds))

        alarm = actionable.get("alarm")
        if not isinstance(alarm, dict):
            alarm = {}
            actionable["alarm"] = alarm
        alarm["enabled"] = _stored_boolean(alarm, "enabled", missing=False, invalid=False)
        alarm["show_disarm_with_pin"] = _stored_boolean(
            alarm, "show_disarm_with_pin", missing=True, invalid=False
        )
        alarm["show_open_rubise"] = _stored_boolean(
            alarm, "show_open_rubise", missing=True, invalid=False
        )
        for incident_toggle in ("show_silence_siren", "show_false_alarm"):
            if incident_toggle in alarm:
                alarm[incident_toggle] = _stored_boolean(
                    alarm, incident_toggle, missing=True, invalid=False
                )
        alarm["show_actions_on_reminders"] = _stored_boolean(
            alarm, "show_actions_on_reminders", missing=True, invalid=False
        )
        alarm["require_device_unlock"] = _stored_boolean(
            alarm, "require_device_unlock", missing=True, invalid=True
        )
        alarm["action_expiration_seconds"] = _action_expiration(
            alarm.get("action_expiration_seconds"),
            legacy_default=600,
        )

        entry_delay = actionable.get("entry_delay")
        if not isinstance(entry_delay, dict):
            entry_delay = {}
            actionable["entry_delay"] = entry_delay
        entry_delay["enabled"] = _stored_boolean(
            entry_delay,
            "enabled",
            missing=alarm.get("enabled") is True,
            invalid=False,
        )
        entry_delay["show_disarm_with_pin"] = _stored_boolean(
            entry_delay, "show_disarm_with_pin", missing=True, invalid=False
        )
        entry_delay["show_open_rubise"] = _stored_boolean(
            entry_delay, "show_open_rubise", missing=True, invalid=False
        )
        entry_delay["require_device_unlock"] = _stored_boolean(
            entry_delay, "require_device_unlock", missing=True, invalid=True
        )
        entry_delay["action_expiration_seconds"] = _action_expiration(
            entry_delay.get("action_expiration_seconds"),
            legacy_default=600,
        )

        sos = actionable.get("sos")
        if not isinstance(sos, dict):
            sos = {}
            actionable["sos"] = sos
        sos["enabled"] = _stored_boolean(sos, "enabled", missing=False, invalid=False)
        sos["show_acknowledge"] = _stored_boolean(
            sos, "show_acknowledge", missing=True, invalid=False
        )
        sos["acknowledge_policy"] = str(sos.get("acknowledge_policy") or "no_pin").strip()
        if sos["acknowledge_policy"] not in {"no_pin", "admin_pin", "disabled"}:
            sos["acknowledge_policy"] = "no_pin"
        sos["show_clear"] = _stored_boolean(
            sos, "show_clear", missing=True, invalid=False
        )
        sos["clear_policy"] = str(sos.get("clear_policy") or "admin_pin").strip()
        if sos["clear_policy"] not in {"admin_pin", "trusted_device_no_pin", "disabled"}:
            sos["clear_policy"] = "admin_pin"
        sos["trusted_clear_devices"] = [
            str(device_id)
            for device_id in (sos.get("trusted_clear_devices") if isinstance(sos.get("trusted_clear_devices"), list) else [])
            if str(device_id or "").strip()
        ]
        sos["show_open_rubise"] = _stored_boolean(
            sos, "show_open_rubise", missing=True, invalid=False
        )
        sos["show_actions_on_reminders"] = _stored_boolean(
            sos, "show_actions_on_reminders", missing=True, invalid=False
        )
        sos["require_device_unlock"] = _stored_boolean(
            sos, "require_device_unlock", missing=True, invalid=True
        )
        sos["send_result_for_silent_duress"] = _stored_boolean(
            sos, "send_result_for_silent_duress", missing=False, invalid=False
        )
        sos["action_expiration_seconds"] = _action_expiration(
            sos.get("action_expiration_seconds"),
            legacy_default=900,
        )
        actionable["expiration_policy_version"] = 2

        confirmations = actionable.get("confirmations")
        if not isinstance(confirmations, dict):
            confirmations = {}
            actionable["confirmations"] = confirmations
        confirmations["enabled"] = _stored_boolean(
            confirmations, "enabled", missing=True, invalid=False
        )
        confirmations["accepted"] = _stored_boolean(
            confirmations, "accepted", missing=True, invalid=False
        )
        confirmations["rejected"] = _stored_boolean(
            confirmations, "rejected", missing=True, invalid=False
        )
        confirmations["expired"] = _stored_boolean(
            confirmations, "expired", missing=True, invalid=False
        )
        style = str(confirmations.get("silent_duress_style") or "generic").strip().lower()
        if style not in {"none", "generic", "full"}:
            style = "generic"
        confirmations["silent_duress_style"] = style
        confirmations["also_notify_original_targets"] = _stored_boolean(
            confirmations,
            "also_notify_original_targets",
            missing=False,
            invalid=False,
        )

        runtime = actionable.get("runtime")
        if not isinstance(runtime, dict):
            runtime = {}
            actionable["runtime"] = runtime
        if not isinstance(runtime.get("actions"), dict):
            runtime["actions"] = {}
        if not isinstance(runtime.get("incident_tags"), dict):
            runtime["incident_tags"] = {}
        # Incident clears still owed to a removed device or after a failed clear.
        if not isinstance(runtime.get("pending_clears"), list):
            runtime["pending_clears"] = []
        return actionable

    # ── PIN checks hashed off the event loop ─────────────────────────────────
    # A PBKDF2 check takes a noticeable fraction of a second, and one PIN is
    # compared with every user. Callers await async_prime_pin() first; the
    # synchronous checks below then reuse those results, so everything from the
    # lockout check to counting a wrong PIN still runs without interruption.

    def _pin_check_memo(self) -> tuple[bytes, dict]:
        memo = self.__dict__.get("_pin_check_state")
        if memo is None:
            # The key lives only in this process; no raw PIN is kept.
            memo = self._pin_check_state = (secrets.token_bytes(32), {})
        return memo

    def _pin_check_key(self, pin: str, stored: str) -> bytes:
        key, _results = self._pin_check_memo()
        return hmac.new(key, f"{pin}\0{stored}".encode(), hashlib.sha256).digest()

    def _pin_matches(self, pin: str, stored: str) -> bool:
        """Compare a PIN with a stored hash, reusing a recent primed result."""
        if not pin or not stored:
            return False
        _key, results = self._pin_check_memo()
        known = results.get(self._pin_check_key(str(pin), stored))
        if known is not None and known[1] > time.monotonic():
            return known[0]
        return verify_pin(pin, stored)

    def _pin_check_groups(self, scopes: tuple[str, ...]) -> list[tuple[str, list[tuple[str, bool]]]]:
        """Return (scope, [(stored hash, ends an admin lookup)]) to compare."""
        # Reading the SOS settings fills in defaults, which would make an open
        # restore preview look outdated. Read them only for the SOS scopes.
        users = [user for user in self.data.get("users", []) if isinstance(user, dict)]
        groups = []
        for scope in scopes:
            if scope == "emergency":
                rows = [(stored, True) for _profile, _key, stored, _behavior in self._emergency_pin_candidates()]
            elif scope == "control":
                sos = self.get_sos_config()
                control = sos.get("incident_control_pin")
                control = control if isinstance(control, dict) else {}
                rows = [(control.get("pin_hash") or sos.get("ack_clear_pin_hash", ""), True)]
            elif scope == "users":
                rows = [(user.get("pin_hash", ""), user.get("role") == "admin") for user in users]
            elif scope == "admins":
                rows = [(user.get("pin_hash", ""), bool(user.get("enabled", True)))
                        for user in users if user.get("role") == "admin"]
            elif scope == "config_lock":
                rows = [(self.get_config_lock().get("password_hash") or "", True)]
            else:
                raise ValueError(f"unknown PIN scope: {scope}")
            groups.append((scope, [row for row in rows if row[0]]))
        return groups

    async def async_prime_pin(self, pin, *scopes: str, ignore_lockout: bool = False) -> None:
        """Compare a PIN with the stored hashes in a worker thread.

        Only one attempt is hashed at a time, so many attempts cannot occupy
        every core. Nothing is hashed once a lockout's guess budget is spent,
        because no PIN is checked then either. ``ignore_lockout`` is for
        Config Lock, which has its own failure counter.
        """
        pin = str(pin or "")
        if not pin:
            return
        lock = self.__dict__.get("_pin_check_lock")
        if lock is None:
            lock = self._pin_check_lock = asyncio.Lock()
        async with lock:
            if not ignore_lockout and not self.admin_pin_override_available():
                return
            groups = self._pin_check_groups(scopes)
            _key, results = self._pin_check_memo()
            now = time.monotonic()
            known = {
                stored: results[key][0]
                for _scope, rows in groups for stored, _ends in rows
                if (key := self._pin_check_key(pin, stored)) in results and results[key][1] > now
            }

            def compare() -> dict[str, bool]:
                found = dict(known)
                for scope, rows in groups:
                    matched_user = False
                    for stored, ends in rows:
                        # Once a non-admin matched, only an admin lookup continues.
                        if scope == "users" and matched_user and not ends:
                            continue
                        if stored not in found:
                            found[stored] = verify_pin(pin, stored)
                        if found[stored]:
                            if ends:
                                return found
                            matched_user = True
                return found

            found = await asyncio.to_thread(compare)
            now = time.monotonic()
            for key in [key for key, value in results.items() if value[1] <= now]:
                results.pop(key, None)
            while len(results) > PIN_CHECK_MEMO_MAX:
                results.pop(next(iter(results)))
            for stored, matched in found.items():
                results[self._pin_check_key(pin, stored)] = (matched, now + PIN_CHECK_MEMO_SECONDS)

    async def async_prime_new_pin(self, pin, *, compare: bool = True) -> None:
        """Hash a PIN that is about to be saved in a worker thread.

        Also compares it with every stored PIN, unless ``compare`` is off, so
        the checks that it is not already in use do not hash either.
        """
        pin = str(pin or "")
        if not pin:
            return
        lock = self.__dict__.get("_pin_check_lock")
        if lock is None:
            lock = self._pin_check_lock = asyncio.Lock()
        async with lock:
            stored = set()
            if compare:
                sos = self.get_sos_config()
                control = sos.get("incident_control_pin")
                stored = {
                    value for value in (
                        *(user.get("pin_hash") for user in self.data.get("users", []) if isinstance(user, dict)),
                        sos.get("duress_pin_hash"), sos.get("sos_pin_hash"), sos.get("ack_clear_pin_hash"),
                        control.get("pin_hash") if isinstance(control, dict) else None,
                    ) if value and isinstance(value, str)
                }
            new_hash, found = await asyncio.to_thread(
                lambda: (hash_pin(pin), {value: verify_pin(pin, value) for value in stored})
            )
            _key, results = self._pin_check_memo()
            expires = time.monotonic() + PIN_CHECK_MEMO_SECONDS
            for value, matched in found.items():
                results[self._pin_check_key(pin, value)] = (matched, expires)
            # One new PIN at a time: nothing here holds the PIN itself.
            self._primed_new_pin = (self._pin_check_key(pin, ""), new_hash, expires)

    def hash_new_pin(self, pin: str) -> str:
        """Return the hash for a new PIN, using the primed one once."""
        pin = str(pin)
        primed, self._primed_new_pin = self.__dict__.get("_primed_new_pin"), None
        if primed and primed[0] == self._pin_check_key(pin, "") and primed[2] > time.monotonic():
            stored = primed[1]
        else:
            stored = hash_pin(pin)
        # Reading the SOS settings asks whether each PIN is a default one.
        cache = self.__dict__.setdefault("_default_pin_checks", {})
        for default_pin in (SOS_DURESS_DEFAULT_PIN, SOS_PIN_DEFAULT_PIN, SOS_ACK_CLEAR_DEFAULT_PIN):
            cache[(default_pin, stored)] = pin == default_pin
        return stored

    async def async_count_unknown_pin(self, pin) -> None:
        """Count a wrong PIN on a path that refuses the request without a login.

        Those paths still look for an emergency PIN, so an uncounted guess
        there would be a free one. A household PIN is not a wrong guess.
        """
        await async_prime_pin(self, pin, "users")
        if self.admin_pin_override_available() and not self.find_user_by_pin(
            str(pin or ""), include_disabled=True
        ):
            await self.record_failed_attempt()

    def _emergency_pin_candidates(self) -> list[tuple[str, str, str, str]]:
        """Return (profile, hash key, stored hash, behavior key) of emergency PINs in use."""
        sos = self.get_sos_config()
        if not sos.get("enabled"):
            return []
        rows = []
        for profile, hash_key, enabled_key, behavior_key in (
            ("sos", "sos_pin_hash", "sos_pin_enabled", "sos_behavior"),
            ("duress", "duress_pin_hash", "duress_pin_enabled", "duress_behavior"),
        ):
            enabled = sos.get(enabled_key)
            if profile == "duress" and enabled is None:
                enabled = sos.get("pin_enabled", True)
            if enabled is not False:
                rows.append((profile, hash_key, sos.get(hash_key, ""), behavior_key))
        return rows

    def match_emergency_pin(self, pin: str) -> dict | None:
        """Return the SOS or duress profile this PIN belongs to, or None.

        During a lockout an emergency PIN works only if the settings allow it,
        and only while the lockout's guess budget lasts. Otherwise a locked
        keypad would allow unlimited guesses at the duress PIN, which disarms.
        """
        pin = str(pin or "")
        candidates = self._emergency_pin_candidates()
        if not pin or not candidates:
            return None
        sos = self.get_sos_config()
        if self.get_lockout_state()["locked"] and not (
            sos.get("allow_lockout_bypass", True) and self.admin_pin_override_available()
        ):
            return None
        for profile, hash_key, stored, behavior_key in candidates:
            if self._pin_matches(pin, stored):
                if stored and pin_hash_needs_upgrade(stored):
                    sos[hash_key] = hash_pin(pin)
                return {
                    "profile": profile,
                    "behavior": sos.get(behavior_key)
                    or ("silent_duress" if profile == "duress" else "loud_panic"),
                }
        return None

    def verify_sos_pin(self, pin: str) -> bool:
        return self.match_emergency_pin(pin) is not None

    def set_sos_pin(self, new_pin: str, pin_type: str = "sos") -> None:
        sos = self.get_sos_config()
        pin_type = str(pin_type or "").strip()
        if pin_type == "duress":
            key = "duress_pin_hash"
        elif pin_type == "ack_clear":
            sos.setdefault("incident_control_pin", {})["pin_hash"] = self.hash_new_pin(new_pin)
            sos["ack_clear_pin_hash"] = sos["incident_control_pin"]["pin_hash"]
            return
        else:
            key = "sos_pin_hash"
        sos[key] = self.hash_new_pin(new_pin)

    def is_sos_pin_default(self, pin_type: str = "duress") -> bool:
        sos = self.get_sos_config()
        pin_type = str(pin_type or "").strip()
        if pin_type == "duress":
            key = "duress_pin_hash"
        elif pin_type == "ack_clear":
            control_pin = sos.get("incident_control_pin") if isinstance(sos.get("incident_control_pin"), dict) else {}
            key = "pin_hash"
            stored = control_pin.get(key, sos.get("ack_clear_pin_hash", ""))
            return self._is_default_pin(SOS_ACK_CLEAR_DEFAULT_PIN, stored)
        else:
            key = "sos_pin_hash"
        stored = sos.get(key, "")
        if key == "duress_pin_hash":
            return self._is_default_pin(SOS_DURESS_DEFAULT_PIN, stored)
        return self._is_default_pin(SOS_PIN_DEFAULT_PIN, stored)

    def _is_default_pin(self, default_pin: str, stored: str) -> bool:
        """Cached: every SOS settings read asks, and the answer changes only with the hash."""
        cache = self.__dict__.setdefault("_default_pin_checks", {})
        key = (default_pin, stored)
        if key not in cache:
            if len(cache) >= 16:
                cache.clear()
            cache[key] = verify_pin(default_pin, stored)
        return cache[key]

    def is_sos_pin(self, pin: str) -> bool:
        return self.is_emergency_pin(pin)

    def is_emergency_pin(self, pin: str, pin_type: str | None = None) -> bool:
        sos = self.get_sos_config()
        pin = str(pin or "")
        if not pin:
            return False
        keys = []
        if pin_type in ("duress", "sos", "ack_clear"):
            if pin_type == "duress":
                keys = ["duress_pin_hash"]
            elif pin_type == "ack_clear":
                control_pin = sos.get("incident_control_pin") if isinstance(sos.get("incident_control_pin"), dict) else {}
                stored = control_pin.get("pin_hash", sos.get("ack_clear_pin_hash", ""))
                if stored and pin_hash_needs_upgrade(stored) and verify_pin(pin, stored):
                    control_pin["pin_hash"] = hash_pin(pin)
                    sos["ack_clear_pin_hash"] = control_pin["pin_hash"]
                return self._pin_matches(pin, stored)
            else:
                keys = ["sos_pin_hash"]
        else:
            keys = ["duress_pin_hash", "sos_pin_hash"]
        return any(self._pin_matches(pin, sos.get(key, "")) for key in keys)

    def find_sos_ack_clear_by_pin(self, pin: str) -> dict | None:
        return self.find_sos_incident_control_by_pin(pin)

    def _incident_control_pin_allows(self, mode: str, action: str | None = None) -> bool:
        mode = str(mode or "disabled")
        action = str(action or "").strip()
        if mode == "disabled":
            return False
        if not action:
            return mode in {"acknowledge", "clear", "acknowledge_then_clear"}
        if action == "acknowledge":
            return mode in {"acknowledge", "acknowledge_then_clear"}
        if action == "clear":
            return mode in {"clear", "acknowledge_then_clear"}
        return False

    def find_sos_incident_control_by_pin(self, pin: str, action: str | None = None) -> dict | None:
        sos = self.get_sos_config()
        control_pin = sos.get("incident_control_pin") if isinstance(sos.get("incident_control_pin"), dict) else {}
        if not sos.get("enabled") or not control_pin.get("enabled"):
            return None
        if control_pin.get("requires_active_incident", True):
            runtime = self.get_sos_runtime()
            if not runtime.get("sos_active"):
                return None
        mode = str(control_pin.get("mode") or "disabled")
        if not self._incident_control_pin_allows(mode, action):
            return None
        stored = control_pin.get("pin_hash") or sos.get("ack_clear_pin_hash", "")
        if self._pin_matches(str(pin or ""), stored):
            if stored and pin_hash_needs_upgrade(stored):
                control_pin["pin_hash"] = hash_pin(str(pin))
                sos["ack_clear_pin_hash"] = control_pin["pin_hash"]
            return {
                "id": "sos_incident_control_pin",
                "name": "SOS incident control PIN",
                "role": "admin",
                "enabled": True,
                "_sos_incident_control": True,
                "_sos_ack_clear": True,
                "mode": mode,
            }
        return None

    async def log_sos_audit(
        self,
        action: str,
        result: str = "success",
        *,
        details: str | None = None,
        extra: dict | None = None,
        defer_save: bool = False,
    ) -> None:
        """Append an admin-only SOS audit entry. Raw PIN values must never be passed."""
        now = utcnow()
        entry: dict = {
            "ts": now.isoformat(timespec="milliseconds"),
            "action": action,
            "result": result,
        }
        if details:
            entry["details"] = details
        if extra:
            entry.update(extra)

        audit = self.data.setdefault("sos_audit_log", [])
        audit.append(entry)
        self.record_history_rows(("sos_audit_log",))
        self._prune_sos_audit()
        self.mark_history_dirty("sos_audit", config=True, expedite=True)

    def _prune_sos_audit(self) -> None:
        cutoff = utcnow() - timedelta(days=USER_ACTIVITY_RETENTION_DAYS)
        kept = []
        for entry in self.data.get("sos_audit_log", []):
            ts = _datetime_from_iso(entry.get("ts", ""))
            if ts and ts >= cutoff:
                kept.append(entry)
        kept = kept[-_MAX_SOS_AUDIT_ENTRIES:]
        self.record_history_prune(("sos_audit_log",), self.data.get("sos_audit_log", []), kept)
        self.data["sos_audit_log"] = kept

    # ─────────────────────────────────────────────
    # User authentication helpers
    # ─────────────────────────────────────────────

    def find_user_by_pin(self, pin: str, *, include_disabled: bool = False) -> dict | None:
        """Return the first enabled user whose PIN matches, or None.

        Uses verify_pin() for constant-time comparison — the raw PIN is never
        stored or logged.

        Opportunistic upgrade: if the stored hash is in legacy SHA-256 format
        (no colon separator), it is silently re-hashed with PBKDF2 in-memory.
        The upgrade is persisted by the caller's subsequent save() (e.g. via
        record_successful_auth), so no extra save() call is needed here.
        """
        if not pin:
            return None
        for user in self.data.get("users", []):
            if not include_disabled and not user.get("enabled", True):
                continue
            stored = user.get("pin_hash", "")
            if self._pin_matches(pin, stored):
                # Upgrade legacy flat SHA-256 → PBKDF2 on next write
                if stored and pin_hash_needs_upgrade(stored):
                    user["pin_hash"] = hash_pin(pin)
                return user
        return None

    def find_admin_by_pin(self, pin: str, *, include_disabled: bool = False) -> dict | None:
        """Return an enabled admin user whose PIN matches, or None.

        Used to grant lockout-bypass access — only admin-role users can override
        the system-wide lockout.  Same PBKDF2 opportunistic-upgrade behaviour as
        find_user_by_pin().
        """
        if not pin:
            return None
        for user in self.data.get("users", []):
            if not include_disabled and not user.get("enabled", True):
                continue
            if user.get("role") != "admin":
                continue
            stored = user.get("pin_hash", "")
            if self._pin_matches(pin, stored):
                if stored and pin_hash_needs_upgrade(stored):
                    user["pin_hash"] = hash_pin(pin)
                return user
        return None

    def find_authorized_admin_by_pin(self, pin: str) -> dict | None:
        """Return an admin whose PIN and current access window are valid.

        Privileged configuration and incident controls must use this helper.
        ``find_admin_by_pin`` remains available for callers that intentionally
        need identity lookup before recording a detailed access-window denial.
        """
        user = self.find_admin_by_pin(pin)
        if not user:
            return None
        access = self.evaluate_user_access_window(user)
        return user if access.get("allowed") else None

    @staticmethod
    def is_permanent_admin(user: dict | None) -> bool:
        """Return whether a user provides durable administrator recovery."""
        if not isinstance(user, dict):
            return False
        temporary = user.get("temporary_access")
        return bool(
            user.get("role") == "admin"
            and user.get("enabled", True)
            and not (isinstance(temporary, dict) and temporary.get("enabled"))
        )

    def set_user_pin(self, user: dict, new_pin: str) -> None:
        """Hash a new PIN with PBKDF2 and store it. Removes any legacy plain PIN field."""
        user["pin_hash"] = self.hash_new_pin(new_pin)
        user.pop("pin", None)

    def is_pin_unique(self, pin: str, exclude_id: str | None = None) -> bool:
        """Return True if no existing user (enabled or not) has this PIN.

        Uses verify_pin() because PBKDF2 hashes are non-comparable directly
        (each one uses a different random salt).
        """
        return not any(
            self._pin_matches(pin, u.get("pin_hash", ""))
            for u in self.data.get("users", [])
            if u.get("id") != exclude_id
        )

    def count_admins(self) -> int:
        """Return the number of currently enabled admin users."""
        return sum(
            1
            for u in self.data.get("users", [])
            if u.get("role") == "admin" and u.get("enabled", True)
        )

    def count_permanent_admins(self) -> int:
        """Return enabled administrators without a temporary access window."""
        return sum(
            1 for user in self.data.get("users", [])
            if self.is_permanent_admin(user)
        )

    # ─────────────────────────────────────────────
    # User activity logging
    # ─────────────────────────────────────────────

    async def log_user_activity(
        self,
        user: dict | None,
        action: str,
        result: str,
        details: str | None = None,
        extra: dict | None = None,
        *,
        defer_save: bool = False,
    ):
        """Append an entry to user_activity_log and prune old entries.

        extra: optional dict of additional structured fields merged into the entry
               (e.g. {"pin_length": 4}).  Raw PIN values must never be passed here.
        """
        self._touch_mobile_activity()
        now = utcnow()
        day = now.date().isoformat()

        self.data.setdefault("user_activity_log", {})
        self.data["user_activity_log"].setdefault(day, [])

        entry: dict = {
            "ts": now.isoformat(timespec="milliseconds"),
            "user_id":   user["id"]   if user else None,
            "user_name": user["name"] if user else None,
            "action": action,
            "result": result,
        }
        if details:
            entry["details"] = details
        # Extra fields add to a record; they never change who, what or when.
        entry.update({key: value for key, value in (extra or {}).items() if key not in entry})

        # Attribution: if record_successful_auth() found recent failures, tag the
        # same person's action. An older count belongs to something else.
        pending = getattr(self, "_pending_prior_failures", 0)
        if pending and user and result == "success":
            self._pending_prior_failures = 0
            user_id, authenticated_at = self._prior_failures_owner
            if user_id == user.get("id") and timedelta(0) <= now - authenticated_at <= _PRIOR_FAILURES_MAX_AGE:
                entry["prior_failures"] = pending

        self.data["user_activity_log"][day].append(entry)
        self.record_history_rows(("user_activity_log", day))
        self._prune_user_activity()
        # Informational phone diagnostics can wait for the normal interval.
        self.mark_history_dirty("user_activity_log", config=True, feeds={"activity"},
                                expedite=not is_internal_history_diagnostic(entry))

    def _prune_user_activity(self):
        self._touch_mobile_activity()
        for day, events in self.data.get("user_activity_log", {}).items():
            if isinstance(events, list) and len(events) > _MAX_USER_ACTIVITY_EVENTS_PER_DAY:
                dropped = len(events) - _MAX_USER_ACTIVITY_EVENTS_PER_DAY
                self.record_history_change(("user_activity_log", day), operation="trim", count=dropped)
                del events[:dropped]
                maintenance = self.data.setdefault("history", {}).setdefault("maintenance", {})
                maintenance["user_activity_events_dropped"] = int(
                    maintenance.get("user_activity_events_dropped") or 0
                ) + dropped
        retention_days = self.get_history_settings().get("security_retention_days", -1)
        if retention_days == -1:
            return
        cutoff = utcnow().date() - timedelta(days=retention_days or USER_ACTIVITY_RETENTION_DAYS)

        previous = self.data["user_activity_log"]
        self.data["user_activity_log"] = {
            day: events
            for day, events in self.data.get("user_activity_log", {}).items()
            if (
                (parsed := _datetime_from_iso(day)) is not None
                and parsed.date() >= cutoff
            )
        }
        for day in previous.keys() - self.data["user_activity_log"].keys():
            self.record_history_change(("user_activity_log", day), operation="delete")
            self._history_list_lengths.pop(("user_activity_log", day), None)

    # ─────────────────────────────────────────────
    # Bruteforce / lockout tracking
    # ─────────────────────────────────────────────

    def _get_security(self) -> dict:
        sec = self.data.setdefault("security", {
            "failed_attempts": 0,
            "last_failed_ts": None,
            "lock_until": None,
            "lockout_count": 0,
            "users": {},
            "pin_lockout": {
                "enabled": True,
                "log_failed_attempts": True,
                "max_failures": PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
                "initial_lockout_seconds": PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS,
                "multiplier": PIN_LOCKOUT_DEFAULT_MULTIPLIER,
            },
        })
        # setdefault above only supplies the full object when the key is
        # absent. Older and partially recovered stores may contain a sparse
        # security mapping, so every field used by lockout decisions must also
        # be repaired individually.
        sec.setdefault("failed_attempts", 0)
        sec.setdefault("last_failed_ts", None)
        sec.setdefault("lock_until", None)
        sec.setdefault("lockout_count", 0)
        if not isinstance(sec.get("users"), dict):
            sec["users"] = {}
        sec["pin_lockout"] = _normalize_pin_lockout_settings(
            sec.get("pin_lockout")
        )
        self._ensure_sos_schema(self.data)
        return sec

    def _get_user_security(self, user_id: str) -> dict:
        sec = self._get_security()
        sec["users"].setdefault(user_id, {
            "failed_attempts": 0,
            "last_failed_ts": None,
            "lock_until": None,
        })
        usec = sec["users"][user_id]
        if not isinstance(usec, dict):
            usec = {}
            sec["users"][user_id] = usec
        usec.setdefault("failed_attempts", 0)
        usec.setdefault("last_failed_ts", None)
        usec.setdefault("lock_until", None)
        usec["failed_attempts"] = _clamp_int(
            usec.get("failed_attempts"), 0, 0, 50
        )
        return usec

    def get_arming_policy(self) -> dict:
        """Return the normalized open-sensor arming policy."""
        return normalize_arming_policy(self.data.get("arming_policy"))

    def get_lockout_state(self) -> dict:
        """Return {"locked": bool, "retry_after": int|None, "failed_attempts": int}."""
        sec = self._get_security()
        lock_until = sec.get("lock_until")
        if lock_until:
            dt = _datetime_from_iso(lock_until)
            if dt and utcnow() < dt:
                remaining = int((dt - utcnow()).total_seconds())
                return {"locked": True, "retry_after": remaining, "failed_attempts": sec["failed_attempts"]}
            sec["lock_until"] = None
            sec["failed_attempts"] = 0
        return {"locked": False, "retry_after": None, "failed_attempts": sec.get("failed_attempts", 0)}

    def get_user_lockout_state(self, user_id: str) -> dict:
        """Return {"locked": bool, "retry_after": int|None}."""
        usec = self._get_user_security(user_id)
        lock_until = usec.get("lock_until")
        if lock_until:
            dt = _datetime_from_iso(lock_until)
            if dt and utcnow() < dt:
                remaining = int((dt - utcnow()).total_seconds())
                return {"locked": True, "retry_after": remaining}
            usec["lock_until"] = None
            usec["failed_attempts"] = 0
        return {"locked": False, "retry_after": None}

    def _pin_override_misses(self) -> int:
        """Wrong PINs tried against the admin override in the current lockout."""
        lock_until = self._get_security().get("lock_until")
        if not lock_until or getattr(self, "_override_lock_until", None) != lock_until:
            return 0
        return int(getattr(self, "_override_misses", 0) or 0)

    def admin_pin_override_available(self) -> bool:
        """Return whether a PIN may be checked at all right now.

        Outside a lockout every PIN path may verify.  During a lockout only the
        admin override and the emergency PINs are checked, and only until they absorbed
        ``PIN_LOCKOUT_OVERRIDE_MAX_MISSES`` wrong PINs.  After that no PIN is
        verified until the lockout ends, so a locked keypad is not an unlimited
        oracle for the admin or duress PIN.
        """
        if not self.get_lockout_state()["locked"]:
            return True
        return self._pin_override_misses() < PIN_LOCKOUT_OVERRIDE_MAX_MISSES

    def _recent_pin_failures(self, now) -> list:
        cutoff = now - timedelta(seconds=PIN_ROLLING_WINDOW_SECONDS)
        recent = [
            ts for ts in (getattr(self, "_recent_pin_failure_times", None) or [])
            if ts >= cutoff
        ]
        self._recent_pin_failure_times = recent
        return recent

    async def record_failed_attempt(self) -> tuple[bool, int]:
        """Record a wrong PIN on any path, including while the system is locked.

        Returns (lockout_triggered, lock_duration_seconds).
        lock_duration_seconds is 0 when no lockout was triggered.

        Progressive escalation: each consecutive lockout episode doubles the
        lock duration.  lockout_count resets to 0 on successful authentication.
        A wrong PIN during a lockout is charged to the admin override budget
        instead of the episode counter.  Every wrong PIN also enters a rolling
        window that a valid PIN does not reset.
        """
        sec = self._get_security()
        pl  = sec["pin_lockout"]

        enabled      = bool(pl.get("enabled", True))
        max_failures = int(pl.get("max_failures", PIN_LOCKOUT_DEFAULT_MAX_FAILURES))
        initial_secs = int(pl.get("initial_lockout_seconds", PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS))
        multiplier   = float(pl.get("multiplier", PIN_LOCKOUT_DEFAULT_MULTIPLIER))

        now = utcnow()
        recent = self._recent_pin_failures(now)
        recent.append(now)
        del recent[:-64]

        if self.get_lockout_state()["locked"]:
            lock_until = sec.get("lock_until")
            misses = self._pin_override_misses() + 1
            self._override_lock_until = lock_until
            self._override_misses = misses
            sec["last_failed_ts"] = now.isoformat(timespec="seconds")
            return False, 0

        sec["failed_attempts"] = sec.get("failed_attempts", 0) + 1
        sec["last_failed_ts"]  = now.isoformat(timespec="seconds")

        lockout_triggered = False
        lock_duration     = 0
        if enabled and (
            sec["failed_attempts"] >= max_failures
            or len(recent) >= PIN_ROLLING_MAX_FAILURES
        ):
            lockout_count = _clamp_int(sec.get("lockout_count"), 0, 0, 64)
            lock_duration = min(PIN_LOCKOUT_MAX_DURATION_SECONDS, initial_secs)
            # Saturating multiplication avoids both an unbounded lockout and
            # float/datetime overflow when restored settings contain a large
            # episode count or an administrator selected a high multiplier.
            for _ in range(lockout_count):
                if lock_duration >= PIN_LOCKOUT_MAX_DURATION_SECONDS:
                    break
                lock_duration = min(
                    PIN_LOCKOUT_MAX_DURATION_SECONDS,
                    max(1, int(lock_duration * multiplier)),
                )
            sec["lock_until"]       = (utcnow() + timedelta(seconds=lock_duration)).isoformat(timespec="seconds")
            sec["lockout_count"]    = min(64, lockout_count + 1)
            sec["failed_attempts"]  = 0   # reset per-episode counter
            lockout_triggered = True

        # The counters live in configuration; history is not rewritten here.
        await self.save(include_history=False)
        if lockout_triggered:
            self.mark_history_dirty("security_lockout", expedite=True)
        return lockout_triggered, lock_duration

    def count_recent_failures(self, window_seconds: int = 300) -> int:
        """Count failed auth attempts (wrong PIN + locked rejections) since the last
        successful auth and within the trailing window_seconds.

        Scoping to the last success prevents attributing one user's failures to a
        different user who authenticates shortly after.  Locked rejections are
        included because the user explicitly asked for them when requesting the PIN
        and failed to gain access regardless of the reason.
        """
        cutoff_dt = utcnow() - timedelta(seconds=window_seconds)
        log = self.data.get("user_activity_log", {})

        # Find the most-recent success timestamp across all days (entries in each
        # day list are chronological so the last element of the newest day is newest).
        last_success_dt = None
        for entries in log.values():
            for entry in entries:
                if entry.get("result") == "success":
                    ts_str = entry.get("ts", "")
                    if ts_str:
                        ts_dt = _datetime_from_iso(ts_str)
                        if ts_dt and (last_success_dt is None or ts_dt > last_success_dt):
                            last_success_dt = ts_dt

        total = 0
        for entries in log.values():
            for e in entries:
                if e.get("action") not in ("failed_pin", "locked"):
                    continue
                ts_str = e.get("ts", "")
                if not ts_str:
                    continue
                ts_dt = _datetime_from_iso(ts_str)
                if not ts_dt:
                    continue
                if ts_dt < cutoff_dt:
                    continue
                if last_success_dt and ts_dt <= last_success_dt:
                    continue
                total += 1
        return total

    async def record_successful_auth(self, user: dict) -> None:
        """Reset global failure counter and escalation level on successful auth.

        Stashes the recent failure count so the next log_user_activity() success
        entry (logged by alarm_control_panel) can include attribution.
        """
        self._pending_prior_failures = self.count_recent_failures(window_seconds=300)
        self._prior_failures_owner = (user.get("id"), utcnow())
        sec = self._get_security()
        sec["failed_attempts"] = 0
        sec["lock_until"]      = None
        sec["last_failed_ts"]  = None
        sec["lockout_count"]   = 0
        # Authentication is verified before this bookkeeping. Disk contention
        # must not prevent the resulting disarm.
        self.schedule_save(
            operation="successful_auth", delay_seconds=0.0, include_history=False,
        )

    # ─────────────────────────────────────────────
    # Sensor heartbeat stats
    # ─────────────────────────────────────────────

    def update_sensor_stats(
        self,
        sensor_id: str,
        now,
        sensor_name: str = "",
        sensor_type: str = "",
    ) -> bool:
        """Record a sensor event and update its interval statistics and activity profile.

        Returns True if the sensor had an active anomaly alert.
        """
        stats = self.data.setdefault("sensor_stats", {})
        managed = self.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        active_instance_id = (
            str(managed.get("sensor_instance_id") or "").strip()
            if isinstance(managed, dict)
            else ""
        )
        entry = stats.get(sensor_id)
        if entry is None and len(stats) >= _MAX_SENSOR_STATS_ENTRIES:
            if not isinstance(managed, dict):
                return False
            managed_ids = set(self.data.get("sensor_manager", {}).get("sensors", {}))
            removable = [
                (str(value.get("last_seen") or ""), key)
                for key, value in stats.items()
                if key not in managed_ids and isinstance(value, dict)
            ]
            if not removable:
                return False
            removed_id = min(removable)[1]
            self.record_history_change(("sensor_stats", removed_id), operation="delete")
            stats.pop(removed_id, None)
        was_alerted = bool(entry and entry.get("last_alert_ts"))
        day_key = now.date().isoformat()
        is_weekend = now.weekday() >= 5

        if entry is None:
            entry = {
                "sensor_name":        sensor_name or sensor_id,
                "sensor_type":        sensor_type or "unknown",
                "first_seen":         now.isoformat(timespec="seconds"),
                "last_seen":          now.isoformat(timespec="seconds"),
                "intervals_days":     [],
                "avg_days":           0.0,
                "interval_count":     0,
                "sample_count":       1,
                "weekday_events":     0 if is_weekend else 1,
                "weekend_events":     1 if is_weekend else 0,
                "active_dates":       [day_key],
                "active_day_count":   1,
                "weekday_active_days": 0 if is_weekend else 1,
                "weekend_active_days": 1 if is_weekend else 0,
                "pattern":            "limited",
                "pattern_confidence": 1.0,
                "last_alert_ts":      None,
                "heatmap_excluded":   False,
                "anomaly_monitoring_enabled": True,
                "sensor_instance_id": active_instance_id or None,
            }
            stats[sensor_id] = entry
            self.record_history_change(("sensor_stats", sensor_id))
            return was_alerted

        entry.setdefault("sensor_name",        sensor_id)
        entry.setdefault("sensor_type",        "unknown")
        entry.setdefault("first_seen",         _estimate_first_seen(entry))
        entry.setdefault("active_dates",       [])
        entry.setdefault("active_day_count",   0)
        entry.setdefault("weekday_active_days", 0)
        entry.setdefault("weekend_active_days", 0)
        entry.setdefault("interval_count",     0)
        entry.setdefault("weekday_events",     0)
        entry.setdefault("weekend_events",     0)
        entry.setdefault("pattern",            "both")
        entry.setdefault("pattern_confidence", 0.0)
        entry.setdefault("anomaly_monitoring_enabled", True)
        entry.setdefault("heatmap_excluded", False)
        if active_instance_id:
            entry["sensor_instance_id"] = active_instance_id

        if sensor_name:
            entry["sensor_name"] = sensor_name
        if sensor_type and sensor_type not in ("", "unknown"):
            entry["sensor_type"] = sensor_type

        last_seen_str = entry.get("last_seen")
        last_seen_day = _date_key_from_iso(last_seen_str)
        if last_seen_str:
            last_dt = parse_datetime(last_seen_str)
            if last_dt:
                interval_days = 0
                if last_seen_day:
                    try:
                        interval_days = (
                            datetime.fromisoformat(day_key).date()
                            - datetime.fromisoformat(last_seen_day).date()
                        ).days
                    except ValueError:
                        interval_days = int((now - last_dt).total_seconds() // 86400)
                if interval_days > 0:
                    intervals = _normalise_intervals(entry.get("intervals_days", []))
                    intervals.append(interval_days)
                    entry["intervals_days"] = intervals[-_MAX_SENSOR_INTERVALS:]

        if is_weekend:
            entry["weekend_events"] = entry.get("weekend_events", 0) + 1
        else:
            entry["weekday_events"] = entry.get("weekday_events", 0) + 1

        active_dates = set(_normalise_active_dates(entry.get("active_dates", [])))
        active_dates.add(day_key)
        entry["active_dates"] = sorted(active_dates)[-_MAX_SENSOR_ACTIVE_DATES:]
        entry["last_seen"]    = now.isoformat(timespec="seconds")
        entry["sample_count"] = entry.get("sample_count", 0) + 1
        _refresh_sensor_activity_profile(entry)

        if managed and not managed.get("enabled", True):
            entry["anomaly_monitoring_enabled"] = False
            entry["anomaly_monitoring_disabled_reason"] = "managed_sensor_disabled"
        else:
            entry["anomaly_monitoring_enabled"] = True
            entry.pop("anomaly_monitoring_disabled_reason", None)

        self.record_history_change(("sensor_stats", sensor_id))
        return was_alerted

    def clear_sensor_alert(self, sensor_id: str) -> None:
        entry = self.data.get("sensor_stats", {}).get(sensor_id)
        if entry:
            entry["last_alert_ts"] = None
            self.record_history_change(("sensor_stats", sensor_id))

    def set_sensor_alert(self, sensor_id: str, ts: str) -> None:
        entry = self.data.get("sensor_stats", {}).get(sensor_id)
        if entry:
            entry["last_alert_ts"] = ts
            self.record_history_change(("sensor_stats", sensor_id))

    # ─────────────────────────────────────────────
    # Sensor Manager CRUD
    # ─────────────────────────────────────────────

    def add_managed_sensor(
        self,
        sensor_id: str,
        sensor_name: str,
        sensor_type: str,
        enabled: bool = True,
        bindings: list | None = None,
        origin: str | None = None,
        origin_detail: str | None = None,
    ) -> dict:
        """Create a new managed sensor record. Raises ValueError if sensor_id already exists."""
        self._touch_mobile_activity()
        if not isinstance(enabled, bool):
            raise ValueError("enabled_must_be_boolean")
        manager = self.data["sensor_manager"]
        sensors = manager["sensors"]
        if resource_is_suppressed(
            self.data,
            "alarm_sensor",
            resource_id=str(sensor_id),
            source_identity=str(sensor_id),
        ):
            raise ValueError("lifecycle_resource_suppressed_forget_required")
        if sensor_id in sensors:
            raise ValueError(f"Sensor ID already exists: {sensor_id}")
        instance_id = f"sensor_instance_{uuid4().hex}"
        record: dict = {
            "sensor_id":   sensor_id,
            "sensor_instance_id": instance_id,
            "revision": 1,
            "sensor_name": sensor_name,
            "sensor_type": sensor_type,
            "enabled":     enabled,
            "bindings":    copy.deepcopy(bindings or []),
        }

        for binding in record["bindings"]:
            if isinstance(binding, dict):
                binding["sensor_instance_id"] = instance_id
        if origin:
            record["origin"] = origin
        if origin_detail:
            record["origin_detail"] = origin_detail
        sensors[sensor_id] = record
        # Explicit creation wins over the non-reserving deletion race guard.
        recent = manager.setdefault("recent_sensor_deletions", [])
        if isinstance(recent, list):
            manager["recent_sensor_deletions"] = [
                item for item in recent
                if not (isinstance(item, dict) and item.get("sensor_id") == sensor_id)
            ]
        stat = self.data.get("sensor_stats", {}).get(sensor_id)
        if stat and str(stat.get("sensor_instance_id") or "") != instance_id:
            archive = self.data["sensor_manager"].setdefault("sensor_stats_archive", [])
            archived = copy.deepcopy(stat)
            archived.setdefault("sensor_id", sensor_id)
            archived.setdefault("sensor_name", archived.get("sensor_name") or sensor_id)
            archive.append(archived)
            self.record_history_change(("sensor_stats", sensor_id), operation="delete")
            self.data.get("sensor_stats", {}).pop(sensor_id, None)
            self._touch_sensor_stats()
            stat = None
        if stat:
            stat["sensor_name"] = sensor_name or stat.get("sensor_name", sensor_id)
            stat["sensor_type"] = sensor_type or stat.get("sensor_type", "unknown")
            stat["heatmap_excluded"] = False
            stat["anomaly_monitoring_enabled"] = bool(enabled)
            if enabled:
                stat.pop("anomaly_monitoring_disabled_reason", None)
            else:
                stat["anomaly_monitoring_disabled_reason"] = "managed_sensor_disabled"
                stat["last_alert_ts"] = None
            self._touch_sensor_stats()
            self.record_history_change(("sensor_stats", sensor_id))
        return record

    def update_managed_sensor(
        self,
        sensor_id: str,
        patch: dict,
        *,
        expected_instance_id: str | None = None,
        expected_revision: int | None = None,
    ) -> dict:
        """Merge patch into existing managed sensor. Raises KeyError if not found."""
        self._touch_mobile_activity()
        sensors = self.data["sensor_manager"]["sensors"]
        if sensor_id not in sensors:
            raise KeyError(f"Sensor not found: {sensor_id}")
        record = sensors[sensor_id]
        if expected_instance_id and record.get("sensor_instance_id") != expected_instance_id:
            raise ValueError("sensor_instance_mismatch")
        if expected_revision is not None and int(record.get("revision", 1)) != int(expected_revision):
            raise ValueError("stale_instance_revision")
        safe_patch = dict(patch or {})
        safe_patch.pop("sensor_id", None)
        safe_patch.pop("sensor_instance_id", None)
        safe_patch.pop("revision", None)
        if "enabled" in safe_patch and not isinstance(safe_patch.get("enabled"), bool):
            raise ValueError("enabled_must_be_boolean")
        if isinstance(safe_patch.get("bindings"), list):
            safe_patch["bindings"] = copy.deepcopy(safe_patch["bindings"])
            for binding in safe_patch["bindings"]:
                if isinstance(binding, dict):
                    binding["sensor_instance_id"] = record.get("sensor_instance_id")
        record.update(safe_patch)
        record["revision"] = int(record.get("revision", 1)) + 1
        stat = self.data.get("sensor_stats", {}).get(sensor_id)
        if stat:
            touched = False
            if "sensor_name" in safe_patch:
                stat["sensor_name"] = sensors[sensor_id].get("sensor_name") or sensor_id
                touched = True
            if "sensor_type" in safe_patch:
                stat["sensor_type"] = sensors[sensor_id].get("sensor_type") or "unknown"
                touched = True
            if "enabled" in safe_patch:
                enabled = bool(sensors[sensor_id].get("enabled", True))
                stat["anomaly_monitoring_enabled"] = enabled
                if enabled:
                    stat.pop("anomaly_monitoring_disabled_reason", None)
                else:
                    stat["anomaly_monitoring_disabled_reason"] = "managed_sensor_disabled"
                    stat["last_alert_ts"] = None
                touched = True
            if touched:
                self._touch_sensor_stats()
                self.record_history_change(("sensor_stats", sensor_id))
        return record

    def is_sensor_id_available(
        self,
        sensor_id: str,
        *,
        excluding_instance_id: str | None = None,
        include_pending_creations: bool = True,
    ) -> bool:
        sid = str(sensor_id or "").strip()
        if not sid:
            return False
        active = self.data.get("sensor_manager", {}).get("sensors", {}).get(sid)
        if isinstance(active, dict) and active.get("sensor_instance_id") != excluding_instance_id:
            return False
        # Source-owned active records also reserve the public ID. Historical
        # RF records do not live here; paired_sensors is the active registry.
        paired = self.data.get("rf_bridge", {}).get("paired_sensors", {})
        if sid in paired and not (
            isinstance(active, dict)
            and active.get("sensor_instance_id") == excluding_instance_id
        ):
            return False
        if include_pending_creations:
            pending = self.data.get("sensor_manager", {}).get("pending_sensor_ids", {})
            if isinstance(pending, dict) and sid in pending:
                return False
        return True

    def was_sensor_recently_deleted(self, sensor_id: str) -> bool:
        """Return whether automatic source promotion should ignore this ID.

        This short-lived guard does not reserve the public ID. Explicit sensor
        creation clears it immediately.
        """
        sid = str(sensor_id or "").strip()
        if not sid:
            return False
        now = utcnow()
        recent = self.data.get("sensor_manager", {}).get("recent_sensor_deletions", [])
        for item in reversed(recent if isinstance(recent, list) else []):
            if not isinstance(item, dict) or item.get("sensor_id") != sid:
                continue
            expires = _datetime_from_iso(item.get("expires_at"))
            return bool(expires and expires > now)
        return False

    def make_unique_managed_sensor_id(
        self,
        preferred: str,
        *,
        reserved: set[str] | None = None,
    ) -> str:
        sensors = self.data.get("sensor_manager", {}).get("sensors", {})
        reserved_ids = {str(v).strip() for v in (reserved or set()) if str(v).strip()}
        candidate = str(preferred or "").strip().lower()
        candidate = re.sub(r"[^a-z0-9_]+", "_", candidate).strip("_")
        if not candidate:
            candidate = "sensor_alias"
        if candidate[0].isdigit():
            candidate = f"sensor_{candidate}"
        if self.is_sensor_id_available(candidate) and candidate not in reserved_ids:
            return candidate
        index = 2
        while True:
            probe = f"{candidate}_{index}"
            if self.is_sensor_id_available(probe) and probe not in reserved_ids:
                return probe
            index += 1

    def delete_managed_sensor(
        self,
        sensor_id: str,
        remove_from_zones: bool = True,
        clear_stats: bool = False,
        remove_from_heatmap: bool = False,
        clear_history: bool = False,
        expected_instance_id: str | None = None,
        expected_revision: int | None = None,
        expected_source: str | None = None,
    ) -> dict:
        """Remove a managed sensor atomically.

        remove_from_zones: retained for call compatibility; active zone
            references are always removed so a deleted public ID cannot bind
            to a future sensor lifetime.
        clear_stats:       also remove sensor_stats[sensor_id] entirely.
        remove_from_heatmap: hide retained history/stats from the heatmap.
        clear_history:     remove activity history and stats for this sensor.

        Does NOT delete activity_log entries - history is preserved by design.
        """
        self._touch_mobile_activity()
        manager = self.data["sensor_manager"]
        sensors = manager["sensors"]
        record = sensors.get(sensor_id)
        if not isinstance(record, dict):
            recent = manager.get("recent_sensor_deletions", [])
            previous = next((
                item for item in reversed(recent)
                if isinstance(item, dict)
                and item.get("sensor_id") == sensor_id
                and (not expected_instance_id or item.get("sensor_instance_id") == expected_instance_id)
            ), None)
            if previous:
                return {**copy.deepcopy(previous), "deleted": True, "already_deleted": True}
            raise KeyError("sensor_not_found")
        instance_id = str(record.get("sensor_instance_id") or "")
        if expected_instance_id and instance_id != expected_instance_id:
            raise ValueError("sensor_instance_mismatch")
        if expected_revision is not None and int(record.get("revision", 1)) != int(expected_revision):
            raise ValueError("stale_instance_revision")
        actual_source = classify_managed_sensor_source(record)
        if expected_source and actual_source != expected_source:
            raise ValueError("sensor_source_mismatch")

        removed_bindings = len(record.get("bindings") or [])
        removed_memberships = 0
        disabled_rules = 0
        sensors.pop(sensor_id, None)
        if record.get("origin") == "camera":
            cameras = self.data.get("camera_registry", {}).get("cameras", {})
            for camera in cameras.values() if isinstance(cameras, dict) else ():
                if not isinstance(camera, dict):
                    continue
                if camera.get("sensor_id") == sensor_id:
                    camera.pop("sensor_id", None)
                for channel in camera.get("channels", {}).values():
                    if isinstance(channel, dict) and channel.get("sensor_id") == sensor_id:
                        channel.pop("sensor_id", None)
                        channel["destination"] = "diagnostics"
                        channel["alert_enabled"] = False
                        channel["alarm_enabled"] = False
        for zone in self.data.get("zones", {}).values():
            sensors_list = zone.get("sensors", [])
            if sensor_id in sensors_list:
                zone["sensors"] = [sid for sid in sensors_list if sid != sensor_id]
                removed_memberships += 1

        for mode in self.data.get("modes", {}).values():
            if not isinstance(mode, dict):
                continue
            for field in ("sensors", "sensor_ids", "excluded_sensors", "allow_open_sensors"):
                members = mode.get(field, [])
                if isinstance(members, list) and sensor_id in members:
                    mode[field] = [sid for sid in members if sid != sensor_id]
                    removed_memberships += 1

        # Deleted active references must not bind to a future sensor lifetime.
        sensor_alerts = self.data.get("notifications", {}).get("sensor_alerts", {})
        for rule in sensor_alerts.get("rules", []) if isinstance(sensor_alerts, dict) else []:
            if not isinstance(rule, dict):
                continue
            refs = rule.get("sensor_ids") or rule.get("sensors") or []
            if sensor_id in refs or rule.get("sensor_id") == sensor_id:
                rule["enabled"] = False
                rule["disabled_reason"] = "referenced_sensor_deleted"
                rule["deleted_sensor_reference"] = {
                    "sensor_id": sensor_id,
                    "sensor_instance_id": instance_id,
                }
                disabled_rules += 1

        def _references_sensor(value) -> bool:
            if isinstance(value, dict):
                return any(_references_sensor(child) for child in value.values())
            if isinstance(value, list):
                return any(_references_sensor(child) for child in value)
            return value == sensor_id

        recipes = manager.get("recipes", {})
        for key, value in recipes.items() if isinstance(recipes, dict) else []:
            rows = value.get("rules", []) if isinstance(value, dict) else value
            if not isinstance(rows, list):
                continue
            for rule in rows:
                if isinstance(rule, dict) and _references_sensor(rule):
                    rule["enabled"] = False
                    rule["disabled_reason"] = "referenced_sensor_deleted"
                    rule["deleted_sensor_reference"] = {
                        "sensor_id": sensor_id,
                        "sensor_instance_id": instance_id,
                    }
                    disabled_rules += 1

        sources = manager.get("external_event_sources", [])
        if isinstance(sources, list):
            manager["external_event_sources"] = [
                source for source in sources
                if not (
                    isinstance(source, dict)
                    and (
                        source.get("managed_sensor_id") == sensor_id
                        or (
                            isinstance(source.get("config"), dict)
                            and source["config"].get("managed_sensor_id") == sensor_id
                        )
                    )
                )
            ]

        # SOS source references are active configuration too. Remove only the
        # exact managed-sensor source; historical incidents remain untouched.
        sos = self.data.get("security", {}).get("sos", {})
        trigger_sources = sos.get("trigger_sources", []) if isinstance(sos, dict) else []
        if isinstance(trigger_sources, list):
            retained_sources = []
            for source in trigger_sources:
                cfg = source.get("config", {}) if isinstance(source, dict) else {}
                owns_sensor = isinstance(source, dict) and (
                    source.get("managed_sensor_id") == sensor_id
                    or (isinstance(cfg, dict) and cfg.get("managed_sensor_id") == sensor_id)
                )
                if owns_sensor:
                    removed_memberships += 1
                else:
                    retained_sources.append(source)
            sos["trigger_sources"] = retained_sources
        pending = manager.setdefault("pending_sensor_ids", {})
        if isinstance(pending, dict):
            pending.pop(sensor_id, None)
        display = self.get_history_settings().setdefault("heatmap_display", {})
        display["hidden_sensor_ids"] = [
            sid for sid in display.get("hidden_sensor_ids", []) if sid != sensor_id
        ]
        # Sensor deletion preserves history. History removal is a separate,
        # explicitly confirmed operation and must never be coupled to ID
        # release or active configuration deletion.
        clear_history = False
        self._touch_sensor_stats()
        if remove_from_heatmap:
            self.remove_sensor_from_heatmap(sensor_id)
        if clear_stats:
            self.record_history_change(("sensor_stats", sensor_id), operation="delete")
            self.data.get("sensor_stats", {}).pop(sensor_id, None)
        else:
            stat = self.data.get("sensor_stats", {}).get(sensor_id)
            if stat:
                stat["sensor_instance_id"] = instance_id or stat.get("sensor_instance_id")
                stat["sensor_id"] = sensor_id
                stat["sensor_name_snapshot"] = record.get("sensor_name") or sensor_id
                stat["source_snapshot"] = actual_source
                stat["anomaly_monitoring_enabled"] = False
                stat["anomaly_monitoring_disabled_reason"] = "managed_sensor_deleted"
                stat["last_alert_ts"] = None
                self.record_history_change(("sensor_stats", sensor_id))
        result = {
            "deleted": True,
            "sensor_id": sensor_id,
            "sensor_instance_id": instance_id,
            "sensor_name": record.get("sensor_name") or sensor_id,
            "released_sensor_id": self.is_sensor_id_available(sensor_id),
            "removed_bindings": removed_bindings,
            "removed_memberships": removed_memberships,
            "disabled_rules": disabled_rules,
            "source": actual_source,
        }
        recent = manager.setdefault("recent_sensor_deletions", [])
        deleted_at = utcnow()
        recent.append({
            **copy.deepcopy(result),
            "deleted_at": deleted_at.isoformat(timespec="seconds"),
            "expires_at": (deleted_at + timedelta(hours=24)).isoformat(timespec="seconds"),
        })
        del recent[:-50]
        return result

    def reset_sensor_stats(self, sensor_id: str) -> None:
        """Zero out analytics data for sensor_id.

        Keeps the sensor_stats key with identity fields (sensor_name, sensor_type,
        last_seen) but clears all numeric/pattern analytics.
        Does NOT touch activity_log — historical activity remains browsable.
        """
        entry = self.data.get("sensor_stats", {}).get(sensor_id)
        if entry:
            self._touch_sensor_stats()
            entry["intervals_days"]     = []
            entry["avg_days"]           = 0.0
            entry["interval_count"]     = 0
            entry["sample_count"]       = 0
            entry["weekday_events"]     = 0
            entry["weekend_events"]     = 0
            entry["active_dates"]       = []
            entry["active_day_count"]   = 0
            entry["weekday_active_days"] = 0
            entry["weekend_active_days"] = 0
            entry["pattern"]            = "both"
            entry["pattern_confidence"] = 0.0
            entry["last_alert_ts"]      = None
            entry["first_seen"]         = None
            managed = self.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            if managed and not managed.get("enabled", True):
                entry["anomaly_monitoring_enabled"] = False
                entry["anomaly_monitoring_disabled_reason"] = "managed_sensor_disabled"
            else:
                entry["anomaly_monitoring_enabled"] = True
                entry.pop("anomaly_monitoring_disabled_reason", None)
            self.record_history_change(("sensor_stats", sensor_id))

    @property
    def sensor_stats_revision(self) -> str:
        """Change marker for configuration-driven sensor_stats edits.

        Commit-scope panel snapshots omit sensor_stats; a panel keeps its copy
        only while this marker is unchanged. The boot token prevents a restart
        from reusing a counter value an open panel already holds.
        """
        token = getattr(self, "_sensor_stats_boot_token", None)
        if token is None:
            token = self._sensor_stats_boot_token = secrets.token_hex(4)
        return f"{token}:{int(getattr(self, '_sensor_stats_changes', 0))}"

    def _touch_sensor_stats(self) -> None:
        self._sensor_stats_changes = int(getattr(self, "_sensor_stats_changes", 0)) + 1

    def remove_sensor_from_heatmap(self, sensor_id: str) -> None:
        """Hide a sensor from heatmap visualisations without deleting history."""
        self._touch_sensor_stats()
        stats = self.data.setdefault("sensor_stats", {})
        entry = stats.setdefault(sensor_id, {})
        managed = self.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id, {})
        entry.setdefault("sensor_name", managed.get("sensor_name") or sensor_id)
        entry.setdefault("sensor_type", managed.get("sensor_type") or "unknown")
        entry["heatmap_excluded"] = True
        entry["last_alert_ts"] = None
        entry["anomaly_monitoring_enabled"] = False
        entry["anomaly_monitoring_disabled_reason"] = "removed_from_heatmap"
        self.record_history_change(("sensor_stats", sensor_id))

    def clear_sensor_history(self, sensor_id: str, remove_stats: bool = False) -> None:
        """Remove all activity_log entries for sensor_id across all dates.

        Fully destructive - requires explicit user confirmation before calling.
        Also resets analytics via reset_sensor_stats().
        """
        self._touch_mobile_activity()
        self._touch_sensor_stats()
        for day, day_entries in self.data.get("activity_log", {}).items():
            kept = [e for e in day_entries if e.get("sensor_id") != sensor_id]
            self.record_history_prune(("activity_log", day), day_entries, kept)
            day_entries[:] = kept
        if remove_stats:
            self.record_history_change(("sensor_stats", sensor_id), operation="delete")
            self.data.get("sensor_stats", {}).pop(sensor_id, None)
        else:
            self.reset_sensor_stats(sensor_id)

    def get_sensor_profile(self, sensor_id: str) -> dict | None:
        return self.data.get("sensor_stats", {}).get(sensor_id)

    # ─────────────────────────────────────────────
    # Activity logging (sensor activity timeline)
    # ─────────────────────────────────────────────

    async def log_activity(
        self,
        sensor_id: str,
        sensor_type: str,
        event: str,
        state: str | None,
        mode: str | None,
        sensor_name: str,
        *,
        persist: bool = True,
        source_type: str | None = None,
        source_context: str | None = None,
        camera_id: str | None = None,
        camera_channel_id: str | None = None,
    ):
        self._touch_mobile_activity()
        now = utcnow()
        day = now.date().isoformat()

        self.data.setdefault("activity_log", {})
        self.data["activity_log"].setdefault(day, [])

        entry = {
            "ts":          now.isoformat(timespec="seconds"),
            "sensor_id":   sensor_id,
            "sensor_instance_id": (
                self.data.get("sensor_manager", {})
                .get("sensors", {})
                .get(sensor_id, {})
                .get("sensor_instance_id")
            ),
            "sensor_type": sensor_type,
            "sensor_name": sensor_name,
            "event":       event,
            "state":       state,
            "mode":        mode,
        }
        for key, value in (
            ("source_type", source_type),
            ("source_context", source_context),
            ("camera_id", camera_id),
            ("camera_channel_id", camera_channel_id),
        ):
            if value is not None:
                bounded = "".join(
                    char for char in str(value).strip() if char >= " " and char != "\x7f"
                )[:64]
                if bounded:
                    entry[key] = bounded
        self.data["activity_log"][day].append(entry)
        self.record_history_rows(("activity_log", day))

        self._prune_activity()
        if persist:
            self.mark_history_dirty("sensor_activity_history", feeds={"activity"})

    def _prune_activity(self):
        self._touch_mobile_activity()
        for day, events in self.data.get("activity_log", {}).items():
            if isinstance(events, list) and len(events) > _MAX_ACTIVITY_EVENTS_PER_DAY:
                dropped = len(events) - _MAX_ACTIVITY_EVENTS_PER_DAY
                self.record_history_change(("activity_log", day), operation="trim", count=dropped)
                del events[:dropped]
                maintenance = self.data.setdefault("history", {}).setdefault("maintenance", {})
                maintenance["sensor_activity_events_dropped"] = int(
                    maintenance.get("sensor_activity_events_dropped") or 0
                ) + dropped
                self.mark_history_dirty("sensor_activity_capacity", config=True)
        self._prune_heatmap_analytics()
        retention_days = self.get_history_settings().get("sensor_activity_retention_days", ACTIVITY_RETENTION_DAYS)
        if retention_days == -1:
            return
        cutoff = utcnow().date() - timedelta(days=retention_days or ACTIVITY_RETENTION_DAYS)

        previous = self.data["activity_log"]
        self.data["activity_log"] = {
            day: events
            for day, events in self.data.get("activity_log", {}).items()
            if (
                (parsed := _datetime_from_iso(day)) is not None
                and parsed.date() >= cutoff
            )
        }
        for day in previous.keys() - self.data["activity_log"].keys():
            self.record_history_change(("activity_log", day), operation="delete")
            self._history_list_lengths.pop(("activity_log", day), None)

    def _prune_heatmap_analytics(self) -> None:
        """Once a day, drop expired heatmap analytics of sensors no longer set up.

        A sensor that is still set up keeps its record however long it has been
        silent: the inactivity warning is learned from it.
        """
        now = utcnow()
        retention_days = self.get_history_settings()["heatmap_retention_days"]
        done = (now.date(), retention_days)
        if getattr(self, "_heatmap_pruned", None) == done:
            return
        self._heatmap_pruned = done
        cutoff = now - timedelta(days=retention_days)
        stats = self.data.get("sensor_stats") or {}
        managed = self.data.get("sensor_manager", {}).get("sensors", {})
        expired = [
            sensor_id for sensor_id, entry in stats.items()
            if sensor_id not in managed and isinstance(entry, dict)
            and (last_seen := _datetime_from_iso(entry.get("last_seen"))) is not None
            and last_seen < cutoff
        ]
        for sensor_id in expired:
            self.record_history_change(("sensor_stats", sensor_id), operation="delete")
            stats.pop(sensor_id)
        if expired:
            self._touch_sensor_stats()

    # ─────────────────────────────────────────────
    # Alarm trigger logging
    # ─────────────────────────────────────────────

    async def start_trigger(self, mode: str | None, sensor_id: str, *, defer_save: bool = False,
                            incident_id: str | None = None):
        now = utcnow().isoformat(timespec="seconds")

        self.data.setdefault("alarm_triggers", [])
        previous = self.data["alarm_triggers"][-1] if self.data["alarm_triggers"] else None
        if previous and not previous.get("closed") and incident_id and previous.get("incident_id") != incident_id:
            await self.close_trigger(incident_id=previous.get("incident_id"), reason="superseded")

        self.data["alarm_triggers"].append(
            {
                "start": now,
                # No armed mode: an always-on zone or SOS sounded while disarmed.
                "mode": mode or "disarmed",
                "initial_sensor": sensor_id,
                "events": [{"ts": now, "sensor": sensor_id}],
                **({"incident_id": incident_id} if incident_id else {}),
            }
        )
        if len(self.data["alarm_triggers"]) > _MAX_ALARM_TRIGGER_INCIDENTS:
            dropped = len(self.data["alarm_triggers"]) - _MAX_ALARM_TRIGGER_INCIDENTS
            self.record_history_rows(("alarm_triggers",))
            self.record_history_change(("alarm_triggers",), operation="trim", count=dropped)
            del self.data["alarm_triggers"][:dropped]
            maintenance = self.data.setdefault("history", {}).setdefault("maintenance", {})
            maintenance["alarm_trigger_incidents_dropped"] = int(
                maintenance.get("alarm_trigger_incidents_dropped") or 0
            ) + dropped

        self.record_history_rows(("alarm_triggers",))
        self._prune_triggers()
        self.mark_history_dirty("alarm_trigger_start", config=True, expedite=True, feeds={"activity"})

    async def append_trigger_event(self, event: dict):
        if not self.data.get("alarm_triggers"):
            return
        trigger = self.data["alarm_triggers"][-1]
        events = trigger.setdefault("events", [])
        path = ("alarm_triggers", len(self.data["alarm_triggers"]) - 1)
        if len(events) < MAX_TRIGGER_EVENTS_PER_INCIDENT:
            events.append(event)
            self.record_history_change((*path, "events"), operation="append", value=[event])
        else:
            trigger["events_dropped"] = int(trigger.get("events_dropped") or 0) + 1
            trigger["last_dropped_event"] = copy.deepcopy(event)
            self.record_history_change((*path, "events_dropped"))
            self.record_history_change((*path, "last_dropped_event"))
        self.mark_history_dirty("alarm_trigger_event", config=True, expedite=True, feeds={"activity"})

    def _prune_triggers(self):
        retention_days = self.get_history_settings().get("security_retention_days", -1)
        if retention_days == -1:
            return
        cutoff = utcnow() - timedelta(days=retention_days or TRIGGER_RETENTION_DAYS)

        previous = self.data["alarm_triggers"]
        self.data["alarm_triggers"] = [
            trigger
            for trigger in self.data.get("alarm_triggers", [])
            if isinstance(trigger, dict)
            and (started := _datetime_from_iso(trigger.get("start"))) is not None
            and started >= cutoff
        ]
        self.record_history_prune(("alarm_triggers",), previous, self.data["alarm_triggers"])

    async def close_trigger(self, *, defer_save: bool = False, incident_id: str | None = None,
                            reason: str | None = None, actor_id: str | None = None):
        if not self.data.get("alarm_triggers"):
            return

        trigger = self.data["alarm_triggers"][-1]
        if incident_id and trigger.get("incident_id") not in {None, incident_id}:
            return
        if "closed" in trigger:
            return

        trigger["closed"] = utcnow().isoformat(timespec="seconds")
        self.record_history_change(("alarm_triggers", len(self.data["alarm_triggers"]) - 1, "closed"))
        if reason and incident_id and trigger.get("incident_id") == incident_id:
            trigger["closure_reason"] = reason
            self.record_history_change(("alarm_triggers", len(self.data["alarm_triggers"]) - 1, "closure_reason"))
            if actor_id:
                trigger["closed_by"] = actor_id
                self.record_history_change(("alarm_triggers", len(self.data["alarm_triggers"]) - 1, "closed_by"))
        self.mark_history_dirty("alarm_trigger_close", config=True, expedite=True, feeds={"activity"})
