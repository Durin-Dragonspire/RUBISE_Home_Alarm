"""Validation shared by external-event configuration and runtime listeners."""

from __future__ import annotations

from typing import Any
import re


MAX_EXTERNAL_EVENT_SOURCES = 128
MAX_INPUT_ADAPTERS = 256
MAX_EXTERNAL_EVENT_TEXT_LENGTH = 128
EXTERNAL_EVENT_MAPPING_FIELDS = frozenset({
    "sensor_id", "sensor_name", "sensor_type", "state", "ts",
    "alarm_state", "variant", "confidence", "bridges",
})
# Home Assistant's bus commonly uses underscores, while integrations such as
# HTML5 also expose dotted event names. Keep control characters, whitespace,
# paths, and wildcard-like values out without rejecting valid HA names.
_EVENT_TYPE_RE = re.compile(r"^[A-Za-z0-9_.:-]+$")

# Custom outputs are emitted by RUBISE itself and consequently have no HA user
# context. They must never be allowed to impersonate events that internal
# consumers treat as integration/system-owned. The documented public
# home_alarm_notification output is intentionally exempt.
PUBLIC_CUSTOM_OUTPUT_EVENTS = frozenset({"home_alarm_notification"})
RESERVED_CUSTOM_OUTPUT_PREFIXES = (
    "home_alarm_",
    "rf_bridge_",
    "homeassistant_",
)
RESERVED_CUSTOM_OUTPUT_EVENTS = frozenset({
    "call_service",
    "component_loaded",
    "core_config_updated",
    "device_registry_updated",
    "entity_registry_updated",
    "html5_notification.closed",
    "html5_notification.clicked",
    "html5_notification.received",
    "mobile_app_notification_action",
    "mobile_app_notification_cleared",
    "mobile_app_notification_received",
    "service_registered",
    "service_removed",
    "state_changed",
    "tag_scanned",
})


def custom_output_event_type_is_safe(value: Any) -> bool:
    """Return whether a user-configured output cannot spoof trusted events."""
    event_type = str(value or "").strip()
    if event_type in PUBLIC_CUSTOM_OUTPUT_EVENTS:
        return True
    if event_type in RESERVED_CUSTOM_OUTPUT_EVENTS:
        return False
    return not event_type.startswith(RESERVED_CUSTOM_OUTPUT_PREFIXES)


def validate_custom_output_event_type(value: Any) -> str:
    """Return a safe custom output event name or raise a stable error code."""
    event_type = str(value or "").strip()
    if not event_type or not _EVENT_TYPE_RE.fullmatch(event_type):
        raise ValueError("invalid_custom_event_type")
    if not custom_output_event_type_is_safe(event_type):
        raise ValueError("reserved_event_type")
    return event_type


def validate_external_event_sources(value: Any) -> list[dict]:
    """Return *value* after validating the persisted listener contract."""
    if not isinstance(value, list):
        raise ValueError("External event sources must be a list")
    if len(value) > MAX_EXTERNAL_EVENT_SOURCES:
        raise ValueError(
            f"External event sources are limited to {MAX_EXTERNAL_EVENT_SOURCES}"
        )

    seen_ids: set[str] = set()
    for index, source in enumerate(value):
        prefix = f"External event source {index + 1}"
        if not isinstance(source, dict):
            raise ValueError(f"{prefix} must be an object")
        source_id = source.get("id")
        if not isinstance(source_id, str) or not source_id.strip():
            raise ValueError(f"{prefix} id is required")
        source_id = source_id.strip()
        if len(source_id) > MAX_EXTERNAL_EVENT_TEXT_LENGTH:
            raise ValueError(f"{prefix} id is too long")
        if source_id in seen_ids:
            raise ValueError(f"Duplicate external event source id: {source_id}")
        seen_ids.add(source_id)

        label = source.get("label")
        if not isinstance(label, str) or not label.strip():
            raise ValueError(f"{prefix} label is required")
        if len(label.strip()) > MAX_EXTERNAL_EVENT_TEXT_LENGTH:
            raise ValueError(f"{prefix} label is too long")

        event_type = source.get("event_type")
        if (
            not isinstance(event_type, str)
            or len(event_type) > MAX_EXTERNAL_EVENT_TEXT_LENGTH
            or not _EVENT_TYPE_RE.fullmatch(event_type)
        ):
            raise ValueError(
                f"{prefix} event_type contains unsupported characters"
            )
        if "enabled" in source and not isinstance(source.get("enabled"), bool):
            raise ValueError(f"{prefix} enabled must be true or false")

        mappings = source.get("field_mappings")
        if not isinstance(mappings, dict):
            raise ValueError(f"{prefix} field_mappings must be an object")
        unknown = set(mappings) - EXTERNAL_EVENT_MAPPING_FIELDS
        if unknown:
            raise ValueError(
                f"{prefix} has unknown field mappings: {', '.join(sorted(unknown))}"
            )
        for field_name, external_name in mappings.items():
            if external_name is None:
                continue
            if (
                not isinstance(external_name, str)
                or not external_name.strip()
                or len(external_name.strip()) > MAX_EXTERNAL_EVENT_TEXT_LENGTH
            ):
                raise ValueError(f"{prefix} mapping {field_name} is invalid")
        if not isinstance(mappings.get("sensor_id"), str) or not mappings["sensor_id"].strip():
            raise ValueError(f"{prefix} sensor_id mapping is required")
    return value


def validate_input_adapters(
    value: Any,
    *,
    managed_sensor_ids: set[str] | None = None,
) -> list[dict]:
    """Validate HA entity input adapters before listeners are replaced."""
    if not isinstance(value, list):
        raise ValueError("Input adapters must be a list")
    if len(value) > MAX_INPUT_ADAPTERS:
        raise ValueError(f"Input adapters are limited to {MAX_INPUT_ADAPTERS}")
    seen_ids: set[str] = set()
    for index, adapter in enumerate(value):
        prefix = f"Input adapter {index + 1}"
        if not isinstance(adapter, dict):
            raise ValueError(f"{prefix} must be an object")
        adapter_id = adapter.get("id")
        if not isinstance(adapter_id, str) or not adapter_id.strip():
            raise ValueError(f"{prefix} id is required")
        adapter_id = adapter_id.strip()
        if len(adapter_id) > MAX_EXTERNAL_EVENT_TEXT_LENGTH:
            raise ValueError(f"{prefix} id is too long")
        if adapter_id in seen_ids:
            raise ValueError(f"Duplicate input adapter id: {adapter_id}")
        seen_ids.add(adapter_id)
        if "enabled" in adapter and not isinstance(adapter.get("enabled"), bool):
            raise ValueError(f"{prefix} enabled must be true or false")
        entity_id = adapter.get("entity_id")
        if (
            not isinstance(entity_id, str)
            or len(entity_id) > MAX_EXTERNAL_EVENT_TEXT_LENGTH
            or not re.fullmatch(r"[a-z0-9_]+\.[a-z0-9_]+", entity_id)
        ):
            raise ValueError(f"{prefix} entity_id is invalid")
        target_id = adapter.get("target_sensor_id")
        if not isinstance(target_id, str) or not target_id.strip():
            raise ValueError(f"{prefix} target_sensor_id is required")
        if managed_sensor_ids is not None and target_id not in managed_sensor_ids:
            raise ValueError(f"{prefix} target sensor was not found")
        for field_name in ("active_states", "inactive_states", "event_types"):
            values = adapter.get(field_name, [])
            if not isinstance(values, list) or any(
                not isinstance(item, str)
                or not item.strip()
                or len(item) > MAX_EXTERNAL_EVENT_TEXT_LENGTH
                for item in values
            ):
                raise ValueError(f"{prefix} {field_name} must be a list of short strings")
    return value
