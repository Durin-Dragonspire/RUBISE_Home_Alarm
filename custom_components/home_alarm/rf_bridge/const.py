from __future__ import annotations

from pathlib import Path

DOMAIN = "home_alarm"


SUBDOMAIN = "rf_bridge"

STORAGE_DEFAULT = {
    "enabled": False,
    # ESPHome's remote_receiver exposes the rc_switch decoder-table index as
    # the one-based protocol number (1..8). This is the sole persisted and
    # public representation used by RUBISE after the storage migration.
    "protocol_numbering": "esphome_one_based_v1",
    "emit_compat_events": False,
    "create_binary_sensors": False,
    "settings": {
        "pairing_window_seconds": 30,
        "pairing_safety_window_enabled": True,
        "pairing_safety_window_sec": 4.0,
        "max_stored_bursts": 200,
    },
    "anchors": {},
    "bursts": [],
    "paired_sensors": {},
    # RF Bridge owns this lifecycle state. These records are deliberately not
    # projected into the general resource_lifecycle registry.
    "excluded_sensors": {},
    "suppression_tombstones": {},
    "pairing": None,
    "pairing_reviews": [],
    "external_sensor_aliases": {},
}

RUNTIME_KEY = "rf_bridge_manager"
INTEGRATED_RUNTIME_KEY = "integrated_runtime"

HA_SERVICE_DOMAIN = "home_alarm"

SERVICE_BOOT = "rf_bridge_boot_announce"
SERVICE_START_PAIRING = "rf_bridge_start_pairing"
SERVICE_INGEST = "rf_bridge_ingest"
SERVICE_EXPORT_SENSORS = "rf_bridge_export_sensors"
SERVICE_IMPORT_SENSORS = "rf_bridge_import_sensors"
SERVICE_RESET_SENSOR_LEARNING = "rf_bridge_reset_sensor_learning"

API_PREFIX = "/api/home_alarm/rf_bridge"

IMPORT_EXPORT_FORMAT = "rf_bridge_sensors"
IMPORT_EXPORT_VERSION = 1
IMPORT_STRATEGIES = ("add_safe", "replace_conflicts", "full_replace")
SERVICE_IMPORT_MODES = ("merge", "replace")
IMPORT_MODE_MERGE = "merge"
IMPORT_MODE_REPLACE = "replace"

PAIRING_WINDOW_SECONDS = 30
MIN_PAIRING_WINDOW_SECONDS = 10
MAX_PAIRING_WINDOW_SECONDS = 180
PAIRING_SAFETY_WINDOW_ENABLED = True
PAIRING_SAFETY_WINDOW_SEC = 4.0
PAIRING_MIN_FRAMES = 2
PAIRING_TARGET_FRAMES = 5

PAIRING_PROFILE_AUTO = "auto"
PAIRING_PROFILE_DOOR_CONTACT = "door_contact"
PAIRING_PROFILE_PIR_MOTION = "pir_motion"
PAIRING_PROFILE_REMOTE_OTHER = "remote_other"
PAIRING_PROFILES = {
    PAIRING_PROFILE_AUTO,
    PAIRING_PROFILE_DOOR_CONTACT,
    PAIRING_PROFILE_PIR_MOTION,
    PAIRING_PROFILE_REMOTE_OTHER,
}

MAX_VARIANTS_PER_SENSOR = 16
MAX_STORED_BURSTS = 200

CTX_ALARM_STATE = "alarm_state"
CTX_ALARM_ENTITY = "alarm_entity"

EVENT_RF_BURST = "home_alarm_rf_bridge_burst"
EVENT_RF_FRAME = "home_alarm_rf_bridge_frame"
EVENT_SENSOR = "home_alarm_rf_bridge_sensor_event"
EVENT_SENSOR_LOW_BATTERY = "home_alarm_rf_bridge_sensor_low_battery"
EVENT_PAIRING_STARTED = "home_alarm_rf_bridge_pairing_started"
EVENT_PAIRING_SUCCEEDED = "home_alarm_rf_bridge_pairing_succeeded"
EVENT_PAIRING_FAILED = "home_alarm_rf_bridge_pairing_failed"
EVENT_PAIRING_FAILED_DUPLICATE = "home_alarm_rf_bridge_pairing_failed_duplicate"

COMPAT_EVENT_RF_BURST = "rf_bridge_burst"
COMPAT_EVENT_RF_FRAME = "rf_bridge_frame"
COMPAT_EVENT_SENSOR = "rf_bridge_sensor_event"
COMPAT_EVENT_SENSOR_LOW_BATTERY = "rf_bridge_sensor_low_battery"
COMPAT_EVENT_PAIRING_STARTED = "rf_bridge_pairing_started"
COMPAT_EVENT_PAIRING_SUCCEEDED = "rf_bridge_pairing_succeeded"
COMPAT_EVENT_PAIRING_FAILED = "rf_bridge_pairing_failed"
COMPAT_EVENT_PAIRING_FAILED_DUPLICATE = "rf_bridge_pairing_failed_duplicate"

PAIRING_EVENT_MAP = {
    EVENT_PAIRING_STARTED: "pairing_started",
    EVENT_PAIRING_SUCCEEDED: "pairing_result",
    EVENT_PAIRING_FAILED: "pairing_result",
    EVENT_PAIRING_FAILED_DUPLICATE: "pairing_result",
}

SENSOR_TYPE_DOOR = "door"
SENSOR_TYPE_PIR = "pir"
SENSOR_TYPE_REMOTE = "remote"
SENSOR_TYPE_UNKNOWN = "unknown"

SENSOR_STATE_OPEN = "open"
SENSOR_STATE_CLOSED = "closed"
SENSOR_STATE_MOTION = "motion"
SENSOR_STATE_IDLE = "idle"

ANOMALY_LOW_BATTERY = "low_battery"
ANOMALY_SIGNATURE_DRIFT = "signature_drift"
ANOMALY_NOISE = "noise"

BACKUP_DIR = Path("/config/home_alarm_rf_bridge_backups")
MULTIBRIDGE_MERGE_WINDOW_SEC = 0.3
# Another bridge's copy of a learned burst arrives within this window; it is
# classified and merged but not learned again.
BRIDGE_ECHO_WINDOW_SEC = 1.0
BRIDGE_ECHO_MIN_OVERLAP = 0.5
ACTIVATION_ASSOCIATION_MAX_DISTANCE = 2
ACTIVATION_ASSOCIATION_SPAN_MARGIN = 1
ACTIVATION_ASSOCIATION_MIN_UNKNOWN_SCORE = 2
RESET_MODE_LEARNING_ONLY = "reset_learning_only"
RESET_MODE_LEARNING_AND_OVERRIDE = "reset_learning_and_override"

FORWARDED_COMPAT_MARKERS = {
    "rf_bridge_origin": "home_alarm_integrated",
    "rf_bridge_source_mode": "integrated",
    "home_alarm_rf_bridge": True,
}
