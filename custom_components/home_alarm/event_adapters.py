"""event_adapters.py — HA entity-state adapters for the alarm sensor pipeline.

Registers listeners for:
  - Managed sensors with ha_entity_state bindings
  - Input-adapter recipes (Sensor Sources)
  - External event sources (custom HA event types with user-defined field mappings)

All state changes are normalized into the unified sensor event payload and
forwarded to HomeAlarm._process_normalized_sensor_event().
"""

import asyncio
import logging

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.event import async_track_state_change_filtered, TrackStates
from homeassistant.util.dt import utcnow

from .const import (
    SENSOR_TYPE_EVENT_LABELS as _SENSOR_TYPE_EVENTS,
    STATEFUL_SENSOR_TYPES as _STATEFUL_SENSOR_TYPES,
)
from .external_event_contract import (
    validate_external_event_sources,
    validate_input_adapters,
)
from .sensor_states import is_tamper_signal
from .open_sensors import (
    UNRELIABLE_ENTITY_STATES,
    active_report_state,
    binding_value_is_closed,
    inactive_report_word,
    is_attribute_only_update,
    is_real_entity_state,
    reads_as_contact,
    reconnect_is_unchanged,
)

_LOGGER = logging.getLogger(__name__)

MAX_EXTERNAL_EVENT_SENSOR_ID_LENGTH = 128
MAX_EXTERNAL_EVENT_LABEL_LENGTH = 128
MAX_EXTERNAL_EVENT_STATE_LENGTH = 128
MAX_AUTO_DISCOVERED_EXTERNAL_SENSORS = 512


def _bounded_external_text(value, limit: int) -> str:
    """Normalize untrusted event text before it reaches persistent keys/history."""
    text = "".join(
        character for character in str(value or "")
        if character >= " " and character != "\x7f"
    ).strip()
    return text[:limit]

def _state_set(values) -> set[str]:
    return {str(value) for value in (values or []) if str(value)}


def _apply_reconnect_context(
    payload: dict, old_value, last_real, unchanged: bool, *, attribute_only: bool = False,
) -> dict:
    """Mark a sensor event that repeats a state instead of changing it.

    An unchanged return from an outage or an attribute-only update still
    reaches history and sensor health, but it is not a new activation. A real
    change after an outage carries the state it changed from, because the
    immediate old state (``unavailable``) says nothing about the sensor.
    """
    if unchanged or attribute_only:
        payload.update({
            "source_context": "attribute_only" if attribute_only else "reconnect_unchanged",
            "suppress_alarm_trigger": True,
            "suppress_sensor_alerts": True,
        })
    elif old_value is None or str(old_value).strip().lower() in UNRELIABLE_ENTITY_STATES:
        if last_real is not None:
            payload["last_real_state"] = last_real
        elif not (payload["entity_id"].startswith("event.") and old_value == "unknown"):
            # Still an alarm event, but no proof that anything changed. (An
            # event entity is "unknown" until its first real event.)
            payload["previous_state_known"] = False
    return payload


class EventAdapterManager:
    """Manages HA entity-state listeners for external alarm sensor sources.

    Call async_setup() after the alarm entity is ready.
    Call async_reload() whenever sensor_manager config changes.
    Call async_teardown() during integration unload.
    """

    def __init__(self, hass: HomeAssistant, storage, alarm_entity):
        self._hass         = hass
        self._storage      = storage
        self._alarm_entity = alarm_entity
        self._unsubs: list = []
        self._tasks: set[asyncio.Task] = set()
        self._lifecycle_lock = asyncio.Lock()
        self._tearing_down = False
        # Last real (non-outage) state per listener. Kept across reloads, which
        # can happen during an outage; not persisted across a restart.
        self._last_real_states: dict[tuple[str, str, str], str] = {}
        self._registered_state_keys: set[tuple[str, str, str]] = set()

    def _seed_real_state(self, key: tuple[str, str, str], entity_id: str) -> None:
        """Start a listener from the entity's current real state, if it has one."""
        self._registered_state_keys.add(key)
        states = getattr(self._hass, "states", None)
        getter = getattr(states, "get", None)
        state = getter(entity_id) if callable(getter) else None
        if state is not None and is_real_entity_state(state.state):
            self._last_real_states[key] = state.state

    def _remember_real_state(self, key: tuple[str, str, str], new_state):
        """Record a real state and return the one known before this event."""
        previous = self._last_real_states.get(key)
        if new_state is not None and is_real_entity_state(new_state.state):
            self._last_real_states[key] = new_state.state
        return previous

    def rename_entity(self, old: str, new: str) -> None:
        """Carry the last known state over to an entity's new ID.

        Home Assistant removes and re-adds a renamed entity, so its next report
        has no previous state. Without this, an already open door would look
        like a new activation.
        """
        for key in [key for key in self._last_real_states if key[2] == old]:
            self._last_real_states[(key[0], key[1], new)] = self._last_real_states.pop(key)

    def _sensor_guard(self, sensor_id: str):
        """Return the check that keeps a waiting event tied to its sensor.

        A reload lets events already received finish, so an event of a sensor
        that was meanwhile deleted, replaced or disabled is refused here.
        """
        def lookup():
            return (
                self._storage.data.get("sensor_manager", {})
                .get("sensors", {})
                .get(sensor_id)
            )

        before = lookup()
        if not isinstance(before, dict):
            return lambda: True
        instance_id = before.get("sensor_instance_id")  # Older records have none.
        was_enabled = before.get("enabled", True)

        def allowed() -> bool:
            current = lookup()
            return (
                isinstance(current, dict)
                and (not instance_id or current.get("sensor_instance_id") == instance_id)
                and bool(current.get("enabled", True) or not was_enabled)
            )

        return allowed

    def _schedule_task(self, coro) -> None:
        """Retain adapter work until completion and retrieve every exception."""
        try:
            task = self._hass.async_create_task(coro)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            _LOGGER.exception("EventAdapterManager: could not create adapter task")
            return
        self._tasks.add(task)

        def _done(done_task: asyncio.Task) -> None:
            self._tasks.discard(done_task)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception("EventAdapterManager: task result retrieval failed")
                return
            if error is not None:
                _LOGGER.error(
                    "EventAdapterManager: adapter task failed error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)

    async def async_setup(self) -> None:
        """Register all state-change listeners from current config."""
        async with self._lifecycle_lock:
            self._tearing_down = False
            try:
                self._setup_locked()
            except Exception:
                await self._teardown_locked()
                raise

    def _setup_locked(self) -> None:
        """Register listeners while the lifecycle lock is held."""
        if self._unsubs:
            raise RuntimeError(
                "EventAdapterManager.async_setup() called with active listeners - "
                "call async_teardown() first"
            )

        normalized_entity_ids: set[str] = set()
        self._registered_state_keys = set()

        sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
        for sensor in sensors.values():
            if not sensor.get("enabled", True):
                self._register_disabled_sensor_tamper(sensor)
                continue
            for binding in sensor.get("bindings", []):
                if binding.get("kind") != "ha_entity_state":
                    continue
                cfg = binding.get("config", {})
                entity_id = cfg.get("entity_id")
                if not entity_id:
                    continue
                self._register_sensor_binding(sensor, cfg, entity_id)
                normalized_entity_ids.add(entity_id)

        adapters = (
            self._storage.data
            .get("sensor_manager", {})
            .get("recipes", {})
            .get("input_adapters", [])
        )
        for adapter in adapters:
            try:
                validate_input_adapters([adapter])
            except ValueError as exc:
                _LOGGER.error(
                    "EventAdapterManager: skipped invalid input adapter: %s", exc
                )
                continue
            if not adapter.get("enabled", True):
                continue
            entity_id = adapter.get("entity_id")
            if not entity_id:
                continue
            self._register_input_adapter(adapter, entity_id)
            normalized_entity_ids.add(entity_id)

        ext_sources = (
            self._storage.data
            .get("sensor_manager", {})
            .get("external_event_sources", [])
        )
        for source in ext_sources:
            try:
                validate_external_event_sources([source])
            except ValueError as exc:
                # A malformed legacy/restore record must not prevent every
                # valid sensor listener from starting. The storage validator
                # still reports the bad record for administrator repair.
                _LOGGER.error(
                    "EventAdapterManager: skipped invalid external event source: %s",
                    exc,
                )
                continue
            if not source.get("enabled", True):
                continue
            if not source.get("event_type"):
                continue
            self._register_external_event_source(source)

        sos = self._storage.data.get("security", {}).get("sos", {})
        if sos.get("enabled", False):
            for source in sos.get("trigger_sources", []):
                if source.get("enabled", True) is False:
                    continue
                if source.get("kind") != "ha_entity_state":
                    continue
                cfg = source.get("config", {})
                entity_id = cfg.get("entity_id")
                if not entity_id:
                    continue
                # Avoid duplicate SOS triggers when the same entity already feeds
                # the normalized sensor pipeline (which also performs SOS matching).
                if entity_id in normalized_entity_ids:
                    continue
                self._register_sos_entity_source(source, entity_id)

        self._last_real_states = {
            key: value for key, value in self._last_real_states.items()
            if key in self._registered_state_keys
        }
        _LOGGER.debug(
            "EventAdapterManager: registered %d listener(s)", len(self._unsubs)
        )

    def _register_disabled_sensor_tamper(self, sensor: dict) -> None:
        """Listen to a disabled sensor for tamper only (see the state callback).

        It does not count as feeding the SOS pipeline, and a malformed disabled
        record, which was never read here before, cannot stop other listeners.
        """
        try:
            for binding in sensor.get("bindings", []):
                if binding.get("kind") != "ha_entity_state":
                    continue
                cfg = binding.get("config", {})
                entity_id = cfg.get("entity_id")
                if entity_id and (
                    is_tamper_signal(sensor_type=sensor.get("sensor_type"))
                    or self._entity_is_tamper(entity_id)
                ):
                    self._register_sensor_binding(sensor, cfg, entity_id)
        except (AttributeError, KeyError, TypeError):
            _LOGGER.warning("EventAdapterManager: skipped a malformed disabled sensor")

    def _entity_is_tamper(self, entity_id: str) -> bool:
        """Read the class from the state, or the registry while still starting."""
        getter = getattr(getattr(self._hass, "states", None), "get", None)
        state = getter(entity_id) if callable(getter) else None
        attributes = getattr(state, "attributes", None) or {}
        if is_tamper_signal(device_class=attributes.get("device_class")):
            return True
        try:
            from homeassistant.helpers import entity_registry
            entry = entity_registry.async_get(self._hass).async_get(entity_id)
        except (ImportError, AttributeError, KeyError, TypeError):
            return False
        return entry is not None and is_tamper_signal(
            device_class=entry.device_class or entry.original_device_class,
        )

    def _register_sensor_binding(self, sensor: dict, cfg: dict, entity_id: str) -> None:
        sensor_id   = sensor["sensor_id"]
        sensor_name = sensor.get("sensor_name", sensor_id)
        sensor_type = sensor.get("sensor_type", "unknown")
        active_states = _state_set(cfg.get("active_states", ["on"]))
        inactive_states = _state_set(cfg.get("inactive_states", []))
        if "inactive_states" not in cfg and sensor_type in _STATEFUL_SENSOR_TYPES and active_states == {"on"}:
            # Stateful contacts report "closed" by default so close-based
            # features (Smart Arm "opens then closes") see both transitions.
            # The alarm's inactive-state gate still stops these from triggering.
            inactive_states = {"off"}
        inactive_event = cfg.get("inactive_event")
        inactive_state = cfg.get("inactive_state")
        real_state_key = ("sensor", str(sensor_id), entity_id)
        self._seed_real_state(real_state_key, entity_id)

        @callback
        def _on_state_change(event):
            # Track first: a disabled or filtered sensor still changes state.
            last_real = self._remember_real_state(real_state_key, event.data.get("new_state"))
            current = (
                self._storage.data.get("sensor_manager", {})
                .get("sensors", {})
                .get(sensor_id)
            )
            if not isinstance(current, dict):
                return
            # A disabled sensor is heard for tamper only, with no alarm authority.
            tamper_only = not current.get("enabled", True)
            if tamper_only and not is_tamper_signal(
                sensor_type=current.get("sensor_type"),
                device_class=(
                    getattr(event.data.get("new_state"), "attributes", None) or {}
                ).get("device_class"),
            ):
                return
            if not any(
                isinstance(binding, dict)
                and binding.get("kind") == "ha_entity_state"
                and (binding.get("config") or {}).get("entity_id") == entity_id
                for binding in current.get("bindings", [])
            ):
                return
            old_state = event.data.get("old_state")
            new_state = event.data.get("new_state")
            if new_state is None:
                return
            contact_like = reads_as_contact(sensor_type, new_state)
            if new_state.state in active_states:
                evt = _SENSOR_TYPE_EVENTS.get(sensor_type) or "activity"
                state = (
                    "open" if sensor_type in _STATEFUL_SENSOR_TYPES
                    else active_report_state(new_state.state, contact_like)
                )
            elif inactive_states and new_state.state in inactive_states:
                clear_word = inactive_report_word(new_state.state, contact_like)
                evt = (
                    inactive_event
                    or (_SENSOR_TYPE_EVENTS.get(sensor_type) if sensor_type in _STATEFUL_SENSOR_TYPES else None)
                    or clear_word
                    or "activity"
                )
                state = (
                    inactive_report_word(inactive_state, contact_like)
                    if inactive_state is not None
                    else ("closed" if sensor_type in _STATEFUL_SENSOR_TYPES else clear_word)
                )
            else:
                old_value = old_state.state if old_state is not None else None
                if (
                    not tamper_only
                    and binding_value_is_closed(cfg, new_state.state)
                    and not is_attribute_only_update(old_state, new_state)
                    and (is_real_entity_state(old_value) or last_real is not None)
                    and not reconnect_is_unchanged(old_value, last_real, new_state.state, active_states)
                ):
                    self._alarm_entity.report_sensor_clear_to_smart_arm({
                        "source_type": "ha_entity_state",
                        "source_id": entity_id,
                        "sensor_id": sensor_id,
                        "sensor_name": sensor_name,
                        "sensor_type": sensor_type,
                        "event": "clear",
                        "state": inactive_report_word(new_state.state, contact_like),
                        "entity_id": entity_id,
                        "ts": utcnow().isoformat(timespec="seconds"),
                        "raw": {"entity_id": entity_id, "new_state": new_state.state, "old_state": old_value},
                    })
                return
            old_value = old_state.state if old_state is not None else None
            unchanged = reconnect_is_unchanged(old_value, last_real, new_state.state, active_states)
            attribute_only = is_attribute_only_update(old_state, new_state)
            self._schedule_task(
                self._alarm_entity._process_normalized_sensor_event(_apply_reconnect_context({
                    **({"suppress_alarm_trigger": True} if tamper_only else {}),
                    "source_type": "ha_entity_state",
                    "source_context": (
                        "startup_initial" if old_state is None else "live_transition"
                    ),
                    "source_id":   entity_id,
                    "sensor_id":   sensor_id,
                    "sensor_name": sensor_name,
                    "sensor_type": sensor_type,
                    "event":       "tamper" if tamper_only else evt,
                    "state":       state,
                    "alarm_state": self._alarm_entity._mode,
                    "entity_id":   entity_id,
                    "ts":          utcnow().isoformat(timespec="seconds"),
                    # The binding's polarity decides what "was closed" means.
                    "contact_binding": {
                        "active_states": sorted(active_states),
                        "inactive_states": sorted(inactive_states),
                    },
                    "raw":         {"entity_id": entity_id,
                                    "new_state": new_state.state,
                                    # Lets a bypassed open contact tell a real
                                    # reopening (from closed) from a repeat.
                                    "old_state": old_value},
                }, old_value, last_real, unchanged, attribute_only=attribute_only),
                    execution_guard=self._sensor_guard(sensor_id))
            )

        unsub = async_track_state_change_filtered(
            self._hass,
            TrackStates(False, {entity_id}, set()),
            _on_state_change,
        ).async_remove
        self._unsubs.append(unsub)

    def _register_input_adapter(self, adapter: dict, entity_id: str) -> None:
        adapter_id         = adapter.get("id", "?")
        target_sensor_id   = adapter.get("target_sensor_id", "")
        active_states      = _state_set(adapter.get("active_states", ["on"]))
        inactive_states    = _state_set(adapter.get("inactive_states", []))
        event_override     = adapter.get("event_override")
        inactive_event     = adapter.get("inactive_event")
        inactive_state     = adapter.get("inactive_state")
        # HA `event` domain entities: state is always a timestamp, not on/off.
        # Any state change = event fired; optionally filter by event_type attribute.
        is_event_entity    = entity_id.split(".")[0] == "event"
        event_types_filter = set(adapter.get("event_types") or [])
        real_state_key = ("adapter", str(adapter_id), entity_id)
        self._seed_real_state(real_state_key, entity_id)

        @callback
        def _on_state_change(event_obj):
            last_real = self._remember_real_state(real_state_key, event_obj.data.get("new_state"))
            current = next((
                row for row in (
                    self._storage.data.get("sensor_manager", {})
                    .get("recipes", {})
                    .get("input_adapters", [])
                )
                if isinstance(row, dict)
                and row.get("id") == adapter_id
                and row.get("enabled", True)
                and row.get("entity_id") == entity_id
                and row.get("target_sensor_id") == target_sensor_id
            ), None)
            if current is None:
                return
            old_state = event_obj.data.get("old_state")
            new_state = event_obj.data.get("new_state")
            if new_state is None:
                return
            if is_event_entity:
                # Going offline is not an event, although it changes the state.
                if not is_real_entity_state(new_state.state):
                    return
                if event_types_filter:
                    attr_et = (new_state.attributes or {}).get("event_type", "")
                    if attr_et not in event_types_filter:
                        return
                inactive_match = False
            else:
                inactive_match = bool(inactive_states and new_state.state in inactive_states)
                if new_state.state not in active_states and not inactive_match:
                    return
            managed = (
                self._storage.data
                .get("sensor_manager", {})
                .get("sensors", {})
                .get(target_sensor_id)
            )
            if not managed:
                _LOGGER.warning(
                    "input_adapter %s: target sensor '%s' not found in sensor_manager",
                    adapter_id, target_sensor_id,
                )
                return
            sensor_name = managed.get("sensor_name", target_sensor_id)
            sensor_type = managed.get("sensor_type", "unknown")
            contact_like = reads_as_contact(sensor_type, new_state)
            clear_word = inactive_report_word(new_state.state, contact_like) if inactive_match else None
            evt_label = (
                (inactive_event if inactive_match else event_override)
                or (
                    _SENSOR_TYPE_EVENTS.get(sensor_type)
                    if not inactive_match or sensor_type in _STATEFUL_SENSOR_TYPES
                    else None
                )
                or clear_word
                or "activity"
            )
            if inactive_match:
                state = (
                    inactive_report_word(inactive_state, contact_like)
                    if inactive_state is not None
                    else ("closed" if sensor_type in _STATEFUL_SENSOR_TYPES else clear_word)
                )
            else:
                state = (
                    "open" if sensor_type in _STATEFUL_SENSOR_TYPES
                    else active_report_state(new_state.state, contact_like)
                )
            raw = {
                "entity_id": entity_id,
                "new_state": new_state.state,
                "old_state": old_state.state if old_state is not None else None,
            }
            if is_event_entity:
                raw["event_type"] = (new_state.attributes or {}).get("event_type")
            old_value = raw["old_state"]
            unchanged = reconnect_is_unchanged(
                old_value, last_real, new_state.state,
                # An event entity's state is the time of its last event.
                None if is_event_entity else active_states,
            )
            attribute_only = is_attribute_only_update(old_state, new_state)
            self._schedule_task(
                self._alarm_entity._process_normalized_sensor_event(_apply_reconnect_context({
                    "source_type": "ha_entity_state",
                    "source_context": (
                        "startup_initial" if old_state is None else "live_transition"
                    ),
                    "source_id":   entity_id,
                    "sensor_id":   target_sensor_id,
                    "sensor_name": sensor_name,
                    "sensor_type": sensor_type,
                    "event":       evt_label,
                    "state":       state,
                    "alarm_state": self._alarm_entity._mode,
                    "entity_id":   entity_id,
                    "ts":          utcnow().isoformat(timespec="seconds"),
                    "contact_binding": {
                        "active_states": sorted(active_states),
                        "inactive_states": sorted(inactive_states),
                    },
                    "raw":         raw,
                }, old_value, last_real, unchanged, attribute_only=attribute_only),
                    execution_guard=self._sensor_guard(target_sensor_id))
            )

        unsub = async_track_state_change_filtered(
            self._hass,
            TrackStates(False, {entity_id}, set()),
            _on_state_change,
        ).async_remove
        self._unsubs.append(unsub)

    def _register_external_event_source(self, source: dict) -> None:
        """Subscribe to a custom HA event type and normalize its payload into the alarm pipeline.

        Field mappings define which key in the incoming event.data maps to each internal field.
        Missing (null) mappings fall back to safe code-level defaults — never user-configured defaults.
        sensor_id is mandatory — events without a resolvable sensor_id are dropped with a warning.
        """
        source_id  = source.get("id", "?")
        event_type = source.get("event_type", "")
        mappings   = source.get("field_mappings", {})

        @callback
        def _on_event(event):
            current = next((
                row for row in (
                    self._storage.data.get("sensor_manager", {})
                    .get("external_event_sources", [])
                )
                if isinstance(row, dict)
                and row.get("id") == source_id
                and row.get("enabled", True)
                and row.get("event_type") == event_type
            ), None)
            if current is None:
                return
            # Any signed-in user can fire an arbitrary event, for example
            # through the Companion app's fire_event webhook. Sensor input
            # comes from integrations and automations, never a user session,
            # as the other private listeners already enforce. A script or
            # automation may inherit a user but carries a parent context.
            event_context = getattr(event, "context", None)
            if getattr(event_context, "user_id", None) and not getattr(event_context, "parent_id", None):
                _LOGGER.warning(
                    "home_alarm: rejected user-originated external event source=%s",
                    source_id,
                )
                return
            data = event.data

            def _get(field):
                ext_key = mappings.get(field)
                return data.get(ext_key) if ext_key else None

            sensor_id = _bounded_external_text(
                _get("sensor_id"),
                MAX_EXTERNAL_EVENT_SENSOR_ID_LENGTH,
            )
            if not sensor_id:
                _LOGGER.warning(
                    "ExternalEventSource %s (%s): event dropped — sensor_id not resolvable "
                    "(mapped field: '%s', event keys: %s)",
                    source_id, event_type,
                    mappings.get("sensor_id", "(not mapped)"),
                    list(data.keys()),
                )
                return

            managed_sensors = (
                self._storage.data
                .get("sensor_manager", {})
                .get("sensors", {})
            )
            if sensor_id not in managed_sensors:
                external_count = sum(
                    1
                    for sensor in managed_sensors.values()
                    if isinstance(sensor, dict)
                    and sensor.get("origin") == "external_event"
                )
                if external_count >= MAX_AUTO_DISCOVERED_EXTERNAL_SENSORS:
                    _LOGGER.warning(
                        "ExternalEventSource %s (%s): unknown sensor dropped because "
                        "the automatic external-sensor limit was reached",
                        source_id,
                        event_type,
                    )
                    return

            sensor_name = _bounded_external_text(
                _get("sensor_name") or sensor_id,
                MAX_EXTERNAL_EVENT_LABEL_LENGTH,
            ) or sensor_id
            sensor_type = _bounded_external_text(
                _get("sensor_type") or "unknown",
                32,
            ).lower() or "unknown"
            state = _bounded_external_text(
                _get("state"),
                MAX_EXTERNAL_EVENT_STATE_LENGTH,
            )
            ts = _bounded_external_text(
                _get("ts") or utcnow().isoformat(timespec="seconds"),
                64,
            )
            event_label = _SENSOR_TYPE_EVENTS.get(sensor_type) or "activity"
            raw = {"event_type": event_type}
            compatibility_state = _bounded_external_text(
                data.get("new_state"),
                MAX_EXTERNAL_EVENT_STATE_LENGTH,
            )
            if compatibility_state:
                # Some older Smart Arm recipes used raw.new_state instead of a
                # field mapping. Preserve that narrow contract without passing
                # the complete, untrusted Home Assistant event body through.
                raw["new_state"] = compatibility_state

            self._schedule_task(
                self._alarm_entity._process_normalized_sensor_event({
                    "source_type": "external_event",
                    "source_id":   event_type,
                    "sensor_id":   sensor_id,
                    "sensor_name": sensor_name,
                    "sensor_type": sensor_type,
                    "event":       event_label,
                    "state":       state,
                    "alarm_state": self._alarm_entity._mode,
                    "entity_id":   None,
                    "ts":          ts,
                    # Do not retain the complete arbitrary HA event body. It can
                    # contain secrets or very large nested values and Smart Arm
                    # may persist its normalized payload while a delay is active.
                    "raw":         raw,
                }, execution_guard=self._sensor_guard(sensor_id))
            )

        unsub = self._hass.bus.async_listen(event_type, _on_event)
        self._unsubs.append(unsub)

    def _register_sos_entity_source(self, source: dict, entity_id: str) -> None:
        source_id = source.get("id")
        cfg = source.get("config", {})
        active_states = set(cfg.get("active_states", ["on"]))
        real_state_key = ("sos", str(source_id or entity_id), entity_id)
        self._seed_real_state(real_state_key, entity_id)

        @callback
        def _on_state_change(event_obj):
            last_real = self._remember_real_state(real_state_key, event_obj.data.get("new_state"))
            current = next((
                row for row in (
                    self._storage.data.get("security", {})
                    .get("sos", {})
                    .get("trigger_sources", [])
                )
                if isinstance(row, dict)
                and row.get("enabled", True)
                and row.get("kind") == "ha_entity_state"
                and (source_id is None or row.get("id") == source_id)
                and (row.get("config") or {}).get("entity_id") == entity_id
            ), None)
            if current is None:
                return
            new_state = event_obj.data.get("new_state")
            if new_state is None or new_state.state not in active_states:
                return
            old_state = event_obj.data.get("old_state")
            if is_attribute_only_update(old_state, new_state) or reconnect_is_unchanged(
                old_state.state if old_state is not None else None,
                last_real, new_state.state, active_states,
            ):
                return
            self._schedule_task(
                self._alarm_entity._handle_sos_source_trigger(
                    source,
                    {
                        "source_type": "ha_entity_state",
                        "source_id": entity_id,
                        "entity_id": entity_id,
                        "raw": {"entity_id": entity_id, "new_state": new_state.state},
                    },
                )
            )

        unsub = async_track_state_change_filtered(
            self._hass,
            TrackStates(False, {entity_id}, set()),
            _on_state_change,
        ).async_remove
        self._unsubs.append(unsub)

    async def async_teardown(self) -> None:
        """Cancel all registered listeners and in-flight adapter work."""
        self._tearing_down = True
        async with self._lifecycle_lock:
            await self._teardown_locked()
            await self._cancel_tasks()

    async def _teardown_locked(self) -> None:
        """Remove listeners while the lifecycle lock is held.

        This must not yield to the event loop: a reload relies on it so that no
        state change falls between the old listeners and the new ones.
        """
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect every remaining listener
                _LOGGER.debug(
                    "EventAdapterManager listener teardown failed",
                    exc_info=True,
                )
        self._unsubs.clear()

    async def _cancel_tasks(self) -> None:
        """Cancel in-flight adapter work when the integration unloads."""
        tasks = list(self._tasks)
        for task in tasks:
            if not task.done():
                task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._tasks.clear()
        _LOGGER.debug("EventAdapterManager: all listeners and tasks cancelled")

    async def async_reload(self) -> None:
        """Re-register all listeners from current config.

        Events already received keep running and are not waited for: one may
        itself wait on a lock that the caller of this reload holds.
        """
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            await self._teardown_locked()
            try:
                self._setup_locked()
            except Exception:
                await self._teardown_locked()
                raise
