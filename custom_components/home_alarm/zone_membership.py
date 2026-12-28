"""Deterministic many-to-many zone membership and trigger-delay policy helpers."""

from __future__ import annotations

from typing import Any, Mapping

try:
    from .const import ALERT_ONLY_ZONE, SOS_ZONE, UNASSIGNED_ZONE
except ImportError:  # Standalone unit-test execution.
    from const import ALERT_ONLY_ZONE, SOS_ZONE, UNASSIGNED_ZONE


SYSTEM_ZONE_IDS = frozenset({SOS_ZONE, ALERT_ONLY_ZONE})
NON_NORMAL_ZONE_IDS = frozenset({*SYSTEM_ZONE_IDS, UNASSIGNED_ZONE})

# Two-sensor confirmation window, in seconds.
CONFIRMATION_WINDOW_DEFAULT = 60
CONFIRMATION_WINDOW_MIN = 10
CONFIRMATION_WINDOW_MAX = 600


def zone_is_always_on(zone: Any) -> bool:
    """An Always on zone triggers the alarm in every state, Disarmed included."""
    return isinstance(zone, Mapping) and zone.get("always_on") is True


def zone_confirmation_window(zone: Any) -> int | None:
    """Seconds a second sensor has to confirm a trip, or None when off."""
    if not isinstance(zone, Mapping) or zone_is_always_on(zone):
        return None
    confirmation = zone.get("confirmation")
    if not isinstance(confirmation, Mapping) or confirmation.get("enabled") is not True:
        return None
    raw = confirmation.get("window_seconds", CONFIRMATION_WINDOW_DEFAULT)
    if isinstance(raw, bool):
        raw = CONFIRMATION_WINDOW_DEFAULT
    try:
        window = int(raw)
    except (TypeError, ValueError):
        window = CONFIRMATION_WINDOW_DEFAULT
    return min(CONFIRMATION_WINDOW_MAX, max(CONFIRMATION_WINDOW_MIN, window))


def normal_zone_entries(zones: Any) -> list[tuple[str, Mapping[str, Any]]]:
    """Return normal user zone records in stable identifier order."""
    if not isinstance(zones, Mapping):
        return []
    entries: list[tuple[str, Mapping[str, Any]]] = []
    for raw_zone_id, zone in zones.items():
        zone_id = str(raw_zone_id)
        if zone_id in NON_NORMAL_ZONE_IDS or not isinstance(zone, Mapping):
            continue
        entries.append((zone_id, zone))
    return sorted(entries, key=lambda item: item[0])


def sensor_normal_zone_ids(zones: Any, sensor_id: str) -> list[str]:
    """Return every normal zone containing a sensor in deterministic order."""
    value = str(sensor_id)
    return [
        zone_id
        for zone_id, zone in normal_zone_entries(zones)
        if value in (zone.get("sensors") if isinstance(zone.get("sensors"), list) else [])
    ]


def sensor_system_zone_id(zones: Any, sensor_id: str) -> str | None:
    """Return an authoritative reserved-zone membership, if one exists."""
    if not isinstance(zones, Mapping):
        return None
    value = str(sensor_id)
    for zone_id in (SOS_ZONE, ALERT_ONLY_ZONE):
        zone = zones.get(zone_id)
        if isinstance(zone, Mapping) and value in (
            zone.get("sensors") if isinstance(zone.get("sensors"), list) else []
        ):
            return zone_id
    return None


def effective_zone_delay_seconds(mode: Any, zone_id: str) -> int:
    """Resolve a zone's effective trigger delay for a mode.

    Zero means instant. Positive values are entry-delay seconds. Invalid or
    inherited overrides fall back to the mode-level trigger policy.
    """
    mode = mode if isinstance(mode, Mapping) else {}
    delays = mode.get("zone_trigger_delays")
    raw_delay = delays.get(zone_id) if isinstance(delays, Mapping) else None
    try:
        parsed_delay = int(raw_delay)
    except (TypeError, ValueError):
        parsed_delay = -1
    if parsed_delay >= 0:
        return parsed_delay
    if str(mode.get("trigger_type") or "instant") != "entry":
        return 0
    try:
        return max(0, int(mode.get("entry_delay", 60)))
    except (TypeError, ValueError):
        return 60


def resolve_sensor_mode_policy(
    zones: Any,
    mode: Any,
    sensor_id: str,
) -> dict[str, Any]:
    """Resolve active memberships and the deterministic effective policy."""
    system_zone = sensor_system_zone_id(zones, sensor_id)
    memberships = sensor_normal_zone_ids(zones, sensor_id)
    if system_zone:
        return {
            "active": False,
            "system_zone_id": system_zone,
            "zone_ids": memberships,
            "active_zone_ids": [],
            "selected_zone_id": system_zone,
            "effective_delay_seconds": 0,
        }

    zone_map = zones if isinstance(zones, Mapping) else {}
    always_on_ids = [zone_id for zone_id in memberships if zone_is_always_on(zone_map.get(zone_id))]
    if always_on_ids:
        # No mode, exclusion or zone switch can silence an Always on sensor,
        # and it never waits: it is active and instant in every state.
        return {
            "active": True,
            "system_zone_id": None,
            "zone_ids": memberships,
            "active_zone_ids": always_on_ids,
            "selected_zone_id": always_on_ids[0],
            "effective_delay_seconds": 0,
            "zone_delays": {zone_id: 0 for zone_id in always_on_ids},
            "always_on": True,
        }

    mode = mode if isinstance(mode, Mapping) else {}
    excluded = mode.get("excluded_sensors")
    if isinstance(excluded, list) and str(sensor_id) in excluded:
        return {
            "active": False,
            "system_zone_id": None,
            "zone_ids": memberships,
            "active_zone_ids": [],
            "selected_zone_id": memberships[0] if memberships else UNASSIGNED_ZONE,
            "effective_delay_seconds": 0,
        }

    candidate_ids = memberships or [UNASSIGNED_ZONE]
    zone_switches = mode.get("zones")
    zone_switches = zone_switches if isinstance(zone_switches, Mapping) else {}
    active_ids = [zone_id for zone_id in candidate_ids if zone_switches.get(zone_id, True)]
    if not active_ids:
        return {
            "active": False,
            "system_zone_id": None,
            "zone_ids": memberships,
            "active_zone_ids": [],
            "selected_zone_id": candidate_ids[0],
            "effective_delay_seconds": 0,
        }

    delays = {
        zone_id: effective_zone_delay_seconds(mode, zone_id)
        for zone_id in active_ids
    }
    # Most protective runtime fallback: instant wins, otherwise shortest delay.
    selected_zone = min(active_ids, key=lambda zone_id: (delays[zone_id], zone_id))
    policy = {
        "active": True,
        "system_zone_id": None,
        "zone_ids": memberships,
        "active_zone_ids": active_ids,
        "selected_zone_id": selected_zone,
        "effective_delay_seconds": delays[selected_zone],
        "zone_delays": delays,
    }
    # A trip needs a second sensor only when every active zone asks for one;
    # a zone without confirmation keeps the sensor's trip on its own.
    windows = [zone_confirmation_window(zone_map.get(zone_id)) for zone_id in active_ids]
    if windows and all(window is not None for window in windows):
        policy["confirmation_window_seconds"] = min(windows)
    return policy


# Who put a sensor where it is. The alarm suggests a zone on a sensor's first
# report only while nobody has chosen, and "no zone" is a choice as well.
ZONE_SOURCE_AUTO = "auto"
ZONE_SOURCE_USER = "user"


def zone_assignments(zones: Any) -> dict[str, frozenset[str]]:
    """Return the zones, reserved ones included, that hold each sensor."""
    result: dict[str, set[str]] = {}
    for zone_id, zone in (zones.items() if isinstance(zones, Mapping) else ()):
        members = zone.get("sensors") if isinstance(zone, Mapping) else None
        for sensor_id in members if isinstance(members, list) else []:
            result.setdefault(str(sensor_id), set()).add(str(zone_id))
    return {sensor_id: frozenset(zone_ids) for sensor_id, zone_ids in result.items()}


def mark_user_zone_choices(data: dict, before: Mapping[str, frozenset[str]]) -> None:
    """Record that a person chose the zones of every sensor that moved."""
    after = zone_assignments(data.get("zones"))
    sensors = (data.get("sensor_manager") or {}).get("sensors") or {}
    for sensor_id, sensor in sensors.items():
        if isinstance(sensor, dict) and before.get(sensor_id) != after.get(sensor_id):
            sensor["zone_source"] = ZONE_SOURCE_USER


# Buttons are recorded but never trigger the alarm.
NON_ALARM_SENSOR_TYPES = frozenset({"remote"})


def protecting_sensor_ids(zones: Any, modes: Any, sensors: Any) -> list[str]:
    """Return enabled sensors that can set off the alarm in an enabled mode."""
    if not isinstance(modes, Mapping) or not isinstance(sensors, Mapping):
        return []
    enabled_modes = [
        mode for mode in modes.values()
        if isinstance(mode, Mapping) and mode.get("enabled") is True
    ]
    return [
        str(sensor_id) for sensor_id, sensor in sensors.items()
        if isinstance(sensor, Mapping)
        and sensor.get("enabled", True) is not False
        and str(sensor.get("sensor_type") or "") not in NON_ALARM_SENSOR_TYPES
        and any(resolve_sensor_mode_policy(zones, mode, str(sensor_id))["active"] for mode in enabled_modes)
    ]


def zone_overlap_delay_conflicts(zones: Any, modes: Any) -> list[dict[str, Any]]:
    """Return active overlap policies whose effective delays disagree."""
    if not isinstance(modes, Mapping):
        return []
    memberships: dict[str, list[str]] = {}
    for zone_id, zone in normal_zone_entries(zones):
        if zone_is_always_on(zone):
            continue  # Always instant; its delay never competes with others.
        members = zone.get("sensors")
        if not isinstance(members, list):
            continue
        for sensor_id in members:
            if isinstance(sensor_id, str) and sensor_id:
                memberships.setdefault(sensor_id, []).append(zone_id)

    conflicts: list[dict[str, Any]] = []
    for mode_id, mode in sorted(modes.items(), key=lambda item: str(item[0])):
        if not isinstance(mode, Mapping) or mode.get("enabled") is False:
            continue
        excluded_values = mode.get("excluded_sensors")
        excluded = {
            sensor_id
            for sensor_id in excluded_values
            if isinstance(sensor_id, str) and sensor_id
        } if isinstance(excluded_values, list) else set()
        switches = mode.get("zones")
        switches = switches if isinstance(switches, Mapping) else {}
        for sensor_id, zone_ids in sorted(memberships.items()):
            if sensor_id in excluded or len(zone_ids) < 2:
                continue
            active_ids = [zone_id for zone_id in sorted(set(zone_ids)) if switches.get(zone_id, True)]
            if len(active_ids) < 2:
                continue
            effective = {
                zone_id: effective_zone_delay_seconds(mode, zone_id)
                for zone_id in active_ids
            }
            if len(set(effective.values())) > 1:
                conflicts.append({
                    "mode_id": str(mode_id),
                    "sensor_id": sensor_id,
                    "zone_ids": active_ids,
                    "effective_delays": effective,
                })
    return conflicts
