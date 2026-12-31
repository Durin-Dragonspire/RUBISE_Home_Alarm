"""Camera metadata and detection ingress. Home Assistant owns video transport."""

from __future__ import annotations

import asyncio
from collections import OrderedDict
from copy import deepcopy
from datetime import datetime, timezone
import hashlib
import json
import logging
import re
from typing import Any

from .camera_onvif import NativeOnvifAdapter
from .camera_stills import CameraStillManager, DisabledCameraStills, INTERVALS
from .sensor_states import is_tamper_signal
from .storage_compat import restore_mapping_in_place

_LOGGER = logging.getLogger(__name__)

try:  # Lightweight unit tests may not provide Home Assistant's callback helper.
    from homeassistant.core import callback as ha_callback
except ImportError:  # pragma: no cover - exercised by isolated source tests
    def ha_callback(func):
        setattr(func, "_hass_callback", True)
        return func

DETECTION_TYPES = frozenset({
    "motion", "person", "occupancy", "vehicle", "pet", "package", "sound",
    "crying", "glass_break", "doorbell", "line_crossing", "intrusion",
    "tamper", "scene_change", "health_problem", "custom",
})
DESTINATIONS = frozenset({"ignore", "diagnostics", "alarm_sensor", "alert_only"})
DEVICE_CLASS_TYPES = {
    "motion": "motion", "occupancy": "occupancy", "sound": "sound",
    "tamper": "tamper", "problem": "health_problem",
}
MAX_CAMERAS = 128
MAX_CHANNELS = 32
MAX_EVENTS = 128
MAX_RECENT_EVENTS = 512
MAX_OBSERVED_COUNT = 2**31 - 1
INVALID_STATES = frozenset({"unknown", "unavailable", "none", ""})


def stable_camera_id(*, device_id: str = "", unique_id: str = "", entity_id: str = "") -> str:
    evidence = str(device_id or unique_id or entity_id).strip()
    if not evidence:
        raise ValueError("camera_identity_required")
    return "camera_" + hashlib.sha256(evidence.encode("utf-8")).hexdigest()[:20]


def stable_channel_id(camera_id: str, source_ref: str) -> str:
    if not camera_id or not source_ref:
        raise ValueError("camera_channel_source_required")
    digest = hashlib.sha256(f"{camera_id}\0{source_ref}".encode("utf-8")).hexdigest()[:16]
    return f"channel_{digest}"


def sensor_id_for(channel_id: str) -> str:
    return f"sensor_camera_{channel_id.removeprefix('channel_')}"


def camera_sensor_id(camera_id: str) -> str:
    return f"sensor_camera_{camera_id.removeprefix('camera_')}"


def channel_routes(channel: dict) -> tuple[bool, bool]:
    """Return (alerts, alarm), including pre-upgrade channel records."""
    destination = channel.get("destination")
    return (
        channel.get("alert_enabled", destination in {"alert_only", "alarm_sensor"}) is True,
        channel.get("alarm_enabled", destination == "alarm_sensor") is True,
    )


def mapped_detection_type(domain: str, device_class: str | None, event_types=()) -> tuple[str, str]:
    """Names are deliberately not evidence of a person analytic."""
    kinds = {str(value).strip().lower() for value in (event_types or ())}
    if domain == "event" and len(kinds) == 1:
        kind = next(iter(kinds))
        return (kind if kind in DETECTION_TYPES else "custom"), "event_type"
    if domain == "binary_sensor" and str(device_class or "").lower() in DEVICE_CLASS_TYPES:
        return DEVICE_CLASS_TYPES[str(device_class).lower()], "device_class"
    return "custom", "unconfirmed"


def named_detection_type(name: str, kind: str, evidence: str) -> tuple[str, str]:
    """Use names as a labelled hint, never as proof of event delivery."""
    if kind not in {"motion", "custom"}:
        return kind, evidence
    words = set(re.findall(r"[a-z]+", str(name).lower().replace("_", " ")))
    for label, aliases in (
        ("person", {"person", "human"}), ("vehicle", {"vehicle", "car"}),
        ("pet", {"pet", "animal"}), ("package", {"package", "parcel"}),
    ):
        if words & aliases:
            return label, "inferred_name"
    return kind, evidence


def bind_camera_channel(storage, camera: dict, channel: dict, sensor_id: str) -> None:
    sensors = storage.data["sensor_manager"]["sensors"]
    sensor = sensors[sensor_id]
    if sensor.get("origin") != "camera" or sensor.get("origin_detail") not in {None, camera["camera_id"]}:
        raise ValueError("camera_sensor_binding_invalid")
    config = {"camera_id": camera["camera_id"], "channel_id": channel["channel_id"]}
    if not any(binding.get("kind") == "camera_detection" and binding.get("config") == config
               for binding in sensor.get("bindings", []) if isinstance(binding, dict)):
        sensor.setdefault("bindings", []).append({"kind": "camera_detection", "config": config,
                                                  "sensor_instance_id": sensor.get("sensor_instance_id")})
    channel["sensor_id"] = sensor_id


def ensure_camera_sensor(storage, camera: dict) -> str:
    sensors = storage.data["sensor_manager"]["sensors"]
    camera_id = camera["camera_id"]
    sensor_id = camera.get("sensor_id") or camera_sensor_id(camera_id)
    if sensor_id not in sensors:
        storage.add_managed_sensor(sensor_id, camera["name"], "camera", origin="camera",
                                   origin_detail=camera_id)
    elif sensors[sensor_id].get("origin") != "camera" or sensors[sensor_id].get("origin_detail") != camera_id:
        raise ValueError("camera_sensor_binding_invalid")
    camera["sensor_id"] = sensor_id
    for channel in camera.get("channels", {}).values():
        if not channel.get("sensor_id"):
            bind_camera_channel(storage, camera, channel, sensor_id)
    return sensor_id


def migrate_camera_sensor_layout(storage) -> bool:
    """Consolidate legacy per-channel records only where policies are equivalent."""
    data = storage.data
    cameras = registry_for(storage)["cameras"]
    sensors = data["sensor_manager"]["sensors"]
    zones = data.get("zones", {})
    modes = data.get("modes", {})
    rules = data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
    changed = False

    def policy(sensor_id: str) -> tuple:
        sensor = sensors[sensor_id]
        memberships = tuple(sorted(zone_id for zone_id, zone in zones.items()
                                   if isinstance(zone, dict) and sensor_id in zone.get("sensors", [])))
        mode_membership = tuple(sorted((mode_id, field) for mode_id, mode in modes.items()
                                       if isinstance(mode, dict)
                                       for field in ("sensors", "sensor_ids", "excluded_sensors")
                                       if sensor_id in mode.get(field, [])))
        return sensor.get("enabled", True), memberships, mode_membership

    for camera_id, camera in cameras.items():
        if not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
            continue
        channels = camera.get("channels", {})
        if camera.get("sensor_layout_version") == 2:
            continue
        owners = {channel.get("sensor_id") for channel in channels.values()
                  if isinstance(channel, dict) and channel.get("sensor_id") in sensors}
        alarm_owners = {channel.get("sensor_id") for channel in channels.values()
                        if isinstance(channel, dict) and channel.get("sensor_id") in owners
                        and channel_routes(channel)[1]}
        if not owners:
            primary = ensure_camera_sensor(storage, camera)
        else:
            primary = sorted(alarm_owners or owners)[0]
            camera["sensor_id"] = primary
            if sensors[primary].get("origin") == "camera" and not sensors[primary].get("origin_detail"):
                sensors[primary]["origin_detail"] = camera_id
        primary_policy = policy(primary)
        original_channels = {owner: {channel_id for channel_id, channel in channels.items()
                                     if channel.get("sensor_id") == owner} for owner in owners}
        moved: dict[str, set[str]] = {}
        for channel_id, channel in channels.items():
            if not isinstance(channel, dict):
                continue
            owner = channel.get("sensor_id")
            alerts, alarm = channel_routes(channel)
            channel["alert_enabled"] = alerts
            channel["alarm_enabled"] = alarm
            if not owner:
                bind_camera_channel(storage, camera, channel, primary)
                continue
            if owner == primary:
                continue
            other_policy = policy(owner)
            if other_policy != primary_policy:
                continue
            if any(
                not isinstance(binding, dict)
                or binding.get("kind") != "camera_detection"
                or (binding.get("config") or {}).get("camera_id") != camera_id
                for binding in sensors[owner].get("bindings", [])
            ):
                continue
            bind_camera_channel(storage, camera, channel, primary)
            sensors[owner]["bindings"] = [
                binding for binding in sensors[owner].get("bindings", [])
                if not (binding.get("kind") == "camera_detection"
                        and binding.get("config", {}).get("channel_id") == channel_id)
            ]
            moved.setdefault(owner, set()).add(channel_id)

        for owner, channel_ids in moved.items():
            remaining = {channel_id for channel_id, channel in channels.items()
                         if channel.get("sensor_id") == owner}
            for rule in rules:
                if not isinstance(rule, dict):
                    continue
                refs = rule.get("sensor_ids") or rule.get("sensors") or []
                if owner not in refs:
                    continue
                filters = rule.setdefault("camera_channel_filters", {})
                if primary in refs and primary not in filters:
                    filters[primary] = sorted(original_channels.get(primary, set()))
                original_filter = set(filters.get(owner, original_channels.get(owner, set())))
                filters[primary] = sorted(set(filters.get(primary, [])) | (channel_ids & original_filter))
                if remaining:
                    filters[owner] = sorted(original_filter & remaining)
                else:
                    filters.pop(owner, None)
                for field in ("sensor_ids", "sensors"):
                    if isinstance(rule.get(field), list):
                        rule[field] = list(dict.fromkeys(
                            [*rule[field], primary] if remaining else
                            [primary if value == owner else value for value in rule[field]]
                        ))
            if remaining:
                continue
            for zone in zones.values():
                if isinstance(zone, dict):
                    zone["sensors"] = [value for value in zone.get("sensors", []) if value != owner]
            for mode in modes.values():
                if isinstance(mode, dict):
                    for field in ("sensors", "sensor_ids", "excluded_sensors"):
                        if isinstance(mode.get(field), list):
                            mode[field] = [value for value in mode[field] if value != owner]
            sensors.pop(owner)
            stat = data.get("sensor_stats", {}).pop(owner, None)
            recorder = getattr(storage, "record_history_change", None)
            if stat is not None and callable(recorder):
                recorder(("sensor_stats", owner), operation="delete")
            if isinstance(stat, dict):
                data["sensor_manager"].setdefault("sensor_stats_archive", []).append({
                    **stat, "sensor_id": owner, "retired_reason": "camera_sensor_consolidation",
                })
        camera["sensor_layout_version"] = 2
        changed = True
    return changed


def remove_placeholder_topics(storage) -> bool:
    """Drop the untouched "documentation" channel that older enrollments created.

    It was never a camera topic. A channel the user mapped, routed, separated or
    chose in an alert rule stays.
    """
    data = storage.data
    filters = [channel_ids for rule in data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
               if isinstance(rule, dict) for channel_ids in (rule.get("camera_channel_filters") or {}).values()]
    changed = False
    for camera in registry_for(storage)["cameras"].values():
        if not isinstance(camera, dict) or camera.get("source_kind") != "onvif":
            continue
        for channel_id, channel in list(camera.get("channels", {}).items()):
            if (channel.get("onvif_topic") != "documentation"
                    or channel.get("mapping_source") != "unconfirmed_onvif"
                    or channel.get("destination") != "diagnostics" or any(channel_routes(channel))
                    or channel.get("onvif_item_name")
                    or channel.get("sensor_id") not in {None, camera.get("sensor_id")}
                    or any(channel_id in channel_ids for channel_ids in filters)):
                continue
            sensor = data["sensor_manager"]["sensors"].get(channel.get("sensor_id"))
            if sensor:
                sensor["bindings"] = [
                    binding for binding in sensor.get("bindings", [])
                    if not (binding.get("kind") == "camera_detection"
                            and binding.get("config", {}).get("channel_id") == channel_id)
                ]
            del camera["channels"][channel_id]
            changed = True
    return changed


def camera_sensor_unused(storage, camera: dict) -> bool:
    """True when only this camera uses its own sensor: no other source, rule or recipe."""
    data = storage.data
    manager = data["sensor_manager"]
    sensor_id = camera.get("sensor_id")
    sensor = manager["sensors"].get(sensor_id)
    if (not sensor or sensor.get("origin") != "camera" or sensor.get("origin_detail") != camera["camera_id"]
            or any(not isinstance(binding, dict) or binding.get("kind") != "camera_detection"
                   or binding.get("config", {}).get("camera_id") != camera["camera_id"]
                   for binding in sensor.get("bindings") or [])):
        return False

    def mentions(value) -> bool:
        if isinstance(value, dict):
            return sensor_id in value or any(mentions(child) for child in value.values())
        if isinstance(value, list):
            return any(mentions(child) for child in value)
        return value == sensor_id

    return not any(mentions(value) for value in (
        data.get("notifications", {}).get("sensor_alerts"), data.get("security", {}).get("sos"),
        manager.get("recipes"), manager.get("external_event_sources"),
    ))


def registry_for(storage) -> dict:
    registry = storage.data.setdefault("camera_registry", {"version": 1, "cameras": {}})
    if not isinstance(registry, dict):
        raise ValueError("camera_registry_invalid")
    registry.setdefault("version", 1)
    registry.setdefault("cameras", {})
    return registry


def routing_fingerprint(registry: dict, credentials: dict) -> str:
    cameras = {}
    for camera_id, camera in registry.get("cameras", {}).items():
        if not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
            continue
        channels = {}
        for channel_id, channel in camera.get("channels", {}).items():
            if not isinstance(channel, dict):
                continue
            channels[channel_id] = {
                key: channel.get(key) for key in (
                    "source_ref", "destination", "sensor_id", "source_event_type",
                    "onvif_item_name", "detection_type", "alert_enabled", "alarm_enabled",
                )
            }
            if channel.get("destination") == "ignore":
                channels[channel_id]["event_capture"] = channel.get("event_capture") is True
        cameras[camera_id] = {
            "source_kind": camera.get("source_kind"),
            "onvif_endpoint": camera.get("onvif_endpoint") if camera.get("source_kind") == "onvif" else None,
            "channels": channels,
        }
    payload = {"cameras": cameras, "credentials": credentials}
    return hashlib.sha256(json.dumps(payload, sort_keys=True, separators=(",", ":"), default=str).encode()).hexdigest()


def discover_ha_detection_sources(hass) -> list[dict]:
    """Inventory HA-published detection entities without inferring device ownership."""
    from homeassistant.helpers import entity_registry as er

    sources = []
    for entry in er.async_get(hass).entities.values():
        entity_id = str(getattr(entry, "entity_id", "") or "")
        domain = entity_id.partition(".")[0]
        if domain not in {"binary_sensor", "event"} or getattr(entry, "disabled_by", None):
            continue
        state = hass.states.get(entity_id)
        attributes = getattr(state, "attributes", {}) or {}
        device_class = (attributes.get("device_class") or getattr(entry, "device_class", None)
                        or getattr(entry, "original_device_class", None))
        variants = attributes.get("event_types") if domain == "event" else None
        event_types = sorted({str(value).strip().lower() for value in variants if str(value).strip()}) if (
            isinstance(variants, (list, tuple))
        ) else []
        for event_type in (event_types[:MAX_CHANNELS] or [""]):
            kind, evidence = mapped_detection_type(domain, device_class, [event_type] if event_type else ())
            if domain == "binary_sensor":
                kind, evidence = named_detection_type(
                    getattr(entry, "name", None) or getattr(entry, "original_name", None) or entity_id,
                    kind, evidence,
                )
            sources.append({
                "source_ref": entity_id,
                "source_event_type": event_type,
                "detection_type": kind,
                "mapping_source": evidence,
                "device_id": str(getattr(entry, "device_id", "") or ""),
                "name": str(getattr(entry, "name", None) or getattr(entry, "original_name", None)
                            or entity_id)[:128],
                "present": state is not None,
                "available": bool(state and state.state not in INVALID_STATES),
            })
    sources.sort(key=lambda row: (row["name"].casefold(), row["source_ref"], row["source_event_type"]))
    return sources[:2048]


def discover_ha_candidates(hass, stored: dict | None = None) -> list[dict]:
    """Read HA registries only; discovery does not enroll alarm inputs."""
    from homeassistant.helpers import device_registry as dr
    from homeassistant.helpers import entity_registry as er

    entities = er.async_get(hass)
    devices = dr.async_get(hass)
    grouped: dict[str, dict] = {}
    camera_count_by_device: dict[str, int] = {}
    for entry in entities.entities.values():
        if str(getattr(entry, "entity_id", "") or "").startswith("camera.") and not getattr(entry, "disabled_by", None):
            device_id = str(getattr(entry, "device_id", "") or "")
            if device_id:
                camera_count_by_device[device_id] = camera_count_by_device.get(device_id, 0) + 1
    for entry in entities.entities.values():
        entity_id = str(getattr(entry, "entity_id", "") or "")
        if not entity_id.startswith("camera.") or getattr(entry, "disabled_by", None):
            continue
        device_id = str(getattr(entry, "device_id", "") or "")
        unique_id = str(getattr(entry, "unique_id", "") or "")
        shared_device = bool(device_id and (camera_count_by_device.get(device_id) == 1
                                            or str(getattr(entry, "platform", "")) == "onvif"))
        camera_id = stable_camera_id(device_id=device_id if shared_device else "",
                                     unique_id=f"{device_id}/{unique_id}" if unique_id else "",
                                     entity_id=f"{device_id}/{entity_id}")
        existing = next((row for row in (stored or {}).values()
                         if isinstance(row, dict) and (
                             (unique_id and row.get("camera_unique_id") == unique_id
                              and row.get("ha_device_id") == device_id)
                             or row.get("camera_entity_id") == entity_id
                             or (shared_device and row.get("ha_device_id") == device_id)
                         )), None)
        if existing:
            camera_id = existing["camera_id"]
        device = devices.async_get(device_id) if device_id else None
        state = hass.states.get(entity_id)
        candidate = grouped.setdefault(camera_id, {
            "camera_id": camera_id,
            "name": str(getattr(device, "name_by_user", None) or getattr(device, "name", None)
                        or getattr(entry, "name", None) or entity_id)[:128],
            "source_kind": "home_assistant",
            "source_integration": str(getattr(entry, "platform", "") or "")[:64],
            "ha_device_id": device_id,
            "camera_unique_id": unique_id,
            "camera_entity_id": entity_id,
            "media_available": bool(state and state.state not in INVALID_STATES),
            "detections": [],
        })
        if not candidate["camera_entity_id"]:
            candidate["camera_entity_id"] = entity_id
    for camera_id, candidate in grouped.items():
        device_id = candidate["ha_device_id"]
        if not device_id or (camera_count_by_device.get(device_id, 0) > 1
                             and candidate.get("source_integration") != "onvif"):
            continue
        for entry in entities.entities.values():
            if str(getattr(entry, "device_id", "") or "") != device_id or getattr(entry, "disabled_by", None):
                continue
            entity_id = str(getattr(entry, "entity_id", "") or "")
            domain = entity_id.partition(".")[0]
            if domain not in {"binary_sensor", "event"}:
                continue
            state = hass.states.get(entity_id)
            attributes = getattr(state, "attributes", {}) or {}
            device_class = attributes.get("device_class") or getattr(entry, "device_class", None) or getattr(entry, "original_device_class", None)
            event_types = attributes.get("event_types")
            variants = sorted({str(value).strip().lower() for value in event_types if str(value).strip()}) if (
                domain == "event" and isinstance(event_types, (list, tuple))
            ) else [""]
            if not variants:
                variants = [""]
            for source_event_type in variants[:MAX_CHANNELS]:
                kind, evidence = mapped_detection_type(
                    domain, device_class, [source_event_type] if source_event_type else (),
                )
                if domain == "binary_sensor":
                    kind, evidence = named_detection_type(
                        getattr(entry, "name", None) or getattr(entry, "original_name", None) or entity_id,
                        kind, evidence,
                    )
                candidate["detections"].append({
                    "channel_id": stable_channel_id(camera_id, entity_id + ("#" + source_event_type if source_event_type else "")),
                    "source_ref": entity_id,
                    "detection_type": kind,
                    "mapping_source": evidence,
                    "name": str(getattr(entry, "name", None) or getattr(entry, "original_name", None)
                                or entity_id)[:128],
                    **({"source_event_type": source_event_type} if source_event_type else {}),
                    "available": bool(state and state.state not in INVALID_STATES),
                })
        candidate["detections"].sort(key=lambda row: row["source_ref"])
    return sorted(grouped.values(), key=lambda row: row["name"].casefold())


def validate_registry(registry: dict, sensors: dict) -> None:
    if not isinstance(registry, dict) or registry.get("version") != 1:
        raise ValueError("camera_registry_invalid")
    cameras = registry.get("cameras")
    if not isinstance(cameras, dict) or len(cameras) > MAX_CAMERAS:
        raise ValueError("camera_capacity_or_shape_invalid")
    used_sources: set[tuple[str, str]] = set()
    used_sensors: dict[str, str] = {}
    used_media: set[str] = set()
    used_onvif_endpoints: set[tuple[str, int]] = set()
    for camera_id, camera in cameras.items():
        if not re.fullmatch(r"camera_[a-z0-9_]{1,80}", str(camera_id)) or not isinstance(camera, dict):
            raise ValueError("camera_identity_invalid")
        if camera.get("camera_id") != camera_id or camera.get("source_kind") not in {"home_assistant", "manual", "generic", "onvif"}:
            raise ValueError("camera_source_invalid")
        if camera.get("lifecycle") not in {"managed", "disabled", "excluded"}:
            raise ValueError("camera_lifecycle_invalid")
        validate_camera_access(camera.get("mobile_access"))
        controls = camera.get("mobile_controls", {})
        if (not isinstance(controls, dict) or len(controls) > 6
                or any(not control_button_allowed(direction, entity_id)
                       for direction, entity_id in controls.items())):
            raise ValueError("camera_controls_invalid")
        primary_id = camera.get("sensor_id")
        if primary_id and (primary_id not in sensors or
                           sensors[primary_id].get("origin") != "camera" or
                           sensors[primary_id].get("origin_detail") != camera_id):
            raise ValueError("camera_sensor_binding_invalid")
        if type(camera.get("capture_interval", 0)) is not int or camera.get("capture_interval", 0) not in {0, *INTERVALS}:
            raise ValueError("camera_capture_interval_invalid")
        media_ref = camera.get("camera_entity_id")
        if media_ref:
            if not isinstance(media_ref, str) or not re.fullmatch(r"camera\.[a-z0-9_]+", media_ref):
                raise ValueError("camera_entity_invalid")
            if media_ref in used_media:
                raise ValueError("camera_media_source_conflict")
            used_media.add(media_ref)
        if camera.get("source_kind") == "onvif":
            from .camera_onvif import validate_endpoint
            endpoint = camera.get("onvif_endpoint")
            if not isinstance(endpoint, dict):
                raise ValueError("onvif_endpoint_invalid")
            endpoint_key = validate_endpoint(endpoint.get("host"), endpoint.get("port"))
            if endpoint_key in used_onvif_endpoints:
                raise ValueError("onvif_endpoint_already_managed")
            used_onvif_endpoints.add(endpoint_key)
            if any(key in camera for key in ("username", "password", "credentials", "token")):
                raise ValueError("onvif_secret_in_registry")
        channels = camera.get("channels", {})
        if not isinstance(channels, dict) or len(channels) > MAX_CHANNELS:
            raise ValueError("camera_channels_invalid")
        for channel_id, channel in channels.items():
            if not isinstance(channel, dict) or channel.get("channel_id") != channel_id:
                raise ValueError("camera_channel_invalid")
            ref = channel.get("source_ref")
            if not isinstance(ref, str) or not re.fullmatch(r"(?:binary_sensor|event)\.[a-z0-9_]+|onvif\.[a-f0-9]{16}", ref):
                raise ValueError("camera_detection_entity_invalid")
            if ref.startswith("onvif.") and camera.get("source_kind") != "onvif":
                raise ValueError("camera_detection_source_conflict")
            if ref.startswith("onvif."):
                from .camera_onvif import onvif_source_ref
                topic = channel.get("onvif_topic")
                if (not isinstance(topic, str) or not re.fullmatch(r"[A-Za-z0-9_:/.-]{1,256}", topic)
                        or topic.endswith(("/", ".")) or onvif_source_ref(topic) != ref):
                    raise ValueError("onvif_topic_invalid")
            item_name = channel.get("onvif_item_name")
            if ref.startswith("onvif.") and (
                (item_name and (not isinstance(item_name, str) or not re.fullmatch(r"[a-z][a-z0-9_]{0,79}", item_name)))
                or (any(channel_routes(channel)) and not item_name)
            ):
                raise ValueError("onvif_item_name_required")
            source_key = (f"{camera_id}:{ref}" if ref.startswith("onvif.") else ref,
                          str(item_name or "") if ref.startswith("onvif.") else
                          str(channel.get("source_event_type") or "") if ref.startswith("event.") else "")
            if source_key in used_sources:
                raise ValueError("camera_detection_source_conflict")
            used_sources.add(source_key)
            if channel.get("detection_type") not in DETECTION_TYPES or channel.get("destination") not in DESTINATIONS:
                raise ValueError("camera_mapping_invalid")
            if any(key in channel and type(channel[key]) is not bool for key in ("alert_enabled", "alarm_enabled")):
                raise ValueError("camera_routing_invalid")
            if type(channel.get("event_capture", False)) is not bool:
                raise ValueError("camera_event_capture_invalid")
            event_type = channel.get("source_event_type")
            if ref.startswith("event.") and any(channel_routes(channel)) and not event_type:
                raise ValueError("camera_event_type_required")
            if event_type and (not isinstance(event_type, str) or not re.fullmatch(r"[a-z0-9_ -]{1,80}", event_type)):
                raise ValueError("camera_event_type_invalid")
            sensor_id = channel.get("sensor_id")
            if any(channel_routes(channel)):
                if not sensor_id or sensor_id not in sensors:
                    raise ValueError("camera_sensor_binding_invalid")
            elif sensor_id and (sensor_id not in sensors or sensors[sensor_id].get("origin") != "camera"):
                raise ValueError("camera_sensor_binding_invalid")
            if sensor_id:
                sensor = sensors[sensor_id]
                owns_channel = any(
                    isinstance(binding, dict) and binding.get("kind") == "camera_detection"
                    and binding.get("config", {}).get("camera_id") == camera_id
                    and binding.get("config", {}).get("channel_id") == channel_id
                    for binding in sensor.get("bindings", [])
                )
                if sensor.get("origin") != "camera" or not owns_channel:
                    raise ValueError("camera_sensor_binding_invalid")
                if sensor.get("origin_detail") not in {None, camera_id} or used_sensors.get(sensor_id, camera_id) != camera_id:
                    raise ValueError("camera_sensor_binding_invalid")
                used_sensors[sensor_id] = camera_id


def control_button_allowed(direction: str, entity_id: str) -> bool:
    if (not isinstance(entity_id, str) or not re.fullmatch(r"button\.[a-z0-9_]+", entity_id)
            or direction not in {"left", "right", "up", "down", "zoom_in", "zoom_out"}):
        return False
    words = entity_id.removeprefix("button.").split("_")
    suffix = direction.split("_")
    return "ptz" in words and words[-len(suffix):] == suffix


def validate_camera_access(policy: dict | None) -> None:
    if policy is None:
        return
    if not isinstance(policy, dict) or set(policy) != {"mode", "allow", "deny"}:
        raise ValueError("camera_access_invalid")
    if policy["mode"] not in {"all", "restricted", "admin_only"}:
        raise ValueError("camera_access_invalid")
    for name in ("allow", "deny"):
        values = policy[name]
        if (not isinstance(values, list) or len(values) > 128
                or any(not isinstance(value, str) or not re.fullmatch(
                    r"(?:user|profile):[A-Za-z0-9_-]{1,128}", value
                ) for value in values) or len(values) != len(set(values))):
            raise ValueError("camera_access_invalid")


def camera_access_allowed(camera: dict, *, user_id: str, profile_id: str,
                          is_admin: bool, user_enabled: bool = True) -> bool:
    if camera.get("lifecycle") != "managed" or not user_enabled:
        return False
    policy = camera.get("mobile_access") or {"mode": "all", "allow": [], "deny": []}
    try:
        validate_camera_access(policy)
    except ValueError:
        return False
    identities = {f"profile:{profile_id}"}
    if user_id:
        identities.add(f"user:{user_id}")
    if identities.intersection(policy["deny"]):
        return False
    if policy["mode"] == "admin_only":
        return bool(user_id and is_admin)
    if policy["mode"] == "restricted":
        return bool(identities.intersection(policy["allow"]))
    return True


class CameraManager:
    def __init__(self, hass, storage, alarm_entity=None):
        self.hass = hass
        self.storage = storage
        self.alarm_entity = alarm_entity
        self._unsub = None
        self._unsub_config = None
        self._reload_lock = asyncio.Lock()
        self._config_fingerprint = None
        self._queue: asyncio.Queue = asyncio.Queue(maxsize=MAX_EVENTS)
        self._alert_queue: asyncio.Queue = asyncio.Queue(maxsize=MAX_EVENTS)
        self._wakeup = asyncio.Event()
        self._worker: asyncio.Task | None = None
        self._generation = 0
        self._recent: OrderedDict[tuple[str, str], None] = OrderedDict()
        self._last_detected: dict[str, str] = {}
        self._observed_count: dict[str, int] = {}
        self._source_identity: dict[str, tuple[str, str, str]] = {}
        self._test: dict | None = None
        self._counters = {"overflow": 0, "activations": 0, "stale": 0}
        self._channels_by_source: dict[str, list[tuple[dict, dict]]] = {}
        self._onvif_adapters: dict[str, NativeOnvifAdapter] = {}
        try:
            self.stills = CameraStillManager(hass, storage) if hasattr(hass, "config") else DisabledCameraStills()
        except Exception:
            _LOGGER.exception("Camera still store initialization failed; detections remain available")
            self.stills = DisabledCameraStills()

    async def async_setup(self):
        if callable(getattr(self.storage, "save", None)):
            migrate_roots = (
                "camera_registry", "sensor_manager", "sensor_stats", "zones", "modes", "notifications",
            )
            before = {
                key: deepcopy(self.storage.data[key])
                for key in migrate_roots
                if key in self.storage.data
            }
            try:
                migrated = migrate_camera_sensor_layout(self.storage)
                if remove_placeholder_topics(self.storage) or migrated:
                    validate_registry(registry_for(self.storage), self.storage.data["sensor_manager"]["sensors"])
                    await self.storage.save(emit_config_changed=False, changed_domains={"sensors"},
                                            change_source="camera_sensor_migration",
                                            operation="camera_sensor_migration", new_history_generation=True)
            except Exception:
                for key in migrate_roots:
                    if key in before:
                        current = self.storage.data.get(key)
                        if isinstance(current, dict) and isinstance(before[key], dict):
                            restore_mapping_in_place(current, before[key])
                        else:
                            self.storage.data[key] = deepcopy(before[key])
                    else:
                        self.storage.data.pop(key, None)
                _LOGGER.exception("Camera sensor layout migration failed; existing routing retained")
        try:
            await self.stills.async_setup()
        except Exception:
            _LOGGER.exception("Camera still manager setup failed; detection remains available")
        await self.async_reload()
        bus = getattr(self.hass, "bus", None)
        if bus and hasattr(bus, "async_listen"):
            self._unsub_config = bus.async_listen("home_alarm_config_changed", self._on_config_changed)

    async def _on_config_changed(self, event):
        # Always reload camera routing. User-scoped writers (panel API) still
        # mutate camera_registry; filtering on user_id left adapters stale when
        # defer_post_commit reload was skipped.
        await self.async_reload(force=False)

    async def async_reload(self, *, force: bool = True):
        from homeassistant.helpers.event import TrackStates, async_track_state_change_filtered

        async with self._reload_lock:
            await self._async_reload_locked(TrackStates, async_track_state_change_filtered, force)

    async def _async_reload_locked(self, TrackStates, async_track_state_change_filtered, force: bool):
        credentials = getattr(
            getattr(self.hass, "data", {}).get("home_alarm", {}).get("config_entry"), "options", {},
        ).get("camera_onvif_credentials", {})
        fingerprint = routing_fingerprint(registry_for(self.storage), credentials)
        if not force and fingerprint == self._config_fingerprint and self._worker and not self._worker.done():
            return

        self._generation += 1
        if self._unsub:
            self._unsub()
            self._unsub = None
        refs = {
            channel.get("source_ref")
            for camera in registry_for(self.storage).get("cameras", {}).values()
            if isinstance(camera, dict) and camera.get("lifecycle") == "managed"
            for channel in camera.get("channels", {}).values()
            if isinstance(channel, dict)
        }
        refs = {ref for ref in refs if isinstance(ref, str) and ref.startswith(("binary_sensor.", "event."))}
        self._channels_by_source = {}
        for camera in registry_for(self.storage).get("cameras", {}).values():
            if not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
                continue
            for channel in camera.get("channels", {}).values():
                if isinstance(channel, dict):
                    self._channels_by_source.setdefault(channel["source_ref"], []).append((camera, channel))
        active_ids = {channel["channel_id"] for matches in self._channels_by_source.values()
                      for _, channel in matches}
        identities = {channel["channel_id"]: (
            channel.get("source_ref") or "", channel.get("source_event_type") or "",
            channel.get("onvif_item_name") or "",
        ) for matches in self._channels_by_source.values() for _, channel in matches}
        self._last_detected = {key: value for key, value in self._last_detected.items() if key in active_ids}
        self._observed_count = {key: value for key, value in self._observed_count.items() if key in active_ids}
        for channel_id, identity in identities.items():
            if channel_id in self._source_identity and self._source_identity[channel_id] != identity:
                self._last_detected.pop(channel_id, None)
                self._observed_count.pop(channel_id, None)
                self._recent = OrderedDict(
                    (key, value) for key, value in self._recent.items() if key[0] != channel_id
                )
                for matches in self._channels_by_source.values():
                    for _, channel in matches:
                        if channel.get("channel_id") == channel_id and channel.pop("last_observed", None):
                            scheduler = getattr(self.storage, "schedule_save", None)
                            if callable(scheduler):
                                try:
                                    scheduler(emit_config_changed=False, changed_domains={"sensors"},
                                              operation="camera_detection_evidence_reset", delay_seconds=30)
                                except Exception:
                                    _LOGGER.exception("Camera detection evidence reset could not be scheduled")
        self._source_identity = identities
        if refs:
            self._unsub = async_track_state_change_filtered(
                self.hass, TrackStates(False, refs, set()), self._on_state_change,
            ).async_remove
        if self._worker is None or self._worker.done():
            self._worker = self.hass.async_create_background_task(
                self._run(), "home_alarm_camera_detection",
            )
        active_onvif = {
            camera_id: camera for camera_id, camera in registry_for(self.storage)["cameras"].items()
            if camera.get("source_kind") == "onvif" and camera.get("lifecycle") == "managed"
            and isinstance(credentials.get(camera_id), dict)
        }
        old_adapters = self._onvif_adapters
        self._onvif_adapters = {}
        if old_adapters:
            results = await asyncio.gather(*(adapter.stop() for adapter in old_adapters.values()),
                                           return_exceptions=True)
            for camera_id, result in zip(old_adapters, results):
                if isinstance(result, BaseException):
                    _LOGGER.warning("ONVIF camera cleanup failed camera_id=%s error_type=%s",
                                    camera_id, type(result).__name__)
        for camera_id, camera in active_onvif.items():
            adapter = NativeOnvifAdapter(
                self.hass, camera_id, camera["onvif_endpoint"], credentials[camera_id],
                lambda cid, record, generation=self._generation: self._on_onvif_detection(
                    cid, record, generation=generation,
                ),
                known_sources={row.get("source_ref") for row in camera.get("channels", {}).values()},
            )
            self._onvif_adapters[camera_id] = adapter
            try:
                await adapter.start()
            except Exception as exc:
                self._onvif_adapters.pop(camera_id, None)
                _LOGGER.warning("ONVIF camera start failed camera_id=%s error_type=%s",
                                camera_id, type(exc).__name__)
        self._config_fingerprint = fingerprint

    async def async_teardown(self):
        self._generation += 1
        await self.stills.async_teardown()
        if self._unsub_config:
            self._unsub_config()
            self._unsub_config = None
        if self._unsub:
            self._unsub()
            self._unsub = None
        old_adapters = self._onvif_adapters
        self._onvif_adapters = {}
        if old_adapters:
            results = await asyncio.gather(*(adapter.stop() for adapter in old_adapters.values()),
                                           return_exceptions=True)
            for camera_id, result in zip(old_adapters, results):
                if isinstance(result, BaseException):
                    _LOGGER.warning("ONVIF camera cleanup failed camera_id=%s error_type=%s",
                                    camera_id, type(result).__name__)
        if self._worker:
            self._worker.cancel()
            try:
                await self._worker
            except asyncio.CancelledError:
                pass
            self._worker = None
        self._test = None
        self._recent.clear()
        self._last_detected.clear()
        self._observed_count.clear()
        self._source_identity.clear()
        self._channels_by_source.clear()
        self._config_fingerprint = None

    def _channel_for(self, source_ref: str, channel_id: str):
        return next((pair for pair in self._channels_by_source.get(source_ref, [])
                     if pair[1]["channel_id"] == channel_id), None)

    def _on_onvif_detection(self, camera_id: str, record: dict, *, generation: int | None = None) -> None:
        if generation is not None and generation != self._generation:
            return
        ref = record["source_ref"]
        for camera, channel in self._channels_by_source.get(ref, []):
            if camera["camera_id"] != camera_id:
                continue
            if channel.get("onvif_item_name") != record.get("item_name"):
                continue
            key = (channel["channel_id"], record["timestamp"])
            if key in self._recent:
                continue
            self._recent[key] = None
            if len(self._recent) > MAX_RECENT_EVENTS:
                self._recent.popitem(last=False)
            self._last_detected[channel["channel_id"]] = datetime.now(timezone.utc).isoformat(timespec="seconds")
            self._observed_count[channel["channel_id"]] = min(
                MAX_OBSERVED_COUNT, self._observed_count.get(channel["channel_id"], 0) + 1,
            )
            if self._test and self._test["camera_id"] == camera_id:
                self._test["observed"].append(channel["channel_id"])
                self._test["observed"] = self._test["observed"][-MAX_CHANNELS:]
            alerts, alarm = channel_routes(channel)
            self._remember_detection(channel)
            if not (alerts or alarm):
                continue
            queue = self._queue if alarm else self._alert_queue
            try:
                queue.put_nowait((self._generation, camera_id, channel["channel_id"], ref))
                self._wakeup.set()
            except asyncio.QueueFull:
                self._counters["overflow"] += 1

    @ha_callback
    def _on_state_change(self, event):
        old = event.data.get("old_state")
        new = event.data.get("new_state")
        if old is None or new is None:
            self._counters["stale"] += 1
            return
        ref = str(new.entity_id)
        matches = self._channels_by_source.get(ref, [])
        if not matches:
            return
        old_value = str(old.state).lower()
        new_value = str(new.state).lower()
        if old_value in INVALID_STATES or new_value in INVALID_STATES:
            self._counters["stale"] += 1
            return
        if ref.startswith("binary_sensor."):
            fresh = old_value == "off" and new_value == "on"
            if not fresh:
                return
            occurrence = str(getattr(new, "last_changed", "") or getattr(new, "last_updated", "") or id(new))
        else:
            if old_value == new_value or not occurrence_is_fresh(new):
                return
            actual_event_type = str((getattr(new, "attributes", {}) or {}).get("event_type") or "").strip().lower()
            occurrence = new_value
        for camera, channel in matches:
            expected_event_type = channel.get("source_event_type")
            if ref.startswith("event.") and (
                (expected_event_type and actual_event_type != expected_event_type)
                or (any(channel_routes(channel)) and not expected_event_type)
            ):
                continue
            key = (channel["channel_id"], occurrence)
            if key in self._recent:
                continue
            self._recent[key] = None
            self._last_detected[channel["channel_id"]] = datetime.now(timezone.utc).isoformat(timespec="seconds")
            self._observed_count[channel["channel_id"]] = min(
                MAX_OBSERVED_COUNT, self._observed_count.get(channel["channel_id"], 0) + 1,
            )
            self._remember_detection(channel)
            if len(self._recent) > MAX_RECENT_EVENTS:
                self._recent.popitem(last=False)
            if self._test and datetime.now(timezone.utc).timestamp() > self._test["expires_at_unix"]:
                self._test = None
            if self._test and self._test["camera_id"] == camera["camera_id"]:
                self._test["observed"].append(channel["channel_id"])
                self._test["observed"] = self._test["observed"][-MAX_CHANNELS:]
            alerts, alarm = channel_routes(channel)
            if not (alerts or alarm):
                continue
            work = (self._generation, camera["camera_id"], channel["channel_id"], ref)
            target_queue = self._queue if alarm else self._alert_queue
            try:
                target_queue.put_nowait(work)
                self._wakeup.set()
            except asyncio.QueueFull:
                self._counters["overflow"] += 1

    async def _run(self):
        while True:
            if self._queue.empty() and self._alert_queue.empty():
                self._wakeup.clear()
                await self._wakeup.wait()
            queue = self._queue if not self._queue.empty() else self._alert_queue
            generation, camera_id, channel_id, ref = queue.get_nowait()
            try:
                if generation != self._generation:
                    continue
                camera = registry_for(self.storage)["cameras"].get(camera_id)
                channel = (camera or {}).get("channels", {}).get(channel_id)
                if not camera or camera.get("lifecycle") != "managed" or not channel or channel.get("source_ref") != ref:
                    continue
                self._counters["activations"] += 1
                alerts, alarm = channel_routes(channel)
                if not (alerts or alarm):
                    continue
                sensor_id = channel.get("sensor_id")
                sensor = self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
                # A disabled sensor keeps tamper alerts, with no alarm authority.
                tamper_only = bool(
                    sensor and sensor.get("enabled") is not True and alerts
                    and is_tamper_signal(channel.get("detection_type"))
                )
                if not sensor or (sensor.get("enabled") is not True and not tamper_only) or self.alarm_entity is None:
                    continue
                instance_id = sensor.get("sensor_instance_id")
                def still_current():
                    current = self._channel_for(ref, channel_id)
                    canonical_camera = registry_for(self.storage)["cameras"].get(camera_id)
                    canonical_channel = (canonical_camera or {}).get("channels", {}).get(channel_id)
                    return bool(generation == self._generation and current and
                                current[0]["camera_id"] == camera_id and
                                current[1]["channel_id"] == channel_id and
                                current[1].get("sensor_id") == sensor_id and
                                channel_routes(current[1]) == (alerts, alarm) and
                                canonical_camera and canonical_camera.get("lifecycle") == "managed" and
                                canonical_channel and canonical_channel.get("source_ref") == ref and
                                canonical_channel.get("sensor_id") == sensor_id and
                                channel_routes(canonical_channel) == (alerts, alarm) and
                                canonical_channel.get("source_event_type") == channel.get("source_event_type") and
                                canonical_channel.get("onvif_item_name") == channel.get("onvif_item_name") and
                                (current_sensor := self.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id))
                                and (tamper_only or current_sensor.get("enabled") is True) and
                                current_sensor.get("sensor_instance_id") == instance_id)

                if not still_current():
                    continue
                await self.alarm_entity._process_normalized_sensor_event({
                    "source_type": "camera_detection", "source_context": "live_transition",
                    "source_id": ref, "sensor_id": sensor_id,
                    "camera_id": camera_id, "camera_channel_id": channel_id,
                    "sensor_name": sensor.get("sensor_name", sensor_id),
                    "sensor_type": sensor.get("sensor_type", "unknown"),
                    "event": channel["detection_type"], "state": "on",
                    "suppress_alarm_trigger": tamper_only or not alarm,
                    "suppress_sensor_alerts": not alerts,
                    "entity_id": ref, "ts": datetime.now(timezone.utc).isoformat(timespec="seconds"),
                    "raw": {"entity_id": ref, "event_type": channel["detection_type"]},
                }, execution_guard=still_current)
            except asyncio.CancelledError:
                raise
            except Exception:
                _LOGGER.exception("Camera detection dispatch failed camera_id=%s", camera_id)
            finally:
                queue.task_done()

    def _remember_detection(self, channel: dict) -> None:
        now = datetime.now(timezone.utc)
        previous = channel.get("last_observed")
        try:
            old = datetime.fromisoformat(previous) if previous else None
        except (TypeError, ValueError):
            old = None
        if old and old.tzinfo and (now - old).total_seconds() < 300:
            return
        channel["last_observed"] = now.isoformat(timespec="seconds")
        scheduler = getattr(self.storage, "schedule_save", None)
        if callable(scheduler):
            try:
                scheduler(emit_config_changed=False, changed_domains={"sensors"},
                          operation="camera_detection_evidence", delay_seconds=30)
            except Exception:
                _LOGGER.exception("Camera detection evidence save could not be scheduled")

    def public_state(self) -> dict:
        if self._test and datetime.now(timezone.utc).timestamp() > self._test["expires_at_unix"]:
            self._test = None
        cameras = deepcopy(registry_for(self.storage)["cameras"])
        for camera in cameras.values():
            try:
                camera["still_status"] = self.stills.public_state(camera["camera_id"])
                media_ref = camera.get("camera_entity_id")
                state = self.hass.states.get(media_ref) if media_ref else None
                camera["media_available"] = bool(state and state.state not in INVALID_STATES)
                for channel in camera.get("channels", {}).values():
                    if camera.get("source_kind") == "onvif":
                        adapter = self._onvif_adapters.get(camera["camera_id"])
                        channel["available"] = bool(adapter and adapter.connected and not adapter.clock_problem)
                    else:
                        source_state = self.hass.states.get(channel.get("source_ref"))
                        channel["available"] = bool(source_state and source_state.state not in INVALID_STATES)
                    channel["last_detected"] = self._last_detected.get(channel.get("channel_id")) or channel.get("last_observed")
                    channel["observed_count"] = self._observed_count.get(channel.get("channel_id"), 0)
                if camera.get("source_kind") == "onvif":
                    adapter = self._onvif_adapters.get(camera["camera_id"])
                    camera["onvif_status"] = adapter.status() if adapter else {"connected": False, "last_error": "credentials_missing"}
                camera["source_missing"] = bool(
                    camera.get("source_kind") == "home_assistant"
                    and media_ref and self.hass.states.get(media_ref) is None
                )
            except Exception:
                _LOGGER.exception("Camera status failed camera_id=%s", camera.get("camera_id"))
                camera["status_error"] = "camera_status_unavailable"
                camera["media_available"] = False
                camera["source_missing"] = True
                for channel in camera.get("channels", {}).values():
                    channel["available"] = False
                    channel["last_detected"] = self._last_detected.get(channel.get("channel_id")) or channel.get("last_observed")
                    channel["observed_count"] = self._observed_count.get(channel.get("channel_id"), 0)
        return {"cameras": list(cameras.values()), "queue_depth": self._queue.qsize() + self._alert_queue.qsize(),
                "alarm_queue_depth": self._queue.qsize(), "alert_queue_depth": self._alert_queue.qsize(), **self._counters,
                "still_queue_depth": sum(getattr(getattr(self.stills, name, None), "qsize", lambda: 0)()
                                         for name in ("event_queue", "preview_queue")),
                "still_overflow": getattr(self.stills, "overflow", 0),
                "still_ready": getattr(self.stills, "ready", False),
                "test": deepcopy(self._test)}

    def start_test(self, camera_id: str) -> dict:
        if camera_id not in registry_for(self.storage)["cameras"]:
            raise ValueError("camera_not_found")
        if self._test is not None:
            raise ValueError("camera_test_already_active")
        now = datetime.now(timezone.utc)
        self._test = {"camera_id": camera_id, "started_at": now.isoformat(),
                      "expires_at_unix": now.timestamp() + 120, "observed": []}
        return deepcopy(self._test)

    def stop_test(self) -> dict | None:
        result = deepcopy(self._test)
        self._test = None
        return result


def occurrence_is_fresh(state: Any) -> bool:
    """Event entities use a new timestamp for each occurrence."""
    value = str(getattr(state, "state", "") or "")
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    except ValueError:
        return False
    return bool(parsed.tzinfo and abs((datetime.now(timezone.utc) - parsed).total_seconds()) <= 60)
