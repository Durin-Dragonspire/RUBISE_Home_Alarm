import asyncio
import logging
import math
import time
from copy import deepcopy
from dataclasses import dataclass, field
from datetime import datetime, timedelta
from uuid import uuid4

from homeassistant.components.alarm_control_panel import (
    AlarmControlPanelEntity,
    AlarmControlPanelEntityFeature,
)
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.exceptions import HomeAssistantError
from homeassistant.util.dt import utcnow, parse_datetime

from .const import (
    DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY,
    DOMAIN,
    ALERT_ONLY_ZONE,
    MODE_NOTIFICATION_SEVERITIES,
    STATE_ARMED_AWAY,
    STATE_ARMED_CUSTOM_BYPASS,
    STATE_ARMED_HOME,
    STATE_ARMED_NIGHT,
    STATE_ARMED_VACATION,
    STATE_ARMING_AWAY,
    STATE_ARMING_HOME,
    STATE_DISARMED,
    STATE_PENDING,
    STATE_TRIGGERED,
    SOS_ZONE,
    SOS_BEHAVIOR_OPTIONS,
    SENSOR_TYPE_EVENT_LABELS as _SENSOR_TYPE_EVENTS,
    STATEFUL_SENSOR_TYPES as _STATEFUL_SENSOR_TYPES,
    SUPPORTED_MODES,
    UNASSIGNED_ZONE,
    normalize_external_platform_pin_policy,
    user_can,
)
from .pin_checks import async_prime_pin
from .notifications import async_send_notification as _async_send_notification
from .notification_history import hide_incident_from_origin_feed
from .user_absence import absence_on_hold, absent_user_names
from .notification_targets import is_duress_notification, resolve_duress_origin
from .sos_event_privacy import (
    NEUTRAL_CLEARED_BY,
    is_duress_payload,
    is_protected_incident,
    public_acknowledge_payload,
    public_clear_payload,
    public_trigger_payload,
    remember_private_incident,
)
from .storage import AlarmStorage
from .storage_schema import UnsupportedStorageSchemaError
from .tag_memory import remember_accepted_command
from .time_utils import parse_utc_timestamp
from .alarm_side_effects import AlarmSideEffects
from .sensor_states import ACTIVE_SENSOR_STATES, INACTIVE_SENSOR_STATES, sensor_event_alerts_allowed
from .open_sensors import (
    ARMED_BYPASS,
    ARMED_VIOLATION,
    PROMPT_CONFIRM,
    binding_value_is_closed,
    contact_state,
    find_open_sensors,
    needs_attention,
    normalize_arming_policy,
    sensor_is_one_way_contact,
)
from .zone_membership import (
    ZONE_SOURCE_AUTO,
    ZONE_SOURCE_USER,
    resolve_sensor_mode_policy,
    sensor_normal_zone_ids,
    sensor_system_zone_id,
)


_LOGGER = logging.getLogger(__name__)


def _fire_internal_bus_event(hass, event_type: str, payload: dict) -> None:
    """Publish a private integration event with no Home Assistant user attached.

    Escalation and notification listeners reject a context that carries a user
    id, so a person cannot spoof those events. A fresh context keeps a
    user-started service call from being treated as that spoof.
    """
    from homeassistant.core import Context

    hass.bus.async_fire(event_type, payload, context=Context())

ARMED_STATES = {
    STATE_ARMED_HOME,
    STATE_ARMED_AWAY,
    STATE_ARMED_NIGHT,
    STATE_ARMED_VACATION,
    STATE_ARMED_CUSTOM_BYPASS,
}

# Entry sensors can generate bursts while the first event is being processed.
# Retain enough forensic context without allowing an unbounded in-memory list.
MAX_PENDING_ENTRY_EVENTS = 256
MAX_AUTO_PROMOTED_SENSOR_RECORDS = 1024

# An authenticated disarm is the safety-critical operation. Trigger watchdog or
# reminder delivery tasks are ancillary and must not hold the alarm in
# TRIGGERED indefinitely if one of them is slow to acknowledge cancellation.
DISARM_TIMER_CANCEL_GRACE_SECONDS = 0.25
MOBILE_TRANSITION_LOCK_TIMEOUT_SECONDS = 5.0
MOBILE_ACTION_SOURCES = frozenset({
    "rubise_mobile_app",
    "rubise_mobile_direct",
    "rubise_mobile_notification_direct",
    "rubise_mobile_widget",
})
# Commands a person gave directly, so the signed-in user really is who acted.
# A schedule's approver, a script's PIN, or MQTT is not named.
_PERSON_ACTION_SOURCES = MOBILE_ACTION_SOURCES | {
    "esphome_alarm_panel",
    "esphome_rfid",
    "lovelace_card",
    "mobile_personal_approval",
    "mqtt_tag_reader",
    "notification_action",
    "phone_departure_quick_arm",
    "secure_notification_action",
}


# The only ways a normal PIN can end an incident: a registered keypad or an
# approved wall panel, each with the auth method its own PIN check produces.
_PANEL_PIN_AUTH_METHODS = {
    "esphome_keypad": "esphome_panel_pin",
    "shared_wall_panel": "home_assistant_service_pin",
}


def _bounded_sensor_text(value, limit: int) -> str:
    text = "".join(
        character for character in str(value or "")
        if character >= " " and character != "\x7f"
    ).strip()
    return text[:limit]

ACTIVE_STATES = ARMED_STATES

SOS_PIN_ACTIONS = {
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
    "disarm",
}

# Shared constants keep ingestion and activity projection semantics identical.
_ACTIVE_SENSOR_STATES: frozenset[str] = ACTIVE_SENSOR_STATES
_INACTIVE_SENSOR_STATES: frozenset[str] = INACTIVE_SENSOR_STATES

# A slow phone must not expire the alerts queued behind it. Critical alerts
# have their own lane, so a routine backlog cannot hold them back, and may
# wait through a full transport timeout.
_SENSOR_ALERT_LANE = "sensor_alerts"
_CRITICAL_SENSOR_ALERT_LANE = "sensor_alerts_critical"
_SIDE_EFFECT_LANE_LIMITS = {
    _SENSOR_ALERT_LANE: {"workers": 4},
    _CRITICAL_SENSOR_ALERT_LANE: {"workers": 4, "queue_seconds": 60},
}


@dataclass(slots=True)
class AlarmTransition:
    transition_id: str
    kind: str
    source_state: str
    target_state: str
    started_monotonic: float
    deadline_monotonic: float
    started_at: datetime
    deadline_at: datetime
    task: asyncio.Task | None = field(default=None, repr=False)
    status: str = "active"
    last_error: str | None = None
    # Who asked for this change. Memory only: after a restart it is unknown.
    notification_actor: dict | None = field(default=None, repr=False)

# Default zone assignment for new sensors based on sensor_type.
# Applied once, on first detection, when the target zone key exists in storage.
_SENSOR_ZONE_DEFAULTS: dict[str, str] = {
    "door":      "entrance",
    "contact":   "entrance",
    "window":    "perimeter",
    "vibration": "perimeter",
    "pir":       "interior",
}

def _sos_behavior_effect(behavior: str | None) -> str:
    """Map first-class SOS behavior names to the existing alarm-side effects."""
    value = str(behavior or "").strip()
    if value in {"silent_disarm", "silent_duress"}:
        return "silent_disarm"
    if value == "trigger_alarm":
        return "trigger_alarm"
    return "standalone_sos"


def _sos_profile_for_behavior(behavior: str | None, fallback: str = "sos") -> str:
    value = str(behavior or "").strip()
    if value in {"silent_disarm", "silent_duress"}:
        return "duress"
    return fallback if fallback in {"duress", "sos"} else "sos"


# All a duress incident's public events may say about where it came from.
_PUBLIC_DURESS_SOURCE_FIELDS = ("action", "behavior", "is_test", "profile", "source")


def _public_sos_source(source, profile, behavior):
    """The trigger source for the event bus, which automations and MQTT can read.

    A duress incident loses every device, node, sensor and request ID. The
    full source stays in the private runtime and audit record.
    """
    if not is_duress_notification("", {"profile": profile, "behavior": behavior}):
        return source
    if not isinstance(source, dict):
        return None
    return {key: source[key] for key in _PUBLIC_DURESS_SOURCE_FIELDS if key in source}


def _activity_pattern_allows_today(pattern: str, weekday: int) -> bool:
    """Return False when learned weekday/weekend behavior explains silence today."""
    if pattern in ("weekdays", "mostly_weekdays") and weekday >= 5:
        return False
    if pattern in ("weekends", "mostly_weekends") and weekday < 5:
        return False
    return True


def _monotonic_now() -> float:
    """Return the process monotonic clock through a narrow test seam."""
    return time.monotonic()


async def async_setup_entry(hass, entry, async_add_entities):
    domain_data = hass.data.get(DOMAIN)
    if not domain_data or "storage" not in domain_data:
        return

    alarm = HomeAlarm(hass, entry.entry_id, domain_data["storage"])
    hass.data[DOMAIN]["alarm_entity"] = alarm
    alarm.prepare_startup_resume()
    async_add_entities([alarm])

    from .event_adapters import EventAdapterManager
    from .recipe_engine import RecipeEngine
    from .smart_arm_triggers import SmartArmTriggerManager

    async def setup_optional(key: str, manager) -> None:
        hass.data[DOMAIN][key] = manager
        try:
            await manager.async_setup()
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001 - isolate optional automation
            teardown = getattr(manager, "async_teardown", None)
            if callable(teardown):
                try:
                    await teardown()
                except asyncio.CancelledError:
                    raise
                except Exception:  # noqa: BLE001
                    _LOGGER.exception(
                        "home_alarm: optional alarm subsystem cleanup failed "
                        "subsystem=%s",
                        key,
                    )
            hass.data[DOMAIN].pop(key, None)
            hass.data[DOMAIN].setdefault(
                "startup_degraded_subsystems", {}
            )[key] = {
                "reason": "setup_failed",
                "error_type": type(exc).__name__,
            }
            _LOGGER.exception(
                "home_alarm: optional alarm subsystem startup failed "
                "subsystem=%s; core alarm remains available",
                key,
            )

    await setup_optional(
        "event_adapters",
        EventAdapterManager(hass, domain_data["storage"], alarm),
    )
    await setup_optional(
        "recipe_engine",
        RecipeEngine(hass, domain_data["storage"], alarm),
    )
    await setup_optional(
        "smart_arm_triggers",
        SmartArmTriggerManager(hass, domain_data["storage"], alarm),
    )


class HomeAlarm(AlarmControlPanelEntity):
    _attr_name = "Home Alarm"
    # Reliable-command readiness must describe this live entity instance, not
    # merely the version of the HTTP/protocol module that produced a snapshot.
    mobile_executor_contract = "bounded_transition_serializer_v6"
    mobile_transition_lock_timeout_seconds = MOBILE_TRANSITION_LOCK_TIMEOUT_SECONDS

    def __init__(self, hass, entry_id: str, storage: AlarmStorage):
        self.hass = hass
        self._storage = storage
        self._attr_unique_id = f"{DOMAIN}_{entry_id}_alarm"

        self._state = storage.data.get("state", STATE_DISARMED)
        self._phase = None
        self._mode = storage.data.get("last_armed")
        self._deadline = None

        self._exit_task = None
        self._entry_task = None
        self._trigger_task = None
        self._reminder_task = None
        self._pending_events: list[dict] = []
        # Two-sensor confirmation: the first trip per zone, waiting for a second sensor.
        self._confirmation_pending: dict[str, dict] = {}
        self._transition: AlarmTransition | None = None
        self._transition_lock = asyncio.Lock()
        self._transition_lock_owner: asyncio.Task | None = None
        self._transition_lock_acquired_monotonic: float | None = None
        self._state_generation = 0
        self._removed = False
        self._side_effects = AlarmSideEffects(lane_limits=_SIDE_EFFECT_LANE_LIMITS)
        self._transition_reconcile_task: asyncio.Task | None = None
        self._last_transition_error: dict | None = None
        self._last_recovered_transition: dict | None = None
        self._transition_watchdog_active = False
        self._entry_delay_notification_id: str | None = None
        self._entry_transition_id: str | None = None
        self._alarm_incident_id: str | None = None
        self._siren_silenced_incident: str | None = None
        self._alarm_incident_notification_context: dict | None = None
        self._changed_by: str | None = None

        # ── Notification reminder runtime state ────────────────────────────
        # Tracks the boundaries of the current trigger session. Still-triggered
        # reminders are activity-gated by default: a timer can make the alarm
        # eligible, and either fresh activity or explicit timer mode may send.
        self._trigger_started_at:   datetime | None = None
        self._first_reminder_due_at: datetime | None = None
        self._last_reminder_ts:     datetime | None = None
        self._last_sensor_event_ts: datetime | None = None
        self._trigger_initial_sensor_data: dict | None = None
        self._last_ignored_reminder_activity: dict | None = None
        # Set when the watchdog timer expires and watchdog_retrigger is False
        # (alarm stays triggered).  Reminders are only eligible after this point.
        self._watchdog_expired_at:  datetime | None = None

        self._attr_supported_features = self._compute_supported_features()

        # Track last emitted state to avoid duplicates
        self._last_emitted_state = None

        # Register recurring callbacks only after Home Assistant owns the
        # entity.  Constructor-time subscriptions leak when platform setup
        # fails before the entity is added and therefore never receives the
        # normal removal callback.
        self._cancel_tick = None
        self._cancel_heartbeat = None
        self._cancel_sensor_check = None
        self._cancel_rf_listener = None

    async def async_added_to_hass(self) -> None:
        """Start callbacks once entity removal is guaranteed to clean them up."""
        await super().async_added_to_hass()
        self._open_sensor_bypass_unsub = None
        if self._state in ARMED_STATES:
            self._watch_open_sensor_bypass()
        else:
            self._clear_open_sensor_bypass()
        try:
            if self._cancel_tick is None:
                self._cancel_tick = async_track_time_interval(
                    self.hass, self._tick, timedelta(seconds=1)
                )
            if self._cancel_heartbeat is None:
                self._cancel_heartbeat = async_track_time_interval(
                    self.hass, self._emit_heartbeat, timedelta(minutes=5)
                )
            if self._cancel_sensor_check is None:
                self._cancel_sensor_check = async_track_time_interval(
                    self.hass, self._check_sensor_anomalies, timedelta(minutes=10)
                )
        except BaseException:
            # Registration is not atomic. Undo earlier callbacks if a later
            # registration (or cancellation) interrupts entity setup.
            for attribute in (
                "_cancel_tick",
                "_cancel_heartbeat",
                "_cancel_sensor_check",
            ):
                unsubscribe = getattr(self, attribute, None)
                setattr(self, attribute, None)
                if callable(unsubscribe):
                    try:
                        unsubscribe()
                    except Exception:
                        _LOGGER.debug(
                            "home_alarm: partial alarm callback cleanup failed attribute=%s",
                            attribute,
                            exc_info=True,
                        )
            raise

    async def _run_transition_serialized(
        self,
        operation,
        *,
        lock_timeout: float | None = None,
    ):
        """Run one alarm-state mutation at a time, with same-task re-entry."""
        current = asyncio.current_task()
        if getattr(self, "_transition_lock_owner", None) is current:
            return await operation()
        lock = getattr(self, "_transition_lock", None)
        if lock is None:
            lock = asyncio.Lock()
            self._transition_lock = lock
        if lock_timeout is None:
            await lock.acquire()
        else:
            # Bound only lock acquisition. Once a security transition starts,
            # never cancel it halfway through merely because a transport
            # deadline elapsed.
            await asyncio.wait_for(lock.acquire(), timeout=lock_timeout)
        try:
            self._transition_lock_owner = current
            # Lock-health telemetry must not consume the transition clock.
            # Tests and recovery paths intentionally replace _monotonic_now()
            # with a controlled sequence for authoritative deadline math.
            self._transition_lock_acquired_monotonic = time.monotonic()
            try:
                return await operation()
            finally:
                self._transition_lock_acquired_monotonic = None
                self._transition_lock_owner = None
        finally:
            lock.release()

    # ─────────────────────────────
    # Supported features (reload-time)
    # ─────────────────────────────

    def _compute_supported_features(self):
        modes = self._storage.data.get("modes", {})

        features = 0

        def allow(mode_key):
            return bool(modes.get(mode_key, {}).get("enabled", False))

        if allow("armed_home"):
            features |= AlarmControlPanelEntityFeature.ARM_HOME
        if allow("armed_away"):
            features |= AlarmControlPanelEntityFeature.ARM_AWAY
        if allow("armed_night"):
            features |= AlarmControlPanelEntityFeature.ARM_NIGHT
        if allow("armed_vacation"):
            features |= AlarmControlPanelEntityFeature.ARM_VACATION
        if allow("armed_custom_bypass"):
            features |= AlarmControlPanelEntityFeature.ARM_CUSTOM_BYPASS

        return features

    # ─────────────────────────────
    # HA interface
    # ─────────────────────────────

    @property
    def alarm_state(self):
        if (
            self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY)
            and self._deadline
            and self._deadline <= utcnow()
        ):
            self._schedule_transition_reconcile("state_read")
        if self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY):
            return "arming"
        return self._state

    @property
    def supported_features(self):
        return self._compute_supported_features()

    @property
    def code_format(self):
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        if manager and manager.credential_auth_session_public_payload():
            return None
        return None if self._external_platform_pin_policy() == "no_pin_required" else "number"

    @property
    def code_arm_required(self):
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        session = manager.credential_auth_session_public_payload() if manager else None
        if session and any(str(action).startswith("arm_") for action in (session.get("allowed_actions") or [])):
            return False
        return self._external_platform_pin_policy() == "always_require_pin"

    @property
    def changed_by(self):
        return self._changed_by

    def _external_platform_pin_policy(self) -> str:
        compatibility = self._storage.get_compatibility()
        external = compatibility.get("external_platforms", {})
        return normalize_external_platform_pin_policy(
            external.get("pin_policy", DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY)
        )

    def _enabled_supported_modes(self) -> list[str]:
        modes = self._storage.data.get("modes", {})
        return [mode_key for mode_key in SUPPORTED_MODES if modes.get(mode_key, {}).get("enabled", False)]

    def get_external_platform_summary(self) -> dict:
        policy = self._external_platform_pin_policy()
        return {
            "alarm_entity_id": self.entity_id or f"alarm_control_panel.{DOMAIN}",
            "pin_policy": policy,
            "code_arm_required": self.code_arm_required,
            "code_format": self.code_format,
            "supported_modes": self._enabled_supported_modes(),
            "action_pin_requirements": {
                action: self._service_action_requires_code(action)
                for action in (
                    "arm_home",
                    "arm_away",
                    "arm_night",
                    "arm_vacation",
                    "arm_custom_bypass",
                    "disarm",
                )
            },
        }

    def _set_changed_by(self, value: str | None) -> None:
        text = str(value or "").strip()
        self._changed_by = text or None

    def _source_actor_label(
        self,
        auth_method: str | None = None,
        source_context: dict | None = None,
        fallback: str | None = None,
    ) -> str | None:
        source_context = source_context or {}
        source = str(source_context.get("source") or "").strip().lower()

        if source == "home_assistant_service":
            return "Home Assistant service"
        if auth_method and auth_method.startswith("mqtt"):
            return "MQTT"
        if "mqtt" in source:
            return "MQTT"
        if source == "smart_arm_trigger":
            return source_context.get("source_name") or "Smart Arm Trigger"
        if source == "location_aware_auto_arm":
            departure_actor = str(source_context.get("departure_actor_name") or "").strip()
            if departure_actor and departure_actor not in {"?", "None", "null"}:
                return departure_actor
            return source_context.get("profile_name") or source_context.get("source_name") or "Phone departure arming"
        if (
            auth_method in {"rfid", "fingerprint", "esphome_panel"}
            or str(auth_method or "").startswith("esphome_panel")
            or source_context.get("managed_device_id")
            or source_context.get("esphome_node_name")
        ):
            return "ESPHome Panel"
        return fallback

    def _actor_label(
        self,
        user: dict | None,
        *,
        auth_method: str | None = None,
        source_context: dict | None = None,
        fallback: str | None = None,
    ) -> str | None:
        if user and user.get("name") and not user.get("_sos"):
            return str(user.get("name"))
        return self._source_actor_label(auth_method, source_context, fallback)

    def _notification_actor(self, user: dict | None, source_context: dict | None) -> dict | None:
        """Who to name, and which device acted, for the armed/disarmed notice."""
        context = source_context if isinstance(source_context, dict) else {}
        name = ""
        if (
            isinstance(user, dict)
            and not user.get("_sos")
            and str(context.get("source") or "") in _PERSON_ACTION_SOURCES
            and user.get("id") not in {"mqtt", "home_assistant_service", "sos_duress"}
        ):
            name = str(user.get("name") or "").strip()
        devices = self._storage.data.get("notifications", {}).get("devices")
        _identified, origin = resolve_duress_origin(devices, "", context)
        acting = set(origin)
        managed = str(context.get("managed_device_id") or "").strip()
        # These sources are set by Home Assistant's own command paths.
        if managed and str(context.get("source") or "") in MOBILE_ACTION_SOURCES and isinstance(devices, dict):
            acting.update(
                str(target_id) for target_id, target in devices.items()
                if isinstance(target, dict)
                and str(target.get("rubise_mobile_device_id") or "").strip() == managed
            )
        target_ids = sorted(acting)
        return {"name": name or None, "target_ids": target_ids} if name or target_ids else None

    def _origin_assigned_user(self, target_ids) -> dict | None:
        """The one person a duress origin device belongs to, if there is one."""
        devices = self._storage.data.get("notifications", {}).get("devices")
        owners = set()
        for target_id in target_ids:
            target = devices.get(target_id) if isinstance(devices, dict) else None
            target = target if isinstance(target, dict) else {}
            security = target.get("companion_security")
            security = security if isinstance(security, dict) else {}
            owners.add(str(security.get("assigned_user_id") or target.get("rubise_assigned_user_id") or "").strip())
        if len(owners) != 1:
            return None
        owner = owners.pop()
        users = self._storage.data.get("users")
        users = users.values() if isinstance(users, dict) else users if isinstance(users, list) else ()
        user = next((row for row in users if isinstance(row, dict) and str(row.get("id") or "") == owner), None)
        return user if owner and user and user.get("enabled", True) is not False else None

    def _duress_changed_by(self, owner: dict | None, source) -> str | None:
        """What a normal disarm from this source shows, or None to leave it as is.

        Only a known person or a fixed service label is shown. Anything else
        keeps the current value, because a new label would itself stand out.
        """
        context = source if isinstance(source, dict) else {}
        channel = str(context.get("source") or "").strip().lower()
        if channel in _PERSON_ACTION_SOURCES:
            return str((owner or {}).get("name") or "").strip() or None
        if channel == "home_assistant_service" or "mqtt" in channel:
            return self._source_actor_label(None, context)
        return None

    def _home_assistant_service_user(self) -> dict:
        return {
            "id": "home_assistant_service",
            "name": "Home Assistant service",
            "role": "admin",
            "enabled": True,
        }

    async def _handle_sos_incident_control_pin(
        self,
        code: str | None,
        *,
        source_context: dict | None = None,
        preferred_action: str | None = None,
        execution_guard=None,
    ) -> dict | None:
        """Use the optional incident-control PIN to acknowledge/clear SOS.

        This PIN is deliberately separate from SOS/Duress activation PINs. It
        only applies while an incident is active and must never create SOS or
        disarm the alarm by itself.
        """
        if not code:
            return None
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return None

        sos = self._storage.get_sos_config()
        control_pin = sos.get("incident_control_pin") if isinstance(sos.get("incident_control_pin"), dict) else {}
        if not control_pin.get("enabled"):
            return None
        await async_prime_pin(self._storage, code, "control")
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return None
        if self._storage.get_lockout_state().get("locked") and not (
            control_pin.get("allow_during_lockout", False)
            # Within the lockout's guess budget, like every other PIN.
            and self._storage.admin_pin_override_available()
        ):
            return None

        mode = str(control_pin.get("mode") or "disabled")
        acknowledged = bool(runtime.get("sos_acknowledged_at")) or runtime.get("sos_incident_state") == "acknowledged"
        requested_action = str(preferred_action or "").strip().lower()
        if requested_action in {"acknowledge", "clear"} and self._storage._incident_control_pin_allows(mode, requested_action):
            action = requested_action
        elif mode == "acknowledge_then_clear":
            action = "clear" if acknowledged else "acknowledge"
        elif mode in {"acknowledge", "clear"}:
            action = mode
        else:
            return None

        actor = self._storage.find_sos_incident_control_by_pin(code, action=action)
        if not actor:
            return None
        if execution_guard and execution_guard():
            return None

        # The label a duress acknowledgement or clear publishes, so they cannot be told apart.
        actor_label = NEUTRAL_CLEARED_BY
        incident_id = runtime.get("sos_incident_id")
        if action == "acknowledge":
            if acknowledged:
                return {
                    "accepted": True,
                    "action": "acknowledge",
                    "result": "already_acknowledged",
                    "actor": actor_label,
                }
            accepted = await self._acknowledge_sos(actor_label)
            if accepted:
                await self._log_sos_audit_best_effort(
                    "sos_acknowledged_by_incident_control_pin",
                    extra={
                        "incident_id": incident_id,
                        "source": (source_context or {}).get("source"),
                    },
                )
            return {
                "accepted": bool(accepted),
                "action": "acknowledge",
                "result": "acknowledged" if accepted else "rejected",
                "actor": actor_label,
            }

        accepted = await self._clear_sos(actor_label)
        if accepted:
            await self._log_sos_audit_best_effort(
                "sos_cleared_by_incident_control_pin",
                extra={
                    "incident_id": incident_id,
                    "source": (source_context or {}).get("source"),
                },
            )
        return {
            "accepted": bool(accepted),
            "action": "clear",
            "result": "cleared" if accepted else "rejected",
            "actor": actor_label,
        }

    def _card_command_result(
        self,
        *,
        request_id: str,
        command: str,
        accepted: bool,
        timestamp: str,
        message: str,
        reason: str | None = None,
        **extra,
    ) -> dict:
        lockout = self._storage.get_lockout_state()
        return {
            "schema": "rubise_home_alarm_card_command_v1",
            "request_id": request_id,
            "command": command,
            "accepted": bool(accepted),
            "state": self._state,
            "message": message,
            "reason": reason,
            "lockout_active": bool(lockout.get("locked")),
            "lockout_remaining": int(lockout.get("retry_after") or 0),
            "timestamp": timestamp,
            **{k: v for k, v in extra.items() if v is not None},
        }

    async def _handle_card_sos_incident_command(
        self,
        command: str,
        code: str | None,
        *,
        source_context: dict | None,
        request_id: str,
        timestamp: str,
        authenticated_user: dict | None = None,
        execution_guard=None,
    ) -> dict:
        action = "acknowledge" if command == "sos_acknowledge" else "clear"
        runtime = self._storage.get_sos_runtime()
        incident_id = runtime.get("sos_incident_id")

        def action_guard():
            if execution_guard and (reason := execution_guard()):
                return reason
            if self._storage.get_sos_runtime().get("sos_incident_id") != incident_id:
                return "stale_incident"
            return None

        def guard_rejection(reason):
            return self._card_command_result(
                request_id=request_id, command=command, accepted=False,
                timestamp=timestamp, message="Action no longer authorized", reason=reason,
                sos_control_action=action, sos_control_result="rejected",
            )

        if reason := action_guard():
            return guard_rejection(reason)
        if not runtime.get("sos_active"):
            return self._card_command_result(
                request_id=request_id,
                command=command,
                accepted=False,
                timestamp=timestamp,
                message="No active SOS incident",
                reason="no_active_sos_incident",
                sos_control_action=action,
                sos_control_result="no_active_incident",
            )

        notifications = self._storage.data.setdefault("notifications", {})
        actionable = self._storage.ensure_notification_actionable_schema(notifications)
        sos_actions = actionable.get("sos") if isinstance(actionable.get("sos"), dict) else {}
        show_key = "show_acknowledge" if action == "acknowledge" else "show_clear"
        policy_key = "acknowledge_policy" if action == "acknowledge" else "clear_policy"
        default_policy = "no_pin" if action == "acknowledge" else "admin_pin"
        policy = str(sos_actions.get(policy_key) or default_policy).strip().lower()
        if action == "acknowledge" and policy not in {"no_pin", "admin_pin", "disabled"}:
            policy = "no_pin"
        if action == "clear" and policy not in {"admin_pin", "trusted_device_no_pin", "disabled"}:
            policy = "admin_pin"
        if not sos_actions.get(show_key, True) or policy == "disabled":
            return self._card_command_result(
                request_id=request_id,
                command=command,
                accepted=False,
                timestamp=timestamp,
                message="Action not allowed",
                reason="not_allowed",
                sos_control_action=action,
                sos_control_result="disabled",
            )

        sos = self._storage.get_sos_config()
        incident_policy = sos.get("incident_policy") if isinstance(sos.get("incident_policy"), dict) else {}
        requires_pin = policy == "admin_pin"
        if action == "acknowledge" and incident_policy.get("acknowledge_requires_pin", False):
            requires_pin = True
        if action == "clear" and (
            policy != "trusted_device_no_pin"
            or bool(incident_policy.get("require_admin_pin_to_clear", sos.get("require_admin_to_clear", True)))
        ):
            requires_pin = True

        code_value = None if code in (None, "") else str(code)
        actor_label = "Smart Alarm Card"
        if authenticated_user is not None:
            if requires_pin and authenticated_user.get("role") != "admin":
                return self._card_command_result(
                    request_id=request_id,
                    command=command,
                    accepted=False,
                    timestamp=timestamp,
                    message="Permission denied",
                    reason="permission_denied",
                    sos_control_action=action,
                    sos_control_result="permission_denied",
                )
            actor_label = str(authenticated_user.get("name") or "RUBISE App user")
            control_result = None
        else:
            control_result = await self._handle_sos_incident_control_pin(
                code_value,
                source_context=source_context,
                preferred_action=action,
                execution_guard=action_guard,
            )
        if control_result:
            self._emit_card_update(
                "command_result",
                {
                    "command": command,
                    "request_id": request_id,
                    "accepted": bool(control_result.get("accepted")),
                    "sos_control_action": control_result.get("action"),
                    "sos_control_result": control_result.get("result"),
                },
            )
            return self._card_command_result(
                request_id=request_id,
                command=command,
                accepted=bool(control_result.get("accepted")),
                timestamp=timestamp,
                message="Action accepted" if control_result.get("accepted") else "Action failed",
                reason=None if control_result.get("accepted") else "sos_control_rejected",
                sos_control_action=control_result.get("action"),
                sos_control_result=control_result.get("result"),
            )

        if reason := action_guard():
            return guard_rejection(reason)
        if requires_pin and authenticated_user is None:
            if not code_value:
                return self._card_command_result(
                    request_id=request_id,
                    command=command,
                    accepted=False,
                    timestamp=timestamp,
                    message="PIN required",
                    reason="missing_code",
                    sos_control_action=action,
                    sos_control_result="pin_required",
                )
            user = await self._authenticate_code(code_value, f"sos_{action}")
            lockout = self._storage.get_lockout_state()
            if not user:
                return self._card_command_result(
                    request_id=request_id,
                    command=command,
                    accepted=False,
                    timestamp=timestamp,
                    message=self._service_action_error_message("lockout_active" if lockout.get("locked") else "invalid_code"),
                    reason="lockout_active" if lockout.get("locked") else "invalid_code",
                    sos_control_action=action,
                    sos_control_result="pin_rejected",
                )
            if user.get("role") != "admin":
                return self._card_command_result(
                    request_id=request_id,
                    command=command,
                    accepted=False,
                    timestamp=timestamp,
                    message="Permission denied",
                    reason="permission_denied",
                    sos_control_action=action,
                    sos_control_result="permission_denied",
                )
            actor_label = str(user.get("name") or "Admin")

        if reason := action_guard():
            return guard_rejection(reason)
        if action == "acknowledge":
            accepted = await self._acknowledge_sos(actor_label)
            result_name = "acknowledged" if accepted else "rejected"
        else:
            accepted = await self._clear_sos(actor_label)
            result_name = "cleared" if accepted else "rejected"

        self._emit_card_update(
            "command_result",
            {
                "command": command,
                "request_id": request_id,
                "accepted": bool(accepted),
                "sos_control_action": action,
                "sos_control_result": result_name,
            },
        )
        return self._card_command_result(
            request_id=request_id,
            command=command,
            accepted=bool(accepted),
            timestamp=timestamp,
            message="Action accepted" if accepted else "Action failed",
            reason=None if accepted else "sos_control_rejected",
            sos_control_action=action,
            sos_control_result=result_name,
        )

    def _service_action_requires_code(self, action: str) -> bool:
        policy = self._external_platform_pin_policy()
        if action == "disarm":
            return policy != "no_pin_required"
        return policy == "always_require_pin"

    async def _resolve_service_action_auth(
        self,
        action: str,
        code: str | None,
        source_context: dict | None = None,
    ) -> tuple[dict | None, str | None, str | None]:
        context = source_context if isinstance(source_context, dict) else {}
        credential_manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        if context.get("_credential_claim_attempted"):
            claim = context.get("_credential_claim") or {
                "status": "absent",
                "reason": "credential_session_absent",
            }
        elif credential_manager and hasattr(credential_manager, "claim_credential_auth_session"):
            claim = await credential_manager.claim_credential_auth_session(action, source_context=context)
            context["_credential_claim_attempted"] = True
            context["_credential_claim"] = claim
        else:
            claim = {"status": "absent", "reason": "credential_session_absent"}
        if claim.get("status") == "accepted":
            context["credential_session_id"] = claim.get("session_id")
            context["credential_reader_id"] = claim.get("reader_id")
            context["credential_reader_name"] = claim.get("reader_name")
            context["pending_action_id"] = claim.get("session_id")
            return claim.get("user"), "credential_session", None
        if claim.get("status") == "denied":
            return None, None, str(claim.get("reason") or "credential_session_denied")

        if code:
            user = await self._authenticate_code(code, action)
            if not user:
                return None, None, "invalid_code"
            # A duress or SOS PIN must always get through, scan or no scan.
            if claim.get("status") == "pin_required" and not user.get("_sos"):
                confirmed = await credential_manager.async_confirm_credential_session_pin(
                    claim.get("session_id"), user=user, action=action
                )
                if confirmed.get("reason"):
                    return None, None, str(confirmed["reason"])
                if confirmed.get("linked"):
                    context["credential_session_id"] = claim.get("session_id")
                    context["credential_reader_id"] = claim.get("reader_id")
                    context["credential_reader_name"] = claim.get("reader_name")
            source = str(context.get("source") or "home_assistant_service")
            auth_method = (
                "esphome_panel_pin"
                if source == "esphome_alarm_panel"
                else "lovelace_card_pin"
                if source in {"lovelace_card", "rubise_control_api"}
                else "home_assistant_service_pin"
            )
            return user, auth_method, None

        if self._service_action_requires_code(action):
            return None, None, "missing_code"

        source = str(context.get("source") or "home_assistant_service")
        auth_method = (
            "esphome_panel_no_pin"
            if source == "esphome_alarm_panel"
            else "lovelace_card_no_pin"
            if source in {"lovelace_card", "rubise_control_api"}
            else "home_assistant_service_no_pin"
        )
        return self._home_assistant_service_user(), auth_method, None

    async def _execute_action_with_context(
        self,
        action: str,
        user: dict,
        auth_method: str,
        source_context: dict | None = None,
        execution_guard=None,
    ) -> str | None:
        execution_guard = self._action_user_guard(user, action, execution_guard)
        return await self._run_transition_serialized(
            lambda: self._execute_action_with_context_locked(
                action,
                user,
                auth_method,
                source_context=source_context,
                **({"execution_guard": execution_guard} if execution_guard else {}),
            )
        )

    def _action_activity_extra(self, user: dict, auth_method: str, source_context: dict) -> dict:
        """The history fields of one alarm action."""
        return {
            "auth_method": auth_method,
            "incident_id": getattr(self, "_alarm_incident_id", None),
            "managed_device_id": source_context.get("managed_device_id"),
            "esphome_node_name": source_context.get("esphome_node_name"),
            "pending_action_id": source_context.get("pending_action_id"),
            "source": source_context.get("source"),
            "actor_user_id": user.get("id"),
            "subject_user_id": user.get("id"),
            "source_channel": source_context.get("source"),
            "source_device_id": source_context.get("managed_device_id"),
            # Which phone's notification button did it, for the audit trail.
            "notification_target_device_id": source_context.get("notification_target_device_id"),
            "correlation_id": source_context.get("request_id")
            or source_context.get("pending_action_id"),
            "activity_kind": (
                "automation_effect"
                if source_context.get("source") in {
                    "phone_departure_arming", "smart_arm_trigger", "automation"
                }
                else "user_command"
            ),
        }

    async def _execute_action_with_context_locked(
        self,
        action: str,
        user: dict,
        auth_method: str,
        source_context: dict | None = None,
        execution_guard=None,
    ) -> str | None:
        if execution_guard and (guard_reason := execution_guard()):
            return guard_reason
        if getattr(self, "_removed", False):
            return "integration_unloaded"
        source_context = source_context or {}
        # This method owns the transition serializer. Audit and recipe work is
        # durable best-effort work, but it must never hold arming, triggering,
        # or disarming behind the configuration persistence lock.
        defer_audit_save = True
        guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        if guided_test and guided_test.blocks_live_alarm_actions():
            return "guided_test_active"
        extra = self._action_activity_extra(user, auth_method, source_context)
        actor_label = self._actor_label(
            user,
            auth_method=auth_method,
            source_context=source_context,
            fallback="Home Assistant service" if source_context.get("source") == "home_assistant_service" else None,
        )
        access = self._storage.evaluate_user_access_window(user)
        if not access.get("allowed"):
            try:
                await self._storage.log_temporary_access_denied(
                    user,
                    action,
                    source_context=source_context,
                    access_result=access,
                    defer_save=True,
                )
            except Exception:
                _LOGGER.exception("home_alarm: access-denial audit persistence failed")
            return access.get("reason") or "temporary_access_unavailable"

        if user.get("_sos") is True and user.get("id") == "sos_duress":
            # Preverified mobile PINs must retain the panel's emergency effect.
            profile = str(user.get("_sos_profile") or "duress")
            sos_cfg = self._storage.get_sos_config()
            disarm = action in {"disarm", "silence_siren", "false_alarm"}
            if profile == "sos":
                behavior = sos_cfg.get("sos_behavior", "loud_panic")
            elif disarm:
                behavior = sos_cfg.get("duress_behavior") or sos_cfg.get("pin_behavior", "silent_disarm")
            else:
                behavior = "standalone_sos"
            accepted = await self._trigger_sos(
                "pin", {"action": "disarm" if disarm else action, "profile": profile,
                        "source": source_context.get("source"),
                        "managed_device_id": source_context.get("managed_device_id"),
                        "notification_target_device_id": source_context.get("notification_target_device_id")},
                behavior, initiated_by="sos_pin", execution_guard=execution_guard,
                command_context={**source_context, "auth_method": auth_method, "action": action},
            )
            return None if accepted else (execution_guard() if execution_guard else None) or "not_allowed"

        if action == "false_alarm":
            # A disarm that also records the incident as a false alarm.
            incident = getattr(self, "_alarm_incident_id", None)
            reason = await self._execute_action_with_context_locked(
                "disarm", user, auth_method,
                source_context={**source_context, "false_alarm": True},
                execution_guard=execution_guard,
            )
            if reason is None:
                await self._log_incident_annotation(user, "false_alarm", incident, extra)
                self.hass.bus.async_fire("home_alarm_false_alarm", {
                    "alarm_entity": self.entity_id, "incident_id": incident, "user_id": user.get("id"),
                })
            return reason

        if action == "silence_siren":
            # Quiets sirens for this incident; the alarm stays triggered and
            # the incident (and its escalation) carries on.
            incident = getattr(self, "_alarm_incident_id", None)
            if not user_can(user, "disarm"):
                await self._storage.log_user_activity(
                    user, "silence_siren", "failure", "permission denied",
                    extra=extra, defer_save=defer_audit_save,
                )
                return "permission_denied"
            if self._state != STATE_TRIGGERED or not incident:
                return "invalid_state_for_action"
            if execution_guard and (guard_reason := execution_guard()):
                return guard_reason
            if getattr(self, "_siren_silenced_incident", None) != incident:
                self._siren_silenced_incident = incident
                runtime = self._storage.data.get("trigger_runtime")
                if isinstance(runtime, dict) and runtime.get("incident_id") == incident:
                    runtime["siren_silenced"] = True
                else:
                    self._store_trigger_runtime_metadata()
                await self._persist_runtime_best_effort("alarm_siren_silenced")
                self.hass.bus.async_fire("home_alarm_siren_silenced", {
                    "alarm_entity": self.entity_id, "incident_id": incident, "user_id": user.get("id"),
                })
                self._emit_card_update("siren_silenced", {"incident_id": incident})
                await self._log_incident_annotation(user, "silence_siren", incident, extra)
                self._signal_phone_sirens_silenced(incident)
            return None

        if action == "disarm":
            if not user_can(user, "disarm"):
                await self._storage.log_user_activity(
                    user,
                    "disarm",
                    "failure",
                    "permission denied",
                    extra=extra,
                    defer_save=defer_audit_save,
                )
                return "permission_denied"
            committed = await self._perform_disarm(
                user,
                log_public=False,
                defer_side_effects=defer_audit_save,
                execution_guard=execution_guard,
                changed_by=actor_label,
                notification_actor=self._notification_actor(user, source_context),
            )
            if not committed:
                return (execution_guard() if execution_guard else None) or "not_allowed"
            if auth_method != "recipe_schedule_approval":
                # Smart Arm waits a while after this, so coming home and
                # closing the door does not arm again.
                self.last_person_disarm_at = utcnow()
            try:
                await self._storage.log_user_activity(
                    user,
                    "disarm",
                    "success",
                    extra=extra,
                    defer_save=defer_audit_save,
                )
            except UnsupportedStorageSchemaError:
                _LOGGER.warning(
                    "home_alarm: disarm completed; audit write deferred because canonical storage is blocked"
                )
                self._emit_card_update(
                    "storage_audit_degraded",
                    {"action": "disarm", "reason_code": "storage_audit_degraded"},
                )
            except Exception:
                _LOGGER.exception(
                    "home_alarm: disarm completed but successful audit persistence failed"
                )
                self._emit_card_update(
                    "storage_audit_degraded",
                    {"action": "disarm", "reason_code": "storage_audit_degraded"},
                )
            return None

        mode_map = {
            "arm_home": "home",
            "arm_away": "away",
            "arm_night": "night",
            "arm_vacation": "vacation",
            "arm_custom_bypass": "custom_bypass",
        }
        mode = mode_map.get(action)
        if not mode:
            return "not_allowed"
        if not user_can(user, "arm"):
            await self._storage.log_user_activity(
                user,
                action,
                "failure",
                "permission denied",
                extra=extra,
                defer_save=defer_audit_save,
            )
            return "permission_denied"

        mode_key = f"armed_{mode}"
        if self._state != STATE_DISARMED:
            state_reason = (
                "transition_already_active"
                if self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY)
                else "invalid_state_for_action"
                if self._state in {STATE_PENDING, STATE_TRIGGERED}
                else "already_armed"
            )
            await self._storage.log_user_activity(
                user,
                action,
                "failure",
                "already armed",
                extra={
                    **extra,
                    "current_mode": self._state,
                    "requested_mode": mode_key,
                    "message_key": "alarm.arm.alreadyArmedRequiresDisarm",
                },
                defer_save=defer_audit_save,
            )
            return state_reason

        mode_cfg = self._storage.data.get("modes", {}).get(mode_key)
        if not mode_cfg or not mode_cfg.get("enabled", False):
            await self._storage.log_user_activity(
                user,
                action,
                "failure",
                "mode disabled",
                extra=extra,
                defer_save=defer_audit_save,
            )
            return "mode_disabled"

        open_check = self._open_sensor_check(mode_key)
        open_attention = needs_attention(open_check)
        arming_policy = self._arming_policy()
        prompt = self._open_sensor_prompt(source_context, open_attention, arming_policy)
        if prompt:
            source_context["_open_sensor_prompt"] = {**prompt, "mode": mode_key}
            await self._storage.log_user_activity(
                user,
                action,
                "failure",
                "open sensors",
                extra={
                    **extra,
                    "open_sensors": [row["name"] for row in open_attention],
                    "message_key": "alarm.arm.openSensorsConfirmationRequired",
                },
                defer_save=defer_audit_save,
            )
            return "open_sensors"
        if open_attention:
            extra["open_sensors"] = [row["name"] for row in open_attention]
            extra["open_sensors_confirmed"] = source_context.get("confirm_open_sensors") is True

        committed = await self._begin_arming(
            mode,
            defer_side_effects=defer_audit_save,
            execution_guard=execution_guard,
            changed_by=actor_label,
            notification_actor=self._notification_actor(user, source_context),
        )
        if not committed:
            return (execution_guard() if execution_guard else None) or "not_allowed"
        if open_check.get("verification_failed"):
            source_context["_open_sensor_check_failed"] = True
            extra["open_sensor_check_failed"] = True
        if open_attention:
            source_context["_open_sensor_warning"] = {
                "sensors": open_attention,
                "armed_policy": arming_policy["open_sensor_armed"],
                "mode": mode_key,
            }
            self._publish_open_sensors("arming", mode_key, open_check, arming_policy)
        try:
            await self._storage.log_user_activity(
                user,
                action,
                "success",
                extra=extra,
                defer_save=defer_audit_save,
            )
        except UnsupportedStorageSchemaError:
            _LOGGER.warning(
                "home_alarm: arm runtime accepted; audit write deferred because canonical storage is blocked"
            )
            self._emit_card_update(
                "storage_audit_degraded",
                {"action": action, "reason_code": "storage_audit_degraded"},
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: arm runtime accepted but successful audit persistence failed"
            )
            self._emit_card_update(
                "storage_audit_degraded",
                {"action": action, "reason_code": "storage_audit_degraded"},
            )
        return None

    def _service_action_error_message(self, reason: str) -> str:
        return {
            "missing_code": "PIN required",
            "invalid_code": "Invalid PIN",
            "lockout_active": "System locked",
            "permission_denied": "Permission denied",
            "mode_disabled": "Mode disabled",
            "open_sensors": "Sensors are open. Confirm to arm anyway.",
            "not_allowed": "Action not allowed",
            "user_disabled": "Access unavailable",
            "temporary_access_scheduled": "Access unavailable",
            "temporary_access_expired": "Access unavailable",
            "temporary_access_invalid": "Access unavailable",
            "temporary_access_unavailable": "Access unavailable",
            "already_armed": "Alarm is already armed. Disarm and re-arm to change mode.",
            "transition_already_active": "An arming transition is already active.",
            "transition_expired": "The previous arming transition expired.",
            "transition_completion_failed": "The arming transition could not be completed.",
            "alarm_state_recovered": "The alarm returned safely to Disarmed.",
            "storage_audit_degraded": "The action completed, but its audit record could not be saved.",
            "storage_schema_invalid": "Alarm storage requires attention.",
            "invalid_state_for_action": "Disarm before requesting another arm mode.",
            "device_unavailable": "A connected device is unavailable.",
            "guided_test_active": "A guided alarm test is active. Finish or cancel it before using live alarm controls.",
            "credential_action_not_allowed": "This credential is not permitted to perform that action.",
            "credential_permission_denied": "This credential user does not have permission for that action.",
            "credential_pin_mismatch": "That PIN belongs to someone else. Enter the PIN of the person who scanned.",
            "credential_session_denied": "Credential authorization was denied.",
            "credential_session_expired": "Credential login expired. Scan again.",
            "credential_user_disabled": "Credential access is unavailable.",
            "credential_identity_disabled": "Credential access is unavailable.",
            "credential_alias_disabled": "Credential access is unavailable.",
            "credential_reader_disabled": "Credential reader access is unavailable.",
            "credential_reader_untrusted": "Credential reader is not trusted.",
        }.get(reason, "Action failed")

    async def _log_incident_annotation(self, user, action, incident, extra) -> None:
        """Audit an incident action; the action itself has already happened."""
        try:
            await self._storage.log_user_activity(
                user, action, "success",
                extra={**extra, "incident_id": incident},
                defer_save=True,
            )
        except Exception:
            _LOGGER.exception("home_alarm: %s completed but its audit entry could not be saved", action)

    def _emit_card_update(self, reason: str, extra: dict | None = None) -> None:
        remaining = None
        ends_at = None
        if self._deadline:
            remaining = max(0, math.ceil((self._deadline - utcnow()).total_seconds()))
            ends_at = self._deadline.isoformat(timespec="seconds")
        payload = {
            "schema": "rubise_home_alarm_card_event_v1",
            "reason": reason,
            "state": self._state,
            "phase": self._phase,
            "mode": self._mode,
            "remaining_seconds": remaining,
            "ends_at": ends_at,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        if extra:
            payload.update({k: v for k, v in extra.items() if v is not None})
        try:
            self.hass.bus.async_fire("home_alarm_card_update", payload)
        except Exception:
            _LOGGER.exception(
                "home_alarm: optional card update failed reason=%s",
                reason,
            )

    async def async_execute_card_command(
        self,
        command: str,
        code: str | None = None,
        source: str | None = "lovelace_card",
        request_id: str | None = None,
        gesture: str | None = None,
        source_context: dict | None = None,
        execution_guard=None,
        physical_panel_id: str | None = None,
    ) -> dict:
        """Execute a Lovelace card command through the normal alarm auth path.

        ``physical_panel_id`` is set only by the ESPHome manager, for a keypad
        it has identified. It is never read from a request or payload.
        """
        command = str(command or "").strip().lower()
        request_id = str(request_id or "")
        timestamp = utcnow().isoformat(timespec="seconds")
        source_context = {
            **(source_context or {}),
            "source": source or (source_context or {}).get("source") or "lovelace_card",
            "request_id": request_id,
            "control_surface_id": (source_context or {}).get("control_surface_id") or "smart_alarm_card",
        }
        await self.async_reconcile_alarm_transition(reason="before_card_command")
        if execution_guard and (guard_reason := execution_guard()):
            return {"accepted": False, "reason": guard_reason}

        if command == "sos":
            sos_cfg = self._storage.get_sos_config()
            profile = str(source_context.get("profile") or "duress").strip()
            behavior = str(
                source_context.get("behavior")
                or ("silent_duress" if profile == "duress" else sos_cfg.get("source_behavior", "standalone_sos"))
            )
            accepted = await self._trigger_sos(
                "card_gesture",
                {
                    "source": source_context.get("source") or "lovelace_card",
                    "gesture": gesture or "long_press_disarm",
                    "managed_device_id": source_context.get("managed_device_id"),
                    "esphome_node_name": source_context.get("esphome_node_name"),
                    "pending_action_id": source_context.get("pending_action_id"),
                    "profile": profile,
                    "behavior": behavior,
                },
                behavior,
                initiated_by=str(source_context.get("source") or "lovelace_card"),
                execution_guard=execution_guard,
            )
            self._emit_card_update(
                "command_result",
                {
                    "command": command,
                    "request_id": request_id,
                    "accepted": bool(accepted),
                    "reason": None if accepted else "command_unavailable",
                },
            )
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": bool(accepted),
                "state": self._state,
                "message": "Command accepted" if accepted else "Command unavailable",
                "reason": None if accepted else "command_unavailable",
                "lockout_active": False,
                "lockout_remaining": 0,
                "timestamp": timestamp,
            }

        if command in {"sos_acknowledge", "sos_clear"}:
            return await self._handle_card_sos_incident_command(
                command,
                None if code in (None, "") else str(code),
                source_context=source_context,
                request_id=request_id,
                timestamp=timestamp,
                execution_guard=execution_guard,
            )

        command_map = {
            "arm_home": "arm_home",
            "arm_away": "arm_away",
            "arm_night": "arm_night",
            "arm_vacation": "arm_vacation",
            "arm_custom_bypass": "arm_custom_bypass",
            "disarm": "disarm",
            # Incident actions: authorized exactly like a disarm, so a duress
            # PIN takes the same silent duress path.
            "silence_siren": "silence_siren",
            "false_alarm": "false_alarm",
        }
        action = command_map.get(command)
        auth_action = "disarm" if action in {"silence_siren", "false_alarm"} else action
        if not action:
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": False,
                "state": self._state,
                "message": "Command not allowed",
                "reason": "command_not_allowed",
                "lockout_active": False,
                "lockout_remaining": 0,
                "timestamp": timestamp,
            }

        # Ask about open sensors before PIN or credential authorization, so a
        # confirmation round trip consumes neither a PIN attempt nor a grant.
        if action and action.startswith("arm_") and self._state == STATE_DISARMED:
            mode_key = f"armed_{action[len('arm_'):]}"
            mode_cfg = self._storage.data.get("modes", {}).get(mode_key)
            if isinstance(mode_cfg, dict) and mode_cfg.get("enabled", False):
                check = self._open_sensor_check(mode_key)
                prompt = self._open_sensor_prompt(
                    source_context, needs_attention(check), self._arming_policy()
                )
                if prompt:
                    return {
                        "schema": "rubise_home_alarm_card_command_v1",
                        "request_id": request_id,
                        "command": command,
                        "accepted": False,
                        "state": self._state,
                        "message": self._service_action_error_message("open_sensors"),
                        "reason": "open_sensors",
                        "open_sensors": prompt["sensors"],
                        "armed_policy": prompt["armed_policy"],
                        "lockout_active": False,
                        "lockout_remaining": 0,
                        "timestamp": timestamp,
                    }

        code_value = None if code in (None, "") else str(code)
        credential_manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        credential_claim = (
            await credential_manager.claim_credential_auth_session(auth_action, source_context=source_context)
            if credential_manager and hasattr(credential_manager, "claim_credential_auth_session")
            else {"status": "absent", "reason": "credential_session_absent"}
        )
        source_context["_credential_claim_attempted"] = True
        source_context["_credential_claim"] = credential_claim
        control_result = None
        if credential_claim.get("status") in {"absent", "pin_required"}:
            if execution_guard and (guard_reason := execution_guard()):
                return {"accepted": False, "reason": guard_reason}
            control_result = await self._handle_sos_incident_control_pin(
                code_value,
                source_context=source_context,
                execution_guard=execution_guard,
            )
        if control_result:
            self._emit_card_update(
                "command_result",
                {
                    "command": command,
                    "sos_control_action": control_result.get("action"),
                    "sos_control_result": control_result.get("result"),
                },
            )
            lockout = self._storage.get_lockout_state()
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": bool(control_result.get("accepted")),
                "state": self._state,
                "message": "Action accepted" if control_result.get("accepted") else "Action failed",
                "reason": None if control_result.get("accepted") else "sos_control_rejected",
                "sos_control_action": control_result.get("action"),
                "sos_control_result": control_result.get("result"),
                "lockout_active": bool(lockout.get("locked")),
                "lockout_remaining": int(lockout.get("retry_after") or 0),
                "timestamp": timestamp,
            }
        user, auth_method, reason = await self._resolve_service_action_auth(
            auth_action,
            code_value,
            source_context=source_context,
        )
        lockout = self._storage.get_lockout_state()
        if reason:
            if reason == "invalid_code" and lockout.get("locked"):
                reason = "lockout_active"
            self._emit_card_update(
                "command_result",
                {
                    "command": command,
                    "request_id": request_id,
                    "accepted": False,
                    "reason": reason,
                },
            )
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": False,
                "state": self._state,
                "message": self._service_action_error_message(reason),
                "reason": reason,
                "lockout_active": bool(lockout.get("locked")),
                "lockout_remaining": int(lockout.get("retry_after") or 0),
                "timestamp": timestamp,
            }

        if not user or not auth_method:
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": False,
                "state": self._state,
                "message": "Command not allowed",
                "reason": "command_not_allowed",
                "lockout_active": bool(lockout.get("locked")),
                "lockout_remaining": int(lockout.get("retry_after") or 0),
                "timestamp": timestamp,
            }

        if execution_guard and (guard_reason := execution_guard()):
            return {"accepted": False, "reason": guard_reason}

        if user.get("_sos"):
            profile = str(user.get("_sos_profile") or "duress")
            if auth_action == "disarm":
                sos_cfg = self._storage.get_sos_config()
                behavior = (
                    sos_cfg.get("sos_behavior", "loud_panic")
                    if profile == "sos"
                    else sos_cfg.get("duress_behavior") or sos_cfg.get("pin_behavior", "silent_disarm")
                )
                sos_accepted = await self._trigger_sos(
                    "pin",
                    {
                        "action": "disarm",
                        "profile": profile,
                        "source": source_context.get("source") or "lovelace_card",
                        "managed_device_id": source_context.get("managed_device_id"),
                        "notification_target_device_id": source_context.get("notification_target_device_id"),
                        "esphome_node_name": source_context.get("esphome_node_name"),
                        "pending_action_id": source_context.get("pending_action_id"),
                    },
                    behavior,
                    initiated_by="sos_pin",
                    execution_guard=execution_guard,
                    command_context={**source_context, "auth_method": auth_method, "action": action},
                )
            else:
                sos_cfg = self._storage.get_sos_config()
                behavior = (
                    sos_cfg.get("sos_behavior", "loud_panic")
                    if profile == "sos"
                    else "standalone_sos"
                )
                sos_accepted = await self._trigger_sos(
                    "pin",
                    {
                        "action": action,
                        "profile": profile,
                        "source": source_context.get("source") or "lovelace_card",
                        "managed_device_id": source_context.get("managed_device_id"),
                        "notification_target_device_id": source_context.get("notification_target_device_id"),
                        "esphome_node_name": source_context.get("esphome_node_name"),
                        "pending_action_id": source_context.get("pending_action_id"),
                    },
                    behavior,
                    initiated_by="sos_pin",
                    execution_guard=execution_guard,
                )
            if not sos_accepted:
                guard_reason = execution_guard() if execution_guard else None
                return {
                    "accepted": False,
                    "reason": guard_reason or "command_unavailable",
                }
            self._emit_card_update("command_result", {"command": command})
            return {
                "schema": "rubise_home_alarm_card_command_v1",
                "request_id": request_id,
                "command": command,
                "accepted": True,
                "state": self._state,
                "message": "Command accepted",
                "reason": None,
                "sos_profile": profile,
                "sos_behavior": behavior,
                "lockout_active": False,
                "lockout_remaining": 0,
                "timestamp": timestamp,
            }

        panel_marker = self.panel_incident_marker()
        action_reason = await self._execute_action_with_context(
            action,
            user,
            auth_method=auth_method,
            source_context=source_context,
            **({"execution_guard": execution_guard} if execution_guard else {}),
        )
        if action_reason is None and action == "disarm" and physical_panel_id:
            await self.async_end_incident_from_panel_pin(
                panel_kind="esphome_keypad",
                panel_device_id=physical_panel_id,
                user=user,
                auth_method=auth_method,
                marker=panel_marker,
                execution_guard=execution_guard,
            )
        lockout = self._storage.get_lockout_state()
        accepted = action_reason is None
        self._emit_card_update(
            "command_result",
            {
                "command": command,
                "request_id": request_id,
                "accepted": accepted,
                "reason": None if accepted else (action_reason or "command_not_allowed"),
            },
        )
        return {
            "schema": "rubise_home_alarm_card_command_v1",
            "request_id": request_id,
            "command": command,
            "accepted": accepted,
            "auth_method": auth_method,
            "state": self._state,
            "message": "Command accepted" if accepted else self._service_action_error_message(action_reason),
            "reason": None if accepted else (action_reason or "command_not_allowed"),
            "lockout_active": bool(lockout.get("locked")),
            "lockout_remaining": int(lockout.get("retry_after") or 0),
            "timestamp": timestamp,
            **self._open_sensor_result_fields(source_context),
        }

    async def async_execute_recipe_schedule_command(
        self,
        command: str,
        *,
        schedule_id: str,
        approval: dict,
    ) -> dict:
        """Execute one admin-approved, non-interactive recipe command.

        This boundary deliberately bypasses PIN and credential-session claims:
        its authority is the server-validated schedule approval supplied by the
        Recipe Engine. The approver is revalidated on every execution.
        """
        command = str(command or "").strip().lower()
        schedule_id = str(schedule_id or "").strip()
        approval = approval if isinstance(approval, dict) else {}
        if command not in {
            "arm_home", "arm_away", "arm_night", "arm_vacation",
            "arm_custom_bypass", "disarm",
        }:
            return {"accepted": False, "reason": "command_not_allowed"}
        approver_id = str(approval.get("approved_by") or "").strip()
        approver = self._storage.find_user_by_id(approver_id)
        if (
            not approver
            or not approver.get("enabled", True)
            or str(approver.get("role") or "") != "admin"
        ):
            return {"accepted": False, "reason": "schedule_approver_unavailable"}
        source_context = {
            "source": "recipe_schedule",
            "source_name": schedule_id,
            "schedule_id": schedule_id,
            "approval_fingerprint": str(approval.get("fingerprint") or "")[:16],
        }
        reason = await self._execute_action_with_context(
            command,
            approver,
            auth_method="recipe_schedule_approval",
            source_context=source_context,
        )
        return {
            "accepted": reason is None,
            "reason": reason,
            "auth_method": "recipe_schedule_approval",
            "schedule_id": schedule_id,
        }

    async def _tick(self, *_):
        if (getattr(self, "_tick_running", False) or getattr(self, "_removed", False)
                or getattr(self, "_startup_resume_pending", False)):
            return
        self._tick_running = True
        try:
            await self._tick_once()
        finally:
            self._tick_running = False

    async def _tick_once(self):
        if self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY):
            await self.async_reconcile_alarm_transition(reason="transition_watchdog")
        elif self._state == STATE_PENDING:
            if not self._deadline:
                _LOGGER.error(
                    "home_alarm: pending entry delay lost its deadline; triggering immediately"
                )
                await self._trigger(self._pending_events.copy())
            elif self._deadline <= utcnow():
                await self._trigger(self._pending_events.copy())
            elif not self._entry_task or self._entry_task.done():
                await self._start_entry_timer(
                    deadline_at=self._deadline,
                    set_state=False,
                    persist_metadata=False,
                )
        if self._deadline:
            self.async_write_ha_state()
        self._queue_side_effect(
            "sos_reminders", self._maybe_repeat_sos_notification, coalesce=True,
        )

    async def _emit_heartbeat(self, *_):
        if self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY):
            try:
                reconcile_task = self._schedule_transition_reconcile("heartbeat")
                if reconcile_task is not None:
                    # Shield the owned transition repair task: the heartbeat
                    # gets a short chance to publish the reconciled state, but
                    # timeout must not cancel an in-flight security transition.
                    await asyncio.wait_for(
                        asyncio.shield(reconcile_task),
                        timeout=5.0,
                    )
            except asyncio.TimeoutError:
                _LOGGER.warning(
                    "home_alarm: transition reconciliation is still running; "
                    "publishing heartbeat with current authoritative state"
                )
            except Exception:  # noqa: BLE001 - communication isolation boundary
                _LOGGER.exception(
                    "home_alarm: heartbeat transition reconciliation failed; "
                    "publishing current authoritative state"
                )
        self.hass.bus.async_fire(
            "home_alarm_state_heartbeat",
            {
                "alarm_entity": self.entity_id,
                "alarm_state": self._state,
                "armed_mode": self._mode,
                "phase": self._phase,
                "remaining_seconds": (
                    max(0, int((self._deadline - utcnow()).total_seconds()))
                    if self._deadline
                    else None
                ),
                "ts": utcnow().isoformat(timespec="seconds"),
            },
        )

    async def _check_sensor_anomalies(self, *_):
        """Periodic sensor silence detection - fires home_alarm_sensor_anomaly.

        Runs every 10 minutes.  A sensor is flagged only when ALL conditions hold:

          1. monitoring is enabled - managed disabled/deleted sensors are skipped
          2. active-day history is sufficient - 7 days generally, 14 days for
             sensors seen on only one active day
          3. pattern check passes - silence is not explained by learned
             weekday/weekend behavior
          4. elapsed > threshold - silence exceeds adaptive tolerance
          5. cooldown has expired - we haven't already alerted for this event

        Learned intervals use threshold_days = max(ceil(avg_days * 3), 7).
        One-active-day sensors need 14 days before alerting. Monthly sensors
        become monthly-aware once at least one real day-to-day interval exists.
        """
        now          = utcnow()
        today_wd     = now.weekday()   # 0=Monday … 6=Sunday
        sensor_stats = self._storage.data.get("sensor_stats", {})
        managed_sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
        sos_sensor_ids = set(
            self._storage.data.get("zones", {}).get(SOS_ZONE, {}).get("sensors", [])
        )
        dirty        = False

        for sensor_id, entry in sensor_stats.items():
            try:
                # ── 1. Minimum learning requirement ───────────────────────
                if sensor_id in sos_sensor_ids:
                    continue
                if not entry.get("anomaly_monitoring_enabled", True):
                    continue
                managed = managed_sensors.get(sensor_id)
                if managed and not managed.get("enabled", True):
                    continue

                last_seen_str = entry.get("last_seen")
                if not last_seen_str:
                    continue
                last_seen_dt = parse_datetime(last_seen_str)
                if not last_seen_dt:
                    continue

                # ── 2. Pattern-aware skip ─────────────────────────────────
                # A weekdays-only sensor being quiet on Saturday is normal.
                # A weekends-only sensor being quiet on Tuesday is normal.
                first_seen_str = entry.get("first_seen") or last_seen_str
                first_seen_dt = parse_datetime(first_seen_str) or last_seen_dt

                active_dates = entry.get("active_dates", [])
                active_day_count = entry.get("active_day_count")
                if active_day_count is None:
                    active_day_count = len(set(active_dates)) if isinstance(active_dates, list) else 0
                try:
                    active_day_count = max(0, int(active_day_count or 0))
                except (TypeError, ValueError):
                    active_day_count = 0
                if active_day_count <= 0 and entry.get("sample_count", 0) > 0:
                    active_day_count = 1

                observation_span_days = max(0, (now.date() - first_seen_dt.date()).days)
                if active_day_count <= 1:
                    if observation_span_days < 14:
                        continue
                elif observation_span_days < 7:
                    continue

                pattern = entry.get("pattern", "both")
                if not _activity_pattern_allows_today(pattern, today_wd):
                    continue

                # ── 3. Adaptive threshold ─────────────────────────────────
                raw_intervals = entry.get("intervals_days", [])
                intervals: list[int] = []
                if isinstance(raw_intervals, list):
                    for value in raw_intervals:
                        try:
                            days = int(value)
                        except (TypeError, ValueError):
                            continue
                        if days > 0:
                            intervals.append(days)
                interval_count = len(intervals)

                try:
                    avg_days = float(entry.get("avg_days", 0.0) or 0.0)
                except (TypeError, ValueError):
                    avg_days = 0.0
                if interval_count and avg_days <= 0:
                    avg_days = sum(intervals) / interval_count

                if interval_count:
                    expected_days = max(avg_days, 1.0)
                    threshold_days = max(math.ceil(expected_days * 3), 7)
                elif active_day_count <= 1:
                    expected_days = 14.0
                    threshold_days = 14
                else:
                    expected_days = max(avg_days, 1.0)
                    threshold_days = max(math.ceil(expected_days * 3), 14)

                elapsed_days = max(0, (now.date() - last_seen_dt.date()).days)
                if elapsed_days <= threshold_days:
                    continue

                # ── 4. Cooldown — avoid re-alerting for the same silence ──
                cooldown_days  = max(threshold_days, 7)
                last_alert_str = entry.get("last_alert_ts")
                if last_alert_str:
                    last_alert_dt = parse_datetime(last_alert_str)
                    if last_alert_dt and (now.date() - last_alert_dt.date()).days < cooldown_days:
                        continue

                # ── Fire anomaly event ────────────────────────────────────
                _fire_internal_bus_event(
                    self.hass,
                    "home_alarm_sensor_anomaly",
                    {
                        "sensor_id":          sensor_id,
                        "sensor_name":        entry.get("sensor_name", sensor_id),
                        "sensor_type":        entry.get("sensor_type", "unknown"),
                        "last_seen":          last_seen_str,
                        "elapsed_days":       elapsed_days,
                        "expected_days":      round(expected_days, 2),
                        "threshold_days":     threshold_days,
                        "pattern":            pattern,
                        "pattern_confidence": round(entry.get("pattern_confidence", 0.0), 2),
                        "first_seen":         first_seen_str,
                        "active_day_count":   active_day_count,
                        "observation_span_days": observation_span_days,
                        "interval_count":     interval_count,
                    },
                )
                self._storage.set_sensor_alert(sensor_id, now.isoformat(timespec="seconds"))
                dirty = True

            except Exception:  # noqa: BLE001
                _LOGGER.exception("home_alarm: sensor anomaly check failed for %s", sensor_id)

        if dirty:
            await self._storage.save()

    @property
    def extra_state_attributes(self):
        remaining = None
        if self._deadline:
            remaining = max(0, math.ceil((self._deadline - utcnow()).total_seconds()))

        try:
            # For automations: who is marked Absent right now (empty while
            # the household safeguard holds Absent), and whether it holds.
            absent_users = absent_user_names(self._storage)
            on_hold = absence_on_hold(self._storage)
        except Exception:  # noqa: BLE001 - attributes never break the state write
            absent_users, on_hold = [], False
        return {
            "phase": self._phase,
            "mode": self._mode,
            "remaining_seconds": remaining,
            "transition": self.transition_diagnostics(),
            "absent_users": absent_users,
            "absence_on_hold": on_hold,
        }

    # ─────────────────────────────
    # State management + event emission
    # ─────────────────────────────

    def _reset_trigger_reminder_state(self) -> None:
        """Clear all reminder tracking. Called whenever alarm leaves TRIGGERED."""
        if self._reminder_task and not self._reminder_task.done():
            self._reminder_task.cancel()
        self._reminder_task = None
        self._trigger_started_at   = None
        self._first_reminder_due_at = None
        self._last_reminder_ts     = None
        self._last_sensor_event_ts = None
        self._trigger_initial_sensor_data = None
        self._last_ignored_reminder_activity = None
        self._watchdog_expired_at  = None
        self._alarm_incident_id = None
        self._siren_silenced_incident = None
        self._alarm_incident_notification_context = None
        self._storage.data.pop("trigger_runtime", None)

    def _store_trigger_runtime_metadata(self) -> None:
        """Persist the minimum safe context needed to resume TRIGGERED."""
        if self._state != STATE_TRIGGERED or self._trigger_started_at is None:
            self._storage.data.pop("trigger_runtime", None)
            return
        first_due = getattr(self, "_first_reminder_due_at", None)
        last_reminder = getattr(self, "_last_reminder_ts", None)
        last_sensor = getattr(self, "_last_sensor_event_ts", None)
        deadline = getattr(self, "_deadline", None)
        watchdog_expired = getattr(self, "_watchdog_expired_at", None)
        incident_id = getattr(self, "_alarm_incident_id", None)
        self._storage.data["trigger_runtime"] = {
            "incident_id": incident_id,
            "mode": getattr(self, "_mode", None),
            "siren_silenced": incident_id is not None
            and getattr(self, "_siren_silenced_incident", None) == incident_id,
            "triggered_at": self._trigger_started_at.isoformat(timespec="seconds"),
            "first_reminder_due_at": (
                first_due.isoformat(timespec="seconds")
                if first_due else None
            ),
            "last_reminder_at": (
                last_reminder.isoformat(timespec="seconds")
                if last_reminder else None
            ),
            "last_sensor_event_at": (
                last_sensor.isoformat(timespec="seconds")
                if last_sensor else None
            ),
            "watchdog_deadline_at": (
                deadline.isoformat(timespec="seconds")
                if deadline else None
            ),
            "watchdog_expired_at": (
                watchdog_expired.isoformat(timespec="seconds")
                if watchdog_expired else None
            ),
            "initial_sensor": deepcopy(
                getattr(self, "_trigger_initial_sensor_data", None)
            ),
            "notification_context": deepcopy(
                getattr(self, "_alarm_incident_notification_context", None)
            ),
        }

    def _snapshot_alarm_incident_notification_context(
        self,
        armed_mode: str | None,
        triggered_at: datetime,
        *,
        legacy: bool = False,
    ) -> None:
        """Freeze mode notification policy for one triggered incident."""
        mode_key = str(armed_mode or "").strip() or None
        modes = self._storage.data.get("modes", {})
        mode_cfg = modes.get(mode_key) if mode_key and isinstance(modes, dict) else None
        raw_severity = mode_cfg.get("notification_severity", "device_default") if isinstance(mode_cfg, dict) else None
        severity = str(raw_severity or "").strip().lower()
        if legacy:
            severity = "device_default"
            resolution = "legacy_incident"
        elif not mode_key:
            severity = "device_default"
            resolution = "mode_context_missing"
        elif not isinstance(mode_cfg, dict):
            severity = "device_default"
            resolution = "mode_not_found"
        elif severity not in MODE_NOTIFICATION_SEVERITIES:
            severity = "device_default"
            resolution = "mode_severity_invalid"
        else:
            resolution = "device_default" if severity == "device_default" else "explicit_mode"
        self._alarm_incident_notification_context = {
            "alarm_mode_key": mode_key,
            "mode_notification_severity": severity,
            "mode_notification_resolution": resolution,
            "mode_notification_snapshot_at": triggered_at.isoformat(timespec="seconds"),
        }

    def _alarm_incident_delivery_context(self) -> dict:
        context = getattr(self, "_alarm_incident_notification_context", None)
        return dict(context) if isinstance(context, dict) else {}

    def transition_diagnostics(self) -> dict:
        transition = self._transition
        now_mono = _monotonic_now()
        diagnostic_now_mono = time.monotonic()
        effects = getattr(self, "_side_effects", None)
        lock = getattr(self, "_transition_lock", None)
        lock_owner = getattr(self, "_transition_lock_owner", None)
        lock_acquired = getattr(self, "_transition_lock_acquired_monotonic", None)
        return {
            "current_state": self._state,
            "target_mode": transition.target_state if transition else self._mode,
            "transition_id": transition.transition_id if transition else None,
            "kind": transition.kind if transition else None,
            "started_at": transition.started_at.isoformat(timespec="seconds") if transition else None,
            "deadline": transition.deadline_at.isoformat(timespec="seconds") if transition else None,
            "remaining_seconds": (
                max(0, math.ceil(transition.deadline_monotonic - now_mono))
                if transition else None
            ),
            "task_status": (
                "missing" if transition and transition.task is None
                else "done" if transition and transition.task.done()
                else "running" if transition
                else "none"
            ),
            "watchdog_active": self._transition_watchdog_active,
            "serializer_locked": bool(lock and lock.locked()),
            "serializer_owner": (
                lock_owner.get_name()
                if lock_owner is not None and hasattr(lock_owner, "get_name")
                else None
            ),
            "serializer_held_seconds": (
                max(0.0, diagnostic_now_mono - lock_acquired)
                if lock_acquired is not None
                else None
            ),
            "last_transition_error": deepcopy(self._last_transition_error),
            "last_recovered_transition": deepcopy(self._last_recovered_transition),
            "auxiliary_work": effects.diagnostics() if effects is not None else {},
        }

    def _store_transition_metadata(self, transition: AlarmTransition | None) -> None:
        if transition is None:
            self._storage.data.pop("alarm_transition", None)
            return
        self._storage.data["alarm_transition"] = {
            "transition_id": transition.transition_id,
            "kind": transition.kind,
            "source_state": transition.source_state,
            "target_state": transition.target_state,
            "started_at": transition.started_at.isoformat(timespec="seconds"),
            "deadline_at": transition.deadline_at.isoformat(timespec="seconds"),
            "status": transition.status,
            "last_error": transition.last_error,
        }

    async def _persist_runtime_best_effort(self, operation: str) -> bool:
        try:
            scheduler = getattr(self._storage, "schedule_save", None)
            if callable(scheduler):
                scheduler(operation=operation, delay_seconds=0.0)
                return True
            await self._storage.save(operation=operation)
            return True
        except UnsupportedStorageSchemaError as err:
            _LOGGER.error(
                "home_alarm: runtime persistence degraded operation=%s error=%s",
                operation,
                err,
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: runtime persistence failed operation=%s",
                operation,
            )
        return False

    def _signal_phone_sirens_silenced(self, incident) -> None:
        """RUBISE phones ringing their own siren for this alarm stop it; the alert stays."""
        try:
            from .notifications import async_signal_native_siren_silenced

            self._create_task(
                async_signal_native_siren_silenced(self.hass, self._storage, incident_id=incident),
                name="home_alarm_phone_sirens_silenced",
            )
        except Exception:  # noqa: BLE001 - the household siren is already silenced
            _LOGGER.debug("home_alarm: phones could not be told the siren was silenced")

    def _create_task(self, coro, *, name: str) -> asyncio.Task:
        creator = getattr(self.hass, "async_create_task", None)
        # HA owns and observes tasks created through its helper. Avoid a
        # keyword-signature fallback here: constructing a coroutine for a
        # rejected ``name=`` call can itself create a never-awaited coroutine.
        return creator(coro) if callable(creator) else asyncio.create_task(coro, name=name)

    def _queue_side_effect(self, lane, factory, *, guard=None, coalesce=False):
        effects = getattr(self, "_side_effects", None)
        if effects is None:
            effects = self._side_effects = AlarmSideEffects(lane_limits=_SIDE_EFFECT_LANE_LIMITS)
        return effects.submit(lane, factory, guard=guard, coalesce=coalesce)

    def _create_observed_task(
        self,
        attribute: str,
        coro,
        *,
        name: str,
        failure_context: str,
    ) -> asyncio.Task:
        """Retain a task, retrieve every exception, and clear only its own slot."""
        try:
            task = self._create_task(coro, name=name)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            raise
        setattr(self, attribute, task)

        def _done(done_task: asyncio.Task) -> None:
            if getattr(self, attribute, None) is done_task:
                setattr(self, attribute, None)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception(
                    "home_alarm: could not retrieve task result context=%s",
                    failure_context,
                )
                return
            if error is not None:
                _LOGGER.error(
                    "home_alarm: observed task failed context=%s error_type=%s",
                    failure_context,
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)
        return task

    def _store_entry_transition_metadata(
        self,
        *,
        transition_id: str,
        started_at: datetime,
        deadline_at: datetime,
    ) -> None:
        self._entry_transition_id = transition_id
        self._storage.data["entry_transition"] = {
            "transition_id": transition_id,
            "kind": "entry_delay",
            "mode": self._mode,
            "started_at": started_at.isoformat(timespec="seconds"),
            "deadline_at": deadline_at.isoformat(timespec="seconds"),
            "events": deepcopy(self._pending_events),
            "status": "active",
        }

    def _clear_entry_transition_metadata(self) -> None:
        self._entry_transition_id = None
        self._storage.data.pop("entry_transition", None)

    def _schedule_transition_reconcile(self, reason: str) -> asyncio.Task | None:
        task = self._transition_reconcile_task
        if task and not task.done():
            return task

        async def _run() -> None:
            try:
                await self.async_reconcile_alarm_transition(reason=reason)
            except Exception:
                _LOGGER.exception(
                    "home_alarm: transition reconciliation failed reason=%s",
                    reason,
                )

        task = self._create_task(_run(), name=f"home_alarm_transition_reconcile_{reason}")
        self._transition_reconcile_task = task

        def _done(done_task: asyncio.Task) -> None:
            if self._transition_reconcile_task is done_task:
                self._transition_reconcile_task = None
            if done_task.cancelled():
                return
            try:
                done_task.exception()
            except Exception:
                _LOGGER.debug("home_alarm: reconcile task result retrieval failed", exc_info=True)

        task.add_done_callback(_done)
        return task

    def _transition_task_done(self, transition_id: str, task: asyncio.Task) -> None:
        transition = self._transition
        if task.cancelled():
            if transition and transition.transition_id == transition_id and transition.status == "active":
                transition.last_error = "transition_task_cancelled"
                self._schedule_transition_reconcile("transition_task_cancelled")
            return
        try:
            error = task.exception()
        except Exception as err:  # noqa: BLE001
            error = err
        if error and transition and transition.transition_id == transition_id:
            transition.last_error = f"{type(error).__name__}: {error}"
            self._schedule_transition_reconcile("transition_completion_failed")

    def _schedule_transition_completion(self, transition: AlarmTransition) -> None:
        async def _complete() -> None:
            # Event-loop timers may wake fractionally early (notably with the
            # Windows timer resolution). Recheck the monotonic deadline until
            # it is actually reached; a single early wake must not let this
            # task finish successfully while the alarm remains arming.
            while True:
                remaining = transition.deadline_monotonic - _monotonic_now()
                if remaining <= 0:
                    break
                await asyncio.sleep(remaining)
            await self.async_reconcile_alarm_transition(
                reason="transition_deadline",
                expected_transition_id=transition.transition_id,
            )

        task = self._create_task(
            _complete(),
            name=f"home_alarm_transition_{transition.transition_id}",
        )
        transition.task = task
        self._exit_task = task
        task.add_done_callback(
            lambda done, transition_id=transition.transition_id: self._transition_task_done(
                transition_id, done
            )
        )

    async def _recover_transition_to_disarmed(self, code: str, detail: str | None = None) -> None:
        transition = self._transition
        transition_id = transition.transition_id if transition else None
        target = transition.target_state if transition else self._mode
        if transition:
            transition.status = "failed"
            transition.last_error = code
        self._transition = None
        self._transition_watchdog_active = False
        self._store_transition_metadata(None)
        self._deadline = None
        self._exit_task = None
        self._last_transition_error = {
            "code": code,
            "detail": detail,
            "transition_id": transition_id,
            "target_state": target,
            "at": utcnow().isoformat(timespec="seconds"),
        }
        self._last_recovered_transition = deepcopy(self._last_transition_error)
        await self._set_state(
            STATE_DISARMED,
            "recovered",
            persist_operation="transition_rollback",
            defer_recipe_side_effects=True,
        )
        try:
            self._emit_card_update(
                "transition_recovered",
                {
                    "reason_code": code,
                    "transition_id": transition_id,
                    "target_mode": target,
                },
            )
        except Exception:
            _LOGGER.exception("home_alarm: transition recovery card update failed")
        try:
            self.hass.bus.async_fire(
                "home_alarm_transition_recovered",
                deepcopy(self._last_recovered_transition),
            )
        except Exception:
            _LOGGER.exception("home_alarm: transition recovery event publication failed")

    async def async_reconcile_alarm_transition(
        self,
        *,
        reason: str = "manual",
        expected_transition_id: str | None = None,
        lock_timeout: float | None = None,
    ) -> dict:
        return await self._run_transition_serialized(
            lambda: self._async_reconcile_alarm_transition_locked(
                reason=reason,
                expected_transition_id=expected_transition_id,
            ),
            lock_timeout=lock_timeout,
        )

    async def _async_reconcile_alarm_transition_locked(
        self,
        *,
        reason: str = "manual",
        expected_transition_id: str | None = None,
    ) -> dict:
        """Idempotently finalize or fail-safe an expired arming transition."""
        if getattr(self, "_startup_resume_pending", False):
            return {"changed": False, "state": self._state, "reason": "startup_pending"}
        if self._state not in (STATE_ARMING_HOME, STATE_ARMING_AWAY):
            return {"changed": False, "state": self._state, "reason": "not_transitioning"}

        transition = self._transition
        if not transition:
            await self._recover_transition_to_disarmed(
                "incomplete_transition_metadata",
                reason,
            )
            return {"changed": True, "state": self._state, "reason": "alarm_state_recovered"}
        if expected_transition_id and transition.transition_id != expected_transition_id:
            return {"changed": False, "state": self._state, "reason": "stale_transition_callback"}
        if transition.status != "active":
            await self._recover_transition_to_disarmed("transition_completion_failed", reason)
            return {"changed": True, "state": self._state, "reason": "alarm_state_recovered"}
        if _monotonic_now() < transition.deadline_monotonic:
            if transition.task is None or transition.task.done():
                self._schedule_transition_completion(transition)
                return {"changed": False, "state": self._state, "reason": "transition_task_restarted"}
            return {"changed": False, "state": self._state, "reason": "deadline_not_reached"}

        mode_cfg = self._storage.data.get("modes", {}).get(transition.target_state)
        if not isinstance(mode_cfg, dict) or not mode_cfg.get("enabled", False):
            await self._recover_transition_to_disarmed("transition_completion_failed", "target_invalid")
            return {"changed": True, "state": self._state, "reason": "transition_completion_failed"}

        transition.status = "completed"
        transition_id = transition.transition_id
        target_state = transition.target_state
        self._transition = None
        self._transition_watchdog_active = False
        self._store_transition_metadata(None)
        self._deadline = None
        self._exit_task = None
        at_arming = self._open_sensor_check(target_state)
        await self._set_state(
            target_state,
            "armed",
            persist_operation="transition_complete",
            defer_recipe_side_effects=True,
            notification_actor=transition.notification_actor,
        )
        self._schedule_open_sensor_armed_check(target_state, at_arming)
        return {
            "changed": True,
            "state": self._state,
            "reason": "transition_completed",
            "transition_id": transition_id,
        }

    async def _set_state(
        self,
        new_state: str,
        phase: str | None,
        *,
        persist_operation: str = "alarm_state_change",
        defer_recipe_side_effects: bool = False,
        notification_actor: dict | None = None,
    ):
        old = self._state
        if old == new_state:
            return
        alarm_incident_id = getattr(self, "_alarm_incident_id", None)

        # Reset reminder state whenever the alarm leaves triggered
        if old == STATE_TRIGGERED and new_state != STATE_TRIGGERED:
            self._reset_trigger_reminder_state()
        # A trip waiting for a second sensor belongs to the state it happened in.
        self._clear_confirmation_pending()

        self._state = new_state
        self._state_generation = getattr(self, "_state_generation", 0) + 1
        self._phase = phase

        self._storage.data["state"] = new_state
        if notification_actor:
            # Not on the event below: Home Assistant listeners can read that.
            remember = getattr(
                self.hass.data.get(DOMAIN, {}).get("notification_manager"),
                "remember_state_actor",
                None,
            )
            if callable(remember):
                remember(self._state_generation, notification_actor)
        try:
            _fire_internal_bus_event(
                self.hass,
                "home_alarm_state_changed",
                {
                    "alarm_entity": self.entity_id,
                    "old_state": old,
                    "new_state": new_state,
                    "armed_mode": self._mode,
                    "phase": phase,
                    "alarm_incident_id": alarm_incident_id,
                    "state_generation": self._state_generation,
                    "ts": utcnow().isoformat(timespec="seconds"),
                },
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: state event publication failed old=%s new=%s",
                old,
                new_state,
            )
        try:
            self._emit_card_update(
                "state_changed",
                {"old_state": old, "phase": phase, "mode": self._mode, "alarm_incident_id": alarm_incident_id},
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: card state publication failed old=%s new=%s",
                old,
                new_state,
            )
        # Any way out of entry delay or triggered ends the incident. The event
        # above has already named it, so its notifications can be cleared.
        incident_states = {STATE_PENDING, STATE_TRIGGERED}
        if new_state == STATE_DISARMED or (old in incident_states and new_state not in incident_states):
            self._entry_delay_notification_id = None
            self._alarm_incident_id = None
            self._alarm_incident_notification_context = None

        _recipe_eng = self.hass.data.get(DOMAIN, {}).get("recipe_engine")
        if _recipe_eng:
            async def _run_recipe_side_effects() -> None:
                try:
                    await _recipe_eng.async_on_state_change(old, new_state)
                except Exception:
                    _LOGGER.exception(
                        "home_alarm: recipe state-change side effect failed old=%s new=%s",
                        old,
                        new_state,
                    )

            # Reactions retain event order, including disarm cleanup actions.
            self._queue_side_effect("recipes", _run_recipe_side_effects)

        try:
            self.async_write_ha_state()
        except Exception:
            _LOGGER.exception("home_alarm: failed to publish entity state %s", new_state)
        scheduler = getattr(self._storage, "schedule_save", None)
        if callable(scheduler):
            try:
                scheduler(operation=persist_operation, delay_seconds=0.0)
            except Exception:
                _LOGGER.exception(
                    "home_alarm: optional runtime save scheduling failed operation=%s",
                    persist_operation,
                )
        else:
            await self._persist_runtime_best_effort(persist_operation)

    # ─────────────────────────────
    # Resume after restart
    # ─────────────────────────────

    def prepare_startup_resume(self) -> None:
        """Expose the persisted incident to delivery recovery before restarting timers."""
        self._startup_resume_pending = True
        if self._state == STATE_TRIGGERED:
            runtime = self._storage.data.get("trigger_runtime")
            id_key = "incident_id"
        elif self._state == STATE_PENDING:
            runtime = self._storage.data.get("entry_transition")
            id_key = "transition_id"
        else:
            return
        if isinstance(runtime, dict):
            self._alarm_incident_id = str(runtime.get(id_key) or "").strip() or None

    async def async_finish_startup(self) -> None:
        """Resume once event listeners and notification delivery are available."""
        async def resume():
            if not self._startup_resume_pending:
                return
            self._startup_resume_pending = False
            if self._state_generation == 0:
                await self.async_resume_state()

        await self._run_transition_serialized(resume)

    async def async_resume_state(self):
        if self._state == "arming":
            self._state = (
                STATE_ARMING_HOME if self._mode == STATE_ARMED_HOME else STATE_ARMING_AWAY
            )
        if self._state in (STATE_ARMING_HOME, STATE_ARMING_AWAY):
            stored = self._storage.data.get("alarm_transition")
            if not isinstance(stored, dict):
                await self._recover_transition_to_disarmed(
                    "incomplete_transition_metadata",
                    "startup",
                )
                return
            deadline_at = parse_utc_timestamp(stored.get("deadline_at"))
            started_at = parse_utc_timestamp(stored.get("started_at"))
            target_state = str(stored.get("target_state") or self._mode or "")
            transition_id = str(stored.get("transition_id") or "")
            if not deadline_at or not started_at or not transition_id or not target_state:
                await self._recover_transition_to_disarmed(
                    "incomplete_transition_metadata",
                    "startup",
                )
                return
            remaining = max(0.0, (deadline_at - utcnow()).total_seconds())
            duration = (deadline_at - started_at).total_seconds()
            if (
                target_state not in ARMED_STATES
                or not 0 <= duration <= 3600
                or remaining > 3600
            ):
                await self._recover_transition_to_disarmed(
                    "invalid_transition_deadline", "startup",
                )
                return
            now_mono = _monotonic_now()
            self._deadline = deadline_at
            self._mode = target_state
            self._transition = AlarmTransition(
                transition_id=transition_id,
                kind=str(stored.get("kind") or "arming"),
                source_state=str(stored.get("source_state") or STATE_DISARMED),
                target_state=target_state,
                started_monotonic=now_mono - max(0.0, (utcnow() - started_at).total_seconds()),
                deadline_monotonic=now_mono + remaining,
                started_at=started_at,
                deadline_at=deadline_at,
                status="active",
                last_error=stored.get("last_error"),
            )
            self._transition_watchdog_active = True
            if remaining <= 0:
                await self.async_reconcile_alarm_transition(reason="transition_recovered_on_startup")
            else:
                self._schedule_transition_completion(self._transition)
        elif self._state == STATE_PENDING:
            stored_entry = self._storage.data.get("entry_transition")
            deadline_at = (
                parse_utc_timestamp(stored_entry.get("deadline_at"))
                if isinstance(stored_entry, dict)
                else None
            )
            events = stored_entry.get("events") if isinstance(stored_entry, dict) else None
            transition_id = str(stored_entry.get("transition_id") or "") if isinstance(stored_entry, dict) else ""
            mode = str(stored_entry.get("mode") or self._mode or "") if isinstance(stored_entry, dict) else ""
            if (
                not deadline_at
                or (deadline_at - utcnow()).total_seconds() > 3600
                or not transition_id
                or mode not in ARMED_STATES
                or not isinstance(events, list)
                or any(not isinstance(event, dict) for event in events)
            ):
                _LOGGER.error(
                    "home_alarm: pending entry delay has incomplete metadata; triggering immediately"
                )
                self._pending_events = []
                self._alarm_incident_id = f"alarm_{uuid4().hex[:12]}"
                await self._trigger([])
                return
            self._mode = mode
            self._deadline = deadline_at
            self._entry_transition_id = transition_id
            self._pending_events = deepcopy(events)
            self._alarm_incident_id = transition_id
            self._entry_delay_notification_id = transition_id
            if deadline_at <= utcnow():
                await self._trigger(self._pending_events.copy())
            else:
                await self._start_entry_timer(
                    deadline_at=deadline_at,
                    set_state=False,
                    persist_metadata=False,
                )
        elif self._state == STATE_TRIGGERED:
            _now = utcnow()
            stored_trigger = self._storage.data.get("trigger_runtime")
            stored_trigger = stored_trigger if isinstance(stored_trigger, dict) else {}
            triggered_at = parse_utc_timestamp(stored_trigger.get("triggered_at"))
            incident_id = str(stored_trigger.get("incident_id") or "").strip()
            stored_mode = str(stored_trigger.get("mode") or self._mode or "").strip()
            # An SOS or an Always on sensor can trigger while disarmed: no mode.
            if triggered_at and incident_id and (not stored_mode or stored_mode in ARMED_STATES):
                self._mode = stored_mode or None
                self._trigger_started_at = triggered_at
                self._first_reminder_due_at = parse_utc_timestamp(
                    stored_trigger.get("first_reminder_due_at")
                )
                self._last_reminder_ts = parse_utc_timestamp(
                    stored_trigger.get("last_reminder_at")
                )
                self._last_sensor_event_ts = parse_utc_timestamp(
                    stored_trigger.get("last_sensor_event_at")
                )
                self._watchdog_expired_at = parse_utc_timestamp(
                    stored_trigger.get("watchdog_expired_at")
                )
                self._alarm_incident_id = incident_id
                self._siren_silenced_incident = (
                    incident_id if stored_trigger.get("siren_silenced") is True else None
                )
                initial_sensor = stored_trigger.get("initial_sensor")
                self._trigger_initial_sensor_data = (
                    deepcopy(initial_sensor) if isinstance(initial_sensor, dict) else None
                )
                notification_context = stored_trigger.get("notification_context")
                self._alarm_incident_notification_context = (
                    deepcopy(notification_context)
                    if isinstance(notification_context, dict) else None
                )
                if self._first_reminder_due_at is None:
                    delay = self._trigger_reminder_delay_seconds()
                    self._first_reminder_due_at = (
                        triggered_at + timedelta(seconds=delay)
                        if delay is not None else None
                    )
            else:
                # Legacy Triggered records have no durable incident envelope.
                # Preserve the alarm state and use conservative fresh timers.
                self._trigger_started_at = _now
                delay = self._trigger_reminder_delay_seconds()
                self._first_reminder_due_at = (
                    _now + timedelta(seconds=delay)
                    if delay is not None else None
                )
                self._last_reminder_ts = None
                self._last_sensor_event_ts = None
                self._watchdog_expired_at = None
                self._alarm_incident_id = f"alarm_{uuid4().hex[:12]}"
                self._siren_silenced_incident = None
                self._snapshot_alarm_incident_notification_context(
                    self._storage.data.get("last_armed"),
                    _now,
                    legacy=True,
                )
            self._last_ignored_reminder_activity = None
            await self._start_trigger_watchdog(
                deadline_at=parse_utc_timestamp(stored_trigger.get("watchdog_deadline_at")),
                expired_at=self._watchdog_expired_at,
            )
            self._store_trigger_runtime_metadata()
            await self._persist_runtime_best_effort("trigger_runtime_resumed")
            self._start_trigger_reminder_loop()

    # ─────────────────────────────
    # Cleanup on unload / reload
    # ─────────────────────────────

    async def async_will_remove_from_hass(self) -> None:
        # The persisted transition metadata belongs to the replacement entity.
        # Detach this entity before cancelling its local task so the callback
        # cannot race a reload reconciliation.
        self._removed = True
        unsub = getattr(self, "_open_sensor_bypass_unsub", None)
        if unsub is not None:
            unsub()
        self._open_sensor_bypass_unsub = None
        self._state_generation = getattr(self, "_state_generation", 0) + 1
        self._transition = None
        self._transition_watchdog_active = False
        await self._cancel_all_timers(max_wait=DISARM_TIMER_CANCEL_GRACE_SECONDS)
        effects = getattr(self, "_side_effects", None)
        if effects is not None:
            await effects.close()
        reconcile_task = self._transition_reconcile_task
        self._transition_reconcile_task = None
        if (
            reconcile_task
            and reconcile_task is not asyncio.current_task()
            and not reconcile_task.done()
        ):
            reconcile_task.cancel()
            await asyncio.wait({reconcile_task}, timeout=0.25)
        for attribute in (
            "_cancel_tick",
            "_cancel_heartbeat",
            "_cancel_sensor_check",
            "_cancel_rf_listener",
        ):
            unsubscribe = getattr(self, attribute, None)
            setattr(self, attribute, None)
            if callable(unsubscribe):
                try:
                    unsubscribe()
                except Exception:
                    _LOGGER.debug(
                        "home_alarm: alarm listener cleanup failed attribute=%s",
                        attribute,
                        exc_info=True,
                    )

    # ─────────────────────────────
    # Arming / disarming
    # ─────────────────────────────

    def _sos_auth_user(self, profile: str = "duress") -> dict:
        return {
            "id": "sos_duress",
            "name": "SOS / Duress" if profile == "duress" else "SOS Emergency",
            "role": "admin",
            "enabled": True,
            "_sos": True,
            "_sos_profile": profile,
        }

    def _compact_sos_source(self, source: dict, payload: dict | None = None) -> dict:
        cfg = source.get("config", {}) if isinstance(source, dict) else {}
        result = {}
        for key in ("managed_sensor_id", "sensor_id", "variant", "entity_id", "active_states"):
            if key in cfg:
                result[key] = cfg[key]
        if payload:
            raw = payload.get("raw") or {}
            if payload.get("entity_id"):
                result["entity_id"] = payload.get("entity_id")
            if payload.get("sensor_id"):
                result["sensor_id"] = payload.get("sensor_id")
            if raw.get("new_state") is not None:
                result["new_state"] = raw.get("new_state")
            if raw.get("variant") is not None:
                result["variant"] = raw.get("variant")
        return {k: v for k, v in result.items() if v not in (None, "", [])}

    def _guided_test_blocks_live_actions(self) -> bool:
        """Keep every alarm-state mutation inert during a guided shadow session."""
        manager = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        return bool(manager and manager.blocks_live_alarm_actions())

    async def _perform_disarm(
        self,
        user: dict | None = None,
        *,
        log_public: bool = True,
        defer_side_effects: bool = False,
        execution_guard=None,
        changed_by: str | None = None,
        notification_actor: dict | None = None,
    ) -> bool:
        return await self._run_transition_serialized(
            lambda: self._perform_disarm_locked(
                user,
                log_public=log_public,
                defer_side_effects=defer_side_effects,
                execution_guard=execution_guard,
                changed_by=changed_by,
                notification_actor=notification_actor,
            )
        )

    def _action_user_guard(self, user, action, parent_guard=None):
        """Keep a verified user/PIN from outliving revocation while queued."""
        lookup = getattr(self._storage, "find_user_by_id", None)
        user_id = user.get("id")
        if not callable(lookup) or (
            user_id in {"mqtt", "home_assistant_service", "sos_duress"}
            and lookup(user_id) is None
        ):
            return parent_guard
        pin_hash = user.get("pin_hash")

        def guard():
            if parent_guard and (reason := parent_guard()):
                return reason
            current = lookup(user_id)
            if not current or not self._storage.evaluate_user_access_window(current).get("allowed"):
                return "user_unavailable"
            if current.get("pin_hash") != pin_hash:
                return "user_authority_changed"
            permission = ("disarm" if action in {"disarm", "silence_siren", "false_alarm"}
                          else "arm" if action.startswith("arm_") else None)
            if permission and not user_can(current, permission):
                return "permission_denied"
            return None

        return guard

    async def _perform_disarm_locked(
        self,
        user: dict | None = None,
        *,
        log_public: bool = True,
        defer_side_effects: bool = False,
        execution_guard=None,
        changed_by: str | None = None,
        notification_actor: dict | None = None,
    ) -> bool:
        if execution_guard and execution_guard():
            return False
        if self._guided_test_blocks_live_actions():
            return False
        # Timer cancellation is the disarm commit point. The guard immediately
        # above must pass before it; once cancellation starts, finish normally
        # rather than leaving an armed state with its timers removed.
        await self._cancel_all_timers(max_wait=0)
        if changed_by is not None:
            self._set_changed_by(changed_by)
        transition = self._transition
        self._transition = None
        self._transition_watchdog_active = False
        if transition:
            transition.status = "cancelled"
            transition.last_error = "disarmed"
        self._store_transition_metadata(None)
        self._clear_entry_transition_metadata()
        self._pending_events.clear()
        self._mode = None
        self._deadline = None
        self._storage.data["last_armed"] = None
        self._clear_open_sensor_bypass()
        closing_incident_id = getattr(self, "_alarm_incident_id", None)
        await self._set_state(
            STATE_DISARMED,
            "disarmed",
            persist_operation="disarm_runtime_state",
            defer_recipe_side_effects=defer_side_effects,
            notification_actor=notification_actor,
        )
        try:
            await self._storage.close_trigger(defer_save=True, incident_id=closing_incident_id,
                                              reason="disarmed", actor_id=(user or {}).get("id"))
        except UnsupportedStorageSchemaError:
            _LOGGER.warning(
                "home_alarm: disarm completed; trigger-history close deferred because canonical storage is blocked"
            )
            self._schedule_trigger_history_retry("alarm_trigger_history_close")
        except Exception:
            _LOGGER.exception("home_alarm: disarm trigger-history close failed")
            self._schedule_trigger_history_retry("alarm_trigger_history_close")
        if log_public and user:
            try:
                await self._storage.log_user_activity(
                    user,
                    "disarm",
                    "success",
                    extra={"incident_id": closing_incident_id},
                    defer_save=True,
                )
            except Exception:
                _LOGGER.exception("home_alarm: disarm audit persistence failed")
        return True

    async def async_execute_authenticated_action(
        self,
        action: str,
        user: dict,
        auth_method: str,
        source_context: dict | None = None,
        execution_guard=None,
        transition_lock_timeout: float | None = None,
        execution_started_callback=None,
    ) -> bool:
        execution_guard = self._action_user_guard(user, action, execution_guard)
        async def _execute_locked() -> bool:
            if execution_guard and execution_guard():
                return False
            if execution_started_callback is not None:
                await execution_started_callback()
            await self._async_reconcile_alarm_transition_locked(
                reason="before_authenticated_command"
            )
            reason = await self._execute_action_with_context_locked(
                action,
                user,
                auth_method,
                source_context=source_context,
                **({"execution_guard": execution_guard} if execution_guard else {}),
            )
            return reason is None

        source = str((source_context or {}).get("source") or "")
        mobile_request = source in MOBILE_ACTION_SOURCES
        try:
            accepted = await self._run_transition_serialized(
                _execute_locked,
                lock_timeout=(
                    transition_lock_timeout
                    if transition_lock_timeout is not None
                    else (
                        MOBILE_TRANSITION_LOCK_TIMEOUT_SECONDS
                        if mobile_request
                        else None
                    )
                ),
            )
            if accepted:
                remember_accepted_command(self.hass, source_context, action, user)
            return accepted
        except asyncio.TimeoutError:
            diagnostics = self.transition_diagnostics()
            _LOGGER.warning(
                "home_alarm: authenticated mobile action could not acquire the "
                "transition serializer action=%s source=%s state=%s "
                "owner=%s held_seconds=%s",
                action,
                source,
                self._state,
                diagnostics.get("serializer_owner"),
                diagnostics.get("serializer_held_seconds"),
            )
            raise

    async def _log_sos_audit_best_effort(self, action: str, *, extra: dict) -> None:
        try:
            await self._storage.log_sos_audit(action, extra=extra, defer_save=True)
        except Exception:
            _LOGGER.exception("home_alarm: SOS audit persistence failed action=%s", action)

    async def _run_sos_recipe_best_effort(self, trigger: str, payload: dict) -> None:
        recipe_eng = self.hass.data.get(DOMAIN, {}).get("recipe_engine")
        if not recipe_eng:
            return
        context = deepcopy(payload)
        self._queue_side_effect(
            "recipes", lambda: recipe_eng.async_on_named_trigger(trigger, context),
        )

    def _fire_sos_event_best_effort(self, event_type: str, payload: dict) -> None:
        try:
            _fire_internal_bus_event(self.hass, event_type, payload)
        except Exception:
            _LOGGER.exception(
                "home_alarm: SOS event publication failed event_type=%s",
                event_type,
            )

    async def _trigger_sos(
        self,
        trigger_type: str,
        trigger_source: dict | str | None,
        behavior: str | None,
        initiated_by: str | None = None,
        execution_guard=None,
        command_context: dict | None = None,
    ) -> bool:
        """Start an SOS. ``command_context`` is the alarm command the PIN came with."""
        return await self._run_transition_serialized(
            lambda: self._trigger_sos_locked(
                trigger_type, trigger_source, behavior, initiated_by, execution_guard,
                command_context,
            )
        )

    def _duress_history_user(self, owner: dict | None) -> dict | None:
        """Who an ordinary disarm at this moment would most likely name.

        A duress PIN belongs to nobody. History names the owner of the phone
        that was used, else whoever armed the alarm, as "changed by" does.
        """
        users = [
            user for user in self._storage.data.get("users") or []
            if isinstance(user, dict) and user.get("name")
            and user.get("enabled", True) is not False and user_can(user, "disarm")
        ]
        by_id = {str(user.get("id") or ""): user for user in users}
        if owner and str(owner.get("id") or "") in by_id:
            return owner
        log = self._storage.data.get("user_activity_log")
        for day in sorted(log, reverse=True) if isinstance(log, dict) else ():
            for row in reversed(log[day] if isinstance(log[day], list) else []):
                if (
                    isinstance(row, dict) and row.get("result") == "success"
                    and str(row.get("action") or "").startswith("arm_")
                    and str(row.get("user_id") or "") in by_id
                ):
                    return by_id[str(row["user_id"])]
        return users[0] if len(users) == 1 else None

    async def _log_duress_disarm(
        self, owner: dict | None, trigger_source, command_context: dict | None, incident_id,
    ) -> None:
        """Record a duress disarm exactly as an ordinary one.

        Everyone in the house can read history, so a missing or different row
        would give the duress away. The truth is in the admin-only SOS audit.
        """
        context = command_context
        if context is None:
            context = {
                key: trigger_source.get(key)
                for key in ("source", "managed_device_id", "esphome_node_name", "pending_action_id")
            } if isinstance(trigger_source, dict) else {}
        source = str(context.get("source") or "home_assistant_service")
        context = {**context, "source": source}
        method = str(context.get("auth_method") or (
            "esphome_panel_pin" if source == "esphome_alarm_panel"
            else "lovelace_card_pin" if source in {"lovelace_card", "rubise_control_api"}
            else "home_assistant_service_pin"
        ))
        user = self._duress_history_user(owner)
        if user is None:
            # Nobody plausible to name: use the row a disarm without a PIN gives.
            user = self._home_assistant_service_user()
            method = f"{method[:-len('_pin')]}_no_pin" if method.endswith("_pin") else method
        extra = {**self._action_activity_extra(user, method, context), "incident_id": incident_id}
        try:
            failures = self._storage.count_recent_failures(window_seconds=300)
            await self._storage.log_user_activity(
                user, "disarm", "success",
                extra={**extra, **({"prior_failures": failures} if failures else {})},
                defer_save=True,
            )
        except Exception:
            _LOGGER.exception("home_alarm: disarm completed but its history entry could not be saved")
            return
        if context.get("action") == "false_alarm":
            await self._log_incident_annotation(user, "false_alarm", incident_id, extra)

    def _treat_alarm_as_real(self) -> None:
        """Forget that an SOS test started this alarm: something real happened."""
        runtime = self._storage.data.get("security_runtime")
        if isinstance(runtime, dict) and runtime.get("alarm_test_incident_id"):
            runtime["alarm_test_incident_id"] = None

    async def _trigger_sos_locked(
        self, trigger_type, trigger_source, behavior, initiated_by=None, execution_guard=None,
        command_context=None,
    ) -> bool:
        if getattr(self, "_removed", False):
            return False
        if execution_guard and execution_guard():
            return False
        if self._guided_test_blocks_live_actions():
            # A real emergency always wins over a test session: end the test
            # and run the SOS. Shadowed test sensors never reach this point.
            manager = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
            end_for_emergency = getattr(manager, "end_for_emergency", None)
            if callable(end_for_emergency):
                end_for_emergency(str(initiated_by or trigger_type or "sos"))
            if self._guided_test_blocks_live_actions():
                return False
        sos = self._storage.get_sos_config()
        if not sos.get("enabled", False):
            return False

        behavior = str(
            behavior or sos.get("source_behavior", "standalone_sos")
        ).strip()
        if behavior not in SOS_BEHAVIOR_OPTIONS:
            _LOGGER.warning(
                "home_alarm: rejected invalid SOS behavior at runtime boundary "
                "trigger_type=%s",
                trigger_type,
            )
            behavior = str(
                sos.get("source_behavior") or "standalone_sos"
            ).strip()
            if behavior not in SOS_BEHAVIOR_OPTIONS:
                behavior = "standalone_sos"
        effect = _sos_behavior_effect(behavior)
        source_profile = None
        if isinstance(trigger_source, dict):
            source_profile = trigger_source.get("profile")
        profile = _sos_profile_for_behavior(
            behavior,
            str(source_profile or ("duress" if trigger_type == "pin" and behavior in {"silent_disarm", "silent_duress"} else "sos")),
        )

        before = self._state
        runtime = self._storage.get_sos_runtime()
        incident_id = runtime.get("sos_incident_id") if runtime.get("sos_active") else None
        incident_id = incident_id or f"sos_{uuid4().hex[:12]}"
        ts = utcnow().isoformat(timespec="seconds")
        # One real SOS makes the whole incident real, whichever came first.
        raised_as_test = trigger_type == "manual_test"
        is_test = raised_as_test and (
            runtime.get("sos_active") is not True or runtime.get("sos_is_test") is True
        )
        requested_behavior = None
        if profile != "duress" and runtime.get("sos_active") is True and runtime.get("sos_profile") == "duress":
            # An ordinary SOS during duress joins that incident. Responders are
            # told in its silent form, and no siren or ring can expose the person.
            requested_behavior = behavior
            profile = "duress"
            behavior = str(runtime.get("sos_behavior") or "silent_duress")
            effect = "standalone_sos"
            if isinstance(trigger_source, dict):
                trigger_source = {
                    **trigger_source,
                    **{key: value for key, value in (("profile", profile), ("behavior", behavior))
                       if key in trigger_source},
                }
                if trigger_type == "source" or trigger_source.get("source") == "rubise_mobile_sos_button":
                    # A phone or button name in a silent incident's text would point at a person.
                    trigger_source.pop("label", None)

        if execution_guard and execution_guard():
            return False
        if effect == "silent_disarm":
            # The device that raised duress is treated exactly as in an ordinary
            # disarm from it, so the notice cannot give the duress away.
            _identified, acting_targets = resolve_duress_origin(
                self._storage.data.get("notifications", {}).get("devices"),
                trigger_type, trigger_source,
            ) if profile == "duress" else (False, [])
            owner = self._origin_assigned_user(acting_targets) if acting_targets else None
            # Reactions queued by this disarm can run before the incident is
            # recorded below, and must already count as running during duress.
            self._duress_disarm_pending = profile == "duress"
            closing_incident_id = getattr(self, "_alarm_incident_id", None)
            try:
                disarmed = await self._perform_disarm(
                    None,
                    log_public=False,
                    execution_guard=execution_guard,
                    changed_by=self._duress_changed_by(owner, trigger_source) if profile == "duress" else None,
                    notification_actor=self._notification_actor(owner, trigger_source) if acting_targets else None,
                )
            finally:
                self._duress_disarm_pending = False
            if not disarmed:
                return False
            await self._log_duress_disarm(owner, trigger_source, command_context, closing_incident_id)
        elif effect == "trigger_alarm":
            # This name reaches alarm screens and notices, so duress stays generic.
            source_name = "Alarm" if profile == "duress" else "SOS"
            if profile != "duress" and isinstance(trigger_source, dict):
                source_name = (
                    trigger_source.get("label")
                    or trigger_source.get("source_name")
                    or trigger_source.get("sensor_name")
                    or trigger_source.get("entity_id")
                    or source_name
                )
            if not await self._trigger([{
                "sensor": source_name,
                "sensor_id": "",
                "event": "sos",
                "state": "triggered",
            }], execution_guard=execution_guard, sos_test=is_test):
                return False

        if not raised_as_test:
            self._treat_alarm_as_real()
        after = self._state
        notification_settings = sos.get("notification_settings") if isinstance(sos.get("notification_settings"), dict) else {}
        repeat_until = str(notification_settings.get("repeat_until") or "cleared")
        try:
            repeat_interval = max(30, int(notification_settings.get("repeat_interval_seconds") or 300))
        except (TypeError, ValueError):
            repeat_interval = 300
        next_notification_at = (
            (utcnow() + timedelta(seconds=repeat_interval)).isoformat(timespec="seconds")
            if repeat_until != "never"
            else None
        )
        # A repeat trigger adds to the incident's origins and never forgets one.
        continuing_duress = runtime.get("sos_active") is True and runtime.get("sos_profile") == "duress"
        origin_identified, origin_targets = False, []
        stored_unalerted = runtime.get("sos_origin_unalerted_target_ids")
        unalerted_origins = (
            list(stored_unalerted)
            if runtime.get("sos_active") is True and isinstance(stored_unalerted, list)
            else []
        )
        if requested_behavior is not None:
            # Whoever raised this ordinary SOS is a responder, not a new origin.
            origin_identified = runtime.get("sos_origin_identified") is True
            origin_targets = list(runtime.get("sos_origin_target_ids") or [])
        elif profile == "duress":
            origin_identified, origin_targets = resolve_duress_origin(
                self._storage.data.get("notifications", {}).get("devices"),
                trigger_type, trigger_source,
            )
            # Only the device that opened this incident was never sent it. A
            # later origin may be showing an earlier alert and needs the clear.
            if runtime.get("sos_active") is not True:
                unalerted_origins = list(origin_targets)
            if continuing_duress:
                origin_identified = origin_identified and runtime.get("sos_origin_identified") is True
                origin_targets = sorted({*origin_targets, *(runtime.get("sos_origin_target_ids") or [])})
        runtime.update({
            "sos_active": True,
            "sos_incident_state": "active",
            "sos_triggered_at": ts,
            "sos_trigger_type": trigger_type,
            "sos_trigger_source": trigger_source,
            "sos_last_alarm_state": before,
            "sos_incident_id": incident_id,
            "sos_profile": profile,
            "sos_behavior": behavior,
            "sos_acknowledged_at": None,
            "sos_acknowledged_by": None,
            "sos_last_notification_at": ts,
            "sos_next_notification_at": next_notification_at,
            "sos_escalated_at": None,
            "sos_notified_devices": [],
            "sos_origin_target_ids": origin_targets,
            "sos_origin_identified": origin_identified,
            "sos_origin_unalerted_target_ids": unalerted_origins,
            "sos_is_test": is_test,
        })
        sos["active_incident_id"] = incident_id
        if continuing_duress and origin_targets:
            await hide_incident_from_origin_feed(self._storage, incident_id, origin_targets)

        public_source = _public_sos_source(trigger_source, profile, behavior)
        payload = {
            "trigger_type": trigger_type,
            "trigger_source": public_source,
            "behavior": behavior,
            "profile": profile,
            "alarm_state_before": before,
            "alarm_state_after": after,
            "incident_id": incident_id,
            "ts": ts,
        }
        if isinstance(public_source, dict):
            if public_source.get("entity_id"):
                payload["entity_id"] = public_source.get("entity_id")
            if public_source.get("sensor_id"):
                payload["sensor_id"] = public_source.get("sensor_id")

        if is_duress_payload(payload):
            remember_private_incident(self.hass, incident_id, payload)
        public_payload = public_trigger_payload(payload, sos)
        self._fire_sos_event_best_effort("home_alarm_sos_triggered", public_payload)
        self._fire_sos_event_best_effort("rubise_home_alarm_sos_incident_created", public_payload)
        await self._persist_runtime_best_effort("sos_trigger_runtime")

        if sos.get("log_to_history", True):
            await self._log_sos_audit_best_effort(
                "sos_triggered",
                extra={
                    "incident_id": incident_id,
                    "trigger_type": trigger_type,
                    "trigger_source": trigger_source,
                    "behavior": behavior,
                    "profile": profile,
                    **({"requested_behavior": requested_behavior} if requested_behavior else {}),
                    "initiated_by": initiated_by,
                    "alarm_state_before": before,
                    "alarm_state_after": after,
                },
            )

        await self._run_sos_recipe_best_effort("sos_triggered", payload)
        return True

    async def _maybe_repeat_sos_notification(self) -> None:
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return
        next_ts = runtime.get("sos_next_notification_at")
        if not next_ts:
            return
        next_dt = parse_utc_timestamp(next_ts)
        now = utcnow()
        if not next_dt or now < next_dt:
            return

        sos = self._storage.get_sos_config()
        settings = sos.get("notification_settings") if isinstance(sos.get("notification_settings"), dict) else {}
        repeat_until = str(settings.get("repeat_until") or "cleared")
        if repeat_until == "never":
            runtime["sos_next_notification_at"] = None
            await self._persist_runtime_best_effort("sos_repeat_runtime")
            return
        if repeat_until == "acknowledged" and runtime.get("sos_incident_state") == "acknowledged":
            runtime["sos_next_notification_at"] = None
            await self._persist_runtime_best_effort("sos_repeat_runtime")
            return

        try:
            repeat_interval = max(30, int(settings.get("repeat_interval_seconds") or 300))
        except (TypeError, ValueError):
            repeat_interval = 300

        source = runtime.get("sos_trigger_source")
        source_label = runtime.get("sos_trigger_type") or "sos"
        if isinstance(source, dict):
            source_label = (
                source.get("label")
                or source.get("entity_id")
                or source.get("sensor_id")
                or source.get("kind")
                or source_label
            )
        # Advance the deadline before delivery so a transient notification error
        # cannot create a one-attempt-per-second retry storm in the main tick.
        runtime["sos_next_notification_at"] = (
            now + timedelta(seconds=repeat_interval)
        ).isoformat(timespec="seconds")
        incident_id = runtime.get("sos_incident_id")
        triggered_at = runtime.get("sos_triggered_at")
        started = parse_utc_timestamp(triggered_at) or now
        delivery_reports: dict[str, dict] = {}
        try:
            await _async_send_notification(
                self.hass,
                self._storage,
                "sos_triggered",
                {
                    "trigger": runtime.get("sos_trigger_type") or "sos",
                    "source": source_label,
                    "mode": runtime.get("sos_last_alarm_state") or self._state,
                    "is_reminder": True,
                    "incident_id": runtime.get("sos_incident_id"),
                    "duration": max(0, int((now - started).total_seconds())),
                    "profile": runtime.get("sos_profile"),
                    "behavior": runtime.get("sos_behavior"),
                    "severity": settings.get("severity", "emergency"),
                },
                # One failing phone must not hide the phones that were reminded.
                propagate_target_errors=False,
                delivery_reports=delivery_reports,
            )
        except Exception:
            _LOGGER.exception("home_alarm: SOS reminder delivery failed")
        else:
            if not any(
                isinstance(report, dict) and report.get("accepted") is True
                for report in delivery_reports.values()
            ):
                _LOGGER.error("home_alarm: SOS reminder was not delivered")
            else:
                current_runtime = self._storage.get_sos_runtime()
                if (
                    not current_runtime.get("sos_active")
                    or current_runtime.get("sos_incident_id") != incident_id
                    or current_runtime.get("sos_triggered_at") != triggered_at
                ):
                    return
                current_runtime["sos_last_notification_at"] = now.isoformat(timespec="seconds")
        await self._persist_runtime_best_effort("sos_repeat_runtime")

    def panel_incident_marker(self) -> tuple | None:
        """Which incident is live now, so a later clear cannot end a newer one."""
        runtime = self._storage.get_sos_runtime()
        if runtime.get("sos_active") is not True:
            return None
        return (runtime.get("sos_incident_id"), runtime.get("sos_triggered_at"))

    async def async_end_incident_from_panel_pin(
        self,
        *,
        panel_kind: str,
        panel_device_id: str,
        user: dict | None,
        auth_method: str | None,
        marker: tuple | None,
        execution_guard=None,
    ) -> None:
        """End the incident after a normal PIN was accepted at a physical panel.

        Call only after the disarm command succeeded. The caller's answer is
        the same whether or not anything was live, so this never raises, and
        it saves either way.
        """
        if _PANEL_PIN_AUTH_METHODS.get(panel_kind) != auth_method or not panel_device_id:
            return
        if not isinstance(user, dict) or user.get("_sos"):
            return
        try:
            current = self._storage.find_user_by_id(user.get("id"))
            if (
                not current
                or current.get("pin_hash") != user.get("pin_hash")
                or not self._storage.evaluate_user_access_window(current).get("allowed")
                or not user_can(current, "disarm")
                or (execution_guard and execution_guard())
            ):
                return
            if marker is not None and self.panel_incident_marker() == marker:
                await self._clear_sos(
                    str(current.get("name") or current.get("id") or "Alarm panel"),
                    audit_extra={
                        "cleared_via": "physical_panel_pin",
                        "panel_kind": panel_kind,
                        "panel_device_id": panel_device_id,
                        "actor_user_id": current.get("id"),
                    },
                )
            saved = await self._storage.save(
                emit_config_changed=False, operation="active_incident_clear",
            )
            if saved is False:
                raise RuntimeError("incident_clear_not_saved")
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - the panel's answer must not change
            _LOGGER.exception("home_alarm: panel incident clear was not saved")
            try:
                self._storage.schedule_save(
                    emit_config_changed=False, operation="active_incident_clear",
                )
            except Exception:  # noqa: BLE001
                _LOGGER.exception("home_alarm: panel incident clear retry not scheduled")

    async def _record_skipped_clear_reactions(self, incident_id) -> None:
        """A visible reaction could reveal that a hidden incident ended."""
        engine = self.hass.data.get(DOMAIN, {}).get("recipe_engine")
        lister = getattr(engine, "active_reaction_ids", None)
        if not callable(lister):
            return
        try:
            reaction_ids = list(lister("sos_cleared"))
        except Exception:  # noqa: BLE001
            _LOGGER.exception("home_alarm: skipped reaction lookup failed")
            return
        if reaction_ids:
            await self._log_sos_audit_best_effort(
                "sos_cleared_reactions_skipped",
                extra={"incident_id": incident_id, "reaction_ids": reaction_ids},
            )

    async def _clear_sos(
        self,
        cleared_by: str | None = None,
        *,
        audit_extra: dict | None = None,
    ) -> bool:
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return False

        incident_id = runtime.get("sos_incident_id")
        profile = runtime.get("sos_profile")
        behavior = runtime.get("sos_behavior")
        trigger_type = runtime.get("sos_trigger_type")
        trigger_source = runtime.get("sos_trigger_source")
        unalerted = runtime.get("sos_origin_unalerted_target_ids")
        ts = utcnow().isoformat(timespec="seconds")
        runtime.update({
            "sos_active": False,
            "sos_incident_state": "cleared",
            "sos_triggered_at": None,
            "sos_trigger_type": None,
            "sos_trigger_source": None,
            "sos_last_alarm_state": None,
            "sos_incident_id": None,
            "sos_profile": None,
            "sos_behavior": None,
            "sos_acknowledged_at": None,
            "sos_acknowledged_by": None,
            "sos_last_notification_at": None,
            "sos_next_notification_at": None,
            "sos_escalated_at": None,
            "sos_notified_devices": [],
            "sos_origin_target_ids": [],
            "sos_origin_identified": False,
            "sos_origin_unalerted_target_ids": [],
            "sos_is_test": False,
        })
        self._storage.get_sos_config()["active_incident_id"] = None
        if isinstance(unalerted, list) and unalerted:
            # Not on the event below: Home Assistant listeners can read that.
            remember = getattr(
                self.hass.data.get(DOMAIN, {}).get("notification_manager"),
                "remember_unalerted_origins",
                None,
            )
            if callable(remember):
                remember(incident_id, unalerted)

        payload = {
            "incident_id": incident_id,
            "cleared_by": cleared_by,
            "profile": profile,
            "behavior": behavior,
            "source_type": trigger_type,
            "source": _public_sos_source(trigger_source, profile, behavior),
            "ts": ts,
        }
        protected = is_protected_incident(profile, behavior)
        sos_config = self._storage.get_sos_config()
        if protected:
            # Read by RUBISE's own listeners after the runtime above is gone.
            remember_private_incident(self.hass, incident_id, {
                "profile": "duress" if not is_duress_payload(payload) else profile,
                "behavior": behavior,
            })
        # Every path publishes a clear, so an observer never sees an SOS start
        # that does not end. Listeners stop escalation, alerts, ESPHome displays
        # and phone views from it, reading the true facts remembered above.
        public_payload = public_clear_payload(payload, sos_config)
        self._fire_sos_event_best_effort("home_alarm_sos_cleared", public_payload)
        self._fire_sos_event_best_effort("rubise_home_alarm_sos_incident_cleared", public_payload)
        await self._persist_runtime_best_effort("sos_clear_runtime")
        await self._log_sos_audit_best_effort(
            "sos_cleared",
            extra={
                "incident_id": incident_id,
                "cleared_by": cleared_by,
                "profile": profile,
                "behavior": behavior,
                "trigger_type": trigger_type,
                "trigger_source": trigger_source,
                **(audit_extra or {}),
            },
        )

        if protected:
            await self._record_skipped_clear_reactions(incident_id)
        else:
            await self._run_sos_recipe_best_effort("sos_cleared", payload)
        return True

    async def _acknowledge_sos(self, acknowledged_by: str | None = None) -> bool:
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return False

        ts = utcnow().isoformat(timespec="seconds")
        incident_id = runtime.get("sos_incident_id")
        runtime.update({
            "sos_incident_state": "acknowledged",
            "sos_acknowledged_at": ts,
            "sos_acknowledged_by": acknowledged_by or "config_panel",
        })
        sos = self._storage.get_sos_config()
        settings = sos.get("notification_settings") if isinstance(sos.get("notification_settings"), dict) else {}
        policy = sos.get("incident_policy") if isinstance(sos.get("incident_policy"), dict) else {}
        if (
            bool(policy.get("acknowledge_stops_reminders", True))
            or str(settings.get("repeat_until") or "cleared") == "acknowledged"
        ):
            runtime["sos_next_notification_at"] = None

        payload = {
            "incident_id": incident_id,
            "acknowledged_by": acknowledged_by or "config_panel",
            "profile": runtime.get("sos_profile"),
            "behavior": runtime.get("sos_behavior"),
            "ts": ts,
        }
        public_payload = public_acknowledge_payload(payload, sos)
        self._fire_sos_event_best_effort("home_alarm_sos_acknowledged", public_payload)
        self._fire_sos_event_best_effort("rubise_home_alarm_sos_incident_acknowledged", public_payload)
        await self._persist_runtime_best_effort("sos_acknowledge_runtime")
        await self._log_sos_audit_best_effort(
            "sos_acknowledged",
            extra={
                "incident_id": incident_id,
                "acknowledged_by": acknowledged_by or "config_panel",
                "profile": runtime.get("sos_profile"),
                "behavior": runtime.get("sos_behavior"),
            },
        )
        return True

    async def _handle_sos_source_trigger(self, source: dict, payload: dict | None = None) -> bool:
        payload = payload if isinstance(payload, dict) else {}
        source_config = source.get("config") if isinstance(source.get("config"), dict) else {}
        source_kind = str(source.get("kind") or "").strip()
        managed_sensors = (
            self._storage.data.get("sensor_manager", {}).get("sensors", {})
        )
        sensor_ids = {
            str(value or "").strip()
            for value in (
                source.get("managed_sensor_id"),
                source_config.get("managed_sensor_id"),
            )
            if str(value or "").strip()
        }
        if source_kind == "rf_bridge_event":
            sensor_ids.add(str(source_config.get("sensor_id") or "").strip())
        if source_kind in {"managed_sensor", "rf_bridge_event"}:
            sensor_ids.update({
                str(value or "").strip()
                for value in (payload.get("sensor_id"), payload.get("source_id"))
                if str(value or "").strip() in managed_sensors
            })
        if source_kind == "ha_entity_state":
            entity_id = str(source_config.get("entity_id") or "").strip()
            for sensor_id, sensor in managed_sensors.items():
                if not isinstance(sensor, dict):
                    continue
                bindings = sensor.get("bindings")
                if not isinstance(bindings, list):
                    continue
                if any(
                    isinstance(binding, dict)
                    and binding.get("kind") == "ha_entity_state"
                    and isinstance(binding.get("config"), dict)
                    and str(binding["config"].get("entity_id") or "").strip()
                    == entity_id
                    for binding in bindings
                ):
                    sensor_ids.add(str(sensor_id))
        if any(
            sensor_id in managed_sensors
            and not self._managed_sensor_allows_alarm(sensor_id)
            for sensor_id in sensor_ids
            if sensor_id
        ):
            return False
        sos_cfg = self._storage.get_sos_config()
        profile = str(source.get("profile") or "sos")
        # The profile decides whether this is handled as duress; without it a
        # duress source with any other behavior ran as a visible SOS.
        source_info = {**self._compact_sos_source(source, payload), "profile": profile}
        # A duress button's name could point at the person, so it stays out.
        if source.get("label") and profile != "duress":
            source_info["label"] = str(source["label"])
        defaults = sos_cfg.get("source_defaults") if isinstance(sos_cfg.get("source_defaults"), dict) else {}
        behavior = (
            source.get("behavior")
            or defaults.get("duress_behavior" if profile == "duress" else "sos_behavior")
            or sos_cfg.get("source_behavior", "standalone_sos")
        )
        return await self._trigger_sos("source", source_info, behavior, initiated_by="source")

    def _match_sos_source(self, payload: dict) -> dict | None:
        sos = self._storage.get_sos_config()
        if not sos.get("enabled", False):
            return None
        raw = payload.get("raw") or {}
        for source in sos.get("trigger_sources", []):
            if source.get("enabled", True) is False:
                continue
            kind = source.get("kind")
            cfg = source.get("config", {})
            managed_sensor_id = str(cfg.get("managed_sensor_id") or source.get("managed_sensor_id") or "").strip()

            if managed_sensor_id and managed_sensor_id in {
                str(payload.get("sensor_id") or ""),
                str(payload.get("source_id") or ""),
            }:
                return source

            if kind == "managed_sensor":
                continue

            if kind == "rf_bridge_event":
                if payload.get("source_type") not in {"rf_event", "integrated_rf_bridge", "external_rf_bridge"}:
                    continue
                cfg_sensor = str(cfg.get("sensor_id") or "").strip()
                cfg_variant = str(cfg.get("variant") or "").strip()
                raw_variant = str(raw.get("variant") or "").strip()
                sensor_matches = not cfg_sensor or cfg_sensor in {
                    str(payload.get("sensor_id") or ""),
                    str(payload.get("source_id") or ""),
                }
                variant_matches = not cfg_variant or cfg_variant == raw_variant
                if sensor_matches and variant_matches and (cfg_sensor or cfg_variant):
                    return source

            elif kind == "ha_entity_state":
                if payload.get("source_type") != "ha_entity_state":
                    continue
                entity_id = str(cfg.get("entity_id") or "").strip()
                if entity_id and entity_id != payload.get("entity_id"):
                    continue
                active_states = set(cfg.get("active_states") or ["on"])
                new_state = raw.get("new_state")
                if new_state in active_states:
                    return source
        return None

    def _sos_event_is_activation(self, source: dict, payload: dict) -> bool:
        """True when a matched SOS source event is a real press, not a clear."""
        if payload.get("suppress_alarm_trigger"):
            return False
        cfg = source.get("config") if isinstance(source.get("config"), dict) else {}
        entity_id = str(cfg.get("entity_id") or "").strip()
        if (
            source.get("kind") == "ha_entity_state"
            and payload.get("source_type") == "ha_entity_state"
            and entity_id
            and entity_id == payload.get("entity_id")
        ):
            # This source names its own active states, which may be inverted.
            active_states = set(cfg.get("active_states") or ["on"])
            return (payload.get("raw") or {}).get("new_state") in active_states
        # A binding's own clear state can be a word that normally means active.
        binding = payload.get("contact_binding")
        if isinstance(binding, dict) and (payload.get("raw") or {}).get("new_state") in (
            binding.get("inactive_states") or ()
        ):
            return False
        return not self._is_inactive_sensor_event(
            payload.get("sensor_type"), payload.get("state"), payload.get("event"),
        )

    async def _record_successful_auth_best_effort(self, user: dict, action: str) -> None:
        """Never turn an already verified credential into a failed safety action."""
        try:
            await self._storage.record_successful_auth(user)
        except UnsupportedStorageSchemaError:
            _LOGGER.warning(
                "home_alarm: verified authentication accepted with degraded audit action=%s",
                action,
            )
            self._emit_card_update(
                "storage_audit_degraded",
                {"action": action, "reason_code": "storage_audit_degraded"},
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: verified authentication bookkeeping failed action=%s",
                action,
            )
            self._emit_card_update(
                "storage_audit_degraded",
                {"action": action, "reason_code": "storage_audit_degraded"},
            )

    async def _authenticate_code(self, code: str | None, action: str) -> dict | None:
        """Full security-gated PIN authentication for all arm/disarm handlers.

        Enforces the same lockout, failure-recording, event-firing, and logging as
        api.py _validate_pin() — so the HA built-in frontend panel is subject to
        identical protections as the custom panel.

        Returns the authenticated user dict on success, None on any failure.
        Callers must check the return value and abort if None.
        """
        if not code:
            return None

        storage = self._storage
        await async_prime_pin(
            storage, code, *(("emergency", "users") if action in SOS_PIN_ACTIONS else ("users",))
        )

        sos_match = storage.match_emergency_pin(code) if action in SOS_PIN_ACTIONS else None
        if sos_match:
            lockout = storage.get_lockout_state()
            sos_cfg = storage.get_sos_config()
            if not lockout["locked"] or sos_cfg.get("allow_lockout_bypass", True):
                return self._sos_auth_user(str(sos_match.get("profile") or "duress"))

        # ── System lockout ────────────────────────────────────────────────────
        lockout = storage.get_lockout_state()
        if lockout["locked"]:
            # The admin override is checked only while its small per-episode
            # budget lasts; afterwards no PIN is verified until the lock ends.
            override_open = storage.admin_pin_override_available()
            admin_user = (
                storage.find_admin_by_pin(code, include_disabled=True)
                if override_open
                else None
            )
            if admin_user:
                access = storage.evaluate_user_access_window(admin_user)
                if not access.get("allowed"):
                    await storage.log_temporary_access_denied(
                        admin_user,
                        action,
                        source_context={"source": "pin", "lockout_active": True},
                        access_result=access,
                    )
                    return None
                authority_guard = self._action_user_guard(admin_user, action)
                if authority_guard and authority_guard():
                    return None
                await self._record_successful_auth_best_effort(admin_user, action)
                if authority_guard and authority_guard():
                    return None
                lookup = getattr(storage, "find_user_by_id", None)
                return lookup(admin_user.get("id")) if callable(lookup) else admin_user
            locked_user = (
                storage.find_user_by_pin(code, include_disabled=True)
                if override_open
                else None
            )
            if locked_user:
                access = storage.evaluate_user_access_window(locked_user)
                if not access.get("allowed"):
                    await storage.log_temporary_access_denied(
                        locked_user,
                        action,
                        source_context={"source": "pin", "lockout_active": True},
                        access_result=access,
                    )
                    return None
            elif override_open:
                # A wrong PIN during the lockout spends the override budget.
                await storage.record_failed_attempt()
            extra = {"pin_length": len(code)}
            if locked_user:
                extra["correct_pin_during_lockout"] = True
            await storage.log_user_activity(
                locked_user, "locked", "failure",
                details=action, extra=extra,
            )
            _fire_internal_bus_event(
                self.hass,
                "home_alarm_security_alert",
                {
                    "event_type": "access_rejected_locked",
                    "retry_after": lockout["retry_after"],
                    "ts": utcnow().isoformat(timespec="seconds"),
                },
            )
            return None

        # ── PIN validation ────────────────────────────────────────────────────
        user = storage.find_user_by_pin(code, include_disabled=True)
        if not user:
            lockout_triggered, lock_duration = await storage.record_failed_attempt()
            pl = storage.data.get("security", {}).get("pin_lockout", {})
            if pl.get("log_failed_attempts", True):
                await storage.log_user_activity(
                    None, "failed_pin", "failure",
                    details=action,
                    extra={"pin_length": len(code)},
                )
            _fire_internal_bus_event(
                self.hass,
                "home_alarm_security_alert",
                {
                    "event_type": "failed_pin",
                    "attempted_action": action,
                    "ts": utcnow().isoformat(timespec="seconds"),
                },
            )
            if lockout_triggered:
                sec = storage.data.get("security", {})
                _fire_internal_bus_event(
                    self.hass,
                    "home_alarm_security_alert",
                    {
                        "event_type": "lockout_triggered",
                        "lock_duration_seconds": lock_duration,
                        "lockout_count": sec.get("lockout_count", 1),
                        "ts": utcnow().isoformat(timespec="seconds"),
                    },
                )
                if pl.get("log_failed_attempts", True):
                    await storage.log_user_activity(
                        None, "locked_out", "failure",
                        details=f"lockout #{sec.get('lockout_count', 1)}, {lock_duration}s",
                    )
                self._emit_card_update("lockout_started", {"lockout_duration": lock_duration})
            return None

        access = storage.evaluate_user_access_window(user)
        if not access.get("allowed"):
            await storage.log_temporary_access_denied(
                user,
                action,
                source_context={"source": "pin"},
                access_result=access,
            )
            return None

        # ── Successful auth ───────────────────────────────────────────────────
        # Authority must win before lockout bookkeeping. A correct guest PIN on
        # disarm must not clear global lockout and then look like an invalid code.
        authority_guard = self._action_user_guard(user, action)
        if authority_guard and authority_guard():
            return None
        await self._record_successful_auth_best_effort(user, action)
        if authority_guard and authority_guard():
            return None
        self._emit_card_update("lockout_cleared")
        lookup = getattr(storage, "find_user_by_id", None)
        return lookup(user.get("id")) if callable(lookup) else user

    async def _async_service_action(self, action: str, code=None):
        await self.async_reconcile_alarm_transition(reason="before_service_command")
        code_value = None if code in (None, "") else str(code)
        service_context = getattr(self, "context", None)
        service_user_id = getattr(service_context, "user_id", None)
        service_parent_id = getattr(service_context, "parent_id", None)
        source_context = {
            "source": "home_assistant_service",
            "home_assistant_user_id": service_user_id,
            # Direct HA UI controls have a user and no parent context. A
            # script/automation may inherit a user but has a parent and must
            # not steal a physical credential login.
            "credential_interactive": bool(service_user_id and not service_parent_id),
            "control_surface_id": "home_assistant_alarm_control_panel",
        }
        guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        guided_test_blocks = bool(guided_test and guided_test.blocks_live_alarm_actions())
        if guided_test_blocks and code_value:
            await async_prime_pin(self._storage, code_value, "emergency")
            # A duress or SOS PIN is a real emergency; it ends the test instead.
            guided_test_blocks = not self._storage.match_emergency_pin(code_value)
            if guided_test_blocks:
                await self._storage.async_count_unknown_pin(code_value)
        if guided_test_blocks:
            raise HomeAssistantError(self._service_action_error_message("guided_test_active"))
        credential_manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        credential_claim = (
            await credential_manager.claim_credential_auth_session(action, source_context=source_context)
            if credential_manager and hasattr(credential_manager, "claim_credential_auth_session")
            else {"status": "absent", "reason": "credential_session_absent"}
        )
        source_context["_credential_claim_attempted"] = True
        source_context["_credential_claim"] = credential_claim
        control_result = None
        if credential_claim.get("status") in {"absent", "pin_required"}:
            control_result = await self._handle_sos_incident_control_pin(
                code_value,
                source_context=source_context,
            )
        if control_result and control_result.get("accepted"):
            action_name = str(control_result.get("action") or "control")
            result_name = str(control_result.get("result") or "accepted")
            raise HomeAssistantError(
                f"SOS incident {action_name} ({result_name}). "
                "The alarm state was not changed. Use an arm/disarm PIN to change alarm state."
            )
        user, auth_method, reason = await self._resolve_service_action_auth(
            action,
            code_value,
            source_context=source_context,
        )

        if reason:
            if reason == "invalid_code":
                lockout = self._storage.get_lockout_state()
                if lockout.get("locked"):
                    reason = "lockout_active"
            raise HomeAssistantError(self._service_action_error_message(reason))
        if not user or not auth_method:
            raise HomeAssistantError(self._service_action_error_message("not_allowed"))

        if user.get("_sos"):
            profile = str(user.get("_sos_profile") or "duress")
            self._set_changed_by(
                self._actor_label(
                    user,
                    auth_method=auth_method,
                    source_context=source_context,
                    fallback="Home Assistant service",
                )
            )
            if action == "disarm":
                sos_cfg = self._storage.get_sos_config()
                behavior = (
                    sos_cfg.get("sos_behavior", "loud_panic")
                    if profile == "sos"
                    else sos_cfg.get("duress_behavior") or sos_cfg.get("pin_behavior", "silent_disarm")
                )
                await self._trigger_sos(
                    "pin", {"action": "disarm", "profile": profile}, behavior, initiated_by="sos_pin",
                    command_context={**source_context, "auth_method": auth_method, "action": action},
                )
            else:
                sos_cfg = self._storage.get_sos_config()
                behavior = sos_cfg.get("sos_behavior", "loud_panic") if profile == "sos" else "standalone_sos"
                await self._trigger_sos("pin", {"action": action, "profile": profile}, behavior, initiated_by="sos_pin")
            return

        reason = await self._execute_action_with_context(
            action,
            user,
            auth_method,
            source_context=source_context,
        )
        if reason:
            raise HomeAssistantError(self._service_action_error_message(reason))

    async def async_alarm_arm_home(self, code=None):
        await self._async_service_action("arm_home", code)

    async def async_alarm_arm_away(self, code=None):
        await self._async_service_action("arm_away", code)

    async def async_alarm_arm_night(self, code=None):
        await self._async_service_action("arm_night", code)

    async def async_alarm_arm_vacation(self, code=None):
        await self._async_service_action("arm_vacation", code)

    async def async_alarm_arm_custom_bypass(self, code=None):
        await self._async_service_action("arm_custom_bypass", code)

    async def async_alarm_disarm(self, code=None):
        await self._async_service_action("disarm", code)

    async def _begin_arming(
        self,
        mode: str,
        *,
        defer_side_effects: bool = False,
        execution_guard=None,
        changed_by: str | None = None,
        notification_actor: dict | None = None,
    ) -> bool:
        if getattr(self._storage, "_system_restore_active", False):
            return False
        if execution_guard and execution_guard():
            return False
        if self._guided_test_blocks_live_actions():
            return False
        mode_key = f"armed_{mode}"
        mode_cfg = self._storage.data.get("modes", {}).get(mode_key)
        if not mode_cfg or not mode_cfg.get("enabled", False):
            return False
        try:
            exit_delay = float(mode_cfg.get("exit_delay", 0) or 0)
            if not math.isfinite(exit_delay) or not 0 <= exit_delay <= 3600:
                raise ValueError("invalid exit delay")
        except (TypeError, ValueError, OverflowError):
            _LOGGER.error("home_alarm: arming rejected because exit delay is invalid")
            return False

        # Timer cancellation is the arming commit point. Once it starts, finish
        # this accepted action even if its lifecycle generation changes.
        await self._cancel_all_timers(max_wait=0)
        if changed_by is not None:
            self._set_changed_by(changed_by)
        self._pending_events.clear()

        self._mode = mode_key
        self._storage.data["last_armed"] = self._mode
        self._clear_open_sensor_bypass()

        if exit_delay <= 0:
            # No exit delay — go directly to armed
            self._transition = None
            self._transition_watchdog_active = False
            self._store_transition_metadata(None)
            at_arming = self._open_sensor_check(mode_key)
            await self._set_state(
                mode_key,
                "armed",
                persist_operation="arm_immediate",
                defer_recipe_side_effects=defer_side_effects,
                notification_actor=notification_actor,
            )
            self._schedule_open_sensor_armed_check(mode_key, at_arming)
        else:
            arming_state = STATE_ARMING_HOME if mode == "home" else STATE_ARMING_AWAY
            started_at = utcnow()
            deadline_at = started_at + timedelta(seconds=exit_delay)
            started_mono = _monotonic_now()
            transition = AlarmTransition(
                transition_id=f"arm_{uuid4().hex[:16]}",
                kind="arming",
                source_state=self._state,
                target_state=mode_key,
                started_monotonic=started_mono,
                deadline_monotonic=started_mono + exit_delay,
                started_at=started_at,
                deadline_at=deadline_at,
                notification_actor=notification_actor,
            )
            self._transition = transition
            self._transition_watchdog_active = True
            self._deadline = deadline_at
            self._store_transition_metadata(transition)
            await self._set_state(
                arming_state,
                "exit",
                persist_operation="arming_transition_started",
                defer_recipe_side_effects=defer_side_effects,
            )
            try:
                self._schedule_transition_completion(transition)
            except Exception as err:  # noqa: BLE001
                _LOGGER.exception(
                    "home_alarm: could not schedule arming completion transition_id=%s",
                    transition.transition_id,
                )
                await self._recover_transition_to_disarmed(
                    "transition_completion_failed",
                    type(err).__name__,
                )
                return False
        return True

    async def _start_exit_timer(self):
        """Compatibility wrapper; transition scheduling is coordinator-owned."""
        if self._transition and self._transition.status == "active":
            if self._transition.task is None or self._transition.task.done():
                self._schedule_transition_completion(self._transition)
            return
        await self._recover_transition_to_disarmed(
            "incomplete_transition_metadata",
            "start_exit_timer",
        )

    # ─────────────────────────────
    # Zone / sensor resolution
    # ─────────────────────────────

    def _get_sensor_zone(self, sensor_id: str) -> str:
        """Return a deterministic singular compatibility zone for a sensor."""
        zones = self._storage.data.get("zones", {})
        system_zone = sensor_system_zone_id(zones, sensor_id)
        if system_zone:
            return system_zone
        memberships = sensor_normal_zone_ids(zones, sensor_id)
        return memberships[0] if memberships else UNASSIGNED_ZONE

    def _get_sensor_zones(self, sensor_id: str) -> list[str]:
        """Return every normal membership; reserved membership stays exclusive."""
        zones = self._storage.data.get("zones", {})
        if sensor_system_zone_id(zones, sensor_id):
            return []
        return sensor_normal_zone_ids(zones, sensor_id)

    def _smart_arm_source_kind(self, sensor_id: str) -> str:
        managed = self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
        origin = str((managed or {}).get("origin") or "").lower()
        return (
            "rf_bridge_sensor"
            if origin in {"integrated_rf_bridge", "rf_bridge", "rf_bridge_external", "external_rf_bridge"}
            else "sensor"
        )

    def report_sensor_clear_to_smart_arm(self, payload: dict) -> None:
        """Tell Smart Arm that a sensor cleared, and nothing else.

        The clear of a motion or occupancy sensor is not alarm activity: it has
        no history row and no alert, but "Active for" and "Becomes inactive"
        cannot work without it. It shares the lane of ordinary Smart Arm
        events, so it cannot overtake the activation it ends.
        """
        sensor_id = str(payload.get("sensor_id") or "")
        domain = self.hass.data.get(DOMAIN, {})
        manager = domain.get("smart_arm_triggers")
        guided_test = domain.get("guided_test_manager")
        if (
            manager is None or not self._managed_sensor_allows_alarm(sensor_id)
            or (guided_test and guided_test.should_suppress_sensor_effects(sensor_id))
        ):
            return
        context = {**payload, "source_kind": self._smart_arm_source_kind(sensor_id)}
        self._queue_side_effect(
            "smart_arm",
            lambda: manager.async_handle_sensor_event(context),
            guard=lambda: self._managed_sensor_allows_alarm(sensor_id),
        )

    def _managed_sensor_allows_alarm(self, sensor_id: str) -> bool:
        managed = (
            self._storage.data.get("sensor_manager", {})
            .get("sensors", {})
            .get(sensor_id)
        )
        if managed is None:
            return not sensor_id.startswith("sensor_camera_")
        if not isinstance(managed, dict):
            return False
        if managed.get("origin") == "camera":
            registry = self._storage.data.get("camera_registry", {}).get("cameras", {})
            camera = registry.get(managed.get("origin_detail")) if isinstance(registry, dict) else None
            if not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
                return False
            channels = camera.get("channels", {})
            if not isinstance(channels, dict) or not any(
                isinstance(channel, dict) and channel.get("sensor_id") == sensor_id
                and (channel.get("alarm_enabled") is True or (
                    "alarm_enabled" not in channel and channel.get("destination") == "alarm_sensor"))
                for channel in channels.values()
            ):
                return False
        # Missing is the legacy compatibility default. Persisted malformed
        # values are repaired fail-closed by storage_schema before startup.
        return managed.get("enabled", True) is True

    def _sensor_mode_policy(self, sensor_id: str, mode_key: str) -> dict:
        policy = resolve_sensor_mode_policy(
            self._storage.data.get("zones", {}),
            self._storage.data.get("modes", {}).get(mode_key, {}),
            sensor_id,
        )
        if not self._managed_sensor_allows_alarm(sensor_id):
            return {
                **policy,
                "active": False,
                "active_zone_ids": [],
                "effective_delay_seconds": 0,
                "inactive_reason": "sensor_disabled",
            }
        return policy

    def _is_sensor_active(self, sensor_id: str, mode_key: str) -> bool:
        """Return True if sensor_id should evaluate for alarm triggering in mode_key.

        Resolution priority:
          1. disabled managed sensor or explicit mode exclusion → False
          2. reserved SOS/alert-only membership → normal alarm path disabled
          3. any active normal membership → True

        Unassigned sensors use UNASSIGNED_ZONE ("_unassigned"). Missing zone
        switches retain the compatibility default of active for newly added zones.
        """
        return bool(self._sensor_mode_policy(sensor_id, mode_key).get("active"))

    # ─────────────────────────────
    # Open sensors at arming
    # ─────────────────────────────

    @staticmethod
    def _open_sensor_result_fields(source_context: dict) -> dict:
        """Open-sensor details for a command result (prompt or post-arm warning)."""
        prompt = source_context.get("_open_sensor_prompt")
        if prompt:
            return {"open_sensors": prompt["sensors"], "armed_policy": prompt["armed_policy"]}
        warning = source_context.get("_open_sensor_warning")
        if warning:
            return {"open_sensor_warning": warning["sensors"], "armed_policy": warning["armed_policy"]}
        if source_context.get("_open_sensor_check_failed"):
            return {"open_sensor_check_failed": True}
        return {}

    def _sensor_zone_label(self, sensor_id: str) -> str | None:
        zone_key = self._get_sensor_zone(sensor_id)
        if not zone_key or zone_key == UNASSIGNED_ZONE:
            return None
        zone = self._storage.data.get("zones", {}).get(zone_key, {})
        return str((zone or {}).get("name") or zone_key)

    def _arming_policy(self) -> dict:
        data = getattr(self._storage, "data", None)
        return normalize_arming_policy((data or {}).get("arming_policy") if isinstance(data, dict) else None)

    def _ha_state_getter(self):
        states = getattr(self.hass, "states", None)
        return getattr(states, "get", None)

    def _mqtt_contact_state(self, sensor_id: str, sensor: dict) -> str | None:
        mqtt = getattr(self.hass, "data", {}).get(DOMAIN, {}).get("mqtt_manager")
        read_contact = getattr(mqtt, "contact_state", None)
        return read_contact(sensor_id, sensor) if read_contact is not None else None

    def _open_sensor_check(self, mode_key: str) -> dict:
        """Contacts protecting ``mode_key`` that are open or unavailable."""
        try:
            return find_open_sensors(
                self._storage.data,
                mode_key,
                is_active=self._is_sensor_active,
                zone_name=self._sensor_zone_label,
                get_state=self._ha_state_getter(),
                get_mqtt_contact_state=self._mqtt_contact_state,
            )
        except Exception:  # noqa: BLE001 - a check failure must not block arming
            _LOGGER.exception("home_alarm: open-sensor check failed; arming continues unchecked")
            return {"open": [], "unavailable": [], "allowed_open": [], "verification_failed": True}

    @staticmethod
    def _open_sensor_prompt(source_context: dict, attention: list[dict], policy: dict) -> dict | None:
        """Ask to confirm only clients that said they can show the question."""
        if not attention or policy.get("open_sensor_prompt") != PROMPT_CONFIRM:
            return None
        if source_context.get("open_sensor_prompt_supported") is not True:
            return None
        if source_context.get("confirm_open_sensors") is True:
            return None
        return {"sensors": attention, "armed_policy": policy.get("open_sensor_armed")}

    def _open_sensor_bypass(self) -> list[dict]:
        """Sensors bypassed because they were open when the alarm armed."""
        runtime = self._storage.data.get("security_runtime")
        rows = runtime.get("open_sensor_bypass") if isinstance(runtime, dict) else None
        if not isinstance(rows, list):
            return []
        return [row for row in rows if isinstance(row, dict) and row.get("sensor_id")]

    def _watch_open_sensor_bypass(self) -> None:
        """Release HA-bound bypasses on an observed open -> closed transition.

        HA bindings do not forward closes to the alarm, and a live-state poll
        would be fooled by sensors that briefly read "off" while Home Assistant
        or the device restarts. Only a real transition from open counts.
        """
        unsub = getattr(self, "_open_sensor_bypass_unsub", None)
        if unsub is not None:
            unsub()
        self._open_sensor_bypass_unsub = None
        managed = self._storage.data.get("sensor_manager", {}).get("sensors", {})
        entities: dict[str, list[tuple[str, dict]]] = {}
        for row in self._open_sensor_bypass():
            sensor = managed.get(row["sensor_id"]) if isinstance(managed, dict) else None
            for binding in (sensor or {}).get("bindings") or []:
                if (isinstance(binding, dict) and binding.get("kind") == "ha_entity_state"
                        and binding.get("enabled", True) is True):
                    cfg = binding.get("config") if isinstance(binding.get("config"), dict) else {}
                    entity_id = str(cfg.get("entity_id") or "").strip()
                    if entity_id:
                        entities.setdefault(entity_id, []).append((row["sensor_id"], binding))
        if not entities or getattr(self, "_removed", False) or self.hass is None:
            return

        # A coroutine handler runs on the event loop, like a @callback.
        async def _on_change(event) -> None:
            old_state = event.data.get("old_state")
            new_state = event.data.get("new_state")
            if old_state is None or new_state is None:
                return
            if str(old_state.state).lower() in {"unavailable", "unknown"}:
                return
            sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
            entity_id = event.data.get("entity_id")
            for sensor_id, binding in entities.get(entity_id, ()):
                sensor = sensors.get(sensor_id) or {}
                cfg = binding.get("config")
                if (binding.get("enabled", True) is not True
                        or binding not in (sensor.get("bindings") or ())
                        or not isinstance(cfg, dict)
                        or str(cfg.get("entity_id") or "").strip() != entity_id):
                    continue
                # Closed is read with the binding's polarity (inverted contacts).
                if binding_value_is_closed(cfg, old_state.state, closed_values=_INACTIVE_SENSOR_STATES):
                    continue
                if binding_value_is_closed(cfg, new_state.state, closed_values=_INACTIVE_SENSOR_STATES):
                    self._release_open_sensor_bypass(sensor_id)

        self._open_sensor_bypass_unsub = async_track_state_change_event(
            self.hass, list(entities), _on_change
        )

    def _open_sensor_bypass_ids(self) -> set[str]:
        return {row["sensor_id"] for row in self._open_sensor_bypass()}

    def _clear_open_sensor_bypass(self) -> None:
        runtime = self._storage.data.get("security_runtime")
        if isinstance(runtime, dict):
            runtime.pop("open_sensor_bypass", None)
            runtime.pop("open_sensor_check_failed", None)
        unsub = getattr(self, "_open_sensor_bypass_unsub", None)
        if unsub is not None:
            unsub()
        self._open_sensor_bypass_unsub = None

    def _release_open_sensor_bypass(self, sensor_id: str) -> None:
        runtime = self._storage.data.get("security_runtime")
        rows = runtime.get("open_sensor_bypass") if isinstance(runtime, dict) else None
        if not isinstance(rows, list) or not any(
            isinstance(row, dict) and row.get("sensor_id") == sensor_id for row in rows
        ):
            return
        runtime["open_sensor_bypass"] = [
            row for row in rows if isinstance(row, dict) and row.get("sensor_id") != sensor_id
        ]
        self._watch_open_sensor_bypass()
        self._emit_card_update("open_sensor_closed", {"sensor_id": sensor_id})
        self._create_task(
            self._persist_runtime_best_effort("open_sensor_bypass_released"),
            name="home_alarm_open_sensor_bypass_persist",
        )

    def reconcile_mqtt_contact_close(self, sensor_id: str, sensor: dict) -> None:
        """Restore protection after a verified MQTT close without a sensor event."""
        if getattr(self, "_removed", False) or sensor_id not in self._open_sensor_bypass_ids():
            return
        # A Home Assistant binding, when present, remains authoritative.
        if contact_state(
            sensor_id, sensor,
            get_state=self._ha_state_getter(),
            activity_log=None,
            get_mqtt_contact_state=lambda _sensor_id, _sensor: "closed",
        ) == "closed":
            self._release_open_sensor_bypass(sensor_id)

    def _publish_open_sensors(self, phase: str, mode_key: str, check: dict, policy: dict) -> None:
        """Tell automations, notifications, and the card about open sensors."""
        def rows(items):
            return [{key: row.get(key) for key in ("sensor_id", "name", "zone", "state")} for row in items]

        payload = {
            "alarm_entity": self.entity_id,
            "phase": phase,
            "mode": mode_key,
            "armed_policy": policy.get("open_sensor_armed"),
            "sensors": rows(needs_attention(check)),
            "allowed_open": rows(check.get("allowed_open", [])),
        }
        try:
            self.hass.bus.async_fire("home_alarm_open_sensors", payload)
        except Exception:
            _LOGGER.exception("home_alarm: open-sensor event publication failed")
        self._emit_card_update(
            f"open_sensors_{phase}",
            {"open_sensor_names": [row["name"] for row in payload["sensors"]]},
        )

    def _schedule_open_sensor_armed_check(self, mode_key: str, at_arming: dict) -> None:
        # Runs after the transition serializer is released: the violation
        # policy enters the normal entry-delay/trigger path, which takes it.
        self._create_task(
            self._run_open_sensor_armed_check(mode_key, at_arming),
            name="home_alarm_open_sensor_armed_check",
        )

    async def _run_open_sensor_armed_check(self, mode_key: str, at_arming: dict | None = None) -> None:
        """Second checkpoint: contacts still open when the alarm became armed.

        ``at_arming`` was read at that moment. Saving the armed state can take a
        while, and a contact opened meanwhile must trigger, not be bypassed.
        """
        try:
            if self._state != mode_key:
                return
            check = self._open_sensor_check(mode_key)
            if at_arming and not at_arming.get("verification_failed"):
                was_open = {
                    row["sensor_id"] for key in ("open", "allowed_open") for row in at_arming.get(key, [])
                }
                check = {**check, **{
                    key: [row for row in check.get(key, []) if row["sensor_id"] in was_open]
                    for key in ("open", "allowed_open")
                }}
            runtime = self._storage.data.setdefault("security_runtime", {})
            if check.get("verification_failed"):
                runtime["open_sensor_check_failed"] = True
                self._emit_card_update("open_sensor_check_failed")
                await self._persist_runtime_best_effort("open_sensor_check_failed")
                return
            recovered = runtime.pop("open_sensor_check_failed", False)
            policy = self._arming_policy()
            bypass = list(check.get("allowed_open", []))
            if policy["open_sensor_armed"] == ARMED_BYPASS:
                bypass.extend(check.get("open", []))
            since = utcnow().isoformat(timespec="seconds")
            runtime["open_sensor_bypass"] = [
                {**row, "mode": mode_key, "since": since} for row in bypass
            ]
            self._watch_open_sensor_bypass()
            attention = needs_attention(check)
            if attention:
                self._publish_open_sensors("armed", mode_key, check, policy)
                try:
                    await self._storage.log_user_activity(
                        None,
                        "armed_with_open_sensors",
                        "success",
                        extra={
                            "mode": mode_key,
                            "open_sensors": [row["name"] for row in attention],
                            "armed_policy": policy["open_sensor_armed"],
                            "message_key": "alarm.arm.armedWithOpenSensors",
                        },
                        defer_save=True,
                    )
                except Exception:
                    _LOGGER.exception("home_alarm: open-sensor history entry could not be saved")
            if recovered:
                self._emit_card_update("open_sensor_check_recovered")
            if bypass or attention or recovered:
                await self._persist_runtime_best_effort("open_sensor_armed_check")
            if policy["open_sensor_armed"] != ARMED_VIOLATION:
                return
            managed = self._storage.data.get("sensor_manager", {}).get("sensors", {})
            for row in check.get("open", []):
                if self._state not in ARMED_STATES:
                    break
                sensor_id = row["sensor_id"]
                mode_policy = self._sensor_mode_policy(sensor_id, self._mode)
                if not mode_policy.get("active"):
                    continue
                sensor = managed.get(sensor_id) if isinstance(managed.get(sensor_id), dict) else {}
                await self._handle_armed_sensor_activation(
                    {"source_type": "open_at_arming"},
                    sensor_id=sensor_id,
                    sensor_name=row["name"],
                    sensor_type=str(sensor.get("sensor_type") or "door"),
                    ts=utcnow().isoformat(timespec="seconds"),
                    mode_policy=mode_policy,
                )
        except Exception:  # noqa: BLE001 - never leave this background task unobserved
            _LOGGER.exception("home_alarm: armed open-sensor check failed")

    # ─────────────────────────────
    # Sensor events
    # ─────────────────────────────

    async def _handle_rf_sensor_event(self, event):
        """Thin adapter: normalize raw RF bridge event payload and forward to central handler."""
        sensor_id = event.data.get("sensor_id")
        if not sensor_id:
            return

        sensor_name = event.data.get("sensor_name") or sensor_id
        sensor_type = event.data.get("sensor_type") or "unknown"
        ts = event.data.get("ts", utcnow().isoformat())

        # event = semantic label for what happened (always written, never null)
        #   Priority: explicit event field > type-based label > raw bridge state > "activity"
        # state = physical state, written only for stateful sensor types (door: open/closed)
        # mode  = armed mode active when the event was received
        sensor_event = (
            event.data.get("event")
            or _SENSOR_TYPE_EVENTS.get(sensor_type)
            or event.data.get("state")
            or "activity"
        )
        sensor_state = event.data.get("state") if sensor_type in _STATEFUL_SENSOR_TYPES else None
        event_mode = event.data.get("alarm_state") or self._mode

        await self._process_normalized_sensor_event({
            "source_type": "rf_event",
            "source_context": (
                "replay" if event.data.get("replayed") is True
                else event.data.get("source_context")
            ),
            "source_id":   sensor_id,
            "sensor_id":   sensor_id,
            "sensor_name": sensor_name,
            "sensor_type": sensor_type,
            "event":       sensor_event,
            "state":       sensor_state,
            "alarm_state": event_mode,
            "entity_id":   None,
            "ts":          ts,
            "raw":         dict(event.data),
        })

    def _is_inactive_sensor_event(self, sensor_type: str, sensor_state, sensor_event) -> bool:
        state = str(sensor_state or "").strip().lower()
        if not state:
            return False
        if state in _ACTIVE_SENSOR_STATES:
            return False
        if state in _INACTIVE_SENSOR_STATES:
            return True
        return False

    async def _process_normalized_sensor_event(self, payload: dict, *, execution_guard=None):
        """Central handler for all alarm sensor events regardless of source.

        All sources (RF bridge, HA entity state, manual injection) funnel here.
        log_activity is called unconditionally — before any alarm-state gate —
        so disabled sensors still appear in history even if they cannot trigger the alarm.
        """
        if execution_guard and not execution_guard():
            return
        if not isinstance(payload, dict):
            return
        now = utcnow()
        sensor_id = _bounded_sensor_text(payload.get("sensor_id"), 128)
        if not sensor_id:
            return
        ts = _bounded_sensor_text(payload.get("ts"), 64)
        parsed_ts = parse_datetime(ts) if ts else None
        if (
            parsed_ts is None
            or parsed_ts.tzinfo is None
            or abs((now - parsed_ts).total_seconds()) > 31 * 86400
        ):
            ts = now.isoformat(timespec="seconds")
        raw_source = payload.get("raw") if isinstance(payload.get("raw"), dict) else {}
        raw = {
            key: _bounded_sensor_text(raw_source.get(key), 128)
            for key in ("new_state", "old_state", "variant", "event_type", "entity_id")
            if raw_source.get(key) is not None
        }
        payload = {
            **payload,
            "source_type": _bounded_sensor_text(payload.get("source_type"), 64),
            "source_context": _bounded_sensor_text(payload.get("source_context"), 64),
            "source_id": _bounded_sensor_text(payload.get("source_id"), 128),
            "sensor_id": sensor_id,
            "sensor_name": _bounded_sensor_text(payload.get("sensor_name") or sensor_id, 128),
            "sensor_type": _bounded_sensor_text(payload.get("sensor_type") or "unknown", 32),
            "event": _bounded_sensor_text(payload.get("event") or "activity", 64),
            "state": (
                _bounded_sensor_text(payload.get("state"), 128)
                if payload.get("state") is not None else None
            ),
            "alarm_state": (
                payload.get("alarm_state")
                if payload.get("alarm_state") in set(SUPPORTED_MODES) | {STATE_DISARMED, STATE_PENDING, STATE_TRIGGERED}
                else self._mode
            ),
            "entity_id": _bounded_sensor_text(payload.get("entity_id"), 128),
            "ts": ts,
            "raw": raw,
        }

        sos_source = (None if payload.get("source_type") == "camera_detection"
                      and payload.get("suppress_alarm_trigger") else self._match_sos_source(payload))
        if sos_source:
            # A clear or suppressed event still belongs to this source, so an
            # emergency-only sensor stays out of the alarm pipeline, but it
            # is not a press.
            if self._sos_event_is_activation(sos_source, payload):
                await self._handle_sos_source_trigger(sos_source, payload)
            if sos_source.get("alarm_participation", "emergency_only") != "also_alarm_sensor":
                return

        sensor_id   = payload["sensor_id"]
        sensor_name = payload["sensor_name"]
        sensor_type = payload["sensor_type"]
        sensor_event = payload["event"]
        sensor_state = payload["state"]
        event_mode   = payload["alarm_state"]
        ts           = payload["ts"]
        alarm_enabled_at_ingress = self._managed_sensor_allows_alarm(sensor_id)

        # History is appended in memory, but persistence is coalesced below.
        # Alarm evaluation must never wait for or depend on a whole-store write.
        try:
            await self._storage.log_activity(
                sensor_id, sensor_type, sensor_event, sensor_state, event_mode,
                sensor_name, persist=False, source_type=payload.get("source_type"),
                source_context=payload.get("source_context"),
                camera_id=payload.get("camera_id"),
                camera_channel_id=payload.get("camera_channel_id"),
            )
        except Exception:
            _LOGGER.exception("home_alarm: sensor history append failed; evaluation continues")
        try:
            self.hass.bus.async_fire(
                "home_alarm_sensor_activity",
                {
                    "sensor_id": sensor_id, "sensor_name": sensor_name,
                    "sensor_type": sensor_type, "event": sensor_event,
                    "state": sensor_state, "mode": event_mode,
                    "source_type": payload.get("source_type"),
                    "source": payload.get("source"), "ts": ts,
                },
            )
            self._emit_card_update(
                "sensor_activity", {"sensor_id": sensor_id, "sensor_name": sensor_name},
            )
        except Exception:
            _LOGGER.exception("home_alarm: sensor activity publication failed; evaluation continues")
        config_changed = False
        config_before = {
            "sensor": deepcopy(
                self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            ),
            "zones": sorted(
                zone_id
                for zone_id, zone in self._storage.data.get("zones", {}).items()
                if sensor_id in (zone.get("sensors", []) if isinstance(zone, dict) else [])
            ),
        }
        # ── Sensor heartbeat learning ──────────────────────────────────────
        now_dt = utcnow()

        # Capture elapsed days *before* updating stats so the restore event
        # can report how long the sensor was silent.
        _prior = self._storage.data.get("sensor_stats", {}).get(sensor_id, {})
        _prior_last_seen = _prior.get("last_seen")
        _elapsed_before: int | None = None
        if _prior_last_seen:
            _prior_dt = parse_utc_timestamp(_prior_last_seen)
            if _prior_dt:
                _elapsed_before = (now_dt - _prior_dt).days

        was_alerted = False
        try:
            was_alerted = self._storage.update_sensor_stats(
                sensor_id, now_dt, sensor_name, sensor_type)
            if was_alerted:
                self._storage.clear_sensor_alert(sensor_id)
        except Exception:
            _LOGGER.exception("home_alarm: sensor statistics update failed; evaluation continues")

        # Auto-promote sensors: create a managed record on first detection so they
        # are immediately visible in the Sensor Manager. Applies to RF and external events.
        _src_type = payload.get("source_type")
        if _src_type in ("rf_event", "external_event", "integrated_rf_bridge", "external_rf_bridge"):
            _sm_sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
            if sensor_id not in _sm_sensors and len(_sm_sensors) < MAX_AUTO_PROMOTED_SENSOR_RECORDS:
                if _src_type in ("rf_event", "integrated_rf_bridge", "external_rf_bridge"):
                    _origin = "integrated_rf_bridge" if _src_type == "integrated_rf_bridge" else (
                        "rf_bridge_external" if _src_type == "external_rf_bridge" else "rf_bridge"
                    )
                    _bindings = [{
                        "kind": "rf_bridge_event",
                        "config": {
                            "source": "integrated" if _src_type == "integrated_rf_bridge" else (
                                "external" if _src_type == "external_rf_bridge" else None
                            ),
                        },
                    }]
                else:
                    _origin = "external_event"
                    _bindings = []
                try:
                    self._storage.add_managed_sensor(
                        sensor_id, sensor_name, sensor_type,
                        enabled=True,
                        bindings=_bindings,
                        origin=_origin,
                    )
                    config_changed = True
                except ValueError:
                    pass  # already exists (concurrent event) — ignore

        # Pick a zone on the first report, unless someone already chose one or
        # chose none. The panel tells the user where the sensor went.
        if not _prior_last_seen and not config_before["zones"]:
            managed_sensor = self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            target_zone = self._storage.data.get("zones", {}).get(_SENSOR_ZONE_DEFAULTS.get(sensor_type))
            if (
                isinstance(target_zone, dict)
                and isinstance(managed_sensor, dict)
                and managed_sensor.get("zone_source") != ZONE_SOURCE_USER
            ):
                target_zone.setdefault("sensors", []).append(sensor_id)
                managed_sensor["zone_source"] = ZONE_SOURCE_AUTO
                config_changed = True

        if config_changed:
            sensor_after = deepcopy(
                self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            )
            assigned_zones = sorted(
                zone_id
                for zone_id, zone in self._storage.data.get("zones", {}).items()
                if sensor_id in (zone.get("sensors", []) if isinstance(zone, dict) else [])
            )
            try:
                self._storage.append_config_audit(
                    category="sensors",
                    action="auto_configured",
                    target_type="sensor",
                    target_id=sensor_id,
                    target_name=sensor_name,
                    before=config_before,
                    after={"sensor": sensor_after, "zones": assigned_zones},
                    metadata={"source": payload.get("source_type") or "sensor_event"},
                )
            except Exception:
                # A configuration projection must never become durable without
                # its audit. Roll back only the synchronous auto-configuration;
                # sensor history/statistics remain available to alarm evaluation.
                sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
                if config_before["sensor"] is None:
                    sensors.pop(sensor_id, None)
                else:
                    sensors[sensor_id] = deepcopy(config_before["sensor"])
                for zone_id, zone in self._storage.data.get("zones", {}).items():
                    if not isinstance(zone, dict):
                        continue
                    members = zone.setdefault("sensors", [])
                    while sensor_id in members:
                        members.remove(sensor_id)
                    if zone_id in config_before["zones"]:
                        members.append(sensor_id)
                config_changed = False
                _LOGGER.exception(
                    "home_alarm: automatic sensor configuration audit failed; projection rolled back"
                )

        scheduler = getattr(self._storage, "schedule_save", None)
        try:
            if callable(scheduler):
                scheduler(
                    emit_config_changed=config_changed,
                    changed_domains={"sensors"} if config_changed else {"history"},
                    operation="normalized_sensor_event",
                    delay_seconds=0.25,
                    new_history_generation=config_changed,
                    runtime_only=not config_changed,
                    runtime_config=not (
                        payload.get("source_type") == "integrated_rf_bridge"
                        and bool(getattr(getattr(self._storage, "_rf_runtime", None), "enabled", False))),
                )
            else:
                await self._storage.save(
                    emit_config_changed=config_changed,
                    changed_domains={"sensors"} if config_changed else {"history"},
                    change_source="normalized_sensor_event",
                    operation="normalized_sensor_event",
                    new_history_generation=config_changed,
                )
        except Exception:
            _LOGGER.exception(
                "home_alarm: optional sensor persistence failed; runtime evaluation continues"
            )

        if execution_guard and not execution_guard():
            return

        # A guided installation test observes the canonical normalized event but
        # must stop before alerts, recipes, delays, or alarm state transitions.
        _guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        if _guided_test and _guided_test.should_suppress_sensor_effects(sensor_id):
            session = _guided_test.active_session
            observation = {
                "sensor_id": sensor_id, "sensor_name": sensor_name,
                "sensor_type": sensor_type, "event": sensor_event,
                "state": sensor_state, "source_type": payload.get("source_type"),
                "source": payload.get("source"), "ts": ts,
            }
            self._queue_side_effect(
                "guided_test", lambda: _guided_test.observe_sensor(observation),
                guard=lambda: _guided_test.active_session is session,
            )
            return
        # ── Sensor alert notifications (independent of alarm state) ────────
        # Must run before any early-return state guards so rules fire regardless
        # of whether the alarm is armed, disarmed, or triggered.
        _sa_manager = self.hass.data.get(DOMAIN, {}).get("notification_manager")
        if (
            _sa_manager
            and not payload.get("suppress_sensor_alerts")
            # Only Sensor Alerts stop here, and a disabled sensor keeps tamper.
            # The alarm path below keeps its own checks, so it gains nothing.
            and sensor_event_alerts_allowed(
                self._storage.data, sensor_id, sensor_event, sensor_type,
            )
        ):
            _sa_zone_key  = self._get_sensor_zone(sensor_id)
            _sa_zone_keys = self._get_sensor_zones(sensor_id) or [_sa_zone_key]
            _sa_zone_name = (
                self._storage.data.get("zones", {}).get(_sa_zone_key, {}).get("name")
                if _sa_zone_key != UNASSIGNED_ZONE else None
            )
            alert_context = {
                "sensor_id":   sensor_id,
                "sensor_name": sensor_name,
                "sensor_type": sensor_type,
                "zone_key":    _sa_zone_key,
                "zone_keys":   _sa_zone_keys,
                "zone":        _sa_zone_name,
                "event":       sensor_event,
                "state":       sensor_state,
                "mode":        event_mode or "disarmed",
                "camera_id":   payload.get("camera_id"),
                "camera_channel_id": payload.get("camera_channel_id"),
            }
            _sa_is_critical = getattr(_sa_manager, "sensor_event_is_critical", None)
            self._queue_side_effect(
                _CRITICAL_SENSOR_ALERT_LANE
                if callable(_sa_is_critical) and _sa_is_critical(alert_context) is True
                else _SENSOR_ALERT_LANE,
                lambda: _sa_manager.handle_sensor_event(alert_context),
                guard=execution_guard,
            )

        if was_alerted:
            self.hass.bus.async_fire(
                "home_alarm_sensor_restored",
                {
                    "sensor_id":   sensor_id,
                    "sensor_name": sensor_name,
                    "sensor_type": sensor_type,
                    "restored_at": now_dt.isoformat(timespec="seconds"),
                    "elapsed_days": _elapsed_before,
                },
            )
        # ──────────────────────────────────────────────────────────────────

        alarm_participation_allowed = (
            alarm_enabled_at_ingress
            and self._managed_sensor_allows_alarm(sensor_id)
            and not payload.get("suppress_alarm_trigger")
            and (payload.get("source_type") != "camera_detection" or bool(self._get_sensor_zones(sensor_id)))
        )
        _smart_arm_manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if _smart_arm_manager and alarm_participation_allowed:
            smart_arm_context = {
                "sensor_id": sensor_id,
                "sensor_name": sensor_name,
                "sensor_type": sensor_type,
                "event": sensor_event,
                "state": sensor_state,
                "alarm_state": event_mode or "disarmed",
                "entity_id": payload.get("entity_id"),
                "source_type": payload.get("source_type"),
                "source_id": payload.get("source_id"),
                "source_kind": self._smart_arm_source_kind(sensor_id),
                "previous_state_known": payload.get("previous_state_known"),
                "ts": ts,
                "raw": deepcopy(payload.get("raw") or {}) if isinstance(payload.get("raw"), dict) else {},
            }
            self._queue_side_effect(
                "smart_arm",
                lambda: _smart_arm_manager.async_handle_sensor_event(smart_arm_context),
                guard=lambda generation=getattr(self, "_state_generation", 0): (
                    getattr(self, "_state_generation", 0) == generation
                    and self._managed_sensor_allows_alarm(sensor_id)
                    and (execution_guard is None or execution_guard())
                ),
            )

        if execution_guard and not execution_guard():
            return
        if not alarm_participation_allowed:
            return
        if payload.get("suppress_alarm_trigger"):
            return

        if self._is_inactive_sensor_event(sensor_type, sensor_state, sensor_event):
            self._release_open_sensor_bypass(sensor_id)
            return

        if sensor_type == "remote":
            return

        if self._get_sensor_zone(sensor_id) == ALERT_ONLY_ZONE:
            return

        if self._state != STATE_TRIGGERED:
            # An Always on zone's sensor triggers in every state: Disarmed,
            # while arming, during an entry delay or armed. It never waits.
            _always_on_policy = self._sensor_mode_policy(sensor_id, self._mode)
            if _always_on_policy.get("always_on") and _always_on_policy.get("active"):
                await self._handle_always_on_activation(
                    payload,
                    sensor_id=sensor_id,
                    sensor_name=sensor_name,
                    sensor_type=sensor_type,
                    ts=ts,
                    mode_policy=_always_on_policy,
                    execution_guard=execution_guard,
                )
                return

        if self._state == STATE_DISARMED:
            return

        # Use the complete policy, including the managed-sensor enabled gate,
        # before either opening an incident or extending an existing one.
        # Activity/history above remains intentionally available for diagnostics.
        _mode_policy = None
        if self._state == STATE_TRIGGERED or self._state in ARMED_STATES:
            _mode_policy = self._sensor_mode_policy(sensor_id, self._mode)
            if not _mode_policy.get("active"):
                return

        if self._state == STATE_TRIGGERED:
            # Tested from Disarmed, every sensor counts as active here, so only
            # an Always on one (smoke, water) means more than someone walking by.
            if self._mode or _mode_policy.get("always_on"):
                self._treat_alarm_as_real()
            _ev_zone_key  = self._get_sensor_zone(sensor_id)
            _ev_zone_name = (
                self._storage.data.get("zones", {}).get(_ev_zone_key, {}).get("name")
                if _ev_zone_key != UNASSIGNED_ZONE else None
            )
            trigger_history_event = {
                "ts":          ts,
                "sensor":      sensor_name,
                "sensor_id":   sensor_id,
                "sensor_type": sensor_type,
                "zone":        _ev_zone_name,
                "context":     "triggered",
            }
            # Repeated activity can qualify for a still-triggered reminder only
            # at the exact event time. Early activity is deliberately not
            # latched for later delivery.
            event_dt = utcnow()
            reminder_context = {
                "sensor_id":   sensor_id,
                "sensor_name": sensor_name,
                "sensor_type": sensor_type,
                "zone":        _ev_zone_name,
                "zone_name":   _ev_zone_name,
                "event_time":  event_dt,
                "event_source": payload.get("source_type") or payload.get("source") or "sensor_event",
            }
            incident_id = self._alarm_incident_id
            self._queue_side_effect(
                "reminders", lambda: self._maybe_send_reminder(reminder_context),
                guard=lambda: self._state == STATE_TRIGGERED
                and self._alarm_incident_id == incident_id,
            )
            await self._append_trigger_history_best_effort(trigger_history_event)
            return

        # Only evaluate alarm triggering when fully armed
        if self._state not in ARMED_STATES:
            return

        # The policy was resolved above against the current canonical config.
        assert _mode_policy is not None
        if sensor_id in self._open_sensor_bypass_ids():
            # After an outage the old state is "unavailable", so use the last
            # real state, read with the binding's polarity.
            previous = payload.get("last_real_state") or (payload.get("raw") or {}).get("old_state")
            managed_sensor = self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
            event_only = sensor_is_one_way_contact(
                sensor_id, managed_sensor, self._storage.data.get("activity_log"),
            ) and self._mqtt_contact_state(sensor_id, managed_sensor) is None
            if event_only or binding_value_is_closed(
                payload.get("contact_binding"), previous, closed_values=_INACTIVE_SENSOR_STATES,
            ):
                # A one-way door cannot report a close, and HA bindings do not
                # always forward one: this report is a new opening.
                self._release_open_sensor_bypass(sensor_id)
            else:
                # Open when the alarm armed and not closed since: a repeated
                # "open" report (MQTT republish, RF retransmit) is not a new opening.
                return
        await self._handle_armed_sensor_activation(
            payload,
            sensor_id=sensor_id,
            sensor_name=sensor_name,
            sensor_type=sensor_type,
            ts=ts,
            mode_policy=_mode_policy,
            execution_guard=execution_guard,
        )

    def _clear_confirmation_pending(self) -> None:
        pending = getattr(self, "_confirmation_pending", None)
        if not pending:
            return
        for entry in pending.values():
            task = entry.get("task")
            if task is not None and not task.done():
                task.cancel()
        pending.clear()

    def _take_confirmation(self, policy: dict, *, sensor_id: str, sensor_name: str,
                           sensor_type: str, ts: str) -> dict | None:
        """Return the earlier trip this one confirms, or None and hold this one.

        A different sensor in the same zone within the window confirms. The
        same sensor again only restarts its own window.
        """
        if not isinstance(getattr(self, "_confirmation_pending", None), dict):
            self._confirmation_pending = {}
        pending = self._confirmation_pending
        window = int(policy.get("confirmation_window_seconds") or 0)
        zone_ids = [str(zone_id) for zone_id in policy.get("active_zone_ids") or []]
        now = time.monotonic()
        for zone_id in zone_ids:
            entry = pending.get(zone_id)
            if entry and entry["sensor_id"] != sensor_id and now - entry["at"] <= entry["window"]:
                self._clear_confirmation_pending()
                return entry
        for zone_id in zone_ids:
            old = pending.get(zone_id)
            if old and old.get("task") is not None and not old["task"].done():
                old["task"].cancel()
            entry = {
                "zone_id": zone_id, "sensor_id": sensor_id, "sensor_name": sensor_name,
                "sensor_type": sensor_type, "ts": ts, "at": now, "window": window,
            }
            entry["task"] = self._create_task(
                self._expire_confirmation(zone_id, entry),
                name=f"home_alarm_confirmation_{zone_id}",
            )
            pending[zone_id] = entry
        return None

    async def _expire_confirmation(self, zone_id: str, entry: dict) -> None:
        """A trip nobody confirmed: record it, never raise the alarm."""
        try:
            await asyncio.sleep(entry["window"])
        except asyncio.CancelledError:
            return
        pending = getattr(self, "_confirmation_pending", {})
        if pending.get(zone_id) is not entry:
            return
        pending.pop(zone_id, None)
        zone_name = str((self._storage.data.get("zones", {}).get(zone_id) or {}).get("name") or zone_id)
        try:
            await self._storage.log_activity(
                entry["sensor_id"], entry["sensor_type"], "unconfirmed", None, self._mode,
                entry["sensor_name"], source_context="two_sensor_confirmation",
            )
        except Exception:
            _LOGGER.exception("home_alarm: unconfirmed trip history append failed")
        try:
            self.hass.bus.async_fire(
                "home_alarm_unconfirmed_activity",
                {
                    "sensor_id": entry["sensor_id"], "sensor_name": entry["sensor_name"],
                    "zone_id": zone_id, "zone_name": zone_name,
                    "window_seconds": entry["window"], "mode": self._mode,
                    "first_trip_at": entry["ts"],
                },
            )
        except Exception:
            _LOGGER.exception("home_alarm: unconfirmed activity publication failed")

    async def _handle_always_on_activation(
        self,
        payload: dict,
        *,
        sensor_id: str,
        sensor_name: str,
        sensor_type: str,
        ts: str,
        mode_policy: dict,
        execution_guard=None,
    ) -> None:
        """Trigger at once for an Always on sensor, whatever the alarm state."""
        zone_records = self._storage.data.get("zones", {})
        zone_keys = list(mode_policy.get("active_zone_ids") or [])
        await self._trigger(
            [{
                "ts": ts,
                "sensor": sensor_name,
                "sensor_id": sensor_id,
                "sensor_type": sensor_type,
                **({"camera_id": payload.get("camera_id"),
                    "camera_channel_id": payload.get("camera_channel_id")}
                   if payload.get("source_type") == "camera_detection" else {}),
                "zone_key": mode_policy.get("selected_zone_id"),
                "zone_keys": zone_keys,
                "zone_names": [
                    str((zone_records.get(zone_id) or {}).get("name") or zone_id)
                    for zone_id in zone_keys
                ],
                "context": "always_on",
                "always_on": True,
            }], execution_guard=(lambda: not execution_guard()) if execution_guard else None
        )

    async def _handle_armed_sensor_activation(
        self,
        payload: dict,
        *,
        sensor_id: str,
        sensor_name: str,
        sensor_type: str,
        ts: str,
        mode_policy: dict,
        execution_guard=None,
    ) -> None:
        """Start the entry delay or trigger for an active sensor while armed."""
        _mode_policy = mode_policy
        if _mode_policy.get("confirmation_window_seconds"):
            earlier = self._take_confirmation(
                _mode_policy, sensor_id=sensor_id, sensor_name=sensor_name,
                sensor_type=sensor_type, ts=ts,
            )
            if earlier is None:
                return  # Held until a second sensor in the zone confirms it.
            first_policy = self._sensor_mode_policy(earlier["sensor_id"], self._mode)
            if first_policy.get("active") and int(first_policy.get("effective_delay_seconds") or 0) < int(
                    _mode_policy.get("effective_delay_seconds") or 0):
                # The confirmed pair uses the shorter of the two sensors' delays.
                _mode_policy = {**_mode_policy,
                                "effective_delay_seconds": first_policy.get("effective_delay_seconds")}
        mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})

        # Supported edits reject conflicting overlap delays. For restored or
        # externally modified data, the resolver defensively chooses instant,
        # otherwise the shortest active delay.
        _trigger_zone_key = _mode_policy["selected_zone_id"]
        _matched_zone_keys = list(_mode_policy.get("active_zone_ids") or [])
        _effective_delay = int(_mode_policy.get("effective_delay_seconds") or 0)
        _is_entry = _effective_delay > 0
        _eff_delay = _effective_delay if _is_entry else None
        _zone_records = self._storage.data.get("zones", {})
        _matched_zone_names = [
            str((_zone_records.get(zone_id) or {}).get("name") or zone_id)
            for zone_id in _matched_zone_keys
        ]

        if _is_entry:
            entry_delay_id = f"entry_{uuid4().hex[:12]}"
            if len(self._pending_events) < MAX_PENDING_ENTRY_EVENTS:
                self._pending_events.append({
                    "ts": ts,
                    "sensor": sensor_name,
                    "sensor_id": sensor_id,
                    "sensor_type": sensor_type,
                    **({"camera_id": payload.get("camera_id"),
                        "camera_channel_id": payload.get("camera_channel_id")}
                       if payload.get("source_type") == "camera_detection" else {}),
                    "zone_key": _trigger_zone_key,
                    "zone_keys": _matched_zone_keys,
                    "zone_names": _matched_zone_names,
                    "context": "entry",
                    "entry_delay_id": entry_delay_id,
                })

            entry_guard = (lambda: (execution_guard is None or execution_guard())
                           and (payload.get("source_type") != "camera_detection"
                                or bool(self._get_sensor_zones(sensor_id))))
            if not await self._start_entry_timer(_eff_delay, execution_guard=entry_guard):
                return
            await self._notify_entry_delay_started(
                {
                    "entry_delay_id": entry_delay_id,
                    "sensor_id": sensor_id,
                    "sensor_name": sensor_name,
                    "sensor_type": sensor_type,
                    "zone_key": _trigger_zone_key,
                    "zone_keys": _matched_zone_keys,
                    "zone_names": _matched_zone_names,
                    "ts": ts,
                },
                _eff_delay,
            )
            await self._start_trigger_history_best_effort(
                self._storage.data.get("last_armed"),
                sensor_name,
            )

        else:
            await self._trigger(
                [{
                    "ts": ts,
                    "sensor": sensor_name,
                    "sensor_id": sensor_id,
                    **({"camera_id": payload.get("camera_id"),
                        "camera_channel_id": payload.get("camera_channel_id")}
                       if payload.get("source_type") == "camera_detection" else {}),
                    "zone_key": _trigger_zone_key,
                    "zone_keys": _matched_zone_keys,
                    "zone_names": _matched_zone_names,
                    "context": "instant",
                }], execution_guard=(lambda: not execution_guard()) if execution_guard else None
            )

    async def _notify_entry_delay_started(self, event: dict, delay_override: int | None = None) -> None:
        """Emit the pre-alarm entry-delay notification once for this incident."""
        entry_delay_id = str(event.get("entry_delay_id") or "").strip()
        if entry_delay_id and self._entry_delay_notification_id == entry_delay_id:
            return
        self._entry_delay_notification_id = entry_delay_id or f"entry_{uuid4().hex[:12]}"
        self._alarm_incident_id = self._entry_delay_notification_id

        mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})
        try:
            remaining_seconds = int(delay_override if delay_override is not None else mode_cfg.get("entry_delay", 60))
        except (TypeError, ValueError):
            remaining_seconds = 60
        if self._deadline:
            remaining_seconds = max(0, int((self._deadline - utcnow()).total_seconds()))

        zone_key = event.get("zone_key")
        zone_name = (
            self._storage.data.get("zones", {}).get(zone_key, {}).get("name")
            if zone_key and zone_key != UNASSIGNED_ZONE else None
        )
        armed_mode = self._storage.data.get("last_armed") or self._mode or "armed"
        sensor_name = event.get("sensor_name") or event.get("sensor_id") or "Unknown sensor"
        sensor_id = event.get("sensor_id")
        context = {
            "incident_id": self._alarm_incident_id,
            "alarm_incident_id": self._alarm_incident_id,
            "entry_delay_id": self._entry_delay_notification_id,
            "sensor": sensor_name,
            "sensor_name": sensor_name,
            "sensor_id": sensor_id,
            "sensor_type": event.get("sensor_type"),
            "zone": zone_name,
            "zone_name": zone_name,
            "mode": armed_mode,
            "armed_mode": armed_mode,
            "alarm_state": armed_mode,
            "state": STATE_PENDING,
            "remaining_seconds": remaining_seconds,
            "severity": "warning",
            "source": "entry_delay",
        }

        self.hass.bus.async_fire(
            "home_alarm_entry_delay_started",
            {
                "alarm_entity": self.entity_id,
                "entry_delay_id": self._entry_delay_notification_id,
                "alarm_incident_id": self._alarm_incident_id,
                "sensor_id": sensor_id,
                "sensor_name": sensor_name,
                "sensor_type": event.get("sensor_type"),
                "zone": zone_name,
                "armed_mode": armed_mode,
                "remaining_seconds": remaining_seconds,
                "started_at": utcnow().isoformat(timespec="seconds"),
            },
        )
        try:
            await self._storage.log_user_activity(
                None,
                "entry_delay_started",
                "warning",
                details=str(sensor_name),
                extra={
                    "sensor_id": sensor_id,
                    "sensor_type": event.get("sensor_type"),
                    "zone": zone_name,
                    "armed_mode": armed_mode,
                    "remaining_seconds": remaining_seconds,
                    "entry_delay_id": self._entry_delay_notification_id,
                    "alarm_incident_id": self._alarm_incident_id,
                },
                defer_save=True,
            )
        except Exception:  # noqa: BLE001
            _LOGGER.debug("home_alarm: entry delay history logging failed", exc_info=True)

        incident_id = self._alarm_incident_id
        self._queue_side_effect(
            "entry_notifications",
            lambda: _async_send_notification(
                self.hass, self._storage, "entry_delay_started", context
            ),
            guard=lambda: self._state == STATE_PENDING
            and self._alarm_incident_id == incident_id,
        )


    async def _start_trigger_history_best_effort(self, mode: str | None, sensor: str) -> None:
        try:
            if (
                not self._storage.data.get("alarm_triggers")
                or self._storage.data["alarm_triggers"][-1].get("closed")
                or self._storage.data["alarm_triggers"][-1].get("incident_id") != getattr(self, "_alarm_incident_id", None)
            ):
                await self._storage.start_trigger(mode, sensor, defer_save=True,
                                                  incident_id=getattr(self, "_alarm_incident_id", None))
        except Exception:
            _LOGGER.exception(
                "home_alarm: trigger-history start failed; runtime alarm processing continues"
            )
            self._schedule_trigger_history_retry("alarm_trigger_history_start")

    async def _append_trigger_history_best_effort(self, event: dict) -> None:
        try:
            await self._storage.append_trigger_event(event)
        except Exception:
            _LOGGER.exception(
                "home_alarm: trigger-history append failed; runtime alarm processing continues"
            )
            self._schedule_trigger_history_retry("alarm_trigger_history_append")

    def _schedule_trigger_history_retry(self, operation: str) -> None:
        scheduler = getattr(self._storage, "schedule_save", None)
        if not callable(scheduler):
            return
        try:
            scheduler(
                emit_config_changed=False,
                changed_domains={"history"},
                operation=operation,
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: could not enqueue trigger-history persistence retry"
            )

    async def _persist_trigger_history_best_effort(
        self,
        *,
        mode: str | None,
        initial: str,
        events: list[dict],
    ) -> None:
        await self._start_trigger_history_best_effort(mode, initial)
        try:
            triggers = self._storage.data.get("alarm_triggers") or []
            if triggers and not triggers[-1].get("closed"):
                triggers[-1]["events"] = deepcopy(events)
                recorder = getattr(self._storage, "record_history_change", None)
                if callable(recorder):
                    recorder(("alarm_triggers", len(triggers) - 1, "events"))
                await self._persist_runtime_best_effort("alarm_trigger_history")
        except Exception:
            _LOGGER.exception(
                "home_alarm: trigger-history persistence failed; runtime alarm processing continues"
            )
            self._schedule_trigger_history_retry("alarm_trigger_history")

    async def _start_entry_timer(
        self,
        delay_override: int | None = None,
        *,
        set_state: bool = True,
        deadline_at: datetime | None = None,
        persist_metadata: bool = True,
        execution_guard=None,
    ) -> bool:
        generation = getattr(self, "_state_generation", 0)
        return await self._run_transition_serialized(
            lambda: self._start_entry_timer_locked(
                delay_override, set_state=set_state, deadline_at=deadline_at,
                persist_metadata=persist_metadata, expected_generation=generation,
                execution_guard=execution_guard,
            )
        )

    async def _start_entry_timer_locked(
        self, delay_override=None, *, set_state=True, deadline_at=None,
        persist_metadata=True, expected_generation, execution_guard=None,
    ) -> bool:
        if (
            getattr(self, "_removed", False)
            or getattr(self, "_state_generation", 0) != expected_generation
            or self._state not in {*ARMED_STATES, STATE_PENDING}
            or (execution_guard is not None and not execution_guard())
        ):
            return False
        # First event wins. Concurrent normalized sensor tasks can all observe
        # the alarm as armed before the first task finishes setting PENDING.
        # Replacing the deadline here would let an event burst postpone alarm
        # activation and would create a new timer for every racing event.
        if (
            deadline_at is None
            and self._entry_transition_id
            and self._deadline is not None
        ):
            return False
        mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})
        raw_delay = delay_override if delay_override is not None else mode_cfg.get("entry_delay", 60)
        try:
            delay = float(raw_delay or 0)
            if not math.isfinite(delay) or not 0 <= delay <= 3600:
                raise ValueError("invalid entry delay")
        except (TypeError, ValueError, OverflowError):
            _LOGGER.error("home_alarm: invalid entry delay; triggering without delay")
            delay = 0.0
        started_at = utcnow()
        resolved_deadline = deadline_at or (started_at + timedelta(seconds=delay))
        self._deadline = resolved_deadline

        transition_id = (
            getattr(self, "_entry_transition_id", None)
            or (str(self._pending_events[0].get("entry_delay_id") or "") if self._pending_events else "")
            or f"entry_{uuid4().hex[:12]}"
        )
        self._entry_transition_id = transition_id
        if persist_metadata:
            self._store_entry_transition_metadata(
                transition_id=transition_id,
                started_at=started_at,
                deadline_at=resolved_deadline,
            )
        if set_state and self._state != STATE_PENDING:
            await self._set_state(STATE_PENDING, "entry", persist_operation="entry_delay_started")

        existing = self._entry_task
        if existing and not existing.done() and existing is not asyncio.current_task():
            existing.cancel()

        async def timer():
            remaining = max(0.0, (resolved_deadline - utcnow()).total_seconds())
            if remaining:
                await asyncio.sleep(remaining)
            if (
                self._state == STATE_PENDING
                and self._entry_transition_id == transition_id
            ):
                await self._trigger(self._pending_events.copy())

        self._create_observed_task(
            "_entry_task",
            timer(),
            name=f"home_alarm_entry_{transition_id}",
            failure_context="entry_delay",
        )
        return True

    # ─────────────────────────────
    # Triggering + watchdog
    # ─────────────────────────────

    def _eligible_alarm_trigger_events(self, events) -> list[dict]:
        """Return only events that currently retain alarm authority.

        Empty event lists are reserved for explicit internal recovery. Individual
        records fail closed unless they are an explicit SOS event or identify a
        currently active sensor.
        """
        eligible: list[dict] = []
        for event in events or []:
            if not isinstance(event, dict):
                continue
            sensor_id = str(event.get("sensor_id") or "").strip()
            if event.get("camera_id") or event.get("camera_channel_id"):
                camera = (
                    self._storage.data.get("camera_registry", {}).get("cameras", {})
                    .get(str(event.get("camera_id") or ""))
                )
                channel = (camera or {}).get("channels", {}).get(
                    str(event.get("camera_channel_id") or ""),
                )
                sensor = self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
                if not (
                    isinstance(camera, dict) and camera.get("lifecycle") == "managed"
                    and isinstance(channel, dict)
                    and (channel.get("alarm_enabled") is True or
                         "alarm_enabled" not in channel and channel.get("destination") == "alarm_sensor")
                    and channel.get("sensor_id") == sensor_id
                    and isinstance(sensor, dict) and sensor.get("origin") == "camera"
                    and bool(self._get_sensor_zones(sensor_id))
                ):
                    continue
            if str(event.get("event") or "").strip().lower() == "sos":
                # SOS credentials, buttons, and HA entities are independent
                # emergency authorities and do not identify a managed sensor.
                # If an SOS record does identify one, disabling that sensor is
                # still an absolute revocation of its alarm authority.
                if not sensor_id or self._managed_sensor_allows_alarm(sensor_id):
                    eligible.append(event)
                continue
            if sensor_id and self._is_sensor_active(sensor_id, self._mode):
                eligible.append(event)
        return eligible

    def _has_always_on_event(self, events) -> bool:
        """Whether an event comes from a sensor that is in an Always on zone now."""
        for event in events or []:
            if not isinstance(event, dict) or event.get("always_on") is not True:
                continue
            sensor_id = str(event.get("sensor_id") or "").strip()
            if not sensor_id:
                continue
            policy = self._sensor_mode_policy(sensor_id, self._mode)
            if policy.get("always_on") and policy.get("active"):
                return True
        return False

    async def _trigger(self, events, *, execution_guard=None, sos_test=False):
        generation = getattr(self, "_state_generation", 0)
        return await self._run_transition_serialized(
            lambda: self._trigger_locked(
                events, execution_guard=execution_guard, expected_generation=generation,
                sos_test=sos_test,
            )
        )

    async def _trigger_locked(
        self, events, *, execution_guard=None, expected_generation=None, sos_test=False,
    ):
        sos_trigger = any(
            isinstance(event, dict) and str(event.get("event") or "").lower() == "sos"
            for event in (events or [])
        )
        if self._state == STATE_TRIGGERED and not sos_trigger:
            # Before the checks below: a sensor that waited behind an SOS test
            # is dropped as stale, but it still makes the alarm real.
            self._treat_alarm_as_real()
        if getattr(self, "_removed", False) or (
            expected_generation is not None
            and getattr(self, "_state_generation", 0) != expected_generation
        ):
            return False
        if execution_guard and execution_guard():
            return False
        if self._guided_test_blocks_live_actions():
            return False
        always_on_trigger = self._has_always_on_event(events)
        if events:
            eligible_events = self._eligible_alarm_trigger_events(events)
            if not eligible_events:
                if self._state == STATE_PENDING and self._mode in ARMED_STATES:
                    await self._cancel_all_timers(max_wait=0)
                    self._clear_entry_transition_metadata()
                    self._pending_events.clear()
                    # _set_state reports this incident as ended, then forgets it.
                    await self._set_state(
                        self._mode,
                        "entry_cancelled_sensor_inactive",
                        persist_operation="entry_delay_policy_cancelled",
                    )
                return False
            events = eligible_events
        if self._state not in {*ARMED_STATES, STATE_PENDING} and not sos_trigger and not always_on_trigger:
            _LOGGER.debug(
                "home_alarm: stale trigger request ignored state=%s",
                self._state,
            )
            return False
        if self._state == STATE_TRIGGERED:
            # Repeated SOS keeps its own incident events, but must not restart
            # the active alarm's watchdog or resend its initial notification.
            return True
        await self._cancel_all_timers(max_wait=0)
        # Timer cancellation yields to the event loop. Re-check sensor authority
        # at the actual state-commit boundary so a concurrent disable, zone
        # removal, or mode exclusion cannot race the earlier eligibility check.
        if events:
            events = self._eligible_alarm_trigger_events(events)
            if not events:
                if self._state == STATE_PENDING and self._mode in ARMED_STATES:
                    self._clear_entry_transition_metadata()
                    self._pending_events.clear()
                    await self._set_state(
                        self._mode,
                        "entry_cancelled_sensor_inactive",
                        persist_operation="entry_delay_policy_cancelled",
                    )
                return False
        # Re-checked after the await above: the zone may have changed meanwhile.
        always_on_trigger = self._has_always_on_event(events)
        if self._state not in {*ARMED_STATES, STATE_PENDING} and not sos_trigger and not always_on_trigger:
            return False
        trigger_source = "always_on" if always_on_trigger else "sos" if sos_trigger else "sensor"
        armed_mode = self._storage.data.get("last_armed") or self._mode
        entry_incident_id = ""
        if events:
            entry_incident_id = str(events[0].get("entry_delay_id") or "").strip()
        self._alarm_incident_id = entry_incident_id or getattr(self, "_alarm_incident_id", None) or f"alarm_{uuid4().hex[:12]}"
        if sos_test and self._state != STATE_PENDING:
            # Set with the state change, so a real sensor right after it wins.
            self._storage.data.setdefault("security_runtime", {})[
                "alarm_test_incident_id"] = self._alarm_incident_id
        self._entry_delay_notification_id = None
        self._clear_entry_transition_metadata()
        self._deadline = None
        await self._set_state(STATE_TRIGGERED, "triggered", persist_operation="alarm_triggered_runtime")

        # Anchor reminder state to the actual moment the alarm entered TRIGGERED.
        # The first reminder is due from this timestamp only; repeated sensor
        # activity while triggered must not postpone that first due time.
        _now = utcnow()
        self._snapshot_alarm_incident_notification_context(armed_mode, _now)
        self._trigger_started_at   = _now
        delay = self._trigger_reminder_delay_seconds()
        self._first_reminder_due_at = (
            _now + timedelta(seconds=delay)
            if delay is not None
            else None
        )
        self._last_reminder_ts     = None
        self._last_sensor_event_ts = None
        self._watchdog_expired_at  = None

        initial = events[0]["sensor"] if events else "—"
        initial_id = events[0].get("sensor_id", "") if events else ""
        initial_type = events[0].get("sensor_type", "") if events else ""
        zone_key  = events[0].get("zone_key") if events and events[0].get("zone_key") else (self._get_sensor_zone(initial_id) if initial_id else None)
        zone_name = (
            self._storage.data.get("zones", {}).get(zone_key, {}).get("name")
            if zone_key else None
        )
        self._trigger_initial_sensor_data = {
            **self._alarm_incident_delivery_context(),
            "incident_id": self._alarm_incident_id,
            "alarm_incident_id": self._alarm_incident_id,
            "sensor_id": initial_id,
            "sensor_name": initial,
            "sensor": initial,
            "sensor_type": initial_type,
            "zone": zone_name,
            "zone_name": zone_name,
            "mode": armed_mode,
            "trigger_source": trigger_source,
        }
        self._last_ignored_reminder_activity = None
        _LOGGER.debug(
            "home_alarm: still-triggered reminder initialized sensor_id=%s sensor=%s from_entry_delay=%s triggered_at=%s first_activity_eligible_at=%s delay=%s",
            initial_id,
            initial,
            bool(events and events[0].get("context") == "entry"),
            self._trigger_started_at.isoformat(timespec="seconds"),
            self._first_reminder_due_at.isoformat(timespec="seconds") if self._first_reminder_due_at else None,
            delay,
        )

        try:
            _fire_internal_bus_event(
                self.hass,
                "home_alarm_triggered",
                {
                    **self._alarm_incident_delivery_context(),
                    "alarm_entity":      self.entity_id,
                    "armed_mode":        armed_mode,
                    "triggered_at":      utcnow().isoformat(timespec="seconds"),
                    "incident_id":       self._alarm_incident_id,
                    "alarm_incident_id": self._alarm_incident_id,
                    "initial_sensor":    initial,
                    "initial_sensor_id": initial_id,
                    "initial_sensor_type": initial_type,
                    "source": "entry_delay_expired" if entry_incident_id else "alarm_triggered",
                    "trigger_source":    trigger_source,
                    "zone":              zone_name,
                    "sensors":           [e.get("sensor") for e in events],
                    "notification_already_sent": False,
                },
            )
        except Exception:
            _LOGGER.exception("home_alarm: alarm-triggered event publication failed")
        try:
            self._emit_card_update(
                "triggered",
                {"sensor_id": initial_id, "sensor_name": initial},
            )
        except Exception:
            _LOGGER.exception("home_alarm: alarm-triggered card update failed")

        await self._start_trigger_watchdog()
        self._store_trigger_runtime_metadata()
        await self._persist_runtime_best_effort("alarm_trigger_runtime_started")
        self._start_trigger_reminder_loop()
        self._pending_events.clear()
        await self._persist_trigger_history_best_effort(
            mode=armed_mode,
            initial=initial,
            events=events,
        )
        return True

    async def _start_trigger_watchdog(
        self,
        *,
        deadline_at: datetime | None = None,
        expired_at: datetime | None = None,
    ):
        mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})
        try:
            delay = float(mode_cfg.get("trigger_delay", 300) or 0)
            if not math.isfinite(delay) or not 0 <= delay <= 86400:
                raise ValueError("invalid trigger duration")
        except (TypeError, ValueError, OverflowError):
            _LOGGER.error("home_alarm: invalid trigger duration; using 300 seconds")
            delay = 300.0
        watchdog_retrigger = mode_cfg.get("watchdog_retrigger", False)
        existing = self._trigger_task
        if existing and not existing.done() and existing is not asyncio.current_task():
            existing.cancel()
        if expired_at is not None and not watchdog_retrigger:
            self._watchdog_expired_at = expired_at
            self._deadline = None
            self._trigger_task = None
            return

        resolved_deadline = deadline_at or (utcnow() + timedelta(seconds=delay))
        self._deadline = resolved_deadline

        generation = getattr(self, "_state_generation", 0)
        incident_id = self._alarm_incident_id

        async def expire_locked():
            if (
                getattr(self, "_removed", False)
                or self._state != STATE_TRIGGERED
                or getattr(self, "_state_generation", 0) != generation
                or self._alarm_incident_id != incident_id
            ):
                return
            if watchdog_retrigger:
                try:
                    if (
                        self._storage.data.get("alarm_triggers")
                        and not self._storage.data["alarm_triggers"][-1].get("closed")
                    ):
                        await self._storage.close_trigger(defer_save=True)
                except Exception:
                    _LOGGER.exception(
                        "home_alarm: trigger-history close failed; watchdog state recovery continues"
                    )
                    self._schedule_trigger_history_retry("alarm_trigger_history_close")
                restore = self._storage.data.get("last_armed")
                if restore in ARMED_STATES and self._state == STATE_TRIGGERED:
                    self._mode = restore
                    self._deadline = None
                    await self._set_state(
                        restore,
                        "armed",
                        persist_operation="trigger_watchdog_restore",
                    )
            else:
                self._watchdog_expired_at = expired_at or resolved_deadline
                self._deadline = None
                self._store_trigger_runtime_metadata()
                await self._persist_runtime_best_effort("trigger_watchdog_expired")
                _LOGGER.debug(
                    "home_alarm: trigger watchdog expired; still-triggered reminders are eligible"
                )

        async def timer():
            remaining = max(0.0, (resolved_deadline - utcnow()).total_seconds())
            if remaining:
                await asyncio.sleep(remaining)
            await self._run_transition_serialized(expire_locked)

        self._create_observed_task(
            "_trigger_task",
            timer(),
            name=f"home_alarm_trigger_watchdog_{self._alarm_incident_id or uuid4().hex[:8]}",
            failure_context="trigger_watchdog",
        )

    def _trigger_reminder_delay_seconds(self) -> float | None:
        reminder = (
            self._storage.data
            .get("notifications", {})
            .get("reminder", {})
        )
        if not reminder.get("enabled"):
            return None
        if reminder.get("use_watchdog_delay", True):
            mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})
            try:
                return max(1.0, float(mode_cfg.get("trigger_delay", 300)))
            except (TypeError, ValueError):
                return 300.0
        try:
            return max(1.0, float(reminder.get("delay_seconds", 300)))
        except (TypeError, ValueError):
            return 300.0

    def _trigger_reminder_requires_new_event(self) -> bool:
        reminder = (
            self._storage.data
            .get("notifications", {})
            .get("reminder", {})
        )
        return reminder.get("require_new_event", True) is not False

    def _seconds_until_next_reminder_check(self) -> float:
        delay = self._trigger_reminder_delay_seconds()
        if delay is None or self._state != STATE_TRIGGERED:
            return 30.0
        reminder = (
            self._storage.data
            .get("notifications", {})
            .get("reminder", {})
        )
        now = utcnow()
        if reminder.get("use_watchdog_delay", True) and self._watchdog_expired_at is None:
            if self._deadline:
                return max(0.0, min(60.0, (self._deadline - now).total_seconds()))
            return min(60.0, delay)
        if self._last_reminder_ts is not None:
            due_at = self._last_reminder_ts + timedelta(seconds=delay)
        else:
            due_at = self._first_reminder_due_at
            if due_at is None and self._trigger_started_at is not None:
                due_at = self._trigger_started_at + timedelta(seconds=delay)
        if due_at is None:
            return 30.0
        due_in = (due_at - now).total_seconds()
        return max(0.0, min(60.0, due_in))

    def _start_trigger_reminder_loop(self) -> None:
        if self._reminder_task and not self._reminder_task.done():
            self._reminder_task.cancel()
        self._reminder_task = None
        if not self._trigger_reminder_requires_new_event():
            self._create_observed_task(
                "_reminder_task",
                self._trigger_reminder_loop(),
                name=f"home_alarm_trigger_reminder_{self._alarm_incident_id or uuid4().hex[:8]}",
                failure_context="trigger_reminder",
            )
            _LOGGER.debug(
                "home_alarm: still-triggered timer reminder loop started triggered_at=%s first_due_at=%s",
                self._trigger_started_at.isoformat(timespec="seconds") if self._trigger_started_at else None,
                self._first_reminder_due_at.isoformat(timespec="seconds") if self._first_reminder_due_at else None,
            )
            return
        if self._state == STATE_TRIGGERED and self._first_reminder_due_at is not None:
            _LOGGER.debug(
                "home_alarm: still-triggered reminder eligible after cooldown; waiting for new activity triggered_at=%s eligible_at=%s",
                self._trigger_started_at.isoformat(timespec="seconds") if self._trigger_started_at else None,
                self._first_reminder_due_at.isoformat(timespec="seconds"),
            )

    async def _trigger_reminder_loop(self) -> None:
        """Timer reminder loop used only when new activity is not required."""
        generation = getattr(self, "_state_generation", 0)
        started_at = self._trigger_started_at
        try:
            while (
                self._state == STATE_TRIGGERED
                and getattr(self, "_state_generation", 0) == generation
                and self._trigger_started_at == started_at
                and not getattr(self, "_removed", False)
            ):
                if self._trigger_reminder_requires_new_event():
                    return
                wait = self._seconds_until_next_reminder_check()
                if wait > 0.05:
                    await asyncio.sleep(wait)
                    continue
                sensor_data = dict(self._trigger_initial_sensor_data or {})
                sensor_data["event_time"] = utcnow()
                sensor_data.setdefault("event_source", "timer_reminder")
                sent = await self._maybe_send_reminder(sensor_data)
                if (
                    getattr(self, "_state_generation", 0) != generation
                    or self._trigger_started_at != started_at
                ):
                    return
                await asyncio.sleep(self._seconds_until_next_reminder_check() if sent else 30.0)
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001
            _LOGGER.exception("home_alarm: still-triggered timer reminder loop failed")

    async def _maybe_send_reminder(self, sensor_data: dict) -> bool:
        # Only one delivery may advance reminder state for an incident. A late
        # result must not repopulate runtime metadata after disarm or retrigger.
        if getattr(self, "_reminder_in_flight", None) is not None:
            return False
        claim = object()
        self._reminder_in_flight = claim
        try:
            return await self._send_reminder_for_incident(sensor_data)
        finally:
            if self._reminder_in_flight is claim:
                self._reminder_in_flight = None

    async def _send_reminder_for_incident(self, sensor_data: dict) -> bool:
        """Send a still-triggered reminder when its configured mode allows it.

        By default the reminder is activity-driven: early activity is ignored
        for delivery and must not be queued. When require_new_event is disabled,
        the same engine can also act as a timer reminder.
        """
        generation = getattr(self, "_state_generation", 0)
        started_at = self._trigger_started_at
        reminder = (
            self._storage.data
            .get("notifications", {})
            .get("reminder", {})
        )
        if not reminder.get("enabled"):
            return False

        if self._state != STATE_TRIGGERED:
            return False

        require_new_event = self._trigger_reminder_requires_new_event()
        sensor_id = str(sensor_data.get("sensor_id") or "").strip()
        if require_new_event and not sensor_id:
            _LOGGER.debug(
                "home_alarm: still-triggered reminder ignored due to stale/resync activity alarm_id=%s event_source=%s",
                getattr(self, "_alarm_incident_id", None),
                sensor_data.get("event_source"),
            )
            return False

        # Guard: reminder timestamps must have been initialised by _trigger()
        if self._trigger_started_at is None:
            _LOGGER.debug(
                "home_alarm: reminder skipped reason=no_trigger_lifecycle state=%s",
                self._state,
            )
            return False

        # Guard: reminders only apply when watchdog_retrigger is False.
        # When retrigger=True the alarm auto-resets to armed state on timeout
        # (leaving TRIGGERED), so reminders are never relevant in that mode.
        mode_cfg = self._storage.data.get("modes", {}).get(self._mode, {})
        if mode_cfg.get("watchdog_retrigger", False):
            _LOGGER.debug(
                "home_alarm: reminder skipped reason=watchdog_retrigger mode=%s",
                self._mode,
            )
            return False

        # Guard: when the user chose watchdog-based reminders, the watchdog
        # must expire before reminders are eligible. Custom reminder delays
        # count from the actual triggered time.
        if reminder.get("use_watchdog_delay", True) and self._watchdog_expired_at is None:
            _LOGGER.debug(
                "home_alarm: reminder skipped reason=waiting_for_watchdog state=%s triggered_at=%s deadline=%s",
                self._state,
                self._trigger_started_at.isoformat(timespec="seconds") if self._trigger_started_at else None,
                self._deadline.isoformat(timespec="seconds") if self._deadline else None,
            )
            return False

        delay = self._trigger_reminder_delay_seconds()
        if delay is None:
            return False

        now = utcnow()
        event_time = sensor_data.get("event_time")
        if not isinstance(event_time, datetime):
            event_time = now

        if self._last_reminder_ts is not None:
            due_at = self._last_reminder_ts + timedelta(seconds=delay)
        else:
            due_at = self._first_reminder_due_at or (self._trigger_started_at + timedelta(seconds=delay))

        _LOGGER.debug(
            "home_alarm: still-triggered reminder gate state=%s mode=%s require_new_event=%s now=%s event_time=%s triggered_at=%s eligible_at=%s last_reminder=%s last_sensor_event=%s sensor_id=%s event_source=%s actionable_enabled=%s notification_event_type=%s",
            self._state,
            self._mode,
            require_new_event,
            now.isoformat(timespec="seconds"),
            event_time.isoformat(timespec="seconds"),
            self._trigger_started_at.isoformat(timespec="seconds") if self._trigger_started_at else None,
            due_at.isoformat(timespec="seconds") if due_at else None,
            self._last_reminder_ts.isoformat(timespec="seconds") if self._last_reminder_ts else None,
            self._last_sensor_event_ts.isoformat(timespec="seconds") if self._last_sensor_event_ts else None,
            sensor_id,
            sensor_data.get("event_source"),
            bool(self._storage.data.get("notifications", {}).get("actionable", {}).get("enabled")),
            "alarm_still_triggered_reminder",
        )

        # Gate — first eligibility is anchored to triggered_at; repeat
        # eligibility is anchored to the last reminder sent. Early activity is
        # not retained for later delivery when activity mode is enabled.
        if event_time < due_at:
            seconds_remaining = max(0, int((due_at - event_time).total_seconds()))
            self._last_ignored_reminder_activity = {
                "alarm_id": getattr(self, "_alarm_incident_id", None),
                "sensor_id": sensor_id,
                "sensor_name": sensor_data.get("sensor_name"),
                "event_time": event_time.isoformat(timespec="seconds"),
                "eligible_at": due_at.isoformat(timespec="seconds"),
                "seconds_remaining": seconds_remaining,
                "reason": "cooldown_not_elapsed",
            }
            _LOGGER.debug(
                "home_alarm: still-triggered reminder activity ignored before cooldown alarm_id=%s sensor_id=%s sensor_name=%s event_time=%s eligible_at=%s seconds_remaining=%s",
                getattr(self, "_alarm_incident_id", None),
                sensor_id,
                sensor_data.get("sensor_name"),
                event_time.isoformat(timespec="seconds"),
                due_at.isoformat(timespec="seconds"),
                seconds_remaining,
            )
            return False

        self._last_sensor_event_ts = event_time
        duration = int((event_time - self._trigger_started_at).total_seconds())

        alarm_incident_id = getattr(self, "_alarm_incident_id", None)

        # Emit dedicated HA event so external automations can hook in
        self.hass.bus.async_fire(
            "home_alarm_alarm_still_triggered",
            {
                **self._alarm_incident_delivery_context(),
                "incident_id": alarm_incident_id,
                "alarm_incident_id": alarm_incident_id,
                "sensor_id":   sensor_data.get("sensor_id"),
                "sensor_name": sensor_data.get("sensor_name"),
                "sensor_type": sensor_data.get("sensor_type"),
                "duration":    duration,
                "since":       self._trigger_started_at.isoformat(timespec="seconds"),
                "last_event":  event_time.isoformat(timespec="seconds"),
                "mode":        self._mode,
            },
        )

        # Deliver via the existing notification engine using the canonical
        # still-triggered reminder event. Notification rules retain compatibility
        # with older alarm_triggered targets.
        try:
            delivery_reports: dict[str, dict] = {}
            target_ids = await _async_send_notification(
                self.hass,
                self._storage,
                "alarm_still_triggered_reminder",
                {
                    **self._alarm_incident_delivery_context(),
                    "incident_id": alarm_incident_id,
                    "alarm_incident_id": alarm_incident_id,
                    "sensor":      sensor_data.get("sensor_name") or sensor_data.get("sensor") or "?",
                    "sensor_name": sensor_data.get("sensor_name") or sensor_data.get("sensor") or "?",
                    "sensor_id":   sensor_data.get("sensor_id"),
                    "sensor_type": sensor_data.get("sensor_type"),
                    "zone":        sensor_data.get("zone"),
                    "zone_name":   sensor_data.get("zone_name") or sensor_data.get("zone"),
                    "mode":        self._mode or "?",
                    "alarm_state": STATE_TRIGGERED,
                    "duration":    duration,
                    "severity":    "critical",
                    "is_reminder": True,
                },
                # One failing phone must not hide the phones that did get the
                # reminder: success is decided from the accepted targets, so
                # the cooldown advances whenever anyone was reminded.
                propagate_target_errors=False,
                delivery_reports=delivery_reports,
            )
            accepted_targets = {
                device_id
                for device_id, report in delivery_reports.items()
                if isinstance(report, dict) and report.get("accepted") is True
            }
            if not accepted_targets:
                _LOGGER.debug(
                    "home_alarm: reminder suppressed reason=no_delivery notification_event_type=alarm_still_triggered_reminder sensor_id=%s",
                    sensor_data.get("sensor_id"),
                )
                return False
            _LOGGER.debug(
                "home_alarm: still-triggered reminder sent after qualifying activity notification_event_type=alarm_still_triggered_reminder alarm_id=%s sensor_id=%s duration=%s next_activity_eligible_at=%s targets=%s",
                alarm_incident_id,
                sensor_id,
                duration,
                (event_time + timedelta(seconds=delay)).isoformat(timespec="seconds"),
                sorted(accepted_targets),
            )
        except Exception:  # noqa: BLE001
            _LOGGER.debug("home_alarm: reminder delivery failed", exc_info=True)
            return False  # Notification failure must never affect alarm state

        if (
            getattr(self, "_removed", False)
            or self._state != STATE_TRIGGERED
            or getattr(self, "_state_generation", 0) != generation
            or self._trigger_started_at != started_at
            or getattr(self, "_alarm_incident_id", None) != alarm_incident_id
        ):
            return False

        # Advance the reminder timestamp so the delay resets from now
        self._last_reminder_ts = event_time
        self._last_ignored_reminder_activity = None
        self._store_trigger_runtime_metadata()
        await self._persist_runtime_best_effort("trigger_reminder_advanced")
        return True

    async def _cancel_all_timers(self, *, max_wait: float | None = None):
        current_task = asyncio.current_task()
        cancelled_tasks = []
        for task in (self._exit_task, self._entry_task, self._trigger_task, self._reminder_task):
            if task and not task.done():
                if task is current_task:
                    continue
                task.cancel()
                cancelled_tasks.append(task)

        if cancelled_tasks and max_wait is None:
            await asyncio.gather(*cancelled_tasks, return_exceptions=True)
        elif cancelled_tasks and max_wait > 0:
            _, pending = await asyncio.wait(cancelled_tasks, timeout=max_wait)
            if pending:
                _LOGGER.warning(
                    "home_alarm: proceeding with disarm after timer cancellation grace "
                    "expired pending_tasks=%s grace_seconds=%s",
                    len(pending),
                    max_wait,
                )

        self._exit_task = None
        self._entry_task = None
        self._trigger_task = None
        self._reminder_task = None
        self._deadline = None
