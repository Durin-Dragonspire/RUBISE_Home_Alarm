from __future__ import annotations

from typing import Any

from .const import (
    COMPAT_EVENT_PAIRING_FAILED,
    COMPAT_EVENT_PAIRING_FAILED_DUPLICATE,
    COMPAT_EVENT_PAIRING_STARTED,
    COMPAT_EVENT_PAIRING_SUCCEEDED,
    COMPAT_EVENT_RF_BURST,
    COMPAT_EVENT_RF_FRAME,
    COMPAT_EVENT_SENSOR,
    COMPAT_EVENT_SENSOR_LOW_BATTERY,
    EVENT_PAIRING_FAILED,
    EVENT_PAIRING_FAILED_DUPLICATE,
    EVENT_PAIRING_STARTED,
    EVENT_PAIRING_SUCCEEDED,
    EVENT_RF_BURST,
    EVENT_RF_FRAME,
    EVENT_SENSOR,
    EVENT_SENSOR_LOW_BATTERY,
    PAIRING_PROFILES,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
    SERVICE_BOOT,
    SERVICE_EXPORT_SENSORS,
    SERVICE_IMPORT_SENSORS,
    SERVICE_INGEST,
    SERVICE_RESET_SENSOR_LEARNING,
    SERVICE_START_PAIRING,
)
from .pairing_policy import VALID_NON_TRIGGERING_KINDS, warning_definitions

ANOMALY_ACTIONS = (
    "dismiss_anomaly",
    "undismiss_anomaly",
    "associate_non_triggering",
    "unassociate_code",
    "mark_kind",
    "dismiss_all_anomalies",
)

_EXTERNAL_MARKER_FIELDS = (
    {"name": "rf_bridge_origin", "type": "string", "required": True},
    {"name": "rf_bridge_source_mode", "type": "string", "required": True},
    {"name": "home_alarm_rf_bridge", "type": "boolean", "required": True},
)


def _external_event(
    event: str,
    trigger: str,
    fields: tuple[dict[str, Any], ...],
    example: dict[str, Any],
) -> dict[str, Any]:
    return {
        "event": event,
        "trigger": trigger,
        "fields": [*fields, *_EXTERNAL_MARKER_FIELDS],
        "example": {
            **example,
            "rf_bridge_origin": "home_alarm_integrated",
            "rf_bridge_source_mode": "integrated",
            "home_alarm_rf_bridge": True,
        },
        "timestamp_format": "ISO 8601 with timezone where a timestamp field is present",
        "normalization": "Values are emitted after integrated RF validation and normalization.",
        "privacy": "Treat RF values and sensor identifiers as household telemetry. Do not publish them to untrusted systems.",
    }


def _external_compatibility_events() -> list[dict[str, Any]]:
    """Return the output-only public automation contract."""
    return [
        _external_event(
            COMPAT_EVENT_RF_BURST,
            "An accepted relay ingress burst enters the integrated RF runtime.",
            (
                {"name": "device", "type": "string", "required": True},
                {"name": "ts", "type": "timestamp", "required": True},
                {"name": "payload", "type": "array<object>", "required": True},
                {"name": "alarm_state", "type": "string|null", "required": False},
                {"name": "alarm_entity", "type": "string|null", "required": False},
                {"name": "intent", "type": "string", "required": True},
            ),
            {"device": "alarm_relay_1", "ts": "2030-01-02T03:04:05+00:00", "payload": [{"v": "123456:1"}], "intent": "candidate"},
        ),
        _external_event(
            COMPAT_EVENT_RF_FRAME,
            "Each validated frame in an accepted burst is emitted.",
            (
                {"name": "device", "type": "string", "required": True},
                {"name": "ts", "type": "timestamp", "required": True},
                {"name": "frame", "type": "object", "required": True},
                {"name": "alarm_state", "type": "string|null", "required": False},
                {"name": "alarm_entity", "type": "string|null", "required": False},
                {"name": "intent", "type": "string", "required": True},
            ),
            {"device": "alarm_relay_1", "ts": "2030-01-02T03:04:05+00:00", "frame": {"v": "123456:1"}, "intent": "candidate"},
        ),
        _external_event(
            COMPAT_EVENT_SENSOR,
            "A paired integrated RF sensor produces accepted activity.",
            (
                {"name": "sensor_id", "type": "string", "required": True},
                {"name": "sensor_name", "type": "string", "required": True},
                {"name": "sensor_type", "type": "string", "required": True},
                {"name": "state", "type": "string|null", "required": False},
                {"name": "variant", "type": "string|null", "required": False},
                {"name": "confidence", "type": "number", "required": True},
                {"name": "ts", "type": "timestamp", "required": True},
                {"name": "bridges", "type": "array<string>", "required": True},
                {"name": "intent", "type": "string", "required": True},
            ),
            {"sensor_id": "sensor_1", "sensor_name": "Example contact", "sensor_type": "door", "state": "open", "confidence": 0.9, "ts": "2030-01-02T03:04:05+00:00", "bridges": ["alarm_relay_1"], "intent": "candidate"},
        ),
        _external_event(
            COMPAT_EVENT_SENSOR_LOW_BATTERY,
            "The integrated RF model confirms a low-battery observation.",
            (
                {"name": "sensor_id", "type": "string", "required": True},
                {"name": "sensor_name", "type": "string", "required": True},
                {"name": "sensor_type", "type": "string", "required": True},
                {"name": "battery_code", "type": "string|null", "required": False},
                {"name": "confidence", "type": "number", "required": True},
                {"name": "first_seen", "type": "timestamp", "required": True},
                {"name": "suspected", "type": "boolean", "required": True},
            ),
            {"sensor_id": "sensor_1", "sensor_name": "Example contact", "sensor_type": "door", "confidence": 0.75, "first_seen": "2030-01-02T03:04:05+00:00", "suspected": True},
        ),
        _external_event(
            COMPAT_EVENT_PAIRING_STARTED,
            "An administrator opens an integrated RF pairing window.",
            (
                {"name": "started_at", "type": "timestamp", "required": True},
                {"name": "expires_in", "type": "number", "required": True},
                {"name": "profile", "type": "string", "required": True},
                {"name": "window_seconds", "type": "number", "required": True},
            ),
            {"started_at": "2030-01-02T03:04:05+00:00", "expires_in": 30, "profile": "auto", "window_seconds": 30},
        ),
        _external_event(
            COMPAT_EVENT_PAIRING_SUCCEEDED,
            "An integrated pairing review is accepted and stored.",
            (
                {"name": "status", "type": "string", "required": True},
                {"name": "sensor_id", "type": "string", "required": True},
                {"name": "pairing_profile", "type": "string", "required": True},
            ),
            {"status": "succeeded", "sensor_id": "sensor_1", "pairing_profile": "auto"},
        ),
        _external_event(
            COMPAT_EVENT_PAIRING_FAILED,
            "An integrated pairing attempt ends without a usable sensor.",
            (
                {"name": "status", "type": "string", "required": True},
                {"name": "reason", "type": "string", "required": True},
            ),
            {"status": "failed", "reason": "insufficient_evidence"},
        ),
        _external_event(
            COMPAT_EVENT_PAIRING_FAILED_DUPLICATE,
            "Pairing identifies activity already owned by another integrated sensor.",
            (
                {"name": "status", "type": "string", "required": True},
                {"name": "reason", "type": "string", "required": True},
                {"name": "conflicting_sensor_id", "type": "string", "required": True},
            ),
            {"status": "failed", "reason": "duplicate", "conflicting_sensor_id": "sensor_1"},
        ),
    ]

def rf_bridge_help_payload(config: dict[str, Any] | None) -> dict[str, Any]:
    """Build the privacy-safe, registry-backed RF Bridge help snapshot."""
    data = config if isinstance(config, dict) else {}
    paired = data.get("paired_sensors")
    bursts = data.get("bursts")
    return {
        "schema_version": 2,
        "sensor_types": sorted((SENSOR_TYPE_DOOR, SENSOR_TYPE_PIR, SENSOR_TYPE_REMOTE, SENSOR_TYPE_UNKNOWN)),
        "pairing_profiles": sorted(PAIRING_PROFILES),
        "warning_categories": sorted(warning_definitions()),
        "anomaly_actions": list(ANOMALY_ACTIONS),
        "non_triggering_code_kinds": sorted(VALID_NON_TRIGGERING_KINDS),
        "services": sorted((SERVICE_BOOT, SERVICE_START_PAIRING, SERVICE_INGEST, SERVICE_EXPORT_SENSORS, SERVICE_IMPORT_SENSORS, SERVICE_RESET_SENSOR_LEARNING)),
        "internal_events": sorted((EVENT_RF_BURST, EVENT_RF_FRAME, EVENT_SENSOR, EVENT_SENSOR_LOW_BATTERY, EVENT_PAIRING_STARTED, EVENT_PAIRING_SUCCEEDED, EVENT_PAIRING_FAILED, EVENT_PAIRING_FAILED_DUPLICATE)),
        "compatibility_events": sorted((COMPAT_EVENT_RF_BURST, COMPAT_EVENT_RF_FRAME, COMPAT_EVENT_SENSOR, COMPAT_EVENT_SENSOR_LOW_BATTERY, COMPAT_EVENT_PAIRING_STARTED, COMPAT_EVENT_PAIRING_SUCCEEDED, COMPAT_EVENT_PAIRING_FAILED, COMPAT_EVENT_PAIRING_FAILED_DUPLICATE)),
        "external_compatibility_events": _external_compatibility_events(),
        "capabilities": {
            "enabled": bool(data.get("enabled", False)),
            "emit_compatibility_events": bool(data.get("emit_compat_events", False)),
            "create_binary_sensors": bool(data.get("create_binary_sensors", False)),
            "paired_sensor_count": len(paired) if isinstance(paired, dict) else 0,
            "stored_burst_count": len(bursts) if isinstance(bursts, list) else 0,
        },
    }
