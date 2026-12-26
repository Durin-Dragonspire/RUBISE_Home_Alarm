"""Failure-safe MQTT binding diagnostics for RUBISE Home Alarm."""

from __future__ import annotations

import copy
import hashlib
import json
import logging
import re
import time
from collections import deque
from datetime import UTC, datetime, timedelta
from difflib import SequenceMatcher
from typing import Any

try:
    from .mqtt_runtime import match_sensor_ids, retained_policy
    from .sensor_states import ACTIVE_SENSOR_STATES, INACTIVE_SENSOR_STATES
except ImportError:  # Standalone evaluator tools.
    from mqtt_runtime import match_sensor_ids, retained_policy
    from sensor_states import ACTIVE_SENSOR_STATES, INACTIVE_SENSOR_STATES

_LOGGER = logging.getLogger(__name__)

DEFAULT_BUFFER_SIZE = 200
MAX_BUFFER_SIZE = 1000
MAX_PREVIEW_CHARS = 160
MAX_MQTT_PAYLOAD_BYTES = 16 * 1024
REJECTION_WINDOW_SECONDS = 60

SENSOR_TYPE_DEFAULT_MAPPINGS: dict[str, dict[str, list[str]]] = {
    "pir": {"active_payloads": ["ON"], "inactive_payloads": ["OFF"]},
    "motion": {"active_payloads": ["ON"], "inactive_payloads": ["OFF"]},
    "door": {"open_payloads": ["OPEN"], "closed_payloads": ["CLOSED"]},
    "contact": {"open_payloads": ["OPEN"], "closed_payloads": ["CLOSED"]},
    "window": {"open_payloads": ["OPEN"], "closed_payloads": ["CLOSED"]},
    "water": {"wet_payloads": ["WET"], "dry_payloads": ["DRY"]},
    "smoke": {"detected_payloads": ["DETECTED"], "clear_payloads": ["CLEAR"]},
    "co": {"detected_payloads": ["DETECTED"], "clear_payloads": ["CLEAR"]},
    "vibration": {"detected_payloads": ["DETECTED"], "clear_payloads": ["CLEAR"]},
    "remote": {"active_payloads": ["ON"], "inactive_payloads": ["OFF"]},
    "unknown": {"active_payloads": ["ON"], "inactive_payloads": ["OFF"]},
}

_EVENT_BY_TYPE = {
    "pir": "motion", "motion": "motion", "door": "contact", "contact": "contact",
    "window": "contact", "remote": "remote_press", "vibration": "vibration",
    "smoke": "smoke", "co": "co", "water": "water",
}
_MAPPING_FIELDS = (
    "open_payloads", "closed_payloads", "active_payloads", "inactive_payloads",
    "wet_payloads", "dry_payloads", "detected_payloads", "clear_payloads",
)
_DIRECT_JSON_STATES = ACTIVE_SENSOR_STATES | INACTIVE_SENSOR_STATES

# Outcomes that are neither an accepted state nor a rejection: the message was
# understood but carries nothing to forward (an attribute-only update, a
# repeated state, or a burst repeat). They never publish a rejection.
IGNORED_BINDING_REASONS = frozenset({"state_field_absent", "duplicate_state", "retrigger_suppressed"})

# Types whose payload is a level (open/closed, wet/dry). A repeated level is a
# duplicate, not a new event.
STATEFUL_SENSOR_TYPES = frozenset({"door", "contact", "window", "water", "smoke", "co", "gas"})
# Types that only report a moment (a button press, an RF code). Repeats inside
# the retrigger window are one press.
EVENT_ONLY_SENSOR_TYPES = frozenset({"remote", "rf"})
DEFAULT_EVENT_ONLY_RETRIGGER_SECONDS = 2
MAX_RETRIGGER_SECONDS = 3600
MAX_AUTO_CLEAR_SECONDS = 3600

_OPPOSITE_STATES = {
    "open": "closed", "active": "inactive", "wet": "dry", "detected": "clear",
    "on": "off", "motion": "no_motion", "triggered": "cleared", "alarm": "clear",
}
_INACTIVE_MAPPING_FIELDS = ("closed_payloads", "inactive_payloads", "dry_payloads", "clear_payloads")
_MISSING = object()

# Motion types whose active state is held until the device reports a clear.
HELD_MOTION_SENSOR_TYPES = frozenset({"pir", "motion"})
# Slow device readings. A held-motion repeat that changes one is a status report.
_HEALTH_REPORT_FIELDS = frozenset({
    "battery", "battery_low", "battery_level", "battery_percent", "battery_state",
    "battery_voltage", "voltage",
})
# These change on nearly every message, so they say nothing either way.
_TRANSPORT_REPORT_FIELDS = frozenset({
    "linkquality", "lqi", "rssi", "snr", "signal", "signal_strength",
    "last_seen", "time", "timestamp", "ts",
})
_HEALTH_PATH_KEYS = ("battery_path", "battery_low_path", "battery_ok_path")

# Managed sensor types that are open/close contacts.
CONTACT_SENSOR_TYPES: frozenset[str] = frozenset({
    "door", "window", "contact", "garage_door", "garage", "opening",
})
# Any of these in a door's history proves it can report its own clear state.
_REPORTED_CLOSED_STATES = INACTIVE_SENSOR_STATES | {"close"}


def _utc_iso() -> str:
    return datetime.now(UTC).isoformat(timespec="seconds").replace("+00:00", "Z")


def _as_list(value) -> list[str]:
    if isinstance(value, list):
        return [str(item) for item in value]
    if value in (None, ""):
        return []
    return [part.strip() for part in str(value).split(",") if part.strip()]


def canonical_mapping_for_sensor_type(sensor_type: str | None) -> dict[str, list[str]]:
    key = str(sensor_type or "unknown").strip().lower()
    source = SENSOR_TYPE_DEFAULT_MAPPINGS.get(key, SENSOR_TYPE_DEFAULT_MAPPINGS["unknown"])
    return {name: list(values) for name, values in source.items()}


def configured_mapping(cfg: dict | None, sensor_type: str | None = None) -> dict[str, list[str]]:
    cfg = cfg if isinstance(cfg, dict) else {}
    mapping = {field: _as_list(cfg.get(field)) for field in _MAPPING_FIELDS}
    if sensor_type and not any(mapping.values()):
        mapping.update(canonical_mapping_for_sensor_type(sensor_type))
    return mapping


def expected_mapping_summary(cfg: dict | None, sensor_type: str | None = None) -> dict[str, list[str]]:
    mapping = configured_mapping(cfg, sensor_type)
    return {
        "active": mapping["open_payloads"] + mapping["active_payloads"] + mapping["wet_payloads"] + mapping["detected_payloads"],
        "inactive": mapping["closed_payloads"] + mapping["inactive_payloads"] + mapping["dry_payloads"] + mapping["clear_payloads"],
    }


def _get_path(data: dict, path: str | None):
    value = lookup_json_path(data, path)
    return None if value is _MISSING else value


def lookup_json_path(data, path: str | None):
    """Return the value at a dotted path, or ``_MISSING`` when it is absent."""
    current: Any = data
    for part in str(path or "").split("."):
        if not part or not isinstance(current, dict) or part not in current:
            return _MISSING
        current = current[part]
    return current


def json_path_present(value) -> bool:
    return value is not _MISSING


def json_value_text(value) -> str:
    """Canonical text for a JSON value.

    JSON booleans become ``true``/``false`` (Python would give ``True``), whole
    floats lose their ``.0`` and ``null`` is empty, so Zigbee2MQTT-style
    ``{"contact": false}`` compares the way users write it.
    """
    if isinstance(value, bool):
        return "true" if value else "false"
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    if isinstance(value, (dict, list)):
        return json.dumps(value, sort_keys=True, separators=(",", ":"))
    return str(value)


def opposite_state(state: str | None) -> str:
    """The inactive counterpart of an active mapped state."""
    return _OPPOSITE_STATES.get(str(state or "").strip().lower(), "inactive")


def _take_json_path(data: dict, path) -> Any:
    """Remove and return the value at a dotted path, or ``_MISSING``."""
    parts = str(path or "").split(".")
    current: Any = data
    for part in parts[:-1]:
        if not part or not isinstance(current, dict) or part not in current:
            return _MISSING
        current = current[part]
    if not parts[-1] or not isinstance(current, dict) or parts[-1] not in current:
        return _MISSING
    return current.pop(parts[-1])


def binding_report_fields(parsed: Any, cfg: dict | None) -> dict | None:
    """Split a JSON report's non-state fields into health readings and the rest.

    Radio and clock fields are left out of both. ``None`` means the report
    cannot be compared, so it is treated as a real event.
    """
    if not isinstance(parsed, dict):
        return None
    cfg = cfg if isinstance(cfg, dict) else {}
    try:
        remaining = copy.deepcopy(parsed)
        _take_json_path(remaining, cfg.get("json_state_path") or "state")
        health = {}
        for key in _HEALTH_PATH_KEYS:
            value = _take_json_path(remaining, cfg.get(key))
            if value is not _MISSING:
                health[str(cfg[key])] = value
        for field in _HEALTH_REPORT_FIELDS:
            if field in remaining:
                health[field] = remaining.pop(field)
        _take_json_path(remaining, cfg.get("signal_path"))
        for field in _TRANSPORT_REPORT_FIELDS:
            remaining.pop(field, None)
        other = json.dumps(remaining, sort_keys=True, separators=(",", ":"), default=str)
    except (TypeError, ValueError, RecursionError):
        return None
    return {"health": health, "other": hashlib.sha256(other.encode("utf-8")).hexdigest()}


def report_is_health_only(previous: dict | None, current: dict | None) -> bool:
    """True when a repeated state changed a health reading and nothing else.

    A field must appear in both reports. One that comes or goes, or any other
    changed field such as illuminance, cannot be told from a real event.
    """
    if not previous or not current or previous["other"] != current["other"]:
        return False
    before, after = previous["health"], current["health"]
    return any(field in before and before[field] != value for field, value in after.items())


def _bounded_seconds(value, maximum: int) -> int | None:
    if value in (None, "") or isinstance(value, bool):
        return None
    try:
        seconds = int(float(value))
    except (TypeError, ValueError):
        return None
    return max(0, min(maximum, seconds))


def binding_retrigger_seconds(
    cfg: dict | None, sensor_type: str | None, *, event_only: bool = False,
) -> int:
    """Seconds in which a repeated active report is the same event."""
    configured = _bounded_seconds((cfg or {}).get("retrigger_seconds"), MAX_RETRIGGER_SECONDS)
    if configured is not None:
        return configured
    if event_only or str(sensor_type or "").strip().lower() in EVENT_ONLY_SENSOR_TYPES:
        return DEFAULT_EVENT_ONLY_RETRIGGER_SECONDS
    return 0


def _binding_is_one_way(cfg: dict, sensor_type: str) -> bool:
    """True when the binding maps an opening but no payload that means closed."""
    mapping = configured_mapping(cfg, sensor_type)
    if any(mapping[field] for field in _INACTIVE_MAPPING_FIELDS):
        return False
    return any(values for values in mapping.values())


def _binding_may_report_direct_close(cfg: dict) -> bool:
    """True for a JSON state field, which can carry a literal ``closed``.

    The evaluator accepts direct JSON states even when they are not mapped. A
    code match (the state path is the ID path) or an auto-clear timer means
    the device has no close report of its own.
    """
    if str(cfg.get("payload_format") or "text").strip().lower() != "json":
        return False
    if _bounded_seconds(cfg.get("auto_clear_seconds"), MAX_AUTO_CLEAR_SECONDS):
        return False
    state_path = cfg.get("json_state_path") or "state"
    id_path = cfg.get("json_sensor_id_path") or "id"
    return not (match_sensor_ids(cfg.get("match_sensor_id")) and state_path == id_path)


def _has_reported_closed(activity_log: Any, sensor_id: str) -> bool:
    if not isinstance(activity_log, dict):
        return False
    return any(
        isinstance(entry, dict)
        and entry.get("sensor_id") == sensor_id
        and str(entry.get("state") or "").strip().lower() in _REPORTED_CLOSED_STATES
        for entries in activity_log.values() if isinstance(entries, list)
        for entry in entries
    )


def sensor_is_one_way_contact(
    sensor_id: str, sensor: Any, activity_log: Any = None, *, observed_close: bool = False,
) -> bool:
    """True for an MQTT door that can report opening but never closing.

    Such a door has no "currently open" state: its last report stays ``open``
    forever. It must be treated as event-only, so it is never bypassed at
    arming and each opening counts. Any other binding kind (Home Assistant,
    integrated RF) keeps its own state handling. A JSON door that has actually
    reported a close is two-way even if its close payload is not mapped. A
    JSON state-only binding can provide a level before there is any history.
    """
    if not isinstance(sensor, dict):
        return False
    sensor_type = str(sensor.get("sensor_type") or "").strip().lower()
    if sensor_type not in CONTACT_SENSOR_TYPES:
        return False
    bindings = [
        binding for binding in sensor.get("bindings") or []
        if isinstance(binding, dict) and binding.get("enabled") is not False
    ]
    if not bindings or any(binding.get("kind") != "mqtt_state" for binding in bindings):
        return False
    configs = [binding.get("config") if isinstance(binding.get("config"), dict) else {} for binding in bindings]
    if not all(_binding_is_one_way(cfg, sensor_type) for cfg in configs):
        return False
    state_configs = [cfg for cfg in configs if _binding_may_report_direct_close(cfg)]
    if state_configs:
        return (
            not observed_close
            and not any(retained_policy(cfg) == "state_only" for cfg in state_configs)
            and not _has_reported_closed(activity_log, sensor_id)
        )
    return True


def binding_auto_clear_seconds(cfg: dict | None, sensor_type: str | None) -> int:
    """Seconds after which an event-only binding returns to clear (0 = never).

    Only bindings without any inactive payload can auto-clear: a sensor that
    reports its own clear state must not be overridden by a timer.
    """
    cfg = cfg if isinstance(cfg, dict) else {}
    seconds = _bounded_seconds(cfg.get("auto_clear_seconds"), MAX_AUTO_CLEAR_SECONDS) or 0
    if not seconds:
        return 0
    mapping = {field: _as_list(cfg.get(field)) for field in _MAPPING_FIELDS}
    if any(mapping[field] for field in _INACTIVE_MAPPING_FIELDS):
        return 0
    return seconds


def _parse_relaxed_flat_object(payload: str) -> dict:
    text = payload.strip()
    if len(text) < 2 or text[0] != "{" or text[-1] != "}":
        raise ValueError("invalid_json")
    body = text[1:-1].strip()
    if not body:
        return {}
    result = {}
    for part in body.split(","):
        if ":" not in part:
            raise ValueError("invalid_json")
        key, value = part.split(":", 1)
        key = key.strip().strip("\"'")
        if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", key):
            raise ValueError("invalid_json")
        result[key] = value.strip().strip("\"'")
    return result


def _parse_json_object(payload: str) -> dict:
    text = str(payload or "").strip()
    if len(text) >= 2 and text[0] == text[-1] == "'":
        text = text[1:-1].strip()
    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        if '\\"' in text:
            try:
                data = json.loads(text.replace('\\"', '"'))
            except json.JSONDecodeError:
                data = _parse_relaxed_flat_object(text)
        else:
            data = _parse_relaxed_flat_object(text)
    if not isinstance(data, dict):
        raise ValueError("invalid_json")
    return data


def _normalize_text(raw: str, cfg: dict) -> tuple[str, list[str]]:
    value = raw
    changes: list[str] = []
    if cfg.get("normalize_line_endings", True):
        normalized = value.replace("\r\n", "\n").replace("\r", "\n")
        if normalized != value:
            changes.append("line_endings")
        value = normalized
    if cfg.get("trim_whitespace", True):
        normalized = value.strip()
        if normalized != value:
            changes.append("trim_whitespace")
        value = normalized
    if cfg.get("strip_surrounding_quotes", False) and len(value) >= 2:
        if value[0] == value[-1] and value[0] in {'"', "'"}:
            value = value[1:-1]
            changes.append("strip_surrounding_quotes")
    if cfg.get("case_sensitive", True) is False:
        normalized = value.casefold()
        if normalized != value:
            changes.append("case_fold")
        value = normalized
    return value, changes


def evaluate_binding_payload(payload, sensor: dict, cfg: dict, *, retained: bool = False, qos: int = 0) -> dict:
    """Evaluate one binding without mutating sensor or alarm state."""
    stages = [
        {"stage": "message_received", "result": "passed"},
        {"stage": "binding_match", "result": "passed"},
        {"stage": "binding_enabled", "result": "passed"},
    ]
    sensor_type = str(sensor.get("sensor_type") or "unknown").strip().lower()
    effective_cfg = dict(cfg or {})
    if not any(configured_mapping(effective_cfg).values()):
        effective_cfg.update(canonical_mapping_for_sensor_type(sensor_type))
    cfg = effective_cfg
    raw_bytes = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
    if len(raw_bytes) > MAX_MQTT_PAYLOAD_BYTES:
        stages.append({"stage": "payload_size", "result": "failed"})
        return _evaluation_result(
            False, "payload_too_large", raw_bytes, "", cfg, stages, retained, qos
        )
    stages.append({"stage": "payload_size", "result": "passed"})
    try:
        raw = raw_bytes.decode("utf-8")
        stages.append({"stage": "payload_decode", "result": "passed"})
    except UnicodeDecodeError:
        stages.append({"stage": "payload_decode", "result": "failed"})
        return _evaluation_result(False, "invalid_payload", raw_bytes, "", cfg, stages, retained, qos)

    if retained and retained_policy(cfg) == "ignore":
        stages.append({"stage": "retained_policy", "result": "failed"})
        return _evaluation_result(False, "retained_message_ignored", raw_bytes, raw, cfg, stages, retained, qos)

    payload_format = str(cfg.get("payload_format") or "text").strip().lower()
    value, changes = _normalize_text(raw, cfg)
    event_hint = None
    name_override = None
    parsed = {"payload": value}
    if payload_format == "json":
        try:
            parsed = _parse_json_object(raw)
        except (ValueError, json.JSONDecodeError):
            stages.append({"stage": "payload_parse", "result": "failed"})
            return _evaluation_result(False, "invalid_payload", raw_bytes, value, cfg, stages, retained, qos, changes)
        stages.append({"stage": "payload_parse", "result": "passed"})
        match_ids = match_sensor_ids(cfg.get("match_sensor_id"))
        if match_ids:
            observed_id = _get_path(parsed, cfg.get("json_sensor_id_path") or "id")
            if observed_id is None or json_value_text(observed_id) not in match_ids:
                stages.append({"stage": "sensor_id_match", "result": "failed"})
                return _evaluation_result(False, "sensor_id_mismatch", raw_bytes, value, cfg, stages, retained, qos, changes)
            stages.append({"stage": "sensor_id_match", "result": "passed"})
        extracted = lookup_json_path(parsed, cfg.get("json_state_path") or "state")
        if not json_path_present(extracted):
            # An attribute-only update (battery, signal, availability) is not
            # a state and must not count as a rejection.
            stages.extend((
                {"stage": "state_field", "result": "absent"},
                {"stage": "payload_mapping", "result": "not_reached"},
                {"stage": "sensor_pipeline", "result": "not_reached"},
            ))
            result = _evaluation_result(False, "state_field_absent", raw_bytes, "", cfg, stages, retained, qos, changes)
            result.update({"ignored": True, "payload_format": payload_format, "raw_object": parsed})
            return result
        json_boolean = isinstance(extracted, bool)
        value, json_changes = _normalize_text(json_value_text(extracted), cfg)
        changes.extend(change for change in json_changes if change not in changes)
        event_hint = _get_path(parsed, cfg.get("json_event_path") or "event")
        name_override = _get_path(parsed, cfg.get("json_name_path"))
    else:
        json_boolean = False
        stages.append({"stage": "payload_parse", "result": "passed"})

    stages.append({"stage": "normalization", "result": "changed" if changes else "unchanged"})
    # A JSON boolean is a value, not text: true matches "true", "True" or
    # "TRUE" in the mapping whatever the case setting.
    case_sensitive = cfg.get("case_sensitive", True) is not False and not json_boolean
    compare_value = value if case_sensitive else value.casefold()

    def matches(field: str) -> bool:
        values = _as_list(cfg.get(field))
        candidates = [_normalize_text(item, cfg)[0] for item in values]
        if not case_sensitive:
            candidates = [item.casefold() for item in candidates]
        return compare_value in candidates

    default_event = _EVENT_BY_TYPE.get(sensor_type, "activity")
    event_name = str(event_hint).strip().lower() if event_hint not in (None, "") else None
    mapping = (
        ("open_payloads", "contact", "open", "active"),
        ("closed_payloads", "contact", "closed", "inactive"),
        ("active_payloads", event_name or default_event, "active", "active"),
        ("inactive_payloads", event_name or default_event, "inactive", "inactive"),
        ("wet_payloads", event_name or "water", "wet", "active"),
        ("dry_payloads", event_name or "water", "dry", "inactive"),
        ("detected_payloads", event_name or default_event, "detected", "active"),
        ("clear_payloads", event_name or default_event, "clear", "inactive"),
    )
    for field, mapped_event, mapped_state, interpreted in mapping:
        if matches(field):
            stages.extend((
                {"stage": "payload_mapping", "result": "passed"},
                {"stage": "activity_coalescing", "result": "presentation_only"},
                {"stage": "sensor_pipeline", "result": "not_run_dry_test"},
            ))
            result = _evaluation_result(True, None, raw_bytes, value, cfg, stages, retained, qos, changes)
            result.update({
                "interpreted_state": interpreted,
                "mapped_event": mapped_event,
                "mapped_state": mapped_state,
                "sensor_name_override": str(name_override) if name_override is not None else None,
                "payload_format": payload_format,
                "raw_object": parsed,
            })
            return result

    if payload_format == "json" and value.lower() in _DIRECT_JSON_STATES:
        stages.extend((
            {"stage": "payload_mapping", "result": "passed"},
            {"stage": "activity_coalescing", "result": "presentation_only"},
            {"stage": "sensor_pipeline", "result": "not_run_dry_test"},
        ))
        result = _evaluation_result(True, None, raw_bytes, value, cfg, stages, retained, qos, changes)
        result.update({
            "interpreted_state": "active" if value.lower() in ACTIVE_SENSOR_STATES else "inactive",
            "mapped_event": event_name or default_event,
            "mapped_state": value.lower(),
            "sensor_name_override": str(name_override) if name_override is not None else None,
            "payload_format": payload_format,
            "raw_object": parsed,
        })
        return result

    stages.extend((
        {"stage": "payload_mapping", "result": "failed"},
        {"stage": "activity_coalescing", "result": "not_reached"},
        {"stage": "sensor_pipeline", "result": "not_reached"},
    ))
    return _evaluation_result(False, "payload_not_mapped", raw_bytes, value, cfg, stages, retained, qos, changes)


def _evaluation_result(accepted, reason, raw_bytes, normalized, cfg, stages, retained, qos, changes=None):
    return {
        "matched": bool(accepted),
        "accepted": bool(accepted),
        "reason": reason,
        "normalized_payload": normalized,
        "normalization_changes": list(changes or []),
        "expected_values": expected_mapping_summary(cfg),
        "pipeline": stages,
        "payload_length": len(raw_bytes),
        "retained": bool(retained),
        "qos": int(qos or 0),
    }


def safe_payload_details(payload, *, hidden: bool = False) -> dict:
    raw = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
    if hidden:
        return {"payload_hidden": True, "payload_length": len(raw)}
    text = raw[:MAX_MQTT_PAYLOAD_BYTES].decode("utf-8", errors="replace")
    preview = text[:MAX_PREVIEW_CHARS]
    return {
        "payload_hidden": False,
        "payload_preview_safe": preview,
        "payload_escaped_safe": json.dumps(preview, ensure_ascii=False),
        "payload_length": len(raw),
        "payload_hex_safe": " ".join(f"{byte:02X}" for byte in raw[:64]),
        "payload_truncated": len(text) > MAX_PREVIEW_CHARS or len(raw) > 64,
    }


class MQTTDiagnostics:
    """Bounded, non-persistent diagnostics owned by the MQTT manager."""

    def __init__(self, manager, *, max_events: int = DEFAULT_BUFFER_SIZE):
        self.manager = manager
        self._events = deque(maxlen=max(1, min(int(max_events), MAX_BUFFER_SIZE)))
        self._next_id = 1
        self._listen: dict | None = None
        self._rejection_windows: dict[tuple, dict] = {}
        self._event_windows: dict[tuple, dict] = {}
        self._binding_runtime: dict[str, dict] = {}
        self._last_message_at: str | None = None

    def reset_runtime(self):
        self._binding_runtime = {}

    def _prune_windows(self, windows, now):
        for key in list(windows):
            if now - windows[key]["last"] >= REJECTION_WINDOW_SECONDS:
                del windows[key]
        while len(windows) >= MAX_BUFFER_SIZE:
            del windows[next(iter(windows))]

    def start_listening(self, *, scope: str, duration_minutes: int, binding_id: str | None = None, topic: str | None = None):
        duration = max(1, min(int(duration_minutes or 5), 15))
        now = datetime.now(UTC)
        self._listen = {
            "active": True,
            "scope": scope,
            "binding_id": binding_id,
            "topic": topic,
            "started_at": now.isoformat(),
            "expires_at": (now + timedelta(minutes=duration)).isoformat(),
        }
        return dict(self._listen)

    def stop_listening(self):
        previous = self.listening_status()
        self._listen = None
        return previous

    def listening_status(self) -> dict:
        if not self._listen:
            return {"active": False}
        expires = self._listen.get("expires_at")
        try:
            expires_dt = datetime.fromisoformat(str(expires).replace("Z", "+00:00")) if expires else None
        except ValueError:
            expires_dt = None
        if expires_dt and datetime.now(UTC) >= expires_dt:
            self._listen = None
            return {"active": False, "expired": True}
        return dict(self._listen)

    def is_sensitive_topic(self, topic: str | None) -> bool:
        value = str(topic or "")
        topics = self.manager._topics()  # noqa: SLF001 - diagnostics is manager-owned.
        sensitive = {topics.get("command")}
        sensitive.update(self.manager._tag_reader_topics.values())  # noqa: SLF001
        lower = value.lower()
        return value in sensitive or any(token in lower for token in ("/tag", "credential", "/pin", "/code"))

    def closest_binding(self, topic: str) -> dict | None:
        best = None
        for configured in self.manager._binding_topics:  # noqa: SLF001
            ratio = SequenceMatcher(None, topic, configured).ratio()
            if best is None or ratio > best["similarity"]:
                best = {"topic": configured, "similarity": round(ratio, 3)}
        return best if best and best["similarity"] >= 0.55 else None

    def add_event(self, **kwargs) -> dict | None:
        """Record diagnostics without ever interfering with MQTT processing."""
        try:
            return self._add_event(**kwargs)
        except Exception:  # noqa: BLE001
            _LOGGER.debug("MQTT diagnostics event capture failed", exc_info=True)
            return None

    def _add_event(self, *, topic: str, payload, result: str, reason: str | None = None,
                  sensor_id: str | None = None, sensor_name: str | None = None,
                  sensor_type: str | None = None, binding_id: str | None = None,
                  evaluation: dict | None = None, retained: bool = False, qos: int = 0,
                  source: str = "binding", pipeline_submitted: bool = False) -> dict:
        hidden = self.is_sensitive_topic(topic)
        details = safe_payload_details(payload, hidden=hidden)
        evaluation = evaluation or {}
        if binding_id:
            runtime = self._binding_runtime.setdefault(binding_id, {"rejection_count": 0})
            runtime.update(last_message=_utc_iso(), last_result=result, last_reason=reason)
            runtime["message_count"] = int(runtime.get("message_count", 0)) + 1
            if result == "ignored":
                runtime["ignored_count"] = int(runtime.get("ignored_count", 0)) + 1
            if result == "rejected":
                runtime["last_rejection"] = runtime["last_message"]
                runtime["rejection_count"] += 1
            elif result == "accepted":
                runtime["last_success"] = runtime["last_message"]
        event = {
            "id": f"mqtt_diag_{self._next_id}",
            "timestamp": _utc_iso(),
            "topic": topic,
            "qos": int(qos or 0),
            "retained": bool(retained),
            "result": result,
            "reason": reason,
            "source": source,
            "sensor_id": sensor_id,
            "sensor_name": sensor_name,
            "sensor_type": sensor_type,
            "binding_id": binding_id,
            "normalized_preview_safe": None if hidden else evaluation.get("normalized_payload"),
            "normalization_changes": evaluation.get("normalization_changes", []),
            "expected_values_safe": evaluation.get("expected_values", {}),
            "interpreted_state": evaluation.get("interpreted_state"),
            "mapped_event": evaluation.get("mapped_event"),
            "mapped_state": evaluation.get("mapped_state"),
            "pipeline": [dict(stage) for stage in evaluation.get("pipeline", [])],
            "pipeline_submitted": bool(pipeline_submitted),
            **details,
        }
        if result in {"rejected", "ignored"}:
            raw = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
            digest_source = raw[:MAX_MQTT_PAYLOAD_BYTES] + str(len(raw)).encode("ascii")
            event_key = (binding_id or "", topic, hashlib.sha256(digest_source).hexdigest()[:16], reason or "")
            window = self._event_windows.get(event_key)
            now = time.monotonic()
            self._prune_windows(self._event_windows, now)
            if window and now - window["last"] < REJECTION_WINDOW_SECONDS:
                existing = window.get("event")
                if isinstance(existing, dict):
                    existing["timestamp"] = event["timestamp"]
                    existing["repeat_count"] = int(existing.get("repeat_count", 1)) + 1
                    window["last"] = now
                    self._last_message_at = event["timestamp"]
                    return existing
            self._event_windows[event_key] = {"last": now, "event": event}
        if event["pipeline"] and pipeline_submitted:
            for stage in event["pipeline"]:
                if stage.get("stage") == "sensor_pipeline":
                    stage["result"] = "submitted"
        if not binding_id:
            event["closest_binding"] = self.closest_binding(topic)
        self._next_id += 1
        self._events.appendleft(event)
        self._last_message_at = event["timestamp"]
        listening = self.listening_status()
        if (
            listening.get("active")
            and listening.get("scope") == "selected_binding"
            and binding_id
            and str(binding_id) == str(listening.get("binding_id") or "")
        ):
            self._listen["message_received"] = True
            self._listen["completed_at"] = event["timestamp"]
            self.manager._schedule_owned_task(
                self.manager.async_stop_diagnostics_listener(),
                "diagnostic_message_received",
            )
        return event

    def should_publish_rejection(self, *, binding_id: str | None, topic: str, payload, reason: str) -> tuple[bool, int]:
        try:
            raw = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
            digest_source = raw[:MAX_MQTT_PAYLOAD_BYTES] + str(len(raw)).encode("ascii")
            digest = hashlib.sha256(digest_source).hexdigest()[:16]
            key = (binding_id or "", topic, digest, reason)
            now = time.monotonic()
            window = self._rejection_windows.get(key)
            self._prune_windows(self._rejection_windows, now)
            if window and now - window["last"] < REJECTION_WINDOW_SECONDS:
                window["count"] += 1
                window["last"] = now
                return False, window["count"]
            suppressed = int(window.get("count", 0)) if window else 0
            self._rejection_windows[key] = {"last": now, "count": 0}
            return True, suppressed
        except Exception:  # noqa: BLE001
            _LOGGER.debug("MQTT diagnostics rejection rate limit failed", exc_info=True)
            return True, 0

    def events(self, *, limit: int = 200) -> list[dict]:
        self.listening_status()
        return [dict(item) for item in list(self._events)[:max(1, min(int(limit), MAX_BUFFER_SIZE))]]

    def clear(self):
        count = len(self._events)
        self._events.clear()
        self._binding_runtime.clear()
        self._event_windows.clear()
        self._rejection_windows.clear()
        return count

    def status(self) -> dict:
        manager_status = self.manager.get_status()
        return {
            **manager_status,
            "home_assistant_mqtt_available": self.manager._mqtt_available(),  # noqa: SLF001
            "sensor_binding_subscriptions": len(self.manager._binding_topics),  # noqa: SLF001
            "command_subscription_active": bool(self.manager._cfg().get("commands", {}).get("enabled") and manager_status.get("available")),  # noqa: SLF001
            "last_mqtt_message_observed": self._last_message_at,
            "listening": self.listening_status(),
            "event_count": len(self._events),
        }

    def binding_runtime(self, binding_id: str | None) -> dict:
        return dict(self._binding_runtime.get(str(binding_id or ""), {}))
