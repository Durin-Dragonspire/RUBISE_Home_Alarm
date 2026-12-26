from __future__ import annotations

from homeassistant.components.binary_sensor import BinarySensorEntity
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_call_later

from ..const import DOMAIN
from .const import (
    EVENT_PAIRING_SUCCEEDED,
    EVENT_SENSOR,
    SENSOR_STATE_CLOSED,
    SENSOR_STATE_MOTION,
    SENSOR_STATE_OPEN,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
)

RESET_DELAY_BY_TYPE = {
    SENSOR_TYPE_PIR: 15.0,
    SENSOR_TYPE_REMOTE: 1.0,
    "unknown": 2.0,
}


def _rf_bridge_config(hass: HomeAssistant) -> dict:
    storage = hass.data.get(DOMAIN, {}).get("storage")
    if not storage:
        return {}
    return storage.get_rf_bridge()


def _binary_sensors_enabled(hass: HomeAssistant) -> bool:
    cfg = _rf_bridge_config(hass)
    return bool(cfg.get("enabled")) and bool(cfg.get("create_binary_sensors"))


async def async_setup_entry(
    hass: HomeAssistant,
    entry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    entities: dict[str, RFBridgeBinarySensor] = {}

    @callback
    def ensure_entities_from_storage() -> None:
        rf_bridge = _rf_bridge_config(hass)
        paired = rf_bridge.get("paired_sensors", {})
        enabled = _binary_sensors_enabled(hass)
        new_entities: list[RFBridgeBinarySensor] = []

        for sensor_id, sensor_data in paired.items():
            entity = entities.get(sensor_id)
            if entity is None:
                if not enabled:
                    continue
                entity = RFBridgeBinarySensor(hass, sensor_id, sensor_data)
                entities[sensor_id] = entity
                new_entities.append(entity)
            entity.sync_from_storage(sensor_data, enabled=enabled, exists=True)

        for sensor_id, entity in entities.items():
            if sensor_id not in paired:
                entity.sync_from_storage(None, enabled=False, exists=False)

        if new_entities:
            async_add_entities(new_entities)

    ensure_entities_from_storage()

    @callback
    def handle_sensor_event(event) -> None:
        if getattr(getattr(event, "context", None), "user_id", None):
            return
        data = dict(event.data or {})
        sensor_id = str(data.get("sensor_id") or "")
        entity = entities.get(sensor_id)
        if entity:
            entity.handle_event(data)

    @callback
    def handle_sensor_paired(event) -> None:
        if getattr(getattr(event, "context", None), "user_id", None):
            return
        ensure_entities_from_storage()

    @callback
    def handle_config_changed(_event) -> None:
        ensure_entities_from_storage()

    domain_data = hass.data[DOMAIN]
    previous_cleanup = domain_data.get("rf_binary_sensor_cleanup")
    if previous_cleanup is not None:
        previous_cleanup()
    listeners = [
        hass.bus.async_listen(EVENT_SENSOR, handle_sensor_event),
        hass.bus.async_listen(EVENT_PAIRING_SUCCEEDED, handle_sensor_paired),
        hass.bus.async_listen("home_alarm_config_changed", handle_config_changed),
    ]

    @callback
    def cleanup_listeners() -> None:
        current = hass.data.get(DOMAIN, {})
        if current.get("rf_binary_sensor_cleanup") is cleanup_listeners:
            current.pop("rf_binary_sensor_cleanup")
        while listeners:
            listeners.pop()()

    domain_data["rf_binary_sensor_cleanup"] = cleanup_listeners
    entry.async_on_unload(cleanup_listeners)


class RFBridgeBinarySensor(BinarySensorEntity):
    def __init__(self, hass: HomeAssistant, sensor_id: str, sensor_data: dict) -> None:
        self.hass = hass
        self._sensor_id = sensor_id
        self._data = dict(sensor_data or {})
        self._exists = True
        self._added = False
        self._reset_unsub = None

        self._attr_unique_id = f"home_alarm_rf_bridge_{sensor_id}"
        self._attr_name = self._data.get("name") or f"RF Sensor {sensor_id}"
        self._attr_available = True
        self._attr_is_on = self._initial_state(self._data)
        self._set_type_attributes(self._effective_sensor_type(self._data))

    async def async_added_to_hass(self) -> None:
        self._added = True

    async def async_will_remove_from_hass(self) -> None:
        self._added = False
        self._cancel_reset()

    def sync_from_storage(self, sensor_data: dict | None, *, enabled: bool, exists: bool) -> None:
        previous_type = self._effective_sensor_type()
        was_available = self.available
        self._exists = exists
        if sensor_data is not None:
            self._data = dict(sensor_data)
            self._attr_name = self._data.get("name") or f"RF Sensor {self._sensor_id}"
            self._set_type_attributes(self._effective_sensor_type(self._data))
        self._attr_available = bool(enabled and exists)
        if not self._attr_available:
            # A delayed PIR/remote reset must not outlive disable/removal, and
            # an old transient state must not return when exposure is enabled
            # again later.
            self._cancel_reset()
            self._attr_is_on = False
        elif sensor_data is not None:
            current_type = self._effective_sensor_type()
            if current_type != previous_type:
                self._cancel_reset()
            if not was_available or current_type != previous_type or current_type == SENSOR_TYPE_DOOR:
                self._attr_is_on = self._initial_state(self._data)
        if self._added:
            self.async_write_ha_state()

    def _effective_sensor_type(self, sensor_data: dict | None = None) -> str | None:
        sensor_data = sensor_data or self._data
        sensor_type = sensor_data.get("type")
        if sensor_type and sensor_type != "unknown":
            return sensor_type
        model = sensor_data.get("model")
        model = model if isinstance(model, dict) else {}
        inferred = model.get("effective_type") or model.get("inferred_type") or sensor_type
        # Only the user can make a sensor a remote.
        return "unknown" if inferred == SENSOR_TYPE_REMOTE else inferred

    def _initial_state(self, sensor_data: dict) -> bool | None:
        if self._effective_sensor_type(sensor_data) == SENSOR_TYPE_DOOR:
            # None shows as "unknown" in Home Assistant.
            return {
                SENSOR_STATE_OPEN: True,
                SENSOR_STATE_CLOSED: False,
            }.get(sensor_data.get("last_state"))
        return False

    def _set_type_attributes(self, sensor_type: str | None) -> None:
        sensor_type = sensor_type or "unknown"
        if sensor_type == SENSOR_TYPE_DOOR:
            self._attr_device_class = "door"
        elif sensor_type == SENSOR_TYPE_PIR:
            self._attr_device_class = "motion"
        else:
            self._attr_device_class = None

    @property
    def device_info(self) -> DeviceInfo:
        return DeviceInfo(
            identifiers={(DOMAIN, "integrated_rf_bridge")},
            name="Integrated RF Bridge",
            manufacturer="Home Alarm",
            model="RF Bridge",
        )

    @property
    def extra_state_attributes(self) -> dict:
        variants = self._data.get("variants_seen", {})
        if isinstance(variants, dict):
            variants = list(variants.keys())
        elif not isinstance(variants, list):
            variants = []
        return {
            "sensor_id": self._sensor_id,
            "type": self._effective_sensor_type(),
            "last_state": self._data.get("last_state"),
            "confidence": self._data.get("confidence"),
            "variants_seen": variants,
            "paired_sensor_exists": self._exists,
        }

    def _cancel_reset(self) -> None:
        if self._reset_unsub:
            self._reset_unsub()
            self._reset_unsub = None

    def _schedule_reset(self, delay: float) -> None:
        self._cancel_reset()

        @callback
        def _reset(_now) -> None:
            self._reset_unsub = None
            self.set_state(False)

        self._reset_unsub = async_call_later(self.hass, delay, _reset)

    @callback
    def _apply_door_state(self, state: str | None) -> None:
        self._cancel_reset()
        if state == SENSOR_STATE_OPEN:
            self._data["last_state"] = SENSOR_STATE_OPEN
            self.set_state(True)
        elif state == SENSOR_STATE_CLOSED:
            self._data["last_state"] = SENSOR_STATE_CLOSED
            self.set_state(False)
        else:
            self._data["last_state"] = None
            self.set_state(None)

    @callback
    def _handle_pir_event(self, payload: dict) -> None:
        self._data["last_state"] = payload.get("state") or SENSOR_STATE_MOTION
        self.set_state(True)
        self._schedule_reset(RESET_DELAY_BY_TYPE[SENSOR_TYPE_PIR])

    @callback
    def _handle_remote_event(self, payload: dict) -> None:
        self._data["last_state"] = payload.get("state") or payload.get("event")
        self.set_state(True)
        self._schedule_reset(RESET_DELAY_BY_TYPE[SENSOR_TYPE_REMOTE])

    @callback
    def _handle_unknown_event(self, payload: dict) -> None:
        self._data["last_state"] = payload.get("state") or payload.get("event")
        self.set_state(True)
        self._schedule_reset(RESET_DELAY_BY_TYPE["unknown"])

    @callback
    def handle_event(self, payload: dict) -> None:
        if not self.available:
            return

        self._data["confidence"] = payload.get("confidence")
        self._data["name"] = payload.get("sensor_name", self._data.get("name"))
        self._data["type"] = payload.get("sensor_type", self._data.get("type"))
        self._attr_name = self._data.get("name") or self._attr_name
        self._set_type_attributes(self._data.get("type"))

        sensor_type = self._data.get("type")
        state = payload.get("state")
        if sensor_type == SENSOR_TYPE_DOOR:
            self._apply_door_state(state)
            return
        if sensor_type == SENSOR_TYPE_PIR:
            self._handle_pir_event(payload)
            return
        if sensor_type == SENSOR_TYPE_REMOTE:
            self._handle_remote_event(payload)
            return
        self._handle_unknown_event(payload)

    @callback
    def set_state(self, active: bool | None) -> None:
        if self._attr_is_on != active:
            self._attr_is_on = active
            if self._added:
                self.async_write_ha_state()
