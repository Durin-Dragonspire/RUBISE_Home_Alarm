"""Ecosystem presets for MQTT sensors.

A preset knows how one MQTT dialect looks: which topics to listen to while
learning, which JSON field carries the state and which value means open,
where availability, battery and tamper are reported, and how bursty the
source is. It turns a learned or imported device into a ``mqtt_state``
binding config. Everything here is pure data and pure functions.
"""
from __future__ import annotations

import copy
import re
from typing import Any

try:
    from .mqtt_diagnostics import json_value_text, lookup_json_path, json_path_present
except ImportError:  # Standalone tools and tests.
    from mqtt_diagnostics import json_value_text, lookup_json_path, json_path_present

MAX_CODE_IDS = 8
_BOOL_TRUE = ["true"]
_BOOL_FALSE = ["false"]

# Field hints: a known state field, the sensor type it suggests, and which
# values mean active and inactive. Order is preference when several appear.
_Z2M_FIELDS = [
    # Zigbee2MQTT: contact true means the magnet touches, i.e. closed.
    ("contact", {"sensor_type": "door", "active": _BOOL_FALSE, "inactive": _BOOL_TRUE}),
    ("water_leak", {"sensor_type": "water", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
    ("smoke", {"sensor_type": "smoke", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
    ("carbon_monoxide", {"sensor_type": "co", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
    ("occupancy", {"sensor_type": "pir", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE, "retrigger_seconds": 10}),
    ("presence", {"sensor_type": "pir", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE, "retrigger_seconds": 10}),
    ("vibration", {"sensor_type": "vibration", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
    ("action", {"sensor_type": "remote", "event_only": True}),
]

PRESETS: dict[str, dict[str, Any]] = {
    "zigbee2mqtt": {
        "kind": "named",
        "payload_format": "json",
        "base_topic": "zigbee2mqtt",
        "learn_topics": ["{base}/#"],
        "skip_topic_patterns": [r"^{base}/bridge(/|$)", r"/(set|get|availability)(/.*)?$"],
        "fields": _Z2M_FIELDS,
        "availability": {"template": "{topic}/availability", "online": ["online"], "offline": ["offline"], "json_path": "state"},
        "health": {"battery_path": "battery", "battery_low_path": "battery_low", "tamper_path": "tamper", "signal_path": "linkquality"},
        "import": True,
    },
    "tasmota": {
        "kind": "named",
        "payload_format": "auto",
        "learn_topics": ["stat/+/RESULT", "stat/+/POWER", "stat/+/POWER1", "tele/+/SENSOR"],
        "fields": [
            ("Switch1.Action", {"active": ["ON"], "inactive": ["OFF"]}),
            ("Switch1", {"active": ["ON"], "inactive": ["OFF"]}),
            ("POWER", {"active": ["ON"], "inactive": ["OFF"]}),
            ("POWER1", {"active": ["ON"], "inactive": ["OFF"]}),
        ],
        # Polarity of a Tasmota switch depends on wiring: learn it.
        "learn_polarity": True,
        "availability": {"template": "tele/{device}/LWT", "online": ["Online"], "offline": ["Offline"]},
    },
    "tasmota_rf": {
        "kind": "code",
        "payload_format": "json",
        "learn_topics": ["tele/+/RESULT"],
        "id_path": "RfReceived.Data",
        "event_only": True,
        "retrigger_seconds": 2,
        "auto_clear_seconds": 5,
        "availability": {"template": "tele/{device}/LWT", "online": ["Online"], "offline": ["Offline"]},
    },
    "esphome": {
        "kind": "named",
        "payload_format": "text",
        "learn_topics": ["+/binary_sensor/+/state"],
        "text_hint": {"active": ["ON"], "inactive": ["OFF"]},
        "availability": {"template": "{device}/status", "online": ["online"], "offline": ["offline"]},
    },
    "shelly": {
        "kind": "named",
        "payload_format": "auto",
        "learn_topics": ["shellies/+/sensor/state", "shellies/+/status", "+/status/+"],
        "fields": [
            ("motion", {"sensor_type": "pir", "active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
            ("state", {"active": _BOOL_TRUE, "inactive": _BOOL_FALSE}),
        ],
        "text_values": {"open": ("door", "active"), "close": ("door", "inactive")},
        "learn_polarity": True,
        "availability_by_prefix": {
            "shellies/": {"template": "shellies/{device}/online", "online": ["true"], "offline": ["false"]},
            "": {"template": "{device}/online", "online": ["true"], "offline": ["false"]},
        },
        "health": {"battery_path": "bat.value", "tamper_path": "tamper"},
    },
    "openmqttgateway": {
        "kind": "code",
        "payload_format": "json",
        "learn_topics": ["home/+/433toMQTT", "home/+/RFtoMQTT"],
        "id_path": "value",
        "event_only": True,
        "retrigger_seconds": 2,
        "auto_clear_seconds": 5,
        "availability": {"template": "home/{device}/LWT", "online": ["online"], "offline": ["offline"]},
    },
    "rtl_433": {
        "kind": "code",
        "payload_format": "json",
        "learn_topics": ["rtl_433/+/events"],
        "id_path": "id",
        "state_fields": ["contact_open", "state", "alarm", "motion", "event", "cmd"],
        "event_only": True,
        "retrigger_seconds": 2,
        "auto_clear_seconds": 5,
        "health": {"battery_ok_path": "battery_ok", "tamper_path": "tamper"},
    },
    "generic": {
        "kind": "named",
        "payload_format": "auto",
        "learn_topics": [],
        "learn_polarity": True,
    },
}

# Fields that change on their own and never carry a sensor state.
NOISY_FIELDS = frozenset({
    "linkquality", "battery", "voltage", "last_seen", "update", "update_available",
    "elapsed", "temperature", "humidity", "pressure", "illuminance", "illuminance_lux",
    "rssi", "snr", "noise", "time", "Time", "Uptime", "UptimeSec", "Heap", "LoadAvg",
    "Sync", "Low", "High", "RfKey", "length", "protocol", "pulselength", "delay",
    "mic", "freq", "battery_ok", "power_outage_count", "device_temperature",
    "tamper", "battery_low", "bat", "value_raw", "frequency", "bit_length",
})

# Mapping fields per sensor type: (active field, inactive field).
TYPE_MAPPING_FIELDS = {
    "door": ("open_payloads", "closed_payloads"),
    "contact": ("open_payloads", "closed_payloads"),
    "window": ("open_payloads", "closed_payloads"),
    "water": ("wet_payloads", "dry_payloads"),
    "smoke": ("detected_payloads", "clear_payloads"),
    "co": ("detected_payloads", "clear_payloads"),
    "vibration": ("detected_payloads", "clear_payloads"),
}
_DEFAULT_MAPPING_FIELDS = ("active_payloads", "inactive_payloads")
STATEFUL_TYPES = frozenset({"door", "contact", "window", "water", "smoke", "co"})


def preset(preset_id: str | None) -> dict | None:
    return PRESETS.get(str(preset_id or ""))


def preset_catalog() -> list[dict]:
    """JSON-safe summary for the panel's ecosystem picker."""
    rows = []
    for preset_id, spec in PRESETS.items():
        rows.append({
            "id": preset_id,
            "kind": spec["kind"],
            "payload_format": spec.get("payload_format", "auto"),
            "base_topic": spec.get("base_topic"),
            "learn_topics": list(spec.get("learn_topics", [])),
            "event_only": bool(spec.get("event_only")),
            "import": bool(spec.get("import")),
            "has_availability": bool(spec.get("availability") or spec.get("availability_by_prefix")),
        })
    return rows


def learn_topics(preset_id: str, *, base_topic: str | None = None, topic: str | None = None) -> list[str]:
    """Subscription filters for a learn session."""
    spec = preset(preset_id)
    if spec is None:
        raise ValueError("unknown_preset")
    if preset_id == "generic":
        value = str(topic or "").strip()
        if not value:
            raise ValueError("topic_required")
        return [value]
    patterns = list(spec.get("learn_topics", []))
    if not any("{base}" in pattern for pattern in patterns):
        return patterns
    base = _clean_base(base_topic or spec.get("base_topic") or "")
    return [pattern.replace("{base}", base) for pattern in patterns]


def _clean_base(value: str) -> str:
    text = str(value or "").strip().strip("/")
    if not text or any(ch in text for ch in "+#\x00"):
        raise ValueError("invalid_base_topic")
    return text


def skip_topic(preset_id: str, topic: str, *, base_topic: str | None = None) -> bool:
    spec = preset(preset_id) or {}
    patterns = spec.get("skip_topic_patterns") or []
    if not patterns:
        return False
    base = re.escape(_clean_base(base_topic or spec.get("base_topic") or "x"))
    return any(re.search(pattern.replace("{base}", base), topic) for pattern in patterns)


def device_name(preset_id: str, topic: str, *, base_topic: str | None = None) -> str:
    """The ecosystem's device name for a topic, for labels and availability."""
    spec = preset(preset_id) or {}
    parts = topic.split("/")
    if preset_id == "zigbee2mqtt":
        base = _clean_base(base_topic or spec.get("base_topic") or "zigbee2mqtt")
        return topic[len(base) + 1:] if topic.startswith(base + "/") else topic
    if preset_id in {"tasmota", "tasmota_rf", "openmqttgateway"} and len(parts) >= 2:
        return parts[1]
    if preset_id == "shelly" and parts[0] == "shellies" and len(parts) >= 2:
        return parts[1]
    if preset_id in {"esphome", "shelly"} and parts:
        return parts[0]
    if preset_id == "rtl_433" and len(parts) >= 2:
        return parts[1]
    return topic


def availability_for(preset_id: str, topic: str, *, base_topic: str | None = None) -> dict | None:
    spec = preset(preset_id) or {}
    rule = spec.get("availability")
    by_prefix = spec.get("availability_by_prefix") or {}
    if by_prefix:
        rule = next((value for prefix, value in by_prefix.items() if topic.startswith(prefix)), None)
    if not rule:
        return None
    device = device_name(preset_id, topic, base_topic=base_topic)
    result = {
        "topic": rule["template"].replace("{topic}", topic).replace("{device}", device),
        "online_payloads": list(rule["online"]),
        "offline_payloads": list(rule["offline"]),
    }
    if rule.get("json_path"):
        result["json_path"] = rule["json_path"]
    return result


def field_hint(preset_id: str, field: str) -> dict | None:
    for name, hint in (preset(preset_id) or {}).get("fields", []):
        if name == field:
            return hint
    return None


def binding_config(proposal: dict, sensor_type: str) -> dict:
    """Build a ``mqtt_state`` binding config from a learned or imported proposal.

    ``proposal`` carries the topic, payload format, state path, the values
    that mean active and inactive, optional ID matching and health fields.
    The mapping field names follow the sensor type (door → open/closed,
    water → wet/dry, smoke → detected/clear, otherwise active/inactive).
    """
    sensor_type = str(sensor_type or "unknown").strip().lower()
    active_field, inactive_field = TYPE_MAPPING_FIELDS.get(sensor_type, _DEFAULT_MAPPING_FIELDS)
    cfg: dict[str, Any] = {
        "topic": str(proposal["topic"]),
        "payload_format": "json" if proposal.get("payload_format") == "json" else "text",
        "retained_policy": "state_only" if sensor_type in STATEFUL_TYPES and not proposal.get("event_only") else "ignore",
        active_field: [str(value) for value in proposal.get("active_values", []) if str(value)],
    }
    inactive = [str(value) for value in proposal.get("inactive_values", []) if str(value)]
    if inactive:
        cfg[inactive_field] = inactive
    if cfg["payload_format"] == "json":
        cfg["json_state_path"] = str(proposal.get("json_state_path") or "state")
        match = proposal.get("match_sensor_id")
        if match not in (None, "", []):
            cfg["json_sensor_id_path"] = str(proposal.get("json_sensor_id_path") or "id")
            cfg["match_sensor_id"] = match if isinstance(match, list) else str(match)
    for key in ("retrigger_seconds", "auto_clear_seconds"):
        if proposal.get(key):
            cfg[key] = int(proposal[key])
    if inactive and "auto_clear_seconds" in cfg:
        # A sensor that reports its own clear state needs no timer.
        cfg.pop("auto_clear_seconds")
    for key in ("battery_path", "battery_low_path", "battery_ok_path", "tamper_path", "signal_path"):
        if proposal.get(key):
            cfg[key] = str(proposal[key])
    if isinstance(proposal.get("availability"), dict):
        cfg["availability"] = copy.deepcopy(proposal["availability"])
    if proposal.get("preset"):
        cfg["preset"] = str(proposal["preset"])
    return cfg


def health_paths(preset_id: str, parsed: dict | None) -> dict:
    """Health paths of a preset that the observed payload actually contains."""
    spec = preset(preset_id) or {}
    result = {}
    for key, path in (spec.get("health") or {}).items():
        if isinstance(parsed, dict) and json_path_present(lookup_json_path(parsed, path)):
            result[key] = path
    return result


# ── Zigbee2MQTT device import ──────────────────────────────────────────────

def _iter_exposes(exposes) -> list[dict]:
    """Flatten Zigbee2MQTT exposes (features can nest)."""
    found = []
    stack = list(exposes or []) if isinstance(exposes, list) else []
    while stack and len(found) < 256:
        item = stack.pop(0)
        if not isinstance(item, dict):
            continue
        found.append(item)
        features = item.get("features")
        if isinstance(features, list):
            stack.extend(features)
    return found


def zigbee2mqtt_devices(devices, *, base_topic: str = "zigbee2mqtt", bound_topics: set[str] | None = None) -> list[dict]:
    """Importable sensors from a ``<base>/bridge/devices`` payload."""
    base = _clean_base(base_topic)
    bound_topics = bound_topics or set()
    rows = []
    if not isinstance(devices, list):
        return rows
    order = [name for name, _hint in _Z2M_FIELDS]
    for device in devices[:512]:
        if not isinstance(device, dict) or device.get("type") == "Coordinator":
            continue
        name = device.get("friendly_name")
        if not isinstance(name, str) or not name.strip():
            continue
        definition = device.get("definition") if isinstance(device.get("definition"), dict) else {}
        exposes = _iter_exposes(definition.get("exposes"))
        properties = {item.get("property"): item for item in exposes if isinstance(item.get("property"), str)}
        primary = next((prop for prop in order if prop in properties), None)
        if primary is None:
            continue
        hint = field_hint("zigbee2mqtt", primary) or {}
        topic = f"{base}/{name}"
        proposal = {
            "preset": "zigbee2mqtt",
            "topic": topic,
            "payload_format": "json",
            "json_state_path": primary,
            "active_values": list(hint.get("active") or []),
            "inactive_values": list(hint.get("inactive") or []),
            "availability": availability_for("zigbee2mqtt", topic, base_topic=base),
        }
        if hint.get("event_only"):
            values = properties[primary].get("values")
            proposal["active_values"] = [str(value) for value in values[:16]] if isinstance(values, list) else []
            proposal["event_only"] = True
        if hint.get("retrigger_seconds"):
            proposal["retrigger_seconds"] = hint["retrigger_seconds"]
        for key, path in PRESETS["zigbee2mqtt"]["health"].items():
            if path in properties:
                proposal[key] = path
        rows.append({
            "friendly_name": name[:128],
            "ieee_address": str(device.get("ieee_address") or "")[:32],
            "model": str(definition.get("model") or device.get("model_id") or "")[:64],
            "vendor": str(definition.get("vendor") or device.get("manufacturer") or "")[:64],
            "description": str(definition.get("description") or "")[:128],
            "sensor_type": hint.get("sensor_type", "unknown"),
            "state_property": primary,
            "properties": sorted(prop for prop in properties if prop in order or prop in PRESETS["zigbee2mqtt"]["health"].values())[:16],
            "already_bound": topic in bound_topics,
            "proposal": proposal,
        })
    return rows


def suggested_sensor_id(name: str, existing: set[str]) -> str:
    """A free ``[a-z0-9_]+`` sensor ID derived from a device name."""
    slug = re.sub(r"[^a-z0-9]+", "_", str(name or "").lower()).strip("_")[:48] or "mqtt_sensor"
    candidate = slug
    counter = 2
    while candidate in existing:
        candidate = f"{slug}_{counter}"
        counter += 1
    return candidate


def flatten_fields(parsed, *, limit: int = 40) -> dict[str, str]:
    """Scalar leaves of a JSON object as dotted paths (depth ≤ 3)."""
    fields: dict[str, str] = {}

    def walk(value, prefix, depth):
        if len(fields) >= limit:
            return
        if isinstance(value, dict):
            if depth >= 3:
                return
            for key, item in value.items():
                if isinstance(key, str) and len(key) <= 64:
                    walk(item, f"{prefix}.{key}" if prefix else key, depth + 1)
        elif not isinstance(value, list):
            fields[prefix] = json_value_text(value)[:64]

    walk(parsed, "", 0)
    return fields
