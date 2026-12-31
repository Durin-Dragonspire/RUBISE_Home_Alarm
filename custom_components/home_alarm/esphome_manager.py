from __future__ import annotations

from .event_privacy import public_device_event
from .sos_event_privacy import (
    public_node_intent_payload,
    public_node_sos_payload,
    with_private_facts,
    is_duress_sensor,
    withhold_duress_from_node,
)

import asyncio
import copy
from datetime import datetime, timedelta, timezone
import hashlib
import hmac
import inspect
import json
import logging
import math
import re
import secrets
import time
import unicodedata
import uuid
from typing import Any

from homeassistant.core import Event, HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util.dt import utcnow

from .const import (
    DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY,
    DOMAIN,
    EXTERNAL_PLATFORM_PIN_POLICIES,
    normalize_external_platform_pin_policy,
)
from .config_lock import async_require_trusted_service_caller
from .fingerprint_component_release import (
    FINGERPRINT_COMPONENT_RELEASE_COMMIT,
    FINGERPRINT_COMPONENT_RELEASE_TAG,
    FINGERPRINT_COMPONENT_VERSION,
    FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
    FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
    FINGERPRINT_FIRMWARE_MANIFEST_VERSION,
    FINGERPRINT_GENERATED_CONTRACT_REVISION,
    FINGERPRINT_SECURITY_METHODS,
    fingerprint_release_matches,
    fingerprint_release_metadata,
    normalize_fingerprint_native_stage,
    normalize_fingerprint_security_method,
    uses_enhanced_fingerprint_component,
)
from .ha_device_compat import (
    device_config_entry_ids,
    device_registry_resolved_ids,
    registry_devices,
)
from .rf_bridge.const import (
    EVENT_PAIRING_FAILED,
    EVENT_PAIRING_FAILED_DUPLICATE,
    EVENT_PAIRING_STARTED,
    EVENT_PAIRING_SUCCEEDED,
    EVENT_SENSOR,
)


_LOGGER = logging.getLogger(__name__)

ALARM_ENTITY_ID = "alarm_control_panel.home_alarm"
# Actions the device itself offers. ESPHome registers them; RUBISE only calls them.
ESPHOME_DOMAIN = "esphome"
# Actions RUBISE offers to devices. They must stay under RUBISE's own domain: see
# docs/developer/home-assistant-boundaries.md.
INCOMING_ACTION_DOMAIN = DOMAIN
ESPHOME_DELIVERY_RETRY_BASE_SECONDS = 15.0
ESPHOME_DELIVERY_RETRY_MAX_SECONDS = 300.0
ESPHOME_DELIVERY_CALL_TIMEOUT_SECONDS = 10.0
# A current node may have attempted its minute probe immediately before Home
# Assistant re-registers this integration's actions.  Give it one complete
# probe interval plus the firmware's five-second API settle period before
# falling back to legacy entity availability.
ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS = 70.0
# fingerprint_module_control runs synchronous UART on the node before the
# native API ExecuteService reply. Four address/password probes can each
# wait a full Grow timeout, then inventory and the result action follow.
# The generic 10s delivery bound is too short for this operation and would
# otherwise trip the breaker while the node is still processing it.
ESPHOME_FINGERPRINT_DELIVERY_CALL_TIMEOUT_SECONDS = 30.0
_FINGERPRINT_UART_DELIVERY_KEYS = frozenset({"fingerprint_module_control"})
ESPHOME_COMMAND_LEDGER_LIMIT = 2048
_RF_SENSOR_SOURCES = frozenset({"rf_event", "integrated_rf_bridge", "external_rf_bridge"})
ESPHOME_COMMAND_MAX_FUTURE_SECONDS = 60
ESPHOME_COMMAND_RETENTION_SECONDS = 300
# A keypad keeps one request ID while the person corrects a PIN. These outcomes
# changed nothing, so the same request may be tried again with another code.
_RETRYABLE_CODE_REASONS = frozenset({"invalid_code", "missing_code"})
# A node shows these until the next one arrives, so a lost one must be resent.
_STATE_BEARING_SERVICE_KEYS = frozenset({
    "alarm_state_update", "alarm_triggered", "command_policy_update",
    "sos_triggered", "sos_cleared",
})

ESPHOME_DEVICE_ROLES = ("relay", "state_checker", "alarm_panel", "credential_reader")
ESPHOME_ROLE_LABELS = {
    "relay": "Relay",
    "state_checker": "State Checker",
    "alarm_panel": "Alarm Panel",
    "credential_reader": "Credential Reader",
    "unknown": "Unknown",
}

# ESPHome keeps a leading digit of the node name in its action names.
_SERVICE_NAME_RE = re.compile(r"^[a-z0-9_]+$")


def _service_failure_reason(exc: BaseException) -> str:
    """Classify service failures without persisting endpoint-bearing messages."""
    message = str(exc).casefold()
    if "not subscribed" in message:
        return "action_not_subscribed"
    if "not found" in message or "does not exist" in message:
        return "service_not_found"
    if "timeout" in message or "timed out" in message:
        return "timeout"
    if any(term in message for term in ("unavailable", "not connected", "disconnected")):
        return "device_unavailable"
    if (
        type(exc).__name__ == "MultipleInvalid"
        or "extra keys" in message
        or "required key" in message
        or "expected" in message and "got" in message
    ):
        return "service_schema_mismatch"
    return "service_call_failed"


def _log_delivery_failure(rows: dict[str, dict], node: str, service: str, reason: str) -> None:
    """Warn once when a device drops out, not once per action or per hour.

    The panel shows the device as unreachable for as long as it lasts, so
    repeating it here would only bury other messages.
    """
    health = rows[service]
    health["node"] = node
    offline = reason in {"device_unavailable", "timeout"}
    if health.get("logged") or any(
        row.get("logged") == "offline" for row in rows.values() if row.get("node") == node
    ):
        health["suppressed_errors"] = int(health.get("suppressed_errors", 0)) + 1
        _LOGGER.debug("ESPHome action %s still fails: %s", service, reason)
        return
    health["logged"] = "offline" if offline else "action"
    health["suppressed_errors"] = 0
    if offline:
        _LOGGER.warning(
            "The ESPHome device %s can't be reached (%s). RUBISE keeps trying and logs when it is back",
            node, reason,
        )
    else:
        _LOGGER.warning("The ESPHome action %s fails: %s. RUBISE keeps trying", service, reason)


def _log_delivery_success(rows: dict[str, dict], node: str, service: str) -> None:
    """The device answers again, whichever of its actions had been logged."""
    was_offline = False
    for name, row in rows.items():
        if row.get("node") == node and row.get("logged") == "offline":
            row["logged"] = None
            was_offline = True
        elif name == service:
            row["logged"] = None
    if was_offline:
        _LOGGER.info("The ESPHome device %s is back", node)


def _consume_late_esphome_service_result(task: asyncio.Task) -> None:
    """Consume a service result that completed after its caller's deadline."""
    if task.cancelled():
        return
    try:
        task.exception()
    except Exception:
        return

_ROLE_SERVICE_PROFILES = {
    "relay": {
        "outgoing": [],
        "incoming": [
            "rf_sensor_event",
            "relay_transport_probe",
            "pairing_signal",
            "status_ping",
        ],
    },
    "state_checker": {
        "outgoing": [
            "alarm_state_update",
            "alarm_triggered",
            "sensor_activity",
            "pairing_started",
            "pairing_result",
            "sos_triggered",
            "sos_cleared",
        ],
        "incoming": [
            "transport_probe",
            "status_ping",
        ],
    },
    "alarm_panel": {
        "outgoing": [
            "alarm_state_update",
            "alarm_triggered",
            "sensor_activity",
            "pairing_started",
            "pairing_result",
            "credential_enrollment_update",
            "command_result",
            "command_result_v2",
            "command_policy_update",
            "sos_triggered",
            "sos_cleared",
            "fingerprint_enroll",
            "fingerprint_cancel_enroll",
            "fingerprint_delete",
            "fingerprint_module_control",
            "fingerprint_status_request",
        ],
        "incoming": [
            "transport_probe",
            "arm_home",
            "arm_away",
            "arm_night",
            "arm_vacation",
            "arm_custom_bypass",
            "disarm",
            "status_ping",
            "keypad_intent",
            "credential_scan",
            "credential_scan_v2",
            "fingerprint_module_result",
            "fingerprint_firmware_status_v2",
        ],
    },
    "credential_reader": {
        "outgoing": [
            "credential_enrollment_update",
            "reader_feedback",
            "reader_identify",
            "fingerprint_enroll",
            "fingerprint_cancel_enroll",
            "fingerprint_delete",
            "fingerprint_module_control",
            "fingerprint_status_request",
        ],
        "incoming": [
            "transport_probe",
            "status_ping",
            "credential_scan",
            "credential_scan_v2",
            "reader_status",
            "fingerprint_enrollment_progress",
            "fingerprint_enrollment_result",
            "fingerprint_module_result",
            "fingerprint_firmware_status_v2",
            "reader_feedback_acknowledged",
        ],
    },
}
ESPHOME_ROLE_DESCRIPTIONS = {
    "credential_reader": (
        "A dedicated NFC/fingerprint terminal that presents credentials to the "
        "Credential Manager and receives correlated, non-authorizing feedback."
    ),
}

_OUTGOING_SERVICE_FIELDS_BY_ROLE: dict[str, dict[str, tuple[str, ...]]] = {
    "relay": {
        "alarm_state_update": (
            "alarm_state",
            "armed_mode",
            "phase",
            "remaining_seconds",
        ),
    },
    "state_checker": {
        "alarm_state_update": (
            "alarm_state",
            "armed_mode",
            "phase",
            "remaining_seconds",
            "update_kind",
            "ts",
        ),
        "alarm_triggered": (
            "armed_mode",
            "triggered_at",
            "initial_sensor",
            "initial_sensor_id",
            "zone",
            "sensors",
        ),
        "sensor_activity": (
            "sensor_id",
            "sensor_name",
            "sensor_type",
            "event",
            "state",
            "confidence",
            "ts",
        ),
        "pairing_started": ("expires_in",),
        "pairing_result": ("result", "sensor_id"),
        "sos_triggered": (
            "incident_id",
            "trigger_type",
            "behavior",
            "alarm_state_before",
            "alarm_state_after",
            "ts",
        ),
        "sos_cleared": ("incident_id", "cleared_by", "ts"),
    },
    "alarm_panel": {
        "alarm_state_update": (
            "alarm_state",
            "armed_mode",
            "phase",
            "remaining_seconds",
            "update_kind",
            "ts",
        ),
        "alarm_triggered": (
            "armed_mode",
            "triggered_at",
            "initial_sensor",
            "initial_sensor_id",
            "zone",
            "sensors",
        ),
        "sensor_activity": (
            "sensor_id",
            "sensor_name",
            "sensor_type",
            "event",
            "state",
            "confidence",
            "ts",
        ),
        "pairing_started": ("expires_in",),
        "pairing_result": ("result", "sensor_id"),
        "credential_enrollment_update": (
            "status",
            "credential_type",
            "target_user",
            "finger_id",
            "remaining_seconds",
        ),
        "command_result_v2": (
            "result", "action", "reason", "message", "lockout_seconds", "ts", "request_id",
        ),
        "command_result": (
            "result",
            "action",
            "reason",
            "message",
            "lockout_seconds",
            "ts",
        ),
        "command_policy_update": (
            "pin_policy",
            "arm_home_requires_pin",
            "arm_away_requires_pin",
            "arm_night_requires_pin",
            "arm_vacation_requires_pin",
            "arm_custom_bypass_requires_pin",
            "disarm_requires_pin",
            "ts",
        ),
        "sos_triggered": (
            "incident_id",
            "trigger_type",
            "behavior",
            "alarm_state_before",
            "alarm_state_after",
            "ts",
        ),
        "sos_cleared": ("incident_id", "cleared_by", "ts"),
        "fingerprint_enroll": ("finger_id", "num_scans", "enrollment_id"),
        "fingerprint_cancel_enroll": ("enrollment_id",),
        "fingerprint_delete": ("finger_id",),
        "fingerprint_module_control": (
            "operation", "operation_id", "password", "module_address",
            "scan_nonce", "finger_id", "generation", "stage",
        ),
        "fingerprint_status_request": ("request_id",),
    },
    "credential_reader": {
        "credential_enrollment_update": (
            "status", "credential_type", "target_user", "finger_id", "remaining_seconds",
        ),
        "reader_feedback": (
            "sequence_id", "result", "action", "reason", "display_message",
            "feedback_profile", "message", "remaining_seconds", "ts",
        ),
        "reader_identify": ("sequence_id", "duration_seconds"),
        "fingerprint_enroll": ("finger_id", "num_scans", "enrollment_id"),
        "fingerprint_cancel_enroll": ("enrollment_id",),
        "fingerprint_delete": ("finger_id",),
        "fingerprint_module_control": (
            "operation", "operation_id", "password", "module_address",
            "scan_nonce", "finger_id", "generation", "stage",
        ),
        "fingerprint_status_request": ("request_id",),
    },
}

_CONTROL_SERVICE_MAP = {
    "arm_home": "alarm_arm_home",
    "arm_away": "alarm_arm_away",
    "arm_night": "alarm_arm_night",
    "arm_vacation": "alarm_arm_vacation",
    "arm_custom_bypass": "alarm_arm_custom_bypass",
    "disarm": "alarm_disarm",
}

ESPHOME_HELP_SCHEMA_VERSION = 1
ESPHOME_BUILDER_LOCAL_ONLY_SERVICES = ("fingerprint_delete_all",)
ESPHOME_COMMAND_RESULT_VALUES = (
    "accepted",
    "pin_required",
    "invalid_pin",
    "locked_out",
    "rejected",
    "error",
    "expired",
    "cancelled",
)
ESPHOME_COMMAND_REASON_CODES = (
    "alarm_unavailable",
    "command_not_allowed",
    "disarm_required_while_triggered",
    "exception",
    "invalid_code",
    "lockout_active",
    "missing_code",
    "mode_disabled",
    "not_allowed",
    "permission_denied",
    "command_expired",
    "command_id_conflict",
    "command_id_required",
    "command_ledger_full",
    "command_persistence_unavailable",
    "expires_at_invalid",
    "expires_at_required",
    "outcome_unknown",
    "device_identity_changed",
    "pairing_unavailable_or_not_authorized",
    "sos_control_rejected",
    "sos_unavailable",
)

# Device-to-RUBISE fields are documented here because ESPHome registers these
# services dynamically. Outgoing field lists remain sourced from
# _OUTGOING_SERVICE_FIELDS_BY_ROLE so the runtime filter and Help API cannot
# silently drift apart.
_INCOMING_SERVICE_FIELDS: dict[str, tuple[dict[str, Any], ...]] = {
    **{
        key: (
            {"name": "code", "type": "string", "required": False, "sensitive": True},
            {"name": "pending_action_id", "type": "string", "required": True},
            {"name": "expires_at", "type": "string", "required": True},
            {"name": "source", "type": "string", "required": False},
        )
        for key in _CONTROL_SERVICE_MAP
    },
    "status_ping": (
        {"name": "boot_id", "type": "string", "required": False},
        {"name": "status", "type": "string", "required": False},
        {"name": "source", "type": "string", "required": False},
        {"name": "node", "type": "string", "required": False},
        {"name": "credential_inputs", "type": "string", "required": False},
        {"name": "fingerprint_manifest_version", "type": "integer|string", "required": False},
        {"name": "fingerprint_security_method", "type": "string", "required": False},
        {"name": "fingerprint_native_stage", "type": "integer|string", "required": False},
        {"name": "fingerprint_component_kind", "type": "string", "required": False},
        {"name": "fingerprint_component_version", "type": "string", "required": False},
        {"name": "fingerprint_protocol_version", "type": "integer|string", "required": False},
        {"name": "fingerprint_contract_revision", "type": "integer|string", "required": False},
        {"name": "fingerprint_release_tag", "type": "string", "required": False},
        {"name": "fingerprint_release_commit", "type": "string", "required": False},
        {"name": "fingerprint_operations", "type": "string", "required": False},
        {"name": "fingerprint_grow_status", "type": "string", "required": False},
        {"name": "fingerprint_failure_reason", "type": "string", "required": False},
        {"name": "fingerprint_security_state", "type": "string", "required": False},
        {"name": "fingerprint_boot_session", "type": "string", "required": False},
        {"name": "fingerprint_manifest_sequence", "type": "integer|string", "required": False},
        {"name": "request_id", "type": "string", "required": False},
    ),
    "rf_sensor_event": (
        {"name": "device", "type": "string", "required": True},
        {"name": "payload", "type": "object|string|list", "required": False},
        {"name": "sensor_id", "type": "string", "required": False},
        {"name": "sensor_name", "type": "string", "required": False},
        {"name": "sensor_type", "type": "string", "required": False},
        {"name": "event", "type": "string", "required": False},
        {"name": "state", "type": "string", "required": False},
        {"name": "ts", "type": "string", "required": False},
    ),
    "relay_transport_probe": (),
    "transport_probe": (
        {"name": "boot_id", "type": "string", "required": False},
        {"name": "recovery_level", "type": "integer|string", "required": False},
        {"name": "pending_reboot_reason", "type": "integer|string", "required": False},
    ),
    "pairing_signal": (
        {"name": "result", "type": "string", "required": False},
        {"name": "sensor_id", "type": "string", "required": False},
        {"name": "source", "type": "string", "required": False},
    ),
    "keypad_intent": (
        {"name": "intent", "type": "string", "required": True},
        {"name": "config_lock_secret", "type": "string", "required": False, "sensitive": True},
        {"name": "config_lock_method", "type": "string", "required": False},
        {"name": "tag_uid", "type": "string", "required": False, "sensitive": True},
        {"name": "reader_type", "type": "string", "required": False},
        {"name": "finger_id", "type": "integer|string", "required": False},
        {"name": "scan", "type": "integer|string", "required": False},
        {"name": "confidence", "type": "integer|string", "required": False},
        {"name": "requested_action", "type": "string", "required": False},
        {"name": "pending_action_id", "type": "string", "required": False},
        {"name": "expires_at", "type": "string", "required": False},
        {"name": "source", "type": "string", "required": False},
        {"name": "profile", "type": "string", "required": False},
        {"name": "behavior", "type": "string", "required": False},
        {"name": "gesture", "type": "string", "required": False},
        {"name": "sequence_id", "type": "string", "required": False},
        {"name": "scan_nonce", "type": "string", "required": False},
    ),
    "credential_scan": (
        {"name": "credential_type", "type": "string", "required": True},
        {"name": "credential_value", "type": "string", "required": True, "sensitive": True},
        {"name": "reader_channel", "type": "string", "required": False},
        {"name": "sequence_id", "type": "string", "required": True},
        {"name": "scan_nonce", "type": "string", "required": False},
        {"name": "confidence", "type": "integer|string", "required": False},
        {"name": "source", "type": "string", "required": False},
    ),
    "reader_status": (
        {"name": "boot_id", "type": "string", "required": False},
        {"name": "status", "type": "string", "required": True},
        {"name": "source", "type": "string", "required": False},
        {"name": "reader_channel", "type": "string", "required": False},
        {"name": "message", "type": "string", "required": False},
        {"name": "sequence_id", "type": "string", "required": False},
        {"name": "fingerprint_manifest_version", "type": "integer|string", "required": False},
        {"name": "fingerprint_security_method", "type": "string", "required": False},
        {"name": "fingerprint_native_stage", "type": "integer|string", "required": False},
        {"name": "fingerprint_component_kind", "type": "string", "required": False},
        {"name": "fingerprint_component_version", "type": "string", "required": False},
        {"name": "fingerprint_protocol_version", "type": "integer|string", "required": False},
        {"name": "fingerprint_contract_revision", "type": "integer|string", "required": False},
        {"name": "fingerprint_release_tag", "type": "string", "required": False},
        {"name": "fingerprint_release_commit", "type": "string", "required": False},
        {"name": "fingerprint_operations", "type": "string", "required": False},
        {"name": "fingerprint_grow_status", "type": "string", "required": False},
        {"name": "fingerprint_failure_reason", "type": "string", "required": False},
        {"name": "fingerprint_security_state", "type": "string", "required": False},
        {"name": "fingerprint_boot_session", "type": "string", "required": False},
        {"name": "fingerprint_manifest_sequence", "type": "integer|string", "required": False},
        {"name": "request_id", "type": "string", "required": False},
    ),
    "fingerprint_enrollment_progress": (
        {"name": "finger_id", "type": "integer|string", "required": False},
        {"name": "scan", "type": "integer|string", "required": False},
        {"name": "enrollment_id", "type": "string", "required": False},
        {"name": "sequence_id", "type": "string", "required": True},
    ),
    "fingerprint_enrollment_result": (
        {"name": "finger_id", "type": "integer|string", "required": False},
        {"name": "result", "type": "string", "required": True},
        {"name": "reason", "type": "string", "required": False},
        {"name": "failure_code", "type": "integer|string", "required": False},
        {"name": "enrollment_id", "type": "string", "required": False},
        {"name": "sequence_id", "type": "string", "required": True},
    ),
    "credential_scan_v2": (
        {"name": "credential_type", "type": "string", "required": True},
        {"name": "credential_value", "type": "string", "required": True, "sensitive": True},
        {"name": "reader_channel", "type": "string", "required": True},
        {"name": "uid_byte_length", "type": "integer", "required": True},
        {"name": "tag_technology", "type": "string", "required": False},
        {"name": "ndef_status", "type": "string", "required": True},
        {"name": "ndef_hex", "type": "string", "required": False, "sensitive": True},
        {"name": "ndef_record_count", "type": "integer", "required": True},
        {"name": "ha_tag_uuid", "type": "string", "required": False, "sensitive": True},
        {"name": "sequence_id", "type": "string", "required": True},
        {"name": "scan_nonce", "type": "string", "required": True},
        {"name": "requested_action", "type": "string", "required": False},
        {"name": "pending_action_id", "type": "string", "required": False},
        {"name": "expires_at", "type": "string", "required": False},
        {"name": "source", "type": "string", "required": False},
    ),
    "fingerprint_module_result": (
        {"name": "operation_id", "type": "string", "required": True},
        {"name": "result", "type": "string", "required": True},
        {"name": "reason", "type": "string", "required": False},
        {"name": "security_state", "type": "string", "required": False},
        {"name": "scan_nonce", "type": "string", "required": False},
        {"name": "generation", "type": "integer|string", "required": False},
        {"name": "boot_session", "type": "string", "required": False},
        {"name": "manifest_sequence", "type": "integer|string", "required": False},
        {"name": "occupied_slots", "type": "string", "required": False},
        {"name": "module_address", "type": "string", "required": False, "sensitive": True},
        {"name": "inventory_digest", "type": "string", "required": False},
        {"name": "capacity", "type": "integer|string", "required": False},
        {"name": "security_level", "type": "integer|string", "required": False},
        {"name": "component_version", "type": "string", "required": False},
        {"name": "protocol_version", "type": "integer|string", "required": False},
        {"name": "component_protocol_version", "type": "integer|string", "required": False},
        {"name": "firmware_protocol_version", "type": "integer|string", "required": False},
        {"name": "release_tag", "type": "string", "required": False},
    ),
    "fingerprint_firmware_status_v2": (
        {"name": "fingerprint_manifest_version", "type": "integer|string", "required": True},
        {"name": "fingerprint_security_method", "type": "string", "required": True},
        {"name": "fingerprint_native_stage", "type": "integer|string", "required": True},
        {"name": "fingerprint_component_kind", "type": "string", "required": True},
        {"name": "fingerprint_component_version", "type": "string", "required": True},
        {"name": "fingerprint_component_protocol_version", "type": "integer|string", "required": True},
        {"name": "fingerprint_protocol_version", "type": "integer|string", "required": True},
        {"name": "fingerprint_contract_revision", "type": "integer|string", "required": True},
        {"name": "fingerprint_release_tag", "type": "string", "required": True},
        {"name": "fingerprint_release_commit", "type": "string", "required": True},
        {"name": "fingerprint_operations", "type": "string", "required": True},
        {"name": "fingerprint_inventory_capability", "type": "string", "required": True},
        {"name": "fingerprint_enrollment_capability", "type": "string", "required": True},
        {"name": "fingerprint_node", "type": "string", "required": True},
        {"name": "fingerprint_device_role", "type": "string", "required": True},
        {"name": "fingerprint_builder_module_id", "type": "string", "required": True},
        {"name": "fingerprint_component_id", "type": "string", "required": True},
        {"name": "fingerprint_grow_status", "type": "string", "required": True},
        {"name": "fingerprint_failure_reason", "type": "string", "required": False},
        {"name": "fingerprint_security_state", "type": "string", "required": False},
        {"name": "fingerprint_boot_session", "type": "string", "required": True},
        {"name": "fingerprint_manifest_sequence", "type": "integer|string", "required": True},
        {"name": "request_id", "type": "string", "required": True},
    ),
    "reader_feedback_acknowledged": (
        {"name": "sequence_id", "type": "string", "required": True},
        {"name": "result", "type": "string", "required": False},
    ),
}

_SERVICE_RESULT_CONTRACTS = {
    **{key: "command_result" for key in _CONTROL_SERVICE_MAP},
    "status_ping": "state_sync",
    "rf_sensor_event": "sensor_pipeline",
    "relay_transport_probe": "transport_health",
    "transport_probe": "transport_health",
    "pairing_signal": "pairing_event",
    "keypad_intent": "intent_pipeline",
    "credential_scan": "intent_pipeline",
    "credential_scan_v2": "intent_pipeline",
    "reader_status": "event_or_state_update",
    "fingerprint_enrollment_progress": "credential_enrollment",
    "fingerprint_enrollment_result": "credential_enrollment",
    "reader_feedback_acknowledged": "event_or_state_update",
    "reader_feedback": "device_feedback",
    "reader_identify": "device_feedback",
    "command_result": "device_feedback",
    "command_result_v2": "device_feedback",
    "command_policy_update": "device_policy_sync",
}

_PAIRING_EVENTS = {
    EVENT_PAIRING_STARTED: "pairing_started",
    EVENT_PAIRING_SUCCEEDED: "pairing_result",
    EVENT_PAIRING_FAILED: "pairing_result",
    EVENT_PAIRING_FAILED_DUPLICATE: "pairing_result",
}


def _slugify_node_name(value: str, fallback: str = "esphome_device") -> str:
    """The node name as ESPHome uses it in its Home Assistant action names."""
    normalized = unicodedata.normalize("NFKD", str(value or ""))
    ascii_value = normalized.encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-zA-Z0-9_]+", "_", ascii_value).strip("_").lower()
    slug = re.sub(r"_+", "_", slug)
    return (slug or fallback)[:64]


def _slugify_service_part(value: str, fallback: str = "esphome_device") -> str:
    slug = _slugify_node_name(value, fallback)
    if slug[0].isdigit():
        slug = f"dev_{slug}"
    return slug[:64]


def _esphome_config_entry_identity(entry: Any) -> dict[str, Any]:
    """Return ESPHome identity fields without treating an address as identity."""
    data = getattr(entry, "data", None)
    data = data if hasattr(data, "get") else {}
    state = getattr(entry, "state", None)
    state = getattr(state, "value", state)
    return {
        "entry_id": str(getattr(entry, "entry_id", "") or "").strip(),
        "unique_id": str(getattr(entry, "unique_id", "") or "").strip(),
        "title": str(getattr(entry, "title", "") or "").strip(),
        "node_name": _slugify_node_name(
            str(data.get("device_name") or "").strip(), "esphome_device"
        ) if data.get("device_name") else "",
        "host": str(data.get("host") or "").strip().casefold(),
        "state": str(state or "unknown").strip().lower(),
    }


def service_profile_for_role(role: str) -> dict[str, list[str]]:
    profile = _ROLE_SERVICE_PROFILES.get(role, {"outgoing": [], "incoming": []})
    return {
        "outgoing": list(profile.get("outgoing", [])),
        "incoming": list(profile.get("incoming", [])),
    }


def managed_device_service_names(device: dict) -> dict[str, list[dict[str, str]]]:
    node = str(device.get("esphome_node_name") or "").strip()
    profile = device.get("services") if isinstance(device.get("services"), dict) else {}
    result: dict[str, list[dict[str, str]]] = {"outgoing": [], "incoming": []}
    for direction in ("outgoing", "incoming"):
        for key in profile.get(direction, []):
            result[direction].append({"key": key, "service": f"{node}_{key}"})
    return result


def outgoing_payload_for_device(device: dict, key: str, payload: dict[str, Any]) -> dict[str, Any]:
    role = str(device.get("role") or "").strip()
    allowed_fields = _OUTGOING_SERVICE_FIELDS_BY_ROLE.get(role, {}).get(key)
    if allowed_fields is None:
        return dict(payload)

    device_payload = {field: payload[field] for field in allowed_fields if field in payload}
    if key == "fingerprint_module_control":
        # ESPHome 2026.8 registers user-defined action variables as strings.
        # Every declared ESPHome action variable is required by the generated
        # HA service schema. Missing stage (even when logically unused), or an
        # integer finger_id/generation, is rejected with MultipleInvalid before
        # ExecuteService reaches the node.
        device_payload.setdefault("scan_nonce", "")
        device_payload.setdefault("finger_id", "0")
        device_payload.setdefault("generation", "0")
        device_payload.setdefault("stage", "")
        for field in (
            "operation", "operation_id", "password", "module_address",
            "scan_nonce", "finger_id", "generation", "stage",
        ):
            if field in device_payload and device_payload[field] is not None:
                device_payload[field] = str(device_payload[field])
    dropped_fields = sorted(set(payload) - set(allowed_fields))
    if dropped_fields:
        _LOGGER.debug(
            "home_alarm: dropped unsupported ESPHome payload fields for role=%s service=%s fields=%s",
            role or "unknown",
            key,
            ",".join(dropped_fields),
        )
    return device_payload


def _normalise_entity_ids(values: Any) -> list[str]:
    if isinstance(values, str):
        values = [v.strip() for v in values.split(",")]
    if not isinstance(values, list):
        return []
    result: list[str] = []
    seen: set[str] = set()
    for value in values:
        entity_id = str(value or "").strip()
        if not entity_id or "." not in entity_id or entity_id in seen:
            continue
        seen.add(entity_id)
        result.append(entity_id)
    return result


def _as_bool(value: Any, default: bool = True) -> bool:
    if value is None:
        return default
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.strip().lower() not in {"0", "false", "no", "off", ""}
    return bool(value)


def infer_esphome_role(row: dict) -> dict[str, Any]:
    text_parts = [
        row.get("label"),
        row.get("ha_device_name"),
        row.get("esphome_node_name"),
        row.get("manufacturer"),
        row.get("model"),
    ]
    entities = row.get("entities") or row.get("entity_ids") or []
    for ent in entities:
        if isinstance(ent, dict):
            text_parts.extend([ent.get("entity_id"), ent.get("name"), ent.get("domain")])
        else:
            text_parts.append(ent)

    haystack = " ".join(str(part or "").lower() for part in text_parts)

    def score(words: tuple[str, ...]) -> int:
        return sum(1 for word in words if word in haystack)

    service_keys = {
        str(value or "").strip().lower()
        for value in (row.get("service_keys") or row.get("services") or [])
        if value
    }

    # Alarm-control services are authoritative and deliberately outrank the
    # reader signature because full alarm panels may also expose credential_scan.
    if service_keys.intersection(_CONTROL_SERVICE_MAP):
        return {"role": "alarm_panel", "confidence": 0.99, "reason": "Matched ESPHome alarm-control service signature."}
    if service_keys.intersection({"credential_scan", "credential_scan_v2"}) or service_keys.intersection({
        "reader_status", "fingerprint_enrollment_progress", "fingerprint_enrollment_result"
    }):
        return {"role": "credential_reader", "confidence": 0.98, "reason": "Matched ESPHome credential-reader service signature."}

    scores = {
        "relay": score(("rf", "433", "bridge", "receiver", "relay", "rfsensor", "rcswitch")),
        "alarm_panel": score(("keypad", "panel", "arm", "disarm", "pin", "alarm panel")),
        "state_checker": score(("state", "status", "checker", "display", "oled", "screen", "led")),
        "credential_reader": score(("credential", "reader", "rfid", "nfc", "rc522", "pn532", "fingerprint")),
    }
    role, best = max(scores.items(), key=lambda item: item[1])
    if best <= 0:
        return {"role": "unknown", "confidence": 0.0, "reason": "No role-specific ESPHome entities were detected."}

    confidence = min(0.95, 0.45 + (best * 0.2))
    return {
        "role": role,
        "confidence": confidence,
        "reason": f"Matched role hints in device/entity metadata ({best} hint{'s' if best != 1 else ''}).",
    }


def service_profile_for_device(role: str, capabilities: dict | None = None) -> dict[str, list[str]]:
    profile = service_profile_for_role(role)
    if role not in {"credential_reader", "alarm_panel"} or not isinstance(capabilities, dict):
        return profile
    inputs = capabilities.get("credential_inputs")
    if not isinstance(inputs, (list, tuple, set)) or not inputs:
        return profile
    normalized_inputs = {str(value or "").strip().lower() for value in inputs}
    if "fingerprint" not in normalized_inputs:
        fingerprint_outgoing = {
            "fingerprint_enroll",
            "fingerprint_cancel_enroll",
            "fingerprint_delete",
            "fingerprint_module_control",
            "fingerprint_status_request",
        }
        fingerprint_incoming = {
            "fingerprint_enrollment_progress",
            "fingerprint_enrollment_result",
            "fingerprint_module_result",
        }
        profile["outgoing"] = [key for key in profile["outgoing"] if key not in fingerprint_outgoing]
        profile["incoming"] = [key for key in profile["incoming"] if key not in fingerprint_incoming]
    else:
        method = str(
            capabilities.get("expected_fingerprint_security_method")
            or capabilities.get("fingerprint_security_method")
            or ""
        ).strip()
        if method in FINGERPRINT_SECURITY_METHODS and not uses_enhanced_fingerprint_component(method):
            profile["outgoing"] = [
                key for key in profile["outgoing"]
                if key != "fingerprint_module_control"
            ]
            profile["incoming"] = [
                key for key in profile["incoming"]
                if key != "fingerprint_module_result"
            ]
    return profile


def normalize_esphome_managed_device(raw: dict | None, existing: dict | None = None) -> dict:
    raw = raw or {}
    existing = existing or {}

    role = str(raw.get("role") or existing.get("role") or "").strip()
    if role not in ESPHOME_DEVICE_ROLES:
        raise ValueError("Managed ESPHome device role must be relay, state_checker, alarm_panel, or credential_reader")

    label = str(raw.get("label") or existing.get("label") or "").strip()
    if not label:
        raise ValueError("Managed ESPHome device label is required")

    managed_id = str(raw.get("managed_id") or existing.get("managed_id") or "").strip()
    if not managed_id:
        managed_id = f"esphome_dev_{uuid.uuid4().hex[:10]}"
    managed_id = _slugify_service_part(managed_id, "esphome_dev")

    node = str(
        raw.get("esphome_node_name")
        or raw.get("node")
        or existing.get("esphome_node_name")
        or label
    ).strip()
    node = _slugify_node_name(node, "esphome_device")
    if not _SERVICE_NAME_RE.fullmatch(node):
        raise ValueError("ESPHome node/service prefix must be a valid Home Assistant service name segment")

    ha_device_id = str(raw.get("ha_device_id") or existing.get("ha_device_id") or "").strip()
    builder_module_id = str(raw.get("builder_module_id") or existing.get("builder_module_id") or "").strip()

    capabilities = copy.deepcopy(existing.get("capabilities") if isinstance(existing.get("capabilities"), dict) else {})
    if isinstance(raw.get("capabilities"), dict):
        capabilities.update(copy.deepcopy(raw["capabilities"]))
    capabilities.setdefault("guessed_from_entities", [])
    capabilities.setdefault("yaml_profile", None)

    origin = str(raw.get("origin") or existing.get("origin") or "manual").strip()
    if origin not in {"discovered", "manual", "builder_generated"}:
        origin = "manual"

    record = {
        "managed_id": managed_id,
        # The incarnation is an immutable server-issued ownership boundary.
        # Never let an API update replace it with client supplied material.
        "owner_incarnation_id": str(
            existing.get("owner_incarnation_id")
            or f"esphome_owner_{uuid.uuid4().hex}"
        ),
        "label": label,
        "ha_device_id": ha_device_id or None,
        "entity_ids": _normalise_entity_ids(raw.get("entity_ids", existing.get("entity_ids", []))),
        "esphome_node_name": node,
        "role": role,
        "origin": origin,
        "enabled": _as_bool(raw.get("enabled", existing.get("enabled", True)), True),
        "services": service_profile_for_device(role, capabilities),
        "capabilities": capabilities,
    }
    if builder_module_id:
        record["builder_module_id"] = builder_module_id
    return record


def esphome_manager_payload(storage) -> dict:
    manager = storage.get_esphome_manager()
    excluded_devices = manager.setdefault("excluded_devices", {})
    suppression_tombstones = manager.setdefault("suppression_tombstones", {})
    devices = {}
    for managed_id, raw in list(manager.get("devices", {}).items()):
        try:
            device = normalize_esphome_managed_device(raw, existing=raw)
        except ValueError:
            _LOGGER.warning("home_alarm: dropping invalid ESPHome managed device %s", managed_id)
            continue
        devices[device["managed_id"]] = device
    manager["devices"] = devices
    command_ledger = manager.setdefault("command_ledger", {})
    command_records = [
        row for row in command_ledger.values() if isinstance(row, dict)
    ]
    return {
        "devices": devices,
        "excluded_devices": copy.deepcopy(excluded_devices),
        "suppression_tombstones": copy.deepcopy(suppression_tombstones),
        "command_ledger": {
            "entries": len(command_records),
            "completed": sum(row.get("status") == "completed" for row in command_records),
            "unresolved": sum(row.get("status") != "completed" for row in command_records),
            "capacity": ESPHOME_COMMAND_LEDGER_LIMIT,
        },
        "roles": {
            role: {
                "label": ESPHOME_ROLE_LABELS[role],
                "services": service_profile_for_role(role),
            }
            for role in ESPHOME_DEVICE_ROLES
        },
        "service_names": {
            managed_id: managed_device_service_names(device)
            for managed_id, device in devices.items()
        },
    }


def _esphome_help_field_type(name: str) -> str:
    if name in {
        "remaining_seconds", "expires_in", "finger_id", "num_scans", "scan", "scan_num",
        "confidence", "lockout_seconds",
    }:
        return "integer"
    if name.endswith("_requires_pin"):
        return "boolean"
    if name == "sensors":
        return "list"
    return "string"


def _esphome_help_accepted_values(key: str, name: str) -> list[str]:
    if key in {"command_result", "command_result_v2"} and name == "result":
        return list(ESPHOME_COMMAND_RESULT_VALUES)
    if key in {"command_result", "command_result_v2"} and name == "action":
        return [*list(_CONTROL_SERVICE_MAP), "sos", "duress", "hidden_action"]
    if key == "command_policy_update" and name == "pin_policy":
        return list(EXTERNAL_PLATFORM_PIN_POLICIES)
    if key == "keypad_intent" and name == "intent":
        return [
            "pairing_start", "rfid_tag", "fingerprint_matched",
            "fingerprint_unmatched", "fingerprint_invalid",
            "fingerprint_enrollment_scan", "fingerprint_enrollment_done",
            "fingerprint_enrollment_failed", "hidden_action", "sos", "duress",
        ]
    if key in {"pairing_result", "pairing_signal"} and name == "result":
        return ["success", "failed", "duplicate", "cancelled"]
    if name == "alarm_state":
        return [
            "disarmed", "arming", "pending", "armed_home", "armed_away",
            "armed_night", "armed_vacation", "armed_custom_bypass",
            "triggered", "unknown", "unavailable",
        ]
    if name == "update_kind":
        return ["sync", "state_changed", "heartbeat"]
    if name.endswith("_requires_pin"):
        return ["true", "false"]
    return []


def _esphome_help_example_value(name: str, *, sensitive: bool = False) -> str:
    if sensitive or name in {"code", "pin", "tag_uid"}:
        return "<USER_PIN>" if name in {"code", "pin"} else "<TAG_UID>"
    return {
        "alarm_state": "disarmed",
        "armed_mode": "armed_away",
        "phase": "idle",
        "remaining_seconds": "0",
        "update_kind": "sync",
        "ts": "2026-01-01T12:00:00+00:00",
        "status": "online",
        "source": "esphome_panel",
        "node": "<NODE>",
        "pending_action_id": "<REQUEST_ID>",
        "expires_at": "2026-01-01T12:00:30+00:00",
        "intent": "pairing_start",
        "device": "alarm_relay_1",
        "payload": '[{\\"v\\":\\"123456:1\\",\\"t\\":0}]',
        "sensor_id": "front_door",
        "sensor_name": "Front Door",
        "sensor_type": "door",
        "event": "open",
        "state": "open",
        "result": "accepted",
        "action": "arm_away",
        "reason": "",
        "message": "Command accepted",
        "lockout_seconds": "0",
        "finger_id": "1",
        "num_scans": "2",
    }.get(name, f"<{name.upper()}>")


def _esphome_help_incoming_example(key: str, fields: list[dict[str, Any]]) -> str:
    example_fields = [field for field in fields if field.get("required")]
    if key in _CONTROL_SERVICE_MAP:
        example_fields = [field for field in fields if field["name"] in {"code", "pending_action_id", "source"}]
    elif key in {"status_ping"}:
        example_fields = list(fields)
    elif key == "rf_sensor_event":
        example_fields = [
            field for field in fields if field["name"] in {"device", "payload"}
        ]
    elif key == "pairing_signal":
        example_fields = [field for field in fields if field["name"] in {"result", "sensor_id", "source"}]
    elif key in {"keypad_intent"}:
        example_fields = [field for field in fields if field["name"] in {"intent", "requested_action", "pending_action_id", "source"}]
    elif key == "credential_scan":
        example_fields = [field for field in fields if field["name"] in {"credential_type", "credential_value", "reader_channel", "sequence_id"}]
    lines = ["- homeassistant.action:", f"    action: {INCOMING_ACTION_DOMAIN}.<NODE>_{key}"]
    if example_fields:
        lines.append("    data:")
        for field in example_fields:
            value = _esphome_help_example_value(field["name"], sensitive=bool(field.get("sensitive")))
            lines.append(f'      {field["name"]}: "{value}"')
    return "\n".join(lines)


def _esphome_help_outgoing_example(key: str, fields: list[dict[str, Any]]) -> str:
    lines = ["api:", "  services:", f"    - service: {key}"]
    if fields:
        lines.append("      variables:")
        for field in fields:
            field_type = "bool" if field["type"] == "boolean" else "int" if field["type"] == "integer" else "string"
            lines.append(f'        {field["name"]}: {field_type}')
    lines.extend(("      then:", "        - lambda: |-", "            // Apply the backend-authoritative update locally."))
    return "\n".join(lines)


def esphome_help_payload(storage=None) -> dict[str, Any]:
    """Return a safe, runtime-derived ESPHome setup and service reference."""
    services: list[dict[str, Any]] = []
    all_keys = sorted({
        key
        for profile in _ROLE_SERVICE_PROFILES.values()
        for direction in ("incoming", "outgoing")
        for key in profile[direction]
    })
    for key in all_keys:
        for direction in ("incoming", "outgoing"):
            roles = [
                role for role in ESPHOME_DEVICE_ROLES
                if key in _ROLE_SERVICE_PROFILES[role][direction]
            ]
            if not roles:
                continue
            if direction == "incoming":
                fields = [dict(field) for field in _INCOMING_SERVICE_FIELDS.get(key, ())]
            else:
                field_names: list[str] = []
                for role in roles:
                    for name in _OUTGOING_SERVICE_FIELDS_BY_ROLE.get(role, {}).get(key, ()):
                        if name not in field_names:
                            field_names.append(name)
                fields = [
                    {"name": name, "type": _esphome_help_field_type(name), "required": True}
                    for name in field_names
                ]
            for field in fields:
                accepted_values = _esphome_help_accepted_values(key, field["name"])
                if accepted_values:
                    field["accepted_values"] = accepted_values
            services.append({
                "key": key,
                "direction": direction,
                "roles": roles,
                "service_pattern": (
                    f"{INCOMING_ACTION_DOMAIN if direction == 'incoming' else ESPHOME_DOMAIN}"
                    f".<NODE>_{key}"
                ),
                "fields": fields,
                "result_contract": _SERVICE_RESULT_CONTRACTS.get(key, "event_or_state_update"),
                "example": (
                    _esphome_help_incoming_example(key, fields)
                    if direction == "incoming"
                    else _esphome_help_outgoing_example(key, fields)
                ),
            })

    managed_devices = []
    if storage is not None:
        manager = esphome_manager_payload(storage)
        for device in manager["devices"].values():
            managed_devices.append({
                "managed_id": device["managed_id"],
                "label": device["label"],
                "role": device["role"],
                "node": device["esphome_node_name"],
                "enabled": device.get("enabled", True),
                "services": managed_device_service_names(device),
            })

    return {
        "schema_version": ESPHOME_HELP_SCHEMA_VERSION,
        # What a device calls on RUBISE, and what RUBISE calls on a device.
        "incoming_service_pattern": f"{INCOMING_ACTION_DOMAIN}.<NODE>_<SERVICE_KEY>",
        "outgoing_service_pattern": f"{ESPHOME_DOMAIN}.<NODE>_<SERVICE_KEY>",
        "transport": "Home Assistant ESPHome native API",
        "roles": [
            {
                "id": role,
                "label": ESPHOME_ROLE_LABELS[role],
                "description": ESPHOME_ROLE_DESCRIPTIONS.get(role),
                "services": service_profile_for_role(role),
            }
            for role in ESPHOME_DEVICE_ROLES
        ],
        "services": services,
        "managed_devices": managed_devices,
        "pin_policies": list(EXTERNAL_PLATFORM_PIN_POLICIES),
        "alarm_states": [
            "disarmed", "arming", "pending", "armed_home", "armed_away",
            "armed_night", "armed_vacation", "armed_custom_bypass", "triggered",
            "unknown", "unavailable",
        ],
        "command_results": list(ESPHOME_COMMAND_RESULT_VALUES),
        "command_reason_codes": list(ESPHOME_COMMAND_REASON_CODES),
        "builder_local_only_services": list(ESPHOME_BUILDER_LOCAL_ONLY_SERVICES),
        "security": {
            "secrets_returned": False,
            "pin_values_returned": False,
            "credentials_returned": False,
        },
    }


async def async_discover_esphome_devices(hass: HomeAssistant, storage) -> dict:
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    device_reg = dr.async_get(hass)
    entity_reg = er.async_get(hass)
    lifecycle = storage.get_esphome_manager()
    managed = lifecycle.get("devices", {})
    excluded = lifecycle.get("excluded_devices", {})
    tombstones = lifecycle.get("suppression_tombstones", {})
    suppressed_ha_ids: set[str] = set()
    for row in [*excluded.values(), *tombstones.values()]:
        if not isinstance(row, dict) or not row.get("ha_device_id"):
            continue
        suppressed_ha_ids.update(
            device_registry_resolved_ids(device_reg, str(row["ha_device_id"]))
        )
    suppressed_nodes = {
        str(row.get("esphome_node_name"))
        for row in [*excluded.values(), *tombstones.values()]
        if isinstance(row, dict) and row.get("esphome_node_name")
    }
    managed_nodes = {d.get("esphome_node_name") for d in managed.values() if d.get("esphome_node_name")}
    registered_actions = hass.services.async_services()
    device_actions = set(registered_actions.get(ESPHOME_DOMAIN) or {})
    rubise_actions = set(registered_actions.get(INCOMING_ACTION_DOMAIN) or {})

    # Addresses are diagnostic evidence only. Stable HA device/config-entry
    # identity remains authoritative for management and suppression.
    try:
        config_entries = list(hass.config_entries.async_entries(ESPHOME_DOMAIN))
    except (AttributeError, TypeError):
        try:
            config_entries = [
                entry for entry in hass.config_entries.async_entries()
                if getattr(entry, "domain", None) == ESPHOME_DOMAIN
            ]
        except (AttributeError, TypeError):
            config_entries = []
    entry_identity = {
        identity["entry_id"]: identity
        for identity in (_esphome_config_entry_identity(entry) for entry in config_entries)
        if identity["entry_id"]
    }
    entries_by_host: dict[str, set[str]] = {}
    for entry_id, identity in entry_identity.items():
        if identity["host"]:
            entries_by_host.setdefault(identity["host"], set()).add(entry_id)

    def service_keys_for_node(node: str) -> list[str]:
        prefix = f"{node}_"
        found: set[str] = set()
        for direction, actions in (("incoming", rubise_actions), ("outgoing", device_actions)):
            known = {
                key
                for profile in _ROLE_SERVICE_PROFILES.values()
                for key in profile.get(direction, [])
            }
            found.update(
                action[len(prefix):]
                for action in actions
                if action.startswith(prefix) and action[len(prefix):] in known
            )
        return sorted(found)

    rows: list[dict] = []
    seen_devices: set[str] = set()

    for device in registry_devices(device_reg):
        device_entry_ids = device_config_entry_ids(device)
        entry_domains = set()
        device_entries: list[Any] = []
        for entry_id in device_entry_ids:
            entry = hass.config_entries.async_get_entry(entry_id)
            if entry:
                entry_domains.add(entry.domain)
                if entry.domain == ESPHOME_DOMAIN:
                    device_entries.append(entry)
        if "esphome" not in entry_domains:
            continue
        if device.id in suppressed_ha_ids:
            # Its entities must not bring it back through the fallback below.
            seen_devices.add(device.id)
            continue

        seen_devices.add(device.id)
        entity_rows = []
        available_count = 0
        for entity in entity_reg.entities.values():
            if entity.device_id != device.id:
                continue
            state = hass.states.get(entity.entity_id)
            if state and state.state not in {"unavailable", "unknown"}:
                available_count += 1
            entity_rows.append({
                "entity_id": entity.entity_id,
                "domain": entity.entity_id.split(".", 1)[0],
                "name": entity.name or entity.original_name or entity.entity_id,
                "state": state.state if state else None,
                "available": bool(state and state.state not in {"unavailable", "unknown"}),
            })

        identifiers = sorted(
            f"{domain}:{identifier}"
            for domain, identifier in getattr(device, "identifiers", set()) or set()
        )
        label = device.name_by_user or device.name or (entity_rows[0]["name"] if entity_rows else device.id)
        identities = [_esphome_config_entry_identity(entry) for entry in device_entries]
        canonical_nodes = sorted({row["node_name"] for row in identities if row["node_name"]})
        discovered_node = canonical_nodes[0] if len(canonical_nodes) == 1 else _slugify_node_name(label, "esphome_device")
        if discovered_node in suppressed_nodes:
            continue
        resolved_device_ids = device_registry_resolved_ids(device_reg, device.id) or {device.id}
        linked_managed = [
            row for row in managed.values()
            if isinstance(row, dict)
            and bool(resolved_device_ids.intersection(
                device_registry_resolved_ids(device_reg, str(row.get("ha_device_id") or ""))
            ))
        ]
        already_managed = bool(linked_managed)
        conflicting_entry_ids: set[str] = set()
        for identity in identities:
            if identity["host"]:
                conflicting_entry_ids.update(entries_by_host.get(identity["host"], set()))
        conflicting_entry_ids.difference_update(device_entry_ids)
        address_conflict = bool(conflicting_entry_ids)
        conflict_names = sorted({
            entry_identity[entry_id]["title"] or entry_identity[entry_id]["node_name"] or "ESPHome entry"
            for entry_id in conflicting_entry_ids if entry_id in entry_identity
        })
        saved_nodes = sorted({
            str(row.get("esphome_node_name") or "").strip()
            for row in linked_managed if str(row.get("esphome_node_name") or "").strip()
        })
        managed_node_mismatch = bool(
            already_managed and len(canonical_nodes) == 1
            and any(node != canonical_nodes[0] for node in saved_nodes)
        )
        entry_states = sorted({identity["state"] for identity in identities})
        unhealthy_entry_states = {"not_loaded", "setup_error", "setup_retry", "migration_error", "failed_unload"}
        row = {
            "ha_device_id": device.id,
            "ha_device_name": label,
            "label": label,
            "manufacturer": device.manufacturer,
            "model": device.model,
            "identifiers": identifiers,
            "entity_ids": [e["entity_id"] for e in entity_rows],
            "entities": sorted(entity_rows, key=lambda e: e["entity_id"]),
            "esphome_node_name": discovered_node,
            "available": bool(available_count),
            "available_entities": available_count,
            "origin": "discovered",
            "already_managed": already_managed,
            "identity_source": "config_entry_device_name" if len(canonical_nodes) == 1 else "ha_device_label",
            "config_entry_node_names": canonical_nodes,
            "config_entry_states": entry_states,
            "address_conflict": address_conflict,
            "address_conflict_entries": conflict_names,
            "managed_node_mismatch": managed_node_mismatch,
            "managed_node_names": saved_nodes,
            "ha_cleanup_candidate": bool(
                not already_managed and not available_count
                and bool(unhealthy_entry_states.intersection(entry_states))
            ),
            "adoption_blocked": bool(address_conflict or len(canonical_nodes) > 1),
        }
        row["service_keys"] = service_keys_for_node(row["esphome_node_name"])
        inference = infer_esphome_role(row)
        row["inferred_role"] = inference["role"]
        row["inference"] = inference
        row["service_prefix_conflict"] = row["esphome_node_name"] in managed_nodes and not row["already_managed"]
        rows.append(row)

    # Entity-registry fallback for ESPHome entities without a linked device.
    fallback_groups: dict[str, dict] = {}
    for entity in entity_reg.entities.values():
        if getattr(entity, "platform", None) != "esphome" or entity.device_id in seen_devices:
            continue
        node = _slugify_node_name((entity.unique_id or entity.entity_id).split("-")[0], "esphome_device")
        group = fallback_groups.setdefault(node, {
            "ha_device_id": None,
            "ha_device_name": node.replace("_", " ").title(),
            "label": node.replace("_", " ").title(),
            "manufacturer": "ESPHome",
            "model": None,
            "identifiers": [],
            "entity_ids": [],
            "entities": [],
            "esphome_node_name": node,
            "available": False,
            "available_entities": 0,
            "origin": "discovered",
            "already_managed": node in managed_nodes,
        })
        state = hass.states.get(entity.entity_id)
        available = bool(state and state.state not in {"unavailable", "unknown"})
        group["entity_ids"].append(entity.entity_id)
        group["entities"].append({
            "entity_id": entity.entity_id,
            "domain": entity.entity_id.split(".", 1)[0],
            "name": entity.name or entity.original_name or entity.entity_id,
            "state": state.state if state else None,
            "available": available,
        })
        if available:
            group["available"] = True
            group["available_entities"] += 1

    for row in fallback_groups.values():
        if row["esphome_node_name"] in suppressed_nodes:
            continue
        row["entities"] = sorted(row["entities"], key=lambda e: e["entity_id"])
        row["service_keys"] = service_keys_for_node(row["esphome_node_name"])
        inference = infer_esphome_role(row)
        row["inferred_role"] = inference["role"]
        row["inference"] = inference
        row["service_prefix_conflict"] = row["esphome_node_name"] in managed_nodes and not row["already_managed"]
        rows.append(row)

    rows.sort(key=lambda item: str(item.get("label") or "").lower())
    return {"devices": rows, "managed_count": len(managed)}


RELAY_PROJECT_NAME = "rubise.home_alarm_relay"
# Project names the YAML Builder writes, per role. Before the rebrand they
# started with "spike.".
FIRMWARE_PROJECT_NAMES = {
    "relay": RELAY_PROJECT_NAME,
    "state_checker": "rubise.home_alarm_state_checker",
    "alarm_panel": "rubise.home_alarm_alarm_panel",
    "credential_reader": "rubise.home_alarm_credential_reader",
}
# The oldest YAML version whose devices call RUBISE under its own domain. Raise it
# only when older firmware stops working, not with every new YAML version.
FIRMWARE_MINIMUM_VERSIONS = {
    "relay": (4, 0),
    "state_checker": (5, 0),
    "alarm_panel": (5, 0),
    "credential_reader": (5, 0),
}
_FIRMWARE_VERSION_RE = re.compile(r"v?(\d{1,4})(?:\.(\d{1,4}))?\Z")
_REGISTRY_FIRMWARE_RE = re.compile(r"(?P<project>.*?) \(ESPHome (?P<esphome>[^)]*)\)\Z")
FIRMWARE_ISSUE_PREFIX = "esphome_firmware_outdated_"


def firmware_status(role: str, observed: dict[str, Any]) -> str:
    """Judge a device's reported firmware against what its role needs.

    ``unknown`` covers handwritten YAML and unreadable values. It is never proof
    that a device works.
    """
    project = str(observed.get("project_name") or "").strip()
    known = {
        name: known_role
        for known_role, current in FIRMWARE_PROJECT_NAMES.items()
        for name in (current, current.replace("rubise.", "spike.", 1))
    }
    project_role = known.get(project)
    if project_role is None:
        return "unknown"
    match = _FIRMWARE_VERSION_RE.fullmatch(str(observed.get("project_version") or "").strip())
    if match is None:
        return "unknown"
    version = (int(match.group(1)), int(match.group(2) or 0))
    if version < FIRMWARE_MINIMUM_VERSIONS[project_role]:
        return "outdated"
    return "compatible" if project_role == role else "incompatible"


def _action_direction(domain: Any) -> str | None:
    """Which side of the device contract an action of this domain belongs to."""
    return {INCOMING_ACTION_DOMAIN: "incoming", ESPHOME_DOMAIN: "outgoing"}.get(
        str(domain or "")
    )


class ESPHomeManager:
    """Role-aware ESPHome event and service bridge for managed devices."""

    def __init__(self, hass: HomeAssistant, storage) -> None:
        self.hass = hass
        self.storage = storage
        self._unsubs: list[Any] = []
        self._registered_services: set[str] = set()
        self._started = False
        self._last_command_policy_fingerprint: tuple[Any, ...] | None = None
        self._delivery_health: dict[str, dict[str, Any]] = {}
        self._recovery_tasks: dict[str, asyncio.Task[Any]] = {}
        self._recovery_state: dict[str, dict[str, Any]] = {}
        self._relay_runtime: dict[str, dict[str, Any]] = {}
        self._transport_runtime: dict[str, dict[str, Any]] = {}
        # When each device last called RUBISE, by managed ID.
        self._inbound_activity: dict[str, str] = {}
        self._connection_expiry_handles: dict[str, asyncio.TimerHandle] = {}
        self._connection_fallback_not_before = 0.0
        self._connection_fallback_refresh_handle: asyncio.TimerHandle | None = None
        self._incoming_service_conflicts: dict[str, dict[str, Any]] = {}
        # Which managed device each registered action belongs to.
        self._incoming_service_owners: dict[str, str] = {}
        self._firmware_issue_ids: set[str] = set()
        self._transport_sync_tasks: dict[str, asyncio.Task[Any]] = {}
        # Counts lost state updates per node, so a synchronization that overlaps
        # one is not taken as complete.
        self._state_delivery_losses: dict[str, int] = {}
        # The last code tried per command, as a keyed digest. Memory only.
        self._command_code_key = secrets.token_bytes(32)
        self._command_code_digests: dict[str, bytes] = {}
        self._reader_runtime: dict[str, dict[str, Any]] = {}
        self._fingerprint_manifest_waiters: dict[str, tuple[str, asyncio.Future[dict[str, Any]]]] = {}
        self._fingerprint_status_tasks: dict[str, asyncio.Task[dict[str, Any]]] = {}
        self._fingerprint_status_schedule_tasks: dict[str, asyncio.Task[Any]] = {}
        self._fingerprint_readiness_attempted: set[str] = set()
        self._retired_cleanup_tasks: dict[str, asyncio.Task[Any]] = {}
        self._lifecycle_lock = asyncio.Lock()
        self._command_lock = asyncio.Lock()
        self._generation = 0
        self._tearing_down = False

    @staticmethod
    def _accept_private_event(event: Event) -> bool:
        """Private alarm bus events must never be impersonated by HA users."""
        if getattr(getattr(event, "context", None), "user_id", None):
            _LOGGER.warning(
                "home_alarm: ignored user-originated private ESPHome mirror event type=%s",
                getattr(event, "event_type", "unknown"),
            )
            return False
        return True

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._tearing_down = False
            await self._async_teardown_locked()
            try:
                await self._async_setup_locked()
            except Exception:
                await self._async_teardown_locked()
                raise

    async def _async_setup_locked(self) -> None:
        self.storage.get_esphome_manager()
        for event_type, handler in (
            ("home_alarm_state_changed", self._on_alarm_state_update),
            ("home_alarm_state_heartbeat", self._on_alarm_state_update),
            ("home_alarm_triggered", self._on_alarm_triggered),
            (EVENT_SENSOR, self._on_sensor_activity),
            ("home_alarm_sensor_activity", self._on_other_sensor_activity),
            ("home_alarm_sensor_restored", self._on_sensor_activity),
            ("home_alarm_sos_triggered", self._on_sos_triggered),
            ("home_alarm_sos_cleared", self._on_sos_cleared),
            ("home_alarm_config_changed", self._on_config_changed),
        ):
            self._unsubs.append(self.hass.bus.async_listen(event_type, handler))
        for event_name, profile_key in _PAIRING_EVENTS.items():
            async def pairing_handler(event: Event, key=profile_key) -> None:
                await self._on_pairing_event(event, key)

            self._unsubs.append(self.hass.bus.async_listen(event_name, pairing_handler))
        # ESPHome actions can register after the node's first status message.
        # Treat registration as a readiness edge instead of caching the early
        # failure until the integration is reloaded.
        self._unsubs.append(
            self.hass.bus.async_listen("service_registered", self._on_service_registered)
        )
        self._unsubs.append(
            self.hass.bus.async_listen("service_removed", self._on_service_removed)
        )
        # Home Assistant updates a device's firmware version when it reconnects.
        self._unsubs.append(
            self.hass.bus.async_listen(
                "device_registry_updated", self._on_device_registry_updated
            )
        )

        enabled_devices = self._enabled_devices()
        for device in enabled_devices:
            await self._register_incoming_services(device)

        self._last_command_policy_fingerprint = self._command_policy_fingerprint(
            self._current_command_policy_payload()
        )
        self._started = True
        self._start_connection_observation_window()
        self._update_firmware_issues()
        # Do not wait for the next five-minute alarm heartbeat to discover an
        # offline or newly reconnected panel. One supervisor per enabled alarm
        # panel performs a fresh authoritative synchronization after the short
        # initial delay and remains responsible for bounded retries.
        for device in enabled_devices:
            outgoing = (device.get("services") or {}).get("outgoing", [])
            if (
                str(device.get("role") or "") != "relay"
                and "alarm_state_update" in outgoing
            ):
                self._schedule_node_recovery(device)
            if "fingerprint_status_request" in outgoing:
                self._schedule_fingerprint_status_refresh(device)
        for retired in self.storage.get_esphome_manager().get(
            "suppression_tombstones", {}
        ).values():
            if isinstance(retired, dict):
                self._schedule_retired_fingerprint_cleanup(retired)
        _LOGGER.debug(
            "home_alarm: ESPHome manager setup with %s managed device(s)",
            len(enabled_devices),
        )

    async def async_reload(self) -> None:
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            await self._async_teardown_locked()
            try:
                await self._async_setup_locked()
            except Exception:
                await self._async_teardown_locked()
                raise

    async def async_teardown(self) -> None:
        self._tearing_down = True
        async with self._lifecycle_lock:
            await self._async_teardown_locked()
            self._set_firmware_issues({})

    async def _async_teardown_locked(self) -> None:
        # Invalidate work that already crossed an await before removing its
        # listeners and services. A replacement setup receives this new epoch.
        self._generation += 1
        recovery_tasks = list(self._recovery_tasks.values())
        self._recovery_tasks.clear()
        for task in recovery_tasks:
            task.cancel()
        if recovery_tasks:
            await asyncio.gather(*recovery_tasks, return_exceptions=True)
        self._recovery_state.clear()
        self._relay_runtime.clear()
        self._transport_runtime.clear()
        self._inbound_activity.clear()
        self._state_delivery_losses.clear()
        self._command_code_digests.clear()
        for handle in self._connection_expiry_handles.values():
            handle.cancel()
        self._connection_expiry_handles.clear()
        fallback_handle = self._connection_fallback_refresh_handle
        self._connection_fallback_refresh_handle = None
        if fallback_handle is not None:
            fallback_handle.cancel()
        self._connection_fallback_not_before = 0.0
        self._incoming_service_conflicts.clear()
        transport_sync_tasks = list(self._transport_sync_tasks.values())
        self._transport_sync_tasks.clear()
        for task in transport_sync_tasks:
            task.cancel()
        if transport_sync_tasks:
            await asyncio.gather(*transport_sync_tasks, return_exceptions=True)
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("home_alarm: ESPHome manager listener teardown failed", exc_info=True)
        self._unsubs.clear()

        for service in list(self._registered_services):
            if self.hass.services.has_service(INCOMING_ACTION_DOMAIN, service):
                self.hass.services.async_remove(INCOMING_ACTION_DOMAIN, service)
        self._registered_services.clear()
        self._incoming_service_owners.clear()
        self._last_command_policy_fingerprint = None
        self._delivery_health.clear()
        status_tasks = list(self._fingerprint_status_tasks.values())
        self._fingerprint_status_tasks.clear()
        status_tasks.extend(self._fingerprint_status_schedule_tasks.values())
        self._fingerprint_status_schedule_tasks.clear()
        for task in status_tasks:
            task.cancel()
        if status_tasks:
            await asyncio.gather(*status_tasks, return_exceptions=True)
        for _request_id, waiter in self._fingerprint_manifest_waiters.values():
            if not waiter.done():
                waiter.cancel()
        self._fingerprint_manifest_waiters.clear()
        self._reader_runtime.clear()
        self._fingerprint_readiness_attempted.clear()
        cleanup_tasks = list(self._retired_cleanup_tasks.values())
        self._retired_cleanup_tasks.clear()
        for task in cleanup_tasks:
            task.cancel()
        if cleanup_tasks:
            await asyncio.gather(*cleanup_tasks, return_exceptions=True)
        self._started = False

    @staticmethod
    def _runtime_observation_is_fresh(value: Any, *, max_age_seconds: int = 90) -> bool:
        try:
            observed = datetime.fromisoformat(str(value or "").replace("Z", "+00:00"))
            if observed.tzinfo is None:
                observed = observed.replace(tzinfo=timezone.utc)
            age = (datetime.now(timezone.utc) - observed).total_seconds()
            return 0 <= age <= max_age_seconds
        except (TypeError, ValueError):
            return False

    def _resolve_device_connection(
        self,
        device: dict[str, Any],
        *,
        transport: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Resolve one managed node. Only a call from the device proves it works.

        Generated firmware calls a status-only RUBISE action every minute, and
        any other trusted call from the device counts as well. Two things are
        not proof: Home Assistant entities that answer (a reboot button does),
        and RUBISE reaching the device. Both keep working on a device whose own
        calls to RUBISE fail, such as one with firmware older than 1.1.0.
        """
        role = str(device.get("role") or "unknown").strip().lower()
        managed_id = str(device.get("managed_id") or "").strip()
        runtime = dict(
            transport
            if isinstance(transport, dict)
            else (
                self._relay_runtime.get(managed_id, {})
                if role == "relay"
                else self._transport_runtime.get(managed_id, {})
            )
        )
        permission = self._esphome_ha_action_permission(device)
        probe_at = runtime.get("last_probe_at")
        probe_fresh = self._runtime_observation_is_fresh(probe_at)
        recovery_sync_fresh = self._runtime_observation_is_fresh(
            runtime.get("last_recovery_sync_at")
        )
        ingress_fresh = (
            role == "relay"
            and self._runtime_observation_is_fresh(runtime.get("last_ingress_at"))
        )
        inbound_fresh = self._runtime_observation_is_fresh(
            self._inbound_activity.get(managed_id)
        )
        observed_firmware = self._observed_firmware(device)
        firmware = firmware_status(role, observed_firmware)
        starting = time.monotonic() < float(
            getattr(self, "_connection_fallback_not_before", 0.0) or 0.0
        )

        states: list[str] = []
        for entity_id in device.get("entity_ids", []) or []:
            state = self.hass.states.get(entity_id)
            if state is not None:
                states.append(str(state.state or "unknown").strip().lower())

        status = str(runtime.get("status") or "unknown").strip().lower()
        conflicts = sorted(
            service
            for service, conflict in getattr(
                self, "_incoming_service_conflicts", {}
            ).items()
            if managed_id in {
                str(conflict.get("managed_id") or ""),
                str(conflict.get("owner_managed_id") or ""),
            }
        )
        synchronization = str(runtime.get("synchronization") or "").strip().lower()
        if conflicts:
            connection_state = "callback_conflict"
            connection_evidence = "incoming_service_collision"
        elif permission.get("allowed") is False:
            connection_state = "permission_disabled"
            connection_evidence = "ha_action_permission"
        elif permission.get("entry_state") not in {"loaded", "unknown"}:
            connection_state = "config_entry_error"
            connection_evidence = "config_entry_state"
        elif ingress_fresh:
            connection_state = "online"
            connection_evidence = "trusted_rf_ingress"
        elif probe_fresh and status == "healthy":
            connection_state = (
                "degraded"
                if synchronization == "unavailable"
                else "reconnecting"
                if synchronization == "pending"
                else "online"
            )
            connection_evidence = (
                "relay_transport_probe" if role == "relay" else "transport_probe"
            )
        elif probe_fresh and status == "application_error":
            # The application rejected the route, but the Native API request
            # and its response still prove that the physical node is online.
            connection_state = "degraded"
            connection_evidence = (
                "relay_transport_application_error"
                if role == "relay"
                else "transport_application_error"
            )
        elif inbound_fresh and status != "disconnected":
            # Handwritten YAML may have no probe. Its own calls still count.
            connection_state = "online"
            connection_evidence = "trusted_device_call"
        elif firmware == "outdated":
            connection_state = "firmware_outdated"
            connection_evidence = "firmware_version"
        elif status == "disconnected":
            connection_state = "disconnected"
            connection_evidence = "service_action_removed"
        elif recovery_sync_fresh and (
            starting
            or self._runtime_observation_is_fresh(runtime.get("sync_without_proof_since"))
        ):
            # RUBISE reached the device. Give the device time to call back.
            connection_state = "waiting"
            connection_evidence = "awaiting_transport_probe"
        elif probe_at:
            connection_state = "transport_unconfirmed"
            connection_evidence = (
                "stale_relay_transport_probe"
                if role == "relay"
                else "stale_transport_probe"
            )
        elif starting and role in ESPHOME_DEVICE_ROLES:
            # The integration has just (re)registered its incoming actions.
            # A node can be almost a full probe interval away from its next
            # call, so silence is not yet outage evidence.
            connection_state = "waiting"
            connection_evidence = "awaiting_transport_probe"
        elif states and all(state == "unavailable" for state in states):
            connection_state = "disconnected"
            connection_evidence = "unavailable_entity"
        elif recovery_sync_fresh:
            connection_state = "transport_unconfirmed"
            connection_evidence = "outgoing_only"
        elif any(state not in {"unknown", "unavailable"} for state in states):
            connection_state = "transport_unconfirmed"
            connection_evidence = "entity_only"
        else:
            # No current transport or entity evidence arrived during the full
            # startup grace period. Remaining in "waiting" forever would hide
            # a missed first connection or a silently dead callback route.
            connection_state = "transport_unconfirmed"
            connection_evidence = "no_transport_observation"

        availability = {
            "online": "available",
            "callback_conflict": "unavailable",
            "degraded": "unavailable",
            "permission_disabled": "unavailable",
            "config_entry_error": "unavailable",
            "transport_unconfirmed": "unavailable",
            "firmware_outdated": "unavailable",
            "disconnected": "unavailable",
        }.get(connection_state, "unknown")
        readiness_reason = {
            "callback_conflict": "incoming_service_collision",
            "permission_disabled": "ha_action_permission",
            "config_entry_error": "config_entry_state",
            "reconnecting": "state_synchronization_pending",
            "firmware_outdated": "firmware_outdated",
            "disconnected": "service_removed",
        }.get(connection_state)
        if connection_state == "degraded":
            readiness_reason = str(
                runtime.get("synchronization_reason")
                or runtime.get("reason")
                or "application_route_unavailable"
            )
        elif connection_state == "transport_unconfirmed":
            readiness_reason = connection_evidence
        return {
            **runtime,
            "role": role,
            "status": status,
            "reason": str(runtime.get("reason") or "not_observed"),
            "connection_state": connection_state,
            "connection_evidence": connection_evidence,
            "availability": availability,
            "connected": connection_state in {"online", "reconnecting", "degraded"},
            "ready": connection_state == "online",
            "readiness_reason": readiness_reason,
            "incoming_service_conflicts": conflicts,
            "config_entry_state": str(permission.get("entry_state") or "unknown"),
            "ha_action_permission": permission.get("status") or "unknown",
            "ha_actions_allowed": permission.get("allowed"),
            "firmware_status": firmware,
            "observed_firmware": observed_firmware,
        }

    def connection_diagnostics(self) -> dict[str, dict[str, Any]]:
        """Return the authoritative, runtime-only connection result per node."""
        devices = self.storage.get_esphome_manager().get("devices", {})
        return {
            str(managed_id): self._resolve_device_connection(device)
            for managed_id, device in devices.items()
            if isinstance(device, dict)
        }

    def _record_inbound_activity(self, managed_id: str) -> None:
        """Remember when a device last called RUBISE. In memory only."""
        if not managed_id:
            return
        was_fresh = self._runtime_observation_is_fresh(
            self._inbound_activity.get(managed_id)
        )
        self._inbound_activity[managed_id] = utcnow().isoformat(timespec="seconds")
        transport = self._transport_runtime.get(managed_id)
        if isinstance(transport, dict):
            transport.pop("sync_without_proof_since", None)
        if not was_fresh:
            self._schedule_system_health_refresh()
        self._schedule_connection_expiry_refresh(managed_id)

    def _update_firmware_issues(self) -> None:
        """Keep one Home Assistant repair notice per device that needs flashing."""
        if not self._started:
            return
        wanted: dict[str, dict[str, str]] = {}
        for device in self._enabled_devices():
            managed_id = str(device.get("managed_id") or "")
            row = self._resolve_device_connection(device)
            if row["connection_state"] != "firmware_outdated":
                continue
            wanted[f"{FIRMWARE_ISSUE_PREFIX}{managed_id}"] = {
                "device": str(
                    device.get("label") or device.get("esphome_node_name") or managed_id
                ),
            }
        self._set_firmware_issues(wanted)

    def _set_firmware_issues(self, wanted: dict[str, dict[str, str]]) -> None:
        if not wanted and not self._firmware_issue_ids:
            return
        try:
            from homeassistant.helpers import issue_registry as ir

            for issue_id in self._firmware_issue_ids - set(wanted):
                ir.async_delete_issue(self.hass, DOMAIN, issue_id)
            for issue_id, placeholders in wanted.items():
                ir.async_create_issue(
                    self.hass,
                    DOMAIN,
                    issue_id,
                    is_fixable=False,
                    severity=ir.IssueSeverity.ERROR,
                    translation_key="esphome_firmware_outdated",
                    translation_placeholders=placeholders,
                )
            self._firmware_issue_ids = set(wanted)
        except Exception:  # noqa: BLE001 - a notice never affects the alarm
            _LOGGER.warning(
                "home_alarm: could not update the ESPHome firmware notices",
                exc_info=True,
            )

    async def _on_device_registry_updated(self, event: Event) -> None:
        """A flashed device reports its new version through the device registry."""
        if self._tearing_down or not self._started:
            return
        device_id = str((getattr(event, "data", {}) or {}).get("device_id") or "")
        if not device_id or not any(
            device_id in self._registry_device_ids(device)
            for device in self._enabled_devices()
        ):
            return
        self._schedule_system_health_refresh()

    def _registry_device_ids(self, device: dict[str, Any]) -> set[str]:
        ha_device_id = str(device.get("ha_device_id") or "").strip()
        if not ha_device_id:
            return set()
        try:
            from homeassistant.helpers import device_registry as dr

            return device_registry_resolved_ids(dr.async_get(self.hass), ha_device_id) | {
                ha_device_id
            }
        except Exception:  # noqa: BLE001 - registry not ready
            return {ha_device_id}

    def _schedule_system_health_refresh(self) -> None:
        """Refresh ESPHome health and notices after connection evidence changes."""
        self._update_firmware_issues()
        registry = self.hass.data.get(DOMAIN, {}).get("system_health_registry")
        schedule = getattr(registry, "schedule_refresh", None)
        if callable(schedule):
            schedule(self.storage, provider_ids={"esphome"})

    def _start_connection_observation_window(self) -> None:
        """Delay legacy entity fallback until a full probe cycle can arrive."""
        previous = self._connection_fallback_refresh_handle
        if previous is not None:
            previous.cancel()

        delay = ESPHOME_TRANSPORT_INITIAL_OBSERVATION_GRACE_SECONDS
        self._connection_fallback_not_before = time.monotonic() + delay

        def expire() -> None:
            self._connection_fallback_refresh_handle = None
            self._connection_fallback_not_before = 0.0
            self._schedule_system_health_refresh()

        self._connection_fallback_refresh_handle = asyncio.get_running_loop().call_later(
            delay, expire
        )

    def _schedule_connection_expiry_refresh(self, managed_id: str) -> None:
        """Re-evaluate a probe after its 90-second freshness window expires."""
        key = str(managed_id or "").strip()
        if not key:
            return
        previous = self._connection_expiry_handles.pop(key, None)
        if previous is not None:
            previous.cancel()
        generation = getattr(self, "_generation", 0)

        def expire() -> None:
            self._connection_expiry_handles.pop(key, None)
            if (
                generation != getattr(self, "_generation", generation)
                or getattr(self, "_tearing_down", False)
                or not getattr(self, "_started", True)
            ):
                return
            self._schedule_system_health_refresh()
            device = self.storage.find_managed_esphome_device(key)
            if not isinstance(device, dict) or not device.get("enabled", True):
                return
            if str(device.get("role") or "") == "credential_reader":
                if "fingerprint_status_request" in (
                    (device.get("services") or {}).get("outgoing", [])
                ):
                    self._schedule_fingerprint_status_refresh(device)
                return
            self._schedule_node_recovery(device)

        self._connection_expiry_handles[key] = asyncio.get_running_loop().call_later(
            91.0, expire
        )

    def _observed_firmware(self, device: dict[str, Any]) -> dict[str, str]:
        """Read a device's firmware from Home Assistant's device registry.

        For firmware with a project, ESPHome puts the two halves of the project
        name in ``manufacturer`` and ``model``, and ``<project version>
        (ESPHome <version>)`` in ``sw_version``.
        """
        ha_device_id = str(device.get("ha_device_id") or "").strip()
        if not ha_device_id:
            return {}
        try:
            from homeassistant.helpers import device_registry as dr

            registry = dr.async_get(self.hass)
            for resolved_id in sorted(
                device_registry_resolved_ids(registry, ha_device_id) or {ha_device_id}
            ):
                entry = registry.async_get(resolved_id)
                match = _REGISTRY_FIRMWARE_RE.fullmatch(
                    str(getattr(entry, "sw_version", "") or "")
                )
                if match is None:
                    continue
                return {
                    "project_name": f"{entry.manufacturer or ''}.{entry.model or ''}"[:96],
                    "project_version": match.group("project")[:32],
                    "esphome_version": match.group("esphome")[:32],
                }
        except Exception:  # noqa: BLE001 - diagnostics must not affect runtime
            _LOGGER.debug("home_alarm: ESPHome firmware inspection failed", exc_info=True)
        return {}

    async def async_relay_diagnostics(
        self,
        *,
        expected_generator_version: str,
        artifacts: dict[str, dict[str, Any]] | None = None,
    ) -> dict[str, dict[str, Any]]:
        """Resolve safe relay firmware, permission, route, and connection evidence."""
        artifacts = artifacts if isinstance(artifacts, dict) else {}
        delivery = self.delivery_diagnostics().get("relay_transports", {})
        result: dict[str, dict[str, Any]] = {}
        devices = self.storage.get_esphome_manager().get("devices", {})
        for managed_id, device in devices.items():
            if not isinstance(device, dict) or str(device.get("role") or "") != "relay":
                continue
            row = dict(delivery.get(managed_id, {}))
            artifact = dict(artifacts.get(managed_id, {}))
            connection = self._resolve_device_connection(device, transport=row)

            node = str(device.get("esphome_node_name") or "").strip()
            row.update({
                "status": str(row.get("status") or "unknown"),
                "reason": str(row.get("reason") or "not_observed"),
                **connection,
                "action_registered": bool(
                    node
                    and f"{node}_rf_sensor_event" in self._registered_services
                    and self.hass.services.has_service(
                        INCOMING_ACTION_DOMAIN, f"{node}_rf_sensor_event"
                    )
                ),
                "expected_project_name": RELAY_PROJECT_NAME,
                "expected_project_version": expected_generator_version,
                "artifact": artifact,
            })
            result[str(managed_id)] = row
        return result

    def delivery_diagnostics(self) -> dict[str, Any]:
        """Return safe availability/rate-limit state without device payloads."""
        return {
            "services": {
                service: {
                    "available": bool(row.get("available", False)),
                    "consecutive_failures": int(row.get("consecutive_failures", 0)),
                    "suppressed_errors": int(row.get("suppressed_errors", 0)),
                    "last_success_at": row.get("last_success_at"),
                    "last_failure_at": row.get("last_failure_at"),
                    "last_error_type": row.get("last_error_type"),
                    "last_error_reason": row.get("last_error_reason"),
                    "retry_in_seconds": max(
                        0,
                        round(float(row.get("retry_after_monotonic", 0.0) or 0.0) - time.monotonic()),
                    ),
                }
                for service, row in self._delivery_health.items()
            },
            "active_listeners": len(self._unsubs),
            "registered_incoming_services": len(self._registered_services),
            "recoveries": {
                node: {
                    "scheduled": node in self._recovery_tasks,
                    "attempts": int(row.get("attempts", 0)),
                    "last_attempt_at": row.get("last_attempt_at"),
                    "last_recovered_at": row.get("last_recovered_at"),
                    "supervisor_errors": int(row.get("supervisor_errors", 0)),
                    "last_supervisor_error_at": row.get("last_supervisor_error_at"),
                    "last_supervisor_error_type": row.get("last_supervisor_error_type"),
                    "supervisor_start_failures": int(
                        row.get("supervisor_start_failures", 0)
                    ),
                    "last_supervisor_start_failure_at": row.get(
                        "last_supervisor_start_failure_at"
                    ),
                    "supervisor_start_fallbacks": int(
                        row.get("supervisor_start_fallbacks", 0)
                    ),
                    "last_observed_at": row.get("last_observed_at"),
                    "last_observed_source": row.get("last_observed_source"),
                }
                for node, row in self._recovery_state.items()
            },
            "relay_transports": {
                managed_id: {
                    "status": str(row.get("status") or "unknown"),
                    "reason": str(row.get("reason") or "unknown"),
                    "last_probe_at": row.get("last_probe_at"),
                    "last_success_at": row.get("last_success_at"),
                    "received_count": int(row.get("received_count", 0) or 0),
                    "accepted_count": int(row.get("accepted_count", 0) or 0),
                    "rejected_count": int(row.get("rejected_count", 0) or 0),
                    "last_received_at": row.get("last_received_at"),
                    "last_ingress_at": row.get("last_ingress_at"),
                    "last_ingress_result": str(
                        row.get("last_ingress_result") or "not_observed"
                    ),
                    "last_rejection_reason": str(
                        row.get("last_rejection_reason") or ""
                    ),
                }
                for managed_id, row in self._relay_runtime.items()
            },
            "device_transports": {
                managed_id: {
                    "status": str(row.get("status") or "unknown"),
                    "reason": str(row.get("reason") or "unknown"),
                    "role": str(row.get("role") or "unknown"),
                    "last_probe_at": row.get("last_probe_at"),
                    "last_success_at": row.get("last_success_at"),
                    "boot_announcement": str(
                        row.get("boot_announcement") or "pending"
                    ),
                    "synchronization": str(
                        row.get("synchronization") or "unknown"
                    ),
                    "synchronization_reason": str(
                        row.get("synchronization_reason") or "unknown"
                    ),
                    "recovery_level": int(row.get("recovery_level", 0) or 0),
                    "pending_reboot_reason": str(
                        row.get("pending_reboot_reason") or ""
                    ),
                }
                for managed_id, row in self._transport_runtime.items()
            },
        }

    def reader_diagnostics(self) -> dict[str, dict[str, Any]]:
        """Return runtime-only reader observations without credential values."""
        result: dict[str, dict[str, Any]] = {}
        for managed_id, row in self._reader_runtime.items():
            safe = dict(row)
            safe.pop("pending_scan", None)
            safe["fingerprint_readiness"] = self.fingerprint_runtime_contract(managed_id)
            result[managed_id] = safe
        return result

    @staticmethod
    def _fingerprint_manifest_from_payload(payload: dict[str, Any]) -> dict[str, Any] | None:
        """Validate a live fingerprint firmware capability announcement."""
        if "fingerprint_manifest_version" not in payload:
            return None
        try:
            manifest_version = int(payload.get("fingerprint_manifest_version"))
            native_stage = normalize_fingerprint_native_stage(
                payload.get("fingerprint_native_stage")
            )
            protocol_version = int(payload.get("fingerprint_protocol_version") or 0)
            component_protocol_version = int(
                payload.get("fingerprint_component_protocol_version") or 0
            )
            contract_revision = int(
                payload.get("fingerprint_contract_revision") or 0
            )
            sequence = max(
                0, int(payload.get("fingerprint_manifest_sequence") or 0)
            )
        except (TypeError, ValueError):
            return {
                "valid": False,
                "reason": "fingerprint_firmware_manifest_malformed",
            }
        method = str(payload.get("fingerprint_security_method") or "").strip().lower()
        if manifest_version != FINGERPRINT_FIRMWARE_MANIFEST_VERSION:
            return {
                "valid": False,
                "reason": "fingerprint_firmware_manifest_incompatible",
                "manifest_version": manifest_version,
            }
        if method not in FINGERPRINT_SECURITY_METHODS:
            return {
                "valid": False,
                "reason": "fingerprint_security_method_incompatible",
                "manifest_version": manifest_version,
            }
        operations = {
            value.strip().lower()
            for value in str(payload.get("fingerprint_operations") or "").split(",")
            if value.strip()
        }
        grow_status = str(
            payload.get("fingerprint_grow_status") or "unknown"
        ).strip().lower()
        expected_release = fingerprint_release_metadata(
            method, native_stage=native_stage
        )
        valid = protocol_version == FINGERPRINT_FIRMWARE_PROTOCOL_VERSION
        reason = (
            None if valid else "unsupported_fingerprint_firmware_protocol"
        )
        if (
            valid
            and contract_revision != FINGERPRINT_GENERATED_CONTRACT_REVISION
        ):
            valid = False
            reason = "fingerprint_firmware_contract_update_required"
        if (
            valid
            and component_protocol_version
            != int(expected_release.get("component_protocol_version") or 0)
        ):
            valid = False
            reason = "unsupported_fingerprint_component_protocol"
        return {
            "valid": valid,
            "reason": reason,
            "manifest_version": manifest_version,
            "security_method": method,
            "native_stage": native_stage,
            "component_kind": str(payload.get("fingerprint_component_kind") or "")[:24],
            "component_version": str(payload.get("fingerprint_component_version") or "")[:32],
            "protocol_version": protocol_version,
            "contract_revision": contract_revision,
            "component_protocol_version": component_protocol_version,
            "release_tag": str(payload.get("fingerprint_release_tag") or "")[:64],
            "release_commit": str(payload.get("fingerprint_release_commit") or "")[:64],
            "operations": sorted(operations),
            "inventory_capability": str(
                payload.get("fingerprint_inventory_capability") or ""
            )[:32],
            "enrollment_capability": str(
                payload.get("fingerprint_enrollment_capability") or ""
            )[:32],
            "grow_status": grow_status,
            "failure_reason": str(payload.get("fingerprint_failure_reason") or "")[:96],
            "security_state": str(payload.get("fingerprint_security_state") or "")[:48],
            "boot_session": str(payload.get("fingerprint_boot_session") or "")[:96],
            "sequence": sequence,
            "request_id": str(payload.get("request_id") or "")[:128],
            "observed_at": utcnow().isoformat(timespec="seconds"),
        }

    def _esphome_ha_action_permission(self, device: dict) -> dict[str, Any]:
        """Inspect one owning ESPHome entry without changing its permissions."""
        result: dict[str, Any] = {
            "status": "unknown",
            "allowed": None,
            "entry_state": "unknown",
        }
        ha_device_id = str(device.get("ha_device_id") or "").strip()
        if not ha_device_id:
            return result
        try:
            from homeassistant.helpers import device_registry as dr

            device_registry = dr.async_get(self.hass)
            resolved_ids = device_registry_resolved_ids(
                device_registry, ha_device_id
            ) or {ha_device_id}
            ha_devices = [
                device_registry.async_get(resolved_id)
                for resolved_id in resolved_ids
            ]
            ha_devices = [item for item in ha_devices if item is not None]
            if not ha_devices:
                result["status"] = "device_missing"
                return result
            entries_by_id = {}
            for ha_device in ha_devices:
                for entry_id in device_config_entry_ids(ha_device):
                    entry = self.hass.config_entries.async_get_entry(entry_id)
                    if entry is not None and str(getattr(entry, "domain", "")) == ESPHOME_DOMAIN:
                        entries_by_id[str(getattr(entry, "entry_id", entry_id))] = entry
            entries = list(entries_by_id.values())
            if not entries:
                result["status"] = "entry_missing"
                return result
            if len(entries) != 1:
                result.update({
                    "status": "entry_ambiguous",
                    "entry_state": "ambiguous",
                    "entry_count": len(entries),
                })
                return result
            entry = entries[0]
            state = getattr(getattr(entry, "state", None), "value", getattr(entry, "state", None))
            options = getattr(entry, "options", None)
            options = options if hasattr(options, "get") else {}
            try:
                from homeassistant.components.esphome.const import (
                    CONF_ALLOW_SERVICE_CALLS,
                    DEFAULT_ALLOW_SERVICE_CALLS,
                )
            except (ImportError, AttributeError):
                CONF_ALLOW_SERVICE_CALLS = "allow_service_calls"
                DEFAULT_ALLOW_SERVICE_CALLS = False
            allowed = bool(
                options.get(CONF_ALLOW_SERVICE_CALLS, DEFAULT_ALLOW_SERVICE_CALLS)
            )
            result.update({
                "status": "enabled" if allowed else "disabled",
                "allowed": allowed,
                "entry_state": str(state or "unknown").strip().lower(),
                "entry_id": str(getattr(entry, "entry_id", "") or ""),
            })
        except Exception:  # noqa: BLE001 - compatibility diagnostics are best effort
            _LOGGER.debug("home_alarm: ESPHome action permission inspection failed", exc_info=True)
        return result

    def fingerprint_runtime_contract(
        self,
        managed_device_id: str,
        *,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Return safe live readiness without treating stored config as runtime truth."""
        managed_id = str(managed_device_id or "").strip()
        device = self.storage.find_managed_esphome_device(managed_id)
        expected_owner = str(owner_incarnation_id or "").strip()
        current_owner = str((device or {}).get("owner_incarnation_id") or "").strip()
        if expected_owner and not hmac.compare_digest(expected_owner, current_owner):
            return {
                "online": False,
                "ready": False,
                "reason": "fingerprint_reader_incarnation_stale",
            }
        runtime = self._reader_runtime.get(managed_id, {})
        manifest = runtime.get("fingerprint_firmware")
        permission_getter = getattr(self, "_fingerprint_ha_action_permission", None)
        permission = (
            permission_getter(device or {})
            if callable(permission_getter)
            else {"status": "unknown", "allowed": None, "entry_state": "unknown"}
        )
        if not isinstance(device, dict) or not device.get("enabled", True):
            return {"online": False, "ready": False, "reason": "fingerprint_reader_offline"}
        enroll_available = self.managed_device_service_available(
            managed_id, "fingerprint_enroll"
        )
        module_control_available = self.managed_device_service_available(
            managed_id, "fingerprint_module_control"
        )
        status_request_available = self.managed_device_service_available(
            managed_id, "fingerprint_status_request"
        )
        result_callback_service = (
            f"{str(device.get('esphome_node_name') or '').strip()}_fingerprint_module_result"
            if isinstance(device, dict)
            else ""
        )
        result_callback_available = bool(
            result_callback_service
            and result_callback_service in self._registered_services
            and self.hass.services.has_service(
                INCOMING_ACTION_DOMAIN, result_callback_service
            )
        )
        api_observed_at = str(runtime.get("last_activity_at") or "").strip()
        manifest_observed_at = str(
            ((manifest or {}).get("observed_at") if isinstance(manifest, dict) else "")
            or ""
        ).strip()
        manifest_fresh = False
        if manifest_observed_at:
            try:
                parsed = datetime.fromisoformat(
                    manifest_observed_at.replace("Z", "+00:00")
                )
                if parsed.tzinfo is None:
                    parsed = parsed.replace(tzinfo=timezone.utc)
                manifest_fresh = (utcnow() - parsed).total_seconds() <= 90
            except (TypeError, ValueError):
                manifest_fresh = False
        api_connected = bool(
            permission.get("entry_state") == "loaded"
            and self.managed_device_service_available(
                managed_id, "fingerprint_status_request"
            )
        )
        # General reader activity is diagnostic only. It must never prove the
        # firmware handshake or make biometric enrollment ready.
        online = api_connected or manifest_fresh
        result = {
            "online": online,
            "api_connected": api_connected,
            "enroll_action_available": enroll_available,
            "module_control_available": module_control_available,
            "status_request_available": status_request_available,
            "module_result_callback_available": result_callback_available,
            "manifest": dict(manifest) if isinstance(manifest, dict) else None,
            "ha_action_permission": permission,
            "api_last_activity_at": api_observed_at or None,
            "last_manifest_at": manifest_observed_at or None,
            "manifest_observed": bool(manifest_observed_at),
            "manifest_fresh": manifest_fresh,
            # Preserve the result of the most recent correlated status request.
            # Callers commonly refresh and then obtain the contract again while
            # performing detection or a confirmed module operation.  Dropping
            # this bit on the second lookup made current enhanced firmware look
            # unsupported even though the just-completed request succeeded.
            "fresh_manifest": bool(
                manifest_fresh and runtime.get("status_request_state") == "received"
            ),
            "status_request_state": runtime.get("status_request_state"),
            "ready": False,
            "reader_ref": {
                "reader_id": str(
                    (
                        getattr(
                            self.storage,
                            "find_credential_reader_by_source",
                            lambda *_args, **_kwargs: None,
                        )(
                            "esphome",
                            "device_id",
                            managed_id,
                            owner_incarnation_id=current_owner,
                        ) or {}
                    ).get("reader_id") or ""
                ),
                "managed_device_id": managed_id,
                "owner_incarnation_id": current_owner,
                "ha_device_id": str(device.get("ha_device_id") or ""),
                "node": str(device.get("esphome_node_name") or ""),
                "node_name": str(device.get("esphome_node_name") or ""),
            },
        }
        expected = device.get("capabilities") or {}
        expected_method = str(
            expected.get("expected_fingerprint_security_method") or ""
        ).strip().lower()
        expected_stage = normalize_fingerprint_native_stage(
            expected.get("expected_fingerprint_native_stage")
        )
        manifest_identity_mismatch = bool(
            isinstance(manifest, dict)
            and any(
                str(manifest.get(field) or "").strip()
                and str(manifest.get(field) or "").strip()
                != str(device.get(device_field) or "").strip()
                for field, device_field in (
                    ("owner_incarnation_id", "owner_incarnation_id"),
                    ("ha_device_id", "ha_device_id"),
                    ("node", "esphome_node_name"),
                )
            )
        )
        result["desired_method"] = expected_method or None
        result["expected_firmware"] = (
            fingerprint_release_metadata(expected_method, native_stage=expected_stage)
            if expected_method in FINGERPRINT_SECURITY_METHODS
            else None
        )
        result["observed_firmware"] = (
            dict(manifest) if isinstance(manifest, dict) else None
        )
        result["grow_status"] = (
            str((manifest or {}).get("grow_status") or "unknown")
            if isinstance(manifest, dict)
            else "unknown"
        )
        result["module_security_state"] = (
            str((manifest or {}).get("security_state") or "") or None
            if isinstance(manifest, dict)
            else None
        )
        protection_reader = None
        protection = None
        protection_lookup = getattr(
            self.storage, "fingerprint_module_protection_for_device", None
        )
        if callable(protection_lookup):
            protection_reader, protection = protection_lookup(managed_id)
        protection = protection if isinstance(protection, dict) else {}
        protection_state = str(protection.get("state") or "").strip().lower()
        result["protection_state"] = protection_state or None
        # These are safe machine-readable diagnostics. They identify the last
        # persisted hardware step without exposing a password, address, or
        # recovery candidate to the frontend.
        result["protection_failure_reason"] = (
            str(protection.get("failure_reason") or "").strip() or None
        )
        result["provisioning_state"] = (
            str(protection.get("provisioning_state") or "").strip() or None
        )
        reconciliation = (
            protection.get("last_reconciliation")
            if isinstance(protection.get("last_reconciliation"), dict)
            else {}
        )
        reconciliation_inventory = (
            reconciliation.get("inventory")
            if isinstance(reconciliation.get("inventory"), dict)
            else {}
        )
        result["last_reconciliation"] = {
            "classification": str(reconciliation.get("classification") or "unknown"),
            "recommended_action": str(
                reconciliation.get("recommended_action") or "none"
            ),
            "automatic": bool(reconciliation.get("automatic", False)),
            "operation_stage": reconciliation.get("operation_stage"),
            "inventory": {
                "count": reconciliation_inventory.get("count"),
                "capacity": reconciliation_inventory.get("capacity"),
                "digest": reconciliation_inventory.get("digest"),
            },
            "reason": reconciliation.get("reason"),
            "updated_at": reconciliation.get("updated_at"),
        }
        credential_manager = (getattr(self.hass, "data", None) or {}).get(DOMAIN, {}).get(
            "credential_manager"
        )
        consistency_getter = getattr(
            credential_manager, "fingerprint_binding_consistency", None
        )
        reconnect_getter = getattr(credential_manager, "fingerprint_reconnect_diagnostics", None)
        result["reconnect"] = reconnect_getter(managed_id) if callable(reconnect_getter) else {}
        binding_consistency = (
            consistency_getter(managed_id, protection)
            if callable(consistency_getter)
            else {"consistent": True, "active_count": 0, "mismatched_count": 0}
        )
        result["binding_consistency"] = {
            "consistent": bool(binding_consistency.get("consistent", True)),
            "active_count": int(binding_consistency.get("active_count") or 0),
            "mismatched_count": int(
                binding_consistency.get("mismatched_count") or 0
            ),
        }
        if not expected_method:
            result["reason"] = "fingerprint_security_method_needs_review"
        elif permission.get("allowed") is False:
            result["reason"] = "fingerprint_home_assistant_actions_disabled"
        elif permission.get("entry_state") != "loaded":
            result["reason"] = "fingerprint_esphome_entry_unavailable"
        elif not result["online"]:
            result["reason"] = "fingerprint_reader_offline"
        elif permission.get("allowed") is not True:
            result["reason"] = "fingerprint_home_assistant_actions_unknown"
        elif not isinstance(manifest, dict):
            result["reason"] = "fingerprint_firmware_manifest_unavailable"
        elif manifest_identity_mismatch:
            result["reason"] = "fingerprint_firmware_manifest_stale"
        elif not manifest.get("valid"):
            result["reason"] = manifest.get("reason") or "fingerprint_firmware_manifest_incompatible"
        elif expected_method and manifest.get("security_method") != expected_method:
            result["reason"] = "fingerprint_firmware_method_mismatch"
        elif uses_enhanced_fingerprint_component(
            str(manifest.get("security_method") or "")
        ) and not fingerprint_release_matches(
            manifest, result["expected_firmware"]
        ):
            result["reason"] = "fingerprint_firmware_release_mismatch"
        elif (
            expected_method == "native_two_flash"
            and int(manifest.get("native_stage") or 1) != expected_stage
        ):
            result["reason"] = "fingerprint_firmware_stage_mismatch"
        elif manifest.get("grow_status") != "ready":
            startup_failure = str(manifest.get("failure_reason") or "").strip()
            if startup_failure == "factory_authenticated":
                # v2.1 firmware used protection completion as its Grow status.
                # The explicit factory-authenticated result still proves UART,
                # parameters, and inventory, so preserve compatibility without
                # allowing enrollment before server-side protection completes.
                result["grow_status"] = "ready"
                result["reason"] = "fingerprint_module_provisioning_required"
            elif (
                uses_enhanced_fingerprint_component(
                    str(manifest.get("security_method") or "")
                )
                and startup_failure in {
                    "security_tuple_no_response",
                    "wrong_password",
                    "security_command_rejected",
                    "unverified",
                }
            ):
                result["reason"] = "fingerprint_module_verification_unavailable"
            else:
                result["reason"] = "fingerprint_grow_initialization_failed"
        elif (
            uses_enhanced_fingerprint_component(
                str(manifest.get("security_method") or "")
            )
            and not result_callback_available
        ):
            # A protected operation must have its correlated RUBISE-owned return
            # path before module readiness can be evaluated or mutated.
            result["reason"] = "fingerprint_module_result_callback_unavailable"
        elif (
            uses_enhanced_fingerprint_component(
                str(manifest.get("security_method") or "")
            )
            and (
                protection.get("enabled") is not True
                or protection_state != "protected_verified"
            )
        ):
            result["reason"] = {
                "replacement_suspected": "fingerprint_module_replacement_suspected",
                "inventory_mismatch": "fingerprint_module_inventory_mismatch",
                "recovery_required": "fingerprint_module_recovery_required",
                "verification_unavailable": "fingerprint_module_verification_unavailable",
            }.get(protection_state, "fingerprint_module_provisioning_required")
        elif manifest.get("security_method") == "native_two_flash" and int(manifest.get("native_stage") or 1) != 2:
            result["reason"] = "fingerprint_native_stage_two_required"
        elif "enroll" not in set(manifest.get("operations") or []):
            result["reason"] = "fingerprint_enrollment_not_supported"
        elif not enroll_available:
            result["reason"] = "fingerprint_enroll_action_registration_pending"
        elif (
            uses_enhanced_fingerprint_component(
                str(manifest.get("security_method") or "")
            )
            and (
                "module_control" not in set(manifest.get("operations") or [])
                or not module_control_available
            )
        ):
            result["reason"] = "fingerprint_module_control_registration_pending"
        elif not result["binding_consistency"]["consistent"]:
            result["reason"] = "fingerprint_binding_generation_mismatch"
        else:
            verified_getter = getattr(
                credential_manager,
                "fingerprint_module_verified_for_manifest",
                None,
            )
            if (
                uses_enhanced_fingerprint_component(
                    str(manifest.get("security_method") or "")
                )
                and not (
                    callable(verified_getter)
                    and verified_getter(managed_id, manifest)
                )
            ):
                result.update({
                    "firmware_ready": True,
                    "reason": "fingerprint_module_verification_required",
                })
            else:
                result.update({"firmware_ready": True, "ready": True, "reason": None})
        if result.get("ready") is True and uses_enhanced_fingerprint_component(
            str((manifest or {}).get("security_method") or "")
        ):
            expected_inventory = (
                protection.get("expected_inventory")
                if isinstance(protection.get("expected_inventory"), dict)
                else {}
            )
            result["protection_failure_reason"] = None
            result["last_reconciliation"] = {
                "classification": "ready",
                "recommended_action": "none",
                "automatic": bool(reconciliation.get("automatic", True)),
                "operation_stage": (
                    str(protection.get("provisioning_state") or "protected_ready")
                ),
                "inventory": {
                    "count": int(expected_inventory.get("count") or 0),
                    "capacity": int(expected_inventory.get("capacity") or 0),
                    "digest": str(expected_inventory.get("digest") or "") or None,
                },
                "reason": None,
                "updated_at": (
                    protection.get("last_verified_at")
                    or reconciliation.get("updated_at")
                ),
            }
        return result

    def _fingerprint_ha_action_permission(self, device: dict) -> dict[str, Any]:
        """Backward-compatible fingerprint wrapper for the shared check."""
        return self._esphome_ha_action_permission(device)

    async def async_refresh_fingerprint_runtime(
        self,
        managed_device_id: str,
        *,
        owner_incarnation_id: str | None = None,
        timeout: float = 5.0,
    ) -> dict[str, Any]:
        """Request a fresh exact-incarnation manifest with bounded retries."""
        managed_id = str(managed_device_id or "").strip()
        device = self.storage.find_managed_esphome_device(managed_id)
        expected_owner = str(owner_incarnation_id or "").strip()
        current_owner = str((device or {}).get("owner_incarnation_id") or "").strip()
        if expected_owner and not hmac.compare_digest(expected_owner, current_owner):
            return self.fingerprint_runtime_contract(
                managed_id, owner_incarnation_id=expected_owner
            )
        task_key = f"{managed_id}:{current_owner}"
        existing = self._fingerprint_status_tasks.get(task_key)
        if existing and not existing.done():
            return await asyncio.shield(existing)

        async def request_status() -> dict[str, Any]:
            device = self.storage.find_managed_esphome_device(managed_id)
            if not isinstance(device, dict) or not device.get("enabled", True):
                return self.fingerprint_runtime_contract(managed_id)
            if str(device.get("owner_incarnation_id") or "") != current_owner:
                return {
                    "online": False,
                    "ready": False,
                    "fresh_manifest": False,
                    "reason": "fingerprint_reader_incarnation_stale",
                }
            permission = self._fingerprint_ha_action_permission(device)
            runtime = self._reader_runtime.setdefault(managed_id, {})
            runtime["ha_action_permission"] = permission
            if (
                permission.get("allowed") is not True
                or permission.get("entry_state") != "loaded"
            ):
                return self.fingerprint_runtime_contract(managed_id)
            if not self.managed_device_service_available(
                managed_id, "fingerprint_status_request"
            ):
                current = self.fingerprint_runtime_contract(managed_id)
                current["ready"] = False
                api_at = str(runtime.get("last_activity_at") or "")
                if api_at:
                    try:
                        observed = datetime.fromisoformat(api_at.replace("Z", "+00:00"))
                        if observed.tzinfo is None:
                            observed = observed.replace(tzinfo=timezone.utc)
                        if (utcnow() - observed).total_seconds() <= 30:
                            runtime["status_request_state"] = "registration_pending"
                            current["reason"] = (
                                "fingerprint_status_request_registration_pending"
                            )
                            return current
                    except (TypeError, ValueError):
                        pass
                runtime["status_request_state"] = "firmware_update_required"
                current["reason"] = "fingerprint_firmware_update_required"
                return current
            response_received = False
            waiter_key = task_key
            for attempt in range(3):
                if attempt:
                    await asyncio.sleep(float(attempt))
                latest = self.storage.find_managed_esphome_device(managed_id)
                if str((latest or {}).get("owner_incarnation_id") or "") != current_owner:
                    runtime["status_request_state"] = "incarnation_stale"
                    break
                request_id = uuid.uuid4().hex
                loop = asyncio.get_running_loop()
                waiter: asyncio.Future[dict[str, Any]] = loop.create_future()
                self._fingerprint_manifest_waiters[waiter_key] = (request_id, waiter)
                runtime.update({
                    "status_request_state": "waiting",
                    "status_request_attempt": attempt + 1,
                    "last_status_request_at": utcnow().isoformat(timespec="seconds"),
                })
                sent = await self.async_call_managed_device_service(
                    managed_id,
                    "fingerprint_status_request",
                    {"request_id": request_id},
                )
                if not sent:
                    self._fingerprint_manifest_waiters.pop(waiter_key, None)
                    runtime["status_request_state"] = "action_unavailable"
                    continue
                try:
                    await asyncio.wait_for(
                        asyncio.shield(waiter), timeout=max(1.0, timeout)
                    )
                    runtime["status_request_state"] = "received"
                    response_received = True
                    break
                except asyncio.TimeoutError:
                    runtime["status_request_state"] = "timed_out"
                finally:
                    current_waiter = self._fingerprint_manifest_waiters.get(waiter_key)
                    if current_waiter and current_waiter[0] == request_id:
                        self._fingerprint_manifest_waiters.pop(waiter_key, None)
            result = self.fingerprint_runtime_contract(managed_id)
            result["fresh_manifest"] = response_received
            if not response_received:
                # A previously cached manifest must never turn a failed fresh
                # handshake into enrollment authority.
                result.update({
                    "ready": False,
                    "reason": "fingerprint_firmware_manifest_timeout",
                })
            return result

        task = asyncio.create_task(request_status())
        self._fingerprint_status_tasks[task_key] = task
        try:
            return await asyncio.shield(task)
        finally:
            if self._fingerprint_status_tasks.get(task_key) is task:
                self._fingerprint_status_tasks.pop(task_key, None)

    def _schedule_fingerprint_status_refresh(self, device: dict) -> None:
        managed_id = str(device.get("managed_id") or "").strip()
        if (
            not managed_id
            or managed_id in self._fingerprint_status_tasks
            or managed_id in self._fingerprint_status_schedule_tasks
        ):
            return

        async def delayed_refresh() -> dict[str, Any]:
            await asyncio.sleep(1.5)
            if not self._may_have_fingerprint_reader(device):
                return {}
            transport = self._transport_runtime.setdefault(managed_id, {})
            boot_id = transport.get("boot_id")
            state_key = "synchronization" if device.get("role") == "credential_reader" else "fingerprint_synchronization"
            transport[state_key] = "pending"
            try:
                result = await self.async_refresh_fingerprint_runtime(managed_id)
            except Exception:
                transport[state_key] = "unavailable"
                raise
            transport[state_key] = "ready" if boot_id == transport.get("boot_id") and result.get("fresh_manifest") else "unavailable"
            return result

        task = asyncio.create_task(delayed_refresh())
        self._fingerprint_status_schedule_tasks[managed_id] = task

        def retire(done: asyncio.Task[Any]) -> None:
            if self._fingerprint_status_schedule_tasks.get(managed_id) is done:
                self._fingerprint_status_schedule_tasks.pop(managed_id, None)
            if not done.cancelled() and done.exception() is not None:
                _LOGGER.debug(
                    "home_alarm: fingerprint status refresh failed managed_id=%s error=%s",
                    managed_id,
                    type(done.exception()).__name__,
                )

        task.add_done_callback(retire)

    def _emit_delivery_health_event(
        self,
        device: dict,
        key: str,
        *,
        available: bool,
        reason: str,
    ) -> None:
        """Publish a safe, non-authoritative connectivity observation.

        Health reporting is deliberately best effort. It must never delay or
        fail an alarm delivery, but consumers should not have to wait for an
        hourly refresh to learn that a managed security endpoint degraded or
        recovered.
        """
        bus = getattr(self.hass, "bus", None)
        fire = getattr(bus, "async_fire", None)
        if not callable(fire):
            return
        try:
            fire(
                "home_alarm_esphome_delivery_health",
                {
                    "managed_id": self._recovery_key(device),
                    "node": str(device.get("esphome_node_name") or ""),
                    "service_key": str(key or ""),
                    "available": bool(available),
                    "reason": str(reason or "unknown")[:64],
                    "ts": utcnow().isoformat(timespec="seconds"),
                },
            )
        except Exception:  # noqa: BLE001 - optional observer must be isolated
            _LOGGER.debug(
                "home_alarm: ESPHome health observation publication failed",
                exc_info=True,
            )

    def _observe_node_connected(self, device: dict, *, source: str) -> bool:
        """Record authenticated inbound activity and reopen outbound probes.

        An inbound status does not prove every outbound action is callable, so
        failed service rows remain degraded. Clearing only their retry gate
        lets the next real delivery test them immediately.
        """
        key = self._recovery_key(device)
        if not key:
            return False
        recovered = False
        try:
            state = self._recovery_state.setdefault(key, {})
            state["last_observed_at"] = utcnow().isoformat(timespec="seconds")
            state["last_observed_source"] = str(source or "incoming")[:64]
            node_prefix = f"{str(device.get('esphome_node_name') or '').strip()}_"
            if node_prefix != "_":
                for service, health in self._delivery_health.items():
                    if service.startswith(node_prefix) and not health.get("available", True):
                        recovered = recovered or bool(health.get("retry_after_monotonic", 0.0))
                        health["retry_after_monotonic"] = 0.0
            if recovered:
                self._fingerprint_readiness_attempted.discard(key)
        except Exception:  # noqa: BLE001 - observation cannot reject an intent
            _LOGGER.debug(
                "home_alarm: ESPHome inbound recovery observation failed",
                exc_info=True,
            )
        return recovered

    def _schedule_fingerprint_readiness(
        self,
        device: dict,
        *,
        genuine_reconnect: bool = False,
    ) -> None:
        """Schedule one enhanced-module operation per setup or reconnect edge."""
        managed_id = str(device.get("managed_id") or "").strip()
        runtime_contract = self.fingerprint_runtime_contract(managed_id)
        manifest = runtime_contract.get("manifest") or {}
        attempted = self._fingerprint_readiness_attempted
        if (
            not managed_id
            or not uses_enhanced_fingerprint_component(
                str(manifest.get("security_method") or "")
            )
            or not runtime_contract.get("module_control_available")
            or runtime_contract.get("status_request_available") is False
            or runtime_contract.get("enroll_action_available") is False
            or (
                runtime_contract.get("ha_action_permission")
                and runtime_contract["ha_action_permission"].get("allowed") is not True
            )
            or runtime_contract.get("online") is False
            or runtime_contract.get("reason") == "fingerprint_reader_offline"
            or managed_id in attempted
        ):
            if (
                runtime_contract.get("ha_action_permission")
                and runtime_contract["ha_action_permission"].get("allowed") is not True
            ):
                attempted.discard(managed_id)
            if (
                managed_id
                and manifest
                and runtime_contract.get("online") is not False
                and not uses_enhanced_fingerprint_component(
                    str(manifest.get("security_method") or "")
                )
            ):
                # Stock firmware has no readiness check, but a deletion may be
                # waiting for this reader.
                finish = getattr(
                    self.hass.data.get(DOMAIN, {}).get("credential_manager"),
                    "schedule_pending_fingerprint_slots", None,
                )
                if callable(finish):
                    finish(managed_id)
            return
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        scheduler = getattr(manager, "schedule_fingerprint_module_readiness", None)
        if not callable(scheduler):
            return
        attempted.add(managed_id)
        scheduler(managed_id, reconnect=True)
        # CredentialManager owns the bounded retry budget. A heartbeat is not
        # a new recovery episode; only a boot or connection edge reopens it.

    def _managed_service_bindings(
        self, service: str
    ) -> list[tuple[dict[str, Any], str, str]]:
        """Resolve a service name to current device, key, and direction."""
        matches: list[tuple[dict[str, Any], str, str]] = []
        for device in self._enabled_devices():
            node = str(device.get("esphome_node_name") or "").strip()
            prefix = f"{node}_"
            if not node or not service.startswith(prefix):
                continue
            key = service[len(prefix):]
            saved = (
                device.get("services")
                if isinstance(device.get("services"), dict)
                else {}
            )
            profile = service_profile_for_device(
                str(device.get("role") or ""),
                device.get("capabilities")
                if isinstance(device.get("capabilities"), dict)
                else None,
            )
            for direction in ("incoming", "outgoing"):
                declared = set(saved.get(direction, []) or []) | set(
                    profile.get(direction, []) or []
                )
                if key in declared:
                    matches.append((device, key, direction))
        return matches

    def _device_offers_action(self, device: dict[str, Any], key: str) -> bool:
        node = str(device.get("esphome_node_name") or "").strip()
        return self.hass.services.has_service(ESPHOME_DOMAIN, f"{node}_{key}")

    def _may_have_fingerprint_reader(self, device: dict[str, Any]) -> bool:
        """False only for a device that neither offers nor is expected to have one.

        A device added through discovery has no list of inputs, so its declared
        actions still name the fingerprint ones.
        """
        inputs = (device.get("capabilities") or {}).get("credential_inputs") or []
        return "fingerprint" in inputs or self._device_offers_action(
            device, "fingerprint_status_request"
        )

    @staticmethod
    def _critical_outgoing_keys(device: dict[str, Any]) -> set[str]:
        return {
            "alarm_panel": {
                "alarm_state_update", "command_result", "command_policy_update"
            },
            "state_checker": {"alarm_state_update"},
            "credential_reader": {"reader_feedback"},
            "relay": set(),
        }.get(str(device.get("role") or ""), set())

    def _record_service_removed(
        self, device: dict[str, Any], key: str
    ) -> None:
        """Record an immediate, payload-free action disappearance."""
        node = str(device.get("esphome_node_name") or "").strip()
        service = f"{node}_{key}"
        now = utcnow().isoformat(timespec="seconds")
        health = self._delivery_health.setdefault(service, {})
        was_available = bool(health.get("available", True))
        health.update({
            "available": False,
            "last_failure_at": now,
            "last_error_type": "ServiceRemoved",
            "last_error_reason": "service_removed",
            "last_error_message": "service_removed",
            "retry_after_monotonic": 0.0,
        })
        health["consecutive_failures"] = int(
            health.get("consecutive_failures", 0) or 0
        ) + 1
        managed_id = self._recovery_key(device)
        if key in self._critical_outgoing_keys(device):
            runtime_store = (
                self._relay_runtime
                if str(device.get("role") or "") == "relay"
                else self._transport_runtime
            )
            runtime = runtime_store.setdefault(managed_id, {})
            runtime.update({
                "status": "disconnected",
                "reason": "service_removed",
                "last_disconnect_at": now,
                "last_removed_service": key,
            })
        if was_available:
            self._emit_delivery_health_event(
                device, key, available=False, reason="service_removed"
            )

    async def _on_service_removed(self, event: Event) -> None:
        """Repair owned callbacks and surface disappearing device actions."""
        if self._tearing_down or not self._started:
            return
        data = getattr(event, "data", {}) or {}
        direction_changed = _action_direction(data.get("domain"))
        if direction_changed is None:
            return
        service = str(data.get("service") or "").strip()
        if not service:
            return
        generation = self._generation
        bindings = self._managed_service_bindings(service)
        for device, key, direction in bindings:
            if generation != self._generation or self._tearing_down:
                return
            if direction != direction_changed:
                continue
            if direction == "incoming":
                self._registered_services.discard(service)
                self._incoming_service_owners.pop(service, None)
                self._incoming_service_conflicts.pop(service, None)
                current = self._current_device_for_snapshot(
                    device, generation=generation
                )
                if current is not None:
                    await self._register_incoming_services(current)
            else:
                self._record_service_removed(device, key)
                self._schedule_node_recovery(device)
        if bindings:
            self._schedule_system_health_refresh()

    async def _on_service_registered(self, event: Event) -> None:
        """Re-evaluate managed devices when a delayed ESPHome action appears."""
        data = getattr(event, "data", {}) or {}
        direction_changed = _action_direction(data.get("domain"))
        if direction_changed is None:
            return
        service = str(data.get("service") or "").strip()
        if not service:
            return
        bindings = [
            binding
            for binding in self._managed_service_bindings(service)
            if binding[2] == direction_changed
        ]
        for device, key, direction in bindings:
            if direction == "incoming":
                if service not in self._registered_services:
                    self._incoming_service_conflicts[service] = {
                        "managed_id": str(device.get("managed_id") or ""),
                        "reason": "service_owned_by_another_handler",
                    }
                continue
            health = self._delivery_health.get(service)
            if isinstance(health, dict):
                health["retry_after_monotonic"] = 0.0
            critical = self._critical_outgoing_keys(device)
            node = str(device.get("esphome_node_name") or "").strip()
            if critical and all(
                self.hass.services.has_service(
                    ESPHOME_DOMAIN, f"{node}_{required}"
                )
                for required in critical
            ):
                runtime = self._transport_runtime.setdefault(
                    self._recovery_key(device), {}
                )
                if runtime.get("status") == "disconnected":
                    runtime["status"] = "unknown"
                    runtime["reason"] = "awaiting_transport_probe"
                self._schedule_node_recovery(device)
        if bindings:
            self._schedule_system_health_refresh()
        if direction_changed == "incoming":
            return
        for retired in self.storage.get_esphome_manager().get(
            "suppression_tombstones", {}
        ).values():
            if not isinstance(retired, dict):
                continue
            node = str(retired.get("esphome_node_name") or "").strip()
            if service in {
                f"{node}_fingerprint_delete",
                f"{node}_fingerprint_delete_all",
                f"{node}_fingerprint_module_control",
            }:
                self._schedule_retired_fingerprint_cleanup(retired)
        for device in self._enabled_devices():
            if device.get("role") not in {"alarm_panel", "credential_reader"}:
                continue
            node = str(device.get("esphome_node_name") or "").strip()
            expected = f"{node}_fingerprint_enroll"
            control = f"{node}_fingerprint_module_control"
            status_request = f"{node}_fingerprint_status_request"
            if service not in {expected, control, status_request}:
                continue
            managed_id = str(device.get("managed_id") or "").strip()
            if service == status_request:
                self._schedule_fingerprint_status_refresh(device)
            contract = self.fingerprint_runtime_contract(managed_id)
            reconnect = contract.get("reconnect") or {}
            if managed_id in self._fingerprint_readiness_attempted:
                # Registering several actions on one connection must not queue
                # several security workflows. Only repair a failed prerequisite.
                if contract.get("ready") or reconnect.get("state") == "reconnecting":
                    continue
                if reconnect.get("failure_reason") not in {
                    "fingerprint_module_control_unavailable",
                    "fingerprint_module_result_callback_unavailable",
                    "fingerprint_firmware_status_timeout",
                    "fingerprint_firmware_manifest_timeout",
                    "fingerprint_module_verification_timeout",
                    "fingerprint_home_assistant_actions_disabled",
                    "fingerprint_esphome_entry_unavailable",
                    "fingerprint_enroll_action_registration_pending",
                    "fingerprint_status_request_registration_pending",
                }:
                    continue
                self._fingerprint_readiness_attempted.discard(managed_id)
            self._schedule_fingerprint_readiness(device, genuine_reconnect=True)

    def _schedule_retired_fingerprint_cleanup(self, retired: dict) -> None:
        managed_id = str(retired.get("managed_id") or "").strip()
        owner = str(retired.get("owner_incarnation_id") or "").strip()
        task_key = f"{managed_id}:{owner}"
        if not managed_id or task_key in self._retired_cleanup_tasks:
            return
        snapshot = copy.deepcopy(retired)

        async def run() -> None:
            try:
                manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
                process = getattr(
                    manager, "async_process_fingerprint_cleanup_quarantine", None
                )
                if callable(process) and self._retired_device_is_current(snapshot):
                    await process(
                        managed_id, reconnect=True, retired_device=snapshot
                    )
            finally:
                if self._retired_cleanup_tasks.get(task_key) is asyncio.current_task():
                    self._retired_cleanup_tasks.pop(task_key, None)

        self._retired_cleanup_tasks[task_key] = asyncio.create_task(
            run(), name=f"home_alarm_esphome_retired_cleanup_{managed_id}"
        )

    def _devices(self) -> list[dict]:
        return list(self.storage.get_esphome_manager().get("devices", {}).values())

    def _enabled_devices(self) -> list[dict]:
        result = []
        seen_nodes: set[str] = set()
        for device in self._devices():
            if not device.get("enabled", True):
                continue
            node = str(device.get("esphome_node_name") or "")
            if node in seen_nodes:
                _LOGGER.warning(
                    "home_alarm: skipping duplicate managed ESPHome node/service prefix %s",
                    node,
                )
                continue
            seen_nodes.add(node)
            result.append(device)
        return result

    def _current_device_for_snapshot(
        self, captured: dict, *, generation: int | None = None
    ) -> dict | None:
        """Resolve only the same enabled managed-device incarnation."""
        if generation is not None and generation != self._generation:
            return None
        managed_id = str(captured.get("managed_id") or "").strip()
        current = self.storage.find_managed_esphome_device(managed_id)
        if not isinstance(current, dict) or not current.get("enabled", True):
            return None
        identity_fields = (
            "managed_id",
            "esphome_node_name",
            "ha_device_id",
            "owner_incarnation_id",
            "role",
        )
        if any(
            not hmac.compare_digest(
                str(captured.get(field) or "").strip(),
                str(current.get(field) or "").strip(),
            )
            for field in identity_fields
        ):
            return None
        return current

    def _devices_for_outgoing(self, key: str) -> list[dict]:
        result = []
        for device in self._enabled_devices():
            if str(device.get("role") or "") == "relay":
                continue
            services = device.get("services") if isinstance(device.get("services"), dict) else {}
            if key in services.get("outgoing", []):
                result.append(device)
        return result

    async def _register_incoming_services(self, device: dict) -> None:
        conflicts = getattr(self, "_incoming_service_conflicts", None)
        if not isinstance(conflicts, dict):
            conflicts = {}
            self._incoming_service_conflicts = conflicts
        node = str(device.get("esphome_node_name") or "").strip()
        # The persisted service list is a diagnostic snapshot and can predate
        # a newly introduced callback (for example fingerprint_module_result).
        # Register its union with the current role contract so an upgraded
        # integration never sends a hardware command with no result path.
        services = device.get("services") if isinstance(device.get("services"), dict) else {}
        current_profile = service_profile_for_device(
            str(device.get("role") or ""),
            device.get("capabilities") if isinstance(device.get("capabilities"), dict) else None,
        )
        incoming = list(dict.fromkeys([
            *services.get("incoming", []),
            *current_profile.get("incoming", []),
        ]))
        for key in incoming:
            service = f"{node}_{key}"
            if not _SERVICE_NAME_RE.fullmatch(service):
                _LOGGER.warning("home_alarm: skipping invalid ESPHome service name %s", service)
                continue
            managed_id = str(device.get("managed_id") or "")
            if service in self._registered_services:
                owner = self._incoming_service_owners.get(service, managed_id)
                if owner != managed_id:
                    # Two devices can add up to the same name: relay "hall" with
                    # relay_transport_probe, and panel "hall_relay" with
                    # transport_probe. RUBISE can't tell their calls apart, so
                    # neither may count as working.
                    conflicts[service] = {
                        "managed_id": managed_id,
                        "owner_managed_id": owner,
                        "reason": "service_shared_by_two_devices",
                    }
                    _LOGGER.warning(
                        "home_alarm: two ESPHome devices share the action %s; "
                        "rename one of them",
                        service,
                    )
                continue
            if self.hass.services.has_service(INCOMING_ACTION_DOMAIN, service):
                conflicts[service] = {
                    "managed_id": managed_id,
                    "reason": "service_owned_by_another_handler",
                }
                _LOGGER.warning(
                    "home_alarm: ESPHome callback service collision; leaving existing service untouched: %s",
                    service,
                )
                continue

            async def handler(
                call: ServiceCall,
                _device=copy.deepcopy(device),
                _key=key,
                _generation=getattr(self, "_generation", 0),
            ) -> None:
                if _key == "relay_transport_probe":
                    await self._handle_relay_transport_probe(_device, call, _generation)
                    return
                if _key == "transport_probe":
                    await self._handle_transport_probe(_device, call, _generation)
                    return
                await self._handle_incoming(_device, _key, call, _generation)

            self._registered_services.add(service)
            self._incoming_service_owners[service] = managed_id
            try:
                self.hass.services.async_register(INCOMING_ACTION_DOMAIN, service, handler)
            except Exception:
                self._registered_services.discard(service)
                self._incoming_service_owners.pop(service, None)
                raise
            conflicts.pop(service, None)

    def _record_relay_transport_probe(
        self,
        managed_id: str,
        *,
        status: str,
        reason: str,
    ) -> None:
        """Record a redacted, runtime-only relay route observation."""
        now = utcnow().isoformat(timespec="seconds")
        runtime = self._relay_runtime.setdefault(managed_id, {})
        runtime.update({
            "status": status,
            "reason": reason,
            "last_probe_at": now,
        })
        if status == "healthy":
            runtime["last_success_at"] = now
        refresh = getattr(self, "_schedule_system_health_refresh", None)
        if callable(refresh):
            refresh()
        expire = getattr(self, "_schedule_connection_expiry_refresh", None)
        if callable(expire):
            expire(managed_id)

    def _record_relay_ingress(
        self,
        managed_id: str,
        *,
        accepted: bool,
        reason: str,
    ) -> None:
        """Record bounded, payload-free relay ingress evidence in memory only."""
        now = utcnow().isoformat(timespec="seconds")
        runtime = self._relay_runtime.setdefault(managed_id or "unknown", {})
        runtime["received_count"] = int(runtime.get("received_count", 0) or 0) + 1
        runtime["last_received_at"] = now
        if accepted:
            runtime["accepted_count"] = int(runtime.get("accepted_count", 0) or 0) + 1
            runtime["last_ingress_at"] = now
            runtime["last_ingress_result"] = "accepted"
            runtime.pop("last_rejection_reason", None)
            refresh = getattr(self, "_schedule_system_health_refresh", None)
            if callable(refresh):
                refresh()
            expire = getattr(self, "_schedule_connection_expiry_refresh", None)
            if callable(expire):
                expire(managed_id)
            return
        runtime["rejected_count"] = int(runtime.get("rejected_count", 0) or 0) + 1
        runtime["last_ingress_result"] = "rejected"
        runtime["last_rejection_reason"] = str(reason or "rf_ingress_rejected")[:96]

    async def _handle_relay_transport_probe(
        self, captured: dict, call: ServiceCall, generation: int | None = None
    ) -> None:
        """Validate the relay-to-RF-Bridge route without processing a frame."""
        await async_require_trusted_service_caller(
            self.hass,
            call,
            "ESPHome relay transport probe",
        )
        managed_id = str(captured.get("managed_id") or "").strip()
        resolver = getattr(self, "_current_device_for_snapshot", None)
        current = resolver(captured, generation=generation) if callable(resolver) else (
            self.storage.find_managed_esphome_device(captured.get("managed_id"))
        )
        if current and (
            not current.get("enabled", True)
            or any(str(current.get(field) or "") != str(captured.get(field) or "") for field in (
                "managed_id", "esphome_node_name", "ha_device_id", "owner_incarnation_id", "role"
            ))
            or (generation is not None and generation != getattr(self, "_generation", generation))
        ):
            current = None

        reason = ""
        if (
            not isinstance(current, dict)
            or not current.get("enabled", True)
            or str(current.get("role") or "") != "relay"
        ):
            reason = "relay_inactive"
        else:
            current_node = str(current.get("esphome_node_name") or "").strip()
            if current:
                ingress_service = f"{current_node}_rf_sensor_event"
                if (
                    ingress_service not in self._registered_services
                    or not self.hass.services.has_service(
                        INCOMING_ACTION_DOMAIN, ingress_service
                    )
                ):
                    reason = "rf_ingress_unavailable"
                else:
                    rf_bridge_manager = self.hass.data.get(DOMAIN, {}).get(
                        "rf_bridge_manager"
                    )
                    runtime = getattr(rf_bridge_manager, "integrated_runtime", None)
                    if (
                        runtime is None
                        or not getattr(runtime, "active", False)
                        or not callable(getattr(runtime, "ingest_handler", None))
                    ):
                        reason = "rf_bridge_disabled"

        if reason:
            self._record_relay_transport_probe(
                managed_id or "unknown",
                status="application_error",
                reason=reason,
            )
            raise HomeAssistantError(reason)

        self._record_relay_transport_probe(
            managed_id,
            status="healthy",
            reason="ready",
        )

    def _record_transport_probe(
        self,
        managed_id: str,
        *,
        role: str,
        status: str,
        reason: str,
    ) -> bool:
        """Record a redacted, runtime-only non-relay route observation."""
        now = utcnow().isoformat(timespec="seconds")
        runtime = self._transport_runtime.setdefault(managed_id, {})
        previous = str(runtime.get("status") or "unknown")
        runtime.update({
            "role": role,
            "status": status,
            "reason": reason,
            "last_probe_at": now,
        })
        runtime.pop("sync_without_proof_since", None)
        if status == "healthy":
            runtime["last_success_at"] = now
            if previous != "healthy":
                runtime["boot_announcement"] = "pending"
                runtime["synchronization"] = "pending"
        refresh = getattr(self, "_schedule_system_health_refresh", None)
        if callable(refresh):
            refresh()
        expire = getattr(self, "_schedule_connection_expiry_refresh", None)
        if callable(expire):
            expire(managed_id)
        return status == "healthy" and previous != "healthy"

    async def _handle_transport_probe(
        self, captured: dict, call: ServiceCall, generation: int | None = None
    ) -> None:
        """Validate the route and schedule separate application synchronization."""
        await async_require_trusted_service_caller(
            self.hass,
            call,
            "ESPHome transport probe",
        )
        managed_id = str(captured.get("managed_id") or "").strip()
        stored = self.storage.find_managed_esphome_device(captured.get("managed_id"))
        identity_changed = bool(
            isinstance(stored, dict)
            and any(str(stored.get(field) or "") != str(captured.get(field) or "") for field in (
                "managed_id", "esphome_node_name", "ha_device_id", "owner_incarnation_id", "role"
            ))
        ) or (generation is not None and generation != getattr(self, "_generation", generation))
        resolver = getattr(self, "_current_device_for_snapshot", None)
        current = resolver(captured, generation=generation) if callable(resolver) else (
            stored
        )
        if current and (
            not current.get("enabled", True)
            or any(str(current.get(field) or "") != str(captured.get(field) or "") for field in (
                "managed_id", "esphome_node_name", "ha_device_id", "owner_incarnation_id", "role"
            ))
            or (generation is not None and generation != getattr(self, "_generation", generation))
        ):
            current = None
        captured_role = str(captured.get("role") or "").strip()
        reason = ""
        if (
            not isinstance(current, dict)
            or not current.get("enabled", True)
            or str(current.get("role") or "") not in {
                "alarm_panel", "credential_reader", "state_checker"
            }
        ):
            reason = "device_identity_changed" if identity_changed else "device_inactive"
        else:
            role = str(current.get("role") or "")
            if captured_role == role:
                critical_by_role = {
                    "state_checker": ("alarm_state_update",),
                    "alarm_panel": (
                        "alarm_state_update", "command_result", "command_policy_update"
                    ),
                    "credential_reader": ("reader_feedback",),
                }
                declared = set(
                    ((current.get("services") or {}).get("outgoing") or [])
                )
                node = str(current.get("esphome_node_name") or "").strip()
                required = critical_by_role[role]
                if not set(required).issubset(declared) or any(
                    not self.hass.services.has_service(
                        ESPHOME_DOMAIN, f"{node}_{key}"
                    )
                    for key in required
                ):
                    reason = "required_action_unavailable"
            else:
                reason = "device_identity_changed"

        role = str((current or {}).get("role") or captured_role or "unknown")
        if reason:
            self._record_transport_probe(
                managed_id or "unknown",
                role=role,
                status="application_error",
                reason=reason,
            )
            if reason == "required_action_unavailable" and isinstance(current, dict):
                self._cancel_node_recovery(current)
            raise HomeAssistantError(reason)

        became_healthy = self._record_transport_probe(
            managed_id,
            role=role,
            status="healthy",
            reason="ready",
        )
        runtime = self._transport_runtime.setdefault(managed_id, {})
        data = getattr(call, "data", {}) or {}
        boot_id = str(data.get("boot_id") or "")[:64]
        if boot_id and boot_id != runtime.get("boot_id"):
            runtime["boot_id"] = boot_id
            runtime["synchronization"] = "pending"
            runtime["fingerprint_synchronization"] = "pending"
            became_healthy = True
        try:
            runtime["recovery_level"] = max(
                0, min(4, int(data.get("recovery_level") or 0))
            )
        except (TypeError, ValueError):
            runtime["recovery_level"] = 0
        pending_reason = str(data.get("pending_reboot_reason") or "0").strip()
        runtime["pending_reboot_reason"] = {
            "0": "",
            "1": "wifi_unavailable",
            "2": "transport_unconfirmed",
        }.get(pending_reason, "unknown")
        # Probes drive recovery even when the fire-and-forget announcement is lost.
        self._cancel_node_recovery(current)
        synchronization = str(runtime.get("synchronization") or "pending")
        # A pending synchronization is already scheduled. Re-enter only for
        # the first healthy transition or after an explicit failed attempt;
        # otherwise each one-minute probe would repeatedly enqueue the same
        # work while the original callback is still in flight.
        if became_healthy or synchronization == "unavailable":
            if role in {"alarm_panel", "state_checker"}:
                self._schedule_transport_sync(current)
            elif role == "credential_reader":
                if (
                    "fingerprint_status_request" in declared
                    and self._may_have_fingerprint_reader(current)
                ):
                    self._schedule_fingerprint_status_refresh(current)
                else:
                    runtime["synchronization"] = "ready"
        if role == "alarm_panel" and "fingerprint_status_request" in declared:
            if became_healthy or runtime.get("fingerprint_synchronization") == "unavailable":
                self._schedule_fingerprint_status_refresh(current)

    def _schedule_transport_sync(self, device: dict) -> None:
        """Start one runtime-only authoritative state synchronization task."""
        key = self._recovery_key(device)
        if not key or self._tearing_down:
            return
        existing = self._transport_sync_tasks.get(key)
        if existing and not existing.done():
            return
        snapshot = copy.deepcopy(device)
        runtime = self._transport_runtime.setdefault(key, {})
        runtime["synchronization"] = "pending"
        boot_id = runtime.get("boot_id")

        async def _run() -> None:
            try:
                current = self._current_recovery_device(key, snapshot)
                if not current:
                    return
                synchronized = await self._async_sync_current_security_state(current)
                current_runtime = self._transport_runtime.setdefault(key, {})
                if synchronized and boot_id == current_runtime.get("boot_id"):
                    current_runtime["synchronization"] = "ready"
                    current_runtime["synchronization_reason"] = "ready"
                    self._cancel_node_recovery(current, recovered=True)
                else:
                    current_runtime["synchronization"] = "unavailable"
                    current_runtime["synchronization_reason"] = (
                        "required_action_unavailable"
                    )
                    self._schedule_node_recovery(snapshot)
            except asyncio.CancelledError:
                raise
            except Exception as err:  # noqa: BLE001 - runtime diagnostic is redacted
                current_runtime = self._transport_runtime.setdefault(key, {})
                current_runtime["synchronization"] = "unavailable"
                current_runtime["synchronization_reason"] = "manager_unavailable"
                self._schedule_node_recovery(snapshot)
                _LOGGER.warning(
                    "home_alarm: ESPHome transport state synchronization failed "
                    "node=%s error_type=%s",
                    key,
                    type(err).__name__,
                )
            finally:
                if self._transport_sync_tasks.get(key) is asyncio.current_task():
                    self._transport_sync_tasks.pop(key, None)

        self._transport_sync_tasks[key] = asyncio.create_task(
            _run(), name=f"home_alarm_esphome_transport_sync_{key}"
        )

    async def async_ensure_managed_incoming_service(
        self, managed_device_id: str, key: str
    ) -> bool:
        """Ensure a current, RUBISE-owned callback exists for a managed node."""
        device = self.storage.find_managed_esphome_device(
            str(managed_device_id or "").strip()
        )
        if not isinstance(device, dict) or not device.get("enabled", True):
            return False
        profile = service_profile_for_device(
            str(device.get("role") or ""),
            device.get("capabilities") if isinstance(device.get("capabilities"), dict) else None,
        )
        if key not in profile.get("incoming", []):
            return False
        await self._register_incoming_services(device)
        node = str(device.get("esphome_node_name") or "").strip()
        service = f"{node}_{key}"
        return bool(
            service in self._registered_services
            and self.hass.services.has_service(INCOMING_ACTION_DOMAIN, service)
        )

    async def _call_device_service(
        self,
        device: dict,
        key: str,
        payload: dict[str, Any],
        *,
        blocking: bool = False,
        force_probe: bool = False,
        schedule_recovery: bool = True,
        require_current: bool = True,
    ) -> bool:
        resolver = getattr(self, "_current_device_for_snapshot", None)
        if require_current and callable(resolver):
            current = resolver(device)
            if current is None:
                return False
            device = current
        node = str(device.get("esphome_node_name") or "").strip()
        if key == "command_result" and payload.get("request_id") and self.hass.services.has_service(
            ESPHOME_DOMAIN, f"{node}_command_result_v2"
        ):
            key = "command_result_v2"
            payload = {**payload, "request_id": str(payload.get("request_id") or "")}
        service = f"{node}_{key}"
        device_payload = outgoing_payload_for_device(device, key, payload)
        health = self._delivery_health.setdefault(
            service,
            {
                "available": True,
                "consecutive_failures": 0,
                "suppressed_errors": 0,
                "logged": None,
                "retry_after_monotonic": 0.0,
            },
        )
        now_mono = time.monotonic()
        retry_after = float(health.get("retry_after_monotonic", 0.0) or 0.0)
        route_is_live = getattr(self, "_state_update_route_is_live", None)
        record_loss = getattr(self, "_record_lost_state_update", None)
        if (
            not force_probe
            and not health.get("available", True)
            and retry_after > now_mono
            and not (callable(route_is_live) and route_is_live(device, key))
        ):
            # Apply the breaker before registry lookup too. A genuinely
            # missing action must not be rechecked for every sensor event.
            health["suppressed_errors"] = int(health.get("suppressed_errors", 0)) + 1
            if schedule_recovery and callable(record_loss):
                record_loss(device, key)
            return False
        if not self.hass.services.has_service(ESPHOME_DOMAIN, service):
            was_available = bool(health.get("available", True))
            health["consecutive_failures"] = int(health.get("consecutive_failures", 0)) + 1
            retry_delay = min(
                ESPHOME_DELIVERY_RETRY_MAX_SECONDS,
                ESPHOME_DELIVERY_RETRY_BASE_SECONDS
                * (2 ** min(int(health["consecutive_failures"]) - 1, 4)),
            )
            health.update({
                "available": False,
                "last_failure_at": utcnow().isoformat(timespec="seconds"),
                "last_error_type": "ServiceNotRegistered",
                "last_error_reason": "service_not_registered",
                "last_error_message": "service_not_registered",
                "retry_after_monotonic": now_mono + retry_delay,
            })
            if schedule_recovery:
                scheduler = getattr(self, "_schedule_node_recovery", None)
                if callable(scheduler):
                    scheduler(device)
            _log_delivery_failure(self._delivery_health, node, service, "service_not_registered")
            if was_available:
                publisher = getattr(self, "_emit_delivery_health_event", None)
                if callable(publisher):
                    try:
                        publisher(
                            device,
                            key,
                            available=False,
                            reason="service_not_registered",
                        )
                    except Exception:  # noqa: BLE001 - observer is non-authoritative
                        _LOGGER.debug(
                            "home_alarm: ESPHome degraded observation failed",
                            exc_info=True,
                        )
            return False
        try:
            call_timeout = (
                ESPHOME_FINGERPRINT_DELIVERY_CALL_TIMEOUT_SECONDS
                if key in _FINGERPRINT_UART_DELIVERY_KEYS
                else ESPHOME_DELIVERY_CALL_TIMEOUT_SECONDS
            )

            async def _deliver(payload: dict[str, Any]) -> None:
                service_task = asyncio.ensure_future(
                    self.hass.services.async_call(
                        ESPHOME_DOMAIN,
                        service,
                        payload,
                        # Await inside this independent listener so failures stay
                        # contained, while wait_for bounds a stalled HA action.
                        blocking=True,
                    )
                )
                try:
                    await asyncio.wait_for(
                        asyncio.shield(service_task), timeout=call_timeout
                    )
                except asyncio.TimeoutError:
                    service_task.add_done_callback(
                        _consume_late_esphome_service_result
                    )
                    raise

            try:
                await _deliver(device_payload)
            except Exception as schema_err:
                reduced = {
                    field: device_payload[field]
                    for field in (
                        "operation", "operation_id", "password", "module_address",
                    )
                    if field in device_payload
                } if (
                    key == "fingerprint_module_control"
                    and type(schema_err).__name__ == "MultipleInvalid"
                ) else None
                if not reduced or reduced == device_payload:
                    raise
                await _deliver(reduced)
            was_unavailable = not health.get("available", True)
            health.update({
                "available": True,
                "consecutive_failures": 0,
                "suppressed_errors": 0,
                "last_success_at": utcnow().isoformat(timespec="seconds"),
                "last_error_type": None,
                "last_error_reason": None,
                "last_error_message": None,
                "retry_after_monotonic": 0.0,
            })
            _log_delivery_success(self._delivery_health, node, service)
            if was_unavailable:
                publisher = getattr(self, "_emit_delivery_health_event", None)
                if callable(publisher):
                    try:
                        publisher(
                            device,
                            key,
                            available=True,
                            reason="service_call_succeeded",
                        )
                    except Exception:  # noqa: BLE001 - observer is non-authoritative
                        _LOGGER.debug(
                            "home_alarm: ESPHome recovered observation failed",
                            exc_info=True,
                        )
            return True
        except Exception as err:  # noqa: BLE001
            now_mono = time.monotonic()
            was_available = bool(health.get("available", True))
            health["available"] = False
            health["consecutive_failures"] = int(health.get("consecutive_failures", 0)) + 1
            retry_delay = min(
                ESPHOME_DELIVERY_RETRY_MAX_SECONDS,
                ESPHOME_DELIVERY_RETRY_BASE_SECONDS
                * (2 ** min(int(health["consecutive_failures"]) - 1, 4)),
            )
            health["retry_after_monotonic"] = now_mono + retry_delay
            health["last_failure_at"] = utcnow().isoformat(timespec="seconds")
            health["last_error_type"] = type(err).__name__
            failure_reason = _service_failure_reason(err)
            health["last_error_reason"] = failure_reason
            # Preserve this established internal key as a reason code. Older
            # callers must never receive the raw Home Assistant exception text.
            health["last_error_message"] = failure_reason
            _log_delivery_failure(self._delivery_health, node, service, failure_reason)
            if schedule_recovery:
                if callable(record_loss):
                    record_loss(device, key)
                scheduler = getattr(self, "_schedule_node_recovery", None)
                if callable(scheduler):
                    scheduler(device)
            if was_available:
                publisher = getattr(self, "_emit_delivery_health_event", None)
                if callable(publisher):
                    try:
                        publisher(
                            device,
                            key,
                            available=False,
                            reason=failure_reason,
                        )
                    except Exception:  # noqa: BLE001 - observer is non-authoritative
                        _LOGGER.debug(
                            "home_alarm: ESPHome degraded observation failed",
                            exc_info=True,
                        )
            return False

    def _state_update_route_is_live(self, device: dict, key: str) -> bool:
        """Whether a state update should be sent although the last one failed.

        The node confirms its route every minute. While that is recent, one slow
        call must not hold back the next alarm state.
        """
        if key not in _STATE_BEARING_SERVICE_KEYS:
            return False
        transport = self._transport_runtime.get(self._recovery_key(device), {})
        return str(transport.get("status") or "") == "healthy" and (
            self._runtime_observation_is_fresh(transport.get("last_probe_at"))
        )

    def _record_lost_state_update(self, device: dict, key: str) -> None:
        """Mark a node whose shown state may be old, so recovery resends it."""
        managed_id = self._recovery_key(device)
        if key not in _STATE_BEARING_SERVICE_KEYS or not managed_id:
            return
        self._state_delivery_losses[managed_id] = (
            self._state_delivery_losses.get(managed_id, 0) + 1
        )
        transport = self._transport_runtime.get(managed_id)
        if isinstance(transport, dict):
            transport["synchronization"] = "unavailable"
            transport["synchronization_reason"] = "state_update_lost"

    @staticmethod
    def _recovery_key(device: dict) -> str:
        return str(
            device.get("managed_id") or device.get("esphome_node_name") or ""
        ).strip()

    def _cancel_node_recovery(self, device: dict, *, recovered: bool = False) -> None:
        key = self._recovery_key(device)
        if not key:
            return
        task = self._recovery_tasks.get(key)
        current = asyncio.current_task()
        if task and task is not current:
            self._recovery_tasks.pop(key, None)
            task.cancel()
        state = self._recovery_state.setdefault(key, {})
        if recovered:
            recovered_at = utcnow().isoformat(timespec="seconds")
            state["last_recovered_at"] = recovered_at
            state["attempts"] = 0
            node_prefix = f"{str(device.get('esphome_node_name') or '').strip()}_"
            if node_prefix != "_":
                for service, health in self._delivery_health.items():
                    if service.startswith(node_prefix) and not health.get("available", True):
                        # A completed recovery synchronizes the declared
                        # security-state channels, not every optional action on
                        # the node. Reopen sibling breakers for an immediate
                        # real probe without falsely reporting them healthy.
                        health["retry_after_monotonic"] = 0.0
            critical_resolver = getattr(self, "_critical_outgoing_keys", None)
            critical = (
                critical_resolver(device) if callable(critical_resolver) else set()
            )
            services = getattr(getattr(self, "hass", None), "services", None)
            if critical and services is not None and all(
                services.has_service(
                    ESPHOME_DOMAIN,
                    f"{str(device.get('esphome_node_name') or '').strip()}_{service_key}",
                )
                for service_key in critical
            ):
                runtime = self._transport_runtime.setdefault(key, {})
                runtime.setdefault("sync_without_proof_since", recovered_at)
                runtime.update({
                    "status": "healthy",
                    "reason": "recovery_state_sync",
                    "last_recovery_sync_at": recovered_at,
                    "synchronization": "ready",
                })
                expire = getattr(self, "_schedule_connection_expiry_refresh", None)
                if callable(expire):
                    expire(key)

    def _schedule_node_recovery(self, device: dict) -> None:
        """Ensure one bounded recovery loop exists for an unavailable node."""
        key = self._recovery_key(device)
        transport = getattr(self, "_transport_runtime", {}).get(key, {})
        transport_status = str(transport.get("status") or "")
        fresh_check = getattr(self, "_runtime_observation_is_fresh", None)
        probe_is_fresh = bool(
            callable(fresh_check) and fresh_check(transport.get("last_probe_at"))
        )
        synchronization = str(transport.get("synchronization") or "")
        if (
            not key
            or self._tearing_down
            or str(device.get("role") or "") == "relay"
            or (
                transport_status in {"healthy", "application_error"}
                and probe_is_fresh
                and synchronization != "unavailable"
            )
        ):
            return
        existing = self._recovery_tasks.get(key)
        if existing and not existing.done():
            return
        snapshot = copy.deepcopy(device)
        coro = self._async_recover_node(key, snapshot)
        # This supervisor can intentionally live for as long as an enabled
        # panel remains offline. A normal hass.async_create_task() is part of
        # Home Assistant's startup barrier, so one unavailable panel kept HA
        # in STARTING for minutes. Background ownership retains automatic HA
        # shutdown cancellation without making connectivity a setup
        # prerequisite. We also keep our own task reference for targeted
        # cancellation during manager reload/removal.
        creator = getattr(self.hass, "async_create_background_task", None)
        task_name = f"home_alarm_esphome_recovery_{key}"
        try:
            if callable(creator):
                try:
                    task = creator(coro, task_name, eager_start=True)
                except Exception as primary_error:  # noqa: BLE001
                    # A transient failure in Home Assistant's background-task
                    # wrapper must not strand an enabled security endpoint.
                    # The raw event-loop fallback is not part of HA's startup
                    # barrier and remains owned/cancelled by this manager.
                    task = asyncio.create_task(
                        coro,
                        name=task_name,
                    )
                    state = self._recovery_state.setdefault(key, {})
                    state["supervisor_start_fallbacks"] = int(
                        state.get("supervisor_start_fallbacks", 0)
                    ) + 1
                    _LOGGER.warning(
                        "home_alarm: ESPHome recovery supervisor used event-loop "
                        "fallback node=%s error_type=%s",
                        key,
                        type(primary_error).__name__,
                    )
            else:
                task = asyncio.create_task(
                    coro,
                    name=task_name,
                )
        except Exception as err:  # noqa: BLE001
            if inspect.iscoroutine(coro):
                coro.close()
            state = self._recovery_state.setdefault(key, {})
            state["supervisor_start_failures"] = int(
                state.get("supervisor_start_failures", 0)
            ) + 1
            state["last_supervisor_start_failure_at"] = utcnow().isoformat(
                timespec="seconds"
            )
            _LOGGER.exception(
                "home_alarm: could not start ESPHome recovery supervisor "
                "node=%s error_type=%s",
                key,
                type(err).__name__,
            )
            return
        self._recovery_tasks[key] = task

    def _record_recovery_supervisor_error(
        self,
        key: str,
        err: BaseException,
    ) -> None:
        """Record a safe, rate-limited supervisor fault for diagnostics."""
        state = self._recovery_state.setdefault(key, {})
        state["supervisor_errors"] = int(state.get("supervisor_errors", 0)) + 1
        state["last_supervisor_error_at"] = utcnow().isoformat(timespec="seconds")
        state["last_supervisor_error_type"] = type(err).__name__
        now_mono = time.monotonic()
        last_log = float(state.get("last_supervisor_log_monotonic", 0.0) or 0.0)
        if not last_log or now_mono - last_log >= 300.0:
            _LOGGER.error(
                "home_alarm: ESPHome recovery attempt failed node=%s error_type=%s",
                key,
                type(err).__name__,
                exc_info=(type(err), err, err.__traceback__),
            )
            state["last_supervisor_log_monotonic"] = now_mono

    def _current_recovery_device(self, key: str, fallback: dict) -> dict | None:
        managed_id = str(fallback.get("managed_id") or "").strip()
        if managed_id:
            resolver = getattr(self, "_current_device_for_snapshot", None)
            if callable(resolver):
                return resolver(fallback)
            current = next(
                (
                    row for row in self._enabled_devices()
                    if str(row.get("managed_id") or "") == str(fallback.get("managed_id") or "")
                ),
                None,
            )
            if not current or not current.get("enabled", True):
                return None
            fields = ("managed_id", "esphome_node_name", "ha_device_id", "owner_incarnation_id", "role")
            return current if all(
                str(current.get(field) or "") == str(fallback.get(field) or "")
                for field in fields
            ) else None
        for device in self._enabled_devices():
            if self._recovery_key(device) == key:
                return device
        return None

    async def _async_recover_node(self, key: str, fallback: dict) -> None:
        """Probe with fresh state until recovery, disable/removal, or teardown."""
        attempts = 0
        restart_supervisor = False
        try:
            while not self._tearing_down:
                try:
                    device = self._current_recovery_device(key, fallback)
                except asyncio.CancelledError:
                    raise
                except Exception as err:  # noqa: BLE001
                    # Storage/config projections can be replaced during a
                    # concurrent reload. Treat lookup faults as transient and
                    # keep this same supervisor alive with bounded backoff.
                    attempts += 1
                    state = self._recovery_state.setdefault(key, {})
                    state["attempts"] = attempts
                    state["last_attempt_at"] = utcnow().isoformat(timespec="seconds")
                    self._record_recovery_supervisor_error(key, err)
                    delay = min(
                        ESPHOME_DELIVERY_RETRY_MAX_SECONDS,
                        ESPHOME_DELIVERY_RETRY_BASE_SECONDS
                        * (2 ** min(attempts - 1, 5)),
                    )
                    await asyncio.sleep(delay)
                    continue
                if not device:
                    return
                outgoing = (device.get("services") or {}).get("outgoing", [])
                if "alarm_state_update" not in outgoing:
                    # Credential-only readers announce recovery with status_ping;
                    # do not manufacture an enrollment/credential payload as a probe.
                    return
                # The existing 15-second first delay gives current v3 firmware
                # enough time to complete its five-second settle and probe;
                # older firmware then retains the bounded compatibility loop.
                delay = min(
                    ESPHOME_DELIVERY_RETRY_MAX_SECONDS,
                    ESPHOME_DELIVERY_RETRY_BASE_SECONDS
                    * (2 ** min(attempts, 5)),
                )
                await asyncio.sleep(delay)
                if self._tearing_down:
                    return
                # Lifecycle state may have changed while the retry slept.
                # Never contact a device after it was disabled or removed.
                device = self._current_recovery_device(key, fallback)
                if not device:
                    return
                outgoing = (device.get("services") or {}).get("outgoing", [])
                if "alarm_state_update" not in outgoing:
                    return
                attempts += 1
                state = self._recovery_state.setdefault(key, {})
                state["attempts"] = attempts
                state["last_attempt_at"] = utcnow().isoformat(timespec="seconds")
                try:
                    synchronized = await self._async_sync_current_security_state(device)
                except asyncio.CancelledError:
                    raise
                except Exception as err:  # noqa: BLE001
                    # A compatibility/runtime fault must not permanently kill
                    # the only recovery path. Keep retrying while the resource
                    # remains enabled, with the same bounded backoff.
                    self._record_recovery_supervisor_error(key, err)
                    continue
                if not synchronized:
                    # At least one declared security channel is still missing
                    # or timing out. Keep the supervisor alive; a partial
                    # connection must not be reported as recovered.
                    continue
                self._cancel_node_recovery(device, recovered=True)
                state["last_recovered_at"] = utcnow().isoformat(timespec="seconds")
                state["attempts"] = 0
                return
        except asyncio.CancelledError:
            raise
        except Exception as err:  # noqa: BLE001
            # An invariant failure outside the guarded lookup/probe regions
            # must not make recovery restart-dependent. Retire this task and
            # immediately install a fresh supervisor from the saved snapshot.
            self._record_recovery_supervisor_error(key, err)
            restart_supervisor = True
        finally:
            if self._recovery_tasks.get(key) is asyncio.current_task():
                self._recovery_tasks.pop(key, None)
        if restart_supervisor and not self._tearing_down:
            self._schedule_node_recovery(fallback)

    async def _dispatch_outgoing(
        self, key: str, payload: dict[str, Any], *, device_filter=None,
    ) -> None:
        devices = self._devices_for_outgoing(key)
        if device_filter is not None:
            devices = [device for device in devices if device_filter(device)]
        if not devices:
            return
        # Each call is independently time-bounded. Dispatch concurrently so a
        # stalled/offline node cannot delay the same security update to healthy
        # nodes later in the managed collection.
        results = await asyncio.gather(*(
            self._call_device_service(device, key, payload)
            for device in devices
        ), return_exceptions=True)
        for device, result in zip(devices, results):
            if isinstance(result, BaseException):
                _LOGGER.error(
                    "home_alarm: unexpected ESPHome dispatch failure node=%s key=%s error_type=%s",
                    self._recovery_key(device),
                    key,
                    type(result).__name__,
                    exc_info=(type(result), result, result.__traceback__),
                )

    async def async_call_managed_device_service(
        self,
        managed_device_id: str,
        key: str,
        payload: dict[str, Any] | None = None,
    ) -> bool:
        generation = getattr(self, "_generation", 0)
        device = self.storage.get_esphome_manager().get("devices", {}).get(str(managed_device_id))
        if not device or not device.get("enabled", True):
            return False
        services = device.get("services") if isinstance(device.get("services"), dict) else {}
        saved_outgoing = set(services.get("outgoing", []))
        current_profile = service_profile_for_device(
            str(device.get("role") or ""),
            device.get("capabilities") if isinstance(device.get("capabilities"), dict) else None,
        )
        # Managed records persist a service snapshot for diagnostics, but that
        # snapshot can predate a newly added, role-supported service. Treat the
        # current role profile as authoritative and let the live HA service
        # registry below prove that the connected firmware actually exposes it.
        if key not in saved_outgoing and key not in current_profile.get("outgoing", []):
            return False
        # ESPHome user-defined actions can appear a moment after the native API
        # connection becomes visible. Bound the readiness wait for interactive
        # management operations instead of rejecting a valid reader immediately.
        node = str(device.get("esphome_node_name") or "").strip()
        service = f"{node}_{key}"
        deadline = time.monotonic() + 2.0
        while not self.hass.services.has_service(ESPHOME_DOMAIN, service):
            if time.monotonic() >= deadline:
                break
            await asyncio.sleep(0.1)
        resolver = getattr(self, "_current_device_for_snapshot", None)
        current = resolver(device, generation=generation) if callable(resolver) else (
            self.storage.get_esphome_manager().get("devices", {}).get(
                str(device.get("managed_id") or "")
            )
        )
        if current and (
            not current.get("enabled", True)
            or any(str(current.get(field) or "") != str(device.get(field) or "") for field in (
                "managed_id", "esphome_node_name", "ha_device_id", "owner_incarnation_id", "role"
            ))
            or (generation is not None and generation != getattr(self, "_generation", generation))
        ):
            current = None
        if current is None:
            return False
        return await self._call_device_service(
            current,
            key,
            dict(payload or {}),
            blocking=True,
            force_probe=True,
        )

    def managed_device_service_available(self, managed_device_id: str, key: str) -> bool:
        """Return whether a supported managed service is currently registered."""
        device = self.storage.get_esphome_manager().get("devices", {}).get(
            str(managed_device_id)
        )
        if not device or not device.get("enabled", True):
            return False
        services = device.get("services") if isinstance(device.get("services"), dict) else {}
        current_profile = service_profile_for_device(
            str(device.get("role") or ""),
            device.get("capabilities") if isinstance(device.get("capabilities"), dict) else None,
        )
        if (
            key not in set(services.get("outgoing", []))
            and key not in current_profile.get("outgoing", [])
        ):
            return False
        node = str(device.get("esphome_node_name") or "").strip()
        return bool(
            node
            and self.hass.services.has_service(ESPHOME_DOMAIN, f"{node}_{key}")
        )

    @staticmethod
    def _seconds_to_deadline(alarm_entity: Any) -> int:
        """Whole seconds left on the running alarm countdown, or -1 for none."""
        deadline = getattr(alarm_entity, "_deadline", None)
        if not deadline:
            return -1
        try:
            return max(0, math.ceil((deadline - utcnow()).total_seconds()))
        except Exception:  # noqa: BLE001
            return -1

    def _current_alarm_state_payload(self) -> dict[str, Any]:
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        # The entity can be renamed in Home Assistant.
        state_obj = self.hass.states.get(getattr(alarm_entity, "entity_id", None) or ALARM_ENTITY_ID)
        alarm_state = (
            getattr(alarm_entity, "_state", None)
            or (state_obj.state if state_obj else "")
        )
        armed_mode = (
            getattr(alarm_entity, "_mode", None)
            or ((state_obj.attributes or {}).get("mode") if state_obj else "")
            or ""
        )
        phase = (
            getattr(alarm_entity, "_phase", None)
            or ((state_obj.attributes or {}).get("phase") if state_obj else "")
            or ""
        )
        remaining = self._seconds_to_deadline(alarm_entity)
        if remaining < 0 and state_obj:
            try:
                raw_remaining = (state_obj.attributes or {}).get("remaining_seconds")
                remaining = int(raw_remaining) if raw_remaining is not None else -1
            except (TypeError, ValueError):
                remaining = -1
        return {
            "alarm_state": alarm_state or "",
            "armed_mode": armed_mode or "",
            "phase": phase or "",
            "remaining_seconds": remaining,
            "update_kind": "sync",
            "ts": utcnow().isoformat(timespec="seconds"),
        }

    def _current_command_policy_payload(self) -> dict[str, Any]:
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        summary = (
            alarm_entity.get_external_platform_summary()
            if alarm_entity and hasattr(alarm_entity, "get_external_platform_summary")
            else {}
        )
        policy = normalize_external_platform_pin_policy(
            summary.get("pin_policy", DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY)
        )
        requirements = summary.get("action_pin_requirements")
        if not isinstance(requirements, dict):
            arm_requires_pin = policy == "always_require_pin"
            disarm_requires_pin = policy != "no_pin_required"
            requirements = {
                "arm_home": arm_requires_pin,
                "arm_away": arm_requires_pin,
                "arm_night": arm_requires_pin,
                "arm_vacation": arm_requires_pin,
                "arm_custom_bypass": arm_requires_pin,
                "disarm": disarm_requires_pin,
            }
        return {
            "pin_policy": policy,
            "arm_home_requires_pin": bool(requirements.get("arm_home")),
            "arm_away_requires_pin": bool(requirements.get("arm_away")),
            "arm_night_requires_pin": bool(requirements.get("arm_night")),
            "arm_vacation_requires_pin": bool(requirements.get("arm_vacation")),
            "arm_custom_bypass_requires_pin": bool(requirements.get("arm_custom_bypass")),
            "disarm_requires_pin": bool(requirements.get("disarm")),
            "ts": utcnow().isoformat(timespec="seconds"),
        }

    def _current_alarm_trigger_payload(self) -> dict[str, Any] | None:
        """Return current triggered-incident truth, never historical replay."""
        state = self._current_alarm_state_payload()
        if str(state.get("alarm_state") or "") != "triggered":
            return None
        runtime = self.storage.data.get("trigger_runtime")
        if not isinstance(runtime, dict):
            runtime = {}
        initial = runtime.get("initial_sensor")
        if not isinstance(initial, dict):
            initial = {}
        sensor_name = str(
            initial.get("sensor_name") or initial.get("sensor") or ""
        )
        return {
            "armed_mode": runtime.get("mode") or state.get("armed_mode") or "",
            "triggered_at": runtime.get("triggered_at") or utcnow().isoformat(timespec="seconds"),
            "initial_sensor": sensor_name,
            "initial_sensor_id": initial.get("sensor_id") or "",
            "zone": initial.get("zone_name") or initial.get("zone") or "",
            "sensors": sensor_name,
        }

    def _current_sos_payload(self) -> tuple[str, dict[str, Any]]:
        """Return a current SOS synchronization event for a recovered node."""
        runtime = self.storage.get_sos_runtime()
        if runtime.get("sos_active"):
            return "sos_triggered", public_node_sos_payload({
                "incident_id": runtime.get("sos_incident_id") or "",
                "trigger_type": runtime.get("sos_trigger_type") or "",
                "behavior": runtime.get("sos_behavior") or "",
                "alarm_state_before": runtime.get("sos_last_alarm_state") or "",
                "alarm_state_after": self._current_alarm_state_payload().get("alarm_state") or "",
                "ts": runtime.get("sos_triggered_at") or utcnow().isoformat(timespec="seconds"),
            }, runtime, getattr(self.storage, "get_sos_config", dict)())
        # A node may have gone offline while an incident was cleared. Sending
        # current inactive truth prevents a stale local SOS display from
        # surviving reconnection; it is not a replay of a historical clear.
        return "sos_cleared", {
            "incident_id": "",
            "cleared_by": "recovery_sync",
            "ts": utcnow().isoformat(timespec="seconds"),
        }

    async def _async_sync_current_security_state(self, device: dict) -> bool:
        """Synchronize every declared current-state channel for one node."""
        outgoing = (device.get("services") or {}).get("outgoing", [])
        if "alarm_state_update" not in outgoing:
            return False
        losses = getattr(self, "_state_delivery_losses", {})
        node_key = self._recovery_key(device)
        losses_before = losses.get(node_key, 0)
        synchronized = await self._call_device_service(
            device,
            "alarm_state_update",
            self._current_alarm_state_payload(),
            force_probe=True,
            schedule_recovery=False,
        )
        if not synchronized:
            return False
        if "command_policy_update" in outgoing:
            policy = self._current_command_policy_payload()
            self._last_command_policy_fingerprint = self._command_policy_fingerprint(policy)
            synchronized = await self._call_device_service(
                device,
                "command_policy_update",
                policy,
                force_probe=True,
                schedule_recovery=False,
            ) and synchronized
        trigger_payload = self._current_alarm_trigger_payload()
        if trigger_payload is not None and "alarm_triggered" in outgoing:
            synchronized = await self._call_device_service(
                device,
                "alarm_triggered",
                trigger_payload,
                force_probe=True,
                schedule_recovery=False,
            ) and synchronized
        sos_key, sos_payload = self._current_sos_payload()
        storage = getattr(self, "storage", None)
        runtime = storage.get_sos_runtime() if sos_key == "sos_triggered" and storage is not None else {}
        keep = withhold_duress_from_node(
            getattr(storage, "get_sos_config", dict)(),
            {"profile": runtime.get("sos_profile"), "behavior": runtime.get("sos_behavior")},
        )
        # The update above got through, and Home Assistant registers all actions
        # of a device together. Firmware without SOS actions, such as the Alarm
        # Panels RUBISE generates, is therefore synchronized without them.
        if (
            sos_key in outgoing
            and self._device_offers_action(device, sos_key)
            and (keep is None or keep(device))
        ):
            synchronized = await self._call_device_service(
                device,
                sos_key,
                sos_payload,
                force_probe=True,
                schedule_recovery=False,
            ) and synchronized
        # A newer update lost meanwhile may not be in what was just sent.
        return synchronized and losses.get(node_key, 0) == losses_before

    @staticmethod
    def _command_policy_fingerprint(payload: dict[str, Any]) -> tuple[Any, ...]:
        return tuple(
            payload.get(key)
            for key in (
                "pin_policy",
                "arm_home_requires_pin",
                "arm_away_requires_pin",
                "arm_night_requires_pin",
                "arm_vacation_requires_pin",
                "arm_custom_bypass_requires_pin",
                "disarm_requires_pin",
            )
        )

    async def _on_config_changed(self, event: Event) -> None:
        if not self._accept_private_event(event):
            return
        payload = self._current_command_policy_payload()
        fingerprint = self._command_policy_fingerprint(payload)
        if fingerprint == self._last_command_policy_fingerprint:
            return
        self._last_command_policy_fingerprint = fingerprint
        await self._dispatch_outgoing("command_policy_update", payload)

    async def _on_alarm_state_update(self, event: Event) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        remaining = data.get("remaining_seconds")
        try:
            remaining = int(remaining) if remaining is not None else -1
        except (TypeError, ValueError):
            remaining = -1
        alarm_state = data.get("new_state") or data.get("alarm_state") or ""
        if remaining < 0 and (
            alarm_state == "pending" or str(alarm_state).startswith("arming")
        ):
            # State events do not carry the time left. Take it from the alarm,
            # unless it has already moved on from this event's state.
            alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
            if getattr(alarm_entity, "_state", None) == alarm_state:
                remaining = self._seconds_to_deadline(alarm_entity)
        payload = {
            "alarm_state": alarm_state,
            "armed_mode": data.get("armed_mode") or "",
            "phase": data.get("phase") or "",
            "remaining_seconds": remaining,
            "update_kind": "heartbeat" if event.event_type == "home_alarm_state_heartbeat" else "state_changed",
            "ts": data.get("ts") or utcnow().isoformat(timespec="seconds"),
        }
        await self._dispatch_outgoing("alarm_state_update", payload)

    async def _on_alarm_triggered(self, event: Event) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        payload = {
            "armed_mode": data.get("armed_mode") or "",
            "triggered_at": data.get("triggered_at") or utcnow().isoformat(timespec="seconds"),
            "initial_sensor": data.get("initial_sensor") or "",
            "initial_sensor_id": data.get("initial_sensor_id") or "",
            "zone": data.get("zone") or "",
            "sensors": ",".join(str(s) for s in data.get("sensors", []) if s),
        }
        await self._dispatch_outgoing("alarm_triggered", payload)

    async def _on_other_sensor_activity(self, event: Event) -> None:
        """Show Home Assistant, MQTT and camera sensors on State Checkers.

        The YAML Builder gives any sensor a light. RF sensors already arrive
        through the RF Bridge event. Keypads only show those: every movement in
        the house would otherwise wake their screen.
        """
        if (event.data or {}).get("source_type") in _RF_SENSOR_SOURCES:
            return
        await self._on_sensor_activity(
            event, device_filter=lambda device: device.get("role") == "state_checker"
        )

    async def _on_sensor_activity(self, event: Event, *, device_filter=None) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        if is_duress_sensor(
            self.storage.get_sos_config(),
            self.storage.data.get("sensor_manager", {}).get("sensors"),
            data,
        ):
            return
        try:
            confidence = float(data.get("confidence") or 0.0)
        except (TypeError, ValueError):
            confidence = 0.0
        payload = {
            "sensor_id": data.get("sensor_id") or "",
            "sensor_name": data.get("sensor_name") or data.get("sensor_id") or "",
            "sensor_type": data.get("sensor_type") or "",
            "event": data.get("event") or data.get("state") or "activity",
            "state": data.get("state") or "",
            "confidence": confidence,
            "ts": data.get("ts") or utcnow().isoformat(timespec="seconds"),
        }
        await self._dispatch_outgoing("sensor_activity", payload, device_filter=device_filter)

    async def _on_sos_triggered(self, event: Event) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        payload = {
            "incident_id": data.get("incident_id") or "",
            "trigger_type": data.get("trigger_type") or "",
            "behavior": data.get("behavior") or "",
            "alarm_state_before": data.get("alarm_state_before") or "",
            "alarm_state_after": data.get("alarm_state_after") or "",
            "ts": data.get("ts") or utcnow().isoformat(timespec="seconds"),
        }
        keep = withhold_duress_from_node(
            self.storage.get_sos_config(), with_private_facts(self.hass, self.storage, data),
        )
        if keep is None:
            await self._dispatch_outgoing("sos_triggered", payload)
        else:
            await self._dispatch_outgoing("sos_triggered", payload, device_filter=keep)

    async def _on_sos_cleared(self, event: Event) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        payload = {
            "incident_id": data.get("incident_id") or "",
            "cleared_by": data.get("cleared_by") or "",
            "ts": data.get("ts") or utcnow().isoformat(timespec="seconds"),
        }
        # The same nodes as the start: a hand-written node never got a duress
        # start, so it must not get an unmatched clear either.
        keep = withhold_duress_from_node(
            self.storage.get_sos_config(), with_private_facts(self.hass, self.storage, data),
        )
        if keep is None:
            await self._dispatch_outgoing("sos_cleared", payload)
        else:
            await self._dispatch_outgoing("sos_cleared", payload, device_filter=keep)

    async def _on_pairing_event(self, event: Event, key: str) -> None:
        if not self._accept_private_event(event):
            return
        data = dict(event.data or {})
        try:
            expires_in = int(data.get("expires_in") or 0)
        except (TypeError, ValueError):
            expires_in = 0
        payload = {
            "result": data.get("result") or "",
            "sensor_id": data.get("sensor_id") or data.get("conflicting_sensor_id") or "",
            "expires_in": expires_in,
            "ts": data.get("ts") or utcnow().isoformat(timespec="seconds"),
        }
        if event.event_type.endswith("_succeeded"):
            payload["result"] = "success"
        elif event.event_type.endswith("_failed_duplicate"):
            payload["result"] = "duplicate"
        elif event.event_type.endswith("_failed"):
            payload["result"] = "failed"
        await self._dispatch_outgoing(key, payload)

    @staticmethod
    def _parse_command_expiry(value: Any) -> datetime:
        if not isinstance(value, str) or not value.strip():
            raise ValueError("expires_at_required")
        try:
            expiry = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
        except ValueError as exc:
            raise ValueError("expires_at_invalid") from exc
        if expiry.tzinfo is None or expiry.utcoffset() is None:
            raise ValueError("expires_at_invalid")
        return expiry.astimezone(timezone.utc)

    @staticmethod
    def _control_command_code(data: dict[str, Any]) -> str | None:
        code = data.get("pin")
        if code is None:
            code = data.get("code")
        if code is None and isinstance(data.get("payload"), dict):
            code = data["payload"].get("pin") or data["payload"].get("code")
        return None if code in (None, "") else str(code)

    async def _claim_control_command(
        self, device: dict, key: str, data: dict[str, Any]
    ) -> tuple[str, str, datetime, dict[str, Any] | None]:
        nested = data.get("payload") if isinstance(data.get("payload"), dict) else {}
        raw_id = data.get("pending_action_id") or data.get("request_id") or nested.get("pending_action_id")
        if not isinstance(raw_id, str) or not raw_id.strip() or len(raw_id) > 128:
            raise ValueError("command_id_required")
        request_id = raw_id.strip()
        source = str(data.get("source") or "esphome_alarm_panel").strip()[:128]
        expiry = self._parse_command_expiry(data.get("expires_at") or nested.get("expires_at"))
        now = datetime.now(timezone.utc)
        ledger_key = hashlib.sha256(f"{source}\0{request_id}".encode("utf-8")).hexdigest()
        code = self._control_command_code(data)
        code_digest = hmac.new(
            self._command_code_key, f"{ledger_key}\0{code or ''}".encode("utf-8"), hashlib.sha256
        ).digest()
        async with self._command_lock:
            manager = self.storage.get_esphome_manager()
            ledger = manager.setdefault("command_ledger", {})
            for entry_key, entry in list(ledger.items()):
                try:
                    retain_until = datetime.fromisoformat(
                        str(entry.get("retain_until") or "").replace("Z", "+00:00")
                    )
                except (AttributeError, TypeError, ValueError):
                    retain_until = now - timedelta(seconds=1)
                if retain_until.tzinfo is None:
                    retain_until = retain_until.replace(tzinfo=timezone.utc)
                if retain_until <= now:
                    ledger.pop(entry_key, None)
            for entry_key in self._command_code_digests.keys() - ledger.keys():
                self._command_code_digests.pop(entry_key, None)
            previous = ledger.get(ledger_key)
            if isinstance(previous, dict):
                if (
                    previous.get("action") != key
                    or previous.get("managed_device_id") != device.get("managed_id")
                    or previous.get("expires_at") != expiry.isoformat()
                ):
                    raise ValueError("command_id_conflict")
                last_digest = self._command_code_digests.get(ledger_key)
                retry_with_new_code = bool(
                    previous.get("status") == "completed"
                    and isinstance(previous.get("outcome"), dict)
                    and not previous["outcome"].get("accepted")
                    and previous["outcome"].get("reason") in _RETRYABLE_CODE_REASONS
                    and code
                    and last_digest is not None
                    and not hmac.compare_digest(last_digest, code_digest)
                )
                if (
                    not retry_with_new_code
                    and previous.get("status") == "completed"
                    and isinstance(previous.get("outcome"), dict)
                ):
                    return request_id, source, expiry, copy.deepcopy(previous["outcome"])
                if not retry_with_new_code:
                    raise ValueError("outcome_unknown")
            if expiry <= now:
                raise ValueError("command_expired")
            if expiry > now + timedelta(seconds=ESPHOME_COMMAND_MAX_FUTURE_SECONDS):
                raise ValueError("expires_at_invalid")
            if ledger_key not in ledger and len(ledger) >= ESPHOME_COMMAND_LEDGER_LIMIT:
                raise ValueError("command_ledger_full")
            original = copy.deepcopy(ledger)
            ledger[ledger_key] = {
                "action": key,
                "managed_device_id": str(device.get("managed_id") or "")[:128],
                "status": "claimed",
                "expires_at": expiry.isoformat(),
                "claimed_at": now.isoformat(),
                "retain_until": (expiry + timedelta(seconds=ESPHOME_COMMAND_RETENTION_SECONDS)).isoformat(),
            }
            try:
                await self.storage.save(emit_event=False)
            except Exception as exc:
                ledger.clear()
                ledger.update(original)
                raise ValueError("command_persistence_unavailable") from exc
            self._command_code_digests[ledger_key] = code_digest
        return request_id, source, expiry, None

    async def _complete_control_command(
        self, source: str, request_id: str, outcome: dict[str, Any]
    ) -> None:
        ledger_key = hashlib.sha256(f"{source}\0{request_id}".encode("utf-8")).hexdigest()
        async with self._command_lock:
            ledger = self.storage.get_esphome_manager().setdefault("command_ledger", {})
            record = ledger.get(ledger_key)
            if not isinstance(record, dict):
                return
            original = copy.deepcopy(record)
            record["status"] = "completed"
            record["completed_at"] = datetime.now(timezone.utc).isoformat()
            record["outcome"] = {
                "accepted": bool(outcome.get("accepted")),
                "reason": str(outcome.get("reason") or "")[:96],
                "message": str(outcome.get("message") or "")[:160],
                "lockout_active": bool(outcome.get("lockout_active")),
                "lockout_remaining": int(outcome.get("lockout_remaining") or 0),
            }
            try:
                await self.storage.save(emit_event=False)
            except Exception:
                # The durable claim remains unresolved, so restart recovery will
                # return outcome_unknown rather than replaying the action.
                record.clear()
                record.update(original)
                _LOGGER.error(
                    "home_alarm: ESPHome command outcome persistence failed source=%s request_id_hash=%s",
                    source,
                    ledger_key[:12],
                )

    def _retired_device_is_current(self, retired: dict) -> bool:
        managed_id = str(retired.get("managed_id") or "").strip()
        tombstone = self.storage.get_esphome_manager().get(
            "suppression_tombstones", {}
        ).get(managed_id)
        if not isinstance(tombstone, dict):
            return False
        return all(
            hmac.compare_digest(
                str(retired.get(field) or "").strip(),
                str(tombstone.get(field) or "").strip(),
            )
            for field in (
                "managed_id", "owner_incarnation_id", "ha_device_id",
                "esphome_node_name",
            )
        )

    async def async_ensure_retired_fingerprint_callback(self, retired: dict) -> bool:
        """Register an exact-tombstone result path for destructive cleanup only."""
        if not self._retired_device_is_current(retired):
            return False
        node = str(retired.get("esphome_node_name") or "").strip()
        service = f"{node}_fingerprint_module_result"
        if service in self._registered_services:
            return self.hass.services.has_service(INCOMING_ACTION_DOMAIN, service)
        if self.hass.services.has_service(INCOMING_ACTION_DOMAIN, service):
            return False
        snapshot = copy.deepcopy(retired)
        generation = self._generation

        async def handler(call: ServiceCall) -> None:
            await async_require_trusted_service_caller(
                self.hass, call, "retired ESPHome fingerprint cleanup result"
            )
            if generation != self._generation or not self._retired_device_is_current(snapshot):
                return
            manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
            if manager and hasattr(manager, "async_handle_fingerprint_module_result"):
                await manager.async_handle_fingerprint_module_result({
                    **dict(call.data or {}),
                    "managed_device_id": snapshot.get("managed_id"),
                    "owner_incarnation_id": snapshot.get("owner_incarnation_id"),
                })

        self.hass.services.async_register(INCOMING_ACTION_DOMAIN, service, handler)
        self._registered_services.add(service)
        self._incoming_service_owners[service] = str(snapshot.get("managed_id") or "")
        return True

    async def async_call_retired_fingerprint_service(
        self, retired: dict, key: str, payload: dict[str, Any] | None = None
    ) -> bool:
        """Call only cleanup actions belonging to an exact persisted tombstone."""
        allowed = {
            "fingerprint_delete", "fingerprint_delete_all",
            "fingerprint_module_control",
        }
        if key not in allowed or not self._retired_device_is_current(retired):
            return False
        generation = self._generation
        if key == "fingerprint_module_control" and not await self.async_ensure_retired_fingerprint_callback(retired):
            return False
        node = str(retired.get("esphome_node_name") or "").strip()
        service = f"{node}_{key}"
        deadline = time.monotonic() + 2.0
        while not self.hass.services.has_service(ESPHOME_DOMAIN, service):
            if time.monotonic() >= deadline:
                return False
            await asyncio.sleep(0.1)
        if generation != self._generation or not self._retired_device_is_current(retired):
            return False
        return await self._call_device_service(
            retired, key, dict(payload or {}), blocking=True,
            force_probe=True, schedule_recovery=False, require_current=False,
        )

    async def _handle_incoming(
        self,
        device: dict,
        key: str,
        call: ServiceCall,
        generation: int | None = None,
    ) -> None:
        await async_require_trusted_service_caller(
            self.hass,
            call,
            f"ESPHome alarm peripheral intent {key}",
        )
        # Registered handlers intentionally capture immutable snapshots, but
        # lifecycle state may change before an in-flight call reaches us.
        # Re-resolve ownership and enablement at the authority boundary so a
        # removed/disabled panel cannot act through a stale service handler.
        resolver = getattr(self, "_current_device_for_snapshot", None)
        if callable(resolver):
            current_device = resolver(device, generation=generation)
        else:
            current_device = self._current_recovery_device(
                self._recovery_key(device), device
            )
            if current_device and any(
                str(current_device.get(field) or "") != str(device.get(field) or "")
                for field in (
                    "managed_id", "esphome_node_name", "ha_device_id",
                    "owner_incarnation_id", "role",
                )
            ):
                current_device = None
        if current_device is None:
            _LOGGER.warning(
                "home_alarm: rejected incoming ESPHome service from inactive or replaced managed node=%s key=%s",
                self._recovery_key(device),
                key,
            )
            return
        device = current_device
        if key != "rf_sensor_event":
            # A radio message only counts once the RF Bridge accepts it.
            self._record_inbound_activity(str(device.get("managed_id") or ""))
        service_data = dict(call.data or {})
        # Any accepted inbound action proves the native API path is live. This
        # also covers ESPHome dropping its first on-connect action before Home
        # Assistant has subscribed: the reader's later status heartbeat (or
        # any other trusted inbound message) reopens outbound retry gates.
        genuine_reconnect = self._observe_node_connected(
            device,
            source=str(service_data.get("source") or key or "incoming"),
        )
        fingerprint_boot_changed = False
        # Automations and the MQTT mirror read these events.
        public_service_data = public_node_intent_payload(
            service_data, self.storage.get_sos_config()
        ) if key == "keypad_intent" else service_data
        if key == "credential_scan_v2":
            # The raw UID, NDEF message and HA tag UUID are credential
            # presentation material. Keep them only on the dedicated internal
            # credential ingress below; generic runtime events must remain
            # safe for diagnostics and user automations.
            public_service_data = {
                field: value
                for field, value in service_data.items()
                if field not in {"credential_value", "ndef_hex", "ha_tag_uuid"}
            }
            public_service_data.update({
                "credential_value": "[redacted]",
                "ndef_hex": "[redacted]",
                "ha_tag_uuid": "[redacted]" if service_data.get("ha_tag_uuid") else "",
            })
        intent_payload = {
            "managed_id": device.get("managed_id"),
            "label": device.get("label"),
            "role": device.get("role"),
            "esphome_node_name": device.get("esphome_node_name"),
            "intent": key,
            "payload": public_service_data,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        self.hass.bus.async_fire("home_alarm_esphome_intent", public_device_event(intent_payload))

        if device.get("role") in {"alarm_panel", "credential_reader"} and key in {
            "status_ping", "credential_scan", "credential_scan_v2", "reader_status",
            "fingerprint_enrollment_progress", "fingerprint_enrollment_result",
            "fingerprint_module_result", "fingerprint_firmware_status_v2",
            "reader_feedback_acknowledged",
            "keypad_intent",
        }:
            managed_id = str(device.get("managed_id") or "")
            runtime = self._reader_runtime.setdefault(managed_id, {})
            runtime["last_activity_at"] = intent_payload["ts"]
            runtime["last_event"] = key
            if key in {"credential_scan", "credential_scan_v2"}:
                runtime["last_reader_channel"] = str(service_data.get("reader_channel") or "")[:32]
                runtime["last_credential_type"] = str(service_data.get("credential_type") or "")[:24]
            elif key in {"status_ping", "reader_status", "fingerprint_firmware_status_v2"}:
                runtime["status"] = str(service_data.get("status") or "online")[:32]
                runtime["last_status_at"] = intent_payload["ts"]
                manifest = self._fingerprint_manifest_from_payload(service_data)
                if manifest is not None:
                    manifest.update({
                        "managed_device_id": managed_id,
                        "owner_incarnation_id": str(
                            device.get("owner_incarnation_id") or ""
                        )[:96],
                        "ha_device_id": str(device.get("ha_device_id") or "")[:96],
                        "node": str(device.get("esphome_node_name") or "")[:96],
                    })
                    previous = runtime.get("fingerprint_firmware")
                    fingerprint_boot_changed = bool(
                        isinstance(previous, dict)
                        and previous.get("boot_session")
                        and manifest.get("boot_session")
                        and previous.get("boot_session") != manifest.get("boot_session")
                    )
                    same_boot = bool(
                        isinstance(previous, dict)
                        and manifest.get("boot_session")
                        and previous.get("boot_session") == manifest.get("boot_session")
                    )
                    if (
                        same_boot
                        and int(manifest.get("sequence") or 0)
                        <= int(previous.get("sequence") or 0)
                    ):
                        # A delayed heartbeat must never replace a newer
                        # correlated response or reopen fingerprint readiness.
                        manifest = None
                if manifest is not None:
                    previous_manifest = runtime.get("fingerprint_firmware")
                    security_identity_fields = (
                        "boot_session",
                        "security_method",
                        "native_stage",
                        "component_kind",
                        "component_version",
                        "protocol_version",
                        "contract_revision",
                        "component_protocol_version",
                        "release_tag",
                        "release_commit",
                        "inventory_capability",
                        "enrollment_capability",
                    )
                    security_identity_changed = bool(
                        not isinstance(previous_manifest, dict)
                        or any(
                            previous_manifest.get(field) != manifest.get(field)
                            for field in security_identity_fields
                        )
                        or set(previous_manifest.get("operations") or [])
                        != set(manifest.get("operations") or [])
                    )
                    if security_identity_changed:
                        self._fingerprint_readiness_attempted.discard(managed_id)
                    runtime["fingerprint_firmware"] = manifest
                    request_id = str(manifest.get("request_id") or "")
                    waiter_key = (
                        f"{managed_id}:"
                        f"{str(device.get('owner_incarnation_id') or '').strip()}"
                    )
                    pending = self._fingerprint_manifest_waiters.get(waiter_key)
                    if (
                        key == "fingerprint_firmware_status_v2"
                        and pending
                        and request_id
                        and pending[0] == request_id
                        and manifest.get("boot_session")
                        and int(manifest.get("sequence") or 0) > 0
                    ):
                        waiter = pending[1]
                        if not waiter.done():
                            waiter.set_result(dict(manifest))

        if key in _CONTROL_SERVICE_MAP:
            await self._handle_control_intent(
                device, key, service_data, generation=generation,
                # Hardware calls carry no user. A person using the service does.
                hardware_origin=not getattr(getattr(call, "context", None), "user_id", None),
            )
        elif key == "rf_sensor_event":
            await self._handle_rf_sensor_ingress(device, service_data)
        elif key == "pairing_signal":
            self.hass.bus.async_fire("home_alarm_esphome_pairing_signal", intent_payload)
        elif key == "status_ping":
            self.hass.bus.async_fire("home_alarm_esphome_status_ping", intent_payload)
            transport = self._transport_runtime.setdefault(
                str(device.get("managed_id") or ""), {}
            )
            transport["boot_announcement"] = "received"
            credential_inputs = {
                value.strip().lower()
                for value in str(service_data.get("credential_inputs") or "").split(",")
                if value.strip()
            }
            credential_manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
            if credential_inputs.intersection({"rc522", "pn532", "pn532_ndef_v2", "fingerprint"}) and credential_manager and hasattr(
                credential_manager, "async_ensure_esphome_reader"
            ):
                try:
                    await credential_manager.async_ensure_esphome_reader(
                        str(device.get("managed_id") or ""),
                        owner_incarnation_id=str(
                            device.get("owner_incarnation_id") or ""
                        ),
                        esphome_node_name=device.get("esphome_node_name"),
                        credential_inputs=credential_inputs,
                        firmware_manifest=(
                            self._reader_runtime.get(str(device.get("managed_id") or ""), {})
                            .get("fingerprint_firmware")
                        ),
                        allow_create=False,
                    )
                except Exception:
                    _LOGGER.exception(
                        "home_alarm: failed to provision advertised NFC reader for %s",
                        device.get("managed_id"),
                    )
            if "fingerprint" in credential_inputs:
                self._schedule_fingerprint_readiness(
                    device,
                    genuine_reconnect=(genuine_reconnect or fingerprint_boot_changed),
                )
            if "alarm_state_update" in (device.get("services") or {}).get("outgoing", []):
                if str(service_data.get("source") or "") == "boot_announcement":
                    # The probe callback is the transport verdict. A complete
                    # state/policy/trigger/SOS sync may involve several actions,
                    # so acknowledge this boot announcement promptly and perform
                    # the authoritative push in its own single-flight task.
                    boot_id = str(service_data.get("boot_id") or "")[:64]
                    if not boot_id or boot_id != transport.get("boot_id") or transport.get("synchronization") != "ready":
                        if boot_id:
                            transport["boot_id"] = boot_id
                        self._schedule_transport_sync(device)
                elif await self._async_sync_current_security_state(device):
                    transport["synchronization"] = "ready"
                    transport["synchronization_reason"] = "ready"
                    self._cancel_node_recovery(device, recovered=True)
                else:
                    transport["synchronization"] = "unavailable"
                    transport["synchronization_reason"] = (
                        "required_action_unavailable"
                    )
                    self._schedule_node_recovery(device)
        elif key == "keypad_intent":
            self.hass.bus.async_fire("home_alarm_esphome_keypad_intent", intent_payload)
            payload = service_data
            if isinstance(service_data.get("payload"), dict):
                payload = service_data["payload"]
            if str(payload.get("intent") or "").strip() in {"hidden_action", "sos", "duress"}:
                await self._handle_hidden_action_intent(device, payload)
            elif str(payload.get("intent") or "").strip() == "pairing_start":
                await self._handle_pairing_intent(device, payload, call)
        elif key in {"credential_scan", "credential_scan_v2"}:
            await self._handle_credential_scan(
                device, service_data, contract_version=2 if key == "credential_scan_v2" else 1
            )
        elif key in {"fingerprint_enrollment_progress", "fingerprint_enrollment_result"}:
            self.hass.bus.async_fire(f"home_alarm_esphome_{key}", intent_payload)
            result = str(service_data.get("result") or "").strip().lower()
            legacy_intent = (
                "fingerprint_enrollment_scan"
                if key == "fingerprint_enrollment_progress"
                else "fingerprint_enrollment_done"
                if result in {"done", "success", "completed"}
                else "fingerprint_enrollment_cancelled"
                if result in {"cancelled", "canceled"}
                else "fingerprint_enrollment_failed"
            )
            self.hass.bus.async_fire(
                "home_alarm_esphome_keypad_intent",
                {
                    **intent_payload,
                    "intent": legacy_intent,
                    "payload": {**service_data, "intent": legacy_intent},
                },
            )
        elif key == "fingerprint_module_result":
            manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
            if manager and hasattr(manager, "async_handle_fingerprint_module_result"):
                await manager.async_handle_fingerprint_module_result({
                    **service_data,
                    "managed_device_id": device.get("managed_id"),
                    "owner_incarnation_id": device.get("owner_incarnation_id"),
                })
        elif key == "fingerprint_firmware_status_v2":
            self.hass.bus.async_fire(
                "home_alarm_esphome_fingerprint_firmware_status_v2",
                intent_payload,
            )
        elif key in {"reader_status", "reader_feedback_acknowledged"}:
            # Runtime observations are intentionally event-backed: frequent
            # reader heartbeats/progress must never amplify storage writes.
            self.hass.bus.async_fire(f"home_alarm_esphome_{key}", intent_payload)
            if key == "reader_status":
                transport = self._transport_runtime.setdefault(
                    str(device.get("managed_id") or ""), {}
                )
                transport["boot_announcement"] = "received"
                if "fingerprint_status_request" not in (device.get("services") or {}).get("outgoing", []):
                    transport["synchronization"] = "ready"
                self._schedule_fingerprint_readiness(
                    device,
                    genuine_reconnect=(genuine_reconnect or fingerprint_boot_changed),
                )

    async def _handle_credential_scan(
        self, device: dict, data: dict[str, Any], *, contract_version: int = 1
    ) -> None:
        credential_type = str(data.get("credential_type") or "").strip().lower()
        value = str(data.get("credential_value") or "").strip()
        channel = str(data.get("reader_channel") or "").strip().lower()
        sequence_id = str(data.get("sequence_id") or "").strip()[:128]
        if credential_type not in {"nfc", "rfid", "fingerprint"} or not value or not sequence_id:
            _LOGGER.warning(
                "home_alarm: rejected malformed credential scan from %s",
                device.get("managed_id"),
            )
            return
        if contract_version == 2:
            ndef_status = str(data.get("ndef_status") or "").strip().lower()
            ndef_hex = str(data.get("ndef_hex") or "").strip().lower()
            try:
                uid_byte_length = int(data.get("uid_byte_length"))
                ndef_record_count = int(data.get("ndef_record_count"))
            except (TypeError, ValueError):
                return
            if (
                channel != "pn532"
                or not str(data.get("scan_nonce") or "").strip()
                or ndef_status not in {"read", "absent", "unreadable", "unsupported", "malformed", "too_large"}
                or uid_byte_length not in {4, 7, 10}
                or ndef_record_count < 0
                or ndef_record_count > 4
                or len(ndef_hex) > 4096
                or (ndef_hex and (len(ndef_hex) % 2 or any(ch not in "0123456789abcdef" for ch in ndef_hex)))
            ):
                _LOGGER.warning("home_alarm: rejected malformed credential scan v2 from %s", device.get("managed_id"))
                return
        if credential_type in {"nfc", "rfid"}:
            payload = {
                "intent": "rfid_tag",
                "tag_uid": value,
                "reader_type": channel if channel in {"rc522", "pn532"} else "rc522",
                "sequence_id": sequence_id,
                "event_id": sequence_id,
                "scan_nonce": str(data.get("scan_nonce") or sequence_id)[:128],
                "source": str(data.get("source") or "credential_reader"),
            }
            if contract_version == 2:
                payload.update({
                    "scan_contract_version": 2,
                    "uid_byte_length": uid_byte_length,
                    "tag_technology": str(data.get("tag_technology") or "")[:64],
                    "ndef_status": ndef_status,
                    "ndef_hex": ndef_hex,
                    "ndef_record_count": ndef_record_count,
                    "ha_tag_uuid": str(data.get("ha_tag_uuid") or "")[:64],
                    "requested_action": str(data.get("requested_action") or "")[:64],
                    "pending_action_id": str(data.get("pending_action_id") or "")[:128],
                    "expires_at": str(data.get("expires_at") or "")[:64],
                })
        else:
            try:
                normalized_value = value[5:] if value.lower().startswith("slot:") else value
                finger_id = int(normalized_value)
                confidence = int(data.get("confidence") or 0)
            except (TypeError, ValueError):
                _LOGGER.warning(
                    "home_alarm: rejected malformed fingerprint scan from %s",
                    device.get("managed_id"),
                )
                return
            payload = {
                "intent": "fingerprint_matched",
                "finger_id": finger_id,
                "confidence": confidence,
                "reader_type": "fingerprint",
                "sequence_id": sequence_id,
                "event_id": sequence_id,
                "source": str(data.get("source") or "credential_reader"),
            }
        self.hass.bus.async_fire(
            "home_alarm_esphome_keypad_intent",
            {
                "managed_id": device.get("managed_id"),
                "label": device.get("label"),
                "role": device.get("role"),
                "esphome_node_name": device.get("esphome_node_name"),
                "intent": payload["intent"],
                "payload": payload,
                "ts": utcnow().isoformat(timespec="seconds"),
            },
        )

    async def _handle_control_intent(
        self,
        device: dict,
        key: str,
        data: dict[str, Any],
        *,
        generation: int | None = None,
        hardware_origin: bool = False,
    ) -> None:
        try:
            pending_action_id, source, expiry, previous = await self._claim_control_command(
                device, key, data
            )
        except ValueError as exc:
            reason = str(exc)
            nested = data.get("payload") if isinstance(data.get("payload"), dict) else {}
            pending_action_id = str(
                data.get("pending_action_id")
                or data.get("request_id")
                or nested.get("pending_action_id")
                or ""
            ).strip()[:128]
            await self._send_command_result(
                device,
                request_id=pending_action_id,
                result=(
                    "expired" if reason == "command_expired"
                    else "error" if reason in {
                        "command_persistence_unavailable", "outcome_unknown"
                    }
                    else "rejected"
                ),
                action=key,
                reason=reason,
                message=(
                    "Command expired" if reason == "command_expired"
                    else "Command outcome is unknown" if reason == "outcome_unknown"
                    else "Protected command rejected"
                ),
                lockout_seconds=0,
            )
            return
        if previous is not None:
            await self._send_card_command_result(
                device, key, previous, request_id=pending_action_id
            )
            return

        captured = copy.deepcopy(device)

        def execution_guard() -> str | None:
            if datetime.now(timezone.utc) >= expiry:
                return "command_expired"
            if self._current_device_for_snapshot(
                captured, generation=generation
            ) is None:
                return "device_identity_changed"
            return None

        if key != "disarm" and self._current_alarm_state_payload().get("alarm_state") == "triggered":
            outcome = {
                "accepted": False,
                "reason": "disarm_required_while_triggered",
                "message": "Disarm first",
            }
            await self._complete_control_command(source, pending_action_id, outcome)
            await self._send_card_command_result(
                device, key, outcome, request_id=pending_action_id
            )
            return
        code = self._control_command_code(data)
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        if not alarm_entity or not hasattr(alarm_entity, "async_execute_card_command"):
            outcome = {
                "accepted": False,
                "reason": "alarm_unavailable",
                "message": "Alarm unavailable",
            }
            await self._complete_control_command(source, pending_action_id, outcome)
            await self._send_card_command_result(
                device, key, outcome, request_id=pending_action_id
            )
            return
        try:
            result = await alarm_entity.async_execute_card_command(
                key,
                code=code,
                source="esphome_alarm_panel",
                request_id=pending_action_id,
                source_context={
                    "source": source,
                    "credential_interactive": True,
                    "managed_device_id": device.get("managed_id"),
                    "esphome_node_name": device.get("esphome_node_name"),
                    "pending_action_id": pending_action_id,
                    "source_detail": data.get("source"),
                },
                execution_guard=execution_guard,
                **(
                    {"physical_panel_id": device.get("managed_id")}
                    if hardware_origin and device.get("role") == "alarm_panel"
                    else {}
                ),
            )
            await self._complete_control_command(source, pending_action_id, result)
            await self._send_card_command_result(device, key, result, request_id=pending_action_id)
        except Exception:  # noqa: BLE001
            _LOGGER.exception(
                "home_alarm: ESPHome control intent failed for %s (%s)",
                device.get("managed_id"),
                key,
            )
            result = {"accepted": False, "reason": "exception", "message": "Action failed"}
            await self._complete_control_command(source, pending_action_id, result)
            await self._send_card_command_result(
                device, key, result, request_id=pending_action_id
            )

    async def _handle_pairing_intent(self, device: dict, data: dict[str, Any], call: ServiceCall) -> None:
        """Start pairing with the same administrator check as the RF UI.

        Starting pairing is Config Lock exempt (it only opens a listening
        window); saving a pairing result is what Config Lock protects.
        """
        request_id = str(data.get("pending_action_id") or "").strip()
        result, reason = "accepted", ""
        try:
            if device.get("role") != "alarm_panel":
                raise HomeAssistantError("pairing_role_not_allowed")
            authorization = {
                field: data[field] for field in ("config_lock_secret", "config_lock_method")
                if field in data
            }
            service_task = asyncio.ensure_future(
                self.hass.services.async_call(
                    DOMAIN, "rf_bridge_start_pairing", authorization,
                    blocking=True, context=call.context,
                )
            )
            try:
                await asyncio.wait_for(
                    asyncio.shield(service_task),
                    timeout=ESPHOME_DELIVERY_CALL_TIMEOUT_SECONDS,
                )
            except asyncio.TimeoutError:
                service_task.add_done_callback(_consume_late_esphome_service_result)
                raise
        except asyncio.TimeoutError:
            result, reason = "outcome_unknown", "pairing_delivery_outcome_unknown"
        except Exception:  # noqa: BLE001 - never expose authorization details
            result, reason = "rejected", "pairing_unavailable_or_not_authorized"
        await self._send_command_result(
            device, result=result, action="pairing_start", reason=reason,
            message=(
                "Pairing started"
                if result == "accepted"
                else "Pairing result unknown"
                if result == "outcome_unknown"
                else "Pairing unavailable"
            ),
            request_id=request_id,
        )

    async def _handle_hidden_action_intent(self, device: dict, data: dict[str, Any]) -> None:
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        action_id = str(data.get("pending_action_id") or data.get("request_id") or "").strip()
        intent = str(data.get("intent") or "hidden_action").strip()
        profile = str(data.get("profile") or ("duress" if intent == "duress" else "sos")).strip()
        if profile not in {"duress", "sos"}:
            profile = "sos"
        sos_config = self.storage.get_sos_config()
        configured = (
            sos_config.get("duress_behavior") or sos_config.get("pin_behavior") or "silent_duress"
            if profile == "duress"
            else sos_config.get("sos_behavior") or "loud_panic"
        )
        behavior = str(data.get("behavior") or configured).strip()
        gesture = str(data.get("gesture") or data.get("source") or intent).strip()
        if not alarm_entity or not hasattr(alarm_entity, "_trigger_sos"):
            await self._send_command_result(
                device,
                request_id=action_id,
                result="error",
                action=intent,
                reason="alarm_unavailable",
                message="Action failed",
                lockout_seconds=0,
            )
            return
        try:
            accepted = await alarm_entity._trigger_sos(
                "esphome",
                {
                    "source": "esphome_alarm_panel",
                    "managed_device_id": device.get("managed_id"),
                    "esphome_node_name": device.get("esphome_node_name"),
                    "pending_action_id": action_id,
                    "gesture": gesture,
                    "profile": profile,
                    "intent": intent,
                },
                behavior,
                initiated_by="esphome_alarm_panel",
            )
            await self._send_command_result(
                device,
                request_id=action_id,
                result="accepted" if accepted else "rejected",
                action=intent,
                reason="" if accepted else "sos_unavailable",
                message="Action sent" if accepted else "Action failed",
                lockout_seconds=0,
            )
        except Exception:  # noqa: BLE001
            _LOGGER.exception("home_alarm: ESPHome hidden action failed for %s", device.get("managed_id"))
            await self._send_command_result(
                device,
                request_id=action_id,
                result="error",
                action=intent,
                reason="exception",
                message="Action failed",
                lockout_seconds=0,
            )

    async def _send_card_command_result(self, device: dict, action: str, result: dict[str, Any], *, request_id: str = "") -> None:
        reason = str(result.get("reason") or "").strip()
        accepted = bool(result.get("accepted"))
        if accepted:
            result_value = "accepted"
        elif reason == "command_expired":
            result_value = "expired"
        elif reason == "invalid_code":
            result_value = "invalid_pin"
        elif reason == "lockout_active" or result.get("lockout_active"):
            result_value = "locked_out"
        elif reason in {"missing_code", "permission_denied", "mode_disabled", "command_not_allowed", "not_allowed"}:
            result_value = "rejected"
        else:
            result_value = "error" if reason in {"exception", "alarm_unavailable"} else "rejected"
        await self._send_command_result(
            device,
            result=result_value,
            request_id=request_id,
            action=action,
            reason=reason,
            message=str(result.get("message") or ""),
            lockout_seconds=int(result.get("lockout_remaining") or 0),
            ts=str(result.get("timestamp") or ""),
        )

    async def _send_command_result(
        self,
        device: dict,
        *,
        result: str,
        action: str,
        reason: str = "",
        message: str = "",
        lockout_seconds: int = 0,
        ts: str = "",
        request_id: str = "",
    ) -> bool:
        services = device.get("services") if isinstance(device.get("services"), dict) else {}
        if "command_result" not in services.get("outgoing", []):
            return False
        return await self._call_device_service(
            device,
            "command_result",
            {
                "request_id": request_id,
                "result": result,
                "action": action,
                "reason": reason,
                "message": message,
                "lockout_seconds": int(lockout_seconds or 0),
                "ts": ts or utcnow().isoformat(timespec="seconds"),
            },
            blocking=True,
        )

    def _extract_first_payload_object(self, data: dict[str, Any]) -> dict[str, Any]:
        payload = data.get("payload")
        if isinstance(payload, dict):
            return dict(payload)
        if isinstance(payload, str):
            try:
                decoded = json.loads(payload)
                if isinstance(decoded, list) and decoded and isinstance(decoded[0], dict):
                    return dict(decoded[0])
                if isinstance(decoded, dict):
                    return decoded
            except json.JSONDecodeError:
                return {}
        return {}

    async def _handle_rf_sensor_ingress(self, device: dict, data: dict[str, Any]) -> None:
        managed_id = str(
            device.get("managed_id") or device.get("esphome_node_name") or "unknown"
        )
        rf_bridge_manager = self.hass.data.get(DOMAIN, {}).get("rf_bridge_manager")
        payload_obj = self._extract_first_payload_object(data)
        semantic_hint = any(
            key in data for key in ("sensor_id", "sensor_name", "sensor_type", "event", "state")
        ) or any(
            key in payload_obj for key in ("sensor_id", "sensor_name", "sensor_type", "event", "state")
        )
        raw_payload = data.get("payload")
        raw_candidate = (
            isinstance(raw_payload, (str, list))
            or (isinstance(raw_payload, dict) and "frames" in raw_payload)
        )
        if raw_candidate:
            if not rf_bridge_manager:
                self._record_relay_ingress(
                    managed_id,
                    accepted=False,
                    reason="rf_bridge_disabled",
                )
                raise HomeAssistantError("rf_bridge_disabled")
            try:
                await rf_bridge_manager.async_handle_relay_ingress(device, data)
            except (ValueError, RuntimeError) as exc:
                reason = str(exc.args[0] if exc.args else "rf_ingress_rejected")
                if not re.fullmatch(r"[a-z0-9_]{1,96}", reason):
                    reason = "rf_ingress_rejected"
                self._record_relay_ingress(
                    managed_id,
                    accepted=False,
                    reason=reason,
                )
                raise HomeAssistantError(reason) from exc
            except HomeAssistantError:
                self._record_relay_ingress(
                    managed_id,
                    accepted=False,
                    reason="rf_ingress_rejected",
                )
                raise
            except Exception as exc:  # noqa: BLE001
                self._record_relay_ingress(
                    managed_id,
                    accepted=False,
                    reason="rf_ingress_processing_failed",
                )
                _LOGGER.exception(
                    "home_alarm: integrated relay RF ingress failed for %s",
                    managed_id,
                )
                raise HomeAssistantError("rf_ingress_processing_failed") from exc
            self._record_relay_ingress(
                managed_id,
                accepted=True,
                reason="accepted",
            )
            return

        if not semantic_hint:
            self._record_relay_ingress(
                managed_id,
                accepted=False,
                reason="rf_ingress_ambiguous",
            )
            raise HomeAssistantError("rf_ingress_ambiguous")

        sensor_id = (
            data.get("sensor_id")
            or data.get("variant")
            or payload_obj.get("variant")
            or payload_obj.get("code")
            or f"{device.get('esphome_node_name')}_rf"
        )
        sensor_id = str(sensor_id)
        sensor_name = str(data.get("sensor_name") or sensor_id)
        sensor_type = str(data.get("sensor_type") or "rf")
        sensor_event = str(data.get("event") or data.get("state") or "signal")
        sensor_state = data.get("state")
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        normalized = {
            "source_type": "esphome_manager",
            "source_id": device.get("managed_id"),
            "sensor_id": sensor_id,
            "sensor_name": sensor_name,
            "sensor_type": sensor_type,
            "event": sensor_event,
            "state": sensor_state,
            "alarm_state": getattr(alarm_entity, "_mode", None) if alarm_entity else None,
            "entity_id": None,
            "ts": str(data.get("ts") or utcnow().isoformat(timespec="seconds")),
            "raw": {
                "managed_id": device.get("managed_id"),
                "esphome_node_name": device.get("esphome_node_name"),
                "service_data": data,
            },
        }
        self.hass.bus.async_fire("home_alarm_esphome_rf_sensor_event", normalized)
        if alarm_entity:
            await alarm_entity._process_normalized_sensor_event(normalized)
        else:
            _LOGGER.warning("home_alarm: alarm entity not ready; ESPHome RF ingress was not processed")
        self._record_relay_ingress(
            managed_id,
            accepted=True,
            reason="accepted_legacy_semantic",
        )
