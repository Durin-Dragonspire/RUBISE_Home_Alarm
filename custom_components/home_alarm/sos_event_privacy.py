"""What public SOS outputs may say about a duress incident.

Home Assistant bus listeners, recipes, the MQTT mirror and ESPHome nodes can all
read SOS events. By default a duress incident therefore looks exactly like an
ordinary silent SOS raised with a PIN. The true state stays in the runtime and
the admin audit, and in a short in-memory list for RUBISE's own listeners, which
may run after the runtime has already been cleared.

An admin can opt in to publishing the details for private monitoring.
"""

from __future__ import annotations

import json
from collections import OrderedDict
from typing import Any, Callable

DETAILS_SETTING = "include_duress_details_in_events"

_DOMAIN = "home_alarm"
_REGISTRY_KEY = "sos_private_incidents"
_REGISTRY_LIMIT = 16
_DURESS_BEHAVIORS = frozenset({"silent_duress", "silent_disarm"})
_NEUTRAL_PROFILE = "sos"
_NEUTRAL_BEHAVIOR = "standalone_sos"
_NEUTRAL_TRIGGER = "pin"
_NEUTRAL_SOURCE = {"action": "disarm", "profile": _NEUTRAL_PROFILE}
_TEST_SOURCE_FIELDS = ("source", "label", "is_test")
# Who ended a duress incident, as published. Ordinary clears carry this label
# too, so it names no person and no clearing path. The audit keeps the actor.
NEUTRAL_CLEARED_BY = "SOS incident control PIN"
# The same label for who acknowledged it: an ordinary acknowledgement made with
# the incident control PIN carries it, so it names no person and no path.
NEUTRAL_ACKNOWLEDGED_BY = NEUTRAL_CLEARED_BY


def _text(value: Any) -> str:
    return str(value or "").strip().lower()


def details_are_public(sos_config: Any) -> bool:
    """Only an explicit True publishes details. Anything malformed is off."""
    return isinstance(sos_config, dict) and sos_config.get(DETAILS_SETTING) is True


def is_duress_payload(data: Any) -> bool:
    if not isinstance(data, dict):
        return False
    return _text(data.get("profile")) == "duress" or _text(data.get("behavior")) in _DURESS_BEHAVIORS


def is_protected_incident(profile: Any, behavior: Any) -> bool:
    """Anything not plainly an ordinary SOS is handled as duress."""
    return _text(profile) != "sos" or _text(behavior) in _DURESS_BEHAVIORS


def _neutral_source(source: Any) -> tuple[dict, bool]:
    if isinstance(source, dict) and source.get("is_test") is True:
        # A test is not a secret, and automations must not take it for a real SOS.
        return {key: source[key] for key in _TEST_SOURCE_FIELDS if key in source}, True
    return dict(_NEUTRAL_SOURCE), False


def public_trigger_payload(payload: dict, sos_config: Any) -> dict:
    if details_are_public(sos_config) or not is_duress_payload(payload):
        return payload
    source, is_test = _neutral_source(payload.get("trigger_source"))
    state = payload.get("alarm_state_after")
    return {
        "trigger_type": payload.get("trigger_type") if is_test else _NEUTRAL_TRIGGER,
        "trigger_source": source,
        "behavior": _NEUTRAL_BEHAVIOR,
        "profile": _NEUTRAL_PROFILE,
        # A disarm is public anyway. A before/after pair would tie it to this incident.
        "alarm_state_before": state,
        "alarm_state_after": state,
        "incident_id": payload.get("incident_id"),
        "ts": payload.get("ts"),
    }


def public_clear_payload(payload: dict, sos_config: Any) -> dict:
    if details_are_public(sos_config) or not is_protected_incident(
        payload.get("profile"), payload.get("behavior"),
    ):
        return payload
    source, is_test = _neutral_source(payload.get("source"))
    return {
        "incident_id": payload.get("incident_id"),
        "cleared_by": NEUTRAL_CLEARED_BY,
        "profile": _NEUTRAL_PROFILE,
        "behavior": _NEUTRAL_BEHAVIOR,
        "source_type": payload.get("source_type") if is_test else _NEUTRAL_TRIGGER,
        "source": source,
        "ts": payload.get("ts"),
    }


def public_acknowledge_payload(payload: dict, sos_config: Any) -> dict:
    if details_are_public(sos_config) or not is_protected_incident(
        payload.get("profile"), payload.get("behavior"),
    ):
        return payload
    return {
        **payload,
        "acknowledged_by": NEUTRAL_ACKNOWLEDGED_BY,
        "profile": _NEUTRAL_PROFILE,
        "behavior": _NEUTRAL_BEHAVIOR,
    }


def public_escalation_payload(
    payload: dict, context: dict, sos_config: Any, configured_targets: list[str],
) -> dict:
    """Listing only who was told would point at the phone left out."""
    if details_are_public(sos_config) or not is_duress_payload(context):
        return payload
    return {
        **payload,
        "profile": _NEUTRAL_PROFILE,
        "behavior": _NEUTRAL_BEHAVIOR,
        "targeted_devices": sorted({*payload.get("targeted_devices", ()), *configured_targets}),
    }


def public_node_sos_payload(payload: dict, runtime: dict, sos_config: Any) -> dict:
    """The recovery copy of an active incident for an ESPHome node."""
    facts = {"profile": runtime.get("sos_profile"), "behavior": runtime.get("sos_behavior")}
    if details_are_public(sos_config) or not is_duress_payload(facts):
        return payload
    return {
        **payload,
        "trigger_type": _NEUTRAL_TRIGGER,
        "behavior": _NEUTRAL_BEHAVIOR,
        "alarm_state_before": payload.get("alarm_state_after", ""),
    }


def public_node_intent_payload(payload: dict, sos_config: Any) -> dict:
    """A keypad's intent for the event bus. Duress reads as an ordinary SOS."""
    if details_are_public(sos_config):
        return payload
    nested = payload.get("payload")
    if isinstance(nested, dict):
        public_nested = public_node_intent_payload(nested, sos_config)
        if public_nested is not nested:
            payload = {**payload, "payload": public_nested}
    if not is_duress_payload(payload) and _text(payload.get("intent")) != "duress":
        return payload
    neutral = {"profile": _NEUTRAL_PROFILE, "behavior": _NEUTRAL_BEHAVIOR}
    if _text(payload.get("intent")) == "duress":
        neutral["intent"] = _NEUTRAL_PROFILE
    # The author of the YAML chooses the other values, and one can name duress.
    return {
        key: neutral.get(key, value)
        for key, value in payload.items()
        if key != "gesture" and (key in neutral or "duress" not in _text(value))
    }


def _node_firmware_ignores_sos(device: dict) -> bool:
    """RUBISE-built firmware does nothing with these actions. Hand-written YAML may."""
    return bool(str(device.get("builder_module_id") or "").strip())


def withhold_duress_from_node(sos_config: Any, data: Any) -> Callable[[dict], bool] | None:
    """A filter of nodes that may hear a duress start, or None for every node.

    A hand-written node could sound for the neutral value, so it is not told.
    """
    if details_are_public(sos_config) or not is_duress_payload(data):
        return None
    return _node_firmware_ignores_sos


def is_duress_sensor(sos_config: Any, managed_sensors: Any, data: dict) -> bool:
    """Whether a sensor event comes from a button that calls for help under duress.

    A keypad or display would show its name to whoever is standing there.
    """
    if not isinstance(sos_config, dict) or not sos_config.get("enabled") or details_are_public(sos_config):
        return False
    sensor_id = str(data.get("sensor_id") or "").strip()
    if not sensor_id:
        return False
    defaults = sos_config.get("source_defaults")
    default = defaults.get("sos_behavior") if isinstance(defaults, dict) else None
    for source in sos_config.get("trigger_sources") or ():
        if not isinstance(source, dict) or source.get("enabled", True) is False:
            continue
        if not is_duress_payload({
            "profile": source.get("profile"), "behavior": source.get("behavior") or default,
        }):
            continue
        config = source.get("config") if isinstance(source.get("config"), dict) else {}
        if sensor_id in (config.get("managed_sensor_id"), source.get("managed_sensor_id")):
            return True
        if source.get("kind") == "rf_bridge_event":
            wanted, variant = config.get("sensor_id"), config.get("variant")
            if (wanted or variant) and wanted in (None, "", sensor_id) and variant in (
                None, "", data.get("variant"),
            ):
                return True
        elif source.get("kind") == "ha_entity_state" and config.get("entity_id"):
            sensor = managed_sensors.get(sensor_id) if isinstance(managed_sensors, dict) else None
            bindings = sensor.get("bindings") if isinstance(sensor, dict) else None
            if any(
                isinstance(binding, dict) and isinstance(binding.get("config"), dict)
                and binding["config"].get("entity_id") == config["entity_id"]
                for binding in bindings or ()
            ):
                return True
    return False


def payload_reveals_duress(payload: Any) -> bool:
    """Whether a stored MQTT event message states that duress was used."""
    if isinstance(payload, (bytes, bytearray)):
        try:
            payload = bytes(payload).decode("utf-8")
        except UnicodeDecodeError:
            return False
    try:
        data = json.loads(payload)
    except (TypeError, ValueError):
        return False
    if not isinstance(data, dict):
        return False
    return any(
        is_duress_payload(item)
        for item in (data, data.get("trigger_source"), data.get("source"))
    )


def _registry(hass: Any) -> OrderedDict | None:
    data = getattr(hass, "data", None)
    if not isinstance(data, dict):
        return None
    domain = data.setdefault(_DOMAIN, {})
    if not isinstance(domain, dict):
        return None
    registry = domain.get(_REGISTRY_KEY)
    if not isinstance(registry, OrderedDict):
        registry = domain[_REGISTRY_KEY] = OrderedDict()
    return registry


def remember_private_incident(hass: Any, incident_id: Any, facts: dict) -> None:
    """Keep the true fields for RUBISE's own listeners. Memory only."""
    registry = _registry(hass)
    if registry is None or not incident_id:
        return
    registry[incident_id] = {**registry.get(incident_id, {}), **facts}
    registry.move_to_end(incident_id)
    while len(registry) > _REGISTRY_LIMIT:
        registry.popitem(last=False)


def with_private_facts(hass: Any, storage: Any, data: Any) -> dict:
    """An event's data with the true fields, for internal listeners only."""
    merged = dict(data or {})
    incident_id = merged.get("incident_id")
    if not incident_id:
        return merged
    registry = _registry(hass)
    facts = registry.get(incident_id) if registry is not None else None
    if facts:
        return {**merged, **facts}
    get_runtime = getattr(storage, "get_sos_runtime", None)
    runtime = get_runtime() if callable(get_runtime) else {}
    if (
        isinstance(runtime, dict)
        and runtime.get("sos_incident_id") == incident_id
        and is_duress_payload({
            "profile": runtime.get("sos_profile"),
            "behavior": runtime.get("sos_behavior"),
        })
    ):
        merged.update(
            profile=runtime.get("sos_profile"),
            behavior=runtime.get("sos_behavior"),
            trigger_type=runtime.get("sos_trigger_type"),
            alarm_state_before=runtime.get("sos_last_alarm_state"),
        )
    return merged
