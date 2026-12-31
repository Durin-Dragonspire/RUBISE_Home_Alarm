"""Shared, privacy-safe system health registry for RUBISE Home Alarm.

The registry deliberately consumes canonical storage and bounded runtime status
objects.  It never exposes credentials, notification payloads, RF codes, or
integration secrets.  Overview, System, and diagnostics can therefore share
one definition of operational health instead of reinterpreting configuration
in each frontend.
"""

from __future__ import annotations

import copy
import asyncio
import hashlib
import inspect
import json
import logging
from dataclasses import dataclass
from datetime import datetime, timezone
from typing import Any, Iterable

try:
    from homeassistant.core import callback as ha_callback
except ImportError:  # Lightweight unit tests do not import Home Assistant.
    def ha_callback(func):
        setattr(func, "_hass_callback", True)
        return func

from .notification_device_lifecycle import (
    notification_target_is_active,
    notification_target_is_enabled,
)
from .notification_targets import (
    TARGET_EVENT_OUTPUT,
    TARGET_HTML5_PUSH,
    TARGET_LEGACY_NOTIFY,
    TARGET_NOTIFY_ENTITY,
    normalize_target_type,
)
from .open_sensors import _entity_ids as sensor_entity_ids
from .zone_membership import normal_zone_entries, protecting_sensor_ids
from .ha_device_compat import device_registry_resolved_ids
from .ha_device_compat import device_config_entry_ids

_LOGGER = logging.getLogger(__name__)

HEALTH_EVENT = "home_alarm_system_health_changed"
HEALTH_SCHEMA = "rubise_home_alarm_system_health_v1"
HEALTH_REFRESH_INTERVAL_SECONDS = 60.0 * 60.0
HEALTH_PROVIDER_TIMEOUT_SECONDS = 0.75
HEALTH_CONFIRMATION_SECONDS = 30.0
HEALTH_EVENT_DEBOUNCE_SECONDS = 0.75
HEALTH_MAX_DRAIN_PASSES = 3
CATEGORIES = ("core_protection", "communications", "automation", "integrity")
STATES = {
    "healthy", "informational", "degraded", "critical", "unknown",
    "disabled", "not_configured",
}
SEVERITY_BY_STATE = {
    "healthy": "ok", "informational": "info", "degraded": "warning",
    "critical": "critical", "unknown": "unknown", "disabled": "info",
    "not_configured": "info",
}
SEVERITY_RANK = {"ok": 0, "info": 1, "unknown": 2, "warning": 3, "critical": 4}
PROBLEM_STATES = {"degraded", "critical", "unknown"}


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _dict(value: object) -> dict:
    return value if isinstance(value, dict) else {}


def _list(value: object) -> list:
    return value if isinstance(value, list) else []


def _int(value: object, default: int = 0) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def _state_value(hass: object, entity_id: str) -> str | None:
    states = getattr(hass, "states", None)
    getter = getattr(states, "get", None)
    if not callable(getter) or not entity_id:
        return None
    state = getter(entity_id)
    if state is None:
        return None
    return str(getattr(state, "state", "") or "").strip().lower() or None


def _issue(
    issue_id: str,
    severity: str,
    title_key: str,
    description_key: str,
    impact_key: str,
    panel: str,
    *,
    section: str | None = None,
    target_id: str | None = None,
    args: dict | None = None,
    requires_confirmation: bool = False,
    evidence_source: str = "configuration",
) -> dict:
    action = {"panel": panel}
    if section:
        action["section"] = section
    if target_id:
        action["target_id"] = target_id
    result = {
        "issue_id": issue_id,
        "severity": severity,
        "title_key": title_key,
        "title_args": copy.deepcopy(args or {}),
        "description_key": description_key,
        "description_args": copy.deepcopy(args or {}),
        "impact_key": impact_key,
        "impact_args": copy.deepcopy(args or {}),
        "action": action,
    }
    if requires_confirmation:
        result["_requires_confirmation"] = True
    result["_evidence_source"] = str(evidence_source or "configuration")
    return result


def _result(
    health_id: str,
    category: str,
    state: str,
    summary_key: str,
    *,
    relevant: bool = True,
    enabled: bool = True,
    summary_args: dict | None = None,
    metrics: Iterable[tuple[str, object]] = (),
    issues: list[dict] | None = None,
    action: dict | None = None,
    icon: str = "mdi:shield-check-outline",
) -> dict:
    normalized_state = state if state in STATES else "unknown"
    return {
        "health_id": health_id,
        "category": category if category in CATEGORIES else "integrity",
        "severity": SEVERITY_BY_STATE[normalized_state],
        "state": normalized_state,
        "relevant": bool(relevant),
        "enabled": bool(enabled),
        "summary_key": summary_key,
        "summary_args": copy.deepcopy(summary_args or {}),
        "metrics": [{"key": key, "value": value} for key, value in metrics],
        "issues": copy.deepcopy(issues or []),
        "action": copy.deepcopy(action or {}),
        "icon": icon,
    }


@dataclass(slots=True)
class HealthContext:
    hass: Any
    storage: Any
    data: dict
    card_status: dict
    now: str

    @property
    def domain_data(self) -> dict:
        return _dict(_dict(getattr(self.hass, "data", {})).get("home_alarm"))


class HealthProvider:
    """Small provider contract; implementations own their subsystem semantics."""

    health_id = "unknown"
    category = "integrity"
    dependencies: frozenset[str] = frozenset()
    core = False
    # Built-in providers inspect already-captured in-memory state. Providers
    # that truly perform blocking work must opt into executor scheduling.
    run_in_executor = False

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        """Return HA entities whose state can change this provider's result."""
        return set()

    def get_health(self, context: HealthContext) -> dict:  # pragma: no cover - interface
        raise NotImplementedError


class AlarmRuntimeHealthProvider(HealthProvider):
    health_id = "alarm_runtime"
    category = "core_protection"
    dependencies = frozenset({"alarm", "runtime"})
    core = True

    def get_health(self, context: HealthContext) -> dict:
        card = context.card_status
        if not card.get("runtime_observed"):
            return _result(
                self.health_id, self.category, "unknown",
                "overview.registry.summary.alarmRuntime",
                summary_args={"state": "initializing"},
                metrics=(("state", "initializing"), ("transition", False)),
                action={"panel": "system", "section": "system_health"},
                icon="mdi:shield-home-outline",
            )
        available = bool(card.get("available"))
        transition = _dict(card.get("transition"))
        state = str(card.get("state") or "unknown")
        issues = []
        health_state = "healthy"
        if not available:
            health_state = "critical"
            issues.append(_issue(
                "alarm_runtime:unavailable", "critical",
                "overview.registry.issues.alarmUnavailable.title",
                "overview.registry.issues.alarmUnavailable.description",
                "overview.registry.issues.alarmUnavailable.impact", "system",
                section="system_health",
                requires_confirmation=True,
                evidence_source="canonical_alarm_runtime",
            ))
        elif transition.get("watchdog_error") or transition.get("inconsistent"):
            health_state = "degraded"
            issues.append(_issue(
                "alarm_runtime:transition_inconsistent", "warning",
                "overview.registry.issues.transition.title",
                "overview.registry.issues.transition.description",
                "overview.registry.issues.transition.impact", "system",
                section="system_health",
            ))
        return _result(
            self.health_id, self.category, health_state,
            "overview.registry.summary.alarmRuntime",
            summary_args={"state": state},
            metrics=(("state", state), ("transition", bool(transition.get("active")))),
            issues=issues, action={"panel": "system", "section": "system_health"},
            icon="mdi:shield-home-outline",
        )


class ProtectionHealthProvider(HealthProvider):
    health_id = "protection_coverage"
    category = "core_protection"
    dependencies = frozenset({"modes", "zones", "sensors"})
    core = True

    def get_health(self, context: HealthContext) -> dict:
        modes = _dict(context.data.get("modes"))
        enabled_modes = sum(1 for item in modes.values() if _dict(item).get("enabled") is True)
        zones = _dict(context.data.get("zones"))
        sensors = _dict(_dict(context.data.get("sensor_manager")).get("sensors"))
        enabled_sensors = sum(1 for item in sensors.values() if _dict(item).get("enabled", True) is not False)
        protected = len(protecting_sensor_ids(zones, modes, sensors))
        issues = []
        state = "healthy"
        if not enabled_modes:
            state = "critical"
            issues.append(_issue(
                "protection:no_enabled_modes", "critical",
                "overview.registry.issues.noModes.title",
                "overview.registry.issues.noModes.description",
                "overview.registry.issues.noModes.impact", "modes",
            ))
        elif not enabled_sensors:
            state = "degraded"
            issues.append(_issue(
                "protection:no_sensors", "warning",
                "overview.attention.noManagedSensors.title",
                "overview.attention.noManagedSensors.description",
                "overview.attention.noManagedSensors.impact", "sensors",
            ))
        elif not protected:
            state = "degraded"
            issues.append(_issue(
                "protection:no_protecting_sensors", "warning",
                "overview.registry.issues.noProtectingSensors.title",
                "overview.registry.issues.noProtectingSensors.description",
                "overview.registry.issues.noProtectingSensors.impact", "zones",
            ))
        return _result(
            self.health_id, self.category, state,
            "overview.registry.summary.protection",
            summary_args={"modes": enabled_modes, "sensors": protected},
            metrics=(("enabled_modes", enabled_modes), ("protected_sensors", protected),
                     ("zones", len(normal_zone_entries(zones)))),
            issues=issues, action={"panel": "sensors"}, icon="mdi:shield-home-outline",
        )


class SensorsHealthProvider(HealthProvider):
    health_id = "sensors"
    category = "core_protection"
    dependencies = frozenset({"sensors", "runtime"})
    core = True

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        sensors = _dict(_dict(context.data.get("sensor_manager")).get("sensors"))
        return {
            entity_id
            for item in sensors.values()
            if _dict(item).get("enabled", True) is not False
            for entity_id in sensor_entity_ids(_dict(item))
        }

    @staticmethod
    def _entity_offline(hass: object, entity_id: str) -> bool:
        states = getattr(hass, "states", None)
        if not callable(getattr(states, "get", None)):
            return False
        current = _state_value(hass, entity_id)
        if current is None:
            # Entities appear one by one while Home Assistant starts.
            return getattr(hass, "is_running", True) is not False
        return current == "unavailable"

    def _is_offline(self, context: HealthContext, sensor_id: str, sensor: dict) -> bool:
        """True when every way this sensor can report is known to be offline."""
        binding_health = getattr(context.domain_data.get("mqtt_manager"), "binding_health", None)
        offline = []
        for binding in _list(sensor.get("bindings")):
            binding = _dict(binding)
            if binding.get("enabled", True) is False:
                continue
            kind = binding.get("kind")
            if kind == "ha_entity_state":
                entity_ids = sensor_entity_ids({"bindings": [binding]})
                offline.append(bool(entity_ids) and self._entity_offline(context.hass, entity_ids[0]))
            elif kind == "mqtt_state" and callable(binding_health):
                health = _dict(binding_health(sensor_id, sensor, binding))
                offline.append(bool(health.get("has_availability")) and health.get("online") is False)
            else:
                offline.append(False)
        return bool(offline) and all(offline)

    def get_health(self, context: HealthContext) -> dict:
        sensors = _dict(_dict(context.data.get("sensor_manager")).get("sensors"))
        enabled = [(sid, _dict(item)) for sid, item in sensors.items() if _dict(item).get("enabled", True) is not False]
        unavailable = [
            str(sensor_id) for sensor_id, sensor in enabled
            if self._is_offline(context, str(sensor_id), sensor)
        ]
        issues = []
        if unavailable:
            args = {"count": len(unavailable)}
            issues.append(_issue(
                "sensors:unavailable", "warning",
                "overview.registry.issues.sensorsUnavailable.title",
                "overview.registry.issues.sensorsUnavailable.description",
                "overview.registry.issues.sensorsUnavailable.impact", "sensors", args=args,
                requires_confirmation=True, evidence_source="ha_entity_state",
            ))
        return _result(
            self.health_id, self.category, "degraded" if unavailable else "healthy",
            "overview.registry.summary.sensors",
            summary_args={"enabled": len(enabled), "unavailable": len(unavailable)},
            metrics=(("enabled", len(enabled)), ("unavailable", len(unavailable)),
                     ("active", len(_list(context.card_status.get("active_sensors"))))),
            issues=issues, action={"panel": "sensors"}, icon="mdi:motion-sensor",
        )


class CamerasHealthProvider(HealthProvider):
    health_id = "cameras"
    category = "core_protection"
    dependencies = frozenset({"sensors", "devices"})

    def _active_channels(self, context: HealthContext) -> list[tuple[dict, dict]]:
        cameras = _dict(_dict(context.data.get("camera_registry")).get("cameras"))
        sensors = _dict(_dict(context.data.get("sensor_manager")).get("sensors"))
        return [
            (camera, channel)
            for camera in cameras.values()
            if isinstance(camera, dict) and camera.get("lifecycle") == "managed"
            for channel in _dict(camera.get("channels")).values()
            if isinstance(channel, dict)
            and channel.get("destination") in {"alarm_sensor", "alert_only"}
            and _dict(sensors.get(channel.get("sensor_id"))).get("enabled") is True
        ]

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        return {
            str(channel.get("source_ref"))
            for _, channel in self._active_channels(context)
            if str(channel.get("source_ref") or "").startswith(("binary_sensor.", "event."))
        }

    def get_health(self, context: HealthContext) -> dict:
        channels = self._active_channels(context)
        manager = context.domain_data.get("camera_manager")
        native_status = _dict(manager.public_state()) if manager else {}
        native_cameras = {
            str(camera.get("camera_id")): camera
            for camera in _list(native_status.get("cameras")) if isinstance(camera, dict)
        }
        missing = [
            channel for channel in channels
            if (
                str(channel[1].get("source_ref") or "").startswith(("binary_sensor.", "event."))
                and _state_value(context.hass, str(channel[1].get("source_ref")))
                in {None, "unknown", "unavailable"}
            ) or (
                channel[0].get("source_kind") == "onvif"
                and not _dict(native_cameras.get(channel[0].get("camera_id"))).get("onvif_status", {}).get("connected")
            )
        ]
        clock_unknown = [
            channel for camera, channel in channels
            if _dict(_dict(native_cameras.get(camera.get("camera_id"))).get("onvif_status")).get("connected")
            and _dict(_dict(native_cameras.get(camera.get("camera_id"))).get("onvif_status")).get("clock_problem")
        ]
        issues = []
        if clock_unknown:
            issues.append(_issue(
                "cameras:clock_unknown", "warning",
                "overview.registry.issues.cameraDetection.title",
                "cameras.onvif.clockProblem",
                "overview.registry.issues.cameraDetection.impact",
                "devices", section="cameras", args={"count": len(clock_unknown)},
                requires_confirmation=True, evidence_source="camera_status",
            ))
        if missing:
            issues.append(_issue(
                "cameras:detection_unavailable", "warning",
                "overview.registry.issues.cameraDetection.title",
                "overview.registry.issues.cameraDetection.description",
                "overview.registry.issues.cameraDetection.impact",
                "devices", section="cameras", args={"count": len(missing)},
                requires_confirmation=True, evidence_source="ha_entity_state",
            ))
        return _result(
            self.health_id, self.category, "degraded" if issues else "healthy",
            "overview.registry.summary.cameras", relevant=bool(channels),
            summary_args={"enabled": len(channels), "unavailable": len(missing)},
            metrics=(("enabled", len(channels)), ("unavailable", len(missing))),
            issues=issues, action={"panel": "devices", "section": "cameras"}, icon="mdi:cctv",
        )


class AccessHealthProvider(HealthProvider):
    health_id = "credentials_access"
    category = "core_protection"
    dependencies = frozenset({"users", "credentials"})
    core = True

    def get_health(self, context: HealthContext) -> dict:
        users = _list(context.data.get("users"))
        admins = sum(1 for user in users if _dict(user).get("role") == "admin")
        issues = []
        if users and not admins:
            issues.append(_issue(
                "credentials:no_admin", "critical", "overview.attention.noAdmins.title",
                "overview.attention.noAdmins.description", "overview.attention.noAdmins.impact", "users",
            ))
        state = "critical" if issues else "healthy"
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.access",
            summary_args={"users": len(users), "admins": admins},
            metrics=(("users", len(users)), ("admins", admins)), issues=issues,
            action={"panel": "users"}, icon="mdi:account-lock-outline",
        )


def notification_target_health_eligibility(target_id: str, target: object) -> tuple[bool, str]:
    """Authoritative current-health eligibility for configured targets."""
    if not isinstance(target, dict):
        return False, "invalid_record"
    if not notification_target_is_active(target):
        return False, "excluded"
    if target.get("historical") is True or target.get("draft") is True:
        return False, "non_current"
    if target.get("superseded") is True or target.get("superseded_by"):
        return False, "superseded"
    if target.get("discovered_only") is True or target.get("configured") is False:
        return False, "discovered_only"
    if not notification_target_is_enabled(target):
        return False, "disabled"
    return True, "eligible"


def _notification_availability(target_id: str, target: dict, hass: object) -> tuple[str, str]:
    target_type = normalize_target_type(
        target.get("target_type"), device_id=target_id, service=str(target.get("service") or "")
    )
    if target_type == TARGET_EVENT_OUTPUT:
        event_type = str(target.get("event_type") or target.get("event") or "").strip()
        return ("available", "event_output_valid") if event_type else ("unavailable", "invalid_event")
    runtime = _dict(target.get("runtime"))
    lifecycle = str(
        target.get("lifecycle_status") or runtime.get("lifecycle_status")
        or target.get("availability_reason") or runtime.get("availability_reason")
        or target.get("last_delivery_failure_reason") or ""
    ).strip().lower()
    bad = {
        "temporarily_unavailable", "subscription_expired", "registration_removed",
        "entity_missing", "disabled", "pending_reload", "replacement_available",
        "unavailable", "missing", "expired", "service_missing", "action_missing",
    }
    if lifecycle in bad:
        return "unavailable", lifecycle
    entity_id = str(target.get("entity_id") or "")
    entity_state = _state_value(hass, entity_id)
    if entity_id and entity_state == "unavailable":
        return "unavailable", "entity_unavailable"
    if entity_id and entity_state is None and target_type in {TARGET_HTML5_PUSH, TARGET_NOTIFY_ENTITY}:
        return "unknown", "entity_missing"
    if target.get("available") is True or entity_state not in {None, "unavailable"}:
        return "available", "available"
    if target.get("available") is False:
        if target_type == TARGET_LEGACY_NOTIFY and lifecycle not in bad:
            return "unknown", "not_observable"
        return "unavailable", lifecycle or "unavailable"
    return "unknown", "not_observable"


def _rules_without_recipients(storage) -> list[str]:
    """Enabled notification rules that would currently reach nobody."""
    if storage is None:
        return []
    try:
        from .notifications import notification_rules_without_recipients
        return notification_rules_without_recipients(storage)
    except Exception:  # noqa: BLE001 - optional observer must not fail the snapshot
        _LOGGER.debug("Notification rule recipient check failed", exc_info=True)
        return []


class NotificationsHealthProvider(HealthProvider):
    health_id = "notifications"
    category = "communications"
    dependencies = frozenset({"notifications"})

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        devices = _dict(_dict(context.data.get("notifications")).get("devices"))
        return {
            str(_dict(item).get("entity_id") or "")
            for item in devices.values()
            if str(_dict(item).get("entity_id") or "")
        }

    def get_health(self, context: HealthContext) -> dict:
        config = _dict(context.data.get("notifications"))
        globally_enabled = config.get("enabled") is True
        devices = _dict(config.get("devices"))
        eligible = [
            (str(target_id), target) for target_id, target in devices.items()
            if notification_target_health_eligibility(str(target_id), target)[0]
        ]
        broken_rules = _rules_without_recipients(context.storage) if globally_enabled else []
        routing_expected = bool(eligible or broken_rules)
        available = []
        unknown = []
        unavailable = []
        for target_id, target in (eligible if globally_enabled else ()):
            status, reason = _notification_availability(target_id, target, context.hass)
            if status == "available":
                available.append(target_id)
            elif status == "unknown":
                unknown.append(target_id)
            else:
                unavailable.append((target_id, reason))

        issues = []
        if not globally_enabled:
            issues.append(_issue(
                "notifications:disabled", "warning",
                "overview.attention.notificationsDisabled.title",
                "overview.attention.notificationsDisabled.reason",
                "overview.attention.notificationsDisabled.impact", "notifications",
            ))
        if broken_rules and not eligible:
            issues.append(_issue(
                "notifications:no_enabled_targets", "warning",
                "overview.attention.noNotificationTargets.title",
                "overview.attention.noNotificationTargets.description",
                "overview.attention.noNotificationTargets.impact", "notifications", section="devices",
            ))
        if eligible:
            for rule_key in broken_rules:
                issues.append(_issue(
                    f"notifications:rule_without_recipients:{rule_key}", "warning",
                    "overview.attention.notificationRuleNoRecipients.title",
                    "overview.attention.notificationRuleNoRecipients.description",
                    "overview.attention.notificationRuleNoRecipients.impact", "notifications",
                    section="rules", args={"rule": rule_key},
                ))
        for target_id, reason in unavailable:
            authoritative_failure = reason in {
                "invalid_event",
                "subscription_expired",
                "registration_removed",
                "expired",
            }
            issues.append(_issue(
                f"notification_target_unavailable:{target_id}", "warning",
                "overview.registry.issues.notificationTarget.title",
                "overview.registry.issues.notificationTarget.description",
                "overview.attention.notificationUnavailable.impact", "notifications",
                section="devices", target_id=target_id, args={"reason": reason},
                requires_confirmation=not authoritative_failure,
                evidence_source=(
                    "notification_target_configuration"
                    if authoritative_failure else "notification_target_state"
                ),
            ))
        if not globally_enabled:
            state = "disabled"
        elif not routing_expected:
            state = "not_configured"
        elif issues:
            state = "degraded"
        elif unknown:
            state = "informational"
        else:
            state = "healthy"
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.notifications",
            relevant=globally_enabled and routing_expected, enabled=globally_enabled,
            summary_args={"eligible": len(eligible), "available": len(available), "attention": len(unavailable), "unknown": len(unknown)},
            metrics=(("enabled", len(eligible)), ("reachable", len(available)),
                     ("needs_attention", len(unavailable)), ("unknown", len(unknown))),
            issues=issues, action={"panel": "notifications", "section": "devices"},
            icon="mdi:bell-ring-outline",
        )


class MqttHealthProvider(HealthProvider):
    health_id = "mqtt"
    category = "communications"
    dependencies = frozenset({"mqtt"})

    def get_health(self, context: HealthContext) -> dict:
        config = _dict(context.data.get("mqtt"))
        manager = context.domain_data.get("mqtt_manager")
        status = _dict(manager.get_status()) if manager and hasattr(manager, "get_status") else {}
        enabled = bool(status.get("enabled", config.get("enabled", False)))
        configured = enabled or bool(config.get("sensors") or config.get("tag_readers") or config.get("publish"))
        available = bool(status.get("available"))
        issues = []
        if enabled and not available:
            issues.append(_issue(
                "mqtt:unavailable", "warning", "overview.registry.issues.mqtt.title",
                "overview.registry.issues.mqtt.description", "overview.registry.issues.mqtt.impact",
                "mqtt_manager",
                requires_confirmation=True, evidence_source="mqtt_runtime",
            ))
        state = "degraded" if issues else ("healthy" if enabled else ("disabled" if configured else "not_configured"))
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.mqtt",
            relevant=configured and enabled, enabled=enabled,
            summary_args={"subscriptions": _int(status.get("subscriptions")), "available": available},
            metrics=(("subscriptions", _int(status.get("subscriptions"))), ("available", available)),
            issues=issues, action={"panel": "mqtt_manager"}, icon="mdi:access-point-network",
        )


class RfHealthProvider(HealthProvider):
    health_id = "rf_bridge"
    category = "communications"
    dependencies = frozenset({"rf_bridge"})

    def get_health(self, context: HealthContext) -> dict:
        manager = context.domain_data.get("rf_bridge_manager")
        summary = _dict(manager.get_summary_payload()) if manager and hasattr(manager, "get_summary_payload") else _dict(context.data.get("rf_bridge"))
        enabled = bool(summary.get("enabled"))
        paired = _int(summary.get("paired_sensor_count"), len(_dict(summary.get("paired_sensors"))))
        configured = enabled or paired > 0
        runtime = bool(summary.get("integrated_runtime_active"))
        warnings = _dict(summary.get("warning_summary") or summary.get("warnings"))
        warning_count = sum(_int(value) for value in warnings.values()) if warnings else 0
        issues = []
        if enabled and not runtime:
            issues.append(_issue(
                "rf_bridge:runtime_inactive", "warning", "overview.registry.issues.rfRuntime.title",
                "overview.registry.issues.rfRuntime.description", "overview.registry.issues.rfRuntime.impact", "rf_bridge",
                requires_confirmation=True, evidence_source="rf_runtime",
            ))
        if warning_count:
            issues.append(_issue(
                "rf_bridge:warnings", "warning", "overview.attention.rfWarnings.title",
                "overview.attention.rfWarnings.description", "overview.attention.rfWarnings.impact", "rf_bridge",
                args={"count": warning_count},
            ))
        state = "degraded" if issues else ("healthy" if enabled else ("disabled" if configured else "not_configured"))
        return _result(
            self.health_id, self.category, state,
            "overview.registry.summary.rfBridgeRunning" if runtime else "overview.registry.summary.rfBridgeStopped",
            relevant=enabled or bool(issues), enabled=enabled,
            summary_args={"paired": paired},
            metrics=(("paired", paired), ("runtime", runtime), ("warnings", warning_count)), issues=issues,
            action={"panel": "rf_bridge"}, icon="mdi:radio-tower",
        )


class EspHomeHealthProvider(HealthProvider):
    health_id = "esphome"
    category = "communications"
    dependencies = frozenset({"esphome_manager", "rf_bridge"})

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        devices = _dict(_dict(context.data.get("esphome_manager")).get("devices"))
        result: set[str] = set()
        for device in devices.values():
            entity_ids, _ = self._current_entity_ids(context, _dict(device))
            result.update(entity_ids)
        return result

    @staticmethod
    def _current_entity_ids(context: HealthContext, device: dict) -> tuple[list[str], bool]:
        """Resolve live HA ownership without trusting a stale saved entity list."""
        ha_device_id = str(device.get("ha_device_id") or "").strip()
        if ha_device_id:
            try:
                from homeassistant.helpers import device_registry as dr  # type: ignore
                from homeassistant.helpers import entity_registry as er  # type: ignore
                registry = er.async_get(context.hass)
                device_registry = dr.async_get(context.hass)
                resolved_ids = device_registry_resolved_ids(
                    device_registry, ha_device_id
                ) or {ha_device_id}
                esphome_ids = set()
                for resolved_id in resolved_ids:
                    resolved_device = device_registry.async_get(resolved_id)
                    domains = set()
                    for entry_id in device_config_entry_ids(resolved_device):
                        entry = context.hass.config_entries.async_get_entry(entry_id)
                        if entry and getattr(entry, "domain", None):
                            domains.add(str(entry.domain))
                    if "esphome" in domains:
                        esphome_ids.add(resolved_id)
                device_ids = esphome_ids or resolved_ids
                current = [
                    str(getattr(entry, "entity_id", "") or "")
                    for entry in registry.entities.values()
                    if str(getattr(entry, "device_id", "") or "") in device_ids
                    and getattr(entry, "disabled_by", None) is None
                ]
                current = [entity_id for entity_id in current if entity_id]
                if current:
                    return current, True
                # HA 2026.8 can split a former composite device and replace
                # its registry ID without changing entity IDs.  An empty
                # lookup is not proof that every saved entity disappeared.
            except (ImportError, AttributeError, RuntimeError, TypeError):
                pass
        return [str(value) for value in _list(device.get("entity_ids")) if str(value)], False

    @staticmethod
    def _legacy_availability(context: HealthContext, device: dict) -> tuple[str, str]:
        """Fallback while the ESPHome manager can't report connection results.

        It can find an outage, but never proves that a device works: a reboot
        button answers on a device whose calls to RUBISE all fail.
        """
        entity_ids, _registry_resolved = EspHomeHealthProvider._current_entity_ids(context, device)
        states = [_state_value(context.hass, entity_id) for entity_id in entity_ids]
        observable = [state for state in states if state is not None]
        runtime = context.domain_data.get("esphome_manager")
        diagnostics = _dict(runtime.delivery_diagnostics()) if runtime and hasattr(runtime, "delivery_diagnostics") else {}
        service_health = _dict(diagnostics.get("services"))
        node = str(device.get("esphome_node_name") or "").strip()
        services = _dict(device.get("services"))
        rows = [
            _dict(service_health.get(f"{node}_{key}"))
            for key in _list(services.get("outgoing"))
            if _dict(service_health.get(f"{node}_{key}"))
        ]
        # A live auxiliary entity (for example Reboot) does not prove that the
        # managed actions required by RUBISE are callable. Contract failures
        # therefore override entity-level availability until a probe succeeds.
        if any(
            row.get("available") is False
            and _int(row.get("consecutive_failures")) > 0
            for row in rows
        ):
            return "unavailable", "outgoing_action_failure"
        if observable and all(state == "unavailable" for state in observable):
            return "unavailable", "unavailable_entity"
        return "unknown", "no_transport_observation"

    def get_health(self, context: HealthContext) -> dict:
        manager = _dict(context.data.get("esphome_manager"))
        devices = _dict(manager.get("devices"))
        enabled = [(key, _dict(value)) for key, value in devices.items() if _dict(value).get("enabled", True) is not False]
        runtime = context.domain_data.get("esphome_manager")
        try:
            connection_rows = _dict(runtime.connection_diagnostics()) if runtime and hasattr(runtime, "connection_diagnostics") else {}
        except Exception:  # noqa: BLE001 - retain legacy health during reloads
            connection_rows = {}
        unavailable = []
        outdated = []
        unknown = []
        relay_states = []
        for managed_id, device in enabled:
            connection = _dict(connection_rows.get(str(managed_id)))
            if connection:
                availability = str(connection.get("availability") or "unknown")
                evidence = str(connection.get("connection_evidence") or "transport_probe")
            else:
                availability, evidence = self._legacy_availability(context, device)
            if str(device.get("role") or "") == "relay":
                relay_states.append(availability)
            if connection.get("connection_state") == "firmware_outdated":
                outdated.append(str(managed_id))
            elif availability == "unavailable":
                unavailable.append((str(managed_id), evidence))
            elif availability == "unknown":
                unknown.append(str(managed_id))
        issues = []
        for managed_id, evidence in unavailable:
            device = _dict(devices.get(managed_id))
            name = str(device.get("label") or device.get("esphome_node_name") or managed_id)
            issues.append(_issue(
                f"esphome:device_unavailable:{managed_id}", "warning", "overview.registry.issues.esphome.title",
                "overview.registry.issues.esphome.description", "overview.registry.issues.esphome.impact",
                "esphome_manager", target_id=managed_id, args={"name": name},
                requires_confirmation=True, evidence_source=evidence,
            ))
        for managed_id in outdated:
            device = _dict(devices.get(managed_id))
            name = str(device.get("label") or device.get("esphome_node_name") or managed_id)
            issues.append(_issue(
                f"esphome:firmware_outdated:{managed_id}", "warning",
                "overview.registry.issues.esphomeFirmware.title",
                "overview.registry.issues.esphomeFirmware.description",
                "overview.registry.issues.esphomeFirmware.impact",
                "esphome_manager", target_id=managed_id, args={"name": name},
                evidence_source="firmware_version",
            ))
        rf_sensors = _dict(_dict(context.data.get("rf_bridge")).get("paired_sensors"))
        if rf_sensors and relay_states and all(value == "unavailable" for value in relay_states):
            # Nothing hears these sensors now, so each one keeps its last state.
            issues.append(_issue(
                "esphome:rf_sensors_unheard", "warning",
                "overview.registry.issues.esphomeRfSensors.title",
                "overview.registry.issues.esphomeRfSensors.description",
                "overview.registry.issues.esphomeRfSensors.impact",
                "esphome_manager", args={"count": len(rf_sensors)},
                requires_confirmation=True, evidence_source="relay_connection",
            ))
        unavailable_count = len(unavailable) + len(outdated)
        state = "degraded" if issues else ("informational" if unknown else ("healthy" if enabled else "not_configured"))
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.esphome",
            relevant=bool(enabled) or bool(issues), enabled=bool(enabled),
            summary_args={"enabled": len(enabled), "unavailable": unavailable_count, "unknown": len(unknown)},
            metrics=(("enabled", len(enabled)), ("unavailable", unavailable_count), ("unknown", len(unknown))), issues=issues,
            action={"panel": "esphome_manager"}, icon="mdi:chip",
        )


class AutomationHealthProvider(HealthProvider):
    health_id = "recipes"
    category = "automation"
    dependencies = frozenset({"recipes"})

    def get_health(self, context: HealthContext) -> dict:
        recipes = _dict(_dict(context.data.get("sensor_manager")).get("recipes"))
        collections = ("alarm_reactions", "action_schedules", "vacation_schedules", "alarm_schedules", "action_tags")
        active = sum(sum(1 for item in _list(recipes.get(key)) if _dict(item).get("enabled", True) is not False) for key in collections)
        invalid = []
        for key in ("action_scheduler", "vacation_scheduler", "alarm_scheduler"):
            invalid.extend(_list(_dict(recipes.get(key)).get("invalid_schedules")))
        issues = []
        if invalid:
            issues.append(_issue(
                "recipes:invalid_schedules", "warning", "overview.attention.invalidSchedules.title",
                "overview.attention.invalidSchedules.description", "overview.attention.invalidSchedules.impact", "recipes",
                args={"count": len(invalid)},
            ))
        state = "degraded" if issues else ("healthy" if active else "not_configured")
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.recipes",
            relevant=bool(active or invalid), enabled=active > 0,
            summary_args={"active": active, "invalid": len(invalid)}, metrics=(("active", active), ("invalid", len(invalid))),
            issues=issues, action={"panel": "recipes"}, icon="mdi:auto-fix",
        )


class SensorAlertsHealthProvider(HealthProvider):
    health_id = "sensor_alerts"
    category = "automation"
    dependencies = frozenset({"sensor_alerts", "notifications"})

    def get_health(self, context: HealthContext) -> dict:
        notifications = _dict(context.data.get("notifications"))
        block = _dict(notifications.get("sensor_alerts"))
        rules = [_dict(item) for item in _list(block.get("rules"))]
        enabled = notifications.get("enabled") is True and block.get("enabled") is True
        suspended = [
            rule for rule in rules
            if enabled and rule.get("enabled", True) is True
            and isinstance(rule.get("dependency_suspension"), dict)
        ]
        needs_attention = [rule for rule in suspended if _dict(rule.get("dependency_suspension")).get("requires_manual_retarget")]
        issues = []
        if needs_attention:
            issues.append(_issue(
                "sensor_alerts:needs_attention", "warning", "overview.registry.issues.sensorAlerts.title",
                "overview.registry.issues.sensorAlerts.description", "overview.registry.issues.sensorAlerts.impact",
                "sensor_alerts", args={"count": len(needs_attention)},
            ))
        elif suspended and not any(
            _dict(rule.get("dependency_suspension")).get(key)
            for rule in suspended for key in ("missing_target_ids", "missing_sensor_ids")
        ):
            # Nothing was removed: nobody these rules would tell has a phone that is on.
            issues.append(_issue(
                "sensor_alerts:suspended", "warning", "overview.registry.issues.sensorAlertsSuspended.title",
                "overview.registry.issues.sensorAlertsNoPhone.description", "sensorAlerts.lifecycle.noPhone",
                "sensor_alerts", args={"count": len(suspended)},
            ))
        elif suspended:
            issues.append(_issue(
                "sensor_alerts:suspended", "warning", "overview.registry.issues.sensorAlertsSuspended.title",
                "overview.registry.issues.sensorAlertsSuspended.description", "overview.registry.issues.sensorAlertsSuspended.impact",
                "sensor_alerts", args={"count": len(suspended)},
            ))
        state = "degraded" if issues else ("healthy" if enabled and rules else ("disabled" if rules else "not_configured"))
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.sensorAlerts",
            relevant=bool(rules and (enabled or issues)), enabled=enabled,
            summary_args={"rules": len(rules), "suspended": len(suspended)},
            metrics=(("rules", len(rules)), ("suspended", len(suspended))), issues=issues,
            action={"panel": "sensor_alerts"}, icon="mdi:alert-circle-outline",
        )


class StorageHealthProvider(HealthProvider):
    health_id = "storage"
    category = "integrity"
    dependencies = frozenset({"storage", "system"})
    core = True

    async def async_get_health(self, context: HealthContext) -> dict:
        refresh = getattr(context.storage, "async_storage_capacity", None)
        if callable(refresh):
            await refresh()
        return self.get_health(context)

    def get_health(self, context: HealthContext) -> dict:
        status = _dict(context.storage.storage_write_health()) if hasattr(context.storage, "storage_write_health") else {}
        rf_manager = context.domain_data.get("rf_bridge_manager")
        rf_summary = (
            _dict(rf_manager.get_summary_payload())
            if rf_manager and hasattr(rf_manager, "get_summary_payload")
            else {}
        )
        rf_persistence = _dict(rf_summary.get("persistence"))
        rf_learning = _dict(status.get("rf_learning"))
        blocked = bool(status.get("blocked"))
        failures = _int(status.get("consecutive_failures")) + _int(
            rf_persistence.get("consecutive_failures")
        ) + _int(rf_learning.get("consecutive_commit_failures"))
        history_pending = bool(
            status.get("history_save_pending")
            or rf_persistence.get("dirty_sections")
            or rf_learning.get("dirty")
        )
        oldest_unsaved = max(
            float(status.get("oldest_unsaved_history_seconds") or 0.0),
            float(rf_persistence.get("oldest_unsaved_seconds") or 0.0),
            float(rf_learning.get("oldest_unsaved_seconds") or 0.0),
        )
        overdue = history_pending and oldest_unsaved > max(
            60.0, 3 * float(status.get("history_flush_interval_seconds") or 10))
        journal = _dict(status.get("journal"))
        blocked = blocked or bool(journal.get("activation_unresolved")) or bool(rf_learning.get("activation_pending"))
        merge_backlog = bool(_int(journal.get("consecutive_merge_failures")) and
                             _int(journal.get("unmerged_bytes"))) or bool(
                                 _int(rf_learning.get("consecutive_merge_failures")) and
                                 _int(rf_learning.get("unmerged_bytes")))
        cleanup_backlog = bool(_int(journal.get("cleanup_backlog")) + _int(rf_learning.get("cleanup_backlog")))
        capacity = _dict(status.get("capacity"))
        capacity_warning = bool(capacity.get("warning")) or capacity.get("available") is False
        pending_bytes = _int(status.get("pending_mutation_estimated_bytes")) + _int(rf_learning.get("pending_mutation_estimated_bytes"))
        large_backlog = pending_bytes > 8 * 1024 * 1024
        issues = []
        if blocked or failures or overdue or merge_backlog or cleanup_backlog:
            issues.append(_issue(
                "storage:write_failure", "critical" if blocked else "warning",
                "overview.registry.issues.storage.title", "overview.registry.issues.storage.description",
                "overview.registry.issues.storage.impact", "system", section="storage_health",
                args={"count": failures},
            ))
        if capacity_warning:
            measured = capacity.get("available") is True

            def mib(size):
                return f"{float(size or 0) / 1048576:.2f} MiB"

            issues.append(_issue(
                "storage:capacity", "warning", "system.storageHealth.needsAttention",
                "system.storageHealth.capacityUsage" if measured else "overview.registry.summary.checkFailed",
                "system.storageHealth.capacityWarning" if measured else "",
                "system", section="storage_health",
                args={"used": mib(capacity.get("storage_bytes")),
                      "recovery": mib(capacity.get("recovery_archive_bytes")),
                      "free": mib(capacity.get("disk_free_bytes"))},
            ))
        if large_backlog:
            issues.append(_issue(
                "storage:pending_backlog", "warning", "system.storageHealth.needsAttention",
                "system.storageHealth.pendingMutations", "", "system", section="storage_health",
                args={"count": _int(status.get("pending_mutation_count")) + _int(rf_learning.get("pending_mutation_count")),
                      "bytes": f"{pending_bytes / 1048576:.2f} MiB"},
            ))
        return _result(
            self.health_id, self.category, "critical" if blocked else ("degraded" if failures or overdue or merge_backlog or cleanup_backlog or capacity_warning or large_backlog else "healthy"),
            "overview.registry.summary.storage", metrics=(
                ("write_failures", failures),
                ("blocked", blocked),
                ("history_pending", history_pending),
                ("oldest_unsaved_seconds", round(oldest_unsaved, 1)),
                ("unmerged_bytes", _int(journal.get("unmerged_bytes"))),
                ("merge_failures", _int(journal.get("merge_failures"))),
                ("cleanup_backlog", _int(journal.get("cleanup_backlog"))),
                ("rf_pending", bool(rf_learning.get("dirty"))),
                ("rf_unmerged_bytes", _int(rf_learning.get("unmerged_bytes"))),
                ("rf_commit_ms", float(rf_learning.get("last_commit_ms") or 0)),
                ("rf_cleanup_backlog", _int(rf_learning.get("cleanup_backlog"))),
                ("pending_mutation_estimated_bytes", pending_bytes),
                ("pending_mutation_count", _int(status.get("pending_mutation_count")) + _int(rf_learning.get("pending_mutation_count"))),
                ("capacity_warning", capacity_warning),
                ("capacity_available", capacity.get("available")),
                ("recovery_archive_bytes", _int(capacity.get("recovery_archive_bytes"))),
            ),
            issues=issues, action={"panel": "system", "section": "storage_health"}, icon="mdi:database-check-outline",
        )


class BackupHealthProvider(HealthProvider):
    health_id = "backup_recovery"
    category = "integrity"
    dependencies = frozenset({"backup", "system"})

    def get_health(self, context: HealthContext) -> dict:
        manager = context.domain_data.get("system_backup_manager")
        status = _dict(manager.status_payload()) if manager and hasattr(manager, "status_payload") else {}
        journal = _dict(status.get("restore_journal"))
        failed = str(journal.get("status") or "") in {"failed", "rollback_failed"}
        snapshots = _list(status.get("recovery_snapshots"))
        issues = []
        if failed:
            issues.append(_issue(
                "backup:restore_failed", "critical", "overview.registry.issues.backup.title",
                "overview.registry.issues.backup.description", "overview.registry.issues.backup.impact",
                "system", section="backup_recovery",
            ))
        state = "critical" if failed else ("healthy" if status else "unknown")
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.backup",
            relevant=bool(status), enabled=bool(status), summary_args={"snapshots": len(snapshots)},
            metrics=(("recovery_snapshots", len(snapshots)),), issues=issues,
            action={"panel": "system", "section": "backup_recovery"}, icon="mdi:backup-restore",
        )


class SosHealthProvider(HealthProvider):
    health_id = "sos_duress"
    category = "core_protection"
    dependencies = frozenset({"sos", "notifications"})
    core = True

    def get_health(self, context: HealthContext) -> dict:
        security = _dict(context.data.get("security"))
        config = _dict(security.get("sos"))
        runtime = _dict(context.data.get("security_runtime"))
        active = bool(runtime.get("sos_active") or runtime.get("duress_active") or _dict(context.card_status.get("sos_incident")).get("active"))
        enabled = config.get("enabled", True) is not False
        notification_devices = _dict(_dict(context.data.get("notifications")).get("devices"))
        eligible = sum(1 for target_id, target in notification_devices.items() if notification_target_health_eligibility(str(target_id), target)[0])
        issues = []
        if active and not eligible:
            issues.append(_issue(
                "sos:no_delivery_route", "critical", "overview.registry.issues.sos.title",
                "overview.registry.issues.sos.description", "overview.registry.issues.sos.impact", "sos",
            ))
        state = "critical" if issues else ("informational" if active else ("healthy" if enabled else "disabled"))
        return _result(
            self.health_id, self.category, state,
            "overview.registry.summary.sosActive" if active else "overview.registry.summary.sosClear",
            relevant=enabled or active, enabled=enabled, summary_args={"targets": eligible},
            metrics=(("active_incident", active), ("delivery_targets", eligible)), issues=issues,
            action={"panel": "sos"}, icon="mdi:shield-alert-outline",
        )


class SmartArmHealthProvider(HealthProvider):
    health_id = "phone_departure"
    category = "automation"
    dependencies = frozenset({"recipes", "notifications"})

    def get_health(self, context: HealthContext) -> dict:
        recipes = _dict(_dict(context.data.get("sensor_manager")).get("recipes"))
        smart = _dict(recipes.get("smart_arm_triggers"))
        rules = [item for item in _list(smart.get("rules")) if _dict(item).get("enabled", True) is not False]
        location = _dict(smart.get("location_aware_arming"))
        profiles = [item for item in _list(location.get("profiles")) if _dict(item).get("enabled", True) is not False]
        active = bool(smart.get("enabled", True) and (rules or (location.get("enabled") and profiles)))
        invalid = [item for item in [*rules, *profiles] if _dict(item).get("validation_status") == "invalid" or _dict(item).get("needs_attention")]
        issues = []
        if invalid:
            issues.append(_issue(
                "phone_departure:invalid_profiles", "warning", "overview.registry.issues.phoneDeparture.title",
                "overview.registry.issues.phoneDeparture.description", "overview.registry.issues.phoneDeparture.impact",
                "recipes", section="smart_arm", args={"count": len(invalid)},
            ))
        return _result(
            self.health_id, self.category, "degraded" if issues else ("healthy" if active else "not_configured"),
            "overview.registry.summary.phoneDeparture", relevant=active or bool(issues), enabled=active,
            summary_args={"rules": len(rules), "profiles": len(profiles)}, metrics=(("rules", len(rules)), ("profiles", len(profiles))),
            issues=issues, action={"panel": "recipes", "section": "smart_arm"}, icon="mdi:cellphone-marker",
        )


class CapabilityHealthProvider(HealthProvider):
    health_id = "capability_registry"
    category = "automation"
    dependencies = frozenset({"devices", "recipes"})

    def watched_entity_ids(self, context: HealthContext) -> set[str]:
        targets = _dict(_dict(context.data.get("device_capability_registry")).get("registered_targets"))
        return {
            str(_dict(item).get("entity_id") or "")
            for item in targets.values()
            if str(_dict(item).get("entity_id") or "")
        }

    def get_health(self, context: HealthContext) -> dict:
        registry = _dict(context.data.get("device_capability_registry"))
        targets = _dict(registry.get("registered_targets"))
        enabled = [(target_id, _dict(target)) for target_id, target in targets.items() if _dict(target).get("enabled", True) is not False]
        unavailable = []
        for target_id, target in enabled:
            entity_id = str(target.get("entity_id") or "")
            if entity_id and _state_value(context.hass, entity_id) == "unavailable":
                unavailable.append(str(target_id))
        issues = []
        if unavailable:
            issues.append(_issue(
                "capability_registry:unavailable", "warning", "overview.registry.issues.capabilities.title",
                "overview.registry.issues.capabilities.description", "overview.registry.issues.capabilities.impact",
                "devices", section="alarm_actions", args={"count": len(unavailable)},
                requires_confirmation=True, evidence_source="ha_entity_state",
            ))
        return _result(
            self.health_id, self.category, "degraded" if issues else ("healthy" if enabled else "not_configured"),
            "overview.registry.summary.capabilities", relevant=bool(targets), enabled=bool(enabled),
            summary_args={"targets": len(enabled), "unavailable": len(unavailable)},
            metrics=(("targets", len(enabled)), ("unavailable", len(unavailable))), issues=issues,
            action={"panel": "devices", "section": "alarm_actions"}, icon="mdi:devices",
        )


class SynchronizationHealthProvider(HealthProvider):
    health_id = "configuration_sync"
    category = "integrity"
    dependencies = frozenset({"system"})
    core = True

    def get_health(self, context: HealthContext) -> dict:
        sync = _dict(context.data.get("_panel_sync"))
        revision = _int(sync.get("revision"))
        return _result(
            self.health_id, self.category, "healthy", "overview.registry.summary.sync",
            summary_args={"revision": revision}, metrics=(("revision", revision),),
            action={"panel": "system", "section": "panel_sync"}, icon="mdi:sync-circle",
        )


class HistoryHealthProvider(HealthProvider):
    health_id = "history_retention"
    category = "integrity"
    dependencies = frozenset({"history", "system"})

    def get_health(self, context: HealthContext) -> dict:
        enabled = _dict(context.data.get("ui_panels")).get("history_panel_enabled") is True
        history = _dict(_dict(context.data.get("notifications")).get("history"))
        retention = _int(history.get("retention_days"), 30)
        invalid = enabled and retention <= 0
        issues = []
        if invalid:
            issues.append(_issue(
                "history:invalid_retention", "warning", "overview.registry.issues.history.title",
                "overview.registry.issues.history.description", "overview.registry.issues.history.impact",
                "system", section="history",
            ))
        return _result(
            self.health_id, self.category, "degraded" if invalid else ("healthy" if enabled else "disabled"),
            "overview.registry.summary.history", relevant=enabled or invalid, enabled=enabled,
            summary_args={"days": retention}, metrics=(("retention_days", retention),), issues=issues,
            action={"panel": "system", "section": "history"}, icon="mdi:history",
        )


class GuidedTestHealthProvider(HealthProvider):
    health_id = "guided_test"
    category = "integrity"
    dependencies = frozenset({"guided_test", "sensors"})

    def get_health(self, context: HealthContext) -> dict:
        manager = context.domain_data.get("guided_test_manager")
        session = getattr(manager, "active_session", None) if manager else None
        active = isinstance(session, dict)
        status = str(_dict(session).get("status") or "idle")
        reports = _list(_dict(getattr(manager, "_data", {})).get("reports")) if manager else []
        latest = _dict(reports[0]) if reports else {}
        summary = _dict(latest.get("summary"))
        failed = sum(_int(summary.get(key)) for key in ("failed", "needs_review", "inaccessible"))
        issues = []
        if not active and failed:
            issues.append(_issue(
                "guided_test:latest_needs_review", "warning", "overview.registry.issues.guidedTest.title",
                "overview.registry.issues.guidedTest.description", "overview.registry.issues.guidedTest.impact",
                "sensors", section="guided_test", args={"count": failed},
            ))
        state = "degraded" if issues else ("informational" if active else "healthy")
        return _result(
            self.health_id, self.category, state, "overview.registry.summary.guidedTest",
            relevant=active or bool(issues), enabled=active,
            summary_args={"status": status if active else str(latest.get("status") or "idle")},
            metrics=(("active_session", active), ("needs_review", failed)), issues=issues,
            action={"panel": "sensors", "section": "guided_test"}, icon="mdi:clipboard-check-outline",
        )

DEFAULT_PROVIDERS = (
    AlarmRuntimeHealthProvider,
    ProtectionHealthProvider,
    SensorsHealthProvider,
    CamerasHealthProvider,
    AccessHealthProvider,
    SosHealthProvider,
    NotificationsHealthProvider,
    MqttHealthProvider,
    RfHealthProvider,
    EspHomeHealthProvider,
    AutomationHealthProvider,
    SensorAlertsHealthProvider,
    SmartArmHealthProvider,
    CapabilityHealthProvider,
    StorageHealthProvider,
    SynchronizationHealthProvider,
    HistoryHealthProvider,
    GuidedTestHealthProvider,
    BackupHealthProvider,
)


class SystemHealthRegistry:
    """Collect, normalize, deduplicate, revision, and safely expose health."""

    def __init__(self, hass: Any, providers: Iterable[HealthProvider] | None = None) -> None:
        self.hass = hass
        self.providers = list(providers or (provider() for provider in DEFAULT_PROVIDERS))
        self._revision = 0
        self._fingerprint = ""
        self._snapshot: dict = {}
        self._provider_results: dict[str, dict] = {}
        self._provider_diagnostics: dict[str, dict] = {}
        self._refresh_task: asyncio.Task | None = None
        self._periodic_refresh_task: asyncio.Task | None = None
        self._refresh_all_queued = False
        self._queued_provider_ids: set[str] = set()
        self._card_status: dict = {}
        self._storage: Any | None = None
        self._startup_state = "initializing"
        self.confirmation_seconds = HEALTH_CONFIRMATION_SECONDS
        self.event_debounce_seconds = HEALTH_EVENT_DEBOUNCE_SECONDS
        self._pending_confirmations: dict[str, dict] = {}
        self._confirmed_evidence: dict[str, dict] = {}
        self._last_successful_verification: dict[str, str] = {}
        self._confirmation_tasks: dict[str, asyncio.Task] = {}
        self._watch_index: dict[str, set[str]] = {}
        self._listener_removers: list[Any] = []
        self._event_refresh_task: asyncio.Task | None = None
        self._event_provider_ids: set[str] = set()
        self._generation = 0
        self._stopping = False

    def register(self, provider: HealthProvider) -> None:
        self.providers = [item for item in self.providers if item.health_id != provider.health_id]
        self.providers.append(provider)

    def cached_snapshot(self) -> dict | None:
        """Return the latest complete safe snapshot without running providers."""
        return copy.deepcopy(self._snapshot) if self._snapshot else None

    def update_runtime_context(self, card_status: dict | None) -> None:
        """Merge partial runtime evidence for the next scheduled refresh."""
        if isinstance(card_status, dict):
            updated = copy.deepcopy(self._card_status)
            updated.update(copy.deepcopy(card_status))
            # Alarm/card events are intentionally compact and usually omit
            # availability. The canonical entity's presence is authoritative;
            # absence from a partial event must never mean "down".
            if "available" not in card_status:
                domain_data = _dict(
                    _dict(getattr(self.hass, "data", {})).get("home_alarm")
                )
                if domain_data.get("alarm_entity") is not None:
                    updated["available"] = True
            updated["runtime_observed"] = True
            self._card_status = updated

    def _seed_alarm_runtime(self) -> None:
        """Seed runtime evidence from the canonical platform object."""
        domain_data = _dict(_dict(getattr(self.hass, "data", {})).get("home_alarm"))
        alarm = domain_data.get("alarm_entity")
        if alarm is None:
            self._card_status = {
                "runtime_observed": self._startup_state != "initializing",
                "available": False,
                "state": "unknown",
                "transition": {},
                "active_sensors": [],
            }
            return
        state = str(getattr(alarm, "state", None) or getattr(alarm, "_state", None) or "unknown")
        transition_getter = getattr(alarm, "transition_diagnostics", None)
        try:
            transition = _dict(transition_getter()) if callable(transition_getter) else {}
        except Exception:  # noqa: BLE001 - bounded health evidence only
            transition = {}
        self._card_status.update({
            "runtime_observed": True,
            "available": True,
            "state": state,
            "transition": transition,
            "active_sensors": _list(getattr(alarm, "active_sensors", None)),
        })

    def _on_hass_loop(self) -> bool:
        """Return whether this call is executing on Home Assistant's loop."""
        try:
            running = asyncio.get_running_loop()
        except RuntimeError:
            return False
        hass_loop = getattr(self.hass, "loop", None)
        return hass_loop is None or running is hass_loop

    def _run_on_hass_loop(self, callback_fn: Any, *args: Any) -> bool:
        """Queue optional health work without ever blocking its caller."""
        loop = getattr(self.hass, "loop", None)
        if loop is None or loop.is_closed():
            return False
        try:
            loop.call_soon_threadsafe(callback_fn, *args)
            return True
        except RuntimeError:
            return False

    def _create_task(self, coroutine: Any, name: str) -> asyncio.Task | None:
        """Own a health task as background work and contain scheduling failure."""
        if not self._on_hass_loop():
            if self._run_on_hass_loop(self._create_task, coroutine, name):
                return None
            close = getattr(coroutine, "close", None)
            if callable(close):
                close()
            return None
        creator = (
            getattr(self.hass, "async_create_background_task", None)
            or getattr(self.hass, "async_create_task", None)
        )
        try:
            if callable(creator):
                try:
                    return creator(coroutine, name)
                except TypeError:
                    return creator(coroutine)
            return asyncio.create_task(coroutine, name=name)
        except Exception:  # noqa: BLE001 - health must never affect alarm runtime
            close = getattr(coroutine, "close", None)
            if callable(close):
                close()
            _LOGGER.warning("Could not schedule optional system health task %s", name)
            return None

    async def async_start(
        self,
        storage: Any,
        *,
        interval_seconds: float = HEALTH_REFRESH_INTERVAL_SECONDS,
        wait_for_initial: bool = True,
    ) -> dict:
        """Start only after integration managers and alarm platforms are ready."""
        if (
            self._storage is not None
            and not self._stopping
            and self._periodic_refresh_task is not None
            and not self._periodic_refresh_task.done()
        ):
            self._storage = storage
            self._seed_alarm_runtime()
            if wait_for_initial:
                return await self.async_refresh(storage)
            self.schedule_refresh(storage, force=True)
            return self.cached_snapshot() or {
                "schema": HEALTH_SCHEMA, "revision": self._revision,
                "status": self._startup_state, "providers": [],
                "all_providers": [], "issues": [], "categories": list(CATEGORIES),
            }
        self._generation += 1
        self._stopping = False
        self._storage = storage
        self._startup_state = "initializing"
        self._seed_alarm_runtime()
        self._register_event_listeners()
        self._startup_state = "ready"
        self._seed_alarm_runtime()
        self.start_periodic_refresh(storage, interval_seconds=interval_seconds)
        if wait_for_initial:
            return await self.async_refresh(storage)
        self.schedule_refresh(storage, force=True)
        return self.cached_snapshot() or {
            "schema": HEALTH_SCHEMA, "revision": self._revision,
            "status": self._startup_state, "providers": [],
            "all_providers": [], "issues": [], "categories": list(CATEGORIES),
        }

    def start_periodic_refresh(
        self,
        storage: Any,
        *,
        interval_seconds: float = HEALTH_REFRESH_INTERVAL_SECONDS,
    ) -> asyncio.Task | None:
        """Refresh hourly as a low-frequency reconciliation fallback."""
        if self._periodic_refresh_task and not self._periodic_refresh_task.done():
            return self._periodic_refresh_task

        delay = max(60.0, float(interval_seconds))
        generation = self._generation
        async def _runner() -> None:
            while True:
                await asyncio.sleep(delay)
                if self._stopping or generation != self._generation:
                    return
                try:
                    task = self.schedule_refresh(storage, force=True)
                    if task is not None:
                        await task
                except asyncio.CancelledError:
                    raise
                except Exception:  # noqa: BLE001 - the next hourly pass must survive
                    _LOGGER.warning("Hourly system health reconciliation failed")

        task = self._create_task(_runner(), "home_alarm hourly system health refresh")
        self._periodic_refresh_task = task
        return task

    def _register_event_listeners(self) -> None:
        if self._listener_removers:
            return
        bus = getattr(self.hass, "bus", None)
        listen = getattr(bus, "async_listen", None)
        if not callable(listen):
            return

        @ha_callback
        def _alarm_event(event: Any) -> None:
            try:
                if self._stopping:
                    return
                data = _dict(getattr(event, "data", None))
                if data.get("available") is not None or data.get("state"):
                    self.update_runtime_context(data)
                else:
                    self._seed_alarm_runtime()
                self.schedule_dependency_refresh({"alarm", "runtime"}, immediate=True)
            except Exception:  # noqa: BLE001 - observer failure is non-authoritative
                _LOGGER.warning("Optional system health alarm observer failed")

        @ha_callback
        def _state_event(event: Any) -> None:
            try:
                if self._stopping:
                    return
                data = _dict(getattr(event, "data", None))
                entity_id = str(data.get("entity_id") or "")
                provider_ids = self._watch_index.get(entity_id)
                if provider_ids:
                    new_state = str(getattr(data.get("new_state"), "state", "") or "")
                    if new_state and new_state not in {"unknown", "unavailable"}:
                        self.schedule_refresh(self._storage, provider_ids=provider_ids)
                    else:
                        self._queue_event_refresh(provider_ids)
            except Exception:  # noqa: BLE001 - observer failure is non-authoritative
                _LOGGER.warning("Optional system health state observer failed")

        @ha_callback
        def _config_event(event: Any) -> None:
            try:
                if self._stopping:
                    return
                data = _dict(getattr(event, "data", None))
                # Storage publishes the canonical configuration-change event
                # with a ``domains`` field. Accept the former internal name
                # as a compatibility fallback, but never let it override an
                # explicitly present canonical list.
                changed = {
                    str(value)
                    for value in _list(
                        data.get("domains")
                        if "domains" in data
                        else data.get("changed_domains")
                    )
                    if value
                }
                if not changed:
                    changed = {"system"}
                self.schedule_dependency_refresh(changed)
            except Exception:  # noqa: BLE001 - observer failure is non-authoritative
                _LOGGER.warning("Optional system health config observer failed")

        @ha_callback
        def _sensor_health_event(_event: Any) -> None:
            try:
                if self._stopping:
                    return
                self.schedule_dependency_refresh({"sensors"})
            except Exception:  # noqa: BLE001 - observer failure is non-authoritative
                _LOGGER.warning("Optional sensor health observer failed")

        @ha_callback
        def _esphome_delivery_event(_event: Any) -> None:
            try:
                if self._stopping:
                    return
                self.schedule_dependency_refresh(
                    {"esphome_manager"}, immediate=True
                )
            except Exception:  # noqa: BLE001 - observer failure is non-authoritative
                _LOGGER.warning("Optional ESPHome health observer failed")

        for event_type in ("home_alarm_card_update", "home_alarm_state_changed"):
            remover = listen(event_type, _alarm_event)
            if callable(remover):
                self._listener_removers.append(remover)
        remover = listen("state_changed", _state_event)
        if callable(remover):
            self._listener_removers.append(remover)
        remover = listen("home_alarm_config_changed", _config_event)
        if callable(remover):
            self._listener_removers.append(remover)
        # A device going offline over MQTT changes no Home Assistant state.
        remover = listen("home_alarm_sensor_health", _sensor_health_event)
        if callable(remover):
            self._listener_removers.append(remover)
        # ESPHome delivery health is observational only. It schedules the
        # isolated provider refresh and can never participate in, delay, or
        # reject the underlying alarm communication path.
        remover = listen(
            "home_alarm_esphome_delivery_health",
            _esphome_delivery_event,
        )
        if callable(remover):
            self._listener_removers.append(remover)

    def schedule_dependency_refresh(
        self, dependencies: Iterable[str], *, immediate: bool = False
    ) -> asyncio.Task | None:
        dependencies = tuple(str(item) for item in dependencies)
        if not self._on_hass_loop():
            self._run_on_hass_loop(
                self._schedule_dependency_refresh_on_loop,
                dependencies,
                immediate,
            )
            return None
        return self._schedule_dependency_refresh_on_loop(dependencies, immediate)

    def _schedule_dependency_refresh_on_loop(
        self, dependencies: Iterable[str], immediate: bool = False
    ) -> asyncio.Task | None:
        wanted = {str(item) for item in dependencies}
        provider_ids = {
            provider.health_id for provider in self.providers
            if provider.dependencies.intersection(wanted)
        }
        if not provider_ids:
            return None
        if immediate and self._storage is not None:
            return self.schedule_refresh(self._storage, provider_ids=provider_ids)
        self._queue_event_refresh(provider_ids)
        return self._event_refresh_task

    def _queue_event_refresh(self, provider_ids: Iterable[str]) -> None:
        provider_ids = tuple(str(item) for item in provider_ids)
        if not self._on_hass_loop():
            self._run_on_hass_loop(self._queue_event_refresh, provider_ids)
            return
        if self._storage is None or self._stopping:
            return
        self._event_provider_ids.update(str(item) for item in provider_ids)
        if self._event_refresh_task and not self._event_refresh_task.done():
            return

        generation = self._generation

        async def _runner() -> None:
            reschedule: set[str] = set()
            try:
                await asyncio.sleep(max(0.0, float(self.event_debounce_seconds)))
                passes = 0
                while (
                    self._event_provider_ids
                    and passes < HEALTH_MAX_DRAIN_PASSES
                    and not self._stopping
                    and generation == self._generation
                ):
                    requested = set(self._event_provider_ids)
                    self._event_provider_ids.clear()
                    task = self.schedule_refresh(self._storage, provider_ids=requested)
                    if task is not None:
                        await task
                    passes += 1
                if not self._stopping and generation == self._generation:
                    reschedule = set(self._event_provider_ids)
                    self._event_provider_ids.clear()
            finally:
                owns_slot = self._event_refresh_task is asyncio.current_task()
                if owns_slot:
                    self._event_refresh_task = None
                if (
                    owns_slot
                    and reschedule
                    and not self._stopping
                    and generation == self._generation
                ):
                    self._queue_event_refresh(reschedule)

        self._event_refresh_task = self._create_task(
            _runner(), "home_alarm debounced system health refresh"
        )

    def schedule_refresh(
        self,
        storage: Any,
        card_status: dict | None = None,
        *,
        provider_ids: Iterable[str] | None = None,
        force: bool = False,
    ) -> asyncio.Task | None:
        """Coalesce a non-blocking cache refresh owned by the integration."""
        requested_ids = None if provider_ids is None else tuple(
            str(value) for value in provider_ids if str(value)
        )
        if not self._on_hass_loop():
            self._run_on_hass_loop(
                self._schedule_refresh_on_loop,
                storage,
                card_status,
                requested_ids,
                force,
            )
            return None
        return self._schedule_refresh_on_loop(
            storage, card_status, requested_ids, force
        )

    def _schedule_refresh_on_loop(
        self,
        storage: Any,
        card_status: dict | None = None,
        provider_ids: Iterable[str] | None = None,
        force: bool = False,
    ) -> asyncio.Task | None:
        if self._stopping or storage is None:
            return None
        requested = None if provider_ids is None else {
            str(value) for value in provider_ids if str(value)
        }
        if self._refresh_task and not self._refresh_task.done():
            if requested is None:
                self._refresh_all_queued = True
                self._queued_provider_ids.clear()
            elif not self._refresh_all_queued:
                self._queued_provider_ids.update(requested)
            return self._refresh_task

        generation = self._generation

        async def _runner() -> None:
            current_ids = requested
            reschedule: set[str] = set()
            failed = False
            try:
                passes = 0
                while (
                    passes < HEALTH_MAX_DRAIN_PASSES
                    and not self._stopping
                    and generation == self._generation
                ):
                    await self.async_refresh(storage, card_status, provider_ids=current_ids)
                    passes += 1
                    if not self._refresh_all_queued and not self._queued_provider_ids:
                        break
                    if self._refresh_all_queued:
                        current_ids = None
                    else:
                        current_ids = set(self._queued_provider_ids)
                    self._refresh_all_queued = False
                    self._queued_provider_ids.clear()
                if not self._stopping and generation == self._generation:
                    if self._refresh_all_queued:
                        reschedule = {provider.health_id for provider in self.providers}
                    else:
                        reschedule = set(self._queued_provider_ids)
                    self._refresh_all_queued = False
                    self._queued_provider_ids.clear()
            except asyncio.CancelledError:
                raise
            except Exception:
                failed = True
                raise
            finally:
                owns_slot = self._refresh_task is asyncio.current_task()
                if owns_slot:
                    self._refresh_task = None
                if (
                    owns_slot
                    and reschedule
                    and not failed
                    and not self._stopping
                    and generation == self._generation
                ):
                    self._queue_event_refresh(reschedule)

        task = self._create_task(_runner(), "home_alarm system health refresh")
        if task is None:
            return None
        self._refresh_task = task
        return task

    @staticmethod
    def _normalize(provider: HealthProvider, raw: object, now: str) -> dict:
        if not isinstance(raw, dict):
            raise TypeError("health provider returned a non-object")
        result = copy.deepcopy(raw)
        result["health_id"] = str(result.get("health_id") or provider.health_id)
        result["category"] = result.get("category") if result.get("category") in CATEGORIES else provider.category
        result["state"] = result.get("state") if result.get("state") in STATES else "unknown"
        result["severity"] = SEVERITY_BY_STATE[result["state"]]
        result["relevant"] = bool(result.get("relevant", provider.core))
        result["enabled"] = bool(result.get("enabled", True))
        result["summary_key"] = str(result.get("summary_key") or "overview.registry.summary.unknown")
        result["summary_args"] = _dict(result.get("summary_args"))
        result["metrics"] = _list(result.get("metrics"))
        result["issues"] = _list(result.get("issues"))
        result["action"] = _dict(result.get("action"))
        result["last_updated"] = now
        return result

    async def _async_provider_result(
        self,
        provider: HealthProvider,
        context: HealthContext,
        now: str,
    ) -> dict:
        timeout = float(getattr(provider, "timeout_seconds", HEALTH_PROVIDER_TIMEOUT_SECONDS))
        timeout = max(0.05, timeout)
        callback = getattr(provider, "async_get_health", provider.get_health)
        if inspect.iscoroutinefunction(callback):
            raw = await asyncio.wait_for(callback(context), timeout=timeout)
        elif not getattr(provider, "run_in_executor", False):
            raw = provider.get_health(context)
        else:
            executor = getattr(self.hass, "async_add_executor_job", None)
            if callable(executor):
                pending = executor(provider.get_health, context)
            else:
                pending = asyncio.to_thread(provider.get_health, context)
            raw = await asyncio.wait_for(pending, timeout=timeout)
        if inspect.isawaitable(raw):
            raw = await asyncio.wait_for(raw, timeout=timeout)
        return self._normalize(provider, raw, now)

    @staticmethod
    def _issue_signature(issue: dict) -> str:
        safe = {
            "issue_id": issue.get("issue_id"),
            "source": issue.get("_evidence_source"),
            "title_args": _dict(issue.get("title_args")),
            "description_args": _dict(issue.get("description_args")),
            "target_id": _dict(issue.get("action")).get("target_id"),
        }
        return hashlib.sha256(
            json.dumps(safe, sort_keys=True, default=str).encode("utf-8")
        ).hexdigest()

    def _cancel_confirmation(self, provider_id: str) -> None:
        task = self._confirmation_tasks.pop(provider_id, None)
        if task and not task.done():
            task.cancel()

    def _schedule_confirmation(self, provider_id: str) -> None:
        if self._storage is None or self._stopping:
            return
        current = self._confirmation_tasks.get(provider_id)
        if current and not current.done():
            return

        generation = self._generation

        async def _runner() -> None:
            try:
                await asyncio.sleep(max(0.0, float(self.confirmation_seconds)))
                if not self._stopping and generation == self._generation:
                    self.schedule_refresh(self._storage, provider_ids={provider_id})
            finally:
                if self._confirmation_tasks.get(provider_id) is asyncio.current_task():
                    self._confirmation_tasks.pop(provider_id, None)

        self._confirmation_tasks[provider_id] = self._create_task(
            _runner(), f"home_alarm confirm health {provider_id}"
        )

    def _apply_observation_policy(
        self, provider: HealthProvider, result: dict, now: str
    ) -> dict:
        """Hide transient outages until matching evidence is confirmed."""
        provider_id = provider.health_id
        clock = getattr(self, "_monotonic_clock", None)
        loop_time = float(clock()) if callable(clock) else asyncio.get_running_loop().time()
        successful_at = self._last_successful_verification.get(provider_id)
        visible_issues: list[dict] = []
        seen: set[str] = set()
        pending = False

        for raw in _list(result.get("issues")):
            issue = copy.deepcopy(_dict(raw))
            issue_id = str(issue.get("issue_id") or "")
            if not issue_id:
                continue
            seen.add(issue_id)
            requires_confirmation = bool(issue.pop("_requires_confirmation", False))
            source = str(issue.pop("_evidence_source", "configuration") or "configuration")
            reason = issue_id.split(":", 1)[-1]
            if not requires_confirmation:
                evidence = self._confirmed_evidence.get(issue_id)
                if not evidence:
                    evidence = {
                        "reason": reason,
                        "provider": provider_id,
                        "source": source,
                        "first_observed_at": now,
                        "latest_observed_at": now,
                        "confirmation_count": 1,
                        "last_successful_verification_at": successful_at,
                    }
                    self._confirmed_evidence[issue_id] = evidence
                else:
                    evidence["latest_observed_at"] = now
                issue["evidence"] = copy.deepcopy(evidence)
                visible_issues.append(issue)
                continue

            signature = self._issue_signature(raw)
            confirmed = self._confirmed_evidence.get(issue_id)
            if confirmed and confirmed.get("signature") == signature:
                confirmed["latest_observed_at"] = now
                safe_evidence = {
                    key: value for key, value in confirmed.items() if key != "signature"
                }
                issue["evidence"] = safe_evidence
                visible_issues.append(issue)
                continue

            observation = self._pending_confirmations.get(issue_id)
            if not observation or observation.get("signature") != signature:
                observation = {
                    "issue_id": issue_id,
                    "provider": provider_id,
                    "source": source,
                    "reason": reason,
                    "signature": signature,
                    "first_observed_at": now,
                    "latest_observed_at": now,
                    "first_monotonic": loop_time,
                    "confirmation_count": 1,
                }
                self._pending_confirmations[issue_id] = observation
                pending = True
                self._schedule_confirmation(provider_id)
                continue

            observation["latest_observed_at"] = now
            if loop_time - float(observation.get("first_monotonic", loop_time)) < float(
                self.confirmation_seconds
            ):
                pending = True
                self._schedule_confirmation(provider_id)
                continue

            evidence = {
                "reason": reason,
                "provider": provider_id,
                "source": source,
                "first_observed_at": observation["first_observed_at"],
                "latest_observed_at": now,
                "confirmation_count": 2,
                "last_successful_verification_at": successful_at,
                "signature": signature,
            }
            self._confirmed_evidence[issue_id] = evidence
            self._pending_confirmations.pop(issue_id, None)
            issue["evidence"] = {
                key: value for key, value in evidence.items() if key != "signature"
            }
            visible_issues.append(issue)

        tracked_ids = {
            issue_id for issue_id, value in self._pending_confirmations.items()
            if value.get("provider") == provider_id
        } | {
            issue_id for issue_id, value in self._confirmed_evidence.items()
            if value.get("provider") == provider_id
        }
        for resolved_id in tracked_ids - seen:
            self._pending_confirmations.pop(resolved_id, None)
            self._confirmed_evidence.pop(resolved_id, None)
        if not any(
            value.get("provider") == provider_id
            for value in self._pending_confirmations.values()
        ):
            self._cancel_confirmation(provider_id)

        result["issues"] = visible_issues
        result["observation_status"] = (
            "pending_confirmation" if pending else ("observed" if visible_issues else "ready")
        )
        if not seen:
            successful_at = now
            self._last_successful_verification[provider_id] = now
        result["last_successful_verification_at"] = successful_at
        if pending and not visible_issues:
            result["reported_state"] = result["state"]
            result["state"] = "unknown"
            result["severity"] = SEVERITY_BY_STATE["unknown"]
        return result

    def _rebuild_watch_index(self, context: HealthContext) -> None:
        index: dict[str, set[str]] = {}
        for provider in self.providers:
            try:
                entity_ids = provider.watched_entity_ids(context)
            except Exception:  # noqa: BLE001 - watcher discovery must be isolated
                continue
            for entity_id in entity_ids:
                if entity_id:
                    index.setdefault(str(entity_id), set()).add(provider.health_id)
        self._watch_index = index

    @staticmethod
    def _stable_result(value: dict) -> dict:
        result = copy.deepcopy(value)
        for key in (
            "last_updated", "revision", "last_successful_verification_at",
            "stale_since", "verification_pending",
        ):
            result.pop(key, None)
        for issue in _list(result.get("issues")):
            evidence = _dict(_dict(issue).get("evidence"))
            for key in ("latest_observed_at", "last_successful_verification_at"):
                evidence.pop(key, None)
        return result

    async def async_refresh(
        self,
        storage: Any,
        card_status: dict | None = None,
        *,
        provider_ids: Iterable[str] | None = None,
    ) -> dict:
        now = _now_iso()
        if isinstance(card_status, dict):
            self.update_runtime_context(card_status)
        context = HealthContext(
            self.hass,
            storage,
            _dict(getattr(storage, "data", {})),
            copy.deepcopy(self._card_status),
            now,
        )
        self._rebuild_watch_index(context)
        selected = None if provider_ids is None else {str(value) for value in provider_ids}
        providers = [
            provider for provider in self.providers
            if selected is None or provider.health_id in selected
        ]
        tasks = {
            provider.health_id: asyncio.create_task(
                self._async_provider_result(provider, context, now)
            )
            for provider in providers
        }
        refreshed: dict[str, dict] = {}
        try:
            for provider in providers:
                try:
                    result = await tasks[provider.health_id]
                    self._provider_diagnostics.pop(provider.health_id, None)
                    result = self._apply_observation_policy(provider, result, now)
                except Exception as exc:  # noqa: BLE001 - provider isolation is intentional
                    failure_status = "timeout" if isinstance(exc, asyncio.TimeoutError) else "failed"
                    # Provider exception text can contain private integration data.
                    # Keep normal logs and exported diagnostics reason-coded only.
                    _LOGGER.warning(
                        "System health provider %s %s",
                        provider.health_id,
                        "timed out" if failure_status == "timeout" else "failed",
                    )
                    self._provider_diagnostics[provider.health_id] = {
                        "status": failure_status,
                        "updated_at": now,
                    }
                    result = copy.deepcopy(self._provider_results.get(provider.health_id))
                    if result is None:
                        result = self._normalize(provider, _result(
                            provider.health_id, provider.category, "unknown",
                            "overview.registry.summary.checkFailed", relevant=True,
                            issues=[], action={"panel": "system", "section": "system_health"},
                            icon="mdi:alert-circle-outline",
                        ), now)
                        result["observation_status"] = "unknown"
                    else:
                        result["observation_status"] = "stale"
                        result["verification_pending"] = True
                        result.setdefault("stale_since", now)
                refreshed[provider.health_id] = result
        finally:
            # A caller cancellation (including integration shutdown) otherwise
            # cancels only the provider currently being awaited. Cancel and
            # retrieve every sibling so optional health work cannot outlive its
            # registry or emit an unhandled late exception.
            for task in tasks.values():
                if not task.done():
                    task.cancel()
            if tasks:
                await asyncio.gather(*tasks.values(), return_exceptions=True)

        self._provider_results.update(refreshed)
        results = [
            copy.deepcopy(self._provider_results[provider.health_id])
            for provider in self.providers
            if provider.health_id in self._provider_results
        ]

        issue_map: dict[str, dict] = {}
        for provider in results:
            for issue in provider["issues"]:
                issue_id = str(_dict(issue).get("issue_id") or "")
                if not issue_id:
                    continue
                current = issue_map.get(issue_id)
                if current is None or SEVERITY_RANK.get(str(issue.get("severity")), 0) > SEVERITY_RANK.get(str(current.get("severity")), 0):
                    issue_map[issue_id] = copy.deepcopy(issue)
        issues = sorted(issue_map.values(), key=lambda item: (-SEVERITY_RANK.get(str(item.get("severity")), 0), str(item.get("issue_id"))))

        hidden = set(str(value) for value in _list(_dict(context.data.get("ui")).get("hidden_tabs")))
        normal = []
        for provider in results:
            panel = str(_dict(provider.get("action")).get("panel") or "")
            problem = provider["state"] in PROBLEM_STATES or bool(provider["issues"])
            visible = provider["relevant"] and provider["state"] not in {"disabled", "not_configured"}
            # Hidden tabs suppress healthy summaries consistently. ``core``
            # controls provider relevance/evaluation, not UI visibility; a
            # core provider can still point at a user-hideable tab such as
            # Users, Modes, Sensors, or SOS. Problems always remain visible.
            if panel in hidden and not problem:
                visible = False
            provider["visible"] = visible
            if visible:
                normal.append(provider)

        stable_providers = []
        for item in results:
            stable_item = self._stable_result(item)
            stable_providers.append(stable_item)
        stable = {"providers": stable_providers, "issues": issues}
        stable_text = json.dumps(stable, sort_keys=True, separators=(",", ":"), default=str)
        fingerprint = hashlib.sha256(stable_text.encode("utf-8")).hexdigest()
        changed_ids = []
        if fingerprint != self._fingerprint:
            old = {
                item.get("health_id"): self._stable_result(item)
                for item in _list(self._snapshot.get("all_providers"))
            }
            changed_ids = [
                item["health_id"] for item in results
                if old.get(item["health_id"]) != self._stable_result(item)
            ]
            self._revision += 1
            self._fingerprint = fingerprint
        for provider in results:
            provider["revision"] = self._revision
        snapshot = {
            "schema": HEALTH_SCHEMA,
            "revision": self._revision,
            "status": self._startup_state,
            "last_calculated": now,
            "providers": normal,
            "all_providers": results,
            "issues": issues,
            "categories": list(CATEGORIES),
        }
        self._snapshot = copy.deepcopy(snapshot)
        if changed_ids:
            bus = getattr(self.hass, "bus", None)
            fire = getattr(bus, "async_fire", None)
            if callable(fire):
                fire(HEALTH_EVENT, {"revision": self._revision, "changed_health_ids": changed_ids})
        return snapshot

    async def async_snapshot(self, storage: Any, card_status: dict | None = None) -> dict:
        """Force a complete refresh for explicit diagnostics and compatibility."""
        return await self.async_refresh(storage, card_status)

    def safe_diagnostics(self) -> dict:
        result = copy.deepcopy(self._snapshot)
        if self._provider_diagnostics:
            result["provider_diagnostics"] = copy.deepcopy(self._provider_diagnostics)
        return result

    async def async_shutdown(self) -> None:
        """Remove listeners and cancel every registry-owned task."""
        self._stopping = True
        self._generation += 1
        tasks = [
            self._periodic_refresh_task,
            self._refresh_task,
            self._event_refresh_task,
            *self._confirmation_tasks.values(),
        ]
        self._periodic_refresh_task = None
        self._refresh_task = None
        self._event_refresh_task = None
        self._confirmation_tasks.clear()
        self._pending_confirmations.clear()
        self._confirmed_evidence.clear()
        self._last_successful_verification.clear()
        self._watch_index.clear()
        self._event_provider_ids.clear()
        self._refresh_all_queued = False
        self._queued_provider_ids.clear()
        self._storage = None
        self._startup_state = "initializing"
        removers = self._listener_removers
        self._listener_removers = []
        for remover in removers:
            try:
                remover()
            except Exception:  # noqa: BLE001 - unload must finish safely
                _LOGGER.debug("Failed to remove a system health listener", exc_info=True)
        for task in tasks:
            if task and not task.done():
                task.cancel()
        for task in tasks:
            if not task:
                continue
            try:
                await task
            except asyncio.CancelledError:
                pass


def get_system_health_registry(hass: Any) -> SystemHealthRegistry:
    domain_data = getattr(hass, "data", {}).setdefault("home_alarm", {})
    registry = domain_data.get("system_health_registry")
    if not isinstance(registry, SystemHealthRegistry):
        registry = SystemHealthRegistry(hass)
        domain_data["system_health_registry"] = registry
    return registry


async def _async_home_assistant_system_health_info(hass: Any) -> dict[str, Any]:
    """Expose a small, privacy-safe summary to HA's System Health page."""
    domain_data = _dict(getattr(hass, "data", {}).get("home_alarm"))
    storage = domain_data.get("storage")
    if storage is None:
        return {
            "status": "not_loaded",
            "configuration_revision": 0,
            "health_checks": 0,
            "issues": 0,
        }

    snapshot = await get_system_health_registry(hass).async_snapshot(storage)
    providers = _list(snapshot.get("all_providers"))
    issues = _list(snapshot.get("issues"))
    critical = sum(
        1 for issue in issues
        if str(_dict(issue).get("severity") or "") == "critical"
    )
    protocol = domain_data.get("mobile_protocol_manager")
    reliable_commands = getattr(protocol, "_reliable_command_service", None)
    journal = (
        reliable_commands.safe_status()
        if reliable_commands is not None
        else {"status": "not_initialized"}
    )
    return {
        "status": "loaded",
        "configuration_revision": _int(snapshot.get("revision")),
        "health_checks": len(providers),
        "issues": len(issues),
        "critical_issues": critical,
        "reliable_command_journal": journal,
    }


def async_register(hass: Any, register: Any) -> None:
    """Register the integration's Home Assistant System Health provider."""
    register.async_register_info(_async_home_assistant_system_health_info)
