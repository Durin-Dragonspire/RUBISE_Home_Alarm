"""The words sensors use to report that they are active or clear.

Every part of the sensor pipeline reads reported states from these lists, so
a word such as ``wet`` means the same thing to MQTT, the alarm and Sensor
Alerts.
"""
from __future__ import annotations

ACTIVE_SENSOR_STATES: frozenset[str] = frozenset({
    "open", "motion", "active", "on", "detected", "triggered", "alarm", "wet",
})
INACTIVE_SENSOR_STATES: frozenset[str] = frozenset({
    "closed", "idle", "off", "clear", "cleared", "normal", "restored",
    "inactive", "no_motion", "dry",
})
# Occupancy words that Sensor Alerts treat as activity. They are not accepted
# as direct MQTT states.
PRESENCE_ACTIVE_STATES: frozenset[str] = frozenset({"occupied", "present"})
TAMPER_EVENTS: frozenset[str] = frozenset({"tamper", "tampered", "tamper_detected"})
# Health reports a tamper-type sensor can also send. They are not tamper.
_NON_TAMPER_EVENTS: frozenset[str] = frozenset({
    "low_battery", "battery_low", "battery", "tamper_low_battery",
    "offline", "unavailable", "silent",
})


def _managed_sensors(data) -> dict:
    manager = data.get("sensor_manager") if isinstance(data, dict) else None
    sensors = manager.get("sensors") if isinstance(manager, dict) else None
    return sensors if isinstance(sensors, dict) else {}


def is_tamper_signal(event=None, sensor_type=None, device_class=None) -> bool:
    """Whether a report is a tamper report, by its event, sensor type or class."""
    event_key = str(event or "").strip().lower()
    if event_key in _NON_TAMPER_EVENTS:
        return False
    return (
        event_key in TAMPER_EVENTS
        or str(sensor_type or "").strip().lower() == "tamper"
        or str(device_class or "").strip().lower() == "tamper"
    )


def sensor_alerts_allowed(data, sensor_id) -> bool:
    """Whether this sensor may raise Sensor Alerts.

    Only an explicit "disabled" stops it. A sensor with no record yet (first
    detection) still alerts. This says nothing about the alarm: whether a
    sensor can trigger the alarm or counts for arming is decided elsewhere.
    """
    sensor = _managed_sensors(data).get(sensor_id)
    return not isinstance(sensor, dict) or sensor.get("enabled", True) is True


def sensor_event_alerts_allowed(data, sensor_id, event=None, sensor_type=None) -> bool:
    """Whether this sensor event may raise Sensor Alerts.

    A disabled sensor keeps tamper reports, because someone may be defeating
    it, and loses everything else. This grants no alarm authority.
    """
    if sensor_alerts_allowed(data, sensor_id):
        return True
    sensor = _managed_sensors(data).get(sensor_id)
    stored_type = sensor.get("sensor_type") if isinstance(sensor, dict) else None
    return is_tamper_signal(event, sensor_type or stored_type)


def entity_alerts_allowed(data, entity_id, *, device_class=None) -> bool:
    """Whether a Home Assistant entity may raise Sensor Alerts.

    An entity that no managed sensor uses is monitored in its own right. One
    that is used stays quiet only when every sensor using it is disabled,
    unless the entity is a tamper entity.
    """
    owners = [
        sensor for sensor in _managed_sensors(data).values()
        if isinstance(sensor, dict) and any(
            isinstance(binding, dict)
            and binding.get("kind") == "ha_entity_state"
            and isinstance(binding.get("config"), dict)
            and binding["config"].get("entity_id") == entity_id
            for binding in (sensor.get("bindings") if isinstance(sensor.get("bindings"), list) else ())
        )
    ]
    return (
        not owners
        or any(sensor.get("enabled", True) is True for sensor in owners)
        or is_tamper_signal(device_class=device_class)
        or any(is_tamper_signal(sensor_type=sensor.get("sensor_type")) for sensor in owners)
    )
