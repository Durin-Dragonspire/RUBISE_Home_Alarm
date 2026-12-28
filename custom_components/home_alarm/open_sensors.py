"""Open-sensor checks for arming.

A contact sensor that is already open when the alarm arms cannot trigger it:
only a change of state does. These helpers find such sensors so arming can
warn about them (or, by policy, treat them as a violation).

Two checkpoints use them:

* the arm request, where interactive clients may ask the user to confirm;
* the moment the alarm becomes armed (end of the exit delay), where the
  configured ``armed_policy`` decides between bypassing and a violation.

Only open/close contacts count. Motion is ignored because someone is almost
always moving while arming. Sensors listed in a mode's ``allow_open_sensors``
are never reported; if open they stay bypassed until they close.
"""
from __future__ import annotations

from collections.abc import Callable, Iterable
from typing import Any

try:
    from .mqtt_diagnostics import CONTACT_SENSOR_TYPES, sensor_is_one_way_contact
    from .sensor_states import INACTIVE_SENSOR_STATES
except ImportError:  # Imported directly by standalone tools and tests.
    from mqtt_diagnostics import CONTACT_SENSOR_TYPES, sensor_is_one_way_contact
    from sensor_states import INACTIVE_SENSOR_STATES

# HA binary_sensor device classes that are contacts.
CONTACT_DEVICE_CLASSES: frozenset[str] = frozenset({
    "door", "window", "garage_door", "opening",
})

PROMPT_CONFIRM = "confirm"
PROMPT_WARN = "warn"
PROMPT_POLICIES: frozenset[str] = frozenset({PROMPT_CONFIRM, PROMPT_WARN})

ARMED_BYPASS = "bypass"
ARMED_VIOLATION = "violation"
ARMED_POLICIES: frozenset[str] = frozenset({ARMED_BYPASS, ARMED_VIOLATION})

DEFAULT_ARMING_POLICY: dict[str, str] = {
    "open_sensor_prompt": PROMPT_CONFIRM,
    "open_sensor_armed": ARMED_BYPASS,
}

STATE_OPEN = "open"
STATE_CLOSED = "closed"
STATE_UNAVAILABLE = "unavailable"

_ENTITY_OPEN = frozenset({"on", "open", "opening"})
_ENTITY_CLOSED = frozenset({"off", "closed", "closing"})
_ENTITY_UNAVAILABLE = frozenset({"unavailable", "unknown", ""})
_REPORTED_OPEN = frozenset({"open", "opened", "on"})
_REPORTED_CLOSED = frozenset({"closed", "close", "off"})

# HA reports these during an outage. They say nothing about the real state.
UNRELIABLE_ENTITY_STATES: frozenset[str] = frozenset({"unavailable", "unknown"})
# Words the alarm's inactive-state gate already treats as clear.
_CLEAR_REPORT_WORDS: frozenset[str] = INACTIVE_SENSOR_STATES


def is_real_entity_state(value: Any) -> bool:
    """True when an HA state value describes the device, not an outage."""
    return str(value or "").strip().lower() not in _ENTITY_UNAVAILABLE


def reconnect_is_unchanged(
    old_value: Any,
    last_real: Any,
    new_value: Any,
    active_states: Iterable[str] | None = None,
) -> bool:
    """True when a value arriving after an outage repeats the last real state.

    With no known real state this is False, so the event is handled as a real
    change: a false alarm is recoverable, a silently missed intrusion is not.
    ``active_states`` compares active against not active; ``None`` requires an
    exact match (HA ``event`` entities, whose state is a timestamp).
    """
    if old_value is not None and str(old_value).strip().lower() not in UNRELIABLE_ENTITY_STATES:
        return False
    if last_real is None:
        return False
    if active_states is None:
        return last_real == new_value
    active = set(active_states)
    return (last_real in active) == (new_value in active)


def is_attribute_only_update(old_state: Any, new_state: Any) -> bool:
    """True when HA changed only an entity's attributes (battery, signal, ...).

    HA keeps ``last_changed`` for an attribute-only update and renews it when
    an integration force-updates the same state, which is a real new report.
    Without both timestamps the update is not classified, so it is not dropped.
    """
    if old_state is None or new_state is None or old_state.state != new_state.state:
        return False
    old_changed = getattr(old_state, "last_changed", None)
    new_changed = getattr(new_state, "last_changed", None)
    return old_changed is not None and old_changed == new_changed


def reads_as_contact(sensor_type: Any, state: Any = None) -> bool:
    """True for a contact by RUBISE type or by the entity's HA device class."""
    if str(sensor_type or "").strip().lower() in CONTACT_SENSOR_TYPES:
        return True
    attributes = getattr(state, "attributes", None) or {}
    return str(attributes.get("device_class") or "").strip().lower() in CONTACT_DEVICE_CLASSES


def inactive_report_word(value: Any, contact_like: bool) -> str:
    """The state to report for a value the binding declares as clear.

    A word the alarm already reads as clear is kept. Anything else (``on`` on
    an inverted contact, a custom ``ok``) would read as an activation.
    """
    text = str(value or "").strip()
    if text.lower() in _CLEAR_REPORT_WORDS:
        return text
    return STATE_CLOSED if contact_like else "inactive"


def active_report_state(value: Any, contact_like: bool) -> str | None:
    """The state for an active value of a type that normally reports none.

    Only a word that normally means clear (``off`` on an inverted contact)
    needs one, so that no consumer reads the raw value as a clear.
    """
    if str(value or "").strip().lower() not in _CLEAR_REPORT_WORDS:
        return None
    return STATE_OPEN if contact_like else "active"


def _folded_states(values: Any) -> frozenset[str]:
    if not isinstance(values, (list, tuple, set, frozenset)):
        return frozenset()
    return frozenset(text for text in (str(item).strip().lower() for item in values) if text)


def _binding_polarity(cfg: Any) -> tuple[frozenset[str], frozenset[str], bool]:
    """Return a binding's active states, inactive states, and whether it is inverted.

    A binding is inverted when its active states are ones that normally mean
    closed (a normally-closed contact: ``off`` is open, ``on`` is closed).
    """
    source = cfg if isinstance(cfg, dict) else {}
    active = _folded_states(source.get("active_states", ["on"]))
    inactive = _folded_states(source.get("inactive_states"))
    return active, inactive, bool(active & _ENTITY_CLOSED) and not active & _ENTITY_OPEN


def binding_value_is_closed(
    cfg: Any,
    value: Any,
    *,
    closed_values: Iterable[str] = _ENTITY_CLOSED,
) -> bool:
    """True when ``value`` reads as closed for this binding's polarity."""
    text = str(value or "").strip().lower()
    if text in _ENTITY_UNAVAILABLE:
        return False
    active, inactive, inverted = _binding_polarity(cfg)
    if text in active:
        return False
    return inverted or text in inactive or text in closed_values


def _entity_reading(cfg: Any, value: Any) -> str:
    """Read one bound entity as open, closed, or unavailable."""
    text = str(value or "").strip().lower()
    if text in _ENTITY_UNAVAILABLE:
        return STATE_UNAVAILABLE
    active, _inactive, _inverted = _binding_polarity(cfg)
    if text in active:
        return STATE_OPEN
    if binding_value_is_closed(cfg, text):
        return STATE_CLOSED
    return STATE_OPEN if text in _ENTITY_OPEN else STATE_UNAVAILABLE


def normalize_arming_policy(value: Any) -> dict[str, str]:
    """Return a complete arming policy; unknown values fall back to defaults."""
    source = value if isinstance(value, dict) else {}
    prompt = str(source.get("open_sensor_prompt") or "").strip().lower()
    armed = str(source.get("open_sensor_armed") or "").strip().lower()
    return {
        "open_sensor_prompt": prompt if prompt in PROMPT_POLICIES else DEFAULT_ARMING_POLICY["open_sensor_prompt"],
        "open_sensor_armed": armed if armed in ARMED_POLICIES else DEFAULT_ARMING_POLICY["open_sensor_armed"],
    }


def validate_arming_policy_patch(patch: Any) -> str | None:
    """Return an error code for an invalid ``arming_policy`` patch, else None."""
    if not isinstance(patch, dict) or not patch:
        return "invalid_arming_policy"
    if set(patch) - set(DEFAULT_ARMING_POLICY):
        return "invalid_arming_policy"
    for key, choices in (("open_sensor_prompt", PROMPT_POLICIES), ("open_sensor_armed", ARMED_POLICIES)):
        if key in patch and (not isinstance(patch[key], str) or patch[key] not in choices):
            return f"invalid_{key}"
    return None


def _entity_bindings(sensor: dict) -> list[tuple[str, dict]]:
    rows: list[tuple[str, dict]] = []
    for binding in sensor.get("bindings") or []:
        if not isinstance(binding, dict) or binding.get("kind") != "ha_entity_state":
            continue
        if binding.get("enabled") is False:
            continue
        cfg = binding.get("config") if isinstance(binding.get("config"), dict) else {}
        entity_id = str(cfg.get("entity_id") or "").strip()
        if entity_id:
            rows.append((entity_id, cfg))
    return rows


def _entity_ids(sensor: dict) -> list[str]:
    return [entity_id for entity_id, _cfg in _entity_bindings(sensor)]


def is_contact_sensor(sensor: dict, get_state: Callable[[str], Any] | None = None) -> bool:
    """True for door/window style sensors, by RUBISE type or HA device class."""
    if str(sensor.get("sensor_type") or "").strip().lower() in CONTACT_SENSOR_TYPES:
        return True
    if get_state is None:
        return False
    for entity_id in _entity_ids(sensor):
        state = get_state(entity_id)
        attributes = getattr(state, "attributes", None) or {}
        if str(attributes.get("device_class") or "").lower() in CONTACT_DEVICE_CLASSES:
            return True
    return False


def last_reported_contact_state(activity_log: Any, sensor_id: str) -> str | None:
    """Return the newest reported open/closed state from the activity history."""
    if not isinstance(activity_log, dict):
        return None
    for day in sorted(activity_log, reverse=True):
        entries = activity_log.get(day)
        if not isinstance(entries, list):
            continue
        for entry in reversed(entries):
            if not isinstance(entry, dict) or entry.get("sensor_id") != sensor_id:
                continue
            state = str(entry.get("state") or "").strip().lower()
            if state in _REPORTED_OPEN:
                return STATE_OPEN
            if state in _REPORTED_CLOSED:
                return STATE_CLOSED
    return None


def entity_bound_state(sensor: dict, get_state: Callable[[str], Any]) -> str | None:
    """Read a sensor's Home Assistant entities now as open, closed or unavailable.

    Open also means active and closed also means clear, so this reads smoke,
    leak and motion sensors too. None when the sensor has no entity binding.
    """
    bindings = _entity_bindings(sensor)
    if not bindings:
        return None
    readings = []
    for entity_id, cfg in bindings:
        state = get_state(entity_id)
        reading = _entity_reading(cfg, getattr(state, "state", "") if state is not None else "")
        if reading == STATE_OPEN:
            return STATE_OPEN
        readings.append(reading)
    return STATE_CLOSED if STATE_CLOSED in readings else STATE_UNAVAILABLE


def bound_entity_ids(sensor: dict) -> list[str]:
    """The entities :func:`entity_bound_state` reads."""
    return _entity_ids(sensor)


def contact_state(
    sensor_id: str,
    sensor: dict,
    *,
    get_state: Callable[[str], Any] | None,
    activity_log: Any,
    get_mqtt_contact_state: Callable[[str, dict], str | None] | None = None,
) -> str | None:
    """Return open/closed/unavailable, or None when the state is unknown.

    Home Assistant entity bindings are authoritative and live, read with each
    binding's own active and inactive states. A subscribed MQTT contact can
    also report live availability and retained state. Other sources use the
    last open/closed report from the activity history. A one-way door has no
    current open/closed state, so it reads as unknown.
    """
    if get_state is not None:
        reading = entity_bound_state(sensor, get_state)
        if reading is not None:
            return reading
    if get_mqtt_contact_state is not None:
        reading = get_mqtt_contact_state(sensor_id, sensor)
        if reading is not None:
            return reading
    if sensor_is_one_way_contact(sensor_id, sensor, activity_log):
        return None
    return last_reported_contact_state(activity_log, sensor_id)


def find_open_sensors(
    data: dict,
    mode_key: str,
    *,
    is_active: Callable[[str, str], bool],
    zone_name: Callable[[str], str | None],
    get_state: Callable[[str], Any] | None = None,
    get_mqtt_contact_state: Callable[[str, dict], str | None] | None = None,
    ignore: Iterable[str] = (),
) -> dict[str, list[dict]]:
    """Return contacts that protect ``mode_key`` and are not closed.

    ``open`` lists sensors reported open; ``unavailable`` lists contacts whose
    Home Assistant entity or MQTT availability reports an outage;
    ``allowed_open`` lists open sensors the mode explicitly allows to be open.
    """
    result: dict[str, list[dict]] = {"open": [], "unavailable": [], "allowed_open": []}
    modes = data.get("modes") if isinstance(data.get("modes"), dict) else {}
    mode = modes.get(mode_key) if isinstance(modes.get(mode_key), dict) else {}
    allowed = {str(item) for item in mode.get("allow_open_sensors") or [] if isinstance(item, str)}
    skip = set(ignore)
    sensors = ((data.get("sensor_manager") or {}).get("sensors") or {})
    for sensor_id, sensor in sorted(sensors.items()):
        if not isinstance(sensor, dict) or sensor_id in skip:
            continue
        if not is_contact_sensor(sensor, get_state):
            continue
        if not is_active(sensor_id, mode_key):
            continue
        state = contact_state(
            sensor_id, sensor, get_state=get_state, activity_log=data.get("activity_log"),
            get_mqtt_contact_state=get_mqtt_contact_state,
        )
        if state not in (STATE_OPEN, STATE_UNAVAILABLE):
            continue
        row = {
            "sensor_id": sensor_id,
            "name": str(sensor.get("sensor_name") or sensor_id),
            "zone": zone_name(sensor_id),
            "state": state,
        }
        if state == STATE_OPEN and sensor_id in allowed:
            result["allowed_open"].append(row)
        elif state == STATE_OPEN:
            result["open"].append(row)
        elif sensor_id not in allowed:
            result["unavailable"].append(row)
    return result


def needs_attention(check: dict[str, list[dict]]) -> list[dict]:
    """Sensors the user should be told about: open plus unavailable."""
    return [*check.get("open", []), *check.get("unavailable", [])]
