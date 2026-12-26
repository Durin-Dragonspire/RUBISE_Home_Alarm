"""Device Capability Registry helpers for RUBISE Home Alarm.

The registry is intentionally small and alarm-focused. It infers what common
Home Assistant entities can safely do, while preserving manual service calls as
an advanced fallback for unknown domains.
"""

from __future__ import annotations

import asyncio
import copy
import uuid
from datetime import datetime, timezone
from typing import Any


ACTION_TARGET_SERVICE_TIMEOUT_SECONDS = 15.0


def _consume_late_service_result(task: asyncio.Task) -> None:
    if task.cancelled():
        return
    task.exception()


SUPPORTED_DOMAINS = {
    "light",
    "switch",
    "siren",
    "script",
    "scene",
    "lock",
    "cover",
    "fan",
    "input_boolean",
    "button",
    "media_player",
}

DEFAULT_REGISTRY = {
    "registered_targets": {},
    "overrides": {},
}

ACTION_LABEL_KEYS = {
    "turn_on": "deviceCapabilities.capabilities.turnOn",
    "turn_off": "deviceCapabilities.capabilities.turnOff",
    "toggle": "deviceCapabilities.capabilities.toggle",
    "activate_scene": "deviceCapabilities.capabilities.activate",
    "run_script": "deviceCapabilities.capabilities.run",
    "lock": "deviceCapabilities.capabilities.lock",
    "unlock": "deviceCapabilities.capabilities.unlock",
    "open_cover": "deviceCapabilities.capabilities.openCover",
    "close_cover": "deviceCapabilities.capabilities.closeCover",
    "stop_cover": "deviceCapabilities.capabilities.stopCover",
    "press_button": "deviceCapabilities.capabilities.press",
    "volume_set": "deviceCapabilities.capabilities.volumeSet",
    "manual_service": "deviceCapabilities.capabilities.manualService",
}

PARAMETER_LABEL_KEYS = {
    "brightness": "deviceCapabilities.parameters.brightness",
    "brightness_pct": "deviceCapabilities.parameters.brightnessPct",
    "transition": "deviceCapabilities.parameters.transition",
    "duration": "deviceCapabilities.parameters.duration",
    "tone": "deviceCapabilities.parameters.tone",
    "volume_level": "deviceCapabilities.parameters.volume",
}

ACTION_SERVICE_MAP = {
    "turn_on": ("{domain}", "turn_on"),
    "turn_off": ("{domain}", "turn_off"),
    "toggle": ("{domain}", "toggle"),
    "activate_scene": ("scene", "turn_on"),
    "run_script": ("script", "turn_on"),
    "lock": ("lock", "lock"),
    "unlock": ("lock", "unlock"),
    "open_cover": ("cover", "open_cover"),
    "close_cover": ("cover", "close_cover"),
    "stop_cover": ("cover", "stop_cover"),
    "press_button": ("button", "press"),
    "volume_set": ("media_player", "volume_set"),
}


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _deepcopy(value: Any) -> Any:
    return copy.deepcopy(value)


def _state_attr(state: Any, key: str, default: Any = None) -> Any:
    attrs = getattr(state, "attributes", None)
    if isinstance(attrs, dict):
        return attrs.get(key, default)
    if isinstance(state, dict):
        attrs = state.get("attributes")
        if isinstance(attrs, dict):
            return attrs.get(key, default)
    return default


def _state_value(state: Any, key: str, default: Any = None) -> Any:
    if isinstance(state, dict):
        return state.get(key, default)
    return getattr(state, key, default)


def entity_domain(entity_id: str | None) -> str:
    entity_id = str(entity_id or "").strip()
    return entity_id.split(".", 1)[0] if "." in entity_id else ""


def humanize_entity_id(entity_id: str) -> str:
    raw = str(entity_id or "").split(".", 1)[-1]
    return raw.replace("_", " ").strip().title() or str(entity_id or "")


def _parameter(
    key: str,
    param_type: str,
    *,
    supported: bool = True,
    minimum: int | float | None = None,
    maximum: int | float | None = None,
    unknown: bool = False,
    options: list[str] | None = None,
) -> dict:
    payload = {
        "id": key,
        "key": key,
        "label_key": PARAMETER_LABEL_KEYS.get(key, f"deviceCapabilities.parameters.{key}"),
        "type": param_type,
        "supported": bool(supported),
        "unknown": bool(unknown),
        "optional": True,
    }
    if minimum is not None:
        payload["min"] = minimum
    if maximum is not None:
        payload["max"] = maximum
    if options:
        payload["options"] = list(options)
    return payload


def _action(
    action_id: str,
    *,
    service: str | None = None,
    category: str = "custom",
    supported: bool = True,
    recommended: bool = True,
    parameters: dict[str, dict] | None = None,
    warnings: list[str] | None = None,
    risky: bool = False,
    requires_confirmation: bool = False,
    testable: bool = True,
    description_key: str | None = None,
) -> dict:
    return {
        "id": action_id,
        "service": service or action_id,
        "label_key": ACTION_LABEL_KEYS.get(action_id, f"deviceCapabilities.capabilities.{action_id}"),
        "description_key": description_key or f"deviceCapabilities.capabilityDescriptions.{action_id}",
        "category": category,
        "supported": bool(supported),
        "recommended": bool(recommended),
        "risky": bool(risky),
        "requires_confirmation": bool(requires_confirmation),
        "testable": bool(testable),
        "parameters": parameters or {},
        "warnings": warnings or [],
    }


def _actions_by_id(actions: list[dict]) -> dict[str, dict]:
    return {item["id"]: item for item in actions}


def _feature_supported(features: int, bit: int) -> bool:
    try:
        return not features or bool(int(features) & bit)
    except Exception:
        return True


UNKNOWN_STATE_USABLE_DOMAINS = frozenset({"light", "switch"})


def infer_entity_capability(state: Any, *, overrides: dict | None = None) -> dict:
    entity_id = str(_state_value(state, "entity_id", "") or "")
    domain = entity_domain(entity_id)
    attrs = _state_value(state, "attributes", None)
    if not isinstance(attrs, dict):
        attrs = {}

    name = attrs.get("friendly_name") or humanize_entity_id(entity_id)
    raw_state = _state_value(state, "state", "unknown")
    # A light or switch that has never been switched (e.g. an optimistic
    # MQTT light) reports "unknown" but still accepts commands.
    blocking_states = {"unavailable"} if domain in UNKNOWN_STATE_USABLE_DOMAINS else {"unavailable", "unknown"}
    available = str(raw_state).lower() not in blocking_states
    warnings: list[str] = []
    unsupported: dict[str, str] = {}
    category = "unknown"
    actions: list[dict] = []

    if not entity_id or not domain:
        warnings.append("entity_missing")
    elif not available:
        warnings.append("entity_unavailable")

    if domain == "light":
        category = "lighting"
        color_modes = attrs.get("supported_color_modes") or []
        has_brightness = not color_modes or any(
            mode in {"brightness", "rgb", "rgbw", "rgbww", "color_temp", "hs", "xy", "white"}
            for mode in color_modes
        )
        turn_on_params = {}
        if has_brightness:
            turn_on_params["brightness_pct"] = _parameter("brightness_pct", "percent", minimum=1, maximum=100)
        turn_on_params["transition"] = _parameter("transition", "number", minimum=0)
        actions = [
            _action("turn_on", category=category, parameters=turn_on_params),
            _action("turn_off", category=category, parameters={"transition": _parameter("transition", "number", minimum=0)}),
            _action("toggle", category=category, recommended=False),
        ]
    elif domain == "switch":
        category = "power"
        actions = [_action("turn_on", category=category), _action("turn_off", category=category), _action("toggle", category=category, recommended=False)]
    elif domain == "siren":
        category = "siren"
        params = {
            "duration": _parameter("duration", "integer", minimum=1, unknown=True),
            "tone": _parameter("tone", "text", unknown=True),
            "volume_level": _parameter("volume_level", "percent", minimum=0, maximum=100, unknown=True),
        }
        if isinstance(overrides, dict):
            for key, override_key in (("duration", "duration_supported"), ("tone", "tone_supported")):
                if override_key in overrides:
                    params[key]["supported"] = bool(overrides.get(override_key))
                    params[key]["unknown"] = False
                    if not params[key]["supported"]:
                        unsupported[key] = "Not supported by this entity override"
        actions = [
            _action("turn_on", category=category, parameters=params, warnings=["loud_action_requires_confirmation"], requires_confirmation=True),
            _action("turn_off", category=category),
            _action("toggle", category=category, recommended=False, warnings=["loud_action_requires_confirmation"], requires_confirmation=True),
        ]
        if any(param.get("unknown") for param in params.values()):
            warnings.append("unknown_capability")
    elif domain == "script":
        category = "scene_script"
        actions = [_action("run_script", service="turn_on", category=category)]
    elif domain == "scene":
        category = "scene_script"
        actions = [_action("activate_scene", service="turn_on", category=category)]
    elif domain == "lock":
        category = "security"
        actions = [
            _action("lock", category=category),
            _action(
                "unlock",
                category=category,
                recommended=False,
                risky=True,
                requires_confirmation=True,
                warnings=["security_sensitive_action"],
            ),
        ]
    elif domain == "cover":
        category = "cover"
        features = int(attrs.get("supported_features") or 0)
        if _feature_supported(features, 1):
            actions.append(_action("open_cover", category=category))
        if _feature_supported(features, 2):
            actions.append(_action("close_cover", category=category))
        if _feature_supported(features, 4):
            actions.append(_action("stop_cover", category=category, recommended=False))
        if not actions:
            actions = [_action("open_cover", category=category), _action("close_cover", category=category)]
    elif domain == "fan":
        category = "power"
        actions = [_action("turn_on", category=category), _action("turn_off", category=category), _action("toggle", category=category, recommended=False)]
    elif domain == "input_boolean":
        category = "helper"
        actions = [_action("turn_on", category=category), _action("turn_off", category=category), _action("toggle", category=category, recommended=False)]
    elif domain == "button":
        category = "helper"
        actions = [_action("press_button", service="press", category=category, recommended=False)]
    elif domain == "media_player":
        category = "media"
        features = int(attrs.get("supported_features") or 0)
        actions = []
        if _feature_supported(features, 128):
            actions.append(_action("turn_on", category=category))
        if _feature_supported(features, 256):
            actions.append(_action("turn_off", category=category))
        if _feature_supported(features, 4):
            actions.append(_action("volume_set", category=category, parameters={"volume_level": _parameter("volume_level", "percent", minimum=0, maximum=100)}, recommended=False))
        if not actions:
            actions = [_action("turn_on", category=category), _action("turn_off", category=category)]
    else:
        category = "unknown"
        warnings.append("unknown_capability")
        actions = [
            _action(
                "manual_service",
                service="",
                category="unknown",
                supported=False,
                recommended=False,
                testable=False,
                warnings=["manual_service_used"],
            )
        ]

    return {
        "entity_id": entity_id,
        "name": name,
        "domain": domain,
        "state": raw_state,
        "available": bool(available),
        "area_id": None,
        "area_name": None,
        "device_id": None,
        "device_name": None,
        "category": category,
        "actions": actions,
        "capabilities": _actions_by_id(actions),
        "unsupported": unsupported,
        "last_seen": _now_iso() if available else None,
        "warnings": list(dict.fromkeys(warnings + [warn for action in actions for warn in action.get("warnings", [])])),
    }


def ensure_device_capability_registry(data: dict | None) -> dict:
    if data is None:
        data = {}
    registry = data.setdefault("device_capability_registry", {})
    if not isinstance(registry, dict):
        registry = {}
        data["device_capability_registry"] = registry

    registered = registry.setdefault("registered_targets", {})
    if isinstance(registered, list):
        registered = {
            str(item.get("id") or item.get("entity_id") or uuid.uuid4().hex): item
            for item in registered
            if isinstance(item, dict)
        }
        registry["registered_targets"] = registered
    if not isinstance(registered, dict):
        registered = {}
        registry["registered_targets"] = registered

    overrides = registry.setdefault("overrides", {})
    if not isinstance(overrides, dict):
        overrides = {}
        registry["overrides"] = overrides

    exclusions = registry.setdefault("discovery_exclusions", {})
    if not isinstance(exclusions, dict):
        exclusions = {}
        registry["discovery_exclusions"] = exclusions
    for category in ("action_target", "alarm_sensor", "event_source"):
        records = exclusions.setdefault(category, {})
        if not isinstance(records, dict):
            exclusions[category] = {}

    sensor_manager = data.setdefault("sensor_manager", {})
    legacy_targets = sensor_manager.setdefault("action_targets", [])
    if not isinstance(legacy_targets, list):
        legacy_targets = []
        sensor_manager["action_targets"] = legacy_targets

    # Import legacy action targets into the richer registry without removing
    # the legacy list Recipes still reads.
    for item in legacy_targets:
        if not isinstance(item, dict) or item.get("type") == "event":
            continue
        entity_id = str(item.get("entity_id") or "").strip()
        if not entity_id:
            continue
        target_id = str(item.get("id") or entity_id).strip()
        if target_id not in registered:
            registered[target_id] = normalize_registered_target(item, target_id=target_id)

    return registry


DISCOVERY_EXCLUSION_CATEGORIES = frozenset({
    "action_target", "alarm_sensor", "event_source",
})


def discovery_exclusions(data: dict | None) -> dict[str, dict]:
    registry = ensure_device_capability_registry(data)
    exclusions = registry.get("discovery_exclusions", {})
    return {
        category: {
            str(entity_id): {
                key: _deepcopy(value)
                for key, value in record.items()
                if key != "linked_targets"
            }
            for entity_id, record in exclusions.get(category, {}).items()
            if isinstance(record, dict)
        }
        for category in DISCOVERY_EXCLUSION_CATEGORIES
    }


def entity_discovery_is_excluded(
    data: dict | None,
    category: str,
    entity_id: str,
) -> bool:
    category = str(category or "").strip()
    entity_id = str(entity_id or "").strip()
    if category not in DISCOVERY_EXCLUSION_CATEGORIES or not entity_id:
        return False
    registry = ensure_device_capability_registry(data)
    if entity_id in registry["discovery_exclusions"][category]:
        return True
    # The legacy projection tracks restorable exclusions. The common registry
    # additionally tracks suppressed resources after their functional record
    # has been purged. Import lazily to avoid a module cycle.
    try:
        from .resource_lifecycle import resource_is_suppressed
    except ImportError:
        try:
            from resource_lifecycle import resource_is_suppressed
        except ImportError:
            return False
    return resource_is_suppressed(
        data,
        category,
        resource_id=entity_id,
        source_identity=entity_id,
        source_provider="home_assistant",
    )


def exclude_discovered_entity(
    data: dict | None,
    category: str,
    entity_id: str,
    *,
    name: str | None = None,
    reason: str = "user_excluded",
    excluded_at: str | None = None,
    linked_target_ids: list[str] | tuple[str, ...] | set[str] | None = None,
    linked_targets: list[dict] | tuple[dict, ...] | None = None,
) -> dict:
    category = str(category or "").strip()
    entity_id = str(entity_id or "").strip()
    if category not in DISCOVERY_EXCLUSION_CATEGORIES:
        raise ValueError("invalid_discovery_category")
    if not entity_id or "." not in entity_id:
        raise ValueError("entity_id_required")
    registry = ensure_device_capability_registry(data)
    records = registry["discovery_exclusions"][category]
    existing = records.get(entity_id) if isinstance(records.get(entity_id), dict) else {}
    record = {
        "entity_id": entity_id,
        "category": category,
        "name": str(name or existing.get("name") or entity_id)[:256],
        "reason": str(existing.get("reason") or reason or "user_excluded")[:64],
        "excluded_at": str(existing.get("excluded_at") or excluded_at or _now_iso()),
        "linked_target_ids": sorted({
            str(value).strip()
            for value in (
                linked_target_ids
                if linked_target_ids is not None
                else existing.get("linked_target_ids", [])
            )
            if str(value).strip()
        }),
        # Internal recovery material. Keep this deliberately minimal: recipe
        # parameters and service data remain on the recipe and must never be
        # copied into a discovery payload or diagnostics response.
        "linked_targets": [
            {
                "id": str(item.get("id") or "").strip(),
                "entity_id": str(item.get("entity_id") or entity_id).strip(),
                "name": str(item.get("name") or item.get("friendly_name") or entity_id)[:256],
                "friendly_name": str(item.get("friendly_name") or item.get("name") or entity_id)[:256],
                "domain": str(item.get("domain") or entity_domain(entity_id)).strip(),
                "category": str(item.get("category") or entity_domain(entity_id) or "custom").strip(),
                "preferred_action": str(item.get("preferred_action") or "turn_on").strip(),
                "enabled": False,
                "auto_added": bool(item.get("auto_added", False)),
            }
            for item in (
                linked_targets
                if linked_targets is not None
                else existing.get("linked_targets", [])
            )
            if isinstance(item, dict)
            and str(item.get("id") or "").strip()
        ],
    }
    records[entity_id] = record
    return _deepcopy(record)


def restore_discovered_entity(
    data: dict | None,
    category: str,
    entity_id: str,
) -> dict:
    category = str(category or "").strip()
    entity_id = str(entity_id or "").strip()
    if category not in DISCOVERY_EXCLUSION_CATEGORIES:
        raise ValueError("invalid_discovery_category")
    registry = ensure_device_capability_registry(data)
    removed = registry["discovery_exclusions"][category].pop(entity_id, None)
    if not isinstance(removed, dict):
        raise KeyError("discovery_exclusion_not_found")
    return _deepcopy(removed)


def purge_discovered_entity(
    data: dict | None,
    category: str,
    entity_id: str,
) -> dict:
    """Permanently remove one discovery exclusion from RUBISE storage.

    Unlike exclusion, purge deliberately removes the rediscovery tombstone. If
    the Home Assistant entity still exists, a later discovery may offer it as a
    new candidate again.
    """
    category = str(category or "").strip()
    entity_id = str(entity_id or "").strip()
    if category not in DISCOVERY_EXCLUSION_CATEGORIES:
        raise ValueError("invalid_discovery_category")
    registry = ensure_device_capability_registry(data)
    removed = registry["discovery_exclusions"][category].pop(entity_id, None)
    if not isinstance(removed, dict):
        raise KeyError("discovery_exclusion_not_found")
    return _deepcopy(removed)


def detach_discovered_entity_links(
    data: dict | None,
    category: str,
    entity_id: str,
) -> dict[str, int]:
    """Detach only live RUBISE links owned by one discovered HA entity."""
    if not isinstance(data, dict):
        raise ValueError("storage_data_required")
    category = str(category or "").strip()
    entity_id = str(entity_id or "").strip()
    if category not in DISCOVERY_EXCLUSION_CATEGORIES:
        raise ValueError("invalid_discovery_category")
    if not entity_id:
        raise ValueError("entity_id_required")
    counts = {
        "registered_targets": 0,
        "sensor_bindings": 0,
        "event_adapters": 0,
    }
    manager = data.setdefault("sensor_manager", {})

    if category == "action_target":
        registry = ensure_device_capability_registry(data)
        targets = registry.setdefault("registered_targets", {})
        remove_ids = [
            str(target_id)
            for target_id, target in targets.items()
            if isinstance(target, dict)
            and str(target.get("entity_id") or "") == entity_id
        ]
        for target_id in remove_ids:
            targets.pop(target_id, None)
        counts["registered_targets"] = len(remove_ids)
        legacy = manager.get("action_targets", [])
        if isinstance(legacy, list):
            manager["action_targets"] = [
                target for target in legacy
                if not (
                    isinstance(target, dict)
                    and target.get("type") != "event"
                    and str(target.get("entity_id") or "") == entity_id
                )
            ]
        sync_legacy_action_targets(data)

    elif category == "alarm_sensor":
        for sensor in manager.get("sensors", {}).values():
            if not isinstance(sensor, dict):
                continue
            bindings = sensor.get("bindings", [])
            if not isinstance(bindings, list):
                continue
            retained = []
            removed_count = 0
            for binding in bindings:
                cfg = binding.get("config", {}) if isinstance(binding, dict) else {}
                owns_entity = (
                    isinstance(binding, dict)
                    and binding.get("kind") == "ha_entity_state"
                    and isinstance(cfg, dict)
                    and str(cfg.get("entity_id") or "") == entity_id
                )
                if owns_entity:
                    removed_count += 1
                else:
                    retained.append(binding)
            if removed_count:
                sensor["bindings"] = retained
                try:
                    sensor["revision"] = max(1, int(sensor.get("revision", 1))) + 1
                except (TypeError, ValueError):
                    sensor["revision"] = 2
                counts["sensor_bindings"] += removed_count

    elif category == "event_source":
        recipes = manager.setdefault("recipes", {})
        adapters = recipes.get("input_adapters", [])
        if isinstance(adapters, list):
            retained = [
                adapter for adapter in adapters
                if not (
                    isinstance(adapter, dict)
                    and str(adapter.get("entity_id") or "") == entity_id
                )
            ]
            counts["event_adapters"] = len(adapters) - len(retained)
            recipes["input_adapters"] = retained
    return counts


def normalize_registered_target(payload: dict | None, *, target_id: str | None = None) -> dict:
    payload = payload if isinstance(payload, dict) else {}
    entity_id = str(payload.get("entity_id") or "").strip()
    domain = str(payload.get("domain") or entity_domain(entity_id)).strip()
    target_id = str(target_id or payload.get("id") or uuid.uuid4().hex).strip()
    name = str(payload.get("name") or payload.get("friendly_name") or humanize_entity_id(entity_id)).strip()
    preferred_action = str(payload.get("preferred_action") or payload.get("service") or "turn_on").strip()
    category = str(payload.get("category") or domain or "custom").strip()
    result = payload.get("last_test_result")
    return {
        "id": target_id,
        "name": name or entity_id,
        "friendly_name": name or entity_id,
        "entity_id": entity_id,
        "domain": domain,
        "preferred_action": preferred_action,
        "category": category,
        "notes": str(payload.get("notes") or ""),
        "last_tested_at": payload.get("last_tested_at"),
        "last_test_result": _deepcopy(result) if isinstance(result, dict) else result,
        # Persisted malformed booleans must never enable an action target.
        "enabled": payload.get("enabled", True)
        if isinstance(payload.get("enabled", True), bool)
        else False,
        "auto_added": payload.get("auto_added", False)
        if isinstance(payload.get("auto_added", False), bool)
        else False,
        "default_parameters": _deepcopy(payload.get("default_parameters") or payload.get("params") or {}),
    }


def registered_targets_list(data: dict | None) -> list[dict]:
    registry = ensure_device_capability_registry(data)
    targets = [normalize_registered_target(item, target_id=target_id) for target_id, item in registry.get("registered_targets", {}).items()]
    return sorted(targets, key=lambda item: (str(item.get("name") or "").lower(), str(item.get("entity_id") or "")))


def sync_legacy_action_targets(data: dict | None) -> None:
    if data is None:
        return
    registry = ensure_device_capability_registry(data)
    sensor_manager = data.setdefault("sensor_manager", {})
    legacy = [item for item in sensor_manager.get("action_targets", []) if isinstance(item, dict) and item.get("type") == "event"]
    seen = {str(item.get("id") or "") for item in legacy}
    for target in registered_targets_list(data):
        legacy_item = {
            "id": target["id"],
            "entity_id": target["entity_id"],
            "friendly_name": target["friendly_name"],
            "domain": target["domain"],
            "category": target["category"],
            "preferred_action": target["preferred_action"],
            "last_tested_at": target.get("last_tested_at"),
            "last_test_result": target.get("last_test_result"),
            "enabled": target.get("enabled", True),
            "auto_added": target.get("auto_added", False),
        }
        if legacy_item["id"] not in seen:
            legacy.append(legacy_item)
            seen.add(legacy_item["id"])
    sensor_manager["action_targets"] = legacy
    registry["registered_targets"] = {
        target["id"]: target for target in registered_targets_list(data)
    }


def build_service_call(entity_id: str, action_id: str, params: dict | None = None) -> dict:
    entity_id = str(entity_id or "").strip()
    if not entity_id:
        raise ValueError("entity_id_required")
    domain = entity_domain(entity_id)
    template = ACTION_SERVICE_MAP.get(str(action_id or "").strip())
    if not template:
        raise ValueError("unsupported_action")
    service_domain, service = template
    if service_domain == "{domain}":
        service_domain = domain
    service_data = {key: value for key, value in (params or {}).items() if value not in (None, "")}
    service_data["entity_id"] = entity_id
    return {
        "domain": service_domain,
        "service": service,
        "service_data": service_data,
    }


def validate_action_target(hass: Any, entity_id: str, action_id: str, params: dict | None = None) -> dict:
    state = None
    if hass is not None and getattr(hass, "states", None) is not None:
        getter = getattr(hass.states, "get", None)
        if callable(getter):
            state = getter(entity_id)
        elif isinstance(hass.states, dict):
            state = hass.states.get(entity_id)
    if state is None:
        return {"ok": False, "warnings": ["entity_missing"], "errors": ["entity_missing"]}

    caps = infer_entity_capability(state)
    action = caps.get("capabilities", {}).get(action_id)
    if not action or not action.get("supported", False):
        return {"ok": False, "warnings": caps.get("warnings", []), "errors": ["unsupported_action"], "capability": caps}
    if not caps.get("available", False):
        return {"ok": False, "warnings": caps.get("warnings", []), "errors": ["entity_unavailable"], "capability": caps}
    supplied = params if isinstance(params, dict) else {}
    definitions = action.get("parameters") if isinstance(action.get("parameters"), dict) else {}
    unknown_parameters = sorted(set(supplied) - set(definitions))
    if unknown_parameters:
        return {
            "ok": False,
            "warnings": caps.get("warnings", []),
            "errors": ["unsupported_parameter"],
            "invalid_parameters": unknown_parameters,
            "capability": caps,
            "action": action,
        }
    invalid_parameters: list[str] = []
    for key, value in supplied.items():
        definition = definitions.get(key) or {}
        parameter_type = str(definition.get("type") or "text")
        if parameter_type in {"integer", "number", "percent"}:
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                invalid_parameters.append(key)
                continue
            if parameter_type == "integer" and not isinstance(value, int):
                invalid_parameters.append(key)
                continue
            minimum = definition.get("min")
            maximum = definition.get("max")
            if minimum is not None and value < minimum:
                invalid_parameters.append(key)
            elif maximum is not None and value > maximum:
                invalid_parameters.append(key)
        elif parameter_type == "select":
            if str(value) not in {str(option) for option in definition.get("options", [])}:
                invalid_parameters.append(key)
        elif parameter_type == "text" and not isinstance(value, str):
            invalid_parameters.append(key)
    if invalid_parameters:
        return {
            "ok": False,
            "warnings": caps.get("warnings", []),
            "errors": ["invalid_parameter"],
            "invalid_parameters": sorted(set(invalid_parameters)),
            "capability": caps,
            "action": action,
        }
    return {"ok": True, "warnings": caps.get("warnings", []), "errors": [], "capability": caps, "action": action}


async def async_test_action_target(hass: Any, entity_id: str, action_id: str, params: dict | None = None) -> dict:
    validation = validate_action_target(hass, entity_id, action_id, params)
    now = _now_iso()
    if not validation.get("ok"):
        return {
            "ok": False,
            "tested_at": now,
            "result": "failed",
            "errors": validation.get("errors", []),
            "warnings": validation.get("warnings", []),
        }
    call = build_service_call(entity_id, action_id, params)
    service_task = asyncio.create_task(
        hass.services.async_call(
            call["domain"], call["service"], call["service_data"], blocking=True
        )
    )
    try:
        await asyncio.wait_for(
            asyncio.shield(service_task),
            timeout=ACTION_TARGET_SERVICE_TIMEOUT_SECONDS,
        )
    except asyncio.TimeoutError:
        service_task.add_done_callback(_consume_late_service_result)
        return {
            "ok": False,
            "tested_at": now,
            "result": "outcome_unknown",
            "errors": ["service_call_timeout"],
            "warnings": validation.get("warnings", []),
            "service_call": call,
        }
    except Exception as exc:  # pragma: no cover - depends on HA runtime service internals
        return {
            "ok": False,
            "tested_at": now,
            "result": "failed",
            "errors": ["service_call_failed"],
            "error_type": type(exc).__name__,
            "warnings": validation.get("warnings", []),
            "service_call": call,
        }
    return {
        "ok": True,
        "tested_at": now,
        "result": "success",
        "errors": [],
        "warnings": validation.get("warnings", []),
        "service_call": call,
    }


def _iter_hass_states(hass: Any) -> list[Any]:
    states = getattr(hass, "states", None)
    if states is None:
        return []
    async_all = getattr(states, "async_all", None)
    if callable(async_all):
        return list(async_all())
    if isinstance(states, dict):
        return list(states.values())
    return []


def build_device_capability_registry(hass: Any, data: dict | None = None) -> dict:
    registry = ensure_device_capability_registry(data if isinstance(data, dict) else {})
    overrides = registry.get("overrides", {})
    excluded_action_entities = set(
        discovery_exclusions(data).get("action_target", {})
    )
    entities = []
    entity_map = {}
    for state in _iter_hass_states(hass):
        entity_id = str(_state_value(state, "entity_id", "") or "")
        domain = entity_domain(entity_id)
        if domain not in SUPPORTED_DOMAINS:
            continue
        if entity_id in excluded_action_entities:
            continue
        capability = infer_entity_capability(state, overrides=overrides.get(entity_id) if isinstance(overrides, dict) else None)
        entities.append(capability)
        entity_map[entity_id] = capability

    registered = []
    for target in registered_targets_list(data if isinstance(data, dict) else {}):
        entity_id = target.get("entity_id")
        capability = entity_map.get(entity_id)
        warnings = []
        if capability:
            warnings = list(capability.get("warnings", []))
            if not capability.get("available", False):
                warnings.append("entity_unavailable")
        else:
            warnings.append("entity_missing")
        if not target.get("last_tested_at"):
            warnings.append("untested_target")
        registered.append({
            **target,
            "capability": capability,
            "available": bool(capability and capability.get("available")),
            "warnings": list(dict.fromkeys(warnings)),
        })

    summary = {
        "available_entities": sum(1 for item in entities if item.get("available")),
        "available_targets": sum(1 for item in registered if item.get("available")),
        "registered_targets": len(registered),
        "unavailable_registered_targets": sum(1 for item in registered if "entity_unavailable" in item.get("warnings", []) or "entity_missing" in item.get("warnings", [])),
        "untested_targets": sum(1 for item in registered if "untested_target" in item.get("warnings", [])),
    }
    return {
        "entities": sorted(entities, key=lambda item: (str(item.get("name") or "").lower(), str(item.get("entity_id") or ""))),
        "registered_targets": registered,
        "domains": {domain: {"supported": True} for domain in sorted(SUPPORTED_DOMAINS)},
        "summary": summary,
        "excluded_entities": discovery_exclusions(data).get("action_target", {}),
    }
