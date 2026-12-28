"""
RUBISE Home Alarm integration constants.

This file defines the authoritative storage schema and core constants.
Be extremely careful when modifying STORAGE_VERSION or DEFAULT_STORAGE.
"""

from __future__ import annotations
import hashlib
import hmac
import os


PIN_HASH_ALGORITHM = "pbkdf2_sha256"
PIN_HASH_ITERATIONS = 260_000
USER_PIN_MIN_LENGTH = 4
USER_PIN_MAX_LENGTH = 10


# App passwords. A new one is never only digits, so it can't be taken for a PIN.
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 128


def is_password_shaped(value: object) -> bool:
    return isinstance(value, str) and PASSWORD_MIN_LENGTH <= len(value) <= PASSWORD_MAX_LENGTH


def is_valid_user_pin(pin: object) -> bool:
    """Return whether a newly supplied user PIN has the canonical shape."""
    return (
        isinstance(pin, str)
        and pin.isascii()
        and pin.isdigit()
        and USER_PIN_MIN_LENGTH <= len(pin) <= USER_PIN_MAX_LENGTH
    )


def hash_pin(pin: str) -> str:
    """Return a versioned, salted PBKDF2-HMAC-SHA256 PIN verifier."""
    salt = os.urandom(16)
    key = hashlib.pbkdf2_hmac(
        "sha256",
        str(pin).encode(),
        salt,
        PIN_HASH_ITERATIONS,
    )
    return (
        f"{PIN_HASH_ALGORITHM}${PIN_HASH_ITERATIONS}"
        f"${salt.hex()}${key.hex()}"
    )


def verify_pin(pin: str, stored_hash: str) -> bool:
    """Verify current versioned, legacy PBKDF2, or legacy SHA-256 PIN hashes."""
    if not pin or not stored_hash:
        return False
    try:
        if stored_hash.startswith(f"{PIN_HASH_ALGORITHM}$"):
            algorithm, iterations_raw, salt_hex, key_hex = stored_hash.split("$", 3)
            if algorithm != PIN_HASH_ALGORITHM:
                return False
            iterations = int(iterations_raw)
            if iterations < 1 or iterations > 2_000_000:
                return False
            salt = bytes.fromhex(salt_hex)
            expected = bytes.fromhex(key_hex)
            candidate = hashlib.pbkdf2_hmac(
                "sha256", str(pin).encode(), salt, iterations
            )
            return hmac.compare_digest(candidate, expected)
        if ":" in stored_hash:
            salt_hex, key_hex = stored_hash.split(":", 1)
            salt = bytes.fromhex(salt_hex)
            candidate = hashlib.pbkdf2_hmac(
                "sha256", str(pin).encode(), salt, 100_000
            )
            return hmac.compare_digest(candidate.hex(), key_hex)
        legacy = hashlib.sha256(str(pin).encode()).hexdigest()
        return hmac.compare_digest(legacy, stored_hash)
    except (TypeError, ValueError):
        return False


def pin_hash_needs_upgrade(stored_hash: str) -> bool:
    """Return whether a valid PIN hash should be replaced after authentication."""
    try:
        algorithm, iterations_raw, _salt, _key = stored_hash.split("$", 3)
        return (
            algorithm != PIN_HASH_ALGORITHM
            or int(iterations_raw) != PIN_HASH_ITERATIONS
        )
    except (AttributeError, TypeError, ValueError):
        return True

# ─────────────────────────────────────────────
# Domain
# ─────────────────────────────────────────────

DOMAIN: str = "home_alarm"

DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY: str = "arm_without_pin"
EXTERNAL_PLATFORM_PIN_POLICIES: tuple[str, ...] = (
    "arm_without_pin",
    "always_require_pin",
    "no_pin_required",
)


def normalize_external_platform_pin_policy(value: str | None) -> str:
    policy = str(value or DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY).strip()
    if policy not in EXTERNAL_PLATFORM_PIN_POLICIES:
        return DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY
    return policy

# Virtual zone key used for sensors that are not assigned to any named zone.
# Stored as a key inside each mode's "zones" dict so that unassigned-sensor
# behaviour is always explicit and user-configurable (never a silent fallback).
UNASSIGNED_ZONE: str = "_unassigned"

# Hidden system zone used for managed sensors dedicated to SOS / Duress sources.
# It is created only when needed and is never user-toggleable in normal modes.
SOS_ZONE: str = "_sos"

# Hidden system zone used for managed sensors that should only notify through
# Sensor Alerts and never participate in alarm triggering.
ALERT_ONLY_ZONE: str = "__alert_only__"

# ─────────────────────────────────────────────
# Storage
# ─────────────────────────────────────────────

STORAGE_KEY: str = "home_alarm_storage"
STORAGE_VERSION: int = 1  # ⚠️ DO NOT CHANGE without migration logic

# ─────────────────────────────────────────────
# Retention / Pagination
# ─────────────────────────────────────────────

ACTIVITY_RETENTION_DAYS: int = 30
TRIGGER_RETENTION_DAYS: int = 90
MAX_TRIGGER_EVENTS_PER_INCIDENT: int = 1000
USER_ACTIVITY_RETENTION_DAYS: int = 30
BRUTEFORCE_THRESHOLD: int = 5        # failures before lockout (legacy — use pin_lockout config)
BRUTEFORCE_LOCKOUT_SECONDS: int = 300  # fixed lock duration (legacy — superseded by progressive lockout)

# Progressive lockout defaults (used when pin_lockout block is missing from storage)
PIN_LOCKOUT_DEFAULT_MAX_FAILURES: int   = 5
PIN_LOCKOUT_DEFAULT_INITIAL_SECONDS: int = 30
PIN_LOCKOUT_DEFAULT_MULTIPLIER: float   = 2.0
SOS_DURESS_DEFAULT_PIN: str = "000000"
SOS_PIN_DEFAULT_PIN: str = "111111"
SOS_ACK_CLEAR_DEFAULT_PIN: str = "222222"
SOS_DEFAULT_PIN: str = SOS_DURESS_DEFAULT_PIN
SOS_BEHAVIOR_OPTIONS: set[str] = {
    "silent_disarm",
    "standalone_sos",
    "silent_duress",
    "loud_panic",
    "incident_only",
    "trigger_alarm",
}
SOS_DISARMING_BEHAVIORS: frozenset[str] = frozenset({"silent_disarm", "silent_duress"})


def default_emergency_pin_would_disarm(*, enabled: bool, was_enabled: bool, behavior,
                                       previous_behavior, is_default: bool) -> bool:
    """True when a change would make a well-known default PIN able to disarm.

    Only a change is refused (turning the PIN on, or switching it to a
    disarming behavior), so an existing saved setup is never locked out of
    unrelated edits.
    """
    if not (enabled and is_default and str(behavior or "") in SOS_DISARMING_BEHAVIORS):
        return False
    return not was_enabled or str(previous_behavior or "") not in SOS_DISARMING_BEHAVIORS


SOS_SOURCE_KINDS: set[str] = {
    "managed_sensor",
    "rf_bridge_event",
    "ha_entity_state",
    "manual_test",
    "binary_sensor",
    "rf_bridge",
    "esphome",
    "card_gesture",
    "service",
}
PAGE_SIZE: int = 100

# Shared semantic labels for normalized sensor activity.  Alarm ingestion,
# external-event adapters, and API/history projections must use one source of
# truth because Smart Arm and notification rules match these values.
SENSOR_TYPE_EVENT_LABELS: dict[str, str] = {
    "pir": "motion",
    "door": "contact",
    "contact": "contact",
    "window": "contact",
    "rf": "signal",
    "remote": "remote_press",
    "vibration": "vibration",
    "smoke": "smoke",
    "co": "co",
    "water": "water",
}
STATEFUL_SENSOR_TYPES: frozenset[str] = frozenset({"door", "contact", "window"})

# ─────────────────────────────────────────────
# MQTT Bridge defaults
# ─────────────────────────────────────────────

DEFAULT_MQTT_CONFIG: dict = {
    "enabled": False,
    "base_topic": "home_alarm",
    "qos": 1,
    "retain_state": True,
    "retain_status": True,
    "retain_events": False,
    "publish": {
        "availability": True,
        "state": True,
        "status": True,
        "events": True,
        "sensor_activity": False,
        "security_events": True,
        "integration_events": False,
    },
    "commands": {
        "enabled": False,
        "topic": "home_alarm/command",
        "require_code": True,
        "allow_arm_without_code": False,
        "allow_disarm_without_code": False,
        "publish_results": True,
        "allowed_sources": [],
        # "strict" (request ID and expiry required) or "compatible" (plain
        # text / JSON from standard MQTT alarm panels; disarm needs a code).
        "protocol": "strict",
        # Compatible-mode payload names by action; empty means ARM_AWAY...
        "payloads": {},
    },
    # Optional state-topic names by alarm state; empty publishes HA states.
    "state_payloads": {},
    "external_sensor_events": {
        "enabled": False,
        "topic": "home_alarm/sensor_event",
        "allow_unknown_sensors": False,
        "auto_promote_sensors": False,
        "ignore_retained": True,
    },
    "sensor_bindings": {
        "enabled": False,
    },
    "discovery": {
        "enabled": False,
        "prefix": "homeassistant",
        "publish_alarm_control_panel": False,
        "publish_binary_sensors": False,
        "publish_sensor_activity": False,
        "retain_discovery": True,
        "sensor_sources": {
            "mqtt": True,
            "rf_bridge": True,
            "esphome": True,
            "ha_entity": True,
            "manual": True,
        },
    },
    "topics": {
        "availability": "home_alarm/availability",
        "state": "home_alarm/state",
        "status": "home_alarm/status",
        "event": "home_alarm/event",
        "command": "home_alarm/command",
        "command_result": "home_alarm/command_result",
        "sensor_event": "home_alarm/sensor_event",
    },
}

# ─────────────────────────────────────────────
# Alarm states
# ─────────────────────────────────────────────

STATE_DISARMED           = "disarmed"
STATE_ARMING_HOME        = "arming_home"
STATE_ARMING_AWAY        = "arming_away"
STATE_ARMED_HOME         = "armed_home"
STATE_ARMED_AWAY         = "armed_away"
STATE_ARMED_NIGHT        = "armed_night"
STATE_ARMED_VACATION     = "armed_vacation"
STATE_ARMED_CUSTOM_BYPASS = "armed_custom_bypass"
STATE_PENDING            = "pending"
STATE_TRIGGERED          = "triggered"

# Exact values written to ``storage["state"]`` by the authoritative alarm
# state machine. Storage validation imports this set so a new runtime state
# cannot silently drift from the persistence contract again.
PERSISTED_ALARM_STATES: frozenset[str] = frozenset({
    STATE_DISARMED,
    STATE_ARMING_HOME,
    STATE_ARMING_AWAY,
    STATE_ARMED_HOME,
    STATE_ARMED_AWAY,
    STATE_ARMED_NIGHT,
    STATE_ARMED_VACATION,
    STATE_ARMED_CUSTOM_BYPASS,
    STATE_PENDING,
    STATE_TRIGGERED,
})

# ─────────────────────────────────────────────
# Supported arm modes (HA constraint: these are fixed)
# ─────────────────────────────────────────────

SUPPORTED_MODES: list[str] = [
    "armed_home",
    "armed_away",
    "armed_night",
    "armed_vacation",
    "armed_custom_bypass",
]

MODE_NOTIFICATION_SEVERITIES: frozenset[str] = frozenset({
    "device_default",
    "info",
    "warning",
    "critical",
    "emergency",
})

# ─────────────────────────────────────────────
# Default mode configurations
# ─────────────────────────────────────────────
# Each mode carries its own delays, trigger behaviour, zone map, and exclusions.
# These are the factory defaults used on first install and as setdefault targets
# during migration of existing installs.

DEFAULT_MODES: dict[str, dict] = {
    "armed_home": {
        "enabled":            True,
        "label":              "Home",
        "exit_delay":         10,
        "entry_delay":        0,
        "trigger_delay":      300,
        "watchdog_retrigger": False,
        "trigger_type":       "instant",
        "notification_severity": "device_default",
        "zones":              {"entrance": True, "perimeter": True, "interior": False, "_unassigned": True},
        "zone_trigger_delays": {},
        "excluded_sensors":   [],
        "allow_open_sensors": [],
    },
    "armed_away": {
        "enabled":            True,
        "label":              "Away",
        "exit_delay":         60,
        "entry_delay":        60,
        "trigger_delay":      300,
        "watchdog_retrigger": False,
        "trigger_type":       "entry",
        "notification_severity": "device_default",
        "zones":              {"entrance": True, "perimeter": True, "interior": True, "_unassigned": True},
        "zone_trigger_delays": {},
        "excluded_sensors":   [],
        "allow_open_sensors": [],
    },
    "armed_night": {
        "enabled":            False,
        "label":              "Night",
        "exit_delay":         10,
        "entry_delay":        0,
        "trigger_delay":      300,
        "watchdog_retrigger": False,
        "trigger_type":       "instant",
        "notification_severity": "device_default",
        "zones":              {"entrance": True, "perimeter": True, "interior": False, "_unassigned": True},
        "zone_trigger_delays": {},
        "excluded_sensors":   [],
        "allow_open_sensors": [],
    },
    "armed_vacation": {
        "enabled":            False,
        "label":              "Vacation",
        "exit_delay":         60,
        "entry_delay":        60,
        "trigger_delay":      300,
        "watchdog_retrigger": False,
        "trigger_type":       "entry",
        "notification_severity": "device_default",
        "zones":              {"entrance": True, "perimeter": True, "interior": True, "_unassigned": True},
        "zone_trigger_delays": {},
        "excluded_sensors":   [],
        "allow_open_sensors": [],
    },
    "armed_custom_bypass": {
        "enabled":            False,
        "label":              "Custom Bypass",
        "exit_delay":         0,
        "entry_delay":        0,
        "trigger_delay":      300,
        "watchdog_retrigger": False,
        "trigger_type":       "instant",
        "notification_severity": "device_default",
        "zones":              {"_unassigned": True},
        "zone_trigger_delays": {},
        "excluded_sensors":   [],
        "allow_open_sensors": [],
    },
}

# ─────────────────────────────────────────────
# Default zones
# ─────────────────────────────────────────────
# Zones group sensors for per-zone activation inside each mode.
# sensors: list of sensor_id strings assigned to this zone.

DEFAULT_ZONES: dict[str, dict] = {
    "entrance": {"name": "Entrance", "sensors": []},
    "perimeter": {"name": "Perimeter", "sensors": []},
    "interior":  {"name": "Interior",  "sensors": []},
}

# ─────────────────────────────────────────────
# Users: default first-install user list
# ─────────────────────────────────────────────

DEFAULT_USERS: list[dict] = [
    {
        "id": "admin",
        "name": "Admin",
        "pin_hash": hash_pin(os.urandom(32).hex()),  # inaccessible fallback; setup replaces this
        "role": "admin",
        "enabled": True,
    }
]

# ─────────────────────────────────────────────
# Roles and permissions
# ─────────────────────────────────────────────

ROLE_PERMISSIONS: dict[str, set[str]] = {
    "admin": {"arm", "disarm", "set_pin", "set_delays"},
    "user":  {"arm", "disarm"},
    "guest": {"arm"},
}

ARM_ACTIONS: tuple[str, ...] = (
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
)

DISARM_ACTIONS: tuple[str, ...] = ("disarm",)

CREDENTIAL_ACTIONS: tuple[str, ...] = ARM_ACTIONS + DISARM_ACTIONS


def user_can(user: dict, action: str) -> bool:
    """Return True if the user dict has permission to perform action.

    A disabled user is always denied. Unknown roles have no permissions.
    """
    if not user or not user.get("enabled", True):
        return False
    role = user.get("role", "guest")
    return action in ROLE_PERMISSIONS.get(role, set())


# ─────────────────────────────────────────────
# Default persistent storage schema
# ─────────────────────────────────────────────

DEFAULT_STORAGE: dict = {
    # Application-level live storage schema. This is independent from
    # Home Assistant's Store wrapper version.
    "schema_version": 1,

    # ───────────────
    # Alarm state
    # ───────────────
    "state": STATE_DISARMED,
    "last_armed": None,

    # ───────────────
    # Unified mode config (replaces armed_modes_policy + delays)
    # ───────────────
    # Populated from DEFAULT_MODES in storage.py on first install / migration.
    "modes": {},

    # ───────────────
    # Zones (sensor grouping)
    # ───────────────
    # Populated from DEFAULT_ZONES in storage.py on first install / migration.
    "zones": {},

    # ───────────────
    # UI settings
    # ───────────────
    "ui": {"hide_disabled_modes": True, "language": "en"},

    # ───────────────
    # External platform compatibility
    # ───────────────
    "compatibility": {
        "external_platforms": {
            "pin_policy": DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY,
        },
    },

    # ───────────────
    # Logs
    # ───────────────
    # Activity log, grouped by date:
    # { "YYYY-MM-DD": [ {ts, sensor}, ... ] }
    "activity_log": {},

    # Trigger history:
    # [ { start, mode, initial_sensor, events: [ {ts, sensor, context?} ], closed? } ]
    "alarm_triggers": [],

    # User activity log, grouped by date:
    # { "YYYY-MM-DD": [ {ts, user_id, user_name, action, result, details?}, ... ] }
    "user_activity_log": {},

    # Configuration audit log: who changed what in RUBISE settings.
    "audit_log": {
        "enabled": True,
        "retention_days": 180,
        "max_entries": 2000,
        "entries": [],
    },

    # Device Capability Registry: runtime capabilities are derived from Home
    # Assistant; only user-registered action targets, test history, and
    # conservative overrides are persisted.
    "device_capability_registry": {
        "registered_targets": {},
        "overrides": {},
    },

    "camera_registry": {"version": 1, "cameras": {}},

    # Lifecycle state for general RUBISE resources. ESPHome Manager and the
    # integrated RF Bridge retain their own lifecycle stores and never place
    # their owned records in this registry.
    "resource_lifecycle": {
        "version": 1,
        "records": {},
        "tombstones": {},
        "migration": {},
    },

    # Sensor heartbeat stats, keyed by sensor_id:
    # { "<sensor_id>": { last_seen, intervals_days, avg_days, sample_count, last_alert_ts } }
    "sensor_stats": {},

    # Guided setup wizard progress/readiness snapshot. This is advisory only;
    # it never gates access to the normal advanced configuration panel.
    "setup_wizard": {
        "completed_at": None,
        "dismissed_at": None,
        "last_started_at": None,
        "last_step": None,
        "completed_steps": [],
        "skipped_steps": [],
        "readiness_snapshot": None,
        "notification_test": None,
        "action_test": None,
    },

    # Per-change configuration lock. When enabled, mutating config-panel
    # requests require one fresh admin PIN or config password authorization.
    "config_lock": {
        "enabled": False,
        "unlock_method": "admin_pin_or_password",
        "password_hash": None,
        "last_enabled_at": None,
        "last_disabled_at": None,
        "last_authorized_at": None,
        "last_authorized_action": None,
        "failed_attempts": 0,
        "lockout_until": None,
    },

    # Notification engine config - fully populated by storage migration:
    # { enabled, devices: {}, groups: {}, rules: {} }
    "notifications": {},
}
