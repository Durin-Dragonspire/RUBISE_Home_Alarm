"""MQTT bridge manager for RUBISE Home Alarm.

The bridge publishes alarm state/status/events and accepts optional inbound
commands/sensor events. It never owns alarm state; inbound actions are routed
through the existing alarm entity validation paths.
"""

from __future__ import annotations

from .event_privacy import public_device_event, redact_event_secrets
from .sos_event_privacy import is_duress_payload, payload_reveals_duress

import asyncio
import inspect
import hashlib
import copy
import json
import logging
import re
import time
from collections.abc import Awaitable, Callable
from datetime import datetime, timedelta, timezone
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.util.dt import parse_datetime, utcnow

from .const import DEFAULT_MQTT_CONFIG, DOMAIN
from .mqtt_diagnostics import (
    ACTIVE_SENSOR_STATES,
    CONTACT_SENSOR_TYPES,
    HELD_MOTION_SENSOR_TYPES,
    IGNORED_BINDING_REASONS,
    INACTIVE_SENSOR_STATES,
    MQTTDiagnostics,
    MAX_MQTT_PAYLOAD_BYTES,
    STATEFUL_SENSOR_TYPES,
    binding_auto_clear_seconds,
    binding_report_fields,
    binding_retrigger_seconds,
    report_is_health_only,
    configured_mapping,
    evaluate_binding_payload,
    expected_mapping_summary,
    json_path_present,
    json_value_text,
    lookup_json_path,
    opposite_state,
    safe_payload_details,
    sensor_is_one_way_contact,
    _normalize_text as normalize_binding_text,
)
from .mqtt_learning import MQTTLearnSession
from .mqtt_presets import suggested_sensor_id, zigbee2mqtt_devices
from .open_sensors import STATE_CLOSED, STATE_OPEN, bound_entity_ids, entity_bound_state
from .sensor_states import is_tamper_signal
from .storage import is_integrated_rf_bridge_sensor
from .storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots
from .mqtt_runtime import (
    COMPAT_COMMAND_PAYLOAD_KEYS, MQTTIngress, MQTTRuntime, binding_filters_overlap,
    DISCOVERY_NODE_ID, LEGACY_DISCOVERY_NODE_ID, discovery_alarm_topic, discovery_sensor_topic,
    expiry_timestamp, match_sensor_ids, output_topic_conflict, retained_policy,
)

try:  # Home Alarm must still load when HA's MQTT integration is not present.
    from homeassistant.components import mqtt as ha_mqtt
except Exception:  # pragma: no cover - depends on HA installation.
    ha_mqtt = None


_LOGGER = logging.getLogger(__name__)


def _consume_late_mqtt_publish_result(task: asyncio.Future) -> None:
    """Consume a broker publish result that completed after its deadline."""
    if task.cancelled():
        return
    try:
        task.exception()
    except Exception:
        return

try:  # Isolated source tests may stub Home Assistant without event helpers.
    from homeassistant.helpers.event import async_track_state_change_event
except ImportError:  # pragma: no cover - exercised by isolated source tests
    async_track_state_change_event = None

try:  # Some source-level tests provide a minimal Home Assistant stub.
    from homeassistant.core import callback as ha_callback
except ImportError:  # pragma: no cover - exercised by isolated source tests
    def ha_callback(func):
        setattr(func, "_hass_callback", True)
        return func
_SCHEMA = "rubise_home_alarm_mqtt_v1"
_SAFE_SENSOR_ID_RE = re.compile(r"^[A-Za-z0-9_][A-Za-z0-9_-]{0,127}$")
_MAX_AUTO_PROMOTED_MQTT_SENSORS = 512
MQTT_RECOVERY_BASE_SECONDS = 15.0
MQTT_RECOVERY_MAX_SECONDS = 300.0
MQTT_SUBSCRIPTION_SETUP_TIMEOUT_SECONDS = 15.0
MQTT_RETAINED_EVENT_CHECK_SECONDS = 5.0
MQTT_PUBLISH_TIMEOUT_SECONDS = 10.0


def _bounded_mqtt_text(value: Any, limit: int) -> str:
    text = "".join(
        character for character in str(value or "")
        if character >= " " and character != "\x7f"
    ).strip()
    return text[:limit]


def _mqtt_payload_bytes(payload: Any) -> bytes:
    return payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")


def _mqtt_failure_code(operation: str, exc: BaseException) -> str:
    """Return a stable public failure code without retaining broker details."""
    return f"mqtt_{operation}_failed:{type(exc).__name__}"

_COMMAND_TO_ACTION = {
    "ARM_HOME": "arm_home",
    "ARM_AWAY": "arm_away",
    "ARM_NIGHT": "arm_night",
    "ARM_VACATION": "arm_vacation",
    "ARM_CUSTOM_BYPASS": "arm_custom_bypass",
    "DISARM": "disarm",
}

# Compatible command mode (opt-in): plain text or {"command"|"action"|"state",
# "code"} as sent by Alarmo-style panels and HA's MQTT alarm panel. These
# panels cannot send a request ID or an expiry, so the bridge makes one: an
# identical command (same source, command and code) inside the duplicate
# window is the same request and is answered from the first result.
# The protocol names, payload keys and state keys live in mqtt_runtime so the
# API validation shares them.
# Sensor health (battery, tamper, availability, silence).
HEALTH_ISSUES = ("offline", "battery_low", "tamper", "silent")
HEALTH_NOTIFY_COOLDOWN_SECONDS = 1800
HEALTH_PERSIST_SECONDS = 300
SUPERVISION_CHECK_SECONDS = 300
DEFAULT_BATTERY_LOW_THRESHOLD = 20
_TRUTHY_HEALTH = {"true", "1", "on", "yes", "low", "tamper", "tampered", "detected", "open"}
_FALSY_HEALTH = {"false", "0", "off", "no", "ok", "normal", "clear", "closed", "high"}

COMPAT_DUPLICATE_WINDOW_SECONDS = 3.0
COMPAT_EXECUTION_SECONDS = 30
_COMPAT_RECENT_LIMIT = 256

_ARMING_STATES = ("arming_home", "arming_away")

_STATE_TO_EVENT = {
    "armed_home": "ARM_HOME",
    "armed_away": "ARM_AWAY",
    "armed_night": "ARM_NIGHT",
    "armed_vacation": "ARM_VACATION",
    "armed_custom_bypass": "ARM_CUSTOM_BYPASS",
    "arming_home": "ARM_HOME",
    "arming_away": "ARM_AWAY",
    "disarmed": "DISARM",
    "pending": "PENDING",
}

_SENSOR_TYPE_EVENTS = {
    "pir": "motion",
    "motion": "motion",
    "door": "contact",
    "contact": "contact",
    "window": "contact",
    "remote": "remote_press",
    "vibration": "vibration",
    "smoke": "smoke",
    "co": "co",
    "water": "water",
}

_LOW_BATTERY_EVENTS = {"low_battery", "battery_low", "battery", "tamper_low_battery"}
_DISCOVERY_DEVICE_CLASS = {
    "door": "door",
    "opening": "door",
    "contact": "door",
    "window": "window",
    "pir": "motion",
    "motion": "motion",
    "smoke": "smoke",
    "water": "moisture",
    "moisture": "moisture",
    "leak": "moisture",
    "co": "carbon_monoxide",
    "carbon_monoxide": "carbon_monoxide",
    "vibration": "vibration",
}
_DISCOVERY_ON_STATES = ACTIVE_SENSOR_STATES
_DISCOVERY_OFF_STATES = INACTIVE_SENSOR_STATES
_DISCOVERY_SENSOR_SOURCE_KEYS = ("mqtt", "rf_bridge", "esphome", "ha_entity", "manual")


async def _maybe_await(value):
    if inspect.isawaitable(value):
        return await value
    return value


def _utc_iso() -> str:
    return utcnow().astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def _json_payload(data: dict) -> str:
    return json.dumps(data, separators=(",", ":"), ensure_ascii=False)


def _parse_relaxed_flat_object(payload: str) -> dict:
    """Parse a shell-mangled simple MQTT object without exposing secrets.

    This intentionally supports only flat key:value pairs such as
    {command:ARM_HOME,code:0012} or {sensor_id:door,state:open}. It is not a
    general JSON parser and does not support nested values.
    """
    text = payload.strip()
    if len(text) < 2 or text[0] != "{" or text[-1] != "}":
        raise ValueError("command payload must be a JSON object")
    body = text[1:-1].strip()
    if not body:
        return {}

    result: dict[str, str] = {}
    for part in body.split(","):
        if ":" not in part:
            raise ValueError("command payload contains an invalid field")
        key, value = part.split(":", 1)
        key = key.strip().strip("\"'")
        value = value.strip().strip("\"'")
        if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", key):
            raise ValueError("command payload contains an invalid key")
        result[key] = value
    return result


def _parse_json_object_payload(payload: str, *, allow_relaxed: bool = False) -> dict:
    text = str(payload or "").strip()
    if not text:
        raise ValueError("empty payload")

    # Some Windows shells pass outer single quotes literally to native tools.
    if len(text) >= 2 and text[0] == text[-1] == "'":
        text = text[1:-1].strip()

    try:
        data = json.loads(text)
    except json.JSONDecodeError:
        if '\\"' in text:
            try:
                data = json.loads(text.replace('\\"', '"'))
            except json.JSONDecodeError:
                if not allow_relaxed:
                    raise
                data = _parse_relaxed_flat_object(text)
        elif allow_relaxed:
            data = _parse_relaxed_flat_object(text)
        else:
            raise
    if not isinstance(data, dict):
        raise ValueError("payload must be an object")
    return data


def _parse_command_payload(payload: str) -> dict:
    text = str(payload or "").strip()
    if not text:
        raise ValueError("empty command payload")

    if len(text) >= 2 and text[0] == text[-1] == "'":
        text = text[1:-1].strip()

    if text.startswith(("{", "[")):
        return _parse_json_object_payload(text, allow_relaxed=True)

    return {"command": text}


def _compatible_command_fields(data: dict) -> dict:
    """Read a compatible-mode command: ``command``, ``action`` or ``state``."""
    command = next(
        (
            data.get(key) for key in ("command", "action", "state")
            if isinstance(data.get(key), str) and data.get(key).strip()
        ),
        None,
    )
    code = data.get("code")
    return {
        "command": command,
        "code": None if code in (None, "") else str(code),
        "request_id": data.get("request_id"),
        "expires_at": data.get("expires_at"),
        "source": data.get("source"),
    }


def compatible_command_name(raw: str | None, commands: dict) -> str:
    """Map a compatible-mode payload to its canonical command (ARM_AWAY...).

    The configured payload names and the canonical names both work, ignoring
    case, so HA discovery's own JSON keeps working after a rename.
    """
    text = str(raw or "").strip()
    if not text:
        return ""
    folded = text.casefold()
    configured = commands.get("payloads") if isinstance(commands.get("payloads"), dict) else {}
    for key, canonical in COMPAT_COMMAND_PAYLOAD_KEYS.items():
        name = configured.get(key)
        if isinstance(name, str) and name.strip() and name.strip().casefold() == folded:
            return canonical
    for canonical in (*COMPAT_COMMAND_PAYLOAD_KEYS.values(), "STATUS", "PING"):
        if canonical.casefold() == folded:
            return canonical
    return text.upper()


def published_state_value(state: str, cfg: dict) -> str:
    """The state topic value: the configured name, or the HA state itself."""
    mapping = cfg.get("state_payloads") if isinstance(cfg.get("state_payloads"), dict) else {}
    value = mapping.get(state)
    return value if isinstance(value, str) and value.strip() else state


def _get_path(data: dict, path: str | None):
    if not path:
        return None
    current: Any = data
    for part in str(path).split("."):
        if isinstance(current, dict) and part in current:
            current = current[part]
        else:
            return None
    return current


class HomeAlarmMQTTManager:
    """Bridge RUBISE Home Alarm to Home Assistant MQTT topics."""

    # Pause between clearing legacy discovery and publishing its replacement.
    _legacy_discovery_settle_seconds = 3.0

    def __init__(self, hass: HomeAssistant, storage, alarm_entity):
        self.hass = hass
        self.storage = storage
        self.alarm = alarm_entity
        self._unsubs: list[Callable[[], None]] = []
        # Sensor topics stay subscribed through a reload until each one is
        # renewed, so a report that arrives meanwhile still reaches the alarm.
        self._sensor_unsubs: dict[str, Callable[[], None]] = {}
        self._sensor_receivers: dict[str, object] = {}
        self._mqtt_loaded = False
        self._last_state: str | None = None
        self._last_status_payload: dict | None = None
        self._subscription_count = 0
        self._last_error: str | None = None
        self._binding_topics: dict[str, list[tuple[str, dict, dict]]] = {}
        self._tamper_only_topics: dict[str, list[tuple[str, dict, dict]]] = {}
        # Last forwarded state per (sensor, binding, instance): repeats of a
        # level are duplicates and bursts inside the retrigger window are one
        # event. Kept across reloads so a config save does not re-forward an
        # unchanged state.
        self._binding_states: dict[tuple[str, str, str], dict] = {}
        # Last state read before a Home Assistant restart. Only compared with
        # the first reading after it; never shown as the current state.
        self._restored_readings: dict[tuple[str, str, str], dict] = {}
        # Bindings whose stored message was seen clear, with that mapping's
        # digest: proof that the broker's copy follows the device.
        self._stored_clear: dict[tuple[str, str, str], str] = {}
        self._readings_loaded = False
        # digest(source, command, code) -> (request_id, expires_at, window_end)
        self._compat_recent: dict[str, tuple[str, str, float]] = {}
        self._compat_last_command: str | None = None
        # client request_id -> (expires_at, expiry timestamp)
        self._compat_supplied: dict[str, tuple[str, float]] = {}
        self._compat_counter = 0
        # Device health per binding key: last seen, online, battery, tamper.
        self._binding_health: dict[tuple[str, str, str], dict] = {}
        self._availability_topics: dict[str, list[tuple[str, dict, dict]]] = {}
        self._health_notified: dict[tuple[str, str], float] = {}
        self._health_dirty = False
        self._health_persist_handle = None
        self._supervision_handle = None
        self._health_loaded = False
        self._learn: MQTTLearnSession | None = None
        self._learn_unsubs: list[Callable[[], None]] = []
        self._learn_stop_handle = None
        self._auto_clear_handles: dict[tuple[str, str, str], asyncio.TimerHandle] = {}
        self._tag_reader_topics: dict[str, str] = {}
        self._diagnostic_unsub = None
        self._diagnostic_stop_handle = None
        self._tasks: set[asyncio.Task] = set()
        self.diagnostics = MQTTDiagnostics(self)
        self._published_discovery_topics: set[str] = set()
        # sensor_id -> ON/OFF last published from its Home Assistant entities.
        self._live_copies: dict[str, str] = {}
        self._live_copy_lock = asyncio.Lock()
        self._last_discovery_warning: str | None = None
        self._last_discovery_publish_count = 0
        self._last_discovery_clear_count = 0
        self._lifecycle_lock = asyncio.Lock()
        self._unloading = False
        self._recovery_task: asyncio.Task | None = None
        self._recovery_attempts = 0
        self._last_recovery_attempt_at: str | None = None
        self._last_recovered_at: str | None = None
        self._last_recovery_log_monotonic = 0.0
        self._recovery_suppressed_errors = 0
        self._last_publish_failure_log_monotonic = 0.0
        self._publish_failure_suppressed_errors = 0
        self._recovery_start_failures = 0
        self._generation = 0
        self._runtime = None
        self._ready = False
        self._connection_unsub = None
        self._snapshot_lock = asyncio.Lock()
        self._sensor_ingress_lock = asyncio.Lock()
        self._duplicate_commands = 0
        self._expired_commands = 0
        self._topic_conflicts = []
        self._binding_conflict_topics = set()
        self._ingress = MQTTIngress(
            self._generation_valid,
            lambda exc: _LOGGER.error("MQTT ingress failed error_type=%s", type(exc).__name__),
            self._handle_ingress_overflow,
        )

    def _handle_ingress_overflow(self, kind, topic, message):
        """Record a bounded-queue rejection without creating more work."""
        self.diagnostics.add_event(
            topic=str(topic or ""),
            payload=getattr(message, "payload", b""),
            result="rejected",
            reason=f"{kind}_queue_full",
            source=kind,
            retained=bool(getattr(message, "retain", False)),
            qos=int(getattr(message, "qos", 0) or 0),
        )

    def _generation_valid(self, generation):
        """Whether work may continue. None marks sensor reports, which outlive a reload."""
        return not self._unloading and self._cfg().get("enabled", False) and generation in (None, self._generation)

    async def _load_runtime(self):
        if self._runtime is None:
            from homeassistant.helpers.storage import Store
            self._runtime = MQTTRuntime(Store(self.hass, 1, f"{DOMAIN}.mqtt_runtime"))
        await self._runtime.load()
        self._published_discovery_topics = set(self._runtime.data["discovery"])

    def _broker_connected(self):
        connected = getattr(ha_mqtt, "is_connected", None)
        if not callable(connected):
            return self._mqtt_available()
        try:
            return bool(connected(self.hass))
        except Exception:  # noqa: BLE001 - MQTT integration not set up yet.
            return False

    def _listen_connection(self):
        if self._connection_unsub or not ha_mqtt:
            return
        subscribe = getattr(ha_mqtt, "async_subscribe_connection_status", None)
        if not callable(subscribe):
            return

        @ha_callback
        def changed(connected):
            self._ready = False
            if not connected:
                self._generation += 1
                self._ingress.invalidate(keep_sensors=True)
            self._schedule_recovery()

        self._connection_unsub = subscribe(self.hass, changed)

    async def _reconcile_cleanup(self):
        if not self._runtime or not self._broker_connected():
            return
        pending = dict(self._runtime.data["cleanup"])
        discovery = set(self._runtime.data["discovery"])
        for topic, payload in list(pending.items()):
            if await self._publish(topic, payload, retain=True):
                del pending[topic]
                if payload == "":
                    discovery.discard(topic)
                    self._published_discovery_topics.discard(topic)
        await self._runtime.update(cleanup=pending, discovery=sorted(discovery))

    async def _record_snapshot(self, sensor_id, state, *, retained=False):
        sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        if not self._runtime or not isinstance(sensor, dict):
            return
        instance = sensor.get("sensor_instance_id")
        if not instance:
            return
        async with self._snapshot_lock:
            snapshots = dict(self._runtime.data["snapshots"])
            sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
            snapshots = {key: value for key, value in snapshots.items() if key in sensors and sensors[key].get("sensor_instance_id") == value.get("instance")}
            snapshots[sensor_id] = {"instance": instance, "state": state, "retained": retained, "received_at": _utc_iso()}
            await self._runtime.update_soon(snapshots=snapshots)

    def _sensor_copies_enabled(self) -> bool:
        discovery = self._cfg().get("discovery", {}) or {}
        return bool(self._cfg().get("enabled", False)) and all(
            discovery.get(key) for key in ("enabled", "publish_binary_sensors", "publish_sensor_activity")
        )

    def _live_copy_payload(self, sensor: dict) -> str | None:
        """The state Home Assistant shows now, or None when it shows none."""
        getter = getattr(getattr(self.hass, "states", None), "get", None)
        if not callable(getter):
            return None
        return {STATE_OPEN: "ON", STATE_CLOSED: "OFF"}.get(entity_bound_state(sensor, getter))

    @staticmethod
    def _copy_follows_entities(sensor: dict) -> bool:
        """True when Home Assistant entities are the sensor's only source.

        With another source as well (an MQTT topic, say), an idle entity says
        nothing about what that source reported.
        """
        kinds = {
            binding.get("kind") for binding in sensor.get("bindings") or []
            if isinstance(binding, dict) and binding.get("enabled") is not False
        }
        return kinds == {"ha_entity_state"}

    def _saved_copy_payload(self, sensor_id: str, sensor: dict) -> str | None:
        snapshot = self._runtime.data["snapshots"].get(sensor_id) if self._runtime else None
        if not snapshot or snapshot.get("instance") != sensor.get("sensor_instance_id"):
            return None
        return self._discovery_binary_state(snapshot.get("state"))

    async def _publish_live_copy(self, sensor_id: str) -> bool:
        """Publish a copy's current state; True when there is nothing to publish."""
        # One at a time and read inside the lock, so the newest state goes last.
        async with self._live_copy_lock:
            return await self._publish_live_copy_locked(sensor_id)

    async def _publish_live_copy_locked(self, sensor_id: str) -> bool:
        if not self._sensor_copies_enabled():
            return True
        sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        if not isinstance(sensor, dict) or not sensor.get("enabled", True) or not self._discovery_sensor_allowed(sensor):
            return True
        follows = self._copy_follows_entities(sensor)
        saved = self._saved_copy_payload(sensor_id, sensor)
        if not follows and saved is not None:
            return True
        payload = self._live_copy_payload(sensor)
        if payload is None:
            return True
        if follows and saved != payload:
            # Republished if the entity is still loading after a restart.
            await self._record_snapshot(sensor_id, "active" if payload == "ON" else "inactive")
        if self._live_copies.get(sensor_id) == payload:
            return True
        self._live_copies.pop(sensor_id, None)
        if not await self._publish(self._sensor_state_topic(sensor_id), payload, retain=True):
            return False
        self._live_copies[sensor_id] = payload
        return True

    async def _follow_entity_states(self) -> bool:
        """Publish the state entities already have, then follow their changes.

        Sensor activity alone is not enough: a smoke detector may not change
        for years, and by default only contacts report that they cleared.
        """
        self._live_copies = {}
        if not self._sensor_copies_enabled():
            return True
        by_entity: dict[str, set[str]] = {}
        for sensor_id, sensor in self._iter_discovery_sensors():
            # Integrated RF Bridge sensors have no MQTT copy.
            if not is_integrated_rf_bridge_sensor(sensor):
                for entity_id in bound_entity_ids(sensor):
                    by_entity.setdefault(entity_id, set()).add(sensor_id)
        if not by_entity:
            return True

        @ha_callback
        def _changed(event):
            for sensor_id in sorted(by_entity.get(event.data.get("entity_id"), ())):
                self._schedule_owned_task(self._publish_live_copy(sensor_id), "sensor_copy")

        if async_track_state_change_event is not None:
            self._unsubs.append(async_track_state_change_event(self.hass, sorted(by_entity), _changed))
        succeeded = True
        for sensor_id in sorted(set().union(*by_entity.values())):
            succeeded = await self._publish_live_copy(sensor_id) and succeeded
        return succeeded

    async def _republish_snapshots(self):
        if not self._runtime or not self._sensor_copies_enabled():
            return True
        succeeded = True
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        for sensor_id, snapshot in list(self._runtime.data["snapshots"].items()):
            sensor = sensors.get(sensor_id, {})
            if self._copy_follows_entities(sensor) and self._live_copy_payload(sensor) is not None:
                continue  # Its current state is published instead.
            if sensor.get("enabled", True) and sensor.get("sensor_instance_id") == snapshot.get("instance") and self._discovery_sensor_allowed(sensor) and self._discovery_binary_state(snapshot.get("state")) is not None:
                succeeded = bool(await self._publish_sensor_state_from_event({"sensor_id": sensor_id, "state": snapshot["state"]}, record=False)) and succeeded
        return succeeded

    def _cfg(self) -> dict:
        return self.storage.get_mqtt()

    def _topics(self) -> dict:
        cfg = self._cfg()
        topics = dict(DEFAULT_MQTT_CONFIG["topics"])
        topics.update(cfg.get("topics", {}) or {})
        commands = cfg.get("commands", {}) or {}
        external = cfg.get("external_sensor_events", {}) or {}
        if commands.get("topic"):
            topics["command"] = commands["topic"]
        if external.get("topic"):
            topics["sensor_event"] = external["topic"]
        return topics

    def _base_topic(self) -> str:
        value = str(self._cfg().get("base_topic") or "home_alarm").strip().strip("/")
        return value or "home_alarm"

    def _sensor_state_topic(self, sensor_id: str) -> str:
        return f"{self._base_topic()}/sensors/{sensor_id}/state"

    def _qos(self) -> int:
        try:
            qos = int(self._cfg().get("qos", 1))
        except (TypeError, ValueError):
            qos = 1
        return qos if qos in (0, 1, 2) else 1

    def _mqtt_available(self) -> bool:
        if ha_mqtt is None:
            return False
        try:
            if self.hass.config_entries.async_loaded_entries("mqtt"):
                return True
        except Exception as exc:  # noqa: BLE001 - compatibility fallback below
            self._last_error = f"mqtt_availability_probe_failed:{type(exc).__name__}"
            _LOGGER.debug(
                "RUBISE Home Alarm MQTT availability probe failed; using runtime fallback",
                exc_info=True,
            )
        return "mqtt" in self.hass.data

    def get_status(self) -> dict:
        cfg = self._cfg()
        return {
            "enabled": bool(cfg.get("enabled", False)),
            "available": bool(self._ready and self._broker_connected()),
            "mqtt_loaded": bool(self._mqtt_loaded),
            "subscriptions": self._subscription_count,
            "tag_reader_subscriptions": len(self._tag_reader_topics),
            "last_state": self._last_state,
            "last_error": self._last_error,
            "discovery_topics_published": self._last_discovery_publish_count,
            "discovery_topics_cleared": self._last_discovery_clear_count,
            "discovery_warning": self._last_discovery_warning,
            "recovery_scheduled": bool(
                self._recovery_task and not self._recovery_task.done()
            ),
            "recovery_attempts": self._recovery_attempts,
            "last_recovery_attempt_at": self._last_recovery_attempt_at,
            "last_recovered_at": self._last_recovered_at,
            "recovery_suppressed_errors": self._recovery_suppressed_errors,
            "recovery_start_failures": self._recovery_start_failures,
            "connected": self._broker_connected(),
            "ready": self._ready and self._broker_connected(),
            "queue_depths": [q.qsize() for q in self._ingress.queues],
            "queue_overflow": self._ingress.dropped,
            "queue_overflow_by_stream": dict(self._ingress.dropped_by_kind),
            "duplicate_commands": self._duplicate_commands,
            "expired_commands": self._expired_commands,
            "pending_cleanup": len(self._runtime.data["cleanup"]) if self._runtime else 0,
            "topic_conflicts": list(self._topic_conflicts),
            "sensor_snapshots": copy.deepcopy(self._runtime.data["snapshots"]) if self._runtime else {},
            "sensor_health": self.health_summary(),
            "command_protocol": "compatible" if (cfg.get("commands", {}) or {}).get("protocol") == "compatible" else "strict",
        }

    async def async_setup(self):
        try:
            await self._load_runtime()
        except Exception as exc:
            self._last_error = _mqtt_failure_code("runtime_load", exc)
            self._schedule_recovery()
            return
        self._listen_connection()
        async with self._lifecycle_lock:
            self._unloading = False
            loaded = await self._async_reload_locked()
        if not loaded:
            self._schedule_recovery()

    async def async_reload(self):
        self._generation += 1
        self._ready = False
        self._ingress.invalidate(keep_sensors=True)
        await self._cancel_recovery()
        async with self._lifecycle_lock:
            if self._unloading:
                return
            loaded = await self._async_reload_locked()
        if not loaded:
            self._schedule_recovery()

    async def _async_reload_locked(self) -> bool:
        if hasattr(self, "_ingress"):
            self._generation += 1
            self._ready = False
            self._ingress.invalidate(keep_sensors=True)
            try:
                await self._load_runtime()
            except Exception as exc:
                self._last_error = _mqtt_failure_code("runtime_load", exc)
                return False
        await self.async_stop_diagnostics_listener()
        await self._clear_unsubs(keep_sensors=True)
        cfg = self._cfg()
        self._mqtt_loaded = self._mqtt_available()
        self._subscription_count = 0
        self._last_error = None
        self._binding_conflict_topics = set()
        self._tag_reader_topics = {}
        self.diagnostics.reset_runtime()
        self._last_discovery_warning = None
        self._last_discovery_publish_count = 0
        self._last_discovery_clear_count = 0

        if getattr(self, "_runtime", None):
            self._listen_connection()
            previous = self._runtime.data["availability"]
            current = self._topics()["availability"]
            if previous and (not cfg.get("enabled") or not cfg.get("publish", {}).get("availability", True) or previous != current):
                pending = dict(self._runtime.data["cleanup"])
                pending[previous] = "offline"
                await self._runtime.update(cleanup=pending, availability=None)
            await self._reconcile_cleanup()
            if not cfg.get("enabled") or not cfg.get("discovery", {}).get("enabled"):
                await self.async_clear_discovery()

        if not cfg.get("enabled", False):
            await self._clear_unsubs()
            self._binding_topics = {}
            self._tamper_only_topics = {}
            self._ready = False
            return not (getattr(self, "_runtime", None) and self._runtime.data["cleanup"])

        if not self._mqtt_loaded or getattr(self, "_runtime", None) and not self._broker_connected():
            self._last_error = "mqtt_unavailable"
            self._log_recovery_failure("mqtt_unavailable")
            await self._clear_unsubs()
            self._binding_topics = {}
            self._tamper_only_topics = {}
            return False

        try:
            self._register_event_listeners()
            await asyncio.wait_for(
                self._subscribe_configured_topics(),
                timeout=MQTT_SUBSCRIPTION_SETUP_TIMEOUT_SECONDS,
            )
            publish = cfg.get("publish", {}) or {}
            initial_results: list[tuple[str, bool]] = []
            if publish.get("state", True):
                initial_results.append(("state", bool(await self.async_publish_state())))
            if publish.get("status", True):
                initial_results.append(("status", bool(await self.async_publish_status())))
            failed_initial = [name for name, succeeded in initial_results if not succeeded]
            if failed_initial:
                raise RuntimeError(
                    "initial_publish_failed:" + ",".join(failed_initial)
                )
            if cfg.get("discovery", {}).get("enabled", False):
                discovery_result = await self.async_publish_discovery()
                if int(discovery_result.get("failed", 0) or 0):
                    raise RuntimeError("discovery_publish_failed")
            if getattr(self, "_runtime", None):
                if not await self._republish_snapshots():
                    raise RuntimeError("snapshot_publish_failed")
            if not await self._follow_entity_states():
                raise RuntimeError("sensor_copy_publish_failed")
            if publish.get("availability", True) and not await self.async_publish_availability(True):
                raise RuntimeError("availability_publish_failed")
            self._ready = not getattr(self, "_topic_conflicts", [])
            self._recovery_attempts = 0
            self._last_recovered_at = _utc_iso()
            self._last_recovery_log_monotonic = 0.0
            self._recovery_suppressed_errors = 0
            self._last_publish_failure_log_monotonic = 0.0
            self._publish_failure_suppressed_errors = 0
            return True
        except Exception as exc:  # noqa: BLE001
            self._last_error = _mqtt_failure_code("setup", exc)
            self._log_recovery_failure(type(exc).__name__)
            await self.async_stop_diagnostics_listener()
            await self._clear_unsubs()
            await self._cancel_owned_tasks()
            self._mqtt_loaded = False
            self._subscription_count = 0
            self._binding_topics = {}
            self._tag_reader_topics = {}
            return False

    def _log_recovery_failure(self, reason: str) -> None:
        """Expose MQTT degradation without producing a retry warning storm."""
        now_mono = time.monotonic()
        if (
            not self._last_recovery_log_monotonic
            or now_mono - self._last_recovery_log_monotonic >= 300.0
        ):
            _LOGGER.warning(
                "RUBISE Home Alarm MQTT bridge unavailable reason=%s "
                "suppressed_since_last=%s",
                reason,
                self._recovery_suppressed_errors,
            )
            self._last_recovery_log_monotonic = now_mono
            self._recovery_suppressed_errors = 0
        else:
            self._recovery_suppressed_errors += 1

    def _log_publish_failure(self, error_type: str) -> None:
        """Report the first publish failure; recovery logs track the outage."""
        if not self._last_publish_failure_log_monotonic:
            _LOGGER.warning(
                "RUBISE Home Alarm MQTT publish failed error_type=%s "
                "suppressed_since_last=%s",
                error_type,
                self._publish_failure_suppressed_errors,
            )
            self._last_publish_failure_log_monotonic = time.monotonic()
            self._publish_failure_suppressed_errors = 0
        else:
            self._publish_failure_suppressed_errors += 1

    def _schedule_recovery(self) -> None:
        """Start one persistent MQTT activation supervisor."""
        if self._unloading or not (self._cfg().get("enabled", False) or getattr(self, "_runtime", None) and self._runtime.data["cleanup"]):
            return
        if self._recovery_task and not self._recovery_task.done():
            return
        coro = self._async_recovery_loop()
        # The supervisor lives for as long as the broker is down. A tracked
        # hass.async_create_task() would hold Home Assistant in STARTING and
        # then make every shutdown stage wait out its timeout; a background
        # task is skipped by both and cancelled automatically when HA stops.
        creator = getattr(self.hass, "async_create_background_task", None)
        try:
            if callable(creator):
                try:
                    task = creator(coro, "home_alarm_mqtt_recovery")
                except Exception as primary_error:  # noqa: BLE001
                    task = asyncio.create_task(
                        coro,
                        name="home_alarm_mqtt_recovery",
                    )
                    _LOGGER.warning(
                        "RUBISE Home Alarm MQTT recovery used event-loop fallback "
                        "error_type=%s",
                        type(primary_error).__name__,
                    )
            else:
                task = asyncio.create_task(coro, name="home_alarm_mqtt_recovery")
        except Exception as exc:  # noqa: BLE001
            if inspect.iscoroutine(coro):
                coro.close()
            self._recovery_start_failures += 1
            _LOGGER.error(
                "RUBISE Home Alarm MQTT recovery could not start error_type=%s",
                type(exc).__name__,
                exc_info=True,
            )
            return
        self._recovery_task = task

    async def _cancel_recovery(self) -> None:
        task = self._recovery_task
        self._recovery_task = None
        if not task or task is asyncio.current_task() or task.done():
            return
        task.cancel()
        await asyncio.gather(task, return_exceptions=True)

    async def _async_recovery_loop(self) -> None:
        """Retry MQTT activation until disabled, unloaded, or recovered."""
        try:
            while not self._unloading and (self._cfg().get("enabled", False) or getattr(self, "_runtime", None) and self._runtime.data["cleanup"]):
                delay = min(
                    MQTT_RECOVERY_MAX_SECONDS,
                    MQTT_RECOVERY_BASE_SECONDS
                    * (2 ** min(self._recovery_attempts, 5)),
                )
                await asyncio.sleep(delay)
                if self._unloading or not (self._cfg().get("enabled", False) or getattr(self, "_runtime", None) and self._runtime.data["cleanup"]):
                    return
                self._recovery_attempts += 1
                self._last_recovery_attempt_at = _utc_iso()
                async with self._lifecycle_lock:
                    if self._unloading:
                        return
                    if await self._async_reload_locked():
                        return
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            # An invariant failure must not turn this into a restart-only
            # recovery path. Record it, retire this task, and install another.
            self._last_error = f"mqtt_recovery_failed:{type(exc).__name__}"
            self._log_recovery_failure(type(exc).__name__)
            self._recovery_task = None
            self._schedule_recovery()
        finally:
            if self._recovery_task is asyncio.current_task():
                self._recovery_task = None

    async def async_unload(self):
        self._unloading = True
        self._generation += 1
        self._ready = False
        await self._ingress.stop()
        if self._connection_unsub:
            self._connection_unsub()
            self._connection_unsub = None
        await self._cancel_recovery()
        async with self._lifecycle_lock:
            cfg = self._cfg()
            if cfg.get("enabled", False) and self._mqtt_loaded and cfg.get("publish", {}).get("availability", True):
                try:
                    await self.async_publish_availability(False)
                except Exception:  # noqa: BLE001
                    _LOGGER.debug("RUBISE Home Alarm MQTT offline publish failed during unload", exc_info=True)
            await self.async_stop_diagnostics_listener()
            await self.async_stop_learning()
            await self._clear_unsubs()
            self._cancel_auto_clears()
            self._cancel_health_timers()
            await self._persist_health()
            await self._cancel_owned_tasks()
            await self._flush_runtime()
            self._mqtt_loaded = False
            self._subscription_count = 0

    async def _flush_runtime(self) -> None:
        """Write delayed changes now, before another manager opens the store."""
        if not self._runtime:
            return
        try:
            await self._runtime.flush()
        except Exception as exc:  # noqa: BLE001 - must not block the unload
            _LOGGER.warning("MQTT runtime state could not be saved error_type=%s", type(exc).__name__)

    def _cancel_auto_clears(self) -> None:
        for handle in self._auto_clear_handles.values():
            handle.cancel()
        self._auto_clear_handles.clear()

    async def _clear_unsubs(self, *, keep_sensors: bool = False):
        unsubs = list(self._unsubs)
        self._unsubs.clear()
        if not keep_sensors:
            unsubs += self._sensor_unsubs.values()
            self._sensor_unsubs = {}
            self._sensor_receivers = {}
        self._run_unsubs(unsubs)

    @staticmethod
    def _run_unsubs(unsubs) -> None:
        for unsub in unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("RUBISE Home Alarm MQTT unsubscribe failed", exc_info=True)

    def _schedule_owned_task(self, coro, purpose: str = "callback") -> None:
        """Create, retain, and observe MQTT background work."""
        if not inspect.isawaitable(coro):
            return
        if purpose == "mqtt_callback" and len(self._tasks) >= 256:
            if inspect.iscoroutine(coro):
                coro.close()
            self._ingress.dropped += 1
            return
        if self._unloading:
            if inspect.iscoroutine(coro):
                coro.close()
            return
        try:
            task = self.hass.async_create_task(coro)
        except Exception as exc:
            if inspect.iscoroutine(coro):
                coro.close()
            _LOGGER.error(
                "RUBISE Home Alarm MQTT task creation failed purpose=%s error_type=%s",
                purpose,
                type(exc).__name__,
            )
            return
        self._tasks.add(task)

        def _done(done_task: asyncio.Task) -> None:
            self._tasks.discard(done_task)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception as exc:
                _LOGGER.error(
                    "RUBISE Home Alarm MQTT task result retrieval failed purpose=%s error_type=%s",
                    purpose,
                    type(exc).__name__,
                )
                return
            if error is not None:
                _LOGGER.error(
                    "RUBISE Home Alarm MQTT task failed purpose=%s error_type=%s",
                    purpose,
                    type(error).__name__,
                )

        task.add_done_callback(_done)

    async def _cancel_owned_tasks(self) -> None:
        """Cancel and collect MQTT background work during teardown."""
        current = asyncio.current_task()
        tasks = [
            task
            for task in tuple(self._tasks)
            if task is not current and not task.done()
        ]
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._tasks = {
            task
            for task in self._tasks
            if task is current and not task.done()
        }

    def _register_event_listeners(self):
        for event_type, handler in (
            ("home_alarm_state_changed", self._on_state_changed),
            ("home_alarm_triggered", self._on_alarm_triggered),
            ("home_alarm_alarm_still_triggered", self._on_alarm_still_triggered),
            ("home_alarm_security_alert", self._on_security_alert),
            ("home_alarm_sos_triggered", self._on_sos_triggered),
            ("home_alarm_sos_cleared", self._on_sos_cleared),
            ("home_alarm_sensor_activity", self._on_sensor_activity),
            ("home_alarm_sensor_anomaly", self._on_sensor_anomaly),
            ("home_alarm_sensor_restored", self._on_sensor_restored),
            ("home_alarm_esphome_intent", self._on_integration_event),
            ("home_alarm_esphome_keypad_intent", self._on_integration_event),
            ("home_alarm_esphome_rf_sensor_event", self._on_integration_event),
            ("home_alarm_rf_bridge_sensor_event", self._on_integration_event),
        ):
            @ha_callback
            def _listener(event, _handler=handler):
                if getattr(getattr(event, "context", None), "user_id", None):
                    _LOGGER.warning(
                        "home_alarm: ignored user-originated private MQTT mirror event type=%s",
                        event.event_type,
                    )
                    return
                self._schedule_callback_result(_handler(event))

            self._unsubs.append(self.hass.bus.async_listen(event_type, _listener))

    async def _subscribe_configured_topics(self):
        self._topic_conflicts = []
        cfg = self._cfg()
        topics = self._topics()
        qos = self._qos()
        previous = dict(self._sensor_receivers)

        commands = cfg.get("commands", {}) or {}
        outbound = {topics[key] for key in ("availability", "state", "status", "event", "command_result")}
        command_conflict = topics["command"] in outbound or output_topic_conflict(topics["command"], cfg)
        sensor_conflict = topics["sensor_event"] in outbound or topics["sensor_event"] == topics["command"] or output_topic_conflict(topics["sensor_event"], cfg)
        if commands.get("enabled", False) and not command_conflict:
            await self._subscribe(topics["command"], self._handle_command_message, qos)
        elif commands.get("enabled"):
            self._topic_conflicts.append({"kind": "command", "topic": topics["command"]})

        external = cfg.get("external_sensor_events", {}) or {}
        if external.get("enabled", False) and not sensor_conflict:
            await self._subscribe(topics["sensor_event"], self._handle_sensor_event_message, qos)
        elif external.get("enabled"):
            self._topic_conflicts.append({"kind": "sensor_event", "topic": topics["sensor_event"]})

        if cfg.get("sensor_bindings", {}).get("enabled", False):
            await self._subscribe_sensor_bindings(qos)
        else:
            self._binding_topics = {}
            self._tamper_only_topics = {}

        # Topics that no sensor uses any more were not renewed above.
        for topic, receiver in previous.items():
            if self._sensor_receivers.get(topic) is receiver:
                self._sensor_receivers.pop(topic)
                self._run_unsubs([self._sensor_unsubs.pop(topic)])

        await self._subscribe_tag_readers(qos)
        await self._scrub_retained_duress_event()

    async def _subscribe(self, topic: str, callback, qos: int):
        if not ha_mqtt:
            return

        kind = "command" if topic == self._topics()["command"] else "credential" if topic in self._tag_reader_topics.values() else "sensor"

        generation = None if kind == "sensor" else getattr(self, "_generation", 0)
        receiver = object()

        @ha_callback
        def _callback(msg):
            # While a sensor topic is renewed, only the newer one of the two
            # overlapping subscriptions reports.
            if kind != "sensor" or self._sensor_receivers.get(topic) is receiver:
                self._ingress.submit(kind, topic, generation, callback, msg)

        if kind == "sensor":
            self._sensor_receivers[topic] = receiver
        unsub = await _maybe_await(ha_mqtt.async_subscribe(self.hass, topic, _callback, qos))
        if not callable(unsub):
            raise RuntimeError("mqtt_subscription_not_established")
        if kind == "sensor":
            replaced = self._sensor_unsubs.pop(topic, None)
            self._sensor_unsubs[topic] = unsub
            if replaced:
                self._run_unsubs([replaced])
        else:
            self._unsubs.append(unsub)
        self._subscription_count += 1

    def _schedule_callback_result(self, result):
        """Schedule callback work from HA worker threads safely."""
        if not inspect.isawaitable(result):
            return
        try:
            self.hass.loop.call_soon_threadsafe(
                self._schedule_owned_task,
                result,
                "mqtt_callback",
            )
        except RuntimeError:
            if inspect.iscoroutine(result):
                result.close()
            _LOGGER.debug("MQTT callback result could not be scheduled; event loop is closed", exc_info=True)

    async def _subscribe_sensor_bindings(self, default_qos: int):
        self._binding_topics = {}
        self._binding_conflict_topics = set()
        self._tamper_only_topics = {}
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        topic_qos: dict[str, int] = {}
        reserved_topics = set(self._topics().values())
        for sensor_id, sensor in sensors.items():
            if not isinstance(sensor, dict):
                continue
            sensor_disabled = not sensor.get("enabled", True)
            for binding in sensor.get("bindings", []) or []:
                if not isinstance(binding, dict) or binding.get("kind") != "mqtt_state":
                    continue
                if binding.get("enabled", True) is False:
                    continue
                cfg = binding.get("config", {}) or {}
                topic = str(cfg.get("topic") or "").strip()
                if sensor_disabled:
                    # A disabled sensor is heard for tamper only. It stays out
                    # of the binding table, so it has no state or health path.
                    if (
                        (cfg.get("tamper_path") or is_tamper_signal(sensor_type=sensor.get("sensor_type")))
                        and topic and "+" not in topic and "#" not in topic
                        and topic not in reserved_topics
                        and not output_topic_conflict(topic, self._cfg())
                    ):
                        self._tamper_only_topics.setdefault(topic, []).append((sensor_id, sensor, binding))
                    continue
                if not topic or "+" in topic or "#" in topic or topic in reserved_topics or output_topic_conflict(topic, self._cfg()):
                    self._topic_conflicts.append({"sensor_id": sensor_id, "topic": topic})
                    continue
                qos = cfg.get("qos", default_qos)
                try:
                    qos = int(qos)
                except (TypeError, ValueError):
                    qos = default_qos
                qos = qos if qos in (0, 1, 2) else default_qos
                self._binding_topics.setdefault(topic, []).append((sensor_id, sensor, binding))
                topic_qos[topic] = max(topic_qos.get(topic, 0), qos)

        live_keys = {
            self._binding_state_key(sensor_id, sensor, binding)
            for records in self._binding_topics.values()
            for sensor_id, sensor, binding in records
        }
        await self._load_readings(live_keys)
        for key in [key for key in self._binding_states if key not in live_keys]:
            self._binding_states.pop(key, None)
            handle = self._auto_clear_handles.pop(key, None)
            if handle:
                handle.cancel()

        for topic, records in self._binding_topics.items():
            if not records:
                continue
            if any(
                binding_filters_overlap(left[2].get("config", {}), right[2].get("config", {}))
                for index, left in enumerate(records)
                for right in records[index + 1:]
            ):
                self._binding_conflict_topics.add(topic)
                self._topic_conflicts.append({"kind": "binding_overlap", "topic": topic})
                continue

            async def _callback(msg, subscribed_topic=topic):
                await self._handle_binding_topic_message(msg, subscribed_topic)

            await self._subscribe(topic, _callback, topic_qos.get(topic, default_qos))

        for topic in self._tamper_only_topics:
            # A topic shared with an enabled sensor is already subscribed.
            if topic in self._binding_topics and topic not in self._binding_conflict_topics:
                continue

            async def _tamper_callback(msg, subscribed_topic=topic):
                await self._handle_tamper_only_message(msg, subscribed_topic)

            await self._subscribe(topic, _tamper_callback, default_qos)

        self._load_health()
        await self._subscribe_availability_topics(reserved_topics)
        self._schedule_supervision()

    async def _subscribe_tag_readers(self, default_qos: int):
        self._tag_reader_topics = {}
        try:
            registry = self.storage.get_credential_identity_registry()
        except Exception:  # noqa: BLE001
            _LOGGER.debug("Credential identity registry unavailable for MQTT tag readers", exc_info=True)
            return
        reserved_topics = set(self._topics().values())
        for reader in registry.get("readers", []) or []:
            if not isinstance(reader, dict):
                continue
            if reader.get("source_type") != "mqtt" or not reader.get("enabled", True):
                continue
            binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
            topic = str(binding.get("topic") or "").strip()
            if not topic or "+" in topic or "#" in topic or topic in reserved_topics or output_topic_conflict(topic, self._cfg()):
                self._topic_conflicts.append({"reader_id": reader.get("reader_id"), "topic": topic})
                continue
            try:
                qos = int(binding.get("qos", default_qos))
            except (TypeError, ValueError):
                qos = default_qos
            qos = qos if qos in (0, 1, 2) else default_qos
            reader_id = str(reader.get("reader_id") or "")
            self._tag_reader_topics[reader_id] = topic

            async def _callback(msg, _reader_id=reader_id):
                await self._handle_tag_reader_message(msg, _reader_id)

            await self._subscribe(topic, _callback, qos)

    async def _handle_tag_reader_message(self, msg, reader_id: str):
        if not self._cfg().get("enabled"):
            return
        self.diagnostics.add_event(
            topic=str(getattr(msg, "topic", self._tag_reader_topics.get(reader_id, ""))),
            payload=getattr(msg, "payload", b""), result="observed", source="tag_reader",
            retained=bool(getattr(msg, "retain", False)), qos=int(getattr(msg, "qos", 0) or 0),
        )
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        if not manager or not hasattr(manager, "async_handle_mqtt_tag_scan"):
            _LOGGER.debug("MQTT tag scan ignored because credential manager is unavailable")
            return
        reader = self.storage.find_credential_reader(reader_id)
        if not reader or not reader.get("enabled", True) or reader.get("source_binding", {}).get("topic") != getattr(msg, "topic", None):
            return
        await manager.async_handle_mqtt_tag_scan(reader, msg)

    async def _publish(self, topic: str, payload: str | dict, *, retain: bool = False) -> bool:
        if not self._mqtt_loaded or not ha_mqtt:
            self._last_error = "mqtt_unavailable"
            self._schedule_recovery()
            return False
        try:
            rendered = _json_payload(payload) if isinstance(payload, dict) else str(payload)
            publish_task = asyncio.ensure_future(
                _maybe_await(
                    ha_mqtt.async_publish(
                        self.hass,
                        topic,
                        rendered,
                        self._qos(),
                        retain,
                    )
                )
            )
            try:
                await asyncio.wait_for(
                    asyncio.shield(publish_task),
                    timeout=MQTT_PUBLISH_TIMEOUT_SECONDS,
                )
            except asyncio.TimeoutError:
                publish_task.add_done_callback(_consume_late_mqtt_publish_result)
                raise
            return True
        except Exception as exc:  # noqa: BLE001
            self._last_error = _mqtt_failure_code("publish", exc)
            self._mqtt_loaded = False
            self._log_publish_failure(type(exc).__name__)
            self._schedule_recovery()
            return False

    async def async_publish_availability(self, online: bool):
        cfg = self._cfg()
        if not cfg.get("enabled", False) or not cfg.get("publish", {}).get("availability", True):
            return False
        topic = self._topics()["availability"]
        published = await self._publish(topic, "online" if online else "offline", retain=True)
        if online and published and self._runtime:
            await self._runtime.update(availability=topic)
        return published

    async def async_publish_state(self):
        cfg = self._cfg()
        if not cfg.get("enabled", False) or not cfg.get("publish", {}).get("state", True):
            return False
        state = self._current_state()
        self._last_state = state
        return await self._publish(
            self._topics()["state"],
            self._published_state(state, cfg),
            retain=bool(cfg.get("retain_state", True)),
        )

    async def async_publish_status(self):
        cfg = self._cfg()
        if not cfg.get("enabled", False) or not cfg.get("publish", {}).get("status", True):
            return False
        payload = self._build_status_payload()
        self._last_status_payload = payload
        return await self._publish(
            self._topics()["status"],
            payload,
            retain=bool(cfg.get("retain_status", True)),
        )

    async def async_publish_event(
        self, event_name: str, payload: dict | None = None, *, allow_retain: bool = True,
    ):
        cfg = self._cfg()
        if not cfg.get("enabled", False) or not cfg.get("publish", {}).get("events", True):
            return False
        data = {
            "schema": _SCHEMA,
            "type": "event",
            "event": str(event_name or "EVENT"),
            "state": self._current_state(),
            "mode": self._current_mode(),
            "timestamp": _utc_iso(),
        }
        if payload:
            for key, value in redact_event_secrets(payload).items():
                if key not in {"code", "pin", "raw_pin"}:
                    data[key] = value
        return await self._publish(
            self._topics()["event"],
            data,
            retain=allow_retain and bool(cfg.get("retain_events", False)),
        )

    def _current_state(self) -> str:
        return str(getattr(self.alarm, "alarm_state", None) or self.storage.data.get("state") or "unknown")

    def _published_state(self, state: str, cfg: dict) -> str:
        """The state topic value, with the configured name for this arming mode.

        The entity reports both arming states as ``arming``; their names are
        configured separately, so look the name up by the exact state.
        """
        exact = getattr(self.alarm, "_state", None)
        if state == "arming" and exact in _ARMING_STATES:
            name = published_state_value(exact, cfg)
            return state if name == exact else name
        return published_state_value(state, cfg)

    def _current_mode(self) -> str | None:
        mode = getattr(self.alarm, "_mode", None) or self.storage.data.get("last_armed")
        return str(mode) if mode else None

    def _build_status_payload(self) -> dict:
        state = self._current_state()
        mode = self._current_mode()
        modes = self.storage.data.get("modes", {})
        mode_cfg = modes.get(mode or state, {}) if isinstance(modes, dict) else {}
        attrs = getattr(self.alarm, "extra_state_attributes", {}) or {}
        lockout = self.storage.get_lockout_state()
        trigger = (self.storage.data.get("alarm_triggers") or [{}])[-1]
        trigger_events = trigger.get("events") or []
        initial = trigger_events[0] if trigger_events else {}
        sos_runtime = self.storage.get_sos_runtime()

        payload = {
            "schema": _SCHEMA,
            "type": "status",
            "state": state,
            "mode": mode or state,
            "mode_label": mode_cfg.get("label") if isinstance(mode_cfg, dict) else None,
            "previous_state": None,
            "last_armed": self.storage.data.get("last_armed"),
            "entry_delay": mode_cfg.get("entry_delay") if isinstance(mode_cfg, dict) else None,
            "exit_delay": mode_cfg.get("exit_delay") if isinstance(mode_cfg, dict) else None,
            "trigger_delay": mode_cfg.get("trigger_delay") if isinstance(mode_cfg, dict) else None,
            "countdown_remaining": attrs.get("remaining_seconds"),
            "triggered_sensor_id": initial.get("sensor_id"),
            "triggered_sensor_name": initial.get("sensor") or trigger.get("initial_sensor"),
            "triggered_zone": initial.get("zone"),
            "sos_active": bool(sos_runtime.get("active")),
            "pin_lockout_active": bool(lockout.get("locked")),
            "pin_lockout_remaining": int(lockout.get("retry_after") or 0),
            "mqtt_enabled": bool(self._cfg().get("enabled", False)),
            "timestamp": _utc_iso(),
        }
        return {k: v for k, v in payload.items() if v is not None}

    async def _on_state_changed(self, event):
        new_state = event.data.get("new_state")
        old_state = event.data.get("old_state")
        await self.async_publish_state()
        await self.async_publish_status()
        if old_state == "triggered" and new_state != "triggered":
            await self.async_publish_event("TRIGGER_CLEARED", {
                "old_state": old_state,
                "new_state": new_state,
                "phase": event.data.get("phase"),
            })
        event_name = _STATE_TO_EVENT.get(str(new_state or ""))
        if event_name:
            await self.async_publish_event(event_name, {
                "old_state": old_state,
                "phase": event.data.get("phase"),
            })

    async def _on_alarm_triggered(self, event):
        data = event.data
        await self.async_publish_state()
        await self.async_publish_status()
        sensor = None
        if data.get("initial_sensor") or data.get("initial_sensor_id"):
            sensor = {
                "id": data.get("initial_sensor_id"),
                "name": data.get("initial_sensor"),
                "zone": data.get("zone"),
            }
        await self.async_publish_event("ALARM_TRIGGERED", {
            "sensor": sensor,
            "armed_mode": data.get("armed_mode"),
        })

    async def _on_alarm_still_triggered(self, event):
        await self.async_publish_event("REMINDER_SENT", dict(event.data))

    async def _on_security_alert(self, event):
        publish = self._cfg().get("publish", {})
        if not publish.get("security_events", True):
            return
        event_type = str(event.data.get("event_type") or "security_alert")
        mapped = {
            "failed_pin": "INVALID_CODE",
            "access_rejected_locked": "COMMAND_DENIED",
            "lockout_triggered": "PIN_LOCKOUT_STARTED",
            "lockout_extended": "PIN_LOCKOUT_EXTENDED",
            "lockout_cleared": "PIN_LOCKOUT_CLEARED",
        }.get(event_type, event_type.upper())
        await self.async_publish_event(mapped, dict(event.data))

    async def _on_sos_triggered(self, event):
        # Opted-in duress details may be seen live, but never stay on the broker.
        await self.async_publish_event(
            "SOS_TRIGGERED", dict(event.data), allow_retain=not is_duress_payload(event.data),
        )

    async def _on_sos_cleared(self, event):
        await self.async_publish_event(
            "SOS_CLEARED", dict(event.data), allow_retain=not is_duress_payload(event.data),
        )

    async def _handle_retained_event_message(self, msg) -> None:
        """Remove a stored event from an earlier version that names duress."""
        if getattr(msg, "retain", False) is True and payload_reveals_duress(getattr(msg, "payload", None)):
            await self._publish(self._topics()["event"], "", retain=True)

    async def _scrub_retained_duress_event(self) -> None:
        """Check what the broker has stored on the event topic."""
        if not ha_mqtt:
            return

        @ha_callback
        def _callback(msg):
            self._schedule_callback_result(self._handle_retained_event_message(msg))

        try:
            unsub = await asyncio.wait_for(
                _maybe_await(ha_mqtt.async_subscribe(self.hass, self._topics()["event"], _callback, 0)),
                timeout=MQTT_RETAINED_EVENT_CHECK_SECONDS,
            )
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - cleanup must never block the mirror
            _LOGGER.debug("RUBISE Home Alarm retained event check failed", exc_info=True)
            return
        if callable(unsub):
            # The broker sends a stored message only when subscribing. Later
            # messages here are live, so they are ignored until the next reload.
            self._unsubs.append(unsub)

    async def _on_sensor_activity(self, event):
        sensor_data = dict(event.data)
        if self._cfg().get("publish", {}).get("sensor_activity", False):
            await self.async_publish_event("SENSOR_ACTIVITY", {"sensor": sensor_data})
        await self._publish_sensor_state_from_event(sensor_data)

    async def _on_sensor_anomaly(self, event):
        await self.async_publish_event("SENSOR_ANOMALY", {"sensor": dict(event.data)})

    async def _on_sensor_restored(self, event):
        await self.async_publish_event("SENSOR_RESTORED", {"sensor": dict(event.data)})

    async def _on_integration_event(self, event):
        if not self._cfg().get("publish", {}).get("integration_events", False):
            return
        name = event.event_type.replace("home_alarm_", "").upper()
        payload = dict(event.data)
        if event.event_type in {"home_alarm_esphome_intent", "home_alarm_esphome_keypad_intent"}:
            payload = public_device_event(payload)
        await self.async_publish_event(name, payload)

    async def _publish_sensor_state_from_event(self, sensor_data: dict, *, record=True):
        if record and sensor_data.get("state") is not None:
            await self._record_snapshot(str(sensor_data.get("sensor_id") or ""), sensor_data["state"])
        discovery = self._cfg().get("discovery", {}) or {}
        if not (
            self._cfg().get("enabled", False)
            and discovery.get("enabled", False)
            and discovery.get("publish_binary_sensors", False)
            and discovery.get("publish_sensor_activity", False)
        ):
            return False

        sensor_id = str(sensor_data.get("sensor_id") or "").strip()
        if not sensor_id:
            return False
        managed = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        sensor = managed.get(sensor_id)
        if not isinstance(sensor, dict) or not sensor.get("enabled", True):
            return False
        if not self._discovery_sensor_allowed(sensor, discovery):
            return False
        state = str(sensor_data.get("state") or "").strip().lower()
        if not state:
            return False
        if self._copy_follows_entities(sensor) and self._live_copy_payload(sensor) is not None:
            return await self._publish_live_copy(sensor_id)
        payload = self._discovery_binary_state(state)
        if payload is None:
            return False
        return await self._publish(self._sensor_state_topic(sensor_id), payload, retain=True)

    def _discovery_binary_state(self, state: str | None) -> str | None:
        value = str(state or "").strip().lower()
        if value in _DISCOVERY_ON_STATES:
            return "ON"
        if value in _DISCOVERY_OFF_STATES:
            return "OFF"
        return None

    def _discovery_prefix(self) -> str:
        prefix = str((self._cfg().get("discovery", {}) or {}).get("prefix") or "homeassistant").strip().strip("/")
        return prefix or "homeassistant"

    def _slug(self, value: str, fallback: str) -> str:
        slug = re.sub(r"[^a-z0-9_]+", "_", str(value or "").strip().lower()).strip("_")
        return slug or fallback

    def _discovery_slug(self, sensor_id, identities=None):
        if identities is None:
            identities = self._runtime.data["identities"] if self._runtime else {}
        if sensor_id in identities:
            return identities[sensor_id]
        slug = self._slug(sensor_id, "sensor")
        occupied = set(identities.values())
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        peers = sorted(key for key in sensors if self._slug(key, "sensor") == slug)
        if slug in occupied or peers and sensor_id != peers[0]:
            slug = f"{slug}_{hashlib.sha256(sensor_id.encode()).hexdigest()[:16]}"
        return slug

    def _alarm_discovery_allowed(self) -> tuple[bool, str | None]:
        commands = self._cfg().get("commands", {}) or {}
        if not commands.get("enabled", False):
            return False, "command_topic_disabled"
        topic = self._topics()["command"]
        outbound = {self._topics()[key] for key in ("availability", "state", "status", "event", "command_result")}
        if topic in outbound or output_topic_conflict(topic, self._cfg()):
            return False, "command_topic_conflict"
        return True, None

    def _discovery_sensor_source_options(self, discovery: dict | None = None) -> dict[str, bool]:
        discovery = discovery if isinstance(discovery, dict) else (self._cfg().get("discovery", {}) or {})
        configured = discovery.get("sensor_sources", {}) or {}
        if not isinstance(configured, dict):
            configured = {}
        return {
            key: configured.get(key, True) is not False
            for key in _DISCOVERY_SENSOR_SOURCE_KEYS
        }

    def _sensor_discovery_sources(self, sensor: dict) -> set[str]:
        sources: set[str] = set()
        values: list[str] = []
        for key in ("origin", "source", "source_type", "source_integration", "source_bridge"):
            value = sensor.get(key)
            if value is not None:
                values.append(str(value).strip().lower())

        binding_kinds: set[str] = set()
        for binding in sensor.get("bindings", []) or []:
            if not isinstance(binding, dict):
                continue
            kind = str(binding.get("kind") or "").strip().lower()
            if kind:
                binding_kinds.add(kind)
                values.append(kind)
            cfg = binding.get("config", {}) or {}
            if isinstance(cfg, dict):
                for key in ("source", "source_type", "source_integration", "source_bridge"):
                    value = cfg.get(key)
                    if value is not None:
                        values.append(str(value).strip().lower())

        text = " ".join(values)
        if "mqtt" in text or binding_kinds.intersection({"mqtt_state", "mqtt_event", "mqtt_sensor_event"}):
            sources.add("mqtt")
        if "rf_bridge" in text or "integrated_rf_bridge" in text or binding_kinds.intersection({"rf_bridge_event"}):
            sources.add("rf_bridge")
        if "esphome" in text:
            sources.add("esphome")
        if "ha_entity" in text or "home_assistant" in text or binding_kinds.intersection({"ha_entity_state"}):
            sources.add("ha_entity")

        if not sources or str(sensor.get("origin") or "").strip().lower() == "manual":
            sources.add("manual")
        return sources

    def _discovery_sensor_allowed(self, sensor: dict, discovery: dict | None = None) -> bool:
        source_options = self._discovery_sensor_source_options(discovery)
        return any(source_options.get(source, True) for source in self._sensor_discovery_sources(sensor))

    def _iter_discovery_sensors(self, *, filtered: bool = True):
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        discovery = self._cfg().get("discovery", {}) or {}
        for sensor_id, sensor in sensors.items():
            if not isinstance(sensor, dict) or not sensor.get("enabled", True):
                continue
            if filtered and not self._discovery_sensor_allowed(sensor, discovery):
                continue
            yield sensor_id, sensor

    @staticmethod
    def _discovery_state_template(cfg: dict) -> str | None:
        """Map renamed state payloads back to HA states for the discovered panel.

        Home Assistant's MQTT panel only knows one arming state, ``arming``.
        """
        mapping = cfg.get("state_payloads") if isinstance(cfg.get("state_payloads"), dict) else {}
        reverse = {
            value: "arming" if state in _ARMING_STATES else state for state, value in mapping.items()
            if isinstance(value, str) and value.strip() and value != state
        }
        if not reverse:
            return None
        return "{{ " + json.dumps(reverse, sort_keys=True) + ".get(value, value) }}"

    def _discovery_device(self, *, include_legacy: bool = False) -> dict:
        # During the one-time migration the legacy identifier is sent too, so a
        # consumer still holding the pre-rebrand device keeps it (area, name).
        identifiers = [DISCOVERY_NODE_ID]
        if include_legacy:
            identifiers.append(LEGACY_DISCOVERY_NODE_ID)
        return {
            "identifiers": identifiers,
            "name": "RUBISE Home Alarm",
            "manufacturer": "RUBISE Home Alarm",
            "model": "MQTT Bridge",
        }

    def _entity_slug(self, value: str, fallback: str) -> str:
        """Slug the way Home Assistant derives entity IDs from names."""
        try:
            from homeassistant.util import slugify

            return slugify(value) or fallback
        except Exception:  # noqa: BLE001 - outside Home Assistant
            return self._slug(value, fallback)

    def _entity_registry(self):
        try:
            from homeassistant.helpers import entity_registry as er

            return er.async_get(self.hass)
        except Exception:  # noqa: BLE001 - no registry (tests, early startup)
            return None

    def _legacy_entity_id(self, domain: str, legacy_unique_id: str, fallback: str) -> str:
        """Entity ID a migrated entity had, so automations keep working.

        A consumer on this Home Assistant is looked up exactly; a remote one
        gets the ID Home Assistant derived from the pre-rebrand names.
        """
        registry = self._entity_registry()
        try:
            entity_id = registry.async_get_entity_id(domain, "mqtt", legacy_unique_id) if registry else None
        except Exception:  # noqa: BLE001 - an unreadable registry uses the derived ID
            entity_id = None
        return entity_id if isinstance(entity_id, str) and entity_id else fallback

    def _adopt_legacy_registry_entries(self, identities: list[tuple[str, str, str]]) -> int:
        """Move pre-rebrand entities nothing will remove to their RUBISE unique IDs.

        Home Assistant removes a legacy entity when its cleared discovery
        config reaches it, and ``default_entity_id`` then gives the new entity
        the same entity ID. That only happens for an entity Home Assistant
        discovered in this session. When the broker has lost the retained
        legacy config, the registry entry stays behind, and the new entity
        used to get a second ID ending in ``_2``. Giving that entry the new
        unique ID lets the new discovery config take it over, with its entity
        ID, name, area and history.
        """
        registry = self._entity_registry()
        if registry is None:
            return 0
        states = getattr(self.hass, "states", None)
        adopted = 0
        for domain, legacy_unique_id, unique_id in identities:
            try:
                entity_id = registry.async_get_entity_id(domain, "mqtt", legacy_unique_id)
                if not entity_id or registry.async_get_entity_id(domain, "mqtt", unique_id):
                    continue
                state = states.get(entity_id) if states is not None else None
                if state is not None and not state.attributes.get("restored"):
                    # Discovered in this session: Home Assistant removes it
                    # when the cleared legacy config reaches it.
                    continue
                registry.async_update_entity(entity_id, new_unique_id=unique_id)
                adopted += 1
            except Exception:  # noqa: BLE001 - the new entity is still created
                _LOGGER.warning("Could not move a pre-rebrand MQTT entity to its RUBISE unique ID", exc_info=True)
        if adopted:
            _LOGGER.info("Moved %s pre-rebrand MQTT entities to their RUBISE unique IDs", adopted)
        return adopted

    async def async_publish_discovery(self):
        cfg = self._cfg()
        discovery = cfg.get("discovery", {}) or {}
        published_topics: list[str] = []
        discovery_payloads: list[tuple[str, dict]] = []
        duplicate_topics_to_clear: set[str] = set()
        warnings: list[str] = []
        skipped_rf_bridge_duplicates = 0
        self._last_discovery_warning = None
        self._last_discovery_publish_count = 0

        if not cfg.get("enabled", False) or not self._mqtt_loaded:
            warning = "mqtt_unavailable"
            self._last_discovery_warning = warning
            return {"result": "unavailable", "published": 0, "topics": [], "warnings": [warning]}
        if not discovery.get("enabled", False):
            warning = "discovery_disabled"
            self._last_discovery_warning = warning
            await self.async_clear_discovery()
            return {"result": "disabled", "published": 0, "topics": [], "warnings": [warning]}

        prefix = self._discovery_prefix()
        retain = bool(discovery.get("retain_discovery", True))
        topics = self._topics()
        known_topics = set(self._published_discovery_topics)
        if self._runtime:
            known_topics.update(self._runtime.data["discovery"])
            known_topics.update(self._runtime.data["cleanup"])
        legacy_alarm_topic = discovery_alarm_topic(prefix, LEGACY_DISCOVERY_NODE_ID)
        # Entities this install published under the legacy node ID are
        # re-created under the new one with their old entity ID.
        migrating = any(
            topic == legacy_alarm_topic or topic.startswith(f"{prefix}/binary_sensor/{LEGACY_DISCOVERY_NODE_ID}_")
            for topic in known_topics
        )
        legacy_topics: set[str] = set()
        clear_legacy = migrating or not (self._runtime and self._runtime.data.get("legacy_discovery_cleared"))
        if clear_legacy:
            legacy_topics.add(legacy_alarm_topic)
            legacy_topics.update(
                topic for topic in known_topics
                if topic.startswith(f"{prefix}/binary_sensor/{LEGACY_DISCOVERY_NODE_ID}_")
            )
        device = self._discovery_device(include_legacy=migrating)
        # (domain, legacy unique ID, unique ID) of every entity published now.
        legacy_identities: list[tuple[str, str, str]] = []

        if discovery.get("publish_alarm_control_panel", False):
            allowed, reason = self._alarm_discovery_allowed()
            if allowed:
                topic = discovery_alarm_topic(prefix)
                payload = {
                    "name": "RUBISE Home Alarm",
                    "unique_id": f"{DISCOVERY_NODE_ID}_alarm",
                    "availability_topic": topics["availability"],
                    "state_topic": topics["state"],
                    "command_topic": topics["command"],
                    "payload_disarm": "DISARM",
                    "payload_arm_home": "ARM_HOME",
                    "payload_arm_away": "ARM_AWAY",
                    "payload_arm_night": "ARM_NIGHT",
                    "code": "REMOTE_CODE",
                    "code_arm_required": bool(cfg.get("commands", {}).get("require_code", True) or not cfg.get("commands", {}).get("allow_arm_without_code", False)),
                    "code_disarm_required": bool(
                        cfg.get("commands", {}).get("require_code", True)
                        or cfg.get("commands", {}).get("protocol") == "compatible"
                        or not cfg.get("commands", {}).get("allow_disarm_without_code", False)
                    ),
                    "command_template": "{{ {'command': action, 'code': code | default('', true), 'source': 'ha_discovery', 'request_id': now().isoformat() ~ '-' ~ (range(2147483647) | random | string), 'expires_at': (now() + timedelta(seconds=30)).isoformat()} | to_json }}",
                    "supported_features": [action.replace("ARM_", "arm_").lower() for action in _COMMAND_TO_ACTION if action != "DISARM" and self.storage.data.get("modes", {}).get("armed_" + action[4:].lower(), {}).get("enabled", False)],
                    "payload_arm_vacation": "ARM_VACATION",
                    "payload_arm_custom_bypass": "ARM_CUSTOM_BYPASS",
                    "retain": False,
                    "device": device,
                }
                if legacy_alarm_topic in known_topics:
                    payload["default_entity_id"] = self._legacy_entity_id(
                        "alarm_control_panel",
                        f"{LEGACY_DISCOVERY_NODE_ID}_alarm",
                        f"alarm_control_panel.{LEGACY_DISCOVERY_NODE_ID}",
                    )
                state_template = self._discovery_state_template(cfg)
                if state_template:
                    payload["value_template"] = state_template
                discovery_payloads.append((topic, payload))
                legacy_identities.append(
                    ("alarm_control_panel", f"{LEGACY_DISCOVERY_NODE_ID}_alarm", payload["unique_id"])
                )
            else:
                warnings.append(f"alarm_discovery_skipped:{reason}")

        if discovery.get("publish_binary_sensors", False):
            if not discovery.get("publish_sensor_activity", False):
                warnings.append("binary_sensor_state_topics_disabled")
            discovery_sensors = list(self._iter_discovery_sensors())
            identities = dict(self._runtime.data["identities"]) if self._runtime else {}
            for sensor_id, _sensor in discovery_sensors:
                identities[sensor_id] = self._discovery_slug(sensor_id, identities)
            # Saved before anything is published under these names.
            if self._runtime and identities != self._runtime.data["identities"]:
                await self._runtime.update(identities=identities)
            for sensor_id, sensor in discovery_sensors:
                slug = identities[sensor_id]
                topic = discovery_sensor_topic(prefix, slug)
                legacy_topic = discovery_sensor_topic(prefix, slug, LEGACY_DISCOVERY_NODE_ID)
                if clear_legacy:
                    legacy_topics.add(legacy_topic)
                if is_integrated_rf_bridge_sensor(sensor):
                    skipped_rf_bridge_duplicates += 1
                    duplicate_topics_to_clear.add(topic)
                    _LOGGER.info(
                        "Skipping MQTT discovery for integrated RF Bridge sensor %s to avoid duplicate HA binary_sensor entities.",
                        sensor_id,
                    )
                    continue
                sensor_type = str(sensor.get("sensor_type") or "unknown").strip().lower()
                payload = {
                    "name": sensor.get("sensor_name") or sensor_id,
                    "unique_id": f"{DISCOVERY_NODE_ID}_sensor_{slug}",
                    "state_topic": self._sensor_state_topic(sensor_id),
                    "payload_on": "ON",
                    "payload_off": "OFF",
                    "availability_topic": topics["availability"],
                    "device": device,
                }
                if legacy_topic in known_topics:
                    payload["default_entity_id"] = self._legacy_entity_id(
                        "binary_sensor",
                        f"{LEGACY_DISCOVERY_NODE_ID}_sensor_{slug}",
                        f"binary_sensor.{self._entity_slug(f'{LEGACY_DISCOVERY_NODE_ID} ' + str(sensor.get('sensor_name') or sensor_id), slug)}",
                    )
                device_class = _DISCOVERY_DEVICE_CLASS.get(sensor_type)
                if device_class:
                    payload["device_class"] = device_class
                discovery_payloads.append((topic, payload))
                legacy_identities.append(
                    ("binary_sensor", f"{LEGACY_DISCOVERY_NODE_ID}_sensor_{slug}", payload["unique_id"])
                )

        if skipped_rf_bridge_duplicates:
            warnings.append(f"skipped_rf_bridge_duplicates:{skipped_rf_bridge_duplicates}")

        planned_topics = {topic for topic, _payload in discovery_payloads}
        stale_topics = sorted((self._published_discovery_topics - planned_topics) | duplicate_topics_to_clear | legacy_topics)
        if self._runtime:
            pending = dict(self._runtime.data["cleanup"])
            pending.update({topic: "" for topic in stale_topics})
            for topic in planned_topics:
                pending.pop(topic, None)
            # Persist only topics already known published — never mark planned
            # topics as owned before publish succeeds.
            await self._runtime.update(cleanup=pending, discovery=sorted(self._published_discovery_topics))
        cleared_topics = []
        for topic in stale_topics:
            if await self._publish(topic, "", retain=True):
                self._published_discovery_topics.discard(topic)
                cleared_topics.append(topic)
            else:
                warnings.append("stale_discovery_clear_failed")
        if self._runtime and cleared_topics:
            # Clearing again after an interruption is harmless, so one write
            # for the whole list is enough.
            pending = dict(self._runtime.data["cleanup"])
            for topic in cleared_topics:
                pending.pop(topic, None)
            await self._runtime.update(cleanup=pending)

        if legacy_topics and "stale_discovery_clear_failed" not in warnings:
            if self._runtime:
                await self._runtime.update(legacy_discovery_cleared=True)
            if migrating and discovery_payloads:
                # Let the consumer remove the legacy entities first, so the
                # re-created ones can take back their entity IDs.
                await asyncio.sleep(self._legacy_discovery_settle_seconds)
        # Not only during the migration: a sensor published for the first time
        # later (enabled again, say) may still have its legacy entity.
        if legacy_identities and self._adopt_legacy_registry_entries(legacy_identities):
            # Every payload shares this device: keep the pre-rebrand device
            # that the adopted entities belong to.
            if LEGACY_DISCOVERY_NODE_ID not in device["identifiers"]:
                device["identifiers"].append(LEGACY_DISCOVERY_NODE_ID)

        for topic, payload in discovery_payloads:
            if await self._publish(topic, payload, retain=retain):
                published_topics.append(topic)
                self._published_discovery_topics.add(topic)

        self._last_discovery_publish_count = len(published_topics)
        failed_count = len(discovery_payloads) - len(published_topics)
        if self._runtime:
            await self._runtime.update(discovery=sorted(self._published_discovery_topics))
        if failed_count:
            warnings.append(f"discovery_publish_failed:{failed_count}")
        if warnings:
            self._last_discovery_warning = "; ".join(warnings)
        return {
            "result": "partial_failure" if failed_count or "stale_discovery_clear_failed" in warnings else "ok",
            "published": len(published_topics),
            "failed": failed_count,
            "topics": published_topics,
            "warnings": warnings,
        }

    async def async_clear_discovery(self):
        topics_to_clear = set(self._published_discovery_topics)
        prefix = self._discovery_prefix()
        discovery = self._cfg().get("discovery", {}) or {}

        # Repair discovery created before topic ownership was persisted while
        # keeping deletion constrained to RUBISE-owned object IDs.
        if discovery.get("publish_alarm_control_panel", False):
            topics_to_clear.add(discovery_alarm_topic(prefix))
            topics_to_clear.add(discovery_alarm_topic(prefix, LEGACY_DISCOVERY_NODE_ID))
        if discovery.get("publish_binary_sensors", False):
            for sensor_id, _sensor in self._iter_discovery_sensors(filtered=False):
                slug = self._discovery_slug(sensor_id)
                topics_to_clear.add(discovery_sensor_topic(prefix, slug))
                topics_to_clear.add(discovery_sensor_topic(prefix, slug, LEGACY_DISCOVERY_NODE_ID))

        if self._runtime:
            topics_to_clear.update(self._runtime.data["discovery"])
            pending = dict(self._runtime.data["cleanup"])
            pending.update({topic: "" for topic in topics_to_clear})
            await self._runtime.update(cleanup=pending)

        cleared: list[str] = []
        for topic in sorted(topics_to_clear):
            if await self._publish(topic, "", retain=True):
                cleared.append(topic)

        self._published_discovery_topics.difference_update(cleared)
        if self._runtime:
            pending = dict(self._runtime.data["cleanup"])
            for topic in cleared:
                pending.pop(topic, None)
            await self._runtime.update(cleanup=pending, discovery=sorted(topics_to_clear - set(cleared)))
        self._last_discovery_clear_count = len(cleared)
        failed = len(topics_to_clear) - len(cleared)
        return {"result": "partial_failure" if failed else "ok", "failed": failed, "cleared": len(cleared), "topics": cleared}

    async def _handle_command_message(self, msg):
        generation = self._generation
        if not self._generation_valid(generation):
            return
        commands = copy.deepcopy(self._cfg().get("commands", {}) or {})
        self.diagnostics.add_event(
            topic=str(getattr(msg, "topic", self._topics()["command"])),
            payload=getattr(msg, "payload", b""), result="observed", source="command",
            retained=bool(getattr(msg, "retain", False)), qos=int(getattr(msg, "qos", 0) or 0),
        )
        request_id = None
        source = "mqtt"
        command = None

        if getattr(msg, "retain", False):
            await self._publish_command_result(
                command=None,
                accepted=False,
                reason="retained_message_ignored",
                source=source,
                request_id=request_id,
            )
            return

        if not commands.get("enabled", False):
            await self._publish_command_result(
                command=None,
                accepted=False,
                reason="commands_disabled",
                source=source,
                request_id=request_id,
            )
            return

        compatible = commands.get("protocol") == "compatible"
        try:
            payload = msg.payload
            if len(_mqtt_payload_bytes(payload)) > MAX_MQTT_PAYLOAD_BYTES:
                raise ValueError("payload_too_large")
            if isinstance(payload, bytes):
                payload = payload.decode("utf-8")
            payload = str(payload or "").strip()
            data = _parse_command_payload(payload)
            if compatible:
                data = _compatible_command_fields(data)
        except Exception:
            await self._publish_command_result(
                command=None,
                accepted=False,
                reason="invalid_payload",
                source=source,
                request_id=request_id,
            )
            return

        request_id = _bounded_mqtt_text(data.get("request_id"), 128) or None
        source = _bounded_mqtt_text(data.get("source") or "mqtt", 128)
        if compatible:
            command = compatible_command_name(_bounded_mqtt_text(data.get("command"), 64), commands)
        else:
            command = _bounded_mqtt_text(data.get("command"), 64).upper()
        code_value = data.get("code")
        code = str(code_value) if code_value is not None else None

        allowed_sources = [str(v) for v in commands.get("allowed_sources", []) if str(v).strip()]
        if allowed_sources and source not in allowed_sources:
            await self._deny_command(command, "source_not_allowed", source, request_id)
            return

        if command == "STATUS":
            await self.async_publish_status()
            await self._publish_command_result(command, True, source=source, request_id=request_id, message="Status published")
            return
        if command == "PING":
            await self._publish_command_result(command, True, source=source, request_id=request_id, message="pong")
            await self.async_publish_status()
            return

        action = _COMMAND_TO_ACTION.get(command)
        if not action:
            await self._deny_command(command, "unknown_command", source, request_id)
            return

        if compatible:
            data = {**data, **self._compatible_request(source, command, code, data)}
            request_id = data["request_id"]

        try:
            raw_id = data.get("request_id")
            if not isinstance(raw_id, str) or not raw_id.strip() or len(raw_id) > 128:
                raise ValueError("invalid_request_id")
            request_id = raw_id
            expiry = expiry_timestamp(data.get("expires_at"))
            claim_key, previous = await self._runtime.claim(source, request_id, command, expiry)
        except ValueError as exc:
            if str(exc) == "command_expired":
                self._expired_commands += 1
            await self._deny_command(command, str(exc), source, request_id)
            return
        except Exception:
            await self._deny_command(command, "command_persistence_unavailable", source, request_id)
            return
        if previous is not None:
            self._duplicate_commands += 1
            waiter = previous.get("waiter")
            if waiter is not None:
                try:
                    previous = await asyncio.wait_for(
                        asyncio.shield(waiter),
                        timeout=max(0.0, expiry - time.time()),
                    )
                except asyncio.TimeoutError:
                    previous = {"accepted": False, "reason": "outcome_unknown"}
            await self._publish_command_result(command, previous["accepted"], reason=previous.get("reason"), source=source, request_id=request_id)
            return

        def execution_guard():
            if not self._generation_valid(generation) or not self._cfg().get("commands", {}).get("enabled") or getattr(msg, "topic", None) != self._topics()["command"]:
                return "command_invalidated"
            if self._cfg().get("commands", {}) != commands:
                return "command_policy_changed"
            if time.time() >= expiry:
                return "command_expired"
            return None

        is_disarm = action == "disarm"
        code_required = bool(commands.get("require_code", True))
        no_code_allowed = (
            (not code_required)
            # Compatible mode never disarms without a code: the payload is
            # plain and any client on the broker could send it.
            and ((is_disarm and not compatible and commands.get("allow_disarm_without_code", False))
                 or ((not is_disarm) and commands.get("allow_arm_without_code", False)))
        )
        try:
            reason = execution_guard()
            accepted = False
            if reason is None:
                accepted, reason = await self._execute_alarm_command(action, code, no_code_allowed, source, execution_guard=execution_guard, request_id=request_id)
        except asyncio.CancelledError:
            await asyncio.shield(self._runtime.abandon(claim_key))
            raise
        except Exception as exc:  # noqa: BLE001
            _LOGGER.error(
                "RUBISE Home Alarm MQTT command failed command=%s error_type=%s",
                command,
                type(exc).__name__,
            )
            accepted, reason = False, "outcome_unknown"

        try:
            await self._runtime.complete(claim_key, accepted, reason)
        except Exception:
            _LOGGER.error("MQTT command completed but outcome persistence failed")
            # Never flip a committed alarm action to deny — clients may retry
            # and double-transition. Keep the real execute outcome.
            if not accepted:
                accepted, reason = False, "outcome_unknown"
            elif not reason:
                reason = "accepted_persistence_failed"

        if accepted:
            await self.async_publish_status()
            await self._publish_command_result(command, True, source=source, request_id=request_id, message="Command accepted")
            await self.async_publish_event("COMMAND_ACCEPTED", {"command": command, "source": source, "request_id": request_id})
        else:
            if reason == "command_expired":
                self._expired_commands += 1
            await self._deny_command(command, reason or "not_allowed", source, request_id)

    def _compatible_request(self, source: str, command: str, code: str | None, data: dict) -> dict:
        """Request ID and expiry for a compatible-mode command.

        A client-supplied request ID is kept, with a generated expiry when it
        sent none; a retry reuses that expiry. Otherwise an identical command
        inside the duplicate window reuses the first one's ID and expiry. The
        ledger then answers it from the first result instead of acting twice.
        A different command in between makes the next one a new request.
        """
        now = time.time()
        if command != self._compat_last_command:
            self._compat_recent.clear()
            self._compat_last_command = command
        expires_at = (
            datetime.fromtimestamp(now, timezone.utc) + timedelta(seconds=COMPAT_EXECUTION_SECONDS)
        ).isoformat()
        supplied = data.get("request_id")
        if isinstance(supplied, str) and supplied.strip():
            if data.get("expires_at"):
                return {"request_id": supplied, "expires_at": data["expires_at"]}
            self._compat_supplied = {
                key: value for key, value in self._compat_supplied.items() if value[1] > now
            }
            known = self._compat_supplied.get(supplied)
            if known:
                return {"request_id": supplied, "expires_at": known[0]}
            if len(supplied) <= 128:
                if len(self._compat_supplied) >= _COMPAT_RECENT_LIMIT:
                    self._compat_supplied.pop(next(iter(self._compat_supplied)))
                self._compat_supplied[supplied] = (expires_at, now + COMPAT_EXECUTION_SECONDS)
            return {"request_id": supplied, "expires_at": expires_at}
        digest = hashlib.sha256(
            json.dumps(["compat", source, command, code or ""]).encode()
        ).hexdigest()
        self._compat_recent = {
            key: value for key, value in self._compat_recent.items() if value[2] > now
        }
        recent = self._compat_recent.get(digest)
        if recent:
            return {"request_id": recent[0], "expires_at": recent[1]}
        if len(self._compat_recent) >= _COMPAT_RECENT_LIMIT:
            self._compat_recent.pop(next(iter(self._compat_recent)))
        self._compat_counter += 1
        request_id = f"compat-{int(now * 1000)}-{self._compat_counter}"
        self._compat_recent[digest] = (request_id, expires_at, now + COMPAT_DUPLICATE_WINDOW_SECONDS)
        return {"request_id": request_id, "expires_at": expires_at}

    async def _execute_alarm_command(
        self,
        action: str,
        code: str | None,
        no_code_allowed: bool,
        source: str,
        *,
        execution_guard=None,
        request_id=None,
    ) -> tuple[bool, str | None]:
        if not self.alarm:
            return False, "internal_error"

        source_context = {"source": source or "mqtt", "request_id": request_id}

        # A code that was sent is always checked, so a duress PIN is never
        # mistaken for a command without one.
        if code is None or not code.strip():
            if not no_code_allowed:
                # Refused here: the shared path would apply the External
                # Platforms PIN policy, which can be looser than this one.
                return False, "missing_code"
            user = {"id": "mqtt", "name": "MQTT", "role": "admin", "enabled": True}
            ok = await self.alarm.async_execute_authenticated_action(
                action,
                user,
                "mqtt_no_pin",
                source_context=source_context,
                execution_guard=execution_guard,
            )
            return bool(ok), None if ok else (
                execution_guard() if execution_guard else None
            ) or self._reason_for_action_failure(action)

        result = await self.alarm.async_execute_card_command(
            action,
            code=code,
            source="mqtt_command",
            source_context=source_context,
            request_id=request_id,
            execution_guard=execution_guard,
        )
        return bool(result.get("accepted")), result.get("reason")

    def _reason_for_action_failure(self, action: str) -> str:
        if action.startswith("arm_"):
            mode_key = "armed_" + action.replace("arm_", "", 1)
            mode = self.storage.data.get("modes", {}).get(mode_key)
            if not mode or not mode.get("enabled", False):
                return "mode_disabled"
        return "not_allowed"

    async def _deny_command(self, command: str | None, reason: str, source: str, request_id: str | None):
        event = "INVALID_CODE" if reason in {"invalid_code", "missing_code"} else "COMMAND_DENIED"
        await self.async_publish_event(event, {
            "command": command,
            "reason": reason,
            "source": source,
            "request_id": request_id,
        })
        await self._publish_command_result(command, False, reason=reason, source=source, request_id=request_id)

    async def _publish_command_result(
        self,
        command: str | None,
        accepted: bool,
        *,
        reason: str | None = None,
        source: str = "mqtt",
        request_id: str | None = None,
        message: str | None = None,
    ):
        cfg = self._cfg()
        if not cfg.get("commands", {}).get("publish_results", True):
            return False
        lockout = self.storage.get_lockout_state()
        payload = {
            "schema": _SCHEMA,
            "type": "command_result",
            "request_id": request_id,
            "source": source,
            "command": command,
            "accepted": bool(accepted),
            "state": self._current_state(),
            "message": message,
            "reason": reason,
            "lockout_active": bool(lockout.get("locked")),
            "lockout_remaining": int(lockout.get("retry_after") or 0),
            "timestamp": _utc_iso(),
        }
        payload = {k: v for k, v in payload.items() if v is not None}
        return await self._publish(self._topics()["command_result"], payload, retain=False)

    async def _handle_sensor_event_message(self, msg):
        if not self._cfg().get("enabled") or not self._cfg().get("external_sensor_events", {}).get("enabled") or getattr(msg, "topic", None) != self._topics()["sensor_event"]:
            return
        external = self._cfg().get("external_sensor_events", {}) or {}
        topic = str(getattr(msg, "topic", self._topics()["sensor_event"]))
        self.diagnostics.add_event(
            topic=topic, payload=getattr(msg, "payload", b""), result="observed",
            source="generic_sensor_event", retained=bool(getattr(msg, "retain", False)),
            qos=int(getattr(msg, "qos", 0) or 0),
        )
        if getattr(msg, "retain", False) and external.get("ignore_retained", True):
            await self._reject_sensor_event("retained_message_ignored", getattr(msg, "topic", None))
            return
        if len(_mqtt_payload_bytes(getattr(msg, "payload", b""))) > MAX_MQTT_PAYLOAD_BYTES:
            await self._reject_sensor_event("payload_too_large", getattr(msg, "topic", None))
            return
        try:
            raw = msg.payload.decode("utf-8") if isinstance(msg.payload, bytes) else str(msg.payload or "")
            data = _parse_json_object_payload(raw, allow_relaxed=True)
        except Exception:
            await self._reject_sensor_event("invalid_payload", getattr(msg, "topic", None))
            return

        topic = getattr(msg, "topic", self._topics()["sensor_event"])
        async with self._sensor_ingress_lock:
            if self._generation_valid(None):
                await self._process_external_sensor_payload(data, topic=topic, retained=bool(getattr(msg, "retain", False)))

    async def _process_external_sensor_payload(self, data: dict, *, topic: str, retained: bool = False):
        if not self.alarm:
            await self._reject_sensor_event("internal_error", topic)
            return
        external = self._cfg().get("external_sensor_events", {}) or {}
        sensor_id = str(data.get("sensor_id") or data.get("id") or "").strip()
        if not sensor_id or not _SAFE_SENSOR_ID_RE.match(sensor_id):
            await self._reject_sensor_event("invalid_payload", topic, {"sensor_id": sensor_id})
            return

        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        # What the message leaves out comes from the managed sensor.
        stored = sensors.get(sensor_id)
        stored = stored if isinstance(stored, dict) else {}
        sensor_name = _bounded_mqtt_text(
            data.get("sensor_name") or data.get("name") or stored.get("sensor_name") or sensor_id, 128,
        )
        sensor_type = _bounded_mqtt_text(
            data.get("sensor_type") or data.get("type") or stored.get("sensor_type") or "unknown", 32,
        ).lower() or "unknown"
        event_name = _bounded_mqtt_text(data.get("event") or _SENSOR_TYPE_EVENTS.get(sensor_type, "activity"), 64).lower()
        state = data.get("state")
        state = _bounded_mqtt_text(state, 128).lower() if state is not None else None

        # Historical stats never reserve or reactivate a deleted public ID.
        # Only an active managed record owns a sensor_id at runtime.
        known = sensor_id in sensors
        if not known and self.storage.was_sensor_recently_deleted(sensor_id):
            await self._reject_sensor_event("deleted_sensor", topic, {"sensor_id": sensor_id})
            return
        if not known and not external.get("allow_unknown_sensors", False) and not external.get("auto_promote_sensors", False):
            await self._reject_sensor_event("unknown_sensor", topic, {"sensor_id": sensor_id})
            return
        if not known and external.get("auto_promote_sensors", False):
            mqtt_owned = sum(
                1 for item in sensors.values()
                if isinstance(item, dict) and item.get("origin") == "mqtt"
            )
            if mqtt_owned >= _MAX_AUTO_PROMOTED_MQTT_SENSORS:
                await self._reject_sensor_event("sensor_limit_reached", topic, {"sensor_id": sensor_id})
                return
            snapshot_roots = ("sensor_manager",)
            data_snapshot = snapshot_mapping_roots(
                self.storage.data, snapshot_roots
            )
            try:
                self.storage.add_managed_sensor(
                    sensor_id,
                    sensor_name,
                    sensor_type,
                    enabled=True,
                    bindings=[{"kind": "mqtt_sensor_event", "config": {"topic": topic}}],
                    origin="mqtt",
                    origin_detail="generic_sensor_event",
                )
                await self.storage.save(
                    emit_config_changed=True,
                    changed_domains={"sensors", "mqtt"},
                    change_source="mqtt_sensor_auto_promotion",
                )
            except ValueError:
                restore_mapping_roots_in_place(
                    self.storage.data, data_snapshot, snapshot_roots
                )
                return
            except BaseException:
                restore_mapping_roots_in_place(
                    self.storage.data, data_snapshot, snapshot_roots
                )
                raise

        suppress = event_name in _LOW_BATTERY_EVENTS
        payload = self._normalized_sensor_payload(
            sensor_id=sensor_id,
            sensor_name=sensor_name,
            sensor_type=sensor_type,
            event=event_name,
            state=state,
            topic=topic,
            source_type="mqtt",
            source="mqtt",
            retained=retained,
            suppress_alarm_trigger=suppress,
            timestamp=data.get("timestamp") or data.get("ts"),
            extra={
                "source_integration": "mqtt",
                "source_bridge": "mqtt",
                "mqtt_source": _bounded_mqtt_text(data.get("source") or data.get("device"), 128),
                "device": _bounded_mqtt_text(data.get("device"), 128),
            },
        )
        sensor_owned = isinstance(sensors.get(sensor_id), dict)
        enabled_at_ingress = sensor_owned and sensors[sensor_id].get("enabled", True)

        def execution_valid():
            external_now = self._cfg().get("external_sensor_events", {}) or {}
            current = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            if sensor_owned and not (
                isinstance(current, dict) and (current.get("enabled", True) or not enabled_at_ingress)
            ):
                return False
            return (
                self._generation_valid(None)
                and external_now.get("enabled", False)
                and self._topics()["sensor_event"] == topic
            )

        await self.alarm._process_normalized_sensor_event(payload, execution_guard=execution_valid)  # noqa: SLF001

    async def _handle_tamper_only_message(self, msg, topic: str) -> None:
        """Read tamper from disabled sensors on this topic, and nothing else."""
        for sensor_id, sensor, binding in self._tamper_only_topics.get(topic, ()):
            try:
                await self._handle_disabled_sensor_tamper(msg, sensor_id, sensor, binding, topic)
            except Exception as exc:  # noqa: BLE001 - must not disturb an enabled sensor on this topic
                _LOGGER.debug(
                    "MQTT tamper check failed for disabled sensor %s error_type=%s",
                    sensor_id, type(exc).__name__,
                )

    async def _handle_disabled_sensor_tamper(self, msg, sensor_id: str, sensor: dict, binding: dict, topic: str) -> None:
        def still_disabled() -> bool:
            sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
            return (
                self._generation_valid(None)
                and self._cfg().get("sensor_bindings", {}).get("enabled", False)
                and sensors.get(sensor_id) is sensor
                and not sensor.get("enabled", True)
                and binding in sensor.get("bindings", [])
                and binding.get("enabled", True) is not False
            )

        if not still_disabled() or not self.alarm:
            return
        cfg = binding.get("config", {}) or {}
        retained = bool(getattr(msg, "retain", False))
        if retained and retained_policy(cfg) == "ignore":
            return
        qos = int(getattr(msg, "qos", cfg.get("qos", self._qos())) or 0)
        evaluation = evaluate_binding_payload(msg.payload, sensor, cfg, retained=retained, qos=qos)
        if evaluation.get("reason") in {"sensor_id_mismatch", "invalid_payload", "payload_too_large"}:
            return
        parsed = evaluation.get("raw_object")
        if cfg.get("tamper_path") and isinstance(parsed, dict):
            tamper = self._health_flag(_get_path(parsed, cfg["tamper_path"]))
            if tamper is not None:
                record = self._health_record(self._binding_state_key(sensor_id, sensor, binding))
                self._health_dirty = True
                self._set_health_flag(record, "tamper", tamper, sensor_id, sensor)
        mapped, _reason = self._mapped_from_evaluation(evaluation)
        if not mapped or not is_tamper_signal(mapped.get("event"), sensor.get("sensor_type")):
            return
        state_key = self._binding_state_key(sensor_id, sensor, binding)
        if self._duplicate_binding_reason(
            state_key, sensor.get("sensor_type"), cfg, mapped, sensor_id=sensor_id, sensor=sensor,
        ):
            return
        payload = self._normalized_sensor_payload(
            sensor_id=sensor_id,
            sensor_name=sensor.get("sensor_name") or sensor_id,
            sensor_type=sensor.get("sensor_type") or "unknown",
            event=mapped["event"],
            state=mapped.get("state"),
            topic=topic,
            source_type="mqtt_binding",
            source="mqtt_binding",
            retained=retained,
            suppress_alarm_trigger=True,
            extra={
                "source_integration": "mqtt",
                "source_bridge": "mqtt",
                "mqtt_binding_id": binding.get("id"),
                "raw": mapped.get("raw"),
            },
        )
        await self.alarm._process_normalized_sensor_event(payload, execution_guard=still_disabled)  # noqa: SLF001
        if still_disabled():
            self._remember_binding_state(state_key, mapped)

    async def _handle_binding_topic_message(self, msg, topic: str):
        await self._handle_tamper_only_message(msg, topic)
        matched = False
        first_rejection: tuple[str, str | None, dict | None] | None = None
        for sensor_id, sensor, binding in self._binding_topics.get(topic, []):
            try:
                processed, reason = await self._handle_binding_message(msg, sensor_id, sensor, binding)
            except Exception as exc:  # noqa: BLE001
                _LOGGER.error(
                    "RUBISE Home Alarm MQTT binding dispatch failed for sensor %s error_type=%s",
                    sensor_id,
                    type(exc).__name__,
                )
                processed, reason = False, "invalid_payload"
            if processed:
                matched = True
            elif reason in IGNORED_BINDING_REASONS:
                matched = True
            elif reason and reason != "sensor_id_mismatch" and first_rejection is None:
                first_rejection = (reason, sensor_id, binding)
        if not matched and first_rejection:
            reason, sensor_id, binding = first_rejection
            extra = {"source_type": "mqtt_binding"}
            if sensor_id:
                extra["sensor_id"] = sensor_id
            binding_id = str((binding or {}).get("id") or "") or None
            publish, suppressed = self.diagnostics.should_publish_rejection(
                binding_id=binding_id,
                topic=topic,
                payload=getattr(msg, "payload", b""),
                reason=reason,
            )
            if publish:
                cfg = (binding or {}).get("config", {}) or {}
                managed_sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id, {})
                hidden = self.diagnostics.is_sensitive_topic(topic)
                extra.update({
                    "binding_id": binding_id,
                    "payload_format": str(cfg.get("payload_format") or "text"),
                    "expected_mapping_summary": expected_mapping_summary(cfg, managed_sensor.get("sensor_type")),
                    "suppressed_identical_rejections": suppressed,
                    **safe_payload_details(getattr(msg, "payload", b""), hidden=hidden),
                })
                await self._reject_sensor_event(reason, topic, extra)

    async def _handle_binding_message(self, msg, sensor_id: str, sensor: dict, binding: dict):
        generation = self._generation
        current = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        if not self._cfg().get("enabled") or not self._cfg().get("sensor_bindings", {}).get("enabled") or current is not sensor or not sensor.get("enabled", True) or binding not in sensor.get("bindings", []) or not binding.get("enabled", True):
            return False, "binding_disabled"
        if not self.alarm:
            return False, "internal_error"
        cfg = binding.get("config", {}) or {}
        binding_id = str(binding.get("id") or "") or None
        qos = int(getattr(msg, "qos", cfg.get("qos", self._qos())) or 0)
        retained = bool(getattr(msg, "retain", False))
        policy = retained_policy(cfg)
        ignored_change = False
        if retained and policy == "ignore":
            ignored_change = await self._ignored_reading_changed(msg, sensor_id, sensor, binding, cfg, qos)
            if not ignored_change:
                evaluation = evaluate_binding_payload(msg.payload, sensor, cfg, retained=True, qos=qos)
                self.diagnostics.add_event(
                    topic=str(getattr(msg, "topic", cfg.get("topic") or "")), payload=msg.payload,
                    result="rejected", reason="retained_message_ignored", sensor_id=sensor_id,
                    sensor_name=sensor.get("sensor_name"), sensor_type=sensor.get("sensor_type"),
                    binding_id=binding_id, evaluation=evaluation, retained=True, qos=qos,
                )
                return False, "retained_message_ignored"
        topic = getattr(msg, "topic", cfg.get("topic"))
        try:
            evaluation = evaluate_binding_payload(
                msg.payload, sensor, cfg, retained=retained and not ignored_change, qos=qos,
            )
            mapped, reason = self._mapped_from_evaluation(evaluation)
            state_key = self._binding_state_key(sensor_id, sensor, binding)
            changed_while_away = bool(
                retained and mapped and self._changed_during_outage(state_key, sensor_id, sensor, cfg, mapped)
            )
            if evaluation.get("reason") not in {"sensor_id_mismatch", "invalid_payload", "payload_too_large"}:
                self._record_health_message(
                    state_key, sensor_id, sensor, cfg, evaluation.get("raw_object"),
                    heard=not retained or changed_while_away,
                )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug(
                "MQTT diagnostics evaluator failed; using isolated legacy mapper for %s error_type=%s",
                sensor_id,
                type(exc).__name__,
            )
            changed_while_away = False
            try:
                mapped, reason = self._map_binding_payload(msg.payload, sensor, cfg)
                evaluation = {}
            except Exception as fallback_exc:  # noqa: BLE001
                _LOGGER.warning(
                    "RUBISE Home Alarm MQTT binding payload rejected for %s error_type=%s",
                    sensor_id,
                    type(fallback_exc).__name__,
                )
                self.diagnostics.add_event(
                    topic=str(topic or ""), payload=msg.payload, result="rejected", reason="invalid_payload",
                    sensor_id=sensor_id, sensor_name=sensor.get("sensor_name"), sensor_type=sensor.get("sensor_type"),
                    binding_id=binding_id, retained=retained, qos=qos,
                )
                return False, "invalid_payload"
        if not mapped:
            ignored = reason in IGNORED_BINDING_REASONS
            self.diagnostics.add_event(
                topic=str(topic or ""), payload=msg.payload,
                result="ignored" if ignored else "rejected",
                reason=reason or "payload_not_mapped", sensor_id=sensor_id,
                sensor_name=sensor.get("sensor_name"), sensor_type=sensor.get("sensor_type"),
                binding_id=binding_id, evaluation=evaluation, retained=retained, qos=qos,
            )
            return False, reason or "payload_not_mapped"
        if evaluation.get("payload_format") == "json":
            mapped["report"] = binding_report_fields(evaluation.get("raw_object"), cfg)

        def execution_valid():
            current_sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            current_cfg = binding.get("config", {}) or {}
            return (
                self._generation_valid(None)
                and self._cfg().get("sensor_bindings", {}).get("enabled", False)
                and current_sensor is sensor
                and sensor.get("enabled", True)
                and binding in sensor.get("bindings", [])
                and binding.get("enabled", True)
                and str(current_cfg.get("topic") or "").strip() == str(topic or "").strip()
            )

        state_key = self._binding_state_key(sensor_id, sensor, binding)
        if retained and retained_policy(cfg) == "state_only" and not changed_while_away:
            if not execution_valid():
                return False, "binding_disabled"
            self._remember_binding_state(state_key, mapped, cfg=cfg)
            if mapped.get("state") in INACTIVE_SENSOR_STATES:
                self._binding_states[state_key]["retained_close_generation"] = generation
                self._reconcile_contact_close(sensor_id, sensor)
            await self._save_reading(state_key, sensor)
            await self._record_snapshot(sensor_id, mapped.get("state"), retained=True)
            await self._publish_sensor_state_from_event({"sensor_id": sensor_id, "state": mapped.get("state")}, record=False)
            self.diagnostics.add_event(topic=str(topic), payload=msg.payload, result="accepted", reason="retained_state_only", sensor_id=sensor_id, binding_id=binding_id, evaluation=evaluation, retained=True, qos=qos)
            return True, None
        duplicate = self._duplicate_binding_reason(
            state_key, sensor.get("sensor_type"), cfg, mapped, sensor_id=sensor_id, sensor=sensor,
        )
        if duplicate:
            await self._save_reading(state_key, sensor)
            if mapped.get("state") in INACTIVE_SENSOR_STATES and execution_valid():
                self._reconcile_contact_close(sensor_id, sensor)
            self.diagnostics.add_event(
                topic=str(topic or ""), payload=msg.payload, result="ignored", reason=duplicate,
                sensor_id=sensor_id, sensor_name=sensor.get("sensor_name"),
                sensor_type=sensor.get("sensor_type"), binding_id=binding_id,
                evaluation=evaluation, retained=retained, qos=qos,
            )
            return False, duplicate
        mapped_sensor_name = mapped.get("sensor_name")
        payload = self._normalized_sensor_payload(
            sensor_id=sensor_id,
            sensor_name=(
                str(mapped_sensor_name)
                if mapped_sensor_name is not None
                else sensor.get("sensor_name") or sensor_id
            ),
            sensor_type=sensor.get("sensor_type") or "unknown",
            event=mapped["event"],
            state=mapped.get("state"),
            topic=topic,
            source_type="mqtt_binding",
            source="mqtt_binding",
            retained=retained,
            suppress_alarm_trigger=False,
            extra={
                "source_integration": "mqtt",
                "source_bridge": "mqtt",
                "mqtt_payload_format": mapped.get("payload_format") or str(cfg.get("payload_format") or "text"),
                "mqtt_binding_id": binding.get("id"),
                "raw": mapped.get("raw"),
            },
        )
        await self.alarm._process_normalized_sensor_event(payload, execution_guard=execution_valid)  # noqa: SLF001
        # Only a state the alarm actually received counts as forwarded; a
        # message invalidated by a reload must not mask the next report.
        if execution_valid():
            self._remember_binding_state(state_key, mapped, cfg=cfg)
            await self._save_reading(state_key, sensor)
        self.diagnostics.add_event(
            topic=str(topic or ""), payload=msg.payload, result="accepted", sensor_id=sensor_id,
            sensor_name=sensor.get("sensor_name"), sensor_type=sensor.get("sensor_type"),
            binding_id=binding_id, evaluation=evaluation, retained=retained, qos=qos,
            pipeline_submitted=True,
        )
        self._schedule_auto_clear(state_key, sensor_id, binding, mapped, topic)
        return True, None

    # ── Sensor health ─────────────────────────────────────────────────────
    @staticmethod
    def _health_storage_key(key: tuple[str, str, str]) -> str:
        return "|".join(key)

    def _load_health(self) -> None:
        """Restore last-seen and battery after a restart (once per runtime)."""
        if self._health_loaded or not self._runtime:
            return
        self._health_loaded = True
        stored = self._runtime.data.get("health") if isinstance(self._runtime.data.get("health"), dict) else {}
        for text_key, record in stored.items():
            parts = str(text_key).split("|")
            if len(parts) == 3 and isinstance(record, dict):
                self._binding_health.setdefault(tuple(parts), {
                    key: record.get(key)
                    for key in ("last_seen", "online", "battery", "battery_low", "tamper", "signal", "silent")
                })

    def _health_record(self, key) -> dict:
        record = self._binding_health.get(key)
        if record is None:
            record = {
                "last_seen": None, "online": None, "battery": None, "battery_low": None,
                "tamper": None, "signal": None, "silent": False,
            }
            self._binding_health[key] = record
        return record

    @staticmethod
    def _health_flag(value) -> bool | None:
        if isinstance(value, bool):
            return value
        if isinstance(value, (int, float)):
            return bool(value)
        text = str(value or "").strip().lower()
        if text in _TRUTHY_HEALTH:
            return True
        if text in _FALSY_HEALTH:
            return False
        return None

    @staticmethod
    def _health_number(value) -> float | None:
        if isinstance(value, bool) or value is None:
            return None
        try:
            number = float(value)
        except (TypeError, ValueError):
            return None
        return number if number == number and abs(number) < 1e9 else None

    def _record_health_message(
        self, key, sensor_id: str, sensor: dict, cfg: dict, parsed, *, heard: bool = True,
    ) -> None:
        """Update last seen, battery, tamper and signal from one message.

        ``heard`` is False for the broker's stored copy, which a dead sensor
        leaves behind: it doesn't show that the device is still reporting.
        """
        try:
            record = self._health_record(key)
            self._health_dirty = True
            if heard:
                record["last_seen"] = _utc_iso()
                record["last_seen_monotonic"] = time.monotonic()
                if record.get("silent"):
                    record["silent"] = False
                    self._emit_health(sensor_id, sensor, "silent", False)
            if not isinstance(parsed, dict):
                return
            battery_path = cfg.get("battery_path")
            if battery_path:
                battery = self._health_number(_get_path(parsed, battery_path))
                if battery is not None:
                    record["battery"] = max(0, min(100, round(battery)))
            low = None
            if cfg.get("battery_low_path"):
                low = self._health_flag(_get_path(parsed, cfg["battery_low_path"]))
            if low is None and cfg.get("battery_ok_path"):
                ok = self._health_flag(_get_path(parsed, cfg["battery_ok_path"]))
                low = None if ok is None else not ok
            if low is None and record.get("battery") is not None:
                try:
                    threshold = int(cfg.get("battery_low_threshold", DEFAULT_BATTERY_LOW_THRESHOLD))
                except (TypeError, ValueError):
                    threshold = DEFAULT_BATTERY_LOW_THRESHOLD
                low = record["battery"] <= threshold
            if low is not None:
                self._set_health_flag(record, "battery_low", low, sensor_id, sensor)
            if cfg.get("tamper_path"):
                tamper = self._health_flag(_get_path(parsed, cfg["tamper_path"]))
                if tamper is not None:
                    self._set_health_flag(record, "tamper", tamper, sensor_id, sensor)
            if cfg.get("signal_path"):
                signal = self._health_number(_get_path(parsed, cfg["signal_path"]))
                if signal is not None:
                    record["signal"] = round(signal)
        except Exception:  # noqa: BLE001
            _LOGGER.debug("MQTT sensor health update failed for %s", sensor_id, exc_info=True)

    def _set_health_flag(self, record: dict, field: str, value: bool, sensor_id: str, sensor: dict) -> None:
        previous = record.get(field)
        record[field] = value
        if previous is None and not value:
            return
        if bool(previous) != value:
            self._emit_health(sensor_id, sensor, field, value)

    async def _subscribe_availability_topics(self, reserved_topics: set[str]) -> None:
        self._availability_topics = {}
        for topic, records in self._binding_topics.items():
            if topic in self._binding_conflict_topics:
                continue
            for sensor_id, sensor, binding in records:
                availability = (binding.get("config", {}) or {}).get("availability")
                if not isinstance(availability, dict):
                    continue
                availability_topic = str(availability.get("topic") or "").strip()
                if (
                    not availability_topic
                    or "+" in availability_topic or "#" in availability_topic
                    or availability_topic in reserved_topics
                    or availability_topic in self._binding_topics
                    or output_topic_conflict(availability_topic, self._cfg())
                ):
                    continue
                self._availability_topics.setdefault(availability_topic, []).append((sensor_id, sensor, binding))
        for availability_topic, records in self._availability_topics.items():
            async def _callback(msg, _records=records):
                self._handle_availability_message(msg, _records)

            await self._subscribe(availability_topic, _callback, 0)

    def _handle_availability_message(self, msg, records) -> None:
        text = _mqtt_payload_bytes(getattr(msg, "payload", b""))[:4096].decode("utf-8", errors="replace").strip()
        for sensor_id, sensor, binding in records:
            availability = (binding.get("config", {}) or {}).get("availability") or {}
            value = text
            path = availability.get("json_path")
            if path and text.startswith("{"):
                try:
                    found = _get_path(json.loads(text), path)
                except (json.JSONDecodeError, ValueError):
                    found = None
                if found is not None:
                    value = json_value_text(found)
            folded = value.casefold()
            if folded in {str(item).casefold() for item in availability.get("online_payloads", [])}:
                online = True
            elif folded in {str(item).casefold() for item in availability.get("offline_payloads", [])}:
                online = False
            else:
                continue
            key = self._binding_state_key(sensor_id, sensor, binding)
            record = self._health_record(key)
            previous = record.get("online")
            record["online"] = online
            self._health_dirty = True
            if previous is not None and previous != online:
                self._emit_health(sensor_id, sensor, "offline", not online)
            elif previous is None and not online:
                self._emit_health(sensor_id, sensor, "offline", True)
            if online and previous is not True:
                state = self._binding_states.get(key) or {}
                if state.get("retained_close_generation") == self._generation:
                    self._reconcile_contact_close(sensor_id, sensor)

    def _schedule_supervision(self) -> None:
        if self._supervision_handle or self._unloading:
            return

        def fire():
            self._supervision_handle = None
            self._check_supervision()
            self._schedule_supervision()

        self._supervision_handle = self.hass.loop.call_later(SUPERVISION_CHECK_SECONDS, fire)
        if not self._health_persist_handle:
            def persist():
                self._health_persist_handle = None
                if self._health_dirty:
                    self._schedule_owned_task(self._persist_health(), "mqtt_health_persist")

            self._health_persist_handle = self.hass.loop.call_later(HEALTH_PERSIST_SECONDS, persist)

    def _cancel_health_timers(self) -> None:
        for name in ("_supervision_handle", "_health_persist_handle"):
            handle = getattr(self, name)
            if handle:
                handle.cancel()
            setattr(self, name, None)

    def _check_supervision(self, now: float | None = None) -> None:
        """Mark bindings silent when nothing arrived for ``supervision_hours``."""
        now = time.monotonic() if now is None else now
        for records in self._binding_topics.values():
            for sensor_id, sensor, binding in records:
                cfg = binding.get("config", {}) or {}
                try:
                    hours = float(cfg.get("supervision_hours") or 0)
                except (TypeError, ValueError):
                    hours = 0
                if hours <= 0:
                    continue
                record = self._health_record(self._binding_state_key(sensor_id, sensor, binding))
                last = record.get("last_seen_monotonic")
                if last is None:
                    # Nothing since this runtime started: count from now.
                    record["last_seen_monotonic"] = now
                    continue
                if not record.get("silent") and now - last >= hours * 3600:
                    record["silent"] = True
                    self._health_dirty = True
                    self._emit_health(sensor_id, sensor, "silent", True)

    async def _persist_health(self) -> None:
        if not self._runtime or not self._health_dirty:
            return
        self._health_dirty = False
        snapshot = {
            self._health_storage_key(key): {
                field: record.get(field)
                for field in ("last_seen", "online", "battery", "battery_low", "tamper", "signal", "silent")
            }
            for key, record in list(self._binding_health.items())[:2048]
        }
        try:
            await self._runtime.update(health=snapshot)
        except Exception:  # noqa: BLE001
            self._health_dirty = True
            _LOGGER.debug("MQTT sensor health could not be saved", exc_info=True)

    def _emit_health(self, sensor_id: str, sensor: dict, issue: str, active: bool) -> None:
        """Announce a health change: bus event (notifications) and MQTT event."""
        data = {
            "sensor_id": sensor_id,
            "sensor_name": sensor.get("sensor_name") or sensor_id,
            "sensor_type": sensor.get("sensor_type") or "unknown",
            "issue": issue,
            "active": bool(active),
            "source": "mqtt",
            "notify": False,
        }
        if active:
            notify_key = (sensor_id, issue)
            now = time.monotonic()
            last = self._health_notified.get(notify_key)
            if last is None or now - last >= HEALTH_NOTIFY_COOLDOWN_SECONDS:
                self._health_notified[notify_key] = now
                data["notify"] = True
        try:
            bus = getattr(self.hass, "bus", None)
            fire = getattr(bus, "async_fire", None)
            if callable(fire):
                try:
                    from homeassistant.core import Context
                    fire("home_alarm_sensor_health", data, context=Context())
                except ImportError:
                    fire("home_alarm_sensor_health", data)
        except Exception:  # noqa: BLE001
            _LOGGER.debug("MQTT sensor health event failed", exc_info=True)
        self._schedule_owned_task(self.async_publish_event("SENSOR_HEALTH", data), "mqtt_health_event")

    def binding_health(self, sensor_id: str, sensor: dict, binding: dict) -> dict:
        """Public health for one binding, with live state and freshness."""
        key = self._binding_state_key(sensor_id, sensor, binding)
        record = self._binding_health.get(key) or {}
        state = self._binding_states.get(key) or {}
        cfg = binding.get("config", {}) or {}
        return {
            "last_seen": record.get("last_seen"),
            "online": record.get("online"),
            "battery": record.get("battery"),
            "battery_low": record.get("battery_low"),
            "tamper": record.get("tamper"),
            "signal": record.get("signal"),
            "silent": bool(record.get("silent")),
            "live_state": state.get("state") or None,
            "has_availability": isinstance(cfg.get("availability"), dict),
            "supervision_hours": cfg.get("supervision_hours") or 0,
        }

    def contact_state(self, sensor_id: str, sensor: dict) -> str | None:
        """Read a two-way contact's subscribed state without forwarding an event."""
        sensor_type = str(sensor.get("sensor_type") or "").strip().lower()
        cfg = self._cfg()
        current_sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        if (sensor_type not in CONTACT_SENSOR_TYPES or not sensor.get("enabled", True)
                or current_sensor is not sensor or self._unloading
                or not cfg.get("enabled", False) or not cfg.get("sensor_bindings", {}).get("enabled", False)):
            return None
        readings = set()
        observed_close = False
        for binding in sensor.get("bindings") or ():
            if (not isinstance(binding, dict) or binding.get("kind") != "mqtt_state"
                    or not binding.get("enabled", True)):
                continue
            topic = str((binding.get("config") or {}).get("topic") or "").strip()
            if topic in self._binding_conflict_topics or not any(
                current_id == sensor_id and current is sensor and current_binding is binding
                for current_id, current, current_binding in self._binding_topics.get(topic, ())
            ):
                continue
            health = self.binding_health(sensor_id, sensor, binding)
            state = self._binding_states.get(self._binding_state_key(sensor_id, sensor, binding)) or {}
            observed_close = observed_close or state.get("reported_clear") is True
            if health["has_availability"] and health["online"] is False:
                readings.add("unavailable")
            elif health["live_state"] in ACTIVE_SENSOR_STATES:
                readings.add("open")
            elif health["live_state"] in INACTIVE_SENSOR_STATES:
                readings.add("closed")
        if not readings or sensor_is_one_way_contact(
            sensor_id, sensor, self.storage.data.get("activity_log"), observed_close=observed_close,
        ):
            return None
        return next((state for state in ("open", "unavailable", "closed") if state in readings), None)

    def _reconcile_contact_close(self, sensor_id: str, sensor: dict) -> None:
        reconcile = getattr(self.alarm, "reconcile_mqtt_contact_close", None)
        if reconcile is not None and self.contact_state(sensor_id, sensor) == "closed":
            reconcile(sensor_id, sensor)

    def health_summary(self) -> dict:
        summary = {"sensors": 0, "online": 0, "offline": 0, "unknown": 0, "battery_low": 0, "tamper": 0, "silent": 0}
        for records in self._binding_topics.values():
            for sensor_id, sensor, binding in records:
                health = self.binding_health(sensor_id, sensor, binding)
                summary["sensors"] += 1
                if health["online"] is False:
                    summary["offline"] += 1
                elif health["online"] is True or health["last_seen"]:
                    summary["online"] += 1
                else:
                    summary["unknown"] += 1
                for issue in ("battery_low", "tamper", "silent"):
                    if health[issue]:
                        summary[issue] += 1
        return summary

    @staticmethod
    def _binding_state_key(sensor_id: str, sensor: dict, binding: dict) -> tuple[str, str, str]:
        return (
            str(sensor_id),
            str((binding or {}).get("id") or ""),
            str((sensor or {}).get("sensor_instance_id") or ""),
        )

    def _changed_during_outage(self, key, sensor_id: str, sensor: dict, cfg: dict, mapped: dict) -> bool:
        """Whether a retained state shows a sensor that went active unheard.

        After a broker outage the stored message can be the only report of a
        door opened meanwhile. It counts when the sensor holds a level, last
        reported clear itself, and was read with this same mapping. After a
        restart the last state read before it is compared.
        """
        previous = self._binding_states.get(key) or self._restored_readings.get(key) or {}
        return (
            str(sensor.get("sensor_type") or "").strip().lower() in STATEFUL_SENSOR_TYPES
            and str(mapped.get("state") or "").lower() in ACTIVE_SENSOR_STATES
            and str(previous.get("state") or "").lower() in INACTIVE_SENSOR_STATES
            and previous.get("device_report") is True
            and previous.get("config") == self._config_digest(cfg)
            and not sensor_is_one_way_contact(
                sensor_id, sensor, self.storage.data.get("activity_log"),
                observed_close=previous.get("reported_clear") is True,
            )
        )

    @staticmethod
    def _config_digest(cfg: dict | None) -> str | None:
        if cfg is None:
            return None
        return hashlib.sha256(json.dumps(cfg, sort_keys=True, default=str).encode()).hexdigest()

    async def _ignored_reading_changed(
        self, msg, sensor_id: str, sensor: dict, binding: dict, cfg: dict, qos: int,
    ) -> bool:
        """Whether a saved reading that is normally ignored reports a missed opening.

        "Ignore saved readings" protects against a broker that keeps an old
        "open" forever. So the reading counts only if this broker copy was
        also seen clear, which shows that it follows the device.
        """
        try:
            evaluation = evaluate_binding_payload(msg.payload, sensor, cfg, retained=False, qos=qos)
            mapped, _reason = self._mapped_from_evaluation(evaluation)
        except Exception:  # noqa: BLE001 - an unreadable saved reading stays ignored
            return False
        if not mapped:
            return False
        key = self._binding_state_key(sensor_id, sensor, binding)
        digest = self._config_digest(cfg)
        if str(mapped.get("state") or "").lower() in INACTIVE_SENSOR_STATES:
            if self._stored_clear.get(key) != digest:
                self._stored_clear[key] = digest
                await self._save_reading(key, sensor)
            return False
        return self._stored_clear.get(key) == digest and self._changed_during_outage(
            key, sensor_id, sensor, cfg, mapped,
        )

    async def _load_readings(self, live_keys: set[tuple[str, str, str]]) -> None:
        """Restore the last readings once, and drop those no longer listened to."""
        if not self._runtime:
            return
        if not self._readings_loaded:
            self._readings_loaded = True
            for text_key, record in self._runtime.data["readings"].items():
                parts = tuple(str(text_key).split("|"))
                if len(parts) != 3 or not isinstance(record, dict):
                    continue
                self._restored_readings[parts] = record
                if isinstance(record.get("stored_clear"), str):
                    self._stored_clear[parts] = record["stored_clear"]
        for known in (self._restored_readings, self._stored_clear):
            for key in [key for key in known if key not in live_keys]:
                known.pop(key)
        live = {self._health_storage_key(key) for key in live_keys}
        async with self._snapshot_lock:
            saved = self._runtime.data["readings"]
            if set(saved) - live:
                await self._runtime.update_soon(
                    readings={key: value for key, value in saved.items() if key in live},
                )

    async def _save_reading(self, key, sensor: dict) -> None:
        """Keep the last state of a level sensor, to compare after a restart."""
        if not self._runtime or str(sensor.get("sensor_type") or "").strip().lower() not in STATEFUL_SENSOR_TYPES:
            return
        state = self._binding_states.get(key) or self._restored_readings.get(key) or {}
        record = {field: state.get(field) for field in ("state", "device_report", "reported_clear", "config")}
        record["stored_clear"] = self._stored_clear.get(key)
        text_key = self._health_storage_key(key)
        async with self._snapshot_lock:
            saved = self._runtime.data["readings"]
            if saved.get(text_key) != record:
                await self._runtime.update_soon(readings={**saved, text_key: record})

    def _remember_binding_state(
        self, key, mapped: dict, *, device_report: bool = True, cfg: dict | None = None,
    ) -> None:
        now = time.monotonic()
        state = str(mapped.get("state") or "")
        previous = self._binding_states.get(key) or self._restored_readings.get(key) or {}
        self._binding_states[key] = {
            "state": state,
            "event": str(mapped.get("event") or ""),
            "forwarded_at": now,
            "seen_at": now,
            "report": mapped.get("report"),
            "device_report": device_report,
            "config": self._config_digest(cfg),
            # Only the device's own clear proves a repeat is a held state.
            "reported_clear": bool(previous.get("reported_clear"))
            or (device_report and state.lower() in _DISCOVERY_OFF_STATES),
        }

    def _duplicate_binding_reason(
        self, key, sensor_type, cfg: dict, mapped: dict, *, sensor_id: str = "", sensor: dict | None = None,
    ) -> str | None:
        """Why this mapped state repeats the last forwarded one, or None.

        A level sensor (door, water, smoke) forwards only a change. An inactive
        repeat is never news. An active repeat of a moment sensor (motion, a
        button, an RF code, a one-way door) is the same event while it keeps
        arriving inside the retrigger window, so an RF burst of repeats is one
        press and a later report is a new opening. A held motion state that
        repeats with only a new battery reading is a status report, once the
        sensor has shown that it reports its own clear.
        """
        previous = self._binding_states.get(key)
        state = str(mapped.get("state") or "")
        if (
            not previous
            or previous.get("state") != state
            or previous.get("event") != str(mapped.get("event") or "")
        ):
            return None
        previous.update(device_report=True, config=self._config_digest(cfg))
        now = time.monotonic()
        last_seen = previous.get("seen_at", previous.get("forwarded_at", 0.0))
        earlier_report, previous["report"] = previous.get("report"), mapped.get("report")
        if (
            str(sensor_type or "").strip().lower() in HELD_MOTION_SENSOR_TYPES
            and previous.get("reported_clear")
            and state.lower() not in _DISCOVERY_OFF_STATES
            and report_is_health_only(earlier_report, mapped.get("report"))
        ):
            return "duplicate_state"
        previous["seen_at"] = now
        event_only = sensor_is_one_way_contact(
            sensor_id, sensor, self.storage.data.get("activity_log"),
            observed_close=previous.get("reported_clear") is True,
        )
        level_sensor = str(sensor_type or "").strip().lower() in STATEFUL_SENSOR_TYPES and not event_only
        if level_sensor or state.lower() in _DISCOVERY_OFF_STATES:
            return "duplicate_state"
        window = binding_retrigger_seconds(cfg, sensor_type, event_only=event_only)
        if window and now - last_seen < window:
            return "retrigger_suppressed"
        previous["forwarded_at"] = now
        return None

    def _schedule_auto_clear(self, key, sensor_id: str, binding: dict, mapped: dict, topic) -> None:
        """Return an event-only binding to clear after its auto-clear delay."""
        handle = self._auto_clear_handles.pop(key, None)
        if handle:
            handle.cancel()
        sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id, {})
        seconds = binding_auto_clear_seconds(binding.get("config", {}) or {}, sensor.get("sensor_type"))
        state = str(mapped.get("state") or "")
        record = self._binding_states.get(key)
        if not seconds or not record or state.lower() in _DISCOVERY_OFF_STATES:
            return
        token = object()
        record["auto_clear_token"] = token

        def fire():
            self._auto_clear_handles.pop(key, None)
            self._schedule_owned_task(
                self._async_auto_clear(key, token, sensor_id, str(binding.get("id") or ""), mapped, topic),
                "mqtt_auto_clear",
            )

        self._auto_clear_handles[key] = self.hass.loop.call_later(seconds, fire)

    async def _async_auto_clear(self, key, token, sensor_id: str, binding_id: str, mapped: dict, topic) -> None:
        record = self._binding_states.get(key)
        if not record or record.get("auto_clear_token") is not token or self._unloading:
            return
        cfg = self._cfg()
        sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        binding = next(
            (
                item for item in (sensor or {}).get("bindings", []) or []
                if isinstance(item, dict) and str(item.get("id") or "") == binding_id
            ),
            None,
        )
        if (
            not self.alarm
            or not cfg.get("enabled")
            or not (cfg.get("sensor_bindings", {}) or {}).get("enabled")
            or not isinstance(sensor, dict)
            or not sensor.get("enabled", True)
            or not binding
            or binding.get("enabled", True) is False
        ):
            return
        cleared = {**mapped, "state": opposite_state(mapped.get("state"))}
        self._remember_binding_state(key, cleared, device_report=False)
        payload = self._normalized_sensor_payload(
            sensor_id=sensor_id,
            sensor_name=sensor.get("sensor_name") or sensor_id,
            sensor_type=sensor.get("sensor_type") or "unknown",
            event=cleared.get("event") or "activity",
            state=cleared["state"],
            topic=topic,
            source_type="mqtt_binding",
            source="mqtt_binding",
            # A timer is not evidence of anything: it only restores the clear
            # display state and can never trigger the alarm.
            suppress_alarm_trigger=True,
            extra={
                "source_integration": "mqtt",
                "source_bridge": "mqtt",
                "mqtt_binding_id": binding_id,
                "mqtt_auto_clear": True,
                "raw": {"new_state": cleared["state"]},
            },
        )
        await self.alarm._process_normalized_sensor_event(payload)  # noqa: SLF001
        self.diagnostics.add_event(
            topic=str(topic or ""), payload=b"", result="accepted", reason="auto_clear",
            sensor_id=sensor_id, sensor_name=sensor.get("sensor_name"),
            sensor_type=sensor.get("sensor_type"), binding_id=binding_id,
            source="auto_clear", pipeline_submitted=True,
        )

    def _mapped_from_evaluation(self, evaluation: dict) -> tuple[dict | None, str | None]:
        if not evaluation.get("accepted"):
            return None, str(evaluation.get("reason") or "payload_not_mapped")
        return ({
            "event": evaluation.get("mapped_event") or "activity",
            "state": evaluation.get("mapped_state"),
            "sensor_name": evaluation.get("sensor_name_override"),
            "payload_format": evaluation.get("payload_format") or "text",
            "raw": {
                "new_state": _bounded_mqtt_text(evaluation.get("mapped_state"), 128),
            },
        }, None)

    def _event_for_sensor_type(self, sensor_type: str, fallback: str = "activity") -> str:
        return _SENSOR_TYPE_EVENTS.get(str(sensor_type or "").strip().lower(), fallback)

    def _payload_match(self, values, observed: str) -> bool:
        if not isinstance(values, list):
            return False
        return observed in [str(item) for item in values]

    def _map_binding_payload(self, payload, sensor: dict, cfg: dict) -> tuple[dict | None, str | None]:
        """Independent fallback mapper used if diagnostics evaluation fails."""
        raw = payload.decode("utf-8") if isinstance(payload, bytes) else str(payload or "")
        payload_format = str(cfg.get("payload_format") or "text").lower()
        value = normalize_binding_text(raw, cfg)[0]
        event_value = None
        sensor_name_override = None
        raw_payload: dict[str, Any] = {"new_state": value[:128]}
        if payload_format == "json":
            data = _parse_json_object_payload(raw, allow_relaxed=True)
            match_ids = match_sensor_ids(cfg.get("match_sensor_id"))
            if match_ids:
                observed_id = _get_path(data, cfg.get("json_sensor_id_path") or "id")
                if observed_id is None or json_value_text(observed_id) not in match_ids:
                    return None, "sensor_id_mismatch"
            extracted = lookup_json_path(data, cfg.get("json_state_path") or "state")
            if not json_path_present(extracted):
                return None, "state_field_absent"
            value = normalize_binding_text(json_value_text(extracted), cfg)[0]
            if isinstance(extracted, bool):
                value = value.casefold()
            event_value = _get_path(data, cfg.get("json_event_path") or "event")
            sensor_name_override = _get_path(data, cfg.get("json_name_path"))

        sensor_type = str(sensor.get("sensor_type") or "unknown").lower()
        mapping = configured_mapping(cfg, sensor_type)
        default_event = self._event_for_sensor_type(sensor_type, "activity")
        event_hint = str(event_value).strip().lower() if event_value not in (None, "") else None

        def mapped(event_name: str, state_name: str | None):
            return ({
                "event": event_name,
                "state": state_name,
                "sensor_name": str(sensor_name_override) if sensor_name_override is not None else None,
                "payload_format": payload_format,
                "raw": {"new_state": _bounded_mqtt_text(state_name, 128)},
            }, None)

        choices = (
            ("open_payloads", "contact", "open"),
            ("closed_payloads", "contact", "closed"),
            ("active_payloads", event_hint or default_event, "active"),
            ("inactive_payloads", event_hint or default_event, "inactive"),
            ("wet_payloads", event_hint or "water", "wet"),
            ("dry_payloads", event_hint or "water", "dry"),
            ("detected_payloads", event_hint or default_event, "detected"),
            ("clear_payloads", event_hint or default_event, "clear"),
        )
        boolean_value = payload_format == "json" and value in {"true", "false"}
        for field, event_name, state_name in choices:
            candidates = [normalize_binding_text(str(item), cfg)[0] for item in mapping.get(field, [])]
            if boolean_value:
                candidates = [item.casefold() for item in candidates]
            if value in candidates:
                return mapped(event_name, state_name)
        if payload_format == "json" and value.lower() in (_DISCOVERY_ON_STATES | _DISCOVERY_OFF_STATES | {"triggered", "cleared", "idle", "no_motion"}):
            return mapped(event_hint or default_event, value.lower())
        return None, "payload_not_mapped"

    def _normalized_sensor_payload(
        self,
        *,
        sensor_id: str,
        sensor_name: str,
        sensor_type: str,
        event: str,
        state: str | None,
        topic: str | None,
        source_type: str,
        source: str,
        retained: bool = False,
        suppress_alarm_trigger: bool = False,
        timestamp: str | None = None,
        extra: dict | None = None,
    ) -> dict:
        ts = _bounded_mqtt_text(timestamp, 64)
        if ts and not parse_datetime(ts):
            ts = ""
        payload = {
            "sensor_id": _bounded_mqtt_text(sensor_id, 128),
            "sensor_name": _bounded_mqtt_text(sensor_name or sensor_id, 128),
            "sensor_type": _bounded_mqtt_text(sensor_type or "unknown", 32),
            "event": _bounded_mqtt_text(event or _SENSOR_TYPE_EVENTS.get(sensor_type, "activity"), 64),
            "state": _bounded_mqtt_text(state, 128) if state is not None else None,
            "alarm_state": self._current_state(),
            "ts": ts or utcnow().isoformat(timespec="seconds"),
            "source_type": source_type,
            "source": source,
            "mqtt_topic": topic,
            "mqtt_retained": retained,
            "suppress_alarm_trigger": bool(suppress_alarm_trigger),
        }
        if extra:
            payload.update({k: v for k, v in extra.items() if v not in (None, "")})
        return payload

    async def _reject_sensor_event(self, reason: str, topic: str | None, extra: dict | None = None):
        payload = {"reason": reason, "topic": topic}
        if extra:
            payload.update(extra)
        safe_extra = {k: v for k, v in (extra or {}).items() if k in {"sensor_id", "source_type"}}
        _LOGGER.info(
            "RUBISE Home Alarm MQTT sensor event rejected: reason=%s topic=%s extra=%s",
            reason,
            topic,
            safe_extra,
        )
        await self.async_publish_event("MQTT_SENSOR_EVENT_REJECTED", payload)

    def _find_mqtt_binding(self, binding_id: str | None):
        wanted = str(binding_id or "")
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        for sensor_id, sensor in sensors.items():
            if not isinstance(sensor, dict):
                continue
            for index, binding in enumerate(sensor.get("bindings", []) or []):
                if not isinstance(binding, dict) or binding.get("kind") != "mqtt_state":
                    continue
                current_id = str(binding.get("id") or f"{sensor_id}:{index}")
                if current_id == wanted:
                    return sensor_id, sensor, binding, current_id
        return None

    def get_diagnostic_bindings(self) -> list[dict]:
        sensors = self.storage.data.get("sensor_manager", {}).get("sensors", {})
        mqtt_cfg = self._cfg()
        rows = []
        topic_counts: dict[str, int] = {}
        for sensor_id, sensor in sensors.items():
            if not isinstance(sensor, dict):
                continue
            for index, binding in enumerate(sensor.get("bindings", []) or []):
                if not isinstance(binding, dict) or binding.get("kind") != "mqtt_state":
                    continue
                cfg = binding.get("config", {}) or {}
                topic = str(cfg.get("topic") or "").strip()
                if topic and sensor.get("enabled", True) and binding.get("enabled", True):
                    topic_counts[topic] = topic_counts.get(topic, 0) + 1
                binding_id = str(binding.get("id") or f"{sensor_id}:{index}")
                subscribed = topic in self._binding_topics and any(
                    item[0] == sensor_id and item[2] is binding for item in self._binding_topics.get(topic, [])
                ) and topic not in self._binding_conflict_topics
                rows.append({
                    "binding_id": binding_id,
                    "sensor_id": sensor_id,
                    "sensor_name": sensor.get("sensor_name") or sensor_id,
                    "sensor_type": sensor.get("sensor_type") or "unknown",
                    "sensor_enabled": sensor.get("enabled", True) is not False,
                    "binding_enabled": binding.get("enabled", True) is not False,
                    "topic": topic,
                    "payload_format": str(cfg.get("payload_format") or "text"),
                    "qos": cfg.get("qos", mqtt_cfg.get("qos", 1)),
                    "ignore_retained": cfg.get("ignore_retained", True) is not False,
                    "retained_can_trigger_alarm": bool(cfg.get("retained_can_trigger_alarm", False)),
                    "expected_values": expected_mapping_summary(cfg, sensor.get("sensor_type")),
                    "configured_mapping": configured_mapping(cfg, sensor.get("sensor_type")),
                    "json_paths": {
                        "state": cfg.get("json_state_path") or "state",
                        "sensor_id": cfg.get("json_sensor_id_path") or "id",
                        "event": cfg.get("json_event_path") or "event",
                        "name": cfg.get("json_name_path"),
                        "match_sensor_id": cfg.get("match_sensor_id"),
                    },
                    "normalization": {
                        "trim_whitespace": cfg.get("trim_whitespace", True) is not False,
                        "case_sensitive": cfg.get("case_sensitive", True) is not False,
                        "normalize_line_endings": cfg.get("normalize_line_endings", True) is not False,
                        "strip_surrounding_quotes": bool(cfg.get("strip_surrounding_quotes", False)),
                        "unknown_payload_policy": cfg.get("unknown_payload_policy") or "reject_keep_state",
                    },
                    "subscribed": bool(subscribed),
                    "runtime": self.diagnostics.binding_runtime(binding_id),
                    "device_health": self.binding_health(sensor_id, sensor, binding),
                    "preset": cfg.get("preset"),
                })
        for row in rows:
            found = self._find_mqtt_binding(row["binding_id"])
            row["conflict"] = bool(found and row["sensor_enabled"] and row["binding_enabled"] and any(
                other[2] is not found[2] and binding_filters_overlap(found[2].get("config", {}), other[2].get("config", {}))
                for other in self._binding_topics.get(row["topic"], [])
            ))
            if not row["sensor_enabled"]:
                row["health"] = "sensor_disabled"
            elif not row["binding_enabled"]:
                row["health"] = "binding_disabled"
            elif row["conflict"]:
                row["health"] = "binding_conflict"
            elif not row["subscribed"]:
                row["health"] = "subscription_missing"
            elif row["runtime"].get("last_reason") == "payload_not_mapped":
                row["health"] = "repeated_unmapped_payloads"
            elif not row["runtime"].get("last_message"):
                row["health"] = "never_received"
            else:
                row["health"] = "healthy"
        return rows

    def evaluate_diagnostic_binding(self, binding_id: str, payload, *, retained: bool = False, qos: int = 0) -> dict:
        found = self._find_mqtt_binding(binding_id)
        if not found:
            raise ValueError("binding_not_found")
        sensor_id, sensor, binding, resolved_id = found
        cfg = binding.get("config", {}) or {}
        evaluation = evaluate_binding_payload(payload, sensor, cfg, retained=retained, qos=qos)
        hidden = self.diagnostics.is_sensitive_topic(cfg.get("topic"))
        safe = {
            key: value for key, value in evaluation.items()
            if key not in {"raw_bytes", "raw_object"}
        }
        safe.update(safe_payload_details(payload, hidden=hidden))
        safe.update({
            "binding_id": resolved_id,
            "sensor_id": sensor_id,
            "sensor_name": sensor.get("sensor_name") or sensor_id,
            "sensor_type": sensor.get("sensor_type") or "unknown",
            "topic": cfg.get("topic"),
            "dry_run": True,
            "no_alarm_event_generated": True,
            "windows_cmd_surrounding_apostrophes": bool(
                isinstance(payload, str) and len(payload) >= 2 and payload[0] == payload[-1] == "'"
            ),
        })
        return safe

    async def async_start_diagnostics_listener(self, *, scope: str = "configured", duration_minutes: int = 5,
                                               binding_id: str | None = None, topic: str | None = None) -> dict:
        await self.async_stop_diagnostics_listener()
        status = self.diagnostics.start_listening(
            scope=scope, duration_minutes=duration_minutes, binding_id=binding_id, topic=topic
        )
        listen_topic = None
        if scope == "selected_binding":
            found = self._find_mqtt_binding(binding_id)
            if not found:
                self.diagnostics.stop_listening()
                raise ValueError("binding_not_found")
            configured_topic = str((found[2].get("config", {}) or {}).get("topic") or "")
            parent = configured_topic.rsplit("/", 1)[0] if "/" in configured_topic else configured_topic
            listen_topic = f"{parent}/#" if parent else None
        elif scope == "selected_topic":
            listen_topic = str(topic or "").strip()
        elif scope == "all_rubise":
            listen_topic = f"{self._base_topic()}/#"

        if listen_topic and self._mqtt_loaded and ha_mqtt:
            @ha_callback
            def _callback(msg):
                actual_topic = str(getattr(msg, "topic", listen_topic))
                if actual_topic in self._binding_topics:
                    return
                self.diagnostics.add_event(
                    topic=actual_topic,
                    payload=getattr(msg, "payload", b""),
                    result="rejected",
                    reason="topic_not_matched",
                    retained=bool(getattr(msg, "retain", False)),
                    qos=int(getattr(msg, "qos", 0) or 0),
                    source="diagnostic_listener",
                )

            self._diagnostic_unsub = await _maybe_await(
                ha_mqtt.async_subscribe(self.hass, listen_topic, _callback, self._qos())
            )
            status["listen_topic"] = listen_topic

        duration = max(1, min(int(duration_minutes or 5), 15))
        self._diagnostic_stop_handle = self.hass.loop.call_later(
            duration * 60,
            lambda: self._schedule_owned_task(
                self.async_stop_diagnostics_listener(),
                "diagnostic_timeout",
            ),
        )
        return status

    # ── Learn mode and Zigbee2MQTT import ─────────────────────────────────
    def _require_listen_ready(self) -> None:
        """Raise the first reason RUBISE cannot listen to the broker yet."""
        if not ha_mqtt or not self._mqtt_available():
            raise ValueError("ha_mqtt_not_set_up")
        if not self._broker_connected():
            raise ValueError("broker_disconnected")
        if not self._cfg().get("enabled"):
            raise ValueError("mqtt_bridge_off")

    def _learn_excluded(self, topic: str) -> bool:
        """Topics a learn session must never capture."""
        if self.diagnostics.is_sensitive_topic(topic):
            return True
        if topic in set(self._topics().values()):
            return True
        prefix = str((self._cfg().get("discovery", {}) or {}).get("prefix") or "homeassistant").strip("/")
        return topic.startswith(f"{self._base_topic()}/") or topic.startswith(f"{prefix}/")

    async def async_start_learning(
        self,
        preset_id: str,
        *,
        base_topic: str | None = None,
        topic: str | None = None,
        duration_seconds: int = 120,
    ) -> dict:
        """Listen on a preset's topics while the user triggers a sensor."""
        await self.async_stop_learning()
        self._require_listen_ready()
        session = MQTTLearnSession(
            preset_id,
            base_topic=base_topic,
            topic=topic,
            duration_seconds=duration_seconds,
            excluded=self._learn_excluded,
        )
        unsubs = []
        try:
            for subscription in session.filters:
                @ha_callback
                def _callback(msg, _session=session):
                    _session.observe(
                        str(getattr(msg, "topic", "")),
                        getattr(msg, "payload", b""),
                        bool(getattr(msg, "retain", False)),
                    )

                unsubs.append(await _maybe_await(
                    ha_mqtt.async_subscribe(self.hass, subscription, _callback, 0)
                ))
        except Exception:
            for unsub in unsubs:
                try:
                    unsub()
                except Exception:  # noqa: BLE001
                    _LOGGER.debug("MQTT learn unsubscribe failed", exc_info=True)
            raise
        self._learn = session
        self._learn_unsubs = unsubs
        self._learn_stop_handle = self.hass.loop.call_later(
            session.duration,
            lambda: self._schedule_owned_task(self.async_stop_learning(), "mqtt_learn_timeout"),
        )
        return session.snapshot()

    def learning_status(self) -> dict:
        return self._learn.snapshot() if self._learn else {"active": False, "candidates": []}

    async def async_stop_learning(self) -> dict:
        """Stop listening; the last session's results stay readable."""
        if self._learn_stop_handle:
            self._learn_stop_handle.cancel()
            self._learn_stop_handle = None
        for unsub in self._learn_unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("MQTT learn unsubscribe failed", exc_info=True)
        self._learn_unsubs = []
        if self._learn:
            self._learn.stop()
        return self.learning_status()

    def bound_mqtt_topics(self) -> set[str]:
        topics = set()
        for sensor in self.storage.data.get("sensor_manager", {}).get("sensors", {}).values():
            if not isinstance(sensor, dict):
                continue
            for binding in sensor.get("bindings", []) or []:
                if isinstance(binding, dict) and binding.get("kind") == "mqtt_state":
                    topic = str((binding.get("config", {}) or {}).get("topic") or "").strip()
                    if topic:
                        topics.add(topic)
        return topics

    async def async_zigbee2mqtt_devices(self, base_topic: str = "zigbee2mqtt", *, timeout: float = 5.0) -> list[dict]:
        """Read Zigbee2MQTT's retained device list and propose sensors."""
        base = str(base_topic or "zigbee2mqtt").strip().strip("/")
        if not base or any(ch in base for ch in "+#\x00"):
            raise ValueError("invalid_base_topic")
        self._require_listen_ready()
        loop = asyncio.get_running_loop()
        received: asyncio.Future = loop.create_future()

        @ha_callback
        def _callback(msg):
            if not received.done():
                received.set_result(getattr(msg, "payload", b""))

        unsub = await _maybe_await(ha_mqtt.async_subscribe(self.hass, f"{base}/bridge/devices", _callback, 0))
        try:
            payload = await asyncio.wait_for(received, timeout)
        except asyncio.TimeoutError as exc:
            raise ValueError("zigbee2mqtt_devices_unavailable") from exc
        finally:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("Zigbee2MQTT device list unsubscribe failed", exc_info=True)
        raw = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
        if len(raw) > 8 * 1024 * 1024:
            raise ValueError("zigbee2mqtt_devices_too_large")
        try:
            devices = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError) as exc:
            raise ValueError("zigbee2mqtt_devices_invalid") from exc
        rows = zigbee2mqtt_devices(devices, base_topic=base, bound_topics=self.bound_mqtt_topics())
        taken = set(self.storage.data.get("sensor_manager", {}).get("sensors", {}))
        for row in rows:
            row["suggested_sensor_id"] = suggested_sensor_id(row["friendly_name"], taken)
            taken.add(row["suggested_sensor_id"])
        return rows

    async def async_stop_diagnostics_listener(self):
        if self._diagnostic_stop_handle:
            self._diagnostic_stop_handle.cancel()
            self._diagnostic_stop_handle = None
        if self._diagnostic_unsub:
            try:
                self._diagnostic_unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("Failed to stop MQTT diagnostics listener", exc_info=True)
            self._diagnostic_unsub = None
        return self.diagnostics.stop_listening()
