"""
RUBISE Home Alarm — Notification Engine

Architecture: EVENT → RULE → GROUP → DEVICE → PAYLOAD → SEND

Listens to HA bus events fired by the alarm entity and security subsystem,
resolves which devices to notify via a rule/group system, builds per-device
payloads respecting sound/vibration/priority settings, and delivers via the
HA `notify` domain. No automations required.
"""

from __future__ import annotations

from dataclasses import dataclass, field

from .alarm_side_effects import AlarmSideEffects

import asyncio
import copy
import hashlib
import json
import logging
import re
import unicodedata
import secrets
import time as time_module
from collections.abc import Mapping
from datetime import datetime, time, timedelta, timezone as datetime_timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from homeassistant.core import Context, HomeAssistant, Event
from homeassistant.helpers.event import async_track_state_change_event
from homeassistant.util.dt import utcnow, parse_datetime

from .const import DOMAIN, user_can
from .pin_checks import async_prime_pin
from .sos_event_privacy import with_private_facts
from .storage_transaction import storage_config_transaction
from .time_utils import parse_utc_timestamp
from .user_absence import (
    absence_skipped_target_ids,
    household_safeguard_enabled,
    no_access_target_codes,
    remember_absence_cover,
    target_owner,
    user_no_access_code,
)
from .notification_i18n import get_notification_action_label, get_notification_label
from .notification_history import (
    action_labels_from_payload,
    build_receipt_correlation,
    confirm_notification_receipt,
    confirm_notification_receipt_by_event,
    incident_recipient_ids,
    mark_notification_history_cleared_by_delivery,
    mark_notification_history_interaction,
    mark_notification_history_interaction_by_delivery,
    new_notification_delivery_id,
    notification_delivery_digest,
    normalize_notification_category,
    record_notification_receipt_diagnostic,
    record_notification_history,
    safe_failure_message,
    update_notification_history_receipt_request,
    update_notification_history,
)
from .notification_device_lifecycle import (
    LIFECYCLE_ACTIVE,
    exclude_notification_target,
    notification_target_id_is_valid,
    notification_target_is_active,
    notification_target_is_enabled,
    notification_target_inactive_reason,
    notification_target_is_tombstoned,
    normalize_notification_device_lifecycle,
)
from .notification_targets import (
    ADAPTER_REGISTRY,
    attach_rubise_native_envelope,
    TARGET_EVENT_OUTPUT,
    TARGET_HTML5_PUSH,
    TARGET_LEGACY_NOTIFY,
    TARGET_MOBILE_APP,
    TARGET_RUBISE_NATIVE_APP,
    is_rubise_native_app_id,
    TARGET_NOTIFY_ENTITY,
    build_native_resolve_payload,
    build_native_siren_silenced_payload,
    build_notification_envelope,
    ensure_target_schema,
    is_duress_notification,
    is_synthesized_rubise_app_target,
    normalize_target_type,
    replaced_companion_id,
    alarm_panel_target_ids,
    same_phone_target_ids,
    html5_notification_tag,
    notification_target_matches_rubise_transport,
    NotificationTransportOutcomeUnknown,
    ACTION_INPUT_METHODS,
    PUSH_FALLBACK_LEVELS,
    pin_input_for,
    resolve_action_input,
    native_final_behavior,
    resolve_alarm_presentation,
    validate_alarm_presentation,
    NotificationTransportRejected,
    notify_entity_state_is_targetable,
    reconcile_rubise_native_app_targets,
    rubise_native_transport_index,
    synthesize_rubise_native_app_targets,
    target_capabilities,
)
from .external_event_contract import custom_output_event_type_is_safe
from .open_sensors import UNRELIABLE_ENTITY_STATES, is_real_entity_state
from .sensor_states import (
    ACTIVE_SENSOR_STATES,
    INACTIVE_SENSOR_STATES,
    PRESENCE_ACTIVE_STATES,
    entity_alerts_allowed,
    sensor_alerts_allowed,
    sensor_event_alerts_allowed,
)
from .notification_subscriptions import (
    DIRECT_SUBSCRIPTION_KEYS,
    apply_subscriptions,
    device_subscription_rows,
    direct_event_opted_out,
    event_policy,
    mode_key_for,
    normalize_subscriptions,
    subscription_key_for,
)
from .notification_templates import (
    default_event_wording,
    render_notification_template_fields,
    resolve_notification_delivery_behavior,
)
from .secure_notification_actions import (
    SECURE_ACTION_PREFIX,
    SecureNotificationGrant,
    secure_action_registry,
)
from .runtime_deadline import await_started_operation

_LOGGER = logging.getLogger(__name__)


# ─────────────────────────────────────────────────────────────
# Device defaults
# ─────────────────────────────────────────────────────────────

_ALARM_ENTITY_ID = "alarm_control_panel.home_alarm"

DEFAULT_ESCALATION_SETTINGS: dict = {
    "enabled":          False,
    "interval_seconds": 30,    # repeat interval while alarm is triggered
    "max_repeats":      0,     # 0 = infinite until disarmed
    "mode_override":    None,  # None = use device notification_mode
}

# Android Companion channels for the quiet modes. On Android 8+ the Companion
# app creates a channel the first time it is named, taking `importance` and
# `vibrationPattern` from that first notification; afterwards only Android's
# channel settings (and lowering importance) change it. `push.sound` is
# iOS-only, so these channels are the only way to keep Android quiet.
#   silent  - importance "low": Android plays no sound for a low channel, and a
#             new Companion channel has vibration off.
#   vibrate - also "low", with a vibration pattern. Companion has no way to
#             create a channel that vibrates without a sound, and a channel
#             loud enough to vibrate on its own ("default" or higher) also
#             plays the default sound. "low" keeps it never louder than
#             Vibrate; some Android versions then show it without vibrating.
#             The person can raise the "rubise_vibrate" channel in Android
#             settings and set its sound to None to get vibration only.
# Neither can be guaranteed: a person or an older notification may already
# have created or changed these channels.
COMPANION_QUIET_CHANNELS: dict[str, dict] = {
    "silent": {"channel": "rubise_silent", "importance": "low"},
    "vibrate": {
        "channel": "rubise_vibrate",
        "importance": "low",
        "vibrationPattern": "0, 400, 200, 400",
    },
}

DEFAULT_DEVICE_SETTINGS: dict = {
    # A device that has not chosen a mode vibrates: never silent enough to
    # miss an alarm, never louder than a phone that was not asked.
    "notification_mode": "vibrate",   # silent | vibrate | sound
    "language":          "en",
    "ttl":               0,         # Android time-to-live (seconds)
    "channel":           "default", # Android notification channel
    # ── Legacy fields kept for backward-compat migration ──
    "priority":          "normal",
    "sound":             True,
    "vibration":         True,
    "silent":            False,
    "receipt_tracking":  "automatic",  # automatic | request | disabled
    "lock_screen_privacy": "full",  # full | hide_sensitive | generic | hide_names
}

NOTIFICATION_MODES: tuple[str, ...] = ("silent", "vibrate", "sound")
NOTIFICATION_DELIVERY_MODES: tuple[str, ...] = NOTIFICATION_MODES
SEVERITY_LEVELS: tuple[str, ...] = ("info", "warning", "critical", "emergency")
NOTIFICATION_PLATFORMS: tuple[str, ...] = ("android", "ios", "unknown")
NOTIFICATION_PLATFORM_OVERRIDES: tuple[str, ...] = ("auto", "android", "ios", "unknown")
COMPANION_USAGE_PROFILES: tuple[str, ...] = (
    "personal",
    "shared_alarm_interface",
    "notification_only",
)
SECURE_ACTION_CAPABILITIES: tuple[str, ...] = ("supported", "unsupported", "unknown")
SECURE_ACTION_POLICIES: tuple[str, ...] = (
    "inherit",
    "rubise_pin",
    "secure_device",
    "secure_device_with_pin_fallback",
    "no_additional_authorization",
    "unavailable",
)
COMPANION_CONFIGURABLE_SECURE_ACTION_POLICIES: tuple[str, ...] = (
    "inherit",
    "rubise_pin",
    "secure_device",
    "secure_device_with_pin_fallback",
)
COMPANION_PROTECTED_ACTIONS: tuple[str, ...] = (
    "disarm",
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
)
COMPANION_SECURITY_VERSION = 1
NOTIFICATION_RECEIPT_POLICIES: tuple[str, ...] = ("automatic", "request", "disabled")
DEFAULT_SEVERITY_MODES: dict[str, str] = {
    "info": "silent",
    "warning": "vibrate",
    "critical": "sound",
    "emergency": "sound",
}
NOTIFICATION_OVERRIDE_PROFILES: tuple[str, ...] = (
    "critical",
    "android_alarm_stream",
    "ios_critical",
)
ACTIONABLE_DISPLAY_MODES: tuple[str, ...] = (
    "compatibility",
    "replace_per_incident",
    "clear_then_replace",
)
DEFAULT_OVERRIDE_SEVERITIES: dict[str, bool] = {
    "info": False,
    "warning": False,
    "critical": False,
    "emergency": True,
}
DEFAULT_PLATFORM_OVERRIDE = "auto"
NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES: tuple[str, ...] = (
    "full",
    "hide_sensitive",
    "generic",
    "hide_names",
)
_PLATFORM_CONFIDENCE_LEVELS: tuple[str, ...] = ("high", "medium", "low")
_ANDROID_PLATFORM_HINTS: tuple[str, ...] = (
    "android", "pixel", "samsung", "galaxy", "oneplus", "xiaomi", "oppo", "motorola",
)
_IOS_PLATFORM_HINTS: tuple[str, ...] = ("ios", "iphone", "ipad", "apple")

_NOTIFY_SERVICE_RE = re.compile(r"^[A-Za-z0-9_]+$")

_ACTIONABLE_ACTION_PREFIX = "RUBISE_"
_ACTION_KIND_PREFIXES: dict[str, str] = {
    "alarm_disarm_pin": "RUBISE_ADP",
    "alarm_reminder_disarm_pin": "RUBISE_ARDP",
    "alarm_silence_pin": "RUBISE_ASP",
    "alarm_reminder_silence_pin": "RUBISE_ARSP",
    "alarm_false_alarm_pin": "RUBISE_AFP",
    "alarm_reminder_false_alarm_pin": "RUBISE_ARFP",
    "entry_delay_disarm_pin": "RUBISE_EDP",
    "sos_acknowledge": "RUBISE_SOS_ACK",
    "sos_acknowledge_pin": "RUBISE_SOS_AP",
    "sos_reminder_acknowledge": "RUBISE_SRACK",
    "sos_reminder_acknowledge_pin": "RUBISE_SRAP",
    "sos_clear_pin": "RUBISE_SOS_CP",
    "sos_clear_trusted": "RUBISE_SOS_CT",
    "sos_reminder_clear_pin": "RUBISE_SRCP",
    "sos_reminder_clear_trusted": "RUBISE_SRCT",
    "phone_departure_quick_arm_pin": "RUBISE_PDAQP",
    "phone_departure_quick_arm_trusted": "RUBISE_PDAQT",
    "smart_arm_confirm_pin": "RUBISE_SACP",
}
_ACTIONABLE_RESULT_EVENT = "notification_action_result"
_ACTIONABLE_EXPIRED_EVENT = "notification_action_expired"
_ACTIONABLE_NO_LONGER_APPLIES_EVENT = "notification_action_no_longer_applies"
_ACTION_RESULT_ACCEPTED_EVENTS: dict[str, str] = {
    "alarm_disarm_pin": "alarm_action_disarm_accepted",
    "alarm_reminder_disarm_pin": "alarm_action_disarm_accepted",
    # A false alarm is a disarm, so it reuses the disarm confirmation.
    "alarm_false_alarm_pin": "alarm_action_disarm_accepted",
    "alarm_reminder_false_alarm_pin": "alarm_action_disarm_accepted",
    "alarm_silence_pin": "alarm_action_silence_accepted",
    "alarm_reminder_silence_pin": "alarm_action_silence_accepted",
    "entry_delay_disarm_pin": "entry_delay_action_disarm_accepted",
    "sos_clear_pin": "sos_action_clear_accepted",
    "sos_clear_trusted": "sos_action_clear_accepted",
    "sos_reminder_clear_pin": "sos_action_clear_accepted",
    "sos_reminder_clear_trusted": "sos_action_clear_accepted",
    "sos_acknowledge": "sos_action_acknowledge_accepted",
    "sos_acknowledge_pin": "sos_action_acknowledge_accepted",
    "sos_reminder_acknowledge": "sos_action_acknowledge_accepted",
    "sos_reminder_acknowledge_pin": "sos_action_acknowledge_accepted",
    "phone_departure_quick_arm_pin": "phone_departure_arm_success",
    "phone_departure_quick_arm_trusted": "phone_departure_arm_success",
}
_ACTION_RESULT_REJECTED_EVENTS: dict[str, str] = {
    "alarm_disarm_pin": "alarm_action_disarm_rejected",
    "alarm_reminder_disarm_pin": "alarm_action_disarm_rejected",
    "alarm_false_alarm_pin": "alarm_action_disarm_rejected",
    "alarm_reminder_false_alarm_pin": "alarm_action_disarm_rejected",
    "alarm_silence_pin": "alarm_action_silence_rejected",
    "alarm_reminder_silence_pin": "alarm_action_silence_rejected",
    "entry_delay_disarm_pin": "entry_delay_action_disarm_rejected",
    "sos_clear_pin": "sos_action_clear_rejected",
    "sos_clear_trusted": "sos_action_clear_rejected",
    "sos_reminder_clear_pin": "sos_action_clear_rejected",
    "sos_reminder_clear_trusted": "sos_action_clear_rejected",
    "sos_acknowledge": "sos_action_acknowledge_rejected",
    "sos_acknowledge_pin": "sos_action_acknowledge_rejected",
    "sos_reminder_acknowledge": "sos_action_acknowledge_rejected",
    "sos_reminder_acknowledge_pin": "sos_action_acknowledge_rejected",
    "phone_departure_quick_arm_pin": "phone_departure_arm_blocked",
    "phone_departure_quick_arm_trusted": "phone_departure_arm_blocked",
}
# "Arm now" on a departure that could not arm. It is a Quick Arm action carried
# by the failed-departure notification; smart_arm_triggers issues these ids.
_DEPARTURE_ARM_OFFER_EVENT = "phone_departure_arm_failed"
_DEPARTURE_ARM_OFFER_PREFIX = "departure_offer_"


def _is_departure_arm_grant(grant) -> bool:
    """Whether this grant arms through the live Phone Departure checks."""
    return grant.event_type == "phone_departure_quick_arm_prompt" or (
        grant.event_type == _DEPARTURE_ARM_OFFER_EVENT
        and str(grant.metadata.get("episode_id") or "").startswith(_DEPARTURE_ARM_OFFER_PREFIX)
    )


# "Require confirmation" on a Smart Arm rule: a phone answers with Arm.
_SMART_ARM_CONFIRM_EVENT = "smart_arm_confirmation"
_SMART_ARM_CONFIRM_KIND = "smart_arm_confirm_pin"


def _smart_arm_confirmation_reason(hass, metadata: dict, target_action: str) -> str | None:
    """Why a Smart Arm question may no longer arm, or None when it still may."""
    manager = hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
    try:
        status = manager.confirmation_status(
            str(metadata.get("smart_arm_rule_id") or ""),
            str(metadata.get("smart_arm_confirmation_id") or ""),
            target_action=target_action,
        )
    except Exception:  # noqa: BLE001 - never arm on an unchecked question
        return "no_longer_applies"
    return None if status.get("ok") is True else "no_longer_applies"


# Incident actions offered with a triggered alarm, beside Disarm. Each needs
# the same authority as a disarm.
_ALARM_INCIDENT_ACTIONS = ("silence_siren", "false_alarm")
_ALARM_INCIDENT_PIN_KINDS = {
    "alarm_silence_pin": "silence_siren",
    "alarm_reminder_silence_pin": "silence_siren",
    "alarm_false_alarm_pin": "false_alarm",
    "alarm_reminder_false_alarm_pin": "false_alarm",
}
_PIN_PROTECTED_ACTION_KINDS = {
    *_ALARM_INCIDENT_PIN_KINDS,
    "alarm_disarm_pin",
    "alarm_reminder_disarm_pin",
    "entry_delay_disarm_pin",
    "sos_acknowledge_pin",
    "sos_reminder_acknowledge_pin",
    "sos_clear_pin",
    "sos_reminder_clear_pin",
    "phone_departure_quick_arm_pin",
    _SMART_ARM_CONFIRM_KIND,
}
_CALLBACK_BOUND_ACTION_KINDS = {
    "phone_departure_quick_arm_trusted",
    "sos_acknowledge",
    "sos_reminder_acknowledge",
    "sos_clear_trusted",
    "sos_reminder_clear_trusted",
}
# Actions that must always require the phone to be unlocked, whatever the
# device's notification-action policy says.
UNLOCK_REQUIRED_SEMANTICS = frozenset({"disarm", "sos_clear", "silence_siren", "false_alarm"})

_ACTION_NO_LONGER_REASONS = {
    "already_acknowledged",
    "already_disarmed",
    "already_used",
    "no_active_sos_incident",
    "no_longer_applies",
    "secure_action_state_changed",
    "stale_alarm_state",
    "stale_departure_episode",
    "stale_incident",
}


def normalize_notify_service_id(value: str | None) -> str:
    """Return the HA notify service id without the notify. prefix."""
    service = str(value or "").strip()
    if service.startswith("notify."):
        service = service.split(".", 1)[1]
    return service


def default_notify_device_record(
    service: str,
    *,
    name: str | None = None,
    enabled: bool = False,
    auto_discovered: bool = False,
    available: bool = False,
) -> dict:
    """Build the storage record for a notify-service notification target."""
    service_id = normalize_notify_service_id(service)
    target_type = TARGET_MOBILE_APP if service_id.startswith("mobile_app_") else TARGET_LEGACY_NOTIFY
    record = {
        "name":            name or service_id.replace("mobile_app_", "").replace("_", " ").title(),
        "enabled":         enabled,
        "lifecycle_state": LIFECYCLE_ACTIVE,
        "excluded_at":     None,
        "exclusion_reason": None,
        "target_type":     target_type,
        "service":         service_id,
        "source":          "auto_discovery" if auto_discovered else "manual",
        "auto_discovered": auto_discovered,
        "available":       available,
        "settings":        DEFAULT_DEVICE_SETTINGS.copy(),
        "escalation":      DEFAULT_ESCALATION_SETTINGS.copy(),
        "runtime":         {},
    }
    _ensure_device_settings_schema(record["settings"])
    _ensure_notification_runtime_schema(record)
    return record


def default_custom_event_device_record(
    event_type: str,
    *,
    name: str | None = None,
    enabled: bool = False,
    event_data: dict | None = None,
) -> dict:
    """Build the storage record for a custom-event notification target."""
    record = {
        "name":            name or event_type,
        "enabled":         enabled,
        "lifecycle_state": LIFECYCLE_ACTIVE,
        "excluded_at":     None,
        "exclusion_reason": None,
        "target_type":     TARGET_EVENT_OUTPUT,
        "source":          "manual",
        "auto_discovered": False,
        "available":       True,
        "event_type":      event_type,
        "event_data":      event_data or {},
        "settings":        DEFAULT_DEVICE_SETTINGS.copy(),
        "escalation":      DEFAULT_ESCALATION_SETTINGS.copy(),
        "runtime":         {},
    }
    _ensure_device_settings_schema(record["settings"])
    _ensure_notification_runtime_schema(record)
    return record


def normalize_notification_mode(value: str | None, fallback: str | None = "sound") -> str | None:
    mode = str(value or "").strip().lower()
    if mode == "critical":
        mode = "sound"
    if mode in NOTIFICATION_MODES:
        return mode
    if fallback is None:
        return None
    return fallback if fallback in NOTIFICATION_MODES else "sound"


def normalize_notification_severity(value: str | None, fallback: str = "warning") -> str:
    severity = str(value or "").strip().lower()
    if severity in SEVERITY_LEVELS:
        return severity
    return fallback


def normalize_notification_override_profile(
    value: str | None,
    fallback: str = "critical",
) -> str:
    profile = str(value or "").strip().lower()
    if profile in NOTIFICATION_OVERRIDE_PROFILES:
        return profile
    return fallback if fallback in NOTIFICATION_OVERRIDE_PROFILES else "critical"


def normalize_notification_platform(
    value: str | None,
    *,
    fallback: str = "unknown",
    allow_none: bool = False,
) -> str | None:

    platform = str(value or "").strip().lower()
    if platform in NOTIFICATION_PLATFORMS:
        return platform
    if allow_none:
        return None
    return fallback if fallback in NOTIFICATION_PLATFORMS else "unknown"


def normalize_notification_platform_override(
    value: str | None,
    *,
    fallback: str = DEFAULT_PLATFORM_OVERRIDE,
) -> str:
    override = str(value or "").strip().lower()
    if override in NOTIFICATION_PLATFORM_OVERRIDES:
        return override
    return fallback if fallback in NOTIFICATION_PLATFORM_OVERRIDES else DEFAULT_PLATFORM_OVERRIDE


def normalize_notification_receipt_policy(
    value: str | None,
    *,
    fallback: str = "automatic",
) -> str:
    if isinstance(value, bool):
        return "automatic" if value else "disabled"
    policy = str(value or "").strip().lower()
    if policy in NOTIFICATION_RECEIPT_POLICIES:
        return policy
    return fallback if fallback in NOTIFICATION_RECEIPT_POLICIES else "automatic"


def normalize_notification_lock_screen_privacy(
    value: str | None,
    *,
    fallback: str = "full",
) -> str:
    mode = str(value or "").strip().lower()
    if mode in NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES:
        return mode
    if mode:
        return "generic"
    return fallback if fallback in NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES else "full"


def default_severity_modes(settings: dict | None = None) -> dict[str, str]:
    settings = settings or {}
    """Values for severity entries the device has not set.

    Filled in from the device's usual mode and never louder than it: a Vibrate
    or Silent phone is not set to ring for Critical or Emergency alerts it
    never chose a mode for. Stored values are the phone's settings and are
    left as they are.
    """
    base_mode = normalize_notification_mode(
        settings.get("notification_mode") or settings.get("mode"),
        fallback="vibrate",
    ) or "vibrate"
    return {
        severity: min((mode, base_mode), key=lambda value: _MODE_LOUDNESS.get(value, 0))
        for severity, mode in DEFAULT_SEVERITY_MODES.items()
    } | {"warning": base_mode}


def default_override_severities() -> dict[str, bool]:
    return dict(DEFAULT_OVERRIDE_SEVERITIES)


def effective_override_severities(settings: dict | None = None) -> dict[str, bool]:
    values = (settings or {}).get("override_severities") if isinstance(settings, dict) else {}
    if not isinstance(values, dict):
        values = {}
    return {
        severity: (
            values[severity]
            if severity in values and isinstance(values[severity], bool)
            else default if severity not in values else False
        )
        for severity, default in DEFAULT_OVERRIDE_SEVERITIES.items()
    }


def _notification_service_suffix(service_id: str) -> str:
    service = normalize_notify_service_id(service_id)
    return service[len("mobile_app_"):] if service.startswith("mobile_app_") else service


def _normalize_platform_text(value) -> str:
    return re.sub(r"[^a-z0-9]+", " ", str(value or "").strip().lower()).strip()


def _compact_platform_text(value) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(value or "").strip().lower())


def _platform_tokens(value) -> set[str]:
    return {token for token in re.split(r"[^a-z0-9]+", str(value or "").strip().lower()) if token}


def _infer_platform_from_texts(
    texts,
    *,
    explicit_confidence: str = "high",
    brand_confidence: str = "medium",
) -> dict | None:
    normalized = [_normalize_platform_text(value) for value in texts if str(value or "").strip()]
    if not normalized:
        return None
    joined = " | ".join(normalized)
    explicit_ios = (" ios " in f" {joined} ") or (" iphone " in f" {joined} ") or (" ipad " in f" {joined} ")
    explicit_android = " android " in f" {joined} "
    if explicit_ios and not explicit_android:
        return {"platform": "ios", "confidence": explicit_confidence}
    if explicit_android and not explicit_ios:
        return {"platform": "android", "confidence": explicit_confidence}

    ios_hits = sum(1 for hint in _IOS_PLATFORM_HINTS if f" {hint} " in f" {joined} ")
    android_hits = sum(1 for hint in _ANDROID_PLATFORM_HINTS if f" {hint} " in f" {joined} ")
    if ios_hits and not android_hits:
        return {"platform": "ios", "confidence": brand_confidence}
    if android_hits and not ios_hits:
        return {"platform": "android", "confidence": brand_confidence}
    return None


def _service_name_platform_hint(service_id: str) -> dict:
    service = normalize_notify_service_id(service_id)
    suffix = _notification_service_suffix(service)
    match = _infer_platform_from_texts(
        [service, suffix, suffix.replace("_", " ")],
        explicit_confidence="medium",
        brand_confidence="medium",
    )
    if not match:
        return {
            "platform": "unknown",
            "source": "unknown",
            "confidence": "low",
            "details": {"service": service},
        }
    return {
        "platform": match["platform"],
        "source": "service_name",
        "confidence": match["confidence"],
        "details": {"service": service},
    }


def _notification_identity_match_score(service_id: str, texts) -> int:
    suffix = _notification_service_suffix(service_id)
    suffix_tokens = _platform_tokens(suffix)
    suffix_compact = _compact_platform_text(suffix)
    service_lower = normalize_notify_service_id(service_id).lower()
    best = 0
    for text in texts:
        value = str(text or "").strip().lower()
        if not value:
            continue
        compact = _compact_platform_text(value)
        if service_lower and service_lower in value:
            best = max(best, 8)
            continue
        if suffix and suffix in value:
            best = max(best, 7)
            continue
        if suffix_compact and suffix_compact in compact:
            best = max(best, 6)
            continue
        if suffix_tokens:
            overlap = len(_platform_tokens(value) & suffix_tokens)
            if overlap >= 2:
                best = max(best, 4 + min(overlap, 2))
            elif overlap == 1 and len(suffix_tokens) == 1:
                token = next(iter(suffix_tokens))
                if token not in {"mobile", "app"}:
                    best = max(best, 3)
    return best


def _device_registry_platform_hint(device_entry) -> dict | None:
    if device_entry is None:
        return None
    identifiers = []
    for pair in getattr(device_entry, "identifiers", set()) or set():
        if isinstance(pair, tuple):
            identifiers.extend(pair)
        else:
            identifiers.append(pair)
    info = _infer_platform_from_texts(
        [
            getattr(device_entry, "name_by_user", None),
            getattr(device_entry, "name", None),
            getattr(device_entry, "manufacturer", None),
            getattr(device_entry, "model", None),
            getattr(device_entry, "model_id", None),
            getattr(device_entry, "sw_version", None),
            getattr(device_entry, "hw_version", None),
            *identifiers,
        ],
        explicit_confidence="high",
        brand_confidence="medium",
    )
    if not info:
        return None
    return {
        "platform": info["platform"],
        "source": "mobile_app_device_info",
        "confidence": info["confidence"],
    }


def _entity_platform_hint(hass: HomeAssistant, entity_entries) -> dict | None:
    texts = []
    for entry in entity_entries:
        texts.extend([
            getattr(entry, "entity_id", None),
            getattr(entry, "unique_id", None),
            getattr(entry, "name", None),
            getattr(entry, "original_name", None),
        ])
        state = hass.states.get(entry.entity_id) if hasattr(hass, "states") else None
        if state:
            texts.extend([
                state.entity_id,
                state.attributes.get("friendly_name"),
                state.attributes.get("manufacturer"),
                state.attributes.get("model"),
                state.attributes.get("os"),
                state.attributes.get("os_version"),
                state.attributes.get("app_version"),
                state.attributes.get("device_name"),
            ])
    info = _infer_platform_from_texts(texts, explicit_confidence="high", brand_confidence="medium")
    if not info:
        return None
    return {
        "platform": info["platform"],
        "source": "mobile_app_entities",
        "confidence": info["confidence"],
    }


def detect_notification_device_platform(
    hass: HomeAssistant | None,
    device_record: dict,
    *,
    device_id: str | None = None,
) -> dict:
    service_id = normalize_notify_service_id((device_record or {}).get("service") or device_id)
    base = {
        "platform": "unknown",
        "source": "unknown",
        "confidence": "low",
        "details": {"service": service_id},
    }
    if not service_id:
        return base

    rubise_platform = str((device_record or {}).get("rubise_platform") or "").strip().lower()
    if rubise_platform in {"android", "ios"} and (
        (device_record or {}).get("target_type") == TARGET_RUBISE_NATIVE_APP
        or (device_record or {}).get("source") == "rubise_registration"
    ):
        return {
            "platform": rubise_platform,
            "source": "mobile_app_device_info",
            "confidence": "high",
            "details": {"service": service_id, "registration": "rubise"},
        }

    if hass is not None:
        try:
            from homeassistant.helpers import entity_registry as er
            from homeassistant.helpers import device_registry as dr

            entity_reg = er.async_get(hass)
            device_reg = dr.async_get(hass)
            matches: dict[str, dict] = {}
            for entry in entity_reg.entities.values():
                score = _notification_identity_match_score(
                    service_id,
                    [
                        getattr(entry, "entity_id", None),
                        getattr(entry, "unique_id", None),
                        getattr(entry, "name", None),
                        getattr(entry, "original_name", None),
                    ],
                )
                if score <= 0:
                    continue
                if getattr(entry, "platform", None) == "mobile_app":
                    score += 2
                bucket_key = entry.device_id or f"entity::{entry.entity_id}"
                bucket = matches.setdefault(bucket_key, {"score": score, "entries": [], "device_id": entry.device_id})
                bucket["score"] = max(bucket["score"], score)
                bucket["entries"].append(entry)

            if matches:
                best = max(matches.values(), key=lambda item: item["score"])
                device_entry = device_reg.async_get(best["device_id"]) if best.get("device_id") else None
                device_hint = _device_registry_platform_hint(device_entry)
                if device_hint:
                    return {
                        **device_hint,
                        "details": {
                            "service": service_id,
                            "matched_device_id": best.get("device_id"),
                            "matched_entities": len(best.get("entries", [])),
                        },
                    }
                entity_hint = _entity_platform_hint(hass, best.get("entries", []))
                if entity_hint:
                    return {
                        **entity_hint,
                        "details": {
                            "service": service_id,
                            "matched_device_id": best.get("device_id"),
                            "matched_entities": len(best.get("entries", [])),
                        },
                    }
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: notification platform detection registry lookup failed for %s: %s", service_id, exc)

    return _service_name_platform_hint(service_id)


def _ensure_notification_runtime_schema(dev: dict | None) -> dict:
    runtime = dev.get("runtime") if isinstance(dev, dict) and isinstance(dev.get("runtime"), dict) else {}
    if isinstance(dev, dict) and dev.get("runtime") is not runtime:
        dev["runtime"] = runtime
    runtime["detected_platform"] = normalize_notification_platform(
        runtime.get("detected_platform"),
        fallback="unknown",
    ) or "unknown"
    source = str(runtime.get("detected_platform_source") or "unknown").strip()
    if source not in {"manual", "mobile_app_device_info", "mobile_app_entities", "service_name", "unknown"}:
        source = "unknown"
    runtime["detected_platform_source"] = source
    confidence = str(runtime.get("detected_platform_confidence") or "low").strip().lower()
    if confidence not in _PLATFORM_CONFIDENCE_LEVELS:
        confidence = "low"
    runtime["detected_platform_confidence"] = confidence
    runtime.setdefault("detected_platform_updated_at", None)
    return runtime


def refresh_notification_device_platform(
    hass: HomeAssistant | None,
    device_id: str,
    dev: dict,
) -> bool:
    if not isinstance(dev, dict):
        return False
    runtime = _ensure_notification_runtime_schema(dev)
    detection = detect_notification_device_platform(hass, dev, device_id=device_id)
    detected_platform = normalize_notification_platform(detection.get("platform"), fallback="unknown") or "unknown"
    detected_source = str(detection.get("source") or "unknown").strip() or "unknown"
    detected_confidence = str(detection.get("confidence") or "low").strip().lower()
    if detected_confidence not in _PLATFORM_CONFIDENCE_LEVELS:
        detected_confidence = "low"
    detected_details = detection.get("details") if isinstance(detection.get("details"), dict) else {}
    changed = False
    if runtime.get("detected_platform") != detected_platform:
        runtime["detected_platform"] = detected_platform
        changed = True
    if runtime.get("detected_platform_source") != detected_source:
        runtime["detected_platform_source"] = detected_source
        changed = True
    if runtime.get("detected_platform_confidence") != detected_confidence:
        runtime["detected_platform_confidence"] = detected_confidence
        changed = True
    if detected_details and runtime.get("detected_platform_details") != detected_details:
        runtime["detected_platform_details"] = detected_details
        changed = True
    security = companion_device_security(device_id, dev)
    matched_device_id = str(detected_details.get("matched_device_id") or "").strip()
    if matched_device_id and security.get("ha_device_id") != matched_device_id:
        security["ha_device_id"] = matched_device_id
        security["assignment_revision"] = _companion_assignment_revision(device_id, security)
        changed = True
    capability = companion_secure_action_capability(device_id, dev)

    if runtime.get("secure_action_capability") != capability:
        runtime["secure_action_capability"] = capability
        changed = True
    if (
        security.get("restore_reconciliation_required") is True
        and matched_device_id
        and capability == "supported"
    ):
        security["restore_reconciliation_required"] = False
        security["restore_reconciled_at"] = utcnow().isoformat(timespec="seconds")
        changed = True
    if changed:
        runtime["detected_platform_updated_at"] = utcnow().isoformat(timespec="seconds")
    return changed


def resolve_notification_device_platform(device_record: dict | None) -> dict:
    device = device_record if isinstance(device_record, dict) else {}
    settings = _ensure_device_settings_schema(device.get("settings") if isinstance(device.get("settings"), dict) else {})
    runtime = _ensure_notification_runtime_schema(device)
    platform_override = normalize_notification_platform_override(
        settings.get("platform_override"),
        fallback=DEFAULT_PLATFORM_OVERRIDE,
    )
    detected_platform = normalize_notification_platform(runtime.get("detected_platform"), fallback="unknown") or "unknown"
    detected_source = str(runtime.get("detected_platform_source") or "unknown").strip() or "unknown"
    detected_confidence = str(runtime.get("detected_platform_confidence") or "low").strip().lower()
    if detected_confidence not in _PLATFORM_CONFIDENCE_LEVELS:
        detected_confidence = "low"

    if platform_override in {"android", "ios", "unknown"}:
        return {
            "platform_override": platform_override,
            "detected_platform": detected_platform,
            "detected_platform_source": detected_source,
            "detected_platform_confidence": detected_confidence,
            "effective_platform": platform_override,
            "platform_source": "manual",
            "platform_confidence": "high",
        }

    effective_platform = detected_platform if detected_platform in {"android", "ios"} else "unknown"
    return {
        "platform_override": platform_override,
        "detected_platform": detected_platform,
        "detected_platform_source": detected_source,
        "detected_platform_confidence": detected_confidence,
        "effective_platform": effective_platform,
        "platform_source": detected_source if effective_platform != "unknown" else "unknown",
        "platform_confidence": detected_confidence if effective_platform != "unknown" else "low",
    }


def _legacy_mode_from_settings(settings: dict) -> str:
    if settings.get("silent"):
        return "silent"
    if not settings.get("vibration", True):
        return "vibrate"
    return "sound"


def _ensure_device_settings_schema(settings: dict | None) -> dict:
    if not isinstance(settings, dict):
        settings = {}
    settings.setdefault("language", "en")
    settings.setdefault("ttl", 0)
    settings.setdefault("channel", "default")
    settings.setdefault("priority", "normal")
    settings.setdefault("sound", True)
    settings.setdefault("vibration", True)
    settings.setdefault("silent", False)
    settings["notification_mode"] = normalize_notification_mode(
        settings.get("notification_mode"),
        fallback=_legacy_mode_from_settings(settings),
    ) or _legacy_mode_from_settings(settings)
    severity_modes = settings.get("severity_modes")
    if not isinstance(severity_modes, dict):
        severity_modes = {}
        settings["severity_modes"] = severity_modes
    defaults = default_severity_modes(settings)
    for severity, mode in defaults.items():
        severity_modes[severity] = normalize_notification_mode(
            severity_modes.get(severity),
            fallback=mode,
        ) or mode
    event_modes = settings.get("event_modes")
    settings["event_modes"] = {
        str(key): mode
        for key, value in (event_modes.items() if isinstance(event_modes, dict) else ())
        if (mode := normalize_notification_mode(value, fallback=None))
    }
    allow_override = settings.get("allow_volume_override", False)
    settings["allow_volume_override"] = (
        allow_override if isinstance(allow_override, bool) else False
    )
    settings["override_profile"] = normalize_notification_override_profile(
        settings.get("override_profile"),
        fallback="critical",
    )
    settings["override_severities"] = effective_override_severities(settings)
    settings["platform_override"] = normalize_notification_platform_override(
        settings.get("platform_override"),
        fallback=DEFAULT_PLATFORM_OVERRIDE,
    )
    settings["receipt_tracking"] = normalize_notification_receipt_policy(
        settings.get("receipt_tracking"),
        fallback="automatic",
    )
    if "alarm_presentation" in settings:
        try:
            settings["alarm_presentation"] = validate_alarm_presentation(settings["alarm_presentation"])
        except ValueError:
            settings.pop("alarm_presentation", None)
    if "action_input" in settings and settings["action_input"] not in ACTION_INPUT_METHODS:
        settings.pop("action_input", None)
    if not isinstance(settings.get("skip_own_actions", False), bool):
        settings.pop("skip_own_actions", None)
    if "push_fallback" in settings and settings["push_fallback"] not in PUSH_FALLBACK_LEVELS:
        settings.pop("push_fallback", None)
    if "subscriptions" in settings:
        # Only real choices are kept; a cleared (None) choice means default.
        subscriptions = normalize_subscriptions(settings["subscriptions"])
        if subscriptions:
            settings["subscriptions"] = subscriptions
        else:
            settings.pop("subscriptions", None)
    settings["lock_screen_privacy"] = normalize_notification_lock_screen_privacy(
        settings.get("lock_screen_privacy"),
        fallback="full",
    )
    return settings


def ensure_notification_device_record(device_id: str, dev: dict) -> bool:
    """Backfill additive notification-target metadata.

    Returns True when the record was changed.
    """
    changed = False

    def _setdefault(key: str, value):
        nonlocal changed
        if key not in dev:
            dev[key] = value
            changed = True

    if ensure_target_schema(device_id, dev):
        changed = True
    if normalize_notification_device_lifecycle(dev):
        changed = True
    target_type = normalize_target_type(
        dev.get("target_type"),
        device_id=device_id,
        service=str(dev.get("service") or ""),
    )

    if target_type == TARGET_EVENT_OUTPUT:
        _setdefault("source", "manual")
        _setdefault("auto_discovered", False)
        _setdefault("available", True)
        _setdefault("event_type", dev.get("event_type") or device_id.replace("event_", "", 1))
        _setdefault("event_data", {})
    else:
        service = normalize_notify_service_id(dev.get("service") or device_id)
        if dev.get("service") != service:
            dev["service"] = service
            changed = True
        _setdefault("source", "auto_discovery" if service.startswith("mobile_app_") else "manual")
        _setdefault("auto_discovered", bool(service.startswith("mobile_app_")))
        _setdefault("available", False)

    _setdefault("name", device_id.replace("mobile_app_", "").replace("_", " ").title())
    _setdefault("enabled", False)
    _setdefault("settings", DEFAULT_DEVICE_SETTINGS.copy())
    _setdefault("escalation", DEFAULT_ESCALATION_SETTINGS.copy())
    _setdefault("runtime", {})
    before_settings = copy.deepcopy(dev.get("settings")) if isinstance(dev.get("settings"), dict) else dev.get("settings")
    settings = _ensure_device_settings_schema(dev.get("settings"))
    if dev.get("settings") is not settings:
        dev["settings"] = settings
        changed = True
    elif before_settings != settings:
        changed = True
    before_runtime = copy.deepcopy(dev.get("runtime")) if isinstance(dev.get("runtime"), dict) else dev.get("runtime")
    runtime = _ensure_notification_runtime_schema(dev)
    if dev.get("runtime") is not runtime:
        dev["runtime"] = runtime
        changed = True
    elif before_runtime != runtime:
        changed = True
    before_security = copy.deepcopy(dev.get("companion_security")) if isinstance(dev.get("companion_security"), dict) else dev.get("companion_security")
    security = companion_device_security(device_id, dev)
    if before_security != security:
        changed = True
    return changed


def _companion_assignment_revision(device_id: str, security: dict) -> str:
    material = {
        "device_id": str(device_id or ""),
        "assigned_user_id": str(security.get("assigned_user_id") or ""),
        "usage_profile": str(security.get("usage_profile") or "notification_only"),
        "secure_action_enabled": security.get("secure_action_enabled") is True,
        "default_policy": str(security.get("default_policy") or "inherit"),
        "pin_fallback": security.get("pin_fallback") is True,
        "action_overrides": security.get("action_overrides") or {},
    }
    encoded = json.dumps(material, sort_keys=True, separators=(",", ":")).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()[:24]


def companion_device_security(device_id: str, device: dict, *, mutate: bool = True) -> dict:
    """Normalize durable Companion assignment/security configuration."""
    target = device if isinstance(device, dict) else {}
    value = target.get("companion_security")
    stored_version = value.get("version") if isinstance(value, dict) else None
    if stored_version not in {None, COMPANION_SECURITY_VERSION}:
        try:
            stored_version = int(stored_version)
        except (TypeError, ValueError):
            stored_version = stored_version
        if stored_version != COMPANION_SECURITY_VERSION:
            raise ValueError("unsupported_companion_security_version")
    security = value if isinstance(value, dict) and mutate else copy.deepcopy(value) if isinstance(value, dict) else {}
    security["version"] = COMPANION_SECURITY_VERSION
    security["assigned_user_id"] = str(security.get("assigned_user_id") or "").strip()
    profile = str(security.get("usage_profile") or "notification_only").strip()
    security["usage_profile"] = profile if profile in COMPANION_USAGE_PROFILES else "notification_only"
    security["secure_action_enabled"] = security.get("secure_action_enabled") is True
    default_policy = str(security.get("default_policy") or "inherit").strip()
    security["default_policy"] = (
        default_policy
        if default_policy in COMPANION_CONFIGURABLE_SECURE_ACTION_POLICIES
        else "inherit"
    )
    security["pin_fallback"] = security.get("pin_fallback") is True
    overrides = security.get("action_overrides")
    overrides = overrides if isinstance(overrides, dict) else {}
    security["action_overrides"] = {
        str(action)[:80]: str(policy)
        for action, policy in overrides.items()
        if str(action).strip() in COMPANION_PROTECTED_ACTIONS
        and str(policy) in COMPANION_CONFIGURABLE_SECURE_ACTION_POLICIES
    }
    rubise_authority = (
        str(target.get("target_type") or "") == "rubise_native_app"
        or str(target.get("source") or "") == "rubise_registration"
        or bool(str(target.get("rubise_mobile_device_id") or "").strip())
        or str(device_id).startswith("rubise_app_")
    )
    if rubise_authority:
        profile = security["usage_profile"]
        if profile == "personal":
            security["secure_action_enabled"] = True
            security["default_policy"] = "secure_device"
        elif profile == "shared_alarm_interface":
            security["secure_action_enabled"] = False
            security["default_policy"] = "rubise_pin"
        else:
            security["secure_action_enabled"] = False
            security["default_policy"] = "inherit"
        security["pin_fallback"] = False
        security["action_overrides"] = {}
    security["ha_device_id"] = str(security.get("ha_device_id") or "").strip()
    security["ha_user_id"] = str(security.get("ha_user_id") or "").strip()
    security.setdefault("assigned_at", None)
    security.setdefault("updated_at", None)
    security.setdefault("last_secure_approval_at", None)
    security.setdefault("last_secure_approval_result", None)
    security["restore_reconciliation_required"] = security.get("restore_reconciliation_required") is True
    security.setdefault("restore_reconciled_at", None)
    if "setup_readiness" not in security:
        security["setup_readiness"] = None
    security.setdefault("secure_setup_verified_at", None)
    security["assignment_revision"] = _companion_assignment_revision(device_id, security)
    if mutate and target.get("companion_security") is not security:
        target["companion_security"] = security
    return security


def companion_secure_action_capability(device_id: str, device: dict) -> str:
    """Return evidence-based authenticated-action capability.

    A successful setup stamps ``runtime.supports_authenticated_actions``. That
    stamp is the source of truth until the next setup. Live registry misses
    (``service_name`` / ``unknown``) must not drop a configured Pixel 9 out of
    secure mode.
    """
    if not _is_mobile_app_target(device_id, device):
        return "unsupported"
    runtime = device.get("runtime") if isinstance(device.get("runtime"), dict) else {}
    if runtime.get("supports_authenticated_actions") is True:
        return "supported"
    platform = resolve_notification_device_platform(device).get("effective_platform")
    source = str(runtime.get("detected_platform_source") or "unknown")
    registry_confirmed = source in {"mobile_app_device_info", "mobile_app_entities"}
    service_inferred = source == "service_name" and platform in {"android", "ios"}
    if platform in {"android", "ios"} and (registry_confirmed or service_inferred):
        return "supported"
    return "unknown"


def companion_secure_transport_unavailable(device_id: str, device: dict) -> bool:
    """True when a protected action cannot be delivered on this target."""
    if not notification_target_is_active(device) or not notification_target_is_enabled(device):
        return True
    if not isinstance(device, dict) or device.get("available") is not True:
        return True
    return companion_secure_action_capability(device_id, device) == "unsupported"


def companion_device_source_aliases(device_id: str, device: dict) -> set[str]:
    aliases = set(_notification_device_receipt_aliases(device_id, device))
    runtime = device.get("runtime") if isinstance(device.get("runtime"), dict) else {}
    details = runtime.get("detected_platform_details") if isinstance(runtime.get("detected_platform_details"), dict) else {}
    security = companion_device_security(device_id, device)
    for value in (
        device_id,
        device.get("service"),
        device.get("mobile_app_device_id"),
        device.get("mobile_app_webhook_id"),
        details.get("matched_device_id"),
        security.get("ha_device_id"),
    ):
        if str(value or "").strip():
            aliases.add(str(value).strip())
    expanded = set()
    for alias in aliases:
        value = str(alias or "").strip().lower()
        if value:
            expanded.add(value)
            expanded.add(normalize_notify_service_id(value).lower())
    return expanded


def companion_device_readiness(
    storage,
    device_id: str,
    device: dict,
    *,
    live: bool = False,
) -> dict:
    """Return setup-frozen readiness, or a live recompute when asked.

    Readiness is a setup snapshot. Catalog and card status reuse the last
    saved result until the next setup. The setup Check button and post-save
    verify pass ``live=True``.
    """
    security = companion_device_security(device_id, device)
    if not live:
        stored = security.get("setup_readiness")
        if isinstance(stored, dict) and "ready" in stored and "checks" in stored:
            return copy.deepcopy(stored)
    user = storage.find_user_by_id(security.get("assigned_user_id")) if security.get("assigned_user_id") else None
    access = storage.evaluate_user_access_window(user) if user else {"allowed": False, "reason": "device_unassigned"}
    capability = companion_secure_action_capability(device_id, device)
    checks = {
        "target_active": notification_target_is_active(device),
        "target_enabled": notification_target_is_enabled(device),
        "target_available": device.get("available") is True,
        "user_assigned": user is not None,
        "user_access": access.get("allowed") is True,
        "personal_profile": security.get("usage_profile") == "personal",
        "secure_action_enabled": security.get("secure_action_enabled") is True,
        "capability_supported": capability == "supported",
        "restore_reconciled": security.get("restore_reconciliation_required") is not True,
    }
    reason = next((key for key, passed in checks.items() if not passed), "ready")
    return {
        "ready": all(checks.values()),
        "reason": reason,
        "capability": capability,
        "checks": checks,
        "assigned_user_id": security.get("assigned_user_id") or "",
        "usage_profile": security.get("usage_profile"),
        "pin_fallback_ready": bool(user and user.get("pin_hash")),
        "capabilities": {
            "supports_actionable_notifications": True,
            "supports_authenticated_actions": capability,
            "supports_inline_reply": capability != "unsupported",
            "supports_receipt_confirmation": bool(
                (device.get("runtime") or {}).get("receipt_capability")
            ),
            "platform": str(resolve_notification_device_platform(device).get("effective_platform") or "unknown"),
        },
    }


def stamp_companion_secure_setup(
    storage,
    device_id: str,
    device: dict,
    *,
    enabled: bool,
) -> dict:
    """Record setup-time secure-action evidence. Runtime must not re-derive it."""
    runtime = _ensure_notification_runtime_schema(device)
    security = companion_device_security(device_id, device)
    if enabled:
        runtime["supports_authenticated_actions"] = True
        readiness = companion_device_readiness(storage, device_id, device, live=True)
        security["setup_readiness"] = copy.deepcopy(readiness)
        security["secure_setup_verified_at"] = utcnow().isoformat(timespec="seconds")
    else:
        runtime.pop("supports_authenticated_actions", None)
        security["setup_readiness"] = None
        security["secure_setup_verified_at"] = None
    companion_device_security(device_id, device)
    return companion_device_readiness(storage, device_id, device, live=True)


def _native_role_controls_paused(storage, device: dict) -> bool:
    record = storage.data.get("mobile_app", {}).get("devices", {}).get(device.get("rubise_mobile_device_id"), {})
    request = record.get("role_request") if isinstance(record, dict) else None
    return isinstance(request, dict) and request.get("status") == "pending_approval"


def resolve_companion_action_policy(storage, device_id: str, device: dict, action: str) -> dict:
    actionable = _actionable_config(storage)
    security = companion_device_security(device_id, device)
    rubise_authority = (
        str(device.get("target_type") or "") == "rubise_native_app"
        or str(device.get("source") or "") == "rubise_registration"
        or bool(str(device.get("rubise_mobile_device_id") or "").strip())
        or str(device_id).startswith("rubise_app_")
    )
    if rubise_authority:
        profile = security.get("usage_profile")
        policy = (
            "secure_device" if profile == "personal" else
            "rubise_pin" if profile == "shared_alarm_interface" else
            "unavailable"
        )
        fallback = False
        source = "usage_profile"
        if policy == "secure_device" and resolve_action_input(device) != "device_unlock":
            policy, source = "owner_credential", "action_input"
        elif policy == "secure_device" and (
            device.get("rubise_device_secure") is False
            or security.get("secure_action_enabled") is not True
        ):
            policy, source = "owner_credential", "device_not_secure"
    else:
        # Silence and false alarm follow whatever the admin set for Disarm.
        override_key = "disarm" if action in _ALARM_INCIDENT_ACTIONS else action
        action_policy = str((security.get("action_overrides") or {}).get(override_key) or "inherit")
        device_policy = str(security.get("default_policy") or "inherit")
        system_policy = str(actionable.get("default_protected_action_policy") or "rubise_pin")
        policy = next(
            (candidate for candidate in (action_policy, device_policy, system_policy, "rubise_pin") if candidate != "inherit"),
            "rubise_pin",
        )
        fallback = policy == "secure_device_with_pin_fallback" or (
            policy == "secure_device" and security.get("pin_fallback") is True
        )
        if security.get("usage_profile") != "personal" and policy.startswith("secure_device") and not fallback:
            policy = "unavailable"
        source = "action" if action_policy != "inherit" else "device" if device_policy != "inherit" else "system"
    readiness = companion_device_readiness(storage, device_id, device)
    if _native_role_controls_paused(storage, device):
        policy, fallback, source = "unavailable", False, "role_change_pending"
    return {
        "policy": policy,
        "source": source,
        "fallback": fallback,
        "readiness": readiness,
    }


def is_valid_notify_service_id(service: str) -> bool:
    return bool(service and _NOTIFY_SERVICE_RE.fullmatch(service))

# Default rule mapping — used as fallback when storage rules are missing/empty
_DEFAULT_RULES: dict = {
    "alarm_triggered": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
    "alarm_still_triggered_reminder": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
    "entry_delay_started": {"enabled": True,  "target": {"groups": ["all"], "devices": []}},
    "alarm_armed":     {"enabled": False, "target": {"groups": [],      "devices": []}},
    "alarm_disarmed":  {"enabled": False, "target": {"groups": [],      "devices": []}},
    "failed_pin":      {"enabled": False, "target": {"groups": [],      "devices": []}},
    "locked_out":      {"enabled": False, "target": {"groups": [],      "devices": []}},
    "sensor_anomaly":  {"enabled": True,  "target": {"groups": ["security_admin"], "devices": []}},
    "sos_triggered":   {"enabled": False, "target": {"groups": [],      "devices": []}},
    "armed_with_open_sensors": {"enabled": True, "target": {"groups": ["all"], "devices": []}},
}

# Event types that force a notification mode regardless of device settings.
# Template delivery behavior is now the source of truth for alarm/SOS/sensor
# event severity. Keep this map empty for compatibility with older callers that
# still pass an explicit mode_override.
_EVENT_MODE_OVERRIDES: dict[str, str] = {}
# There is deliberately no server-side minimum mode: each phone's own choice
# for an event (including Silent) wins over household or admin policy. Policy
# can only get an alert past the phone's Silent and Do Not Disturb, at the
# phone's own level (see _through_silence_override).

_ALARM_REMINDER_EVENTS: set[str] = {
    "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable",
    "reminder_alarm_active",
    "alarm_still_active",
}

_ACTIONABLE_ALARM_REPLACEMENT_EVENTS: set[str] = {
    "alarm_triggered",
    "entry_delay_started",
    *_ALARM_REMINDER_EVENTS,
}

# Incident notifications whose delivery must not wait for the persistence
# lock. Runtime/history writes can hold it for seconds on a busy system; the
# action records they would wait to persist are already live in memory.
_TIME_CRITICAL_ACTION_EVENTS: set[str] = {
    *_ACTIONABLE_ALARM_REPLACEMENT_EVENTS,
    "alarm_escalation",
    "sos_triggered",
    "sos_escalation",
    "duress_escalation",
}
_ACTIONABLE_SOS_REPLACEMENT_EVENTS: set[str] = {
    "sos_triggered",
}

_DEFAULT_MODE_EVENTS: set[str] = {
    "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable",
    "reminder_alarm_active",
    "alarm_still_active",
}

_SOS_REMINDER_EVENTS: set[str] = {
    "sos_still_active_reminder",
    "sos_still_active_reminder_actionable",
}

_ALARM_LIFECYCLE_RANKS: dict[str, int] = {
    "entry_delay": 10,
    "entry_delay_started": 10,
    "entry_delay_started_actionable": 10,
    "alarm_triggered": 100,
    "alarm_triggered_actionable": 100,
    "alarm_still_triggered_reminder": 110,
    "alarm_still_triggered_reminder_actionable": 110,
    "reminder_alarm_active": 110,
    "alarm_still_active": 110,
    "alarm_escalation": 120,
}

_RULE_EVENT_ALIASES: dict[str, tuple[str, ...]] = {
    # Sensor health follows the Sensor anomaly rule unless it has its own.
    "sensor_offline": ("sensor_offline", "sensor_anomaly"),
    "sensor_battery_low": ("sensor_battery_low", "sensor_anomaly"),
    "sensor_tamper": ("sensor_tamper", "sensor_anomaly"),
    "alarm_still_triggered_reminder": (
        "alarm_still_triggered_reminder",
        "reminder_alarm_active",
        "alarm_triggered",
    ),
    "alarm_still_triggered_reminder_actionable": (
        "alarm_still_triggered_reminder",
        "reminder_alarm_active",
        "alarm_triggered",
    ),
    "reminder_alarm_active": (
        "alarm_still_triggered_reminder",
        "reminder_alarm_active",
        "alarm_triggered",
    ),
    "alarm_still_active": (
        "alarm_still_triggered_reminder",
        "reminder_alarm_active",
        "alarm_triggered",
    ),
}


_SENSOR_HEALTH_NOTIFICATION_EVENTS: dict[str, str] = {
    "offline": "sensor_offline",
    "silent": "sensor_offline",
    "battery_low": "sensor_battery_low",
    "tamper": "sensor_tamper",
}


def _notification_rule_candidates(event_type: str, context: dict | None = None) -> tuple[str, ...]:
    ctx = context if isinstance(context, dict) else {}
    if event_type == "alarm_triggered" and ctx.get("is_reminder"):
        return _RULE_EVENT_ALIASES["alarm_still_triggered_reminder"]
    return _RULE_EVENT_ALIASES.get(event_type, (event_type,))


# ─────────────────────────────────────────────────────────────
# Notification message catalogs live in notification_i18n.py.
# ─────────────────────────────────────────────────────────────
# ─────────────────────────────────────────────────────────────
# Payload builder (per-device, no shared mutation)
# ─────────────────────────────────────────────────────────────

def _resolve_default_mode(settings: dict) -> str:
    """Return the device default notification mode, honoring legacy fields."""
    mode = normalize_notification_mode(
        settings.get("notification_mode") or settings.get("mode"),
        fallback=None,
    )
    if mode:
        return mode
    if settings.get("silent"):
        return "silent"
    if not settings.get("vibration", True):
        return "vibrate"
    return "vibrate"


def resolve_effective_notification_mode(device_settings: dict, ctx: dict | None = None) -> str:
    """Resolve the requested delivery mode for a device and notification context.

    The stored severity_modes are the phone's own settings: a mode stored for
    the severity overrides the device default notification mode. Entries are
    only ever filled in from the default mode (see default_severity_modes), so
    a filled-in entry is never louder than it. When severity is absent, or the
    device does not define a valid mode for that severity, the device default
    mode is used. Legacy/invalid values fall back conservatively to vibrate.
    """
    settings = device_settings if isinstance(device_settings, dict) else {}
    severity = normalize_notification_severity((ctx or {}).get("severity"), fallback="")
    if severity in SEVERITY_LEVELS:
        severity_modes = settings.get("severity_modes")
        if isinstance(severity_modes, dict):
            mode = normalize_notification_mode(severity_modes.get(severity), fallback=None)
            if mode:
                return mode
    return normalize_notification_mode(_resolve_default_mode(settings), fallback="vibrate") or "vibrate"


def resolve_notification_delivery_policy(
    device_settings: dict,
    ctx: dict | None = None,
    *,
    resolved_mode: str | None = None,
    device: dict | None = None,
) -> dict:
    """Return the final delivery policy for a device and notification context.

    Severity-specific device settings decide the requested delivery mode.
    Volume/device override is a second, explicit opt-in layer that only applies
    when the effective mode resolves to ``sound`` for a selected severity.
    """
    settings = _ensure_device_settings_schema(device_settings if isinstance(device_settings, dict) else {})
    severity = normalize_notification_severity((ctx or {}).get("severity"), fallback="")
    mode = normalize_notification_mode(resolved_mode, fallback=None)
    if not mode:
        mode = resolve_effective_notification_mode(settings, ctx)
    override_severities = effective_override_severities(settings)
    requested_override = (
        bool(settings.get("allow_volume_override"))
        and severity in SEVERITY_LEVELS
        and bool(override_severities.get(severity))
        and mode == "sound"
    )
    requested_profile = normalize_notification_override_profile(
        settings.get("override_profile"),
        fallback="critical",
    )
    platform_resolution = resolve_notification_device_platform(
        {**(device or {}), "settings": settings}
    )
    platform = platform_resolution["effective_platform"]
    applied_override_profile = (
        _resolve_override_profile_for_platform(requested_profile, platform)
        if requested_override
        else None
    )
    override_warning = None
    if requested_override and applied_override_profile is None:
        override_warning = (
            "Critical override requested but no platform-specific payload could be selected. "
            "Choose Android alarm stream or iOS critical alert explicitly."
        )
    return {
        "severity": severity or None,
        "mode": mode,
        "override": bool(applied_override_profile),
        "override_requested": requested_override,
        "override_profile": requested_profile,
        "applied_override_profile": applied_override_profile,
        "platform": platform,
        "platform_override": platform_resolution["platform_override"],
        "detected_platform": platform_resolution["detected_platform"],
        "detected_platform_source": platform_resolution["detected_platform_source"],
        "detected_platform_confidence": platform_resolution["detected_platform_confidence"],
        "effective_platform": platform_resolution["effective_platform"],
        "platform_source": platform_resolution["platform_source"],
        "platform_confidence": platform_resolution["platform_confidence"],
        "warning": override_warning,
    }


def _resolve_effective_mode(
    settings: dict,
    *,
    event_type: str,
    context: dict | None = None,
    mode_override: str | None = None,
) -> str:
    if mode_override is not None:
        # A forced mode (an escalation step, a silent duress alert) may make
        # this alert quieter, never louder than the phone's own choice.
        forced = normalize_notification_mode(mode_override, fallback="sound") or "sound"
        own = _resolve_effective_mode(settings, event_type=event_type, context=context)
        return _quieter_mode(forced, own)

    if event_type == "alarm_triggered" and (context or {}).get("is_reminder"):
        return (
            _chosen_event_mode(settings, event_type, context)
            or normalize_notification_mode(_resolve_default_mode(settings), fallback="vibrate")
            or "vibrate"
        )

    forced_mode = _EVENT_MODE_OVERRIDES.get(event_type)
    if forced_mode:
        return forced_mode

    if event_type in _DEFAULT_MODE_EVENTS:
        return (
            _chosen_event_mode(settings, event_type, context)
            or normalize_notification_mode(_resolve_default_mode(settings), fallback="vibrate")
            or "vibrate"
        )

    mode = resolve_event_type_mode(settings, event_type, context)
    if mode is None:
        mode = resolve_effective_notification_mode(settings, context)
    if is_duress_notification(event_type, context):
        # A per-type choice may quiet duress but never make it louder than
        # the mode it would have had without that choice.
        return _quieter_mode(mode, resolve_effective_notification_mode(settings, context))
    return mode


_MODE_LOUDNESS = {"silent": 0, "vibrate": 1, "sound": 2}


def _quieter_mode(first: str, second: str) -> str:
    return min((first, second), key=lambda mode: _MODE_LOUDNESS.get(mode, 0))


def _louder_mode(first: str, second: str) -> str:
    return max((first, second), key=lambda mode: _MODE_LOUDNESS.get(mode, 0))


def _urgency_routed(event_type: str, key: str | None) -> bool:
    """SOS, duress and admin Sensor Alert rules keep urgency-based routing."""
    if key in DIRECT_SUBSCRIPTION_KEYS:
        return False
    event = str(event_type or "")
    return key == "sensor_alert" or event.startswith("sos_") or "duress" in event


def _chosen_event_mode(settings: dict, event_type: str, context: dict | None = None) -> str | None:
    """The mode this phone chose for the notification's type, if any."""
    key = mode_key_for(event_type, context)
    event_modes = settings.get("event_modes") if isinstance(settings, dict) else None
    if key is None or not isinstance(event_modes, dict):
        return None
    return normalize_notification_mode(event_modes.get(key), fallback=None)


def resolve_event_type_mode(settings: dict, event_type: str, context: dict | None = None) -> str | None:
    """The phone's mode for this notification type, or None for urgency routing.

    A mode chosen for the type always wins. Otherwise ordinary types (alarm,
    entry delay, arming, sensors, access, departure results, and action
    confirmations) follow the phone's default mode, so a phone set to Vibrate
    does not ring for an alarm because of an urgency table it never chose.
    SOS/duress and Sensor Alert rules return None.
    """
    key = mode_key_for(event_type, context)
    if key is None:
        return None
    chosen = _chosen_event_mode(settings, event_type, context)
    if chosen:
        return chosen
    if _urgency_routed(event_type, key):
        return None
    return normalize_notification_mode(_resolve_default_mode(settings), fallback="vibrate") or "vibrate"


def _device_platform(device: dict | None) -> str:
    return resolve_notification_device_platform(device).get("effective_platform", "unknown")


def _resolve_override_profile_for_platform(profile: str, platform: str) -> str | None:
    normalized = normalize_notification_override_profile(profile, fallback="critical")
    if normalized == "critical":
        if platform == "android":
            return "android_alarm_stream"
        if platform == "ios":
            return "ios_critical"
        return None
    if normalized == "android_alarm_stream":
        return normalized
    if normalized == "ios_critical":
        return normalized
    return None


def build_notification_data_for_mode(
    mode: str,
    device: dict,
    ctx: dict | None = None,
    *,
    override: bool = False,
    override_profile: str = "critical",
) -> dict:
    """Return the HA mobile_app/custom notify payload data for the chosen mode.

    This is intentionally conservative: RUBISE chooses a delivery mode, but
    Android channels, OS permissions, and companion-app behavior may still
    influence the final user-visible sound/vibration result.
    """
    settings = _ensure_device_settings_schema({**DEFAULT_DEVICE_SETTINGS, **((device or {}).get("settings", {}) or {})})
    platform = _device_platform(device)
    severity = normalize_notification_severity((ctx or {}).get("severity"), fallback="")
    mode = normalize_notification_mode(mode, fallback=_resolve_default_mode(settings)) or "vibrate"
    applied_override_profile = (
        normalize_notification_override_profile(override_profile, fallback="critical")
        if override and mode == "sound" and override_profile
        else None
    )

    data: dict = {
        "ttl": settings.get("ttl", 0),
        "channel": settings.get("channel", "default"),
    }

    if mode == "silent":
        data["priority"] = "normal"
        data["push"] = {"sound": "none"}
        # The Android Companion app ignores push.sound: a notification sounds
        # and vibrates as its channel does, and the "default" channel makes
        # noise. See COMPANION_QUIET_CHANNELS. Sent for an unknown platform
        # too; iOS ignores these keys.
        data.update(COMPANION_QUIET_CHANNELS["silent"])
        if platform == "ios":
            data["push"]["interruption-level"] = "passive"
        elif platform == "android":
            data.setdefault("android", {}).setdefault("notification", {})["default_vibrate_timings"] = False
    elif mode == "vibrate":
        data["priority"] = "high"
        data["push"] = {"sound": "none"}
        data.update(COMPANION_QUIET_CHANNELS["vibrate"])
        if platform == "ios":
            data["push"]["interruption-level"] = "active"
    else:
        if applied_override_profile == "android_alarm_stream":
            data["ttl"] = 0
            data["priority"] = "high"
            data["channel"] = "alarm_stream"
        elif applied_override_profile == "ios_critical":
            data["priority"] = "high"
            # Only reached for a phone set to Sound whose admin allowed the
            # volume override. The volume stays explicit: what iOS plays when
            # it is missing is not documented, and an alarm must not go quiet.
            data["push"] = {
                "sound": {
                    "name": "default",
                    "critical": 1,
                    "volume": 1.0,
                }
            }
        else:
            if override and platform == "unknown":
                _LOGGER.debug(
                    "home_alarm: critical override requested but platform unknown; "
                    "sending conservative sound notification"
                )
            data["priority"] = "high"
            data["push"] = {"sound": "default"}
            if platform == "ios" and severity in {"critical", "emergency"}:
                data["push"]["interruption-level"] = "time-sensitive"

    return data


def build_mobile_app_notify_payload(
    title: str,
    message: str,
    ctx: dict | None,
    device: dict,
    policy: dict,
) -> dict:
    """Return the final Home Assistant notify service payload.

    Shape intentionally matches the working HA automation/service call:
    {"title": ..., "message": ..., "data": {...}}
    """
    settings = _ensure_device_settings_schema(
        {**DEFAULT_DEVICE_SETTINGS, **((device or {}).get("settings", {}) or {})}
    )
    return {
        "title": title,
        "message": message,
        "data": build_notification_data_for_mode(
            policy.get("mode") or resolve_effective_notification_mode(settings, ctx),
            {**(device or {}), "settings": settings},
            ctx,
            override=bool(policy.get("override")),
            override_profile=policy.get("applied_override_profile") or policy.get("override_profile", "critical"),
        ),
    }


def _build_payload(
    title: str,
    message: str,
    settings: dict,
    *,
    mode: str | None = None,
    policy: dict | None = None,
    device: dict | None = None,
    context: dict | None = None,
) -> dict:
    delivery_policy = policy or resolve_notification_delivery_policy(settings, context, resolved_mode=mode)
    return build_mobile_app_notify_payload(
        title,
        message,
        context,
        {**(device or {}), "settings": settings},
        delivery_policy,
    )


def _template_event_for_delivery(
    storage_data: dict | None,
    event_type: str,
    context: dict | None,
    *,
    device_id: str | None = None,
    device: dict | None = None,
) -> str:
    notif = storage_data.get("notifications", {}) if isinstance(storage_data, dict) else {}
    actionable = notif.get("actionable") if isinstance(notif.get("actionable"), dict) else {}
    ctx = context if isinstance(context, dict) else {}
    is_reminder = bool(ctx.get("is_reminder"))

    reminder_allows_actions = (notif.get("reminder") if isinstance(notif.get("reminder"), dict) else {}).get("actionable_reminder") is not False
    if event_type in _ALARM_REMINDER_EVENTS:
        alarm = (actionable.get("alarm") if isinstance(actionable.get("alarm"), dict) else {})
        if (
            actionable.get("enabled")
            and reminder_allows_actions
            and alarm.get("enabled")
            and alarm.get("show_actions_on_reminders", True)
            and (device is None or not device_id or _is_mobile_app_target(device_id, device))
        ):
            return "alarm_still_triggered_reminder_actionable"
        return "alarm_still_triggered_reminder"
    if not actionable.get("enabled"):
        if is_reminder and event_type == "alarm_triggered":
            return "alarm_still_triggered_reminder"
        if is_reminder and event_type == "sos_triggered":
            profile = str(ctx.get("profile") or "").strip().lower()
            return "duress_still_active_reminder" if profile == "duress" else "sos_still_active_reminder"
        return event_type
    if device is not None and device_id and not _is_mobile_app_target(device_id, device):
        if is_reminder and event_type == "alarm_triggered":
            return "alarm_still_triggered_reminder"
        if is_reminder and event_type == "sos_triggered":
            profile = str(ctx.get("profile") or "").strip().lower()
            return "duress_still_active_reminder" if profile == "duress" else "sos_still_active_reminder"
        return event_type
    if event_type == "alarm_triggered":
        alarm = actionable.get("alarm") if isinstance(actionable.get("alarm"), dict) else {}
        if is_reminder:
            return (
                "alarm_still_triggered_reminder_actionable"
                if reminder_allows_actions and alarm.get("enabled") and alarm.get("show_actions_on_reminders", True)
                else "alarm_still_triggered_reminder"
            )
        return "alarm_triggered_actionable" if alarm.get("enabled") else event_type
    if event_type == "entry_delay_started":
        entry_delay = actionable.get("entry_delay") if isinstance(actionable.get("entry_delay"), dict) else {}
        return "entry_delay_started_actionable" if entry_delay.get("enabled") else event_type
    if event_type == "sos_triggered":
        sos = actionable.get("sos") if isinstance(actionable.get("sos"), dict) else {}
        profile = str(ctx.get("profile") or "").strip().lower()
        if is_reminder:
            if not reminder_allows_actions or not sos.get("enabled") or not sos.get("show_actions_on_reminders", True):
                return "duress_still_active_reminder" if profile == "duress" else "sos_still_active_reminder"
            return (
                "duress_still_active_reminder_actionable"
                if profile == "duress"
                else "sos_still_active_reminder_actionable"
            )
        if not sos.get("enabled"):
            return event_type
        if profile == "duress":
            return "duress_incident_created_actionable"
        return "sos_incident_created_actionable"
    return event_type


def _prepare_notification_delivery(
    device_id: str,
    dev: dict,
    event_type: str,
    context: dict | None,
    *,
    mode_override: str | None = None,
    hass: HomeAssistant | None = None,
    storage_data: dict | None = None,
) -> dict:
    """Resolve all per-device delivery details before sending."""
    ensure_notification_device_record(device_id, dev)
    detection_changed = refresh_notification_device_platform(hass, device_id, dev) if hass is not None else False
    settings = _ensure_device_settings_schema({**DEFAULT_DEVICE_SETTINGS, **dev.get("settings", {})})
    language = (context or {}).get("notification_template_language") or settings.get("language", "en")
    template_override = (context or {}).get("notification_template_override")
    template_event_type = _template_event_for_delivery(
        storage_data or {},
        event_type,
        context,
        device_id=device_id,
        device=dev,
    )
    delivery_behavior = resolve_notification_delivery_behavior(
        storage_data or {},
        template_event_type,
        language,
        context or {},
        runtime_override=template_override if isinstance(template_override, dict) else None,
        device_id=device_id,
    )
    delivery_context = dict(context or {})
    if hass is not None:
        timezone_name = str(
            getattr(getattr(hass, "config", None), "time_zone", None) or "UTC"
        )
        try:
            local_now = datetime.now(ZoneInfo(timezone_name))
        except ZoneInfoNotFoundError:
            timezone_name = "UTC"
            local_now = datetime.now(ZoneInfo("UTC"))
        clock_format = str(
            ((storage_data or {}).get("ui") or {}).get("clock_format") or "auto"
        ).lower()
        delivery_context.setdefault("time_zone", timezone_name)
        delivery_context.setdefault("clock_format", clock_format)
        delivery_context.setdefault("date", local_now.strftime("%Y-%m-%d"))
        delivery_context.setdefault(
            "time",
            local_now.strftime("%I:%M %p").lstrip("0")
            if clock_format == "12h"
            else local_now.strftime("%H:%M"),
        )
    if mode_override is None:
        if delivery_behavior.get("behavior") == "device_default":
            delivery_context.pop("severity", None)
        elif delivery_behavior.get("severity"):
            delivery_context["severity"] = delivery_behavior["severity"]
        delivery_context["notification_delivery_behavior"] = delivery_behavior.get("behavior")
        delivery_context["notification_delivery_source"] = (
            delivery_behavior.get("resolution_source") or delivery_behavior.get("source")
        )
    effective_mode = _resolve_effective_mode(
        settings,
        event_type=template_event_type,
        context=delivery_context,
        mode_override=mode_override,
    )
    duress = is_duress_notification(event_type, delivery_context)
    if duress and not _duress_origin(storage_data, delivery_context)[0]:
        # The device in the attacker's presence is unknown, so none may buzz.
        effective_mode = "silent"
    if (
        not duress
        and mode_override is None
        and template_event_type in _SOS_REMINDER_EVENTS
        and normalize_target_type(dev.get("target_type"), device_id=device_id, service=str(dev.get("service") or ""))
        == TARGET_RUBISE_NATIVE_APP
        and _chosen_event_mode(settings, template_event_type, delivery_context) is None
    ):
        # The phone follows its usual mode and Home Assistant its urgency
        # table. Both use the louder, so neither makes an SOS quieter.
        effective_mode = _louder_mode(
            effective_mode,
            normalize_notification_mode(_resolve_default_mode(settings), fallback="vibrate") or "vibrate",
        )
    device_with_settings = {**dev, "settings": settings}
    delivery_policy = resolve_notification_delivery_policy(
        settings,
        delivery_context,
        resolved_mode=effective_mode,
        device=device_with_settings,
    )
    if duress:
        delivery_policy = {
            **delivery_policy, "override": False, "override_requested": False,
            "applied_override_profile": None, "warning": None,
        }
    rendered_template = render_notification_template_fields(
        storage_data or {},
        template_event_type,
        language,
        delivery_context,
        runtime_override=template_override if isinstance(template_override, dict) else None,
        device_id=device_id,
    )
    title = rendered_template.get("rendered", {}).get("title") or "RUBISE Home Alarm"
    message = rendered_template.get("rendered", {}).get("message") or "Alarm notification"
    subtitle = rendered_template.get("rendered", {}).get("subtitle")
    template_fallback = rendered_template.get("fallback", {})
    # Existing Sensor Alert rules and explicit notification tests already pass
    # fully-composed message text through context. Preserve that behavior unless
    # a valid custom template was used for the relevant field.
    owner_change_notice = (context or {}).get("source") == "device_alert_admin_change"
    if (context or {}).get("notification_title") and (owner_change_notice or template_fallback.get("title") != "custom"):
        title = str((context or {}).get("notification_title"))
    if (context or {}).get("notification_message") and (owner_change_notice or template_fallback.get("message") != "custom"):
        message = str((context or {}).get("notification_message"))
    wording = default_event_wording(language, event_type, delivery_context)
    if wording.get("title") and (wording.get("forced") or template_fallback.get("title") != "custom"):
        title = wording["title"]
    if wording.get("message") and (wording.get("forced") or template_fallback.get("message") != "custom"):
        message = wording["message"]
    if (context or {}).get("force_notification_test"):
        title = str((context or {}).get("notification_title") or "RUBISE Home Alarm test")
        message = str((context or {}).get("notification_message") or "This is only a test. Notifications from RUBISE reach this device.")
    payload = _build_payload(
        title,
        message,
        settings,
        mode=effective_mode,
        policy=delivery_policy,
        device=dev,
        context=delivery_context,
    )
    if duress and payload.get("data", {}).get("channel") == "alarm_stream":
        payload["data"]["channel"] = "default"
    if subtitle:
        payload.setdefault("data", {})["subtitle"] = subtitle
    target_type = dev.get("target_type")
    service_id = None
    service_name = None
    if normalize_target_type(target_type) != TARGET_EVENT_OUTPUT:
        service_id = normalize_notify_service_id(dev.get("service") or device_id)
        service_name = f"notify.{service_id}"
    return {
        "device_id": device_id,
        "template_event_type": template_event_type,
        "device": dev,
        "settings": settings,
        "effective_mode": effective_mode,
        # The mode the phone chose for this notification's type, if any; a
        # device alarm alert style may not make the alert louder than it.
        "chosen_type_mode": _chosen_event_mode(settings, template_event_type, delivery_context),
        # An escalation's forced mode caps the alarm alert style the same way.
        "forced_mode": normalize_notification_mode(mode_override, fallback=None) if mode_override else None,
        "policy": delivery_policy,
        "delivery_behavior": delivery_behavior,
        "delivery_context": delivery_context,
        "title": title,
        "message": message,
        "subtitle": subtitle,
        "template": rendered_template,
        "payload": payload,
        "payload_preview": copy.deepcopy(payload),
        "service_id": service_id,
        "service": service_name,
        "target_type": target_type,
        "detection_changed": detection_changed,
    }


# ─────────────────────────────────────────────────────────────
# Device discovery
# ─────────────────────────────────────────────────────────────

_HTML5_RUNTIME_STORE = "notification_target_runtime"
_HTML5_RUNTIME_WORKFLOW = "html5_recovery_workflow"
_HTML5_RECONCILE_DELAY_SECONDS = 0.75

def _notification_runtime_store(hass: HomeAssistant) -> dict:
    """Return runtime-only notification target health state."""
    return hass.data.setdefault(DOMAIN, {}).setdefault(_HTML5_RUNTIME_STORE, {})


def _html5_workflow_store(hass: HomeAssistant) -> dict:
    """Return runtime-only HTML5 recovery workflow state."""
    return hass.data.setdefault(DOMAIN, {}).setdefault(_HTML5_RUNTIME_WORKFLOW, {})


def notification_target_runtime_payload(hass: HomeAssistant) -> dict:
    """Return the privacy-safe runtime target health payload."""
    payload = copy.deepcopy(_notification_runtime_store(hass))
    for record in payload.values():
        if isinstance(record, dict):
            record.pop("config_entry_id", None)
    return payload


def _html5_config_entry_ids(hass: HomeAssistant) -> set[str]:
    """Return configured HTML5 entry IDs without exposing them to the panel."""
    try:
        return {
            str(entry.entry_id)
            for entry in hass.config_entries.async_entries("html5")
            if getattr(entry, "entry_id", None)
        }
    except Exception:
        return set()


def _is_html5_subscription_expired_error(exc: Exception) -> bool:
    """Recognize the bounded set of expired HTML5 channel failures HA emits."""
    parts = [type(exc).__name__, str(exc)]
    parts.extend(str(value) for value in getattr(exc, "args", ()) if value is not None)
    text = " ".join(parts).strip().lower().replace("-", "_")
    normalized = re.sub(r"\s+", "_", text)
    explicit_markers = {
        "channel_expired",
        "subscription_expired",
        "expired_subscription",
        "notification_channel_expired",
        "push_subscription_expired",
    }
    return any(marker in normalized for marker in explicit_markers) or (
        ("410" in normalized or "gone" in normalized)
        and any(word in normalized for word in ("html5", "subscription", "channel", "push"))
    )


def _html5_failure_snapshot(dev: dict) -> dict:
    """Return safe historical failure metadata kept with target configuration."""
    return {
        "last_delivery_failure": str(dev.get("last_delivery_failure") or ""),
        "last_delivery_failure_at": str(dev.get("last_delivery_failure_at") or ""),
        "last_delivery_failure_reason": str(dev.get("last_delivery_failure_reason") or ""),
    }


def _notify_entity_target_type(hass: HomeAssistant, entry) -> str:
    """Classify a notify entity from registry ownership, never from its name."""
    platform = str(getattr(entry, "platform", "") or "").lower()
    config_entry_domain = ""
    config_entry_id = getattr(entry, "config_entry_id", None)
    if config_entry_id:
        try:
            config_entry = hass.config_entries.async_get_entry(config_entry_id)
            config_entry_domain = str(getattr(config_entry, "domain", "") or "").lower()
        except Exception:
            config_entry_domain = ""
    return TARGET_HTML5_PUSH if "html5" in {platform, config_entry_domain} else TARGET_NOTIFY_ENTITY


def _notify_entity_availability(
    hass: HomeAssistant,
    entity_id: str,
    target_type: str = TARGET_NOTIFY_ENTITY,
) -> tuple[bool, str]:
    """Return availability plus a stable, user-facing diagnostic reason."""
    service_available = hass.services.has_service("notify", "send_message")
    if target_type == TARGET_HTML5_PUSH:
        service_available = service_available or hass.services.has_service("html5", "send_message")
    if not service_available:
        return False, "send_service_missing"
    state = hass.states.get(entity_id)
    if state is None:
        return False, "entity_missing"
    if not notify_entity_state_is_targetable(state):
        return False, "entity_unavailable"
    return True, "available"


def _notify_entity_available(hass: HomeAssistant, entity_id: str) -> bool:
    """Compatibility wrapper for callers that only need a boolean."""
    return _notify_entity_availability(hass, entity_id)[0]


def _notification_entity_registry(hass: HomeAssistant) -> dict[str, object]:
    """Return all notify registry entries, including disabled registrations."""
    entries: dict[str, object] = {}
    try:
        from homeassistant.helpers import entity_registry as er
        registry = er.async_get(hass)
        for entry in registry.entities.values():
            entity_id = str(getattr(entry, "entity_id", "") or "")
            if entity_id.startswith("notify."):
                entries[entity_id] = entry
    except Exception as exc:
        _LOGGER.debug("home_alarm: notify entity registry unavailable: %s", exc)
    return entries


def _registry_entry_is_html5(hass: HomeAssistant, entry) -> bool:
    """Return whether an entity-registry row belongs to the HTML5 integration."""
    platform = str(getattr(entry, "platform", "") or "").strip().lower()
    if platform == "html5":
        return True
    config_entry_id = str(getattr(entry, "config_entry_id", "") or "").strip()
    if not config_entry_id:
        return False
    try:
        config_entry = hass.config_entries.async_get_entry(config_entry_id)
    except Exception:
        return False
    return str(getattr(config_entry, "domain", "") or "").strip().lower() == "html5"


def _html5_event_entity_targets(hass: HomeAssistant, entity_id: str) -> tuple[bool, list[str]]:
    """Validate an HTML5 event entity and return safe receipt target aliases.

    HTML5 event entities intentionally omit the legacy callback ``target``
    attribute.  The event and notify entities are attached to the same Home
    Assistant device, so registry ownership is the authoritative association.
    """
    try:
        from homeassistant.helpers import entity_registry as er

        registry = er.async_get(hass)
        event_entry = registry.async_get(entity_id)
        if (
            event_entry is None
            or not entity_id.startswith("event.")
            or not _registry_entry_is_html5(hass, event_entry)
        ):
            return False, []

        aliases: list[str] = [entity_id]
        device_id = str(getattr(event_entry, "device_id", "") or "").strip()
        for value in (

            getattr(event_entry, "name", None),
            getattr(event_entry, "original_name", None),
        ):
            if str(value or "").strip():
                aliases.append(str(value).strip())

        for candidate in registry.entities.values():
            candidate_id = str(getattr(candidate, "entity_id", "") or "").strip()
            if not candidate_id.startswith("notify."):
                continue
            # A config entry owns every registered browser, so matching only
            # the config entry would associate one callback with every HTML5
            # target. The shared HA device is the per-browser identity.
            same_owner = (
                bool(device_id)
                and str(getattr(candidate, "device_id", "") or "") == device_id
                and _registry_entry_is_html5(hass, candidate)
            )
            if not same_owner:
                continue
            aliases.append(candidate_id)
            for value in (
                getattr(candidate, "name", None),
                getattr(candidate, "original_name", None),
            ):
                if str(value or "").strip():
                    aliases.append(str(value).strip())

        return True, list(dict.fromkeys(aliases))
    except Exception as exc:
        _LOGGER.debug("home_alarm: HTML5 event entity registry lookup failed: %s", exc)
        return False, []


def _html5_target_runtime(hass: HomeAssistant, target_id: str, dev: dict, registry_entries: dict[str, object]) -> dict:
    """Reconcile one saved HTML5 target against current Home Assistant state."""
    entity_id = str(dev.get("entity_id") or target_id).strip()
    entry = registry_entries.get(entity_id)
    state = hass.states.get(entity_id)
    workflow = _html5_workflow_store(hass).get(target_id, {})
    status, reason = "unknown", "runtime_state_unknown"
    registry_enabled = False
    config_entry_id = ""
    if entry is None:
        prior_expiry = str(dev.get("last_delivery_failure_reason") or "") == "subscription_expired"
        status = "registration_removed" if prior_expiry else "entity_missing"
        reason = "registration_not_in_entity_registry"
    else:
        registry_enabled = getattr(entry, "disabled_by", None) is None
        config_entry_id = str(getattr(entry, "config_entry_id", "") or "")
        if _notify_entity_target_type(hass, entry) != TARGET_HTML5_PUSH:
            status, reason = "unknown", "entity_is_not_html5"
        elif not registry_enabled:
            status, reason = "disabled", "entity_registry_disabled"
        elif str(dev.get("last_delivery_failure_reason") or "") == "subscription_expired" and not bool((workflow or {}).get("allow_expired_probe")):
            # A 410/channel-expired response is stronger evidence than the
            # entity state, which can remain targetable until HA finishes
            # removing the registration and publishing its new state.
            status, reason = "subscription_expired", "send_reported_expired_subscription"
        elif not (hass.services.has_service("notify", "send_message") or hass.services.has_service("html5", "send_message")):
            status, reason = "temporarily_unavailable", "send_service_missing"
        elif state is None:
            status, reason = "entity_missing", "state_not_loaded"
        elif not notify_entity_state_is_targetable(state):
            if str(dev.get("last_delivery_failure_reason") or "") == "subscription_expired":
                status, reason = "registration_removed", "expired_registration_no_longer_available"
            else:
                status, reason = "temporarily_unavailable", "entity_state_unavailable"
        else:
            status, reason = "available", "available"
    if isinstance(workflow, dict) and workflow.get("status") == "pending_reload" and status not in {"available", "disabled"}:
        status, reason = "pending_reload", "waiting_for_html5_reload"
    return {
        "target_id": target_id, "target_type": TARGET_HTML5_PUSH,
        "status": status, "reason": reason, "entity_id": entity_id,
        "ha_state": str(getattr(state, "state", "") or ""),
        "registry_enabled": registry_enabled, "config_entry_id": config_entry_id,
        "reload_available": bool(config_entry_id) or len(_html5_config_entry_ids(hass)) == 1,
        "checked_at": utcnow().isoformat(), "candidates": [],
        **_html5_failure_snapshot(dev),
    }


def _html5_candidate_payload(hass: HomeAssistant, entity_id: str, entry) -> dict:
    """Return a safe replacement-candidate summary."""
    state = hass.states.get(entity_id)
    available, reason = _notify_entity_availability(hass, entity_id, TARGET_HTML5_PUSH)
    if getattr(entry, "disabled_by", None) is not None:
        available, reason = False, "entity_registry_disabled"
    return {
        "entity_id": entity_id,
        "name": str(getattr(entry, "name", None) or getattr(entry, "original_name", None) or entity_id.split(".", 1)[-1].replace("_", " ").title()),
        "available": available, "reason": reason,
        "ha_state": str(getattr(state, "state", "") or ""),
    }


async def async_adopt_html5_target(
    hass: HomeAssistant,
    storage,
    entity_id: str,
) -> dict:
    """Create a disabled RUBISE target for a confirmed HTML5 registration."""
    registry_entries = _notification_entity_registry(hass)
    entry = registry_entries.get(entity_id)
    if entry is None or _notify_entity_target_type(hass, entry) != TARGET_HTML5_PUSH:
        raise ValueError("html5_entity_not_found")
    if getattr(entry, "disabled_by", None) is not None:
        raise ValueError("html5_entity_disabled")

    devices = storage.data.get("notifications", {}).setdefault("devices", {})
    for target_id, target in devices.items():
        if not isinstance(target, dict):
            continue
        target_type = normalize_target_type(
            target.get("target_type"),
            device_id=target_id,
            service=str(target.get("service") or ""),
        )
        if target_type == TARGET_HTML5_PUSH and str(target.get("entity_id") or target_id) == entity_id:
            raise ValueError("html5_entity_already_configured")

    candidate = _html5_candidate_payload(hass, entity_id, entry)
    target = {
        "name": candidate["name"],
        "enabled": False,
        "target_type": TARGET_HTML5_PUSH,
        "entity_id": entity_id,
        "source": "auto_discovery",
        "auto_discovered": True,
        "settings": DEFAULT_DEVICE_SETTINGS.copy(),
        "escalation": DEFAULT_ESCALATION_SETTINGS.copy(),
        "runtime": {},
        "capabilities": target_capabilities(TARGET_HTML5_PUSH),
    }
    ensure_notification_device_record(entity_id, target)
    target.pop("available", None)
    target.pop("availability_reason", None)
    devices[entity_id] = target
    try:
        await storage.save(
            emit_config_changed=True,
            changed_domains={"notifications"},
            change_source="html5_target_adopted",
        )
    except Exception:
        devices.pop(entity_id, None)
        raise
    summary = await async_discover_devices(hass, storage, return_summary=True)
    return {"target_id": entity_id, "entity_id": entity_id, "summary": summary}


async def async_replace_html5_target(
    hass: HomeAssistant,
    storage,
    target_id: str,
    replacement_entity_id: str,
) -> dict:
    """Move a saved target to a newly registered HTML5 entity atomically."""
    devices = storage.data.get("notifications", {}).get("devices", {})
    target = devices.get(target_id)
    if not isinstance(target, dict):
        raise ValueError("notification_device_not_found")
    if not notification_target_is_active(target):
        raise ValueError("notification_target_excluded_restore_required")
    if normalize_target_type(target.get("target_type"), device_id=target_id, service=str(target.get("service") or "")) != TARGET_HTML5_PUSH:
        raise ValueError("notification_target_not_html5")

    registry_entries = _notification_entity_registry(hass)
    replacement = registry_entries.get(replacement_entity_id)
    if replacement is None or _notify_entity_target_type(hass, replacement) != TARGET_HTML5_PUSH:
        raise ValueError("replacement_html5_entity_not_found")
    if getattr(replacement, "disabled_by", None) is not None:
        raise ValueError("replacement_html5_entity_disabled")
    for other_id, other in devices.items():
        if other_id == target_id or not isinstance(other, dict):
            continue
        other_type = normalize_target_type(other.get("target_type"), device_id=other_id, service=str(other.get("service") or ""))
        if other_type == TARGET_HTML5_PUSH and str(other.get("entity_id") or other_id) == replacement_entity_id:
            if not (other.get("auto_discovered") is True and other.get("enabled") is not True):
                raise ValueError("replacement_html5_entity_already_in_use")

    snapshot = copy.deepcopy(devices)
    try:
        target["entity_id"] = replacement_entity_id
        target["target_type"] = TARGET_HTML5_PUSH
        target["capabilities"] = target_capabilities(TARGET_HTML5_PUSH)
        target.pop("available", None)
        target.pop("availability_reason", None)
        duplicate = devices.get(replacement_entity_id)
        if replacement_entity_id != target_id and isinstance(duplicate, dict) and duplicate.get("auto_discovered") is True and duplicate.get("enabled") is not True:
            devices.pop(replacement_entity_id, None)
        await storage.save(
            emit_config_changed=True,
            changed_domains={"notifications"},
            change_source="html5_target_replaced",
        )
    except BaseException:
        devices.clear()
        devices.update(snapshot)
        raise
    _html5_workflow_store(hass).pop(target_id, None)
    summary = await async_discover_devices(hass, storage, return_summary=True)
    return {"target_id": target_id, "entity_id": replacement_entity_id, "summary": summary}


async def async_reload_html5_integration(hass: HomeAssistant, storage, *, target_id: str = "") -> dict:
    """Reload an unambiguous HTML5 config entry and reconcile targets."""
    domain_data = hass.data.setdefault(DOMAIN, {})
    lock = domain_data.setdefault("html5_recovery_reload_lock", asyncio.Lock())
    if lock.locked():
        raise ValueError("html5_reload_in_progress")
    entry_ids: set[str] = set()
    devices = storage.data.get("notifications", {}).get("devices", {})
    if target_id and isinstance(devices.get(target_id), dict):
        if not notification_target_is_active(devices[target_id]):
            raise ValueError("notification_target_excluded_restore_required")
        entity_id = str(devices[target_id].get("entity_id") or target_id)
        entry = _notification_entity_registry(hass).get(entity_id)
        config_entry_id = str(getattr(entry, "config_entry_id", "") or "")
        if config_entry_id:
            entry_ids.add(config_entry_id)
    if not entry_ids:
        entry_ids = _html5_config_entry_ids(hass)
    if len(entry_ids) != 1:
        return {
            "reloaded": False,
            "reason": "html5_reload_unavailable" if not entry_ids else "html5_reload_ambiguous",
            "manual_path": "Settings > Devices & services > HTML5 Push Notifications",
        }
    if target_id:
        _html5_workflow_store(hass)[target_id] = {"status": "pending_reload", "started_at": utcnow().isoformat()}
    async with lock:
        reloaded = await await_started_operation(
            hass,
            hass.config_entries.async_reload(next(iter(entry_ids))),
            timeout=20.0,
        )
        if target_id and bool(reloaded):
            workflow = _html5_workflow_store(hass).get(target_id)
            if isinstance(workflow, dict) and workflow.get("allow_expired_probe"):
                workflow["status"] = "probe_ready"
                workflow["reloaded_at"] = utcnow().isoformat()
            else:
                _html5_workflow_store(hass).pop(target_id, None)
        summary = await async_discover_devices(hass, storage, return_summary=True)
    return {"ok": bool(reloaded), "reloaded": bool(reloaded), "summary": summary}


async def async_mark_html5_registration_ready(hass: HomeAssistant, storage, *, target_id: str) -> dict:
    """Record the user's completed browser registration step before reload."""
    devices = storage.data.get("notifications", {}).get("devices", {})
    target = devices.get(target_id)
    if not isinstance(target, dict):
        raise ValueError("notification_device_not_found")
    if not notification_target_is_active(target):
        raise ValueError("notification_target_excluded_restore_required")
    if normalize_target_type(
        target.get("target_type"), device_id=target_id, service=str(target.get("service") or "")
    ) != TARGET_HTML5_PUSH:
        raise ValueError("notification_target_not_html5")
    _html5_workflow_store(hass)[target_id] = {
        "status": "pending_reload",
        "started_at": utcnow().isoformat(),
        # Registration can be renewed under the same HA entity ID. Permit one
        # real send to prove that endpoint instead of deadlocking forever on
        # the previous 410 evidence.
        "allow_expired_probe": True,
    }
    summary = await async_discover_devices(hass, storage, return_summary=True)
    return {
        "ok": True,
        "pending_reload": True,
        "manual_path": "Settings > Devices & services > HTML5 Push Notifications",
        "summary": summary,
    }


def _mobile_app_notify_service_slug(value: object) -> str:
    text = unicodedata.normalize("NFKD", str(value or ""))
    ascii_text = text.encode("ascii", "ignore").decode("ascii").lower()
    slug = re.sub(r"[^a-z0-9]+", "_", ascii_text).strip("_")
    return f"mobile_app_{slug}" if slug else ""


def _mobile_app_registration_descriptors(hass: HomeAssistant) -> list[dict]:
    config_entries = getattr(hass, "config_entries", None)
    if config_entries is None:
        return []
    try:
        entries = config_entries.async_entries("mobile_app")
    except Exception:  # noqa: BLE001
        return []
    descriptors: list[dict] = []
    notify_registry = _notification_entity_registry(hass)
    for entry in entries:
        data = getattr(entry, "data", {})
        # Home Assistant exposes ConfigEntry.data as MappingProxyType. Do not
        # reject real entries merely because test doubles commonly use dict.
        if not isinstance(data, Mapping):
            continue
        config_entry_id = str(getattr(entry, "entry_id", "") or "").strip()
        notify_entities = sorted(
            entity_id
            for entity_id, entity in notify_registry.items()
            if str(getattr(entity, "config_entry_id", "") or "").strip()
            == config_entry_id
            and str(getattr(entity, "platform", "") or "").strip().lower()
            == "mobile_app"
        )
        app_id = str(data.get("app_id") or "").strip()
        app_data = data.get("app_data") if isinstance(data.get("app_data"), dict) else {}
        # Prefer the app-supplied installation id. Home Assistant may replace
        # ConfigEntry.data["device_id"] with a device-registry id that does
        # not match RUBISE's stored installation identity.
        installation_id = str(
            app_data.get("installation_id") or data.get("device_id") or ""
        ).strip()
        webhook_id = str(data.get("webhook_id") or "").strip()
        if not installation_id or not webhook_id:
            continue
        names = (
            data.get("device_name"),
            data.get("name"),
            app_data.get("device_name"),
            app_data.get("name"),
            getattr(entry, "title", None),
        )
        services = {
            service
            for service in (_mobile_app_notify_service_slug(name) for name in names)
            if service
        }
        # Home Assistant owns the authoritative webhook-to-notify-service
        # mapping. Prefer it over reconstructing a slug from the display name
        # (which is ambiguous when names collide or are renamed).
        try:
            from homeassistant.components.mobile_app.util import (  # noqa: PLC0415
                get_notify_service,
            )

            registered_service = str(
                get_notify_service(hass, webhook_id) or ""
            ).removeprefix("notify.").strip()
        except (ImportError, KeyError, TypeError, AttributeError):
            registered_service = ""
        if registered_service:
            services = {registered_service}
        descriptors.append(
            {
                "app_id": app_id,
                "config_entry_id": config_entry_id,
                "notify_entities": notify_entities,
                "installation_id": installation_id,
                "webhook_id": webhook_id,
                "notify_services": sorted(services),
                # Unlike name-derived candidates, this value comes from Home
                # Assistant's live webhook-to-service registry and is safe to
                # use for exact delivery after device renames/reinstalls.
                "registered_notify_service": registered_service,
            }
        )
    return descriptors


def _rubise_native_registration_descriptors(hass: HomeAssistant) -> list[dict]:
    return [
        descriptor
        for descriptor in _mobile_app_registration_descriptors(hass)
        if is_rubise_native_app_id(descriptor.get("app_id"))
    ]


def _live_mobile_registration_error(
    hass: HomeAssistant,
    target_type: str,
    device: dict,
) -> str:
    """Validate the final HA mobile registration immediately before send."""
    config_entries = getattr(hass, "config_entries", None)
    if config_entries is None or not callable(getattr(config_entries, "async_entries", None)):
        # Minimal test hosts cannot expose HA's registry. Production HA always
        # does; avoid inventing identity evidence in tests or alternate hosts.
        return ""
    descriptors = _mobile_app_registration_descriptors(hass)
    service = str(device.get("service") or "").removeprefix("notify.").strip()
    config_entry_id = str(device.get("mobile_app_config_entry_id") or "").strip()
    webhook_id = str(device.get("mobile_app_webhook_id") or "").strip()
    installation_id = str(device.get("rubise_installation_id") or "").strip()
    candidates = [
        item
        for item in descriptors
        if (not config_entry_id or item.get("config_entry_id") == config_entry_id)
        and (not webhook_id or item.get("webhook_id") == webhook_id)
        and (not installation_id or item.get("installation_id") == installation_id)
        and service in set(item.get("notify_services") or [])
    ]
    if len(candidates) != 1:
        return "mobile_registration_missing" if not candidates else "mobile_registration_ambiguous"
    observed_app_id = str(candidates[0].get("app_id") or "")
    if target_type == TARGET_RUBISE_NATIVE_APP:
        if not is_rubise_native_app_id(observed_app_id):
            return "rubise_native_registration_mismatch"
    elif is_rubise_native_app_id(observed_app_id):
        return "companion_registration_is_rubise_native"
    return ""


def reconcile_rubise_native_notification_targets(hass: HomeAssistant, storage) -> int:
    """Create and keep the exact RUBISE setup target for each live registration.

    Pending app registrations must not wait for a later notify-service scan.
    The mobile_app config entry plus webhook is enough to build ``rubise_app_*``.
    """
    notifications = storage.data.get("notifications")
    mobile_root = storage.data.get("mobile_app")
    if not isinstance(notifications, dict) or not isinstance(mobile_root, dict):
        return 0
    devices = notifications.setdefault("devices", {})
    mobile_devices = mobile_root.get("devices", {})
    if not isinstance(devices, dict) or not isinstance(mobile_devices, dict):
        return 0
    descriptors = _rubise_native_registration_descriptors(hass)
    try:
        notify_services = hass.services.async_services().get("notify") or {}
        generic_available = "mobile_app" in notify_services
    except Exception:  # noqa: BLE001 - test hosts may omit the service registry
        generic_available = False
    changed = synthesize_rubise_native_app_targets(
        devices,
        mobile_devices,
        descriptors,
        generic_service_available=generic_available,
    )
    for target_id, target in list(devices.items()):
        if isinstance(target, dict) and is_synthesized_rubise_app_target(str(target_id), target):
            if ensure_notification_device_record(str(target_id), target):
                changed += 1
    changed += reconcile_rubise_native_app_targets(
        devices,
        mobile_devices,
        descriptors,
    )
    return changed


def _quarantine_leftover_rubise_notify_targets(
    storage,
    registrations: list[dict],
) -> int:
    """Exclude auto-discovered RUBISE HA notify cards that are not live registrations.

    Revoked or reinstalled RUBISE apps leave named ``notify.mobile_app_*``
    services behind. Those must not accumulate as Companion targets.
    """
    notifications = storage.data.get("notifications") if isinstance(storage.data, dict) else None
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    mobile_root = storage.data.get("mobile_app") if isinstance(storage.data, dict) else None
    mobile_devices = mobile_root.get("devices") if isinstance(mobile_root, dict) else {}
    if not isinstance(devices, dict):
        return 0
    live_ids = {
        str(device_id)
        for device_id, record in (mobile_devices.items() if isinstance(mobile_devices, dict) else [])
        if isinstance(record, dict) and str(record.get("status") or "").strip() != "revoked"
    }
    index = rubise_native_transport_index(registrations)
    changed = 0
    excluded_at = utcnow().isoformat(timespec="seconds")
    for target_id, target in list(devices.items()):
        if not isinstance(target, dict) or not notification_target_is_active(target):
            continue
        linked_id = str(target.get("rubise_mobile_device_id") or "").strip()
        synthesized = is_synthesized_rubise_app_target(str(target_id), target)
        matches_rubise = notification_target_matches_rubise_transport(
            str(target_id), target, index
        )
        if synthesized and linked_id in live_ids:
            continue
        if synthesized and not linked_id:
            # A just-created RUBISE setup target may not have finished linking.
            # Never quarantine it as a leftover Companion card.
            continue
        if not synthesized and not matches_rubise:
            continue
        if linked_id in live_ids:
            continue
        if target.get("auto_discovered") is not True and not synthesized:
            continue
        try:
            exclude_notification_target(
                storage.data,
                str(target_id),
                excluded_at=excluded_at,
            )
        except (KeyError, ValueError):
            continue
        changed += 1
    return changed


async def async_discover_devices(
    hass: HomeAssistant,
    storage,
    *,
    return_summary: bool = False,
) -> int | dict:
    """Discover services/entities without sending or enabling targets."""
    try:
        notify_svcs: dict = hass.services.async_services().get("notify", {})
    except Exception:
        return {"added": 0, "changed": 0} if return_summary else 0
    devices: dict = storage.data["notifications"].setdefault("devices", {})
    notify_service_ids = set(notify_svcs)
    notify_entities = _notification_entity_registry(hass)
    rubise_descriptors = _rubise_native_registration_descriptors(hass)
    rubise_transport = rubise_native_transport_index(rubise_descriptors)
    runtime_store = _notification_runtime_store(hass)
    configured_html5_entities: set[str] = set()

    mobile_root = storage.data.get("mobile_app", {})
    mobile_devices = (
        mobile_root.get("devices", {}) if isinstance(mobile_root, dict) else {}
    )
    added = synthesize_rubise_native_app_targets(
        devices,
        mobile_devices,
        rubise_descriptors,
        generic_service_available="mobile_app" in notify_service_ids,
    )
    changed = 0
    for dev_id, dev in list(devices.items()):
        if not isinstance(dev, dict):
            continue
        before = copy.deepcopy(dev)
        ensure_notification_device_record(dev_id, dev)
        target_type = normalize_target_type(dev.get("target_type"), device_id=dev_id, service=str(dev.get("service") or ""))
        if not notification_target_is_active(dev):
            dev["enabled"] = False
            runtime_store.pop(dev_id, None)
            if target_type == TARGET_HTML5_PUSH:
                configured_html5_entities.add(str(dev.get("entity_id") or dev_id))
            if dev != before:
                changed += 1
            continue
        if target_type == TARGET_EVENT_OUTPUT:
            event_type = str(dev.get("event_type") or "home_alarm_notification").strip()
            dev["available"] = custom_output_event_type_is_safe(event_type)
            if dev["available"]:
                dev.pop("availability_reason", None)
            else:
                dev["availability_reason"] = "reserved_event_type"
        elif target_type == TARGET_HTML5_PUSH:
            entity_id = str(dev.get("entity_id") or dev_id)
            configured_html5_entities.add(entity_id)
            dev.pop("available", None)
            dev.pop("availability_reason", None)
            runtime_store[dev_id] = _html5_target_runtime(hass, dev_id, dev, notify_entities)
        elif target_type in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP} and str(dev.get("entity_id") or "").startswith("notify."):
            entity_id = str(dev.get("entity_id") or "")
            dev["available"], dev["availability_reason"] = _notify_entity_availability(
                hass, entity_id, TARGET_NOTIFY_ENTITY
            )
        elif target_type == TARGET_NOTIFY_ENTITY:
            entity_id = str(dev.get("entity_id") or dev_id)
            available, reason = _notify_entity_availability(hass, entity_id, target_type)
            if entity_id not in notify_entities:
                available, reason = False, "entity_missing"
            dev["available"] = available
            dev["availability_reason"] = reason
        else:
            service = normalize_notify_service_id(dev.get("service") or dev_id)
            dev["available"] = service in notify_service_ids
            refresh_notification_device_platform(hass, dev_id, dev)
        if dev != before:
            changed += 1

    for service in notify_svcs:
        if (
            service.startswith("mobile_app_")
            and service not in rubise_transport["services"]
            and service not in devices
            and not notification_target_is_tombstoned(
                storage.data,
                target_id=service,
                service=service,
            )
        ):
            devices[service] = default_notify_device_record(service, auto_discovered=True, available=True)
            refresh_notification_device_platform(hass, service, devices[service])
            added += 1

    changed += reconcile_rubise_native_notification_targets(hass, storage)

    html5_candidates: list[dict] = []
    for entity_id, entry in notify_entities.items():

        target_type = _notify_entity_target_type(hass, entry)
        if notification_target_is_tombstoned(
            storage.data,
            target_id=entity_id,
            entity_id=entity_id,
        ):
            continue
        if target_type == TARGET_HTML5_PUSH and entity_id not in configured_html5_entities:
            html5_candidates.append(_html5_candidate_payload(hass, entity_id, entry))
            continue
        if target_type == TARGET_HTML5_PUSH:
            # Saved HTML5 targets were reconciled above. Their stable RUBISE ID
            # may intentionally differ from the replacement HA entity ID.
            continue
        if target_type == TARGET_NOTIFY_ENTITY and str(getattr(entry, "platform", "")).lower() == "mobile_app":
            # RUBISE App notify entities are assigned through App Registrations
            # and synthesized ``rubise_app_*`` targets. Do not create Companion
            # cards for them, including leftover revoked reinstallations.
            continue
        target = devices.get(entity_id)
        if isinstance(target, dict) and not notification_target_is_active(target):
            continue
        if not isinstance(target, dict):
            friendly_name = getattr(entry, "name", None) or getattr(entry, "original_name", None) or entity_id.split(".", 1)[1].replace("_", " ").title()
            target = {
                "name": str(friendly_name), "enabled": False,
                "target_type": target_type, "entity_id": entity_id,
                "source": "auto_discovery", "auto_discovered": True,
                "settings": DEFAULT_DEVICE_SETTINGS.copy(),
                "escalation": DEFAULT_ESCALATION_SETTINGS.copy(),
                "runtime": {}, "capabilities": target_capabilities(target_type),
            }
            devices[entity_id] = target
            ensure_notification_device_record(entity_id, target)
            added += 1
            continue
        before = copy.deepcopy(target)
        target["entity_id"] = entity_id
        if target_type == TARGET_HTML5_PUSH:
            target.pop("available", None)
            target.pop("availability_reason", None)
            configured_html5_entities.add(entity_id)
            runtime_store[entity_id] = _html5_target_runtime(hass, entity_id, target, notify_entities)
        else:
            target["available"], target["availability_reason"] = _notify_entity_availability(
                hass,
                entity_id,
                target_type,
            )
        if target.get("auto_discovered"):
            target["target_type"] = target_type
        ensure_notification_device_record(entity_id, target)
        if target != before:
            changed += 1

    changed += reconcile_rubise_native_notification_targets(hass, storage)
    changed += _quarantine_leftover_rubise_notify_targets(storage, rubise_descriptors)
    html5_candidates.sort(key=lambda item: (not item.get("available", False), str(item.get("name") or "").lower()))
    for target_id, runtime in list(runtime_store.items()):
        target = devices.get(target_id)
        if not notification_target_is_active(target) or normalize_target_type(
            target.get("target_type"), device_id=target_id, service=str(target.get("service") or "")
        ) != TARGET_HTML5_PUSH:
            runtime_store.pop(target_id, None)
            continue
        if runtime.get("status") != "available" and html5_candidates:
            runtime["candidates"] = copy.deepcopy(html5_candidates)
            runtime["replacement_available"] = any(candidate.get("available") for candidate in html5_candidates)
            if runtime["replacement_available"]:
                runtime["underlying_status"] = runtime.get("status")
                runtime["status"] = "replacement_available"
                runtime["reason"] = "unconfigured_html5_candidate_available"

    if added or changed:
        await storage.save(
            emit_config_changed=True,
            changed_domains={"notifications"},
            change_source="notification_discovery",
        )
    if return_summary:
        target_types = (
            TARGET_MOBILE_APP,
            TARGET_RUBISE_NATIVE_APP,
            TARGET_HTML5_PUSH,
            TARGET_NOTIFY_ENTITY,
            TARGET_LEGACY_NOTIFY,
            TARGET_EVENT_OUTPUT,
        )
        return {
            "added": added, "changed": changed,
            "available": sum(
                1 for dev_id, dev in devices.items()
                if notification_target_is_active(dev) and (
                    runtime_store.get(dev_id, {}).get("status") == "available"
                    if normalize_target_type(dev.get("target_type"), device_id=dev_id, service=str(dev.get("service") or "")) == TARGET_HTML5_PUSH
                    else dev.get("available") is True
                )
            ),
            "total": sum(1 for dev in devices.values() if notification_target_is_active(dev)),
            "excluded": sum(1 for dev in devices.values() if isinstance(dev, dict) and not notification_target_is_active(dev)),
            "targets": notification_target_runtime_payload(hass),
            "html5_candidates": html5_candidates,
            "by_type": {
                kind: sum(1 for dev_id, dev in devices.items() if notification_target_is_active(dev) and normalize_target_type(dev.get("target_type"), device_id=dev_id, service=str(dev.get("service") or "")) == kind)
                for kind in target_types
            },
        }
    return added

# ─────────────────────────────────────────────────────────────
# Notification dispatcher
# ─────────────────────────────────────────────────────────────

def _actionable_config(storage) -> dict:
    notif = storage.data.setdefault("notifications", {})
    if hasattr(storage, "ensure_notification_actionable_schema"):
        return storage.ensure_notification_actionable_schema(notif)
    actionable = notif.setdefault("actionable", {})
    actionable.setdefault("enabled", False)
    actionable.setdefault("display_mode", "compatibility")
    actionable.setdefault("runtime", {}).setdefault("actions", {})
    actionable.setdefault("runtime", {}).setdefault("incident_tags", {})
    return actionable


def get_actionable_display_mode(config: dict | None) -> str:
    """Return the optional actionable notification display mode."""
    cfg = config if isinstance(config, dict) else {}
    actionable = cfg.get("actionable") if isinstance(cfg.get("actionable"), dict) else cfg
    mode = str((actionable or {}).get("display_mode") or "compatibility").strip()
    if mode not in ACTIONABLE_DISPLAY_MODES:
        return "compatibility"
    return mode


def _sanitize_actionable_tag_part(value: str | None, *, limit: int = 96) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9_.:-]+", "_", str(value or "").strip()).strip("_")
    return cleaned[:limit]


def build_actionable_notification_tag(kind: str, incident_id: str | None, target_id: str | None) -> str:
    """Build a stable per-incident/per-target notification tag."""
    kind = "sos" if str(kind or "").strip().lower() == "sos" else "alarm"
    incident = _sanitize_actionable_tag_part(incident_id, limit=96)
    target = _sanitize_actionable_tag_part(target_id, limit=96)
    if not incident or not target:
        return ""
    prefix = "rubise_sos_action" if kind == "sos" else "rubise_alarm_action"
    return f"{prefix}:{incident}:{target}"


def _actionable_replacement_kind(event_type: str, context: dict | None) -> str | None:
    if event_type in _ACTIONABLE_ALARM_REPLACEMENT_EVENTS:
        return "alarm"
    if event_type == "alarm_triggered" and (context or {}).get("is_reminder"):
        return "alarm"
    if event_type in _ACTIONABLE_SOS_REPLACEMENT_EVENTS:
        return "sos"
    return None


def _actionable_incident_id(kind: str, event_type: str, context: dict | None) -> str:
    ctx = context if isinstance(context, dict) else {}
    if kind == "sos":
        return str(ctx.get("incident_id") or ctx.get("sos_incident_id") or "").strip()
    return str(
        ctx.get("incident_id")
        or ctx.get("alarm_incident_id")
        or ctx.get("entry_delay_id")
        or "",
    ).strip()


def _alarm_lifecycle_rank(event_type: str, context: dict | None) -> int:
    if event_type == "alarm_triggered" and (context or {}).get("is_reminder"):
        return _ALARM_LIFECYCLE_RANKS["alarm_still_triggered_reminder"]
    return int(_ALARM_LIFECYCLE_RANKS.get(event_type, 0))


def _alarm_lifecycle_key(event_type: str, context: dict | None, target_id: str) -> str:
    kind = _actionable_replacement_kind(event_type, context)
    if kind != "alarm":
        return ""
    incident_id = _actionable_incident_id(kind, event_type, context)
    target = _sanitize_actionable_tag_part(target_id, limit=96)
    if not incident_id or not target:
        return ""
    return f"{kind}:{incident_id}:{target}"


# Late notices from an incident this old can no longer arrive.
_LIFECYCLE_MAX_AGE_SECONDS = 86400


def _lifecycle_runtime(storage) -> dict:
    notifications = storage.data.setdefault("notifications", {})
    runtime = notifications.setdefault("runtime", {})
    if not isinstance(runtime, dict):
        runtime = {}
        notifications["runtime"] = runtime
    lifecycle = runtime.setdefault("incident_lifecycle", {})
    if not isinstance(lifecycle, dict):
        lifecycle = {}
        runtime["incident_lifecycle"] = lifecycle
    return lifecycle


def _reserve_alarm_lifecycle_stage(
    storage,
    *,
    event_type: str,
    context: dict | None,
    target_id: str,
) -> bool:
    """Return False when a stale lower-rank lifecycle event should not send."""
    rank = _alarm_lifecycle_rank(event_type, context)
    if rank <= 0:
        return True
    key = _alarm_lifecycle_key(event_type, context, target_id)
    if not key:
        return True
    lifecycle = _lifecycle_runtime(storage)
    now = utcnow()
    for old_key, record in list(lifecycle.items()):
        updated = parse_utc_timestamp(record.get("updated_at")) if isinstance(record, dict) else None
        if updated is None or (now - updated).total_seconds() > _LIFECYCLE_MAX_AGE_SECONDS:
            lifecycle.pop(old_key, None)
    current = lifecycle.get(key)
    current_rank = 0
    if isinstance(current, dict):
        try:
            current_rank = int(current.get("rank") or 0)
        except (TypeError, ValueError):
            current_rank = 0
    if current_rank > rank and rank >= _ALARM_LIFECYCLE_RANKS["alarm_triggered"]:
        # Repeats and reminders of a live alarm are never stale. Keep the
        # higher stage so a late entry notice stays blocked.
        return True
    if current_rank > rank:
        _LOGGER.debug(
            "home_alarm: notification lifecycle skipped stale event=%s key=%s rank=%s current_rank=%s",
            event_type,
            key,
            rank,
            current_rank,
        )
        return False
    lifecycle[key] = {
        "rank": rank,
        "event_type": event_type,
        "updated_at": utcnow().isoformat(timespec="seconds"),
    }
    return True


def _record_actionable_incident_tag(
    actionable: dict,
    *,
    kind: str,
    incident_id: str,
    device_id: str,
    service_id: str,
    tag: str,
    duress: bool = False,
    browser_entity_id: str = "",
) -> None:
    runtime = actionable.setdefault("runtime", {})
    tags = runtime.setdefault("incident_tags", {})
    if not isinstance(tags, dict):
        tags = {}
        runtime["incident_tags"] = tags
    key = f"{kind}:{incident_id}:{device_id}"
    previous = tags.get(key)
    duress = duress or (isinstance(previous, dict) and previous.get("duress") is True)
    # Every tag this incident used on the phone, so a clear removes them all
    # (compatibility mode gives each alert its own tag so none replaces another).
    known = _record_tags(previous) if isinstance(previous, dict) else []
    if tag not in known:
        known.append(tag)
    tags[key] = {
        "kind": kind,
        "incident_id": incident_id,
        "device_id": device_id,
        "service_id": service_id,
        "tag": tag,
        "tags": known[-_MAX_INCIDENT_TAGS:],
        **({"duress": True} if duress else {}),
        **({"browser_entity_id": browser_entity_id} if browser_entity_id else {}),
        "updated_at": utcnow().isoformat(timespec="seconds"),
    }


_MAX_INCIDENT_TAGS = 32
_MAX_CLEAR_ATTEMPTS = 5


def _record_tags(record: dict) -> list[str]:
    tags = [str(tag) for tag in (record.get("tags") or []) if str(tag or "").strip()]
    single = str(record.get("tag") or "").strip()
    if single and single not in tags:
        tags.append(single)
    return tags


_COMPANION_CLEAR_KINDS = {"alarm_escalation": "alarm", "sos_escalation": "sos"}


def _incident_clear_kind(event_type: str, context: dict | None) -> str | None:
    return _actionable_replacement_kind(event_type, context) or _COMPANION_CLEAR_KINDS.get(event_type)


def _apply_companion_incident_tag(
    storage,
    *,
    device_id: str,
    service_id: str,
    event_type: str,
    context: dict | None,
    payload: dict,
) -> bool:
    """Tag a Companion alarm or SOS alert so the incident's end clears it.

    Every display mode clears; the display mode only decides replacement and
    actions. Replacement modes keep their one incident tag for actionable
    alerts (set by _apply_actionable_display_mode). Otherwise compatibility
    keeps one tag per actionable event type (as before) and gives every other
    alert its own tag, so nothing is replaced that was not replaced before;
    Companion apps have long supported `tag` and `clear_notification`.
    """
    kind = _incident_clear_kind(event_type, context)
    data = payload.get("data") if isinstance(payload, dict) else None
    if not kind or not isinstance(data, dict):
        return False
    incident_id = _actionable_incident_id(kind, event_type, context)
    base = build_actionable_notification_tag(kind, incident_id, device_id)
    if not base:
        return False
    actionable = _actionable_config(storage)
    has_actions = bool(data.get("actions"))
    if has_actions and get_actionable_display_mode(actionable) != "compatibility" and _actionable_replacement_kind(event_type, context):
        return False  # tagged and recorded by the display mode
    if has_actions:
        tag = str(data.get("tag") or _notification_action_tag(event_type, context))
    else:
        tag = str(data.get("tag") or f"{base}:{secrets.token_hex(6)}")
    data["tag"] = tag
    _record_actionable_incident_tag(
        actionable, kind=kind, incident_id=incident_id, device_id=device_id,
        service_id=service_id, tag=tag,
    )
    return True


def _apply_duress_incident_tag(
    storage,
    *,
    device_id: str,
    service_id: str,
    context: dict | None,
    payload: dict,
) -> bool:
    """Give a Companion duress alert the one tag its clear will remove.

    Every display mode needs this: without it, each reminder and escalation
    stays on the phone after the incident ends.
    """
    incident_id = _actionable_incident_id("sos", "", context)
    tag = build_actionable_notification_tag("sos", incident_id, device_id)
    data = payload.setdefault("data", {})
    if not tag or not isinstance(data, dict):
        return False
    data["tag"] = tag
    _record_actionable_incident_tag(
        _actionable_config(storage),
        kind="sos",
        incident_id=incident_id,
        device_id=device_id,
        service_id=service_id,
        tag=tag,
        duress=True,
    )
    return True


async def send_clear_actionable_notification(
    hass: HomeAssistant,
    service_id: str,
    tag: str,
    *,
    wait: bool = True,
) -> bool:
    """Mobile_app clear for a previous notification.

    With ``wait`` (incident end) the notify call is awaited, so a failed clear
    is kept and retried. Without it (just before a replacement alert) the
    alert is not held up.
    """
    service = normalize_notify_service_id(service_id)
    tag = str(tag or "").strip()
    if not service or not tag:
        return False
    try:
        call = hass.services.async_call(
            "notify",
            service,
            {"message": "clear_notification", "data": {"tag": tag}},
            blocking=wait,
        )
        if wait:
            await asyncio.wait_for(call, timeout=_CLEAR_TIMEOUT_SECONDS)
        else:
            await call
        _LOGGER.debug("home_alarm: clear previous actionable notification requested tag=%s", tag)
        return True
    except asyncio.CancelledError:
        raise
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: clear previous actionable notification failed tag=%s error=%s", tag, exc)
        return False


_CLEAR_TIMEOUT_SECONDS = 10.0


async def _dismiss_browser_notification(hass: HomeAssistant, entity_id: str, tag: str) -> bool:
    """Close one browser (HTML5) notification by its tag."""
    if not hass.services.has_service("html5", "dismiss_message"):
        return True  # this Home Assistant cannot close them
    try:
        await asyncio.wait_for(hass.services.async_call(
            "html5", "dismiss_message", {"tag": tag},
            target={"entity_id": entity_id}, blocking=True,
        ), timeout=_CLEAR_TIMEOUT_SECONDS)
        return True
    except asyncio.CancelledError:
        raise
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: browser notification dismissal failed tag=%s error=%s", tag, exc)
        return False


async def _replace_browser_incident_alert(
    hass: HomeAssistant, storage, *, device_id: str, dev: dict, event_type: str,
    context: dict | None, tag: str,
) -> bool:
    """Remember a browser alert so the incident's end closes it.

    The incident's previous alert on this browser is closed now, after the new
    one is showing, so reminders do not stack up. Each alert keeps its own tag:
    the browser reports receipts by tag.
    """
    kind = "sos" if _is_duress_delivery(event_type, context) else _incident_clear_kind(event_type, context)
    incident_id = _actionable_incident_id(kind, event_type, context) if kind else ""
    entity_id = str(dev.get("entity_id") or "").strip()
    if not incident_id or not tag or not entity_id:
        return False
    actionable = _actionable_config(storage)
    tags = actionable["runtime"].get("incident_tags")
    previous = tags.get(f"{kind}:{incident_id}:{device_id}") if isinstance(tags, dict) else None
    older = [value for value in _record_tags(previous) if value != tag] if isinstance(previous, dict) else []
    _record_actionable_incident_tag(
        actionable, kind=kind, incident_id=incident_id, device_id=device_id,
        service_id="", tag=tag, browser_entity_id=entity_id,
    )
    if older:
        results = await asyncio.gather(*(
            _dismiss_browser_notification(hass, entity_id, value) for value in older))
        closed = {value for value, done in zip(older, results) if done}
        record = actionable["runtime"]["incident_tags"].get(f"{kind}:{incident_id}:{device_id}")
        if isinstance(record, dict):
            record["tags"] = [value for value in _record_tags(record) if value not in closed]
    return True


async def _send_record_clears(hass: HomeAssistant, record: dict) -> bool:
    """Clear every tag of one record; True when all were cleared."""
    service_id = str(record.get("service_id") or record.get("device_id") or "").strip()
    browser = str(record.get("browser_entity_id") or "")
    tags = _record_tags(record)
    # Together, so a phone that does not answer costs one timeout, not one per alert.
    results = await asyncio.gather(*(
        _dismiss_browser_notification(hass, browser, tag) if browser
        else send_clear_actionable_notification(hass, service_id, tag)
        for tag in tags
    ))
    remaining = [tag for tag, cleared in zip(tags, results) if not cleared]
    if remaining:
        record["tags"] = remaining
        record["tag"] = remaining[-1]
        record["clear_attempts"] = int(record.get("clear_attempts") or 0) + 1
        return False
    return True


async def async_flush_pending_incident_clears(hass: HomeAssistant, storage) -> int:
    """Send clears kept for removed devices or earlier failed clears."""
    runtime = _actionable_config(storage).setdefault("runtime", {})
    pending = runtime.get("pending_clears")
    if not isinstance(pending, list) or not pending:
        return 0
    records = list(pending)
    results = await asyncio.gather(*(
        _send_record_clears(hass, record) for record in records if isinstance(record, dict)))
    cleared = sum(results)
    done = {
        id(record) for record in records
        if not isinstance(record, dict) or int(record.get("clear_attempts") or 0) >= _MAX_CLEAR_ATTEMPTS
    } | {
        id(record) for record, sent in zip(
            (record for record in records if isinstance(record, dict)), results) if sent
    }
    # More may have been queued while these were being sent.
    live = runtime.get("pending_clears")
    runtime["pending_clears"] = [
        record for record in (live if isinstance(live, list) else []) if id(record) not in done]
    if done:
        try:
            await storage.save(emit_config_changed=False, include_history=False)
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: failed to persist pending incident clears: %s", exc)
    return cleared


def should_use_incident_replacement(config: dict | None, event_type: str, target_device: dict | None) -> bool:
    if get_actionable_display_mode(config) == "compatibility":
        return False
    if not _actionable_replacement_kind(event_type, None):
        return False
    return bool(target_device is None or _is_mobile_app_target("", target_device))


async def _apply_actionable_display_mode(
    hass: HomeAssistant,
    storage,
    *,
    device_id: str,
    dev: dict,
    service_id: str,
    event_type: str,
    context: dict | None,
    payload: dict,
) -> str:
    actionable = _actionable_config(storage)
    mode = get_actionable_display_mode(actionable)
    _LOGGER.debug("home_alarm: actionable display mode: %s", mode)
    if mode == "compatibility":
        return ""
    kind = _actionable_replacement_kind(event_type, context)
    if not kind:
        return ""
    incident_id = _actionable_incident_id(kind, event_type, context)
    target_id = device_id or service_id
    tag = build_actionable_notification_tag(kind, incident_id, target_id)
    if not tag:
        _LOGGER.debug(
            "home_alarm: replacement tag unavailable; sending without replacement event=%s device=%s",
            event_type,
            device_id,
        )
        return ""
    data = payload.setdefault("data", {})
    if not isinstance(data, dict):
        return ""
    data["tag"] = tag
    data.setdefault("sticky", True)
    _record_actionable_incident_tag(
        actionable,
        kind=kind,
        incident_id=incident_id,
        device_id=device_id,
        service_id=service_id,
        tag=tag,
    )
    _LOGGER.debug("home_alarm: built actionable tag: %s", tag)
    if mode == "clear_then_replace":
        await send_clear_actionable_notification(hass, service_id, tag, wait=False)
    _LOGGER.debug("home_alarm: sending actionable incident notification with replacement tag")
    return tag


_NATIVE_RESOLVED_TEXT = {
    "alarm": ("Alarm disarmed", "The alarm incident has ended."),
    "sos": ("SOS cleared", "The SOS incident has ended."),
    "duress": ("Incident cleared", "The incident has ended."),
}


async def async_resolve_native_incident(
    hass, storage, *, kind: str | None, incident_id: str | None, skip_target_ids=(),
) -> int:
    """Remove an ended incident's notification from every RUBISE app phone.

    `skip_target_ids` are phones that were never sent this incident.
    """
    kind = str(kind or "").strip()
    incident = str(incident_id or "").strip()
    if kind not in _NATIVE_RESOLVED_TEXT or not incident:
        return 0
    manager = (getattr(hass, "data", {}) or {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    bridge = getattr(manager, "_native_delivery_bridge", None)
    if bridge is None:
        return 0
    devices = (storage.data.get("notifications") or {}).get("devices") or {}
    title, body = _NATIVE_RESOLVED_TEXT[kind]
    # A phone that got the incident gets its resolve even if it has since been
    # switched off or held; the bridge sends it a resolve and nothing else.
    received = incident_recipient_ids(storage, incident)
    sent = 0
    for target_id, target in devices.items() if isinstance(devices, dict) else ():
        if target_id in skip_target_ids:
            continue
        if not isinstance(target, dict):
            continue
        if target.get("enabled") is not True and str(target_id) not in received:
            continue
        if normalize_target_type(target.get("target_type")) != TARGET_RUBISE_NATIVE_APP:
            continue
        payload = build_native_resolve_payload(
            profile_id=str(target.get("rubise_profile_id") or ""), kind=kind,
            incident_id=incident, title=title, body=body)
        if payload is None:
            continue
        try:
            if bridge.handles(target) and bridge.submit(target, payload).get("accepted"):
                sent += 1
        except Exception:  # noqa: BLE001
            _LOGGER.debug("home_alarm: native incident resolve could not be queued")
    return sent


_NATIVE_SIREN_SILENCED_TEXT = ("Siren silenced", "The siren was silenced. The alarm is still triggered.")


async def async_signal_native_siren_silenced(hass, storage, *, incident_id: str | None) -> int:
    """Tell the alarm's RUBISE app recipients the household silenced its siren.

    It uses the incident resolve routes so a phone ringing its own siren stops
    it while the alert stays visible.
    Only an alarm can be silenced; SOS and duress never use this.
    """
    incident = str(incident_id or "").strip()
    if not incident:
        return 0
    manager = (getattr(hass, "data", {}) or {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    bridge = getattr(manager, "_native_delivery_bridge", None)
    if bridge is None:
        return 0
    devices = (storage.data.get("notifications") or {}).get("devices") or {}
    title, body = _NATIVE_SIREN_SILENCED_TEXT
    received = incident_recipient_ids(storage, incident)
    has_delivery = getattr(bridge, "has_incident_delivery", None)
    sent = 0
    for target_id, target in devices.items() if isinstance(devices, dict) else ():
        if not isinstance(target, dict) or normalize_target_type(target.get("target_type")) != TARGET_RUBISE_NATIVE_APP:
            continue
        legacy_recipient = str(target_id) in received
        eligible = (has_delivery(target, incident, legacy_recipient=legacy_recipient)
                    if callable(has_delivery) else legacy_recipient)
        if not eligible:
            continue
        payload = build_native_siren_silenced_payload(
            profile_id=str(target.get("rubise_profile_id") or ""), incident_id=incident,
            title=title, body=body)
        if payload is None:
            continue
        try:
            if bridge.handles(target) and bridge.submit(target, payload).get("accepted"):
                sent += 1
        except Exception:  # noqa: BLE001
            _LOGGER.debug("home_alarm: native siren-silenced signal could not be queued")
    return sent


async def async_clear_actionable_incident_notifications(
    hass: HomeAssistant,
    storage,
    *,
    kind: str | None = None,
    incident_id: str | None = None,
    duress: bool = False,
    skip_native_target_ids=(),
    spawn=None,
) -> int:
    """Clear stored replacement-mode actionable notifications for an ended incident.

    RUBISE phones are told at once. With ``spawn`` the Companion and browser
    clears run as separate work, so phones that do not answer cannot hold up
    the notice that follows; without it they are awaited and counted.
    """
    # RUBISE app notifications are cleared in every display mode. A duress clear
    # uses neutral wording and shares the SOS replacement ID.
    await async_resolve_native_incident(
        hass, storage, kind="duress" if duress else kind, incident_id=incident_id,
        skip_target_ids=skip_native_target_ids,
    )
    _retire_incident_actions(storage, incident_id)
    # Every display mode clears an ended incident's Companion alerts; the
    # display mode only decides replacement and actions.
    tags = _actionable_config(storage)["runtime"].get("incident_tags")
    kind_filter = str(kind or "").strip()
    incident_filter = str(incident_id or "").strip()
    for record in tags.values() if isinstance(tags, dict) else ():
        if (
            isinstance(record, dict)
            and (not kind_filter or record.get("kind") == kind_filter)
            and (not incident_filter or str(record.get("incident_id") or "") == incident_filter)
        ):
            # Marked before anything is sent, so a clear that is cut short is
            # still owed and goes with the next one.
            record["ended"] = True
    work = _clear_ended_incident_alerts(hass, storage)
    if spawn is not None:
        spawn(work, "home_alarm_incident_alert_clears")
        return 0
    return await work


async def _clear_ended_incident_alerts(hass: HomeAssistant, storage) -> int:
    """Clear every alert whose incident ended, on all phones at the same time."""
    runtime = _actionable_config(storage)["runtime"]
    tags = runtime.get("incident_tags")
    if not isinstance(tags, dict):
        tags = {}
    owed = {
        key: record for key, record in tags.items()
        # A record whose clear failed earlier is retried with any later clear.
        if isinstance(record, dict)
        and (record.get("ended") is True or int(record.get("clear_attempts") or 0) > 0)
    }
    _flushed, *results = await asyncio.gather(
        async_flush_pending_incident_clears(hass, storage),
        *(_send_record_clears(hass, record) for record in owed.values()),
    )
    for (key, record), done in zip(owed.items(), results):
        if not done and int(record.get("clear_attempts") or 0) < _MAX_CLEAR_ATTEMPTS:
            continue
        if not done:
            _LOGGER.debug("home_alarm: giving up clearing incident notification key=%s", key)
        # Another alert may have replaced the record meanwhile; that one stays.
        if tags.get(key) is record:
            tags.pop(key, None)
    if owed:
        try:
            await storage.save(emit_config_changed=False, include_history=False)
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: failed to persist cleared actionable tag records: %s", exc)
    return sum(results)


def _is_mobile_app_target(device_id: str, dev: dict) -> bool:
    service = normalize_notify_service_id(dev.get("service") or device_id)
    return normalize_target_type(
        dev.get("target_type"),
        device_id=device_id,
        service=service,
    ) in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}


def _notification_receipts_config(storage_data: dict | None) -> dict:
    notifications = (storage_data or {}).get("notifications") if isinstance(storage_data, dict) else {}
    receipts = notifications.get("receipts") if isinstance(notifications, dict) and isinstance(notifications.get("receipts"), dict) else {}
    return receipts


def _global_receipt_policy(storage_data: dict | None) -> str:
    receipts = _notification_receipts_config(storage_data)
    return normalize_notification_receipt_policy(
        receipts.get("policy") or receipts.get("mode") or receipts.get("enabled"),
        fallback="automatic",
    )


def _template_receipt_policy(prepared: dict | None) -> str:
    prepared = prepared if isinstance(prepared, dict) else {}
    allowed = {"request", "disabled", "default", "automatic", "inherit"}

    def _coerce(value: object) -> str | None:
        if isinstance(value, str):
            normalized = value.strip()
            if normalized in allowed:
                return "automatic" if normalized in {"default", "inherit"} else normalized
        return None

    for source in (
        prepared.get("delivery_behavior"),
        prepared.get("template"),
        (prepared.get("template") or {}).get("receipt_policy") if isinstance(prepared.get("template"), dict) else None,
        (prepared.get("template") or {}).get("delivery_behavior") if isinstance(prepared.get("template"), dict) else None,
    ):
        policy = _coerce(source)
        if policy:
            return policy
        if isinstance(source, dict):
            for key in ("receipt_policy", "receipt_tracking", "policy"):
                policy = _coerce(source.get(key))
                if policy:
                    return policy
    return "automatic"


def _should_request_companion_receipt(
    storage_data: dict | None,
    *,
    device_id: str,
    dev: dict,
    prepared: dict,
) -> tuple[bool, str]:
    global_policy = _global_receipt_policy(storage_data)
    if global_policy == "disabled":
        return False, "not_requested"
    device_policy = normalize_notification_receipt_policy(
        (dev.get("settings") if isinstance(dev.get("settings"), dict) else {}).get("receipt_tracking"),
        fallback="automatic",
    )
    template_policy = _template_receipt_policy(prepared)
    if device_policy == "disabled" or template_policy == "disabled":
        return False, "not_requested"
    target_type = normalize_target_type(
        dev.get("target_type"),
        device_id=device_id,
        service=str(dev.get("service") or ""),
    )
    if target_type not in {
        TARGET_MOBILE_APP,
        TARGET_RUBISE_NATIVE_APP,
        TARGET_HTML5_PUSH,
    }:
        return False, "unsupported"
    return True, "awaiting_receipt"


def _html5_delivery_id(data: dict) -> str:
    """Read the opaque HTML5 notification tag used for history correlation."""
    return str(data.get("tag") or "").strip() if isinstance(data, dict) else ""


def _html5_callback_targets(data: dict) -> list[str]:
    value = data.get("target") if isinstance(data, dict) else None
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    candidate = str(value or "").strip()
    return [candidate] if candidate else []


def _attach_companion_receipt_request(payload: dict, delivery_id: str) -> None:
    data = payload.setdefault("data", {})
    if not isinstance(data, dict):
        payload["data"] = data = {}
    data["confirmation"] = True
    data["rubise_delivery_id"] = delivery_id
    data["delivery_id"] = delivery_id
    data["confirmation_id"] = delivery_id


def _ensure_companion_receipt_tag(
    payload: dict,
    *,
    delivery_id: str,
    event_type: str,
    context: dict | None,
    actionable: bool,
) -> None:
    data = payload.setdefault("data", {})
    if not isinstance(data, dict):
        payload["data"] = data = {}
    if actionable:
        _with_actionable_base_tag(payload, event_type, context)
        return
    if str(data.get("tag") or data.get("notification_tag") or "").strip():
        return
    data["tag"] = f"rubise_receipt_{notification_delivery_digest(delivery_id)[:16]}"


def _action_ids_from_payload(payload: dict | None) -> list[str]:
    data = payload.get("data") if isinstance(payload, dict) and isinstance(payload.get("data"), dict) else {}
    actions = data.get("actions") if isinstance(data.get("actions"), list) else []
    ids: list[str] = []
    for action in actions:
        if not isinstance(action, dict):
            continue
        action_id = str(action.get("action") or "").strip()
        if action_id.startswith(_ACTIONABLE_ACTION_PREFIX):
            ids.append(action_id)
    return ids


def _discard_unbound_notification_actions(storage, hass, payload: dict | None) -> None:
    """Remove action records created for a delivery that will not be sent."""
    action_ids = _action_ids_from_payload(payload)
    if not action_ids:
        return
    actions = _actionable_config(storage).get("runtime", {}).get("actions", {})
    registry = secure_action_registry(hass)
    for action_id in action_ids:
        if isinstance(actions, dict):
            actions.pop(action_id, None)
        registry.invalidate_action(action_id)


async def _prepare_delivery_tracking(
    storage,
    hass,
    *,
    device_id: str,
    device: dict,
    prepared: dict,
    payload: dict,
    event_type: str,
    context: dict,
    target_type: str,
    history_id: str,
    actionable: bool,
    stable_delivery_id: str | None = None,
) -> tuple[str, list[str], str]:
    """Prepare receipt and action bindings for exactly one target."""
    receipt_requested, receipt_state = _should_request_companion_receipt(
        storage.data,
        device_id=device_id,
        dev=device,
        prepared=prepared,
    )
    delivery_id = ""
    if receipt_requested:
        delivery_id = stable_delivery_id or new_notification_delivery_id()
        if target_type in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
            _attach_companion_receipt_request(payload, delivery_id)
            _ensure_companion_receipt_tag(
                payload,
                delivery_id=delivery_id,
                event_type=event_type,
                context=context,
                actionable=actionable,
            )
        history = storage.data.get("notifications", {}).get("history") or {}
        await update_notification_history_receipt_request(
            storage,
            history_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id=delivery_id,
            expected_mobile_device_id=device_id,
            expected_device_aliases=_notification_device_receipt_aliases(
                device_id, device
            ),
            correlation=_notification_receipt_correlation(
                prepared, event_type, payload, actionable
            ),
            threshold_minutes=(
                history.get("receipt_threshold_minutes")
                if isinstance(history, dict)
                else None
            ),
        )
    else:
        await update_notification_history_receipt_request(
            storage,
            history_id,
            receipt_requested=False,
            receipt_state=receipt_state,
        )

    payload_action_ids = _action_ids_from_payload(payload)
    callback_correlation_id = ""
    if target_type in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP} and payload_action_ids:
        callback_correlation_id = delivery_id or new_notification_delivery_id()
        payload.setdefault("data", {})[
            "rubise_action_correlation_id"
        ] = callback_correlation_id
        payload.setdefault("data", {})["rubise_target_device_id"] = device_id
    await _bind_notification_actions_to_history(
        storage,
        payload_action_ids,
        history_id,
        callback_correlation_id=callback_correlation_id,
    )
    registry = secure_action_registry(hass)
    for payload_action_id in payload_action_ids:
        registry.set_delivery_context(
            payload_action_id,
            history_id=history_id,
            callback_correlation_id=callback_correlation_id,
        )
    return delivery_id, payload_action_ids, callback_correlation_id


async def _bind_notification_actions_to_history(
    storage,
    action_ids: list[str],
    history_id: str | None,
    *,
    callback_correlation_id: str | None = None,
) -> None:
    if not action_ids:
        return
    try:
        actionable = _actionable_config(storage)
        actions = actionable.get("runtime", {}).get("actions", {})
        changed = False
        for action_id in action_ids:
            record = actions.get(action_id)
            if (
                isinstance(record, dict)
                and history_id
                and record.get("notification_history_id") != history_id
            ):
                record["notification_history_id"] = history_id
                changed = True
            if isinstance(record, dict) and callback_correlation_id:
                correlation_hash = notification_delivery_digest(callback_correlation_id)
                if record.get("callback_correlation_hash") != correlation_hash:
                    record["callback_correlation_hash"] = correlation_hash
                    changed = True
        if changed:
            await _persist_soon(storage, "notification_action_binding")
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: failed to bind notification actions to history: %s", exc)


def _remember_action_delivery(storage, hass, action_ids: list[str], delivery_id: str) -> bool:
    """Note which phone notification carries these action buttons."""
    if not action_ids or not delivery_id:
        return False
    actions = _actionable_config(storage).get("runtime", {}).get("actions", {})
    registry = secure_action_registry(hass)
    changed = False
    for action_id in action_ids:
        registry.set_delivery_context(action_id, native_delivery_id=delivery_id)
        record = actions.get(action_id) if isinstance(actions, dict) else None
        if isinstance(record, dict) and record.get("native_delivery_id") != delivery_id:
            record["native_delivery_id"] = delivery_id
            changed = True
    return changed


def _action_result_link(kind: str, action: str, result: str, delivery_id: str | None) -> dict | None:
    """How a result relates to the phone notification whose button was pressed."""
    if not delivery_id:
        return None
    incident_stays_open = (
        _ALARM_INCIDENT_PIN_KINDS.get(kind) == "silence_siren"
        or action in {"silence_siren", "sos_acknowledge"}
        or "acknowledge" in str(kind or "")
    )
    return {
        "action_delivery_id": str(delivery_id),
        "action_keep_original": result != "success" or incident_stays_open,
        # A failed action leaves a ringing alarm ringing.
        "action_failed": result != "success",
    }


async def _persist_soon(storage, operation: str) -> None:
    """Persist delivery metadata without holding a send behind the write lock."""
    schedule_save = getattr(storage, "schedule_save", None)
    if callable(schedule_save):
        schedule_save(emit_config_changed=False, operation=operation, include_history=False)
        return
    await storage.save(emit_config_changed=False, include_history=False)


def _receipt_event_key(value: object) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(value or "").lower())


def _find_companion_delivery_id(value, *, depth: int = 4) -> str:
    if depth < 0:
        return ""
    delivery_keys = {
        _receipt_event_key(key)
        for key in (
            "rubise_delivery_id",
            "rubiseDeliveryId",
            "rubise_confirmation_id",
            "rubiseConfirmationId",
            "rubise_notification_id",
            "rubiseNotificationId",
            "rubise_action_correlation_id",
            "rubiseActionCorrelationId",
            "delivery_id",
            "deliveryId",
            "confirmation_id",
            "confirmationId",
        )
    }
    if isinstance(value, dict):
        for key, child in value.items():
            if _receipt_event_key(key) in delivery_keys:
                candidate = str(child or "").strip()
                if candidate:
                    return candidate
        for child in value.values():
            found = _find_companion_delivery_id(child, depth=depth - 1)
            if found:
                return found
    elif isinstance(value, list):
        for child in value:
            found = _find_companion_delivery_id(child, depth=depth - 1)
            if found:
                return found
    return ""


def _find_rubise_action_correlation_id(value, *, depth: int = 4) -> str:
    """Return only RUBISE''s explicit actionable callback correlation value."""
    if depth < 0:
        return ""
    keys = {
        _receipt_event_key("rubise_action_correlation_id"),
        _receipt_event_key("rubiseActionCorrelationId"),
    }
    if isinstance(value, dict):
        for key, child in value.items():
            if _receipt_event_key(key) in keys:
                candidate = str(child or "").strip()
                if candidate:
                    return candidate
        for child in value.values():
            found = _find_rubise_action_correlation_id(child, depth=depth - 1)
            if found:
                return found
    elif isinstance(value, (list, tuple)):
        for child in value:
            found = _find_rubise_action_correlation_id(child, depth=depth - 1)
            if found:
                return found
    return ""


def _find_rubise_action_target_id(value, *, depth: int = 4) -> str:
    """Return RUBISE''s explicit target binding when Companion echoes it."""
    if depth < 0:
        return ""
    keys = {
        _receipt_event_key("rubise_target_device_id"),
        _receipt_event_key("rubiseTargetDeviceId"),
    }
    if isinstance(value, dict):
        for key, child in value.items():
            if _receipt_event_key(key) in keys:
                candidate = str(child or "").strip()
                if candidate:
                    return candidate
        for child in value.values():
            found = _find_rubise_action_target_id(child, depth=depth - 1)
            if found:
                return found
    elif isinstance(value, (list, tuple)):
        for child in value:
            found = _find_rubise_action_target_id(child, depth=depth - 1)
            if found:
                return found
    return ""


def _companion_receipt_device_id(data: dict) -> str:
    candidates = _companion_receipt_device_ids(data)
    return candidates[0] if candidates else ""


def _companion_receipt_device_ids(data: dict) -> list[str]:
    keys = {
        _receipt_event_key(key)
        for key in (
            "device_id",
            "deviceId",
            "deviceID",
            "target_device_id",
            "targetDeviceId",
            "targetDeviceID",
            "source_device_id",
            "sourceDeviceId",
            "sourceDeviceID",
            "webhook_id",
            "webhookId",
            "webhookID",
            "mobile_app_device_id",
            "mobileAppDeviceId",
            "mobileAppDeviceID",
            "mobile_app_webhook_id",
            "mobileAppWebhookId",
            "mobileAppWebhookID",
            "device_name",
            "deviceName",
        )
    }
    candidates: list[str] = []
    seen: set[str] = set()

    def collect(value, *, depth: int = 4) -> None:
        if depth < 0:
            return
        if isinstance(value, dict):
            for key, child in value.items():
                if _receipt_event_key(key) in keys:
                    text = str(child or "").strip()
                    if text and text not in seen:
                        seen.add(text)
                        candidates.append(text)
                collect(child, depth=depth - 1)
        elif isinstance(value, list):
            for child in value[:12]:
                collect(child, depth=depth - 1)

    collect(data)
    return candidates


def _notification_device_receipt_aliases(device_id: str, dev: dict | None) -> list[str]:
    device = dev if isinstance(dev, dict) else {}
    aliases = [
        device_id,
        device.get("entity_id"),
        device.get("service"),
        f"notify.{device.get('service')}" if device.get("service") else None,
        device.get("name"),
        device.get("ha_device_id"),
        device.get("device_id"),
        device.get("webhook_id"),
        device.get("mobile_app_device_id"),
        device.get("mobile_app_webhook_id"),
    ]
    runtime = device.get("runtime") if isinstance(device.get("runtime"), dict) else {}
    details = runtime.get("detected_platform_details") if isinstance(runtime.get("detected_platform_details"), dict) else {}
    aliases.extend([
        details.get("matched_device_id"),
        details.get("webhook_id"),
        details.get("device_id"),
        details.get("mobile_app_device_id"),
    ])
    settings = device.get("settings") if isinstance(device.get("settings"), dict) else {}
    aliases.extend([
        settings.get("mobile_app_device_id"),
        settings.get("webhook_id"),
    ])
    clean: list[str] = []
    seen: set[str] = set()
    for value in aliases:
        text = str(value or "").strip()
        if not text or text in seen:
            continue
        seen.add(text)
        clean.append(text)
    return clean


def _payload_receipt_tag(payload: dict | None) -> str:
    data = payload.get("data") if isinstance(payload, dict) and isinstance(payload.get("data"), dict) else {}
    for key in ("tag", "notification_tag"):
        value = str(data.get(key) or "").strip()
        if value:
            return value
    return ""


def _notification_receipt_correlation(prepared: dict, event_type: str, payload: dict, actionable: bool) -> dict:
    return build_receipt_correlation(
        title=(prepared or {}).get("title"),
        message=(prepared or {}).get("message"),
        tag=_payload_receipt_tag(payload),
        event_type=event_type,
        actionable=actionable,
    )


def _template_action_label(prepared: dict, key: str, fallback: str) -> str:
    actions = (
        (prepared.get("template") or {})
        .get("rendered", {})
        .get("actions", {})
    )
    label = str(actions.get(key) or "").strip() if isinstance(actions, dict) else ""

    if label:
        return label[:32]
    language = (
        (prepared.get("template") or {}).get("language")
        or (prepared.get("settings") or {}).get("language")
        or "en"
    )
    return get_notification_action_label(language, key, fallback)[:32]


def _notification_lock_screen_presentation(
    event_type: str,
    context: dict | None,
    prepared: dict,
) -> dict:
    settings = prepared.get("settings") if isinstance(prepared.get("settings"), dict) else {}
    configured_mode = normalize_notification_lock_screen_privacy(
        settings.get("lock_screen_privacy"),
        fallback="full",
    )
    event_id = str(event_type or "").strip().lower()
    duress = is_duress_notification(event_id, context)
    severity = normalize_notification_severity(
        (prepared.get("delivery_context") or {}).get("severity"),
        fallback="warning",
    )
    sensitive = duress or severity in {"critical", "emergency"} or any(
        marker in event_id
        for marker in ("alarm", "sos", "panic", "pin", "security", "sensor")
    )
    classification = "duress" if duress else "sensitive" if sensitive else "ordinary"
    effective_mode = configured_mode
    if duress:
        effective_mode = "generic"
    elif configured_mode == "hide_sensitive":
        effective_mode = "generic" if sensitive else "full"
    elif configured_mode == "hide_names":
        effective_mode = "generic"

    return {
        "mode": configured_mode,
        "effective_mode": effective_mode,
        "classification": classification,
        "public_title": "RUBISE Home Alarm",
        "public_body": _template_action_label(prepared, "open_rubise", "Open RUBISE"),
        "actions_allowed": effective_mode == "full",
        "media_allowed": effective_mode == "full" and not duress,
    }


def _target_lock_screen_presentation(
    devices: dict,
    device_id: str,
    dev: dict,
    target_type: str,
    event_type: str,
    context: dict | None,
    prepared: dict,
) -> dict:
    """The lock-screen privacy one target uses.

    A Companion target applies its own setting. When it is the Companion copy
    of a phone that moved to RUBISE (a RUBISE target records it in
    migrated_from_target_id), the stricter of the two settings applies, so
    the phone's own RUBISE choice also covers the Companion copy.
    """
    privacy = _notification_lock_screen_presentation(event_type, context, prepared)
    if target_type != TARGET_MOBILE_APP or not isinstance(devices, dict):
        return privacy

    def companion_view(value: dict) -> dict:
        # Only the person's setting hides a Companion alert's text. A RUBISE
        # phone also shows duress generically on the lock screen, but the
        # Companion copy has no app view behind it, so a helper would be left
        # with no details; duress wording is already neutral.
        if value["classification"] == "duress" and value["mode"] == "full":
            return {**value, "effective_mode": "full"}
        return value

    privacy = companion_view(privacy)
    for other in devices.values():
        if (not isinstance(other, dict)
                or str(other.get("migrated_from_target_id") or "") != str(device_id)
                or normalize_target_type(other.get("target_type"), service=other.get("service")) != TARGET_RUBISE_NATIVE_APP):
            continue
        linked_settings = other.get("settings") if isinstance(other.get("settings"), dict) else {}
        linked = companion_view(_notification_lock_screen_presentation(event_type, context, {
            **prepared,
            "settings": {**_dict_or_empty(prepared.get("settings")),
                         "lock_screen_privacy": linked_settings.get("lock_screen_privacy")},
        }))
        if linked["effective_mode"] != "full" and privacy["effective_mode"] == "full":
            privacy = linked
    return privacy


_COMPANION_MEDIA_KEYS = ("image", "video", "audio", "attachment")


def _apply_companion_lock_screen_privacy(payload: dict, privacy: dict | None) -> bool:
    """Put generic text in a Companion alert when privacy hides its content.

    The Companion apps cannot hide lock-screen content on their own, so the
    title and message themselves become the generic text, and buttons and
    media are left out, as for a RUBISE phone. Returns True when applied.
    """
    if not isinstance(payload, dict) or not isinstance(privacy, dict):
        return False
    if privacy.get("effective_mode", "full") == "full":
        return False
    payload["title"] = str(privacy.get("public_title") or "RUBISE Home Alarm")
    payload["message"] = str(privacy.get("public_body") or "Open RUBISE")
    data = payload.get("data")
    if isinstance(data, dict):
        data.pop("subtitle", None)
        for key in _COMPANION_MEDIA_KEYS:
            data.pop(key, None)
    return True


def _duress_pin_result(result: dict) -> dict:
    """Keyword for the confirmation when a typed PIN turned out to be a duress PIN."""
    duress = result.get("accepted") and is_duress_notification(
        "", {"profile": result.get("sos_profile"), "behavior": result.get("sos_behavior")},
    )
    return {"duress": True} if duress else {}


def _action_id(kind: str, incident_id: str | None = None) -> str:
    prefix = _ACTION_KIND_PREFIXES.get(kind, f"{_ACTIONABLE_ACTION_PREFIX}ACTION")
    suffix = secrets.token_urlsafe(8).replace("-", "_")
    return f"{prefix}_{suffix}"


def _notification_action_requires_pin(record: dict | None) -> bool:
    if not isinstance(record, dict):
        return False
    kind = str(record.get("kind") or "").strip()
    return (
        kind in _PIN_PROTECTED_ACTION_KINDS
        or bool(record.get("requires_pin"))
        or bool(record.get("requires_admin_pin"))
    )


# Hard storage bound for incident-bound PIN action records.
_PIN_ACTION_MAX_AGE_SECONDS = 7 * 86400
# PIN actions with no incident to bind to (for example a departure quick-arm).
_UNBOUND_PIN_ACTION_SECONDS = 600


# An alarm that keeps repeating replaces its alert on the phone. A few older
# buttons stay valid in case the newest alert did not arrive.
_MAX_UNUSED_PIN_ACTIONS = 3
# After an incident ends its buttons can only explain that it ended.
_ENDED_PIN_ACTION_SECONDS = 3600


def _drop_replaced_pin_actions(actions: dict, record: dict) -> None:
    """Keep only the newest unused buttons like this one for its incident."""
    fields = ("kind", "event_type", "target_device_id", "incident_id", "entry_delay_id")
    if not record["incident_id"] and not record["entry_delay_id"]:
        return
    alike = [
        action_id for action_id, other in actions.items()
        if isinstance(other, dict) and not other.get("used_at")
        and all(other.get(field) == record[field] for field in fields)
    ]
    for action_id in alike[:-_MAX_UNUSED_PIN_ACTIONS]:
        actions.pop(action_id, None)


def _retire_incident_actions(storage, incident_id: str | None) -> None:
    """Let the PIN buttons of an ended incident expire soon instead of in a week."""
    incident = str(incident_id or "").strip()
    actions = _actionable_config(storage)["runtime"].get("actions")
    if not incident or not isinstance(actions, dict):
        return
    end = utcnow() + timedelta(seconds=_ENDED_PIN_ACTION_SECONDS)
    for record in actions.values():
        if not isinstance(record, dict) or incident not in {record.get("incident_id"), record.get("entry_delay_id")}:
            continue
        expires = parse_utc_timestamp(record.get("expires_at"))
        if expires is None or expires > end:
            record["expires_at"] = end.isoformat(timespec="seconds")


def _prune_action_records(actionable: dict, now=None) -> None:
    runtime = actionable.setdefault("runtime", {})
    actions = runtime.setdefault("actions", {})
    if not isinstance(actions, dict):
        runtime["actions"] = {}
        return
    now = now or utcnow()
    kept: dict = {}
    for action_id, record in actions.items():
        if not isinstance(record, dict):
            continue
        if _notification_action_requires_pin(record):
            # Incident-bound PIN buttons stay usable for the whole incident
            # (reminders, escalation); validity is re-checked at execution.
            # Storage is still bounded: used or week-old records go.
            record["durable_pin_action"] = True
            created = parse_utc_timestamp(record.get("created_at"))
            used = parse_utc_timestamp(record.get("used_at"))
            expires = parse_utc_timestamp(record.get("expires_at"))
            if (used and (now - used).total_seconds() > 300) or (expires and expires < now) or (
                    created and (now - created).total_seconds() > _PIN_ACTION_MAX_AGE_SECONDS):
                continue
            kept[str(action_id)] = record
            continue
        expires = parse_utc_timestamp(record.get("expires_at"))
        used = parse_utc_timestamp(record.get("used_at"))
        if expires and expires < now:
            continue
        if used and (now - used).total_seconds() > 300:
            continue
        kept[str(action_id)] = record
    non_pin_items = [
        (action_id, record)
        for action_id, record in kept.items()
        if not _notification_action_requires_pin(record)
    ]
    if len(non_pin_items) > 100:
        ordered = sorted(
            non_pin_items,
            key=lambda item: str(item[1].get("created_at") or ""),
            reverse=True,
        )
        keep_non_pin = {action_id for action_id, _record in ordered[:100]}
        kept = {
            action_id: record
            for action_id, record in kept.items()
            if _notification_action_requires_pin(record) or action_id in keep_non_pin
        }
    runtime["actions"] = kept


def _register_notification_action(
    storage,
    *,
    kind: str,
    event_type: str,
    device_id: str,
    expiration_seconds: int | None,
    incident_id: str | None = None,
    entry_delay_id: str | None = None,
    profile: str | None = None,
    behavior: str | None = None,
    requires_pin: bool = False,
    requires_admin_pin: bool = False,
    trusted_device_only: bool = False,
    metadata: dict | None = None,
) -> str:
    actionable = _actionable_config(storage)
    now = utcnow()
    _prune_action_records(actionable, now)
    action_id = _action_id(kind, incident_id)
    durable_pin_action = bool(
        kind in _PIN_PROTECTED_ACTION_KINDS
        or requires_pin
        or requires_admin_pin
    )
    configured_expiration = int(expiration_seconds or 0)
    bound_to_incident = bool(str(incident_id or "").strip() or str(entry_delay_id or "").strip())
    if durable_pin_action and bound_to_incident:
        # Valid for exactly as long as its incident (checked at execution).
        expires = None
    elif durable_pin_action:
        expires = now + timedelta(
            seconds=max(60, min(_UNBOUND_PIN_ACTION_SECONDS, configured_expiration or _UNBOUND_PIN_ACTION_SECONDS))
        )
    elif configured_expiration <= 0:
        expires = None
    else:
        expires = now + timedelta(seconds=max(60, min(604800, configured_expiration)))
    actions = actionable.setdefault("runtime", {}).setdefault("actions", {})
    actions[action_id] = {
        "id": action_id,
        "kind": kind,
        "event_type": event_type,
        "target_device_id": str(device_id),
        "incident_id": str(incident_id or ""),
        "entry_delay_id": str(entry_delay_id or ""),
        "profile": str(profile or ""),
        "behavior": str(behavior or ""),
        "requires_pin": bool(requires_pin),
        "requires_admin_pin": bool(requires_admin_pin),
        "trusted_device_only": bool(trusted_device_only),
        "metadata": {
            str(k): str(v)
            for k, v in (metadata or {}).items()
            if v is not None and str(k)[:1] != "_"
        },
        "durable_pin_action": durable_pin_action,
        "created_at": now.isoformat(timespec="seconds"),
        "expires_at": expires.isoformat(timespec="seconds") if expires else None,
        "used_at": None,
        "result": None,
    }
    if durable_pin_action:
        _drop_replaced_pin_actions(actions, actions[action_id])
    return action_id


def _register_secure_notification_action(
    hass: HomeAssistant,
    storage,
    *,
    device_id: str,
    device: dict,
    logical_action: str,
    kind: str,
    event_type: str,
    expiration_seconds: int | None,
    incident_id: str = "",
    entry_delay_id: str = "",
    metadata: dict | None = None,
) -> tuple[str | None, str, dict]:
    """Resolve security policy and create a runtime grant when eligible.

    Returns ``(action_id, authorization_method, resolution)``. A missing action
    id means the protected action must be omitted rather than sent insecurely.
    """
    resolution = resolve_companion_action_policy(
        storage, device_id, device, logical_action
    )
    policy = str(resolution.get("policy") or "rubise_pin")
    security = companion_device_security(device_id, device)
    setup_secure = (
        security.get("usage_profile") == "personal"
        and security.get("secure_action_enabled") is True
    )
    transport_dead = companion_secure_transport_unavailable(device_id, device)
    if policy == "owner_credential":
        managed_id = str(device.get("rubise_mobile_device_id") or "")
        authority = hass.data.get(DOMAIN, {}).get("profile_auth") if hass else None
        if (not managed_id or not callable(getattr(authority, "async_verify_command_owner", None))
                or not authority.has_device_authority(managed_id)):
            return None, "blocked", resolution
        action_id, _grant = secure_action_registry(hass).create(
            target_id=device_id, user_id=str(security.get("assigned_user_id") or ""),
            action=logical_action, kind=kind, event_type=event_type,
            incident_id=incident_id, entry_delay_id=entry_delay_id,
            assignment_revision=str(security.get("assignment_revision") or ""),
            source_aliases=companion_device_source_aliases(device_id, device),
            metadata=metadata, ttl_seconds=expiration_seconds,
        )
        return action_id, "owner_credential", resolution
    if policy in {"secure_device", "secure_device_with_pin_fallback"}:
        # Setup is the grant decision. Live readiness / registry misses must
        # not swap a configured Pixel 9 onto the PIN path. PIN fallback is
        # only for a critical transport drop.
        if setup_secure and hass is not None and not transport_dead:
            action_id, _grant = secure_action_registry(hass).create(
                target_id=device_id,
                user_id=str(security.get("assigned_user_id") or ""),
                action=logical_action,
                kind=kind,
                event_type=event_type,
                incident_id=incident_id,
                entry_delay_id=entry_delay_id,
                assignment_revision=str(security.get("assignment_revision") or ""),
                source_aliases=companion_device_source_aliases(device_id, device),
                metadata=metadata,
                ttl_seconds=expiration_seconds,
            )
            return action_id, "secure_device", resolution
        if not resolution.get("fallback"):
            return None, "blocked", resolution
    if policy == "unavailable":
        return None, "blocked", resolution
    # Legacy PIN action registration is deliberately unchanged.
    action_id = _register_notification_action(
        storage,
        kind=kind,
        event_type=event_type,
        device_id=device_id,
        expiration_seconds=expiration_seconds,
        incident_id=incident_id,
        entry_delay_id=entry_delay_id,
        requires_pin=True,
    )
    return action_id, "rubise_pin", resolution


def _action_button(
    action_id: str,
    title: str,
    *,
    requires_text: bool = False,
    text_button_title: str | None = None,
    text_placeholder: str | None = None,
    authentication_required: bool = True,
    platform: str = "unknown",
    semantic_kind: str = "open",
    authorization: str | None = None,
) -> dict:
    platform = normalize_notification_platform(platform, fallback="unknown") or "unknown"
    action = {
        "action": action_id,
        "title": title,
        "rubise_semantic_kind": semantic_kind,
        "rubise_authorization": authorization or (
            "shared_pin" if requires_text else
            "always_authenticate" if authentication_required else
            "unlocked_device_fast"
        ),
    }
    if authentication_required and platform in {"android", "ios"}:
        # Keep the documented semantic type in RUBISE's internal action model.
        # The final platform adapter below owns any transport-specific
        # conversion, so an upstream bridge change remains isolated there.
        action["authenticationRequired"] = True
    if requires_text:
        action.update({
            "behavior": "textInput",
            "textInputPlaceholder": text_placeholder or "PIN",
        })
        if platform == "ios":
            action["textInputButtonTitle"] = text_button_title or title
    return action


def _open_rubise_action(title: str, uri: str) -> dict:
    return {
        "action": "URI",
        "title": title,
        "uri": uri or "/lovelace",
        "rubise_semantic_kind": "open",
        "rubise_authorization": "open_only",
    }


def _sanitize_actionable_mobile_payload(payload: dict, platform: str) -> None:
    """Keep actionable data within the documented Companion platform contract.

    Platform detection can legitimately be unknown during registry startup or
    after a Companion re-registration.  Mixing iOS ``push`` options with
    Android channel options makes that uncertainty unsafe: the remote push
    gateway may reject the complete notification instead of ignoring the
    foreign fields.  Unknown targets therefore receive only the common action
    contract and normal OS notification behaviour.
    """
    data = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(data, dict):
        return
    normalized = normalize_notification_platform(platform, fallback="unknown") or "unknown"
    if normalized != "ios":
        data.pop("push", None)
    if normalized != "android":
        data.pop("android", None)
        data.pop("channel", None)
    if normalized == "unknown":
        data.pop("priority", None)
        data.pop("ttl", None)
    actions = data.get("actions") if isinstance(data.get("actions"), list) else []
    valid_actions: list[dict] = []
    for action in actions:
        if not isinstance(action, dict):
            continue
        action_key = str(action.get("action") or "").strip()
        title = str(action.get("title") or "").strip()
        if not action_key or not title:
            continue
        # Home Assistant's Android push bridge flattens these fields into
        # Firebase's string-only data map. Enforce that wire contract here as
        # the final boundary so a boolean introduced by any current or future
        # secure/PIN/SOS action builder cannot make the complete push fail.
        action["action"] = action_key
        action["title"] = title
        for key in ("uri", "behavior", "activationMode", "icon"):
            if key in action:
                action[key] = str(action.get(key) or "")
        raw_authentication = action.get("authenticationRequired")
        authentication_required = (
            raw_authentication is True
            or str(raw_authentication or "").strip().lower() == "true"
        )
        if normalized == "android":
            if authentication_required:
                action["authenticationRequired"] = "true"
            else:
                action.pop("authenticationRequired", None)
        elif normalized == "ios":
            if authentication_required:
                action["authenticationRequired"] = True
            else:
                action.pop("authenticationRequired", None)
        else:
            # Platform-specific authentication fields are unsafe when target
            # discovery has not established which Companion contract applies.
            if (action.get("rubise_semantic_kind") in UNLOCK_REQUIRED_SEMANTICS
                    and action.get("rubise_authorization") != "shared_pin"):
                # The unlock requirement cannot be expressed for an unknown
                # Companion platform: never offer a disarm/clear button that a
                # locked phone could press. PIN buttons carry their own check.
                continue
            action.pop("authenticationRequired", None)
        if normalized != "ios":
            action.pop("textInputButtonTitle", None)
            action.pop("textInputPlaceholder", None)
        valid_actions.append(action)
    if actions or "actions" in data:
        data["actions"] = valid_actions


def _notification_action_tag(event_type: str, context: dict | None) -> str:
    ctx = context if isinstance(context, dict) else {}
    incident_id = str(ctx.get("incident_id") or "").strip()
    sensor_id = str(ctx.get("sensor_id") or ctx.get("sensor") or ctx.get("sensor_name") or "").strip()
    suffix = incident_id or sensor_id or event_type
    suffix = re.sub(r"[^A-Za-z0-9_]+", "_", suffix).strip("_")[:48]
    return f"rubise_{event_type}_{suffix or 'notification'}"


def _with_actionable_base_tag(payload: dict, event_type: str, context: dict | None) -> dict:
    data = payload.setdefault("data", {})
    if isinstance(data, dict):
        data.setdefault("tag", _notification_action_tag(event_type, context))
    return payload


def _plain_notification_payload(payload: dict) -> dict:
    plain = copy.deepcopy(payload)
    data = plain.get("data")
    if isinstance(data, dict):
        data.pop("actions", None)
        native_envelope = data.get("rubise_native_envelope")
        if isinstance(native_envelope, dict):
            # A transport fallback must be genuinely non-actionable. Leaving
            # opaque actions in the RUBISE envelope would preserve authority
            # even though the Companion-compatible action list was removed.
            native_envelope["actions"] = []
            native_envelope["actionable"] = False
        # Delivery receipts are transport evidence, not action authority.
        # Preserve their correlation on a plain fallback while removing the
        # single-use action callback binding.
        data.pop("rubise_action_correlation_id", None)
    return plain


def _maybe_add_actionable_payload(
    storage,
    device_id: str,
    dev: dict,
    event_type: str,
    context: dict | None,
    prepared: dict,
    *,
    hass: HomeAssistant | None = None,
) -> bool:
    """Attach mobile-app action buttons when explicitly enabled.

    Any failure here leaves the original notification payload intact.
    """
    try:
        notifications = storage.data.setdefault("notifications", {}) if hasattr(storage, "data") else {}
        actionable = _actionable_config(storage)
        offer_context = context if isinstance(context, dict) else {}
        departure_offer = event_type == _DEPARTURE_ARM_OFFER_EVENT and str(
            offer_context.get("departure_arm_offer_id") or ""
        ).startswith(_DEPARTURE_ARM_OFFER_PREFIX)
        quick_arm_event = event_type == "phone_departure_quick_arm_prompt" or departure_offer
        actionable_test = event_type == "notification_action_test"
        smart_arm_question = event_type == _SMART_ARM_CONFIRM_EVENT
        if (
            not quick_arm_event
            and not smart_arm_question
            and not actionable_test
            and not actionable.get("enabled")
        ) or not _is_mobile_app_target(device_id, dev):
            return False
        payload = prepared.get("payload") if isinstance(prepared.get("payload"), dict) else None
        if not payload:
            return False
        data = payload.setdefault("data", {})
        if not isinstance(data, dict):
            return False
        platform = normalize_notification_platform(
            (prepared.get("policy") or {}).get("platform"),
            fallback=_device_platform(dev),
        ) or "unknown"
        if platform == "android":

            # Android actionable notifications use top-level mobile_app data such
            # as priority/channel/actions.  Keep iOS-only push sound fields out
            # of the action payload so a companion-app rejection does not take
            # the whole notification down.
            data.pop("push", None)
        actions: list[dict] = []
        ctx = context if isinstance(context, dict) else {}
        if ctx.get("is_reminder"):
            reminder_cfg = notifications.get("reminder") if isinstance(notifications.get("reminder"), dict) else {}
            if reminder_cfg.get("actionable_reminder") is False:
                return False
        open_uri = str(actionable.get("open_rubise_uri") or "/lovelace").strip() or "/lovelace"
        # An escalation replaces the incident's alert on the phone, so it must
        # offer the same buttons. Duress escalations stay discreet, without any.
        event_type = _RING_THROUGH_POLICY_KEYS.get(event_type, event_type)

        if actionable_test:
            # Exercise the two contracts that URI-only tests cannot validate:
            # an authenticated callback and an unauthenticated text-input
            # callback. Both records are diagnostic no-ops and can never
            # operate the alarm; the entered text is deliberately ignored.
            protected_test_id = _register_notification_action(
                storage,
                kind="notification_action_test_protected",
                event_type=event_type,
                device_id=device_id,
                expiration_seconds=600,
                requires_pin=False,
                metadata={"test_variant": "protected"},
            )
            pin_input_test_id = _register_notification_action(
                storage,
                kind="notification_action_test_pin_input",
                event_type=event_type,
                device_id=device_id,
                expiration_seconds=600,
                requires_pin=False,
                metadata={"test_variant": "pin_input"},
            )
            actions.append(_action_button(
                protected_test_id,
                "Confirm protected action",
                authentication_required=True,
                platform=platform,
            ))
            actions.append(_action_button(
                pin_input_test_id,
                "Test PIN input",
                requires_text=True,
                text_button_title="Submit test",
                text_placeholder="Test input (not saved)",
                authentication_required=False,
                platform=platform,
            ))
            actions.append(_open_rubise_action(
                _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                open_uri,
            ))

        elif quick_arm_event:
            authentication = str(ctx.get("quick_arm_authentication") or "pin_required").strip()
            # An offer can reach several phones; only Quick Arm's own may skip the PIN.
            no_pin = authentication == "no_pin" and (
                not departure_offer or device_id == str(ctx.get("quick_arm_device_id") or "")
            )
            kind = "phone_departure_quick_arm_trusted" if no_pin else "phone_departure_quick_arm_pin"
            target_action = str(ctx.get("target_action") or "arm_away")
            if no_pin:
                action_id = _register_notification_action(
                    storage,
                    kind=kind,
                    event_type=event_type,
                    device_id=device_id,
                    expiration_seconds=900,
                    profile=str(ctx.get("profile_id") or ""),
                    requires_pin=False,
                    trusted_device_only=True,
                    metadata={
                        "profile_id": ctx.get("profile_id"),
                        "profile_name": ctx.get("profile_name"),
                        "episode_id": ctx.get("episode_id"),
                        "target_action": target_action,
                        "assigned_user_id": ctx.get("assigned_user_id"),
                        "mode_label": ctx.get("mode_label"),
                        "departure_actor_name": ctx.get("departure_actor_name") or ctx.get("departure_actor") or ctx.get("departure_entity_name"),
                        "departure_actor_type": ctx.get("departure_actor_type"),
                        "departure_actor_source": ctx.get("departure_actor_source"),
                        "departure_person_name": ctx.get("departure_person_name"),
                        "departure_device_name": ctx.get("departure_device_name"),
                        "departure_trigger_entity_id": ctx.get("departure_trigger_entity_id") or ctx.get("departure_entity"),
                        "departure_subject_names": ctx.get("departure_subject_names"),
                        "departure_subject_count": ctx.get("departure_subject_count"),
                        "departure_action_type": ctx.get("departure_action_type"),
                        "departure_trigger_policy": ctx.get("departure_trigger_policy"),
                        "departure_home_zone_name": ctx.get("departure_home_zone_name"),
                    },
                )
                authorization_method = "trusted_device"
            else:
                action_id, authorization_method, _resolution = _register_secure_notification_action(
                    hass,
                    storage,
                    device_id=device_id,
                    device=dev,
                    logical_action=target_action,
                    kind=kind,
                    event_type=event_type,
                    expiration_seconds=900,
                    metadata={
                        "profile_id": ctx.get("profile_id"),
                        "episode_id": ctx.get("episode_id"),
                        "target_action": target_action,
                    },
                )
                if action_id and authorization_method == "rubise_pin":
                    action_record = _actionable_config(storage).get("runtime", {}).get("actions", {}).get(action_id)
                    if isinstance(action_record, dict):
                        action_record["profile"] = str(ctx.get("profile_id") or "")
                        action_record["metadata"] = {
                    "profile_id": ctx.get("profile_id"),
                    "profile_name": ctx.get("profile_name"),
                    "episode_id": ctx.get("episode_id"),
                    "target_action": target_action,
                    "assigned_user_id": ctx.get("assigned_user_id"),
                    "mode_label": ctx.get("mode_label"),
                    "departure_actor_name": ctx.get("departure_actor_name") or ctx.get("departure_actor") or ctx.get("departure_entity_name"),
                    "departure_actor_type": ctx.get("departure_actor_type"),
                    "departure_actor_source": ctx.get("departure_actor_source"),
                    "departure_person_name": ctx.get("departure_person_name"),
                    "departure_device_name": ctx.get("departure_device_name"),
                    "departure_trigger_entity_id": ctx.get("departure_trigger_entity_id") or ctx.get("departure_entity"),
                    "departure_subject_names": ctx.get("departure_subject_names"),
                    "departure_subject_count": ctx.get("departure_subject_count"),
                    "departure_action_type": ctx.get("departure_action_type"),
                    "departure_trigger_policy": ctx.get("departure_trigger_policy"),
                    "departure_home_zone_name": ctx.get("departure_home_zone_name"),
                        }
            action_title = (
                _template_action_label(prepared, "arm_now", "Arm now") if departure_offer
                else _template_action_label(
                    prepared,
                    "arm",
                    f"Arm {str(ctx.get('mode_label') or 'Away')}",
                )
            )
            if action_id:
                secure = authorization_method in {"secure_device", "owner_credential"}
                actions.append(_action_button(
                    action_id,
                    action_title,
                    requires_text=not no_pin and not secure,
                    text_button_title=action_title,
                    text_placeholder="Alarm PIN",
                    authentication_required=not no_pin,
                    platform=platform,
                    semantic_kind=target_action,
                    authorization=(
                        "unlocked_device_fast" if no_pin else
                        "owner_credential" if authorization_method == "owner_credential" else
                        "always_authenticate" if secure else
                        "shared_pin"
                    ),
                ))
            actions.append(_open_rubise_action(
                _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                open_uri,
            ))

        elif smart_arm_question:
            target_action = str(ctx.get("target_action") or "")
            metadata = {
                "smart_arm_rule_id": ctx.get("smart_arm_rule_id"),
                "smart_arm_confirmation_id": ctx.get("smart_arm_confirmation_id"),
                "target_action": target_action,
                "mode_label": ctx.get("mode_label"),
            }
            action_id, authorization_method, _resolution = _register_secure_notification_action(
                hass,
                storage,
                device_id=device_id,
                device=dev,
                logical_action=target_action,
                kind=_SMART_ARM_CONFIRM_KIND,
                event_type=event_type,
                expiration_seconds=600,
                metadata=metadata,
            )
            if action_id and authorization_method == "rubise_pin":
                action_record = _actionable_config(storage).get("runtime", {}).get("actions", {}).get(action_id)
                if isinstance(action_record, dict):
                    action_record["metadata"] = metadata
            if action_id:
                secure = authorization_method in {"secure_device", "owner_credential"}
                action_title = _template_action_label(
                    prepared, "arm", f"Arm {str(ctx.get('mode_label') or '')}".strip(),
                )
                actions.append(_action_button(
                    action_id,
                    action_title,
                    requires_text=not secure,
                    text_button_title=action_title,
                    text_placeholder="Alarm PIN",
                    platform=platform,
                    semantic_kind=target_action,
                    authorization=(
                        "owner_credential" if authorization_method == "owner_credential" else
                        "always_authenticate" if secure else
                        "shared_pin"
                    ),
                ))
            actions.append(_open_rubise_action(
                _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                open_uri,
            ))

        elif event_type == "alarm_triggered" or event_type in _ALARM_REMINDER_EVENTS:
            alarm = actionable.get("alarm") if isinstance(actionable.get("alarm"), dict) else {}
            if not alarm.get("enabled"):
                return False
            is_alarm_reminder = bool(ctx.get("is_reminder")) or event_type in _ALARM_REMINDER_EVENTS
            if is_alarm_reminder and not alarm.get("show_actions_on_reminders", True):
                return False
            expiration = int(alarm.get("action_expiration_seconds") or 0)
            if alarm.get("show_disarm_with_pin", True):
                action_kind = "alarm_reminder_disarm_pin" if is_alarm_reminder else "alarm_disarm_pin"
                incident_id = str(ctx.get("incident_id") or ctx.get("alarm_incident_id") or "").strip()
                action_id, authorization_method, _resolution = _register_secure_notification_action(
                    hass,
                    storage,
                    device_id=device_id,
                    device=dev,
                    logical_action="disarm",
                    kind=action_kind,
                    event_type=event_type,
                    expiration_seconds=expiration,
                    incident_id=incident_id,
                )
                if action_id:
                    secure = authorization_method in {"secure_device", "owner_credential"}
                    label_key = "disarm" if secure else "disarm_with_pin"
                    fallback_label = "Disarm" if secure else "Disarm with PIN"
                    action_title = _template_action_label(prepared, label_key, fallback_label)
                    actions.append(_action_button(
                        action_id,
                        action_title,
                        requires_text=not secure,
                        text_button_title=action_title,
                        text_placeholder="Alarm PIN",
                        authentication_required=True if secure else bool(alarm.get("require_device_unlock", True)),
                        platform=platform,
                        semantic_kind="disarm",
                        authorization=("owner_credential" if authorization_method == "owner_credential"
                                       else "always_authenticate" if secure else "shared_pin"),
                    ))
            incident_id = str(ctx.get("incident_id") or ctx.get("alarm_incident_id") or "").strip()
            for logical, toggle, pin_kind, reminder_kind, label_key, fallback in (
                ("silence_siren", "show_silence_siren", "alarm_silence_pin", "alarm_reminder_silence_pin",
                 "silence_siren", "Silence siren"),
                ("false_alarm", "show_false_alarm", "alarm_false_alarm_pin", "alarm_reminder_false_alarm_pin",
                 "false_alarm", "False alarm"),
            ):
                # Bound to this incident: valid for its reminders and
                # escalations, never after it ends.
                if not alarm.get(toggle, True) or not incident_id:
                    continue
                action_id, authorization_method, _resolution = _register_secure_notification_action(
                    hass,
                    storage,
                    device_id=device_id,
                    device=dev,
                    logical_action=logical,
                    kind=reminder_kind if is_alarm_reminder else pin_kind,
                    event_type=event_type,
                    expiration_seconds=expiration,
                    incident_id=incident_id,
                )
                if not action_id:
                    continue
                secure = authorization_method in {"secure_device", "owner_credential"}
                action_title = _template_action_label(
                    prepared,
                    label_key if secure else f"{label_key}_with_pin",
                    fallback if secure else f"{fallback} (PIN)",
                )
                actions.append(_action_button(
                    action_id,
                    action_title,
                    requires_text=not secure,
                    text_button_title=action_title,
                    text_placeholder="Alarm PIN",
                    authentication_required=True,
                    platform=platform,
                    semantic_kind=logical,
                    authorization=("owner_credential" if authorization_method == "owner_credential"
                                   else "always_authenticate" if secure else "shared_pin"),
                ))
            if alarm.get("show_open_rubise", True):
                actions.append(_open_rubise_action(
                    _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                    open_uri,
                ))

        elif event_type == "entry_delay_started":
            entry_delay = actionable.get("entry_delay") if isinstance(actionable.get("entry_delay"), dict) else {}
            if not entry_delay.get("enabled"):
                return False
            expiration = int(entry_delay.get("action_expiration_seconds") or 0)
            if entry_delay.get("show_disarm_with_pin", True):
                entry_delay_id = str(ctx.get("entry_delay_id") or "")
                action_id, authorization_method, _resolution = _register_secure_notification_action(
                    hass,
                    storage,
                    device_id=device_id,
                    device=dev,
                    logical_action="disarm",
                    kind="entry_delay_disarm_pin",
                    event_type=event_type,
                    expiration_seconds=expiration,
                    entry_delay_id=entry_delay_id,
                )
                if action_id:
                    secure = authorization_method in {"secure_device", "owner_credential"}
                    label_key = "disarm" if secure else "disarm_with_pin"
                    fallback_label = "Disarm" if secure else "Disarm with PIN"
                    action_title = _template_action_label(prepared, label_key, fallback_label)
                    actions.append(_action_button(
                        action_id,
                        action_title,
                        requires_text=not secure,
                        text_button_title=action_title,
                        text_placeholder="Alarm PIN",
                        authentication_required=True if secure else bool(entry_delay.get("require_device_unlock", True)),
                        platform=platform,
                        semantic_kind="disarm",
                        authorization=("owner_credential" if authorization_method == "owner_credential"
                                       else "always_authenticate" if secure else "shared_pin"),
                    ))
            if entry_delay.get("show_open_rubise", True):
                actions.append(_open_rubise_action(
                    _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                    open_uri,
                ))

        elif event_type == "sos_triggered":
            sos = actionable.get("sos") if isinstance(actionable.get("sos"), dict) else {}
            if not sos.get("enabled"):
                return False
            if ctx.get("is_reminder") and not sos.get("show_actions_on_reminders", True):
                return False
            incident_id = str(ctx.get("incident_id") or "").strip()
            expiration = int(sos.get("action_expiration_seconds") or 0)
            profile = str(ctx.get("profile") or "").strip()
            behavior = str(ctx.get("behavior") or "").strip()
            require_unlock = bool(sos.get("require_device_unlock", True))

            ack_policy = str(sos.get("acknowledge_policy") or "no_pin")
            if sos.get("show_acknowledge", True) and ack_policy != "disabled":
                requires_pin = ack_policy == "admin_pin"
                if ctx.get("is_reminder"):
                    kind = "sos_reminder_acknowledge_pin" if requires_pin else "sos_reminder_acknowledge"
                else:
                    kind = "sos_acknowledge_pin" if requires_pin else "sos_acknowledge"
                action_id = _register_notification_action(
                    storage,
                    kind=kind,
                    event_type=event_type,
                    device_id=device_id,
                    expiration_seconds=expiration,
                    incident_id=incident_id,
                    profile=profile,
                    behavior=behavior,
                    requires_pin=requires_pin,
                    requires_admin_pin=requires_pin,
                )
                actions.append(_action_button(
                    action_id,
                    _template_action_label(prepared, "acknowledge", "Acknowledge"),
                    requires_text=requires_pin,
                    text_button_title=_template_action_label(prepared, "acknowledge", "Acknowledge"),
                    text_placeholder="Admin PIN",
                    authentication_required=require_unlock,
                    platform=platform,
                    semantic_kind="sos_acknowledge",
                    authorization="shared_pin" if requires_pin else "unlocked_device_fast",
                ))

            clear_policy = str(sos.get("clear_policy") or "admin_pin")
            if sos.get("show_clear", True) and clear_policy != "disabled":
                trusted = clear_policy == "trusted_device_no_pin"
                if not trusted or device_id in set(sos.get("trusted_clear_devices") or []):
                    if ctx.get("is_reminder"):
                        kind = "sos_reminder_clear_trusted" if trusted else "sos_reminder_clear_pin"
                    else:
                        kind = "sos_clear_trusted" if trusted else "sos_clear_pin"
                    action_id = _register_notification_action(
                        storage,
                        kind=kind,
                        event_type=event_type,
                        device_id=device_id,
                        expiration_seconds=expiration,
                        incident_id=incident_id,
                        profile=profile,
                        behavior=behavior,
                        requires_pin=not trusted,
                        requires_admin_pin=not trusted,
                        trusted_device_only=trusted,
                    )
                    actions.append(_action_button(
                        action_id,
                        _template_action_label(
                            prepared,
                            "clear" if trusted else "clear_with_pin",
                            "Clear" if trusted else "Clear with PIN",
                        ),
                        requires_text=not trusted,
                        text_button_title=_template_action_label(
                            prepared,
                            "clear" if trusted else "clear_with_pin",
                            "Clear" if trusted else "Clear with PIN",
                        ),
                        text_placeholder="Admin PIN",
                        authentication_required=require_unlock,
                        platform=platform,
                        semantic_kind="sos_clear",
                        authorization="unlocked_device_fast" if trusted else "shared_pin",
                    ))

            if sos.get("show_open_rubise", True):
                actions.append(_open_rubise_action(
                    _template_action_label(prepared, "open_rubise", "Open RUBISE"),
                    open_uri,
                ))

        if not actions:
            return False
        native_policy = str(
            dev.get("notification_action_authorization")
            or "always_authenticate"
        ).strip()
        if native_policy == "status_only":
            actions = [
                action for action in actions
                if action.get("rubise_semantic_kind") == "open"
            ]
        elif native_policy in {"unlocked_device_fast", "always_authenticate"}:
            for action in actions:
                if action.get("rubise_authorization") in {
                    "unlocked_device_fast", "always_authenticate"
                }:
                    # "Fast" never applies to disarming or clearing an incident.
                    policy = (
                        "always_authenticate"
                        if action.get("rubise_semantic_kind") in UNLOCK_REQUIRED_SEMANTICS
                        else native_policy
                    )
                    action["rubise_authorization"] = policy
                    if policy == "unlocked_device_fast":
                        action.pop("authenticationRequired", None)
                    elif platform in {"android", "ios"}:
                        action["authenticationRequired"] = True
        if len(actions) > 3:
            # Phones show three buttons. The RUBISE app opens on a tap anyway,
            # so it drops "Open RUBISE"; Companion keeps it and drops the
            # optional incident actions (false alarm first) instead.
            native_target = normalize_target_type(
                dev.get("target_type"), device_id=device_id, service=str(dev.get("service") or ""),
            ) == TARGET_RUBISE_NATIVE_APP
            for semantic in (("open",) if native_target else ("false_alarm", "silence_siren")):
                if len(actions) > 3:
                    actions = [action for action in actions if action.get("rubise_semantic_kind") != semantic]
        data["actions"] = actions[:3]
        _sanitize_actionable_mobile_payload(payload, platform)
        return True
    except Exception as exc:  # noqa: BLE001
        _LOGGER.warning("home_alarm: actionable notification payload fallback used: %s", exc)
        return False


def _is_notification_mirror(target_id: str, target: Any) -> bool:
    return (
        isinstance(target, dict)
        and normalize_target_type(
            target.get("target_type"),
            device_id=target_id,
            service=str(target.get("service") or ""),
        ) == TARGET_EVENT_OUTPUT
        and target.get("event_output_mode") == "notification_mirror"
    )


def _matching_event_output_mirrors(
    devices: dict,
    event_type: str,
    context: dict,
) -> list[tuple[str, dict]]:
    """Return enabled mirror outputs matching the event category or type.

    A test never reaches a mirror: mirrors can drive sirens and automations.
    """
    if isinstance(context, dict) and context.get("test"):
        return []
    category = normalize_notification_category(event_type, context)
    matches: list[tuple[str, dict]] = []
    for target_id, target in devices.items():
        if not notification_target_is_enabled(target) or not _is_notification_mirror(target_id, target):
            continue
        categories = {str(value) for value in target.get("mirror_categories") or []}
        event_types = {str(value) for value in target.get("mirror_event_types") or []}
        if categories or event_types:
            if category not in categories and event_type not in event_types:
                continue
        matches.append((target_id, target))
    return matches


def all_group_target_ids(devices: dict, event_type: str, context: dict) -> list[str]:
    """Every enabled target "All devices" means for this event.

    A mirror chose which events it repeats, so "All devices" never adds others.
    """
    matching = {mirror_id for mirror_id, _mirror in _matching_event_output_mirrors(devices, event_type, context)}
    return [
        str(target_id) for target_id, target in devices.items()
        if notification_target_id_is_valid(target_id)
        and notification_target_is_enabled(target)
        and (target_id in matching or not _is_notification_mirror(target_id, target))
    ]


def rubise_target_can_deliver_now(hass, target_id: str, device: dict | None) -> bool:
    """Whether a RUBISE app target can take an alert right now.

    Its Home Assistant registration must be live, and the RUBISE delivery
    bridge (when it carries this phone) must not hold it: an access window,
    a switched-off target or a lost device all mean "no". Without a live view
    (no hass, e.g. a stored preview) only the stored target is checked.
    """
    if not isinstance(device, dict) or not notification_target_is_enabled(device):
        return False
    if not is_rubise_native_app_id(device.get("mobile_app_app_id")):
        return False
    if hass is None:
        return True
    try:
        if _live_mobile_registration_error(hass, TARGET_RUBISE_NATIVE_APP, device):
            return False
        manager = (getattr(hass, "data", {}) or {}).get(DOMAIN, {}).get("mobile_protocol_manager")
        bridge = getattr(manager, "_native_delivery_bridge", None)
        cloud = getattr(bridge, "cloud", None)
        access = getattr(cloud, "access", None)
        if bridge is not None and callable(access) and bridge.handles(device):
            profile = str(device.get("rubise_profile_id") or "")
            device_id = str(device.get("rubise_mobile_device_id") or "")
            if access(profile, device_id) != "allowed":
                return False
    except Exception:  # noqa: BLE001 - unknown means keep the Companion copy
        _LOGGER.debug("home_alarm: RUBISE readiness check failed target=%s", target_id, exc_info=True)
        return False
    return True


def same_phone_companion_ids(devices: dict, target_ids, *, hass=None) -> dict[str, str]:
    """Companion targets to leave out because the same phone's RUBISE target
    is also targeted and can deliver now: {companion_id: rubise_id}.

    One phone, one alert. When a phone moved from the Companion app to RUBISE
    (the migration records which Companion target it replaced) and both are
    targeted, the Companion copy would alert by the Companion's own settings
    and contradict what the person chose in RUBISE. RUBISE wins while it can
    deliver; otherwise the Companion copy stays.
    """
    ids = {str(value) for value in target_ids or ()}
    result: dict[str, str] = {}
    for dev_id in sorted(ids):
        dev = devices.get(dev_id) if isinstance(devices, dict) else None
        companion_id = replaced_companion_id(devices, dev_id)
        if companion_id not in ids:
            continue
        if not rubise_target_can_deliver_now(hass, dev_id, dev):
            continue
        result[companion_id] = dev_id
    return result


def without_same_phone_companions(storage, target_ids) -> set[str]:
    """target_ids without Companion copies of phones RUBISE reaches now."""
    notif = storage.data.get("notifications", {}) if storage is not None else {}
    devices = notif.get("devices") if isinstance(notif, dict) and isinstance(notif.get("devices"), dict) else {}
    skipped = same_phone_companion_ids(devices, target_ids, hass=getattr(storage, "_hass", None))
    return {str(value) for value in target_ids or ()} - set(skipped)


def same_phone_fallbacks(storage, target_ids) -> dict[str, str]:
    """{rubise_id: companion_id} for Companion copies left out of target_ids."""
    notif = storage.data.get("notifications", {}) if storage is not None else {}
    devices = notif.get("devices") if isinstance(notif, dict) and isinstance(notif.get("devices"), dict) else {}
    skipped = same_phone_companion_ids(devices, target_ids, hass=getattr(storage, "_hass", None))
    return {rubise_id: companion_id for companion_id, rubise_id in skipped.items()}


def independent_delivery_ids(
    storage,
    event_type: str,
    context: dict,
    device_ids: list[str],
) -> list[str]:
    """Return each enabled device, then each matching mirror, as its own id.

    Callers send these one at a time with mirrors disabled on the dispatcher.
    A failure then retries only the ids that have not accepted the notification.
    """
    notif = storage.data.get("notifications", {}) if storage is not None else {}
    devices = notif.get("devices") if isinstance(notif, dict) and isinstance(notif.get("devices"), dict) else {}
    ordered: list[str] = []
    seen: set[str] = set()
    origin = duress_origin_target_ids(storage, event_type, context)
    # A group such as "all" lists mirrors too, and a test must never reach one.
    is_test = isinstance(context, dict) and bool(context.get("test"))
    for device_id in device_ids:
        text = str(device_id or "").strip()
        if not text or text in seen or not notification_target_is_enabled(devices.get(text)):
            continue
        if is_test and _is_notification_mirror(text, devices.get(text)):
            continue
        seen.add(text)
        if text not in origin:
            ordered.append(text)
    if not seen:
        return []
    # One phone, one alert: the Companion copy of a phone RUBISE reaches now.
    kept = without_same_phone_companions(storage, ordered)
    ordered = [device_id for device_id in ordered if device_id in kept]
    for mirror_id, _mirror in _matching_event_output_mirrors(devices, event_type, context):
        if mirror_id not in seen:
            seen.add(mirror_id)
            ordered.append(mirror_id)
    return ordered


def target_assigned_user_id(device_id: str, device: dict, *, mutate: bool = True) -> str:
    """The alarm user a phone target is assigned to, or "" for none.

    Only RUBISE app and Companion app phones can belong to a person.
    """
    if not isinstance(device, dict):
        return ""
    target_type = normalize_target_type(
        device.get("target_type"),
        device_id=str(device_id),
        service=str(device.get("service") or ""),
    )
    if target_type not in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
        return ""
    security = companion_device_security(device_id, device, mutate=mutate)
    return str(
        security.get("assigned_user_id")
        or device.get("rubise_assigned_user_id")
        or ""
    ).strip()


def find_alarm_user(storage, user_id: str) -> dict | None:
    """An alarm user by id, from storage or its plain data (test doubles)."""
    user_id = str(user_id or "").strip()
    if not user_id or storage is None:
        return None
    finder = getattr(storage, "find_user_by_id", None)
    if callable(finder):
        user = finder(user_id)
        return user if isinstance(user, dict) else None
    users = (getattr(storage, "data", None) or {}).get("users")
    for user in users if isinstance(users, list) else []:
        if isinstance(user, dict) and str(user.get("id") or "") == user_id:
            return user
    return None


def _enabled_user(storage, user_id: str) -> dict | None:
    user = find_alarm_user(storage, user_id)
    return user if not user_no_access_code(user) else None


def assigned_user_target_ids(storage, devices: dict, user_id: str, *, mutate: bool = True) -> list[str]:
    """Enabled phone targets assigned to one enabled alarm user.

    This is what a "users" entry in a rule or escalation target notifies. A
    phone reachable through both apps is narrowed to one alert later, by
    without_same_phone_companions, like any other route.
    """
    user_id = str(user_id or "").strip()
    if not _enabled_user(storage, user_id) or not isinstance(devices, dict):
        return []
    return sorted(
        str(device_id)
        for device_id, device in devices.items()
        if notification_target_id_is_valid(device_id)
        and notification_target_is_enabled(device)
        and target_assigned_user_id(device_id, device, mutate=mutate) == user_id
    )


def target_user_ids(target: Any) -> list[str]:
    """The cleaned "users" list of a rule or escalation target."""
    values = target.get("users") if isinstance(target, dict) else None
    if not isinstance(values, list):
        return []
    return list(dict.fromkeys(str(value).strip() for value in values if str(value or "").strip()))


def _target_assigned_admin(storage, device_id: str, device: dict, *, mutate: bool = True) -> bool:
    """Whether a phone target is assigned to an enabled RUBISE administrator."""
    user_id = target_assigned_user_id(device_id, device, mutate=mutate)
    user = find_alarm_user(storage, user_id)
    return (
        isinstance(user, dict)
        and not user_no_access_code(user)
        and str(user.get("role") or "").lower() == "admin"
    )


def assigned_security_admin_target_ids(storage, devices: dict, *, mutate: bool = True) -> list[str]:
    """Resolve the virtual security-admin group from explicit user assignments."""
    members: list[str] = []
    for device_id, device in devices.items():
        if not notification_target_is_enabled(device):
            continue
        if _target_assigned_admin(storage, device_id, device, mutate=mutate):
            members.append(str(device_id))
    return sorted(set(members))


def security_admin_member_ids(
    storage, devices: dict, members: list[str], event_type: str, context: dict, *, mutate: bool = True,
) -> list[str]:
    """Security Admin's usable members, plus the other administrators' phones
    when none of them can be told now (none left, all absent, or without access)."""
    skipped = absence_skipped_target_ids(storage, devices, event_type, context)
    no_access = no_access_target_codes(storage, devices)
    if any(member not in skipped and member not in no_access for member in members):
        return list(members)
    return list(dict.fromkeys([
        *members, *assigned_security_admin_target_ids(storage, devices, mutate=mutate),
    ]))


def absence_covers(storage, event_type: str, context: dict | None) -> bool:
    """Whether this alert goes to absent people rather than to nobody.

    An alarm, its reminders, an entry delay and a critical Sensor Alert do,
    unless an administrator turned the household safeguard off.
    """
    ctx = context if isinstance(context, dict) else {}
    if not household_safeguard_enabled(storage):
        return False
    key = subscription_key_for(event_type, ctx)
    if key == "sensor_alert":
        return normalize_notification_severity(ctx.get("severity")) in _SENSOR_ALERT_CRITICAL_SEVERITIES
    return key in {"alarm_triggered", "alarm_still_triggered_reminder", "entry_delay_started"}


def _only_absent_left(storage, devices: dict, target_ids, event_type: str, context: dict) -> set[str]:
    """The absent people's targets to alert anyway, because nobody else would be."""
    absent = absence_skipped_target_ids(storage, devices, event_type, context) & set(target_ids)
    if not absent or not absence_covers(storage, event_type, context):
        return set()
    no_access = no_access_target_codes(storage, devices)
    others = [
        target_id for target_id in target_ids
        if target_id not in absent and target_id not in no_access
        and not _is_notification_mirror(target_id, devices.get(target_id))
    ]
    return set() if others else set(absent) - set(no_access)


def _admin_sensor_alert_targets(storage, notif: dict, rule: dict) -> set[str]:
    """Enabled devices an administrator's Sensor Alert rule sends to."""
    devices = notif.get("devices", {}) if isinstance(notif.get("devices"), dict) else {}
    groups = notif.get("groups", {}) if isinstance(notif.get("groups"), dict) else {}
    target = rule.get("targets") or rule.get("target")
    if not isinstance(target, dict):
        target = {}
    target_ids: set[str] = set()
    for group_id in target.get("groups", []):
        if group_id == "all":
            target_ids.update(all_group_target_ids(
                devices, "sensor_alert", {"severity": normalize_notification_severity(rule.get("severity"))},
            ))
        else:
            members = [
                dev_id for dev_id in groups.get(group_id, [])
                if notification_target_is_enabled(devices.get(dev_id))
            ]
            # The same safety route normal notifications use.
            if group_id == "security_admin":
                members = security_admin_member_ids(
                    storage, devices, members, "sensor_alert", {}, mutate=False,
                )
            target_ids.update(members)
    for dev_id in target.get("devices", []):
        if notification_target_is_enabled(devices.get(dev_id)):
            target_ids.add(dev_id)
    for user_id in target_user_ids(target):
        target_ids.update(assigned_user_target_ids(storage, devices, user_id, mutate=False))
    return target_ids


def _rule_filter_mode(data: dict) -> str:
    """The arming mode a rule filter compares against, from stored alarm state."""
    state = str(data.get("state") or "disarmed")
    if state == "disarmed" or state in _ARMED_STATES:
        return state
    armed = data.get("last_armed")
    return armed if armed in _ARMED_STATES else state


def sensor_alert_test_blocker(storage, rule: dict) -> str | None:
    """Why a real alert from this rule could not be delivered at all, if so."""
    notif = _dict_or_empty(_dict_or_empty(getattr(storage, "data", None)).get("notifications"))
    if not notif.get("enabled"):
        return "notifications_disabled"
    if not _dict_or_empty(notif.get("sensor_alerts")).get("enabled"):
        return "sensor_alerts_disabled"
    if rule.get("enabled", True) is False or _dict_or_empty(rule.get("schedule")).get("mode") == "disabled":
        return "sensor_alert_rule_disabled"
    if isinstance(rule.get("dependency_suspension"), dict):
        return "sensor_alert_rule_suspended"
    return None


def sensor_alert_test_route(storage, rule: dict, *, timezone: str | None = None) -> dict:
    """Who a real alert from this rule would reach right now.

    Uses the same target resolution and device opt-outs as a real alert, and
    reports whether the rule's schedule and mode filter would let it fire now.
    """
    data = _dict_or_empty(getattr(storage, "data", None))
    notif = _dict_or_empty(data.get("notifications"))
    targets = _admin_sensor_alert_targets(storage, notif, rule)
    opted_out, _opted_in = apply_subscriptions(
        notif,
        "sensor_alert",
        set(targets),
        is_admin=lambda dev_id, dev: _target_assigned_admin(storage, dev_id, dev, mutate=False),
    )
    mode_filter = _dict_or_empty(rule.get("mode_filter"))
    modes = mode_filter.get("modes") or []
    binary = rule.get("source") in {"binary_sensor", "monitoring_binary_sensor"} or rule.get("type") == "binary_sensor"
    mode_matches = (
        not mode_filter.get("enabled")
        # As in real delivery: a binary rule with nothing ticked keeps alerting.
        or (binary and not modes)
        or _rule_filter_mode(data) in modes
    )
    return {
        # As in real delivery: one alert per phone that RUBISE reaches.
        "target_ids": sorted(without_same_phone_companions(storage, targets - opted_out)),
        "opted_out": sorted(opted_out),
        "ignore_absence": bool(_only_absent_left(
            storage, _dict_or_empty(notif.get("devices")), targets - opted_out, "sensor_alert",
            {"severity": normalize_notification_severity(rule.get("severity"))},
        )),
        "severity": normalize_notification_severity(rule.get("severity")),
        "would_fire_now": mode_matches and is_sensor_alert_rule_active_now(
            rule, timezone=timezone or "UTC",
        ),
    }


def device_subscription_rows_for(storage, device_id: str) -> list[dict]:
    """The "What you receive" list for one device (see notification_subscriptions)."""
    notif = _dict_or_empty(_dict_or_empty(getattr(storage, "data", None)).get("notifications"))
    devices = _dict_or_empty(notif.get("devices"))
    panel_alerts = _dict_or_empty(notif.get("sensor_alerts"))
    sensor_alert_rules = [
        str(rule.get("name") or rule.get("id") or "")
        for rule in (panel_alerts.get("rules") or [] if panel_alerts.get("enabled") else [])
        if isinstance(rule, dict)
        and rule.get("enabled", True) is not False
        and device_id in _admin_sensor_alert_targets(storage, notif, rule)
    ]
    return device_subscription_rows(
        notif,
        device_id,
        default_rules=_DEFAULT_RULES,
        is_admin=lambda target_id, device: _target_assigned_admin(storage, target_id, device, mutate=False),
        security_admin_fallback=lambda: assigned_security_admin_target_ids(storage, devices),
        sensor_alert_targets=sensor_alert_rules,
        user_members=lambda user_id: assigned_user_target_ids(storage, devices, user_id, mutate=False),
    )


def panel_device_subscription_rows(storage, device_id: str) -> list[dict]:
    """The rule-routed rows the panel can name; direct types are set on the phone."""
    return [
        row for row in device_subscription_rows_for(storage, device_id)
        if row["key"] not in DIRECT_SUBSCRIPTION_KEYS
    ]


def _rules_logged_empty(storage) -> set[str]:
    """Rules already logged as reaching nobody, until one reaches someone."""
    logged = getattr(storage, "_rules_logged_empty", None)
    if logged is None:
        logged = set()
        try:
            storage._rules_logged_empty = logged
        except AttributeError:
            pass
    return logged


def _log_no_recipients(storage, rule_key: str, rule_groups: list) -> None:
    """Say once that a rule reaches nobody; the panel's Overview keeps showing it."""
    logged = _rules_logged_empty(storage)
    if rule_key in logged:
        _LOGGER.debug("The notification %s reached nobody", rule_key)
        return
    logged.add(rule_key)
    _LOGGER.warning(
        "The notification %s is on, but it reaches nobody (groups: %s). Add a phone in "
        "RUBISE under Notifications, or assign a phone to an administrator",
        rule_key, ", ".join(map(str, rule_groups)) or "none",
    )


def notification_rules_without_recipients(storage) -> list[str]:
    """Report enabled rules with a configured route and no enabled recipient."""
    config = _dict_or_empty(_dict_or_empty(getattr(storage, "data", None)).get("notifications"))
    if config.get("enabled") is not True:
        return []
    devices = _dict_or_empty(config.get("devices"))
    groups = _dict_or_empty(config.get("groups"))
    eligible = {
        str(device_id)
        for device_id, device in devices.items()
        if notification_target_id_is_valid(device_id) and notification_target_is_enabled(device)
    }
    assigned_admins = {
        str(device_id) for device_id, device in devices.items()
        if notification_target_id_is_valid(device_id)
        and _target_assigned_admin(storage, device_id, device, mutate=False)
    }
    rules = {**_DEFAULT_RULES, **_dict_or_empty(config.get("rules"))}
    empty: list[str] = []
    for rule_key, rule in rules.items():
        rule_users: list[str] = []
        if isinstance(rule, list):
            rule_groups, rule_devices = list(rule), []
        elif isinstance(rule, dict):
            if not rule.get("enabled", True):
                continue
            target = _dict_or_empty(rule.get("target"))
            rule_groups = list(target.get("groups") or [])
            rule_devices = list(target.get("devices") or [])
            rule_users = target_user_ids(target)
        else:
            continue
        route_configured = bool(rule_devices or rule_users)
        recipients = {str(device_id) for device_id in rule_devices if str(device_id) in eligible}
        for user_id in rule_users:
            recipients.update(assigned_user_target_ids(storage, devices, user_id, mutate=False))
        for group_id in rule_groups:
            if group_id == "all":
                recipients |= eligible
                continue
            configured_members = groups.get(group_id) or []
            members = {str(member) for member in configured_members if str(member) in eligible}
            if group_id == "security_admin":
                # Empty built-in groups are seeded even when nobody set up delivery.
                route_configured = route_configured or bool(
                    configured_members or assigned_admins or eligible
                    or rule_key in {"alarm_triggered", "entry_delay_started", "sos_triggered"}
                )
                if not members:
                    members = assigned_admins & eligible
            else:
                route_configured = True
            recipients.update(members)
        if route_configured and not recipients:
            empty.append(str(rule_key))
    return sorted(empty)


def _dict_or_empty(value) -> dict:
    return value if isinstance(value, dict) else {}


# Escalations ring through like the incident they escalate.
_RING_THROUGH_POLICY_KEYS = {
    "alarm_escalation": "alarm_triggered",
    "sos_escalation": "sos_triggered",
}


def _is_duress_delivery(event_type: str, context: dict | None) -> bool:
    return is_duress_notification(event_type, context)


def _duress_origin(storage_data: dict | None, context: dict | None) -> tuple[bool, set[str]]:
    """(identified, target ids) for this delivery's live duress incident.

    A delivery that does not match the active incident counts as unidentified,
    so it is sent silently rather than guessed at.
    """
    data = storage_data if isinstance(storage_data, dict) else {}
    runtime = data.get("security_runtime")
    ctx = context if isinstance(context, dict) else {}
    incident = str(ctx.get("incident_id") or ctx.get("sos_incident_id") or "").strip()
    if (
        not isinstance(runtime, dict)
        or runtime.get("sos_active") is not True
        or not incident
        or str(runtime.get("sos_incident_id") or "") != incident
    ):
        return False, set()
    targets = runtime.get("sos_origin_target_ids")
    notifications = data.get("notifications")
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    return (
        runtime.get("sos_origin_identified") is True,
        # Both apps on the phone that raised it, whichever one was used.
        same_phone_target_ids(devices, targets) if isinstance(targets, list) else set(),
    )


def duress_origin_target_ids(storage, event_type: str, context: dict | None) -> set[str]:
    """Notification targets that must not be told about this duress incident.

    The device that raised it, and every Alarm Panel: whoever is forcing the
    person can see a wall panel.
    """
    if not is_duress_notification(event_type, context):
        return set()
    data = getattr(storage, "data", None)
    notifications = data.get("notifications") if isinstance(data, dict) else None
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    return _duress_origin(data, context)[1] | alarm_panel_target_ids(devices)


def resolve_emergency_override(
    notif: dict,
    device: dict | None,
    event_type: str,
    context: dict | None,
    *,
    severity: str | None,
    mode_override: str | None = None,
) -> dict | None:
    """When Home Assistant makes an alert ring past the phone's own settings.

    The household's per-event "ring through phone settings", the admin's
    per-device emergency flag, or an escalation's admin-set mode. Unlike the
    older delivery policy, this does not depend on the phone being set to
    sound: a silent phone cannot block it. Duress alerts are never forced to
    ring, so the person under duress is not exposed.
    """
    if _is_duress_delivery(event_type, context):
        return None
    key = _RING_THROUGH_POLICY_KEYS.get(event_type) or subscription_key_for(event_type, context)
    ring = bool(key) and event_policy(notif, key)["ring_through"] is True
    settings = _dict_or_empty(_dict_or_empty(device).get("settings"))
    flagged = (
        settings.get("allow_volume_override") is True
        and _dict_or_empty(settings.get("override_severities")).get(str(severity or "")) is True
    )
    forced = normalize_notification_mode(mode_override, fallback="") if mode_override else ""
    if ring or flagged or forced == "sound":
        return {"mode": "sound", "alarm_stream": True, "dnd": True}
    if forced == "vibrate":
        return {"mode": "vibrate", "alarm_stream": False, "dnd": False}
    return None


def _sos_reminder_floor(device: dict, event_type: str, context: dict, severity: str,
                        mode_override: str | None) -> str:
    """The urgency mode an SOS reminder must not fall below on the phone.

    A phone follows its usual mode for reminders. Sending the urgency mode as
    the existing floor makes old and new apps pick the louder of the two, as
    Home Assistant does. A chosen type mode, a device alarm sound, and duress
    all keep control.
    """
    if (
        mode_override is not None
        or event_type != "sos_triggered"
        or not context.get("is_reminder")
        or is_duress_notification(event_type, context)
    ):
        return ""
    settings = _dict_or_empty(_dict_or_empty(device).get("settings"))
    if _chosen_event_mode(settings, event_type, context) is not None:
        return ""
    if resolve_alarm_presentation(device).get("sound") != "default":
        return ""
    urgency = resolve_effective_notification_mode(
        _ensure_device_settings_schema({**DEFAULT_DEVICE_SETTINGS, **settings}),
        {"severity": severity},
    )
    return urgency if urgency in {"vibrate", "sound"} else ""


def _urgency_slot(event_type: str, context: dict, severity: str) -> str:
    """The severity slot the phone may use, or "" for its usual mode.

    Types Home Assistant resolves from the phone's usual mode (an alarm and its
    escalation, for example) get no slot, so the phone does not read its
    severity table where Home Assistant would not.
    """
    if severity not in SEVERITY_LEVELS:
        return ""
    key = mode_key_for(event_type, context)
    if key is not None and not _urgency_routed(event_type, key):
        return ""
    return severity


def _native_intent_inputs(notif: dict, device: dict, event_type: str, context: dict,
                          prepared: dict, mode_override: str | None) -> dict:
    """The parts of the phone's presentation intent only the sender knows."""
    ctx = context if isinstance(context, dict) else {}
    severity = str(_dict_or_empty(prepared.get("delivery_context")).get("severity") or "")
    # Reminders, departure results and action confirmations use the phone's
    # usual mode unless it chose one for the type, as they do on the server.
    default_mode = (
        event_type in _DEFAULT_MODE_EVENTS
        or bool(ctx.get("is_reminder"))
        or subscription_key_for(event_type, ctx) in DIRECT_SUBSCRIPTION_KEYS
    )
    final = native_final_behavior(
        event_type,
        _dict_or_empty(prepared).get("effective_mode"),
        resolve_alarm_presentation(device),
        chosen_type_mode=_dict_or_empty(prepared).get("chosen_type_mode"),
        forced_mode=mode_override,
    )
    return {
        "slot": "" if default_mode else _urgency_slot(event_type, ctx, severity),
        "floor": (
            _sos_reminder_floor(device, event_type, ctx, severity, mode_override)
        ),
        "seq": int(_dict_or_empty(device).get("settings_seq") or 0),
        "override": _through_silence_override(
            resolve_emergency_override(
                notif, device, event_type, ctx, severity=severity, mode_override=mode_override,
            ),
            prepared,
            mode_override,
            final_behavior=final,
        ),
    }


def _through_silence_override(override: dict | None, prepared: dict,
                              mode_override: str | None, *,
                              final_behavior: str | None = None) -> dict | None:
    """Ring-through passes the phone's own Silent and Do Not Disturb; it never
    makes the RUBISE app louder than its own setting for this alert.

    The phone applies this itself, but older apps read "ring" as "ring", so
    the override sent matches how the phone presents this alert in the end
    (``final_behavior``: its mode for the alert, then its alarm alert sound,
    capped by a mode it chose for the type and by an escalation's forced
    mode): Sound rings through, Vibrate vibrates through ("vibrate" also means
    "no louder than Vibrate"), Silent gets no override. Without a final
    behavior, the mode Home Assistant resolved (``effective_mode``) is used.
    """
    del mode_override  # already part of final_behavior / effective_mode
    if not isinstance(override, dict):
        return override
    phone = str(
        final_behavior or _dict_or_empty(prepared).get("effective_mode") or ""
    ).strip().lower()
    if phone not in {"vibrate", "sound"}:
        # Silent means no sound and no vibration, whatever asked for more.
        # An unknown mode is treated the same way.
        return None
    requested = str(override.get("mode") or "").strip().lower()
    if requested == "sound" and phone == "sound":
        return override
    if requested in {"sound", "vibrate"}:
        # Vibrate stays vibrate; only Sound may use the alarm stream.
        return {"mode": "vibrate", "alarm_stream": False, "dnd": bool(override.get("dnd"))}
    return None


def _transport_failure_code(target_type: str, phase: str) -> str:
    transport = {
        TARGET_MOBILE_APP: "companion",
        TARGET_RUBISE_NATIVE_APP: "rubise_native",
        TARGET_HTML5_PUSH: "html5",
        TARGET_EVENT_OUTPUT: "event_output",
        TARGET_NOTIFY_ENTITY: "notify_entity",
        TARGET_LEGACY_NOTIFY: "legacy_notify",
    }.get(normalize_target_type(target_type), "notification")
    return f"{transport}_{phase}_failed"


def _transport_exception_failure_code(
    target_type: str,
    exception: Exception,
    *,
    phase: str = "transmission",
) -> str:
    """Classify known transport failures without exposing exception text."""
    transport = _transport_failure_code(target_type, "transport").removesuffix(
        "_transport_failed"
    )
    if isinstance(exception, NotificationTransportOutcomeUnknown):
        return "notification_transport_outcome_unknown"
    if isinstance(exception, NotificationTransportRejected):
        return f"rubise_native_{exception.reason}"
    # Home Assistant raises ServiceNotFound when a stale named mobile-app
    # route remains in RUBISE storage. Keep the public result actionable while
    # avoiding a hard dependency on HA's exception module in unit-test hosts.
    if type(exception).__name__ == "ServiceNotFound":
        return f"{transport}_notify_service_unavailable"
    translation_key = str(getattr(exception, "translation_key", "") or "")
    if translation_key == "device_not_connected_for_local_push_notifications":
        return f"{transport}_device_offline"
    if translation_key == "rate_limit_exceeded_sending_notification":
        return f"{transport}_rate_limited"
    if translation_key == "timeout_sending_notification":
        return f"{transport}_timeout"
    if type(exception).__name__ == "HomeAssistantError" and normalize_target_type(
        target_type
    ) in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
        return f"{transport}_delivery_rejected"
    if isinstance(exception, (ConnectionError, OSError)):
        return _transport_failure_code(target_type, "unreachable")
    return _transport_failure_code(target_type, phase)


async def _record_isolated_target_failure(
    storage,
    *,
    target_type: str,
    phase: str,
    event_type: str,
    context: dict,
    device_id: str,
    device: dict | None,
    origin: dict,
    batch_id: str,
    exception: Exception,
) -> None:
    """Best-effort history record for a failure confined to one target."""
    try:
        await record_notification_history(
            storage,
            status="failed",
            event_type=event_type,
            context=context,
            device_id=device_id,
            device=device if isinstance(device, dict) else None,
            requested_target_type=str(origin.get("type") or "device"),
            requested_target_id=str(origin.get("id") or device_id),
            requested_target_name=str(
                origin.get("name")
                or (device or {}).get("name")
                or device_id
            ),
            batch_id=batch_id,
            failure_code=_transport_failure_code(target_type, phase),
            failure_message_safe=(
                "This notification target failed independently during "
                f"{phase}. Other notification transports were not stopped."
            ),
        )
    except Exception as history_exc:  # noqa: BLE001
        _LOGGER.warning(
            "home_alarm: unable to record isolated notification failure "
            "target=%s transport=%s phase=%s error_type=%s history_error_type=%s",
            device_id,
            target_type,
            phase,
            type(exception).__name__,
            type(history_exc).__name__,
        )

@dataclass
class NotificationRoute:
    """Who one event reaches, and why anyone was left out."""

    target_ids: set[str]
    target_origins: dict[str, dict]
    # Keyword arguments for one skipped-delivery history row each, in order.
    skips: list[dict]
    # {rubise_id: companion_id}: the same phone's Companion copy, left out
    # while RUBISE could deliver, to use if the RUBISE send fails after all.
    fallbacks: dict[str, str] = field(default_factory=dict)
    # Absent people's targets, told anyway because nobody else was left.
    absence_covered: set[str] = field(default_factory=set)


def resolve_notification_route(
    storage,
    event_type: str,
    context: dict,
    *,
    excluded_ids: Any = frozenset(),
    acting_target_ids: set[str] | None = None,
    read_only: bool = False,
    rule_override: Any = None,
) -> NotificationRoute:
    """The one place that decides who a rule-routed event reaches.

    Real delivery and the SOS "who gets told" check both call this, so they
    cannot disagree. It writes nothing; with ``read_only`` it also leaves
    assigned-admin bookkeeping alone. ``rule_override`` previews unsaved targets.
    """
    notif: dict = storage.data.get("notifications", {})
    rules: dict = notif.get("rules", {})
    groups: dict = notif.get("groups", {})
    devices: dict = notif.get("devices", {})
    group_labels: dict = notif.get("group_labels", {})
    excluded = set(excluded_ids)
    target_origins: dict[str, dict] = {}
    skips: list[dict] = []
    target_ids: set[str] = set()
    route = NotificationRoute(target_ids, target_origins, skips)

    # Support both legacy list format and new object format. Reminder
    # events use their own canonical rule key but inherit alarm-triggered
    # targets for older configs that do not have that key yet.
    rule_key = event_type
    _rule_val = None
    rule_candidates = _notification_rule_candidates(event_type, context)
    for candidate in rule_candidates:
        if candidate in rules:
            rule_key = candidate
            _rule_val = rules.get(candidate)
            break
    if _rule_val is None:
        for candidate in rule_candidates:
            if candidate in _DEFAULT_RULES:
                rule_key = candidate
                _rule_val = _DEFAULT_RULES.get(candidate)
                break
    if _rule_val is None:
        _rule_val = []
    if rule_override is not None:
        _rule_val = rule_override
    # An empty legacy rule names nobody, but phones may still have opted in.
    empty_legacy_rule = _rule_val == []
    if isinstance(_rule_val, list):
        rule_groups: list = _rule_val
        rule_devices: list = []
        rule_users: list[str] = []
    elif isinstance(_rule_val, dict):
        if not _rule_val.get("enabled", True):
            _LOGGER.debug(
                "home_alarm: notification rule disabled event=%s rule_key=%s candidates=%s",
                event_type,
                rule_key,
                rule_candidates,
            )
            skips.append(dict(
                requested_target_type="rule",
                requested_target_id=rule_key,
                requested_target_name=rule_key,
                failure_code="rule_disabled",
            ))
            return route
        rule_groups = list(_rule_val.get("target", {}).get("groups", []))
        rule_devices = list(_rule_val.get("target", {}).get("devices", []))
        rule_users = target_user_ids(_rule_val.get("target"))
    else:
        _LOGGER.debug(
            "home_alarm: notification rule invalid event=%s rule_key=%s candidates=%s",
            event_type,
            rule_key,
            rule_candidates,
        )
        skips.append(dict(
            requested_target_type="rule",
            requested_target_id=rule_key,
            requested_target_name=rule_key,
            failure_code="rule_invalid",
        ))
        return route

    # Log all enabled devices so resolution failures are immediately diagnosable
    enabled_devices = [
        d for d, dev in devices.items()
        if notification_target_id_is_valid(d)
        and notification_target_is_enabled(dev)
    ]
    _LOGGER.debug(
        "home_alarm: [%s] enabled_devices=%s rule_key=%s rule_groups=%s",
        event_type, enabled_devices, rule_key, rule_groups,
    )

    # "all" is a VIRTUAL group — always computed from enabled devices
    target_ids.clear()
    for group_name in rule_groups:
        group_id = str(group_name or "").strip()
        group_label = str(group_labels.get(group_id) or group_id or "Notification group")
        if group_name == "all":
            for dev_id in all_group_target_ids(devices, event_type, context):
                target_ids.add(dev_id)
                target_origins.setdefault(dev_id, {
                    "type": "group",
                    "id": group_id,
                    "name": group_label,
                })
        else:
            configured_members = list(groups.get(group_name, []) or [])
            members = [
                dev_id
                for dev_id in configured_members
                if notification_target_id_is_valid(dev_id)
                and notification_target_is_enabled(devices.get(dev_id))
            ]
            # Security Admin is a virtual safety route when its explicit
            # members are all stale, removed, disabled or absent—not only
            # when the stored array happens to be empty.
            if group_id == "security_admin":
                members = security_admin_member_ids(
                    storage, devices, members, event_type, context, mutate=not read_only,
                )
            if not members and not configured_members:
                skips.append(dict(
                    requested_target_type="group",
                    requested_target_id=group_id,
                    requested_target_name=group_label,
                    failure_code="group_empty",
                ))
            for dev_id in configured_members:
                dev = devices.get(dev_id)
                if dev_id not in members:
                    skips.append(dict(
                        device_id=dev_id,
                        device=dev if isinstance(dev, dict) else None,
                        requested_target_type="group",
                        requested_target_id=group_id,
                        requested_target_name=group_label,
                        failure_code=notification_target_inactive_reason(dev),
                    ))
            for dev_id in members:
                dev = devices.get(dev_id)
                target_ids.add(dev_id)
                target_origins.setdefault(dev_id, {
                    "type": "group",
                    "id": group_id,
                    "name": group_label,
                })
    for dev_id in rule_devices:
        dev = devices.get(dev_id)
        if (
            notification_target_id_is_valid(dev_id)
            and notification_target_is_enabled(dev)
        ):
            target_ids.add(dev_id)
            target_origins.setdefault(dev_id, {
                "type": "device",
                "id": dev_id,
                "name": dev.get("name") or dev.get("service") or dev_id,
            })
        else:
            skips.append(dict(
                device_id=dev_id,
                device=dev if isinstance(dev, dict) else None,
                requested_target_type="device",
                requested_target_id=dev_id,
                requested_target_name=(dev or {}).get("name") if isinstance(dev, dict) else dev_id,
                failure_code=notification_target_inactive_reason(dev),
            ))
    # A person: every enabled phone assigned to them. A phone with both apps
    # is narrowed to one alert at delivery, as for groups.
    for user_id in rule_users:
        user = find_alarm_user(storage, user_id)
        user_label = str((user or {}).get("name") or user_id)
        members = assigned_user_target_ids(storage, devices, user_id, mutate=not read_only)
        if not members:
            skips.append(dict(
                requested_target_type="user",
                requested_target_id=user_id,
                requested_target_name=user_label,
                failure_code=user_no_access_code(user) or "user_has_no_device",
            ))
        for dev_id in members:
            target_ids.add(dev_id)
            target_origins.setdefault(dev_id, {
                "type": "user",
                "id": user_id,
                "name": user_label,
            })

    # From here on, people are only left out on purpose.
    has_recipients = bool(target_ids)

    # Each device's own choice: turn off what its groups get (unless the
    # event is locked), or turn on what they don't (if the event allows).
    subscription_key = subscription_key_for(event_type, context)
    if subscription_key is not None:
        opted_out, opted_in = apply_subscriptions(
            notif,
            subscription_key,
            set(target_ids),
            is_admin=lambda dev_id, dev: _target_assigned_admin(
                storage, dev_id, dev, mutate=not read_only,
            ),
        )
        for dev_id in sorted(opted_out):
            dev = devices.get(dev_id)
            origin = target_origins.pop(dev_id, {})
            target_ids.discard(dev_id)
            skips.append(dict(
                device_id=dev_id,
                device=dev if isinstance(dev, dict) else None,
                requested_target_type=str(origin.get("type") or "device"),
                requested_target_id=str(origin.get("id") or dev_id),
                requested_target_name=str(origin.get("name") or dev_id),
                failure_code="device_unsubscribed",
            ))
        for dev_id in sorted(opted_in):
            dev = devices.get(dev_id) or {}
            target_ids.add(dev_id)
            target_origins.setdefault(dev_id, {
                "type": "subscription",
                "id": subscription_key,
                "name": dev.get("name") or dev.get("service") or dev_id,
            })

    for dev_id in target_ids & excluded:
        target_ids.discard(dev_id)
        target_origins.pop(dev_id, None)

    if event_type in _OWN_ACTION_EVENTS:
        # The choice is per phone: made in RUBISE, it also covers the same
        # phone's Companion target.
        skipping = {
            dev_id
            for dev_id in same_phone_target_ids(devices, acting_target_ids)
            if notification_target_is_enabled(devices.get(dev_id))
            and _dict_or_empty(devices[dev_id].get("settings")).get("skip_own_actions") is True
        }
        skipping |= {replaced_companion_id(devices, dev_id) for dev_id in skipping}
        for dev_id in sorted(target_ids & skipping):
            dev = devices.get(dev_id)
            origin = target_origins.pop(dev_id, {})
            target_ids.discard(dev_id)
            skips.append(dict(
                device_id=dev_id,
                device=dev,
                requested_target_type=str(origin.get("type") or "device"),
                requested_target_id=str(origin.get("id") or dev_id),
                requested_target_name=str(origin.get("name") or dev_id),
                failure_code="own_action_skipped",
            ))

    def leave_out(dev_id: str, failure_code: str) -> None:
        origin = target_origins.pop(dev_id, {})
        target_ids.discard(dev_id)
        dev = devices.get(dev_id)
        skips.append(dict(
            device_id=dev_id,
            device=dev if isinstance(dev, dict) else None,
            requested_target_type=str(origin.get("type") or "device"),
            requested_target_id=str(origin.get("id") or dev_id),
            requested_target_name=str(origin.get("name") or dev_id),
            failure_code=failure_code,
        ))

    # Someone switched off, or outside their access window, gets nothing.
    no_access = no_access_target_codes(storage, devices)
    for dev_id in sorted(target_ids & set(no_access)):
        leave_out(dev_id, no_access[dev_id])
    # An absent person gets nothing but SOS, unless nobody else is left to
    # hear an alarm.
    route.absence_covered.update(_only_absent_left(storage, devices, target_ids, event_type, context))
    absent = absence_skipped_target_ids(storage, devices, event_type, context)
    for dev_id in sorted((target_ids & absent) - route.absence_covered):
        leave_out(dev_id, "user_absent")

    # One phone, one alert (see same_phone_companion_ids). The Companion copy
    # is left out only while the RUBISE target can deliver now, and stays the
    # fallback if the RUBISE send then fails (route.fallbacks).
    fallbacks: dict[str, str] = {}
    for companion_id, rubise_id in same_phone_companion_ids(
        devices, target_ids, hass=getattr(storage, "_hass", None),
    ).items():
        companion = devices.get(companion_id)
        fallbacks[rubise_id] = companion_id
        origin = target_origins.pop(companion_id, {})
        target_ids.discard(companion_id)
        skips.append(dict(
            device_id=companion_id,
            device=companion,
            requested_target_type=str(origin.get("type") or "device"),
            requested_target_id=str(origin.get("id") or companion_id),
            requested_target_name=str(origin.get("name") or companion_id),
            failure_code="same_phone_uses_rubise",
        ))
    route.fallbacks.update(fallbacks)

    for mirror_id, mirror in _matching_event_output_mirrors(devices, event_type, context):
        target_ids.add(mirror_id)
        target_origins.setdefault(mirror_id, {
            "type": "mirror",
            "id": mirror_id,
            "name": mirror.get("name") or mirror_id,
        })

    _LOGGER.debug(
        "home_alarm: [%s] resolved target_ids=%s",
        event_type, sorted(target_ids),
    )

    if not read_only:
        if target_ids or has_recipients:
            _rules_logged_empty(storage).discard(rule_key)
        else:
            _log_no_recipients(storage, rule_key, rule_groups)
    if not target_ids:
        skips.append(dict(
            requested_target_type="rule",
            requested_target_id=rule_key,
            requested_target_name=rule_key,
            failure_code="rule_empty" if empty_legacy_rule else "no_matching_target",
        ))
        return route
    return route


async def async_send_notification(
    hass: HomeAssistant,
    storage,
    event_type: str,
    context: dict,

    *,
    target_device_id: str | None = None,
    mode_override: str | None = None,
    propagate_target_errors: bool = False,
    delivery_reports: dict[str, dict] | None = None,
    _fanout_child: bool = False,
    _include_mirrors: bool = True,
    _target_origin: dict | None = None,
    _stable_delivery_id: str | None = None,
    _dispatch_guard=None,
    _discreet: bool = False,
    _action_result: dict | None = None,
    _acting_target_ids: set[str] | None = None,
    _companion_fallback: str | None = None,
    _ignore_absence: bool = False,
) -> set[str]:
    """Resolve targets for event_type and deliver per-device notifications.

    If target_device_id is given, skip group resolution and send only to
    that device (used by the per-device escalation loop).
    mode_override, when set, takes priority over all other mode logic.
    ``_companion_fallback`` is the same phone's Companion target, left out
    because RUBISE could deliver; it is used if this RUBISE send is refused.
    ``_ignore_absence`` reaches an absent person: nobody else was left to tell.

    Returns the set of device IDs that were targeted (may be empty).
    """
    notif: dict = storage.data.get("notifications", {})
    # Reports are needed to see why a RUBISE send failed, even when the
    # caller did not ask for them.
    if delivery_reports is None:
        delivery_reports = {}
    _fallback_reports = delivery_reports

    def require_dispatch_allowed():
        if _dispatch_guard is not None and not _dispatch_guard():
            raise ValueError("sensor_alert_superseded_before_delivery")

    _LOGGER.debug(
        "home_alarm: send_notification called event=%s enabled=%s target=%s",
        event_type, notif.get("enabled"), target_device_id,
    )

    if not notif.get("enabled"):
        await record_notification_history(
            storage,
            status="skipped",
            event_type=event_type,
            context=context,
            requested_target_type="system",
            requested_target_id="notifications",
            requested_target_name="Notifications",
            failure_code="notifications_disabled",
        )
        return set()

    rules:   dict = notif.get("rules",   {})
    groups:  dict = notif.get("groups",  {})
    devices: dict = notif.get("devices", {})
    group_labels: dict = notif.get("group_labels", {})
    batch_id = f"notification_batch_{secrets.token_urlsafe(10).replace('-', '_')}"
    target_origins: dict[str, dict] = {}
    route_fallbacks: dict[str, str] = {}

    # The device that raised duress is never told, and gets no history row:
    # its inbox is built from those rows.
    duress_origin = duress_origin_target_ids(storage, event_type, context)
    # An absent person's phones get nothing from the alarm system but SOS.
    absent_targets = (
        frozenset() if _ignore_absence
        else absence_skipped_target_ids(storage, devices, event_type, context)
    )
    absence_covered: set[str] = set()

    # ── Targeted send (escalation loop) bypasses group resolution ──────────
    if target_device_id is not None:
        if target_device_id in duress_origin:
            return set()
        # Someone switched off, or outside their access window, gets nothing;
        # an absent person gets nothing but SOS.
        person_code = no_access_target_codes(storage, devices).get(target_device_id) or (
            "user_absent" if target_device_id in absent_targets else ""
        )
        if person_code:
            absent_dev = devices.get(target_device_id)
            delivery_reports[target_device_id] = {"error_code": person_code}
            await record_notification_history(
                storage,
                status="skipped",
                event_type=event_type,
                context=context,
                device_id=target_device_id,
                device=absent_dev if isinstance(absent_dev, dict) else None,
                requested_target_type="device",
                requested_target_id=target_device_id,
                requested_target_name=(absent_dev or {}).get("name") if isinstance(absent_dev, dict) else target_device_id,
                batch_id=batch_id,
                failure_code=person_code,
            )
            return set()
        dev = devices.get(target_device_id)
        if not notification_target_is_enabled(dev):
            await record_notification_history(
                storage,
                status="skipped",
                event_type=event_type,
                context=context,
                device_id=target_device_id,
                device=dev if isinstance(dev, dict) else None,
                requested_target_type="device",
                requested_target_id=target_device_id,
                requested_target_name=(dev or {}).get("name") if isinstance(dev, dict) else target_device_id,
                batch_id=batch_id,
                failure_code=notification_target_inactive_reason(dev),
            )
            return set()
        target_ids: set[str] = {target_device_id}
        target_origins[target_device_id] = (
            copy.deepcopy(_target_origin)
            if isinstance(_target_origin, dict)
            else {
                "type": "device",
                "id": target_device_id,
                "name": dev.get("name") or dev.get("service") or target_device_id,
            }
        )
        if _include_mirrors:
            for mirror_id, mirror in _matching_event_output_mirrors(
                devices, event_type, context
            ):
                target_ids.add(mirror_id)
                target_origins.setdefault(mirror_id, {
                    "type": "mirror",
                    "id": mirror_id,
                    "name": mirror.get("name") or mirror_id,
                })
        if direct_event_opted_out(notif, event_type, context, target_device_id):
            # The person turned this type off for this device. Other outputs
            # of the same event are unaffected.
            target_ids.discard(target_device_id)
            origin = target_origins.pop(target_device_id, {})
            await record_notification_history(
                storage,
                status="skipped",
                event_type=event_type,
                context=context,
                device_id=target_device_id,
                device=dev,
                requested_target_type=str(origin.get("type") or "device"),
                requested_target_id=str(origin.get("id") or target_device_id),
                requested_target_name=str(origin.get("name") or target_device_id),
                batch_id=batch_id,
                failure_code="device_unsubscribed",
            )
            if not target_ids:
                return set()
    else:
        route = resolve_notification_route(
            storage,
            event_type,
            context,
            excluded_ids=duress_origin,
            acting_target_ids=_acting_target_ids,
        )
        for skip in route.skips:
            await record_notification_history(
                storage,
                status="skipped",
                event_type=event_type,
                context=context,
                batch_id=batch_id,
                **skip,
            )
        target_ids = route.target_ids
        target_origins = route.target_origins
        absence_covered = route.absence_covered
        if absence_covered:
            remember_absence_cover(storage, context, absence_covered)
        route_fallbacks.update(route.fallbacks)
        if not target_ids:
            return set()

    if len(target_ids) > 1 and not _fanout_child:
        # Resolve routing once, then run each destination through an isolated
        # per-target task. A slow Companion registration cannot hold HTML5 or
        # RUBISE Native behind its timeout (and vice versa).
        semaphore = asyncio.Semaphore(8)

        async def send_one(resolved_device_id: str):
            async with semaphore:
                return await async_send_notification(
                    hass,
                    storage,
                    event_type,
                    context,
                    target_device_id=resolved_device_id,
                    mode_override=mode_override,
                    propagate_target_errors=True,
                    delivery_reports=delivery_reports,
                    _fanout_child=True,
                    _stable_delivery_id=_stable_delivery_id,
                    _dispatch_guard=_dispatch_guard,
                    _include_mirrors=False,
                    _target_origin=target_origins.get(resolved_device_id),
                    _companion_fallback=route_fallbacks.get(resolved_device_id) or (
                        _companion_fallback if resolved_device_id == target_device_id else None
                    ),
                    # A mirror beside a targeted send must not change it.
                    _discreet=_discreet,
                    _ignore_absence=_ignore_absence or resolved_device_id in absence_covered,
                    _action_result=_action_result if resolved_device_id == target_device_id else None,
                )

        ordered_targets = sorted(target_ids)
        results = await asyncio.gather(
            *(send_one(device_id) for device_id in ordered_targets),
            return_exceptions=True,
        )
        failures = [
            result for result in results
            if isinstance(result, BaseException)
            and not isinstance(result, asyncio.CancelledError)
        ]
        cancellations = [
            result for result in results if isinstance(result, asyncio.CancelledError)
        ]
        if cancellations:
            raise cancellations[0]
        if failures:
            _LOGGER.warning(
                "home_alarm: %s of %s isolated notification targets failed "
                "event=%s",
                len(failures),
                len(target_ids),
                event_type,
            )
            if propagate_target_errors:
                raise failures[0]
        # An empty child result means it skipped the send. A failed target
        # stays listed, so repeats can still retry it.
        return target_ids - {
            device_id
            for device_id, result in zip(ordered_targets, results)
            if isinstance(result, set) and not result
        }

    detection_updates = False
    propagated_error: Exception | None = None
    for device_id in sorted(target_ids):
        dev = devices.get(device_id)
        if not notification_target_is_enabled(dev):
            continue
        target_type = normalize_target_type(
            dev.get("target_type"),
            device_id=device_id,
            service=str(dev.get("service") or ""),
        )
        identity_error = ""
        if (
            target_type == TARGET_RUBISE_NATIVE_APP
            and not is_rubise_native_app_id(dev.get("mobile_app_app_id"))
        ):
            identity_error = "rubise_native_registration_mismatch"
        elif (
            target_type == TARGET_MOBILE_APP
            and is_rubise_native_app_id(dev.get("mobile_app_app_id"))
        ):
            identity_error = "companion_registration_is_rubise_native"
        if (
            not identity_error
            and target_type in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}
        ):
            identity_error = _live_mobile_registration_error(
                hass, target_type, dev
            )
        if identity_error:
            exc = ValueError(identity_error)
            origin = target_origins.get(device_id, {})
            await _record_isolated_target_failure(
                storage,
                target_type=target_type,
                phase="identity",
                event_type=event_type,
                context=context,
                device_id=device_id,
                device=dev,
                origin=origin,
                batch_id=batch_id,
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "error_code": identity_error,
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue
        if target_type == TARGET_HTML5_PUSH:
            try:
                runtime = _html5_target_runtime(
                    hass,
                    device_id,
                    dev,
                    _notification_entity_registry(hass),
                )
            except Exception as exc:  # noqa: BLE001
                origin = target_origins.get(device_id, {})
                await _record_isolated_target_failure(
                    storage,
                    target_type=target_type,
                    phase="readiness",
                    event_type=event_type,
                    context=context,
                    device_id=device_id,
                    device=dev,
                    origin=origin,
                    batch_id=batch_id,
                    exception=exc,
                )
                if delivery_reports is not None:
                    delivery_reports[device_id] = {
                        "accepted": False,
                        "error_code": _transport_failure_code(target_type, "readiness"),
                    }
                if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                    propagated_error = exc
                continue
            _notification_runtime_store(hass)[device_id] = runtime
            if runtime.get("status") != "available":
                origin = target_origins.get(device_id, {})
                await record_notification_history(
                    storage,
                    status="skipped",
                    event_type=event_type,
                    context=context,
                    device_id=device_id,
                    device=dev,
                    requested_target_type=str(origin.get("type") or "device"),
                    requested_target_id=str(origin.get("id") or device_id),
                    requested_target_name=str(origin.get("name") or dev.get("name") or device_id),
                    batch_id=batch_id,
                    failure_code=f"html5_{runtime.get('status') or 'unavailable'}",
                )
                if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                    propagated_error = RuntimeError(
                        f"html5_{runtime.get('status') or 'unavailable'}"
                    )
                continue
        try:
            prepared = _prepare_notification_delivery(
                device_id,
                dev,
                event_type,
                context,
                mode_override=mode_override,
                hass=hass,
                storage_data=storage.data,
            )
        except Exception as exc:  # noqa: BLE001
            origin = target_origins.get(device_id, {})
            await _record_isolated_target_failure(
                storage,
                target_type=target_type,
                phase="preparation",
                event_type=event_type,
                context=context,
                device_id=device_id,
                device=dev,
                origin=origin,
                batch_id=batch_id,
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "error_code": _transport_failure_code(
                        target_type, "preparation"
                    ),
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue
        detection_updates = detection_updates or bool(prepared.get("detection_changed"))
        settings = prepared["settings"]
        effective_mode = prepared["effective_mode"]
        delivery_policy = prepared["policy"]
        _LOGGER.debug(
            "home_alarm: notify device=%s event=%s severity=%s default_mode=%s effective_mode=%s override=%s requested_override=%s override_profile=%s applied_override_profile=%s platform=%s",
            device_id,
            event_type,
            (context or {}).get("severity"),
            _resolve_default_mode(settings),
            effective_mode,
            delivery_policy.get("override"),
            delivery_policy.get("override_requested"),
            delivery_policy.get("override_profile"),
            delivery_policy.get("applied_override_profile"),
            delivery_policy.get("platform"),
        )


        title = prepared["title"]
        message = prepared["message"]
        payload = prepared["payload"]
        origin = target_origins.get(device_id) or {
            "type": "device",
            "id": device_id,
            "name": dev.get("name") or dev.get("service") or device_id,
        }
        lifecycle_target_id = str(device_id or prepared.get("service_id") or "").strip()
        device_action_update = False
        try:
            if target_type in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
                device_action_update = _maybe_add_actionable_payload(
                    storage,
                    device_id,
                    dev,
                    event_type,
                    context,
                    prepared,
                    hass=hass,
                )
        except Exception as exc:  # noqa: BLE001
            _discard_unbound_notification_actions(
                storage, hass, prepared.get("payload")
                if isinstance(prepared, dict)
                else None,
            )
            await _record_isolated_target_failure(
                storage,
                target_type=target_type,
                phase="action_preparation",
                event_type=event_type,
                context=context,
                device_id=device_id,
                device=dev,
                origin=origin,
                batch_id=batch_id,
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "error_code": _transport_failure_code(
                        target_type, "action_preparation"
                    ),
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue
        schedule_save = getattr(storage, "schedule_save", None)
        if device_action_update and event_type in _TIME_CRITICAL_ACTION_EVENTS and callable(schedule_save):
            # Send now; the records only need to reach disk to survive a
            # restart, and a lost record is rejected as unknown, never obeyed.
            try:
                schedule_save(emit_config_changed=False, operation="notification_action_records", include_history=False)
            except Exception as exc:  # noqa: BLE001
                _LOGGER.debug("home_alarm: deferred notification action persistence failed: %s", exc)
        elif device_action_update:
            try:
                await storage.save(emit_config_changed=False, include_history=False)
            except Exception as exc:  # noqa: BLE001
                _LOGGER.debug("home_alarm: failed to persist notification action records before send: %s", exc)
                _discard_unbound_notification_actions(storage, hass, payload)
                payload.get("data", {}).pop("actions", None)
                device_action_update = False

        if target_type == TARGET_MOBILE_APP and is_duress_notification(event_type, context):
            if _apply_duress_incident_tag(
                storage, device_id=device_id, service_id=str(prepared.get("service_id") or device_id),
                context=context, payload=payload,
            ):
                await _persist_soon(storage, "notification_duress_incident_tag")
        elif target_type == TARGET_MOBILE_APP:
            if _apply_companion_incident_tag(
                storage, device_id=device_id, service_id=str(prepared.get("service_id") or device_id),
                event_type=event_type, context=context, payload=payload,
            ):
                await _persist_soon(storage, "notification_incident_tag")

        action_labels = action_labels_from_payload(payload)
        try:
            history_id = await record_notification_history(
                storage,
                status="pending",
                event_type=event_type,
                context=context,
                prepared=prepared,
                device_id=device_id,
                device=dev,
                requested_target_type=origin.get("type"),
                requested_target_id=origin.get("id"),
                requested_target_name=origin.get("name"),
                batch_id=batch_id,
                actionable=bool(action_labels),
                action_labels=action_labels,
                delivery_id=_stable_delivery_id,
            )
            if _stable_delivery_id is not None and history_id != _stable_delivery_id:
                raise RuntimeError("durable_notification_identity_unavailable")
        except Exception as exc:  # noqa: BLE001
            _discard_unbound_notification_actions(storage, hass, payload)
            await _record_isolated_target_failure(
                storage,
                target_type=target_type,
                phase="history_preparation",
                event_type=event_type,
                context=context,
                device_id=device_id,
                device=dev,
                origin=origin,
                batch_id=batch_id,
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "error_code": _transport_failure_code(
                        target_type, "history_preparation"
                    ),
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue

        try:
            delivery_id, payload_action_ids, callback_correlation_id = (
                await _prepare_delivery_tracking(
                    storage,
                    hass,
                    device_id=device_id,
                    device=dev,
                    prepared=prepared,
                    payload=payload,
                    event_type=event_type,
                    context=context,
                    target_type=target_type,
                    history_id=history_id,
                    actionable=bool(action_labels),
                    stable_delivery_id=_stable_delivery_id,
                )
            )
            receipt_requested = bool(delivery_id)
            if not delivery_id and target_type == TARGET_RUBISE_NATIVE_APP:
                # Receipts are optional; the RUBISE app's delivery identity is not.
                # Without it the phone could not deduplicate or acknowledge this.
                delivery_id = _stable_delivery_id or new_notification_delivery_id()
            if (
                target_type == TARGET_RUBISE_NATIVE_APP
                and _remember_action_delivery(storage, hass, payload_action_ids, delivery_id)
            ):
                await _persist_soon(storage, "notification_action_binding")
        except Exception as exc:  # noqa: BLE001
            _discard_unbound_notification_actions(storage, hass, payload)
            await update_notification_history(
                storage,
                history_id,
                status="failed",
                failure_code=_transport_failure_code(
                    target_type, "tracking_preparation"
                ),
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "history_id": history_id,
                    "error_code": _transport_failure_code(
                        target_type, "tracking_preparation"
                    ),
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue

        try:
            envelope = build_notification_envelope(
                notification_id=history_id,
                event_type=event_type,
                category=normalize_notification_category(
                    event_type,
                    context,
                    actionable=bool(action_labels),
                ),
                target_id=device_id,
                target_type=target_type,
                prepared=prepared,
                context=context,
                actions=(payload.get("data") or {}).get("actions")
                if isinstance(payload.get("data"), dict)
                else [],
                delivery_id=delivery_id,
                profile_id=(
                    str(dev.get("rubise_profile_id") or "")
                    if target_type == TARGET_RUBISE_NATIVE_APP
                    else ""
                ),
                privacy=(privacy := _target_lock_screen_presentation(
                    devices, device_id, dev, target_type, event_type, context, prepared,
                )),
                alarm_presentation=(
                    resolve_alarm_presentation(dev)
                    if target_type == TARGET_RUBISE_NATIVE_APP
                    else None
                ),
                pin_input=pin_input_for(dev),
                intent=(
                    _native_intent_inputs(notif, dev, event_type, context, prepared, mode_override)
                    if target_type == TARGET_RUBISE_NATIVE_APP
                    else None
                ),
            )
            if _discreet:
                # No intent, so this phone's own settings cannot make it louder.
                envelope["presentation"] = {"severity": "silent", "behavior": "silent", "alarm_stream": False}
                if isinstance(envelope.get("speech"), dict):
                    envelope["speech"]["presentation"] = "forbidden"
                    envelope["speech"].pop("name_free", None)
            if target_type == TARGET_RUBISE_NATIVE_APP and _action_result:
                # The phone folds this result into the alert it answers, so one
                # action never shows two confirmations.
                envelope.update(_action_result)
            attach_rubise_native_envelope(payload, envelope, target_type)
            if target_type == TARGET_MOBILE_APP and _apply_companion_lock_screen_privacy(payload, privacy):
                _discard_unbound_notification_actions(storage, hass, payload)
                _data = payload.get("data")
                if isinstance(_data, dict):
                    _data.pop("actions", None)
        except Exception as exc:  # noqa: BLE001
            _discard_unbound_notification_actions(storage, hass, payload)
            await update_notification_history(
                storage,
                history_id,
                status="failed",
                failure_code=_transport_failure_code(
                    target_type, "envelope_preparation"
                ),
                exception=exc,
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "history_id": history_id,
                    "delivery_id": delivery_id,
                    "error_code": _transport_failure_code(
                        target_type, "envelope_preparation"
                    ),
                }
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc
            continue
        if not _reserve_alarm_lifecycle_stage(
            storage,
            event_type=event_type,
            context=context,
            target_id=lifecycle_target_id,
        ):
            await update_notification_history(
                storage,
                history_id,
                status="skipped",
                failure_code="superseded_before_delivery",
            )
            if delivery_reports is not None:
                delivery_reports[device_id] = {
                    "accepted": False,
                    "history_id": history_id,
                    "delivery_id": delivery_id,
                    "error_code": "superseded_before_delivery",
                }
            # A skipped send must not count as delivered.
            target_ids.discard(device_id)
            continue

        try:
            if target_type not in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
                require_dispatch_allowed()
                result = await ADAPTER_REGISTRY.send(
                    hass,
                    dev,
                    envelope,
                    payload,
                )
                await update_notification_history(
                    storage,
                    history_id,
                    status="accepted" if result.accepted else "failed",
                    failure_code=None if result.accepted else "transport_rejected",
                )
                if target_type == TARGET_HTML5_PUSH and result.accepted:
                    had_failure = any(dev.get(key) for key in (
                        "last_delivery_failure",
                        "last_delivery_failure_at",
                        "last_delivery_failure_reason",
                    ))
                    dev.pop("last_delivery_failure", None)
                    dev.pop("last_delivery_failure_at", None)
                    dev.pop("last_delivery_failure_reason", None)
                    _html5_workflow_store(hass).pop(device_id, None)
                    detection_updates = detection_updates or had_failure
                    if result.transport == "html5.send_message" and await _replace_browser_incident_alert(
                        hass, storage, device_id=device_id, dev=dev, event_type=event_type,
                        context=context, tag=html5_notification_tag(envelope),
                    ):
                        detection_updates = True
                    _notification_runtime_store(hass)[device_id] = _html5_target_runtime(
                        hass,
                        device_id,
                        dev,
                        _notification_entity_registry(hass),
                    )
                if delivery_reports is not None:
                    delivery_reports[device_id] = {
                        "accepted": bool(result.accepted),
                        "history_id": history_id,
                        "delivery_id": delivery_id,
                        "transport": result.transport,
                        "receipt_supported": bool(result.receipt_supported),
                    }
            else:
                service = prepared["service_id"]
                _LOGGER.debug(
                    "home_alarm: sending notification via notify.%s event=%s mode=%s platform=%s",
                    service,
                    event_type,
                    effective_mode,
                    delivery_policy.get("platform"),
                )
                action_buttons = (
                    payload.get("data", {}).get("actions")
                    if isinstance(payload.get("data"), dict)
                    else None
                )
                if action_buttons:
                    replacement_tag = await _apply_actionable_display_mode(
                        hass,
                        storage,
                        device_id=device_id,
                        dev=dev,
                        service_id=service,
                        event_type=event_type,
                        context=context,
                        payload=payload,
                    )
                    if replacement_tag:
                        try:
                            await storage.save(emit_config_changed=False, include_history=False)
                        except Exception as exc:  # noqa: BLE001
                            _LOGGER.debug("home_alarm: failed to persist actionable replacement tag metadata: %s", exc)
                    _with_actionable_base_tag(payload, event_type, context)
                    try:
                        require_dispatch_allowed()
                        result = await ADAPTER_REGISTRY.send(
                            hass,
                            dev,
                            envelope,
                            payload,
                        )
                    except NotificationTransportRejected:
                        # The native transport refused it (unavailable, busy,
                        # expired): a plain retry would be refused the same way.
                        _discard_unbound_notification_actions(storage, hass, payload)
                        await storage.save(emit_config_changed=False, include_history=False)
                        raise
                    except NotificationTransportOutcomeUnknown:
                        # It may already be on the phone with its buttons; a
                        # plain copy would duplicate it and break those buttons.
                        raise
                    except Exception as exc:  # noqa: BLE001
                        _LOGGER.warning(
                            "home_alarm: actionable notification send failed for %s (%s); "
                            "retrying once without actions. action_count=%s error_type=%s",
                            device_id,
                            event_type,
                            len(action_buttons),
                            type(exc).__name__,
                        )
                        # Action records were persisted before the first send.
                        # Revoke them durably before a non-actionable fallback.
                        _discard_unbound_notification_actions(
                            storage, hass, payload
                        )
                        try:
                            await storage.save(emit_config_changed=False, include_history=False)
                        except Exception:
                            _LOGGER.exception(
                                "home_alarm: refusing plain fallback because "
                                "action revocation could not be persisted "
                                "target=%s",
                                device_id,
                            )
                            raise
                        plain_payload = _plain_notification_payload(payload)
                        require_dispatch_allowed()
                        result = await ADAPTER_REGISTRY.send(
                            hass,
                            dev,
                            envelope,
                            plain_payload,
                        )
                        await update_notification_history(
                            storage,
                            history_id,
                            status="accepted",
                            failure_code="actionable_payload_rejected_plain_fallback",
                            failure_message_safe="Notification delivered without action buttons because the mobile target rejected the actionable payload.",
                        )
                    else:
                        await update_notification_history(storage, history_id, status="accepted")
                else:
                    require_dispatch_allowed()
                    result = await ADAPTER_REGISTRY.send(
                        hass,
                        dev,
                        envelope,
                        payload,
                    )
                    await update_notification_history(storage, history_id, status="accepted")
                if delivery_reports is not None:
                    delivery_reports[device_id] = {
                        "accepted": True,
                        "history_id": history_id,
                        "delivery_id": delivery_id,
                        "transport": result.transport,
                        "receipt_supported": bool(receipt_requested),
                    }
                _LOGGER.debug("home_alarm: notified %s for %s", service, event_type)
        except Exception as exc:  # noqa: BLE001
            failure_code = _transport_exception_failure_code(target_type, exc)
            if delivery_reports is not None:
                report = {
                    "accepted": False,
                    "history_id": history_id,
                    "delivery_id": delivery_id,
                    "error_type": type(exc).__name__,
                    "error_code": failure_code,
                }
                if isinstance(exc, NotificationTransportOutcomeUnknown):
                    report["outcome"] = "unknown"
                delivery_reports[device_id] = report
            if target_type == TARGET_HTML5_PUSH:
                # A registration-ready override is a one-shot probe. Any
                # transport failure consumes it; another retry requires an
                # explicit registration-ready action.
                _html5_workflow_store(hass).pop(device_id, None)
                if _is_html5_subscription_expired_error(exc):
                    dev["last_delivery_failure"] = "send_failed"
                    dev["last_delivery_failure_at"] = utcnow().isoformat()
                    dev["last_delivery_failure_reason"] = "subscription_expired"
                    dev.pop("available", None)
                    dev.pop("availability_reason", None)
                    runtime = _html5_target_runtime(
                        hass,
                        device_id,
                        dev,
                        _notification_entity_registry(hass),
                    )
                    runtime["status"] = "subscription_expired"
                    runtime["reason"] = "send_reported_expired_subscription"
                    _notification_runtime_store(hass)[device_id] = runtime
                    detection_updates = True
                    manager = hass.data.get(DOMAIN, {}).get("notification_manager")
                    if manager and hasattr(manager, "async_schedule_html5_reconciliation"):
                        manager.async_schedule_html5_reconciliation()
            outcome_unknown = isinstance(exc, NotificationTransportOutcomeUnknown)
            _LOGGER.warning(
                "home_alarm: notification %s for %s (%s) error_type=%s",
                "outcome unknown" if outcome_unknown else "send failed",
                device_id,
                event_type,
                type(exc).__name__,
            )
            await update_notification_history(
                storage,
                history_id,
                status="interrupted" if outcome_unknown else "failed",
                failure_code=(
                    "notification_transport_outcome_unknown"
                    if outcome_unknown
                    else failure_code
                ),
                failure_message_safe=(
                    "Home Assistant started the notification request but did not finish before the transport timeout. Delivery may still have completed."
                    if outcome_unknown
                    else None
                ),
                exception=None if outcome_unknown else exc,
            )
            if propagate_target_errors and (target_device_id is None or target_device_id == device_id):
                propagated_error = exc

    if detection_updates:
        try:
            await _persist_soon(storage, "notification_platform_detection")
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: failed to persist notification platform detection updates: %s", exc)

    pending_fallbacks = (
        [(target_device_id, _companion_fallback)]
        if target_device_id is not None and _companion_fallback
        else [] if target_device_id is not None or _fanout_child
        else list(route_fallbacks.items())
    )
    for rubise_id, companion_id in pending_fallbacks:
        if str((_fallback_reports.get(rubise_id) or {}).get("error_code") or "") not in _RUBISE_FALLBACK_CODES:
            continue
        # The same phone's RUBISE target could not take this alert after all
        # (its registration or the bridge refused it): the Companion copy
        # that was left out for it carries this alert instead.
        fallback_reports: dict[str, dict] = {}
        try:
            reached = await async_send_notification(
                hass, storage, event_type, context,
                target_device_id=companion_id,
                mode_override=mode_override,
                propagate_target_errors=propagate_target_errors,
                delivery_reports=fallback_reports,
                _fanout_child=True,
                _include_mirrors=False,
                _target_origin={"type": "same_phone_fallback", "id": rubise_id,
                                "name": str(companion_id)},
                _dispatch_guard=_dispatch_guard,
                _discreet=_discreet,
                _ignore_absence=_ignore_absence or rubise_id in absence_covered,
            )
        except Exception:  # noqa: BLE001 - the RUBISE error below is the one reported
            reached = set()
        report = fallback_reports.get(companion_id) or {}
        delivery_reports.update(fallback_reports)
        if report.get("accepted") is True:
            # The phone was reached; callers that look up the RUBISE id see it.
            delivery_reports[rubise_id] = {
                **report, "accepted": True, "fallback_target_id": companion_id,
            }
            target_ids = set(target_ids) | set(reached)
            if target_device_id is None or target_device_id == rubise_id:
                propagated_error = None

    if propagated_error is not None:
        raise propagated_error

    return target_ids


# RUBISE send failures that mean "this phone cannot take it through RUBISE now".
_RUBISE_FALLBACK_CODES = frozenset({
    "rubise_native_registration_mismatch",
    "mobile_registration_missing",
    "mobile_registration_ambiguous",
    "rubise_native_target_unavailable",
})


# ─────────────────────────────────────────────────────────────
# Notification manager (event bus listener)
# ─────────────────────────────────────────────────────────────

_ARMED_STATES = {"armed_home", "armed_away", "armed_night", "armed_vacation", "armed_custom_bypass"}
# The only events "skip my own actions" can remove. Alarms, SOS, duress, and
# failure results are never in this set.
_OWN_ACTION_EVENTS = frozenset({"alarm_armed", "alarm_disarmed"})
_SENSOR_ALERT_INACTIVE_EVENTS = INACTIVE_SENSOR_STATES | {
    "close",
    "available",
    "unavailable",
    "unknown",
    "battery_low",
    "low_battery",
    "diagnostic",
    "pairing",
    "paired",

    "learned",
}
_SENSOR_ALERT_ACTIVE_STATES = ACTIVE_SENSOR_STATES | PRESENCE_ACTIVE_STATES
_SENSOR_ALERT_SCHEDULE_MODES = {"always", "scheduled", "disabled"}
_SENSOR_ALERT_WEEKDAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
_SENSOR_ALERT_EVENT_TYPE = "rubise_home_alarm_sensor_alert"
_SENSOR_ALERT_RULE_CONCURRENCY = 4
_SENSOR_ALERT_TARGET_CONCURRENCY = 8
# Inside the 30-second side-effect limit, so a hung phone cannot cancel the
# whole rule and lose the cooldown of the phones that did get the alert.
_SENSOR_ALERT_TARGET_SECONDS = 25
_SENSOR_ALERT_CRITICAL_SEVERITIES = {"critical", "emergency"}
_SENSOR_ALERT_MAX_SOURCE_LOCKS = 512
_MAX_REMEMBERED_STATE_ACTORS = 16


def _sensor_alert_time(value) -> time | None:
    try:
        return datetime.strptime(str(value or ""), "%H:%M").time()
    except (TypeError, ValueError):
        return None


def normalize_sensor_alert_schedule(
    schedule: dict | None,
    *,
    default_timezone: str | None = None,
    strict: bool = False,
) -> dict:
    """Return the stable schedule schema used by Sensor Alerts."""
    schedule = schedule if isinstance(schedule, dict) else {}
    mode = str(schedule.get("mode") or "always").strip().lower()
    if mode not in _SENSOR_ALERT_SCHEDULE_MODES:
        if strict:
            raise ValueError("invalid_schedule_mode")
        mode = "always"
    # Sensor Alert windows use the Home Assistant timezone supplied at runtime.
    # Legacy per-rule timezone values are intentionally discarded.
    timezone = ""
    windows: list[dict] = []
    raw_windows = schedule.get("windows") if isinstance(schedule.get("windows"), list) else []
    for raw in raw_windows:
        if not isinstance(raw, dict):
            if strict:
                raise ValueError("invalid_schedule_window")
            continue
        start = str(raw.get("start") or "").strip()
        end = str(raw.get("end") or "").strip()
        start_time = _sensor_alert_time(start)
        end_time = _sensor_alert_time(end)
        days = [
            str(day).strip().lower()
            for day in (raw.get("days") if isinstance(raw.get("days"), list) else [])
            if str(day).strip().lower() in _SENSOR_ALERT_WEEKDAYS
        ]
        days = list(dict.fromkeys(days))
        if start_time is None or end_time is None or start_time == end_time or not days:
            if strict:
                raise ValueError("invalid_schedule_window")
            continue
        windows.append({"start": start, "end": end, "days": days})
    if mode == "scheduled" and not windows:
        if strict:
            raise ValueError("scheduled_windows_required")
        return {"mode": "disabled", "timezone": timezone, "windows": []}
    return {"mode": mode, "timezone": timezone, "windows": windows}


def normalize_sensor_alert_expiry(value) -> str | None:
    """Normalize an absolute expiry; reject ambiguous local timestamps."""
    if value is None:
        return None
    if not isinstance(value, str) or not value.strip():
        raise ValueError("invalid_sensor_alert_expiry")
    try:
        expiry = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if expiry.tzinfo is None or expiry.utcoffset() is None:
            raise ValueError("timezone_required")
        return expiry.astimezone(datetime_timezone.utc).isoformat()
    except (ValueError, OverflowError) as exc:
        raise ValueError("invalid_sensor_alert_expiry") from exc


def sensor_alert_local_expiry(value, zone_name: str) -> str | None:
    """Resolve an editor wall time, rejecting nonexistent or ambiguous DST times."""
    if value in (None, ""):
        return None
    if not isinstance(value, str):
        raise ValueError("invalid_sensor_alert_expiry")
    try:
        local = datetime.fromisoformat(value)
        if local.tzinfo is not None:
            raise ValueError("local_time_required")
        zone = ZoneInfo(zone_name)
        candidates = {local.replace(tzinfo=zone, fold=fold).astimezone(datetime_timezone.utc)
                      for fold in (0, 1)
                      if local.replace(tzinfo=zone, fold=fold).astimezone(datetime_timezone.utc)
                      .astimezone(zone).replace(tzinfo=None) == local}
        if len(candidates) != 1:
            raise ValueError("ambiguous_or_nonexistent_time")
        return candidates.pop().isoformat()
    except (ValueError, ZoneInfoNotFoundError) as exc:
        raise ValueError("invalid_sensor_alert_expiry") from exc


def sensor_alert_rule_expired(rule: dict, now: datetime | None = None) -> bool:
    try:
        value = normalize_sensor_alert_expiry(rule.get("expires_at"))
        if value is None:
            return False
        current = now or utcnow()
        if current.tzinfo is None:
            current = current.replace(tzinfo=datetime_timezone.utc)
        return current >= datetime.fromisoformat(value)
    except (ValueError, TypeError, OverflowError):
        # Invalid stored expiry must not make a bounded rule run indefinitely.
        return True


def is_sensor_alert_rule_active_now(
    rule: dict,
    now: datetime | None = None,
    timezone: str | None = None,
) -> bool:
    """Evaluate a rule schedule; overnight window days identify their start day."""
    if rule.get("enabled", True) is False or sensor_alert_rule_expired(rule, now):
        return False
    schedule = normalize_sensor_alert_schedule(rule.get("schedule"), default_timezone=timezone)
    if schedule["mode"] == "disabled":
        return False
    if schedule["mode"] == "always":
        return True
    tz_name = schedule.get("timezone") or timezone or "UTC"
    try:
        tz = ZoneInfo(tz_name)
    except ZoneInfoNotFoundError:
        tz = ZoneInfo("UTC")
    current = now or utcnow()
    if current.tzinfo is None:
        current = current.replace(tzinfo=tz)
    else:
        current = current.astimezone(tz)
    current_day = _SENSOR_ALERT_WEEKDAYS[current.weekday()]
    previous_day = _SENSOR_ALERT_WEEKDAYS[(current.weekday() - 1) % 7]
    current_time = current.time().replace(tzinfo=None)
    for window in schedule["windows"]:
        start = _sensor_alert_time(window.get("start"))
        end = _sensor_alert_time(window.get("end"))
        days = set(window.get("days") or [])
        if not start or not end:
            continue
        if start < end:
            if current_day in days and start <= current_time < end:
                return True
        elif (current_day in days and current_time >= start) or (
            previous_day in days and current_time < end
        ):
            return True
    return False


class HomeAlarmNotificationManager:
    """Subscribes to alarm bus events and dispatches notifications.

    Owns per-device escalation tasks: independent asyncio loops that repeat
    the alarm_triggered notification for each enabled device while the alarm
    remains in the triggered state.
    """

    def __init__(self, hass: HomeAssistant, storage) -> None:
        self._hass    = hass
        self._storage = storage
        self._unsubs: list = []
        self._sensor_alert_unsubs: list = []
        # Last real (non-outage) state per Sensor Alert entity, so a return
        # from "unavailable" is compared with what the sensor last reported.
        self._binary_alert_last_real: dict[str, str] = {}
        self._sensor_alert_reload_task: asyncio.Task | None = None
        self._sensor_alert_reload_pending = False
        self._escalation_tasks: dict[str, asyncio.Task] = {}
        self._background_tasks: set[asyncio.Task] = set()
        self._escalation_task_incidents: dict[str, str] = {}
        self._preserve_device_escalations = False
        self._html5_reconcile_task: asyncio.Task | None = None
        self._lifecycle_lock = asyncio.Lock()
        self._sensor_alert_source_locks: dict[tuple[str, str], asyncio.Lock] = {}
        self._tearing_down = False
        self._alarm_effects = None
        self._alarm_delivery_generation = 0

    async def async_setup(self) -> None:
        """Register event listeners and run initial device discovery."""
        async with self._lifecycle_lock:
            self._tearing_down = False
            self._preserve_device_escalations = True
            try:
                await self._async_teardown_locked()
                await self._async_setup_locked()
            except Exception:
                await self._async_teardown_locked()
                raise
            finally:
                self._preserve_device_escalations = False

    async def _async_setup_locked(self) -> None:
        self._alarm_effects = AlarmSideEffects()
        # Runtime authorization must never survive integration reload/restart.
        secure_action_registry(self._hass).clear()
        self._unsubs.clear()
        for event_type, handler in (
            ("home_alarm_triggered", self._on_triggered),
            ("home_alarm_state_changed", self._on_state_changed),
            ("home_alarm_security_alert", self._on_security_alert),
            ("home_alarm_sensor_anomaly", self._on_sensor_anomaly),
            ("home_alarm_sensor_health", self._on_sensor_health),
            ("home_alarm_sos_triggered", self._on_sos_triggered),
            ("home_alarm_sos_cleared", self._on_sos_cleared),
            ("home_alarm_open_sensors", self._on_open_sensors),
            ("mobile_app_notification_action", self._on_mobile_notification_action),
            ("mobile_app_notification_received", self._on_mobile_notification_received),
            ("mobile_app_notification_cleared", self._on_mobile_notification_cleared),
            ("entity_registry_updated", self._on_notification_registry_updated),
            ("state_changed", self._on_notification_entity_state_changed),
            ("service_registered", self._on_notify_service_changed),
            ("service_removed", self._on_notify_service_changed),
        ):
            if event_type.startswith("home_alarm_"):
                async def dispatch(event, handler=handler, event_type=event_type, effects=self._alarm_effects):
                    if not self._tearing_down:
                        effects.submit(
                            event_type, lambda: handler(event),
                        )
                listener = dispatch
            else:
                listener = handler
            self._unsubs.append(self._hass.bus.async_listen(event_type, listener))
        await async_discover_devices(self._hass, self._storage)
        await self._async_reload_sensor_alerts_locked()
        await self._restore_device_escalations()

    async def async_teardown(self) -> None:
        """Stop all escalation tasks, then unsubscribe all listeners."""
        self._tearing_down = True
        async with self._lifecycle_lock:
            await self._async_teardown_locked()

    async def _async_teardown_locked(self) -> None:
        self._alarm_delivery_generation += 1
        if self._alarm_effects is not None:
            await self._alarm_effects.close()
        await self._stop_all_escalations()
        html5_task = self._html5_reconcile_task
        self._html5_reconcile_task = None
        if html5_task and not html5_task.done():
            html5_task.cancel()
            try:
                await html5_task
            except asyncio.CancelledError:
                pass
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("home_alarm: notification listener teardown failed", exc_info=True)
        self._unsubs.clear()
        await self._async_teardown_sensor_alerts_locked()

    def async_schedule_sensor_alert_reload(self) -> None:
        """Coalesce listener reloads without holding an HTTP mutation open."""
        if self._tearing_down:
            return
        self._sensor_alert_reload_pending = True
        task = self._sensor_alert_reload_task
        if task is not None and not task.done():
            return

        async def _reload() -> None:
            try:
                while self._sensor_alert_reload_pending and not self._tearing_down:
                    self._sensor_alert_reload_pending = False
                    await self.async_reload_sensor_alerts()
            except asyncio.CancelledError:
                raise
            except Exception:  # noqa: BLE001 - runtime reconciliation is isolated
                _LOGGER.exception(
                    "home_alarm: Sensor Alert listener reconciliation failed"
                )
            finally:
                if self._sensor_alert_reload_task is asyncio.current_task():
                    self._sensor_alert_reload_task = None

        self._sensor_alert_reload_task = self._hass.async_create_task(
            _reload(), "RUBISE Sensor Alert listener reconciliation"
        )

    async def async_reconcile_notification_target_lifecycle(self, target_id: str) -> None:
        """Stop runtime work and clear transient state after exclude/restore."""
        target_id = str(target_id or "").strip()
        task = self._escalation_tasks.pop(target_id, None)
        self._escalation_task_incidents.pop(target_id, None)
        if task and not task.done():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        await self._drop_device_escalation_record(target_id)
        _notification_runtime_store(self._hass).pop(target_id, None)
        _html5_workflow_store(self._hass).pop(target_id, None)
        secure_action_registry(self._hass).invalidate_target(target_id)
        await self.async_reload_sensor_alerts()
        self.async_schedule_html5_reconciliation()

    def _accept_internal_alarm_event(self, event: Event, event_name: str) -> bool:
        """Reject user-context attempts to spoof RUBISE's private bus events."""
        context = getattr(event, "context", None)
        user_id = getattr(context, "user_id", None)
        if user_id:
            _LOGGER.warning(
                "home_alarm: ignored user-originated internal event type=%s",
                event_name,
            )
            return False
        return True

    def async_schedule_html5_reconciliation(self) -> None:
        """Coalesce registry/state churn into one runtime health refresh."""
        if self._tearing_down:
            return
        if self._html5_reconcile_task and not self._html5_reconcile_task.done():
            return

        async def _reconcile() -> None:
            try:
                await asyncio.sleep(_HTML5_RECONCILE_DELAY_SECONDS)
                await async_discover_devices(self._hass, self._storage, return_summary=True)
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # noqa: BLE001
                _LOGGER.debug(
                    "home_alarm: HTML5 target reconciliation failed error_type=%s",
                    type(exc).__name__,
                )
            finally:
                self._html5_reconcile_task = None

        coro = _reconcile()
        try:
            self._html5_reconcile_task = self._hass.async_create_task(coro)
        except Exception:
            coro.close()
            self._html5_reconcile_task = None
            _LOGGER.exception(
                "home_alarm: HTML5 target reconciliation task creation failed"
            )

    async def _on_notification_registry_updated(self, event: Event) -> None:
        entity_id = str((event.data or {}).get("entity_id") or "")
        if not entity_id or entity_id.startswith("notify."):
            self.async_schedule_html5_reconciliation()

    async def _on_notify_service_changed(self, event: Event) -> None:
        # A legacy notify target is reachable only while its service exists.
        # Integrations that load after RUBISE register theirs later, so the
        # availability stored at startup must be re-checked when one appears
        # or goes away; the save that follows refreshes Overview health.
        if str((event.data or {}).get("domain") or "") == "notify":
            self.async_schedule_html5_reconciliation()

    async def _on_notification_entity_state_changed(self, event: Event) -> None:
        entity_id = str((event.data or {}).get("entity_id") or "")
        if entity_id.startswith("notify."):
            self.async_schedule_html5_reconciliation()
            return
        if not entity_id.startswith("event."):
            return

        new_state = (event.data or {}).get("new_state")
        old_state = (event.data or {}).get("old_state")
        if new_state is None or str(getattr(new_state, "state", "") or "") in {
            "",
            "unknown",
            "unavailable",
        }:
            return
        if (
            old_state is not None
            and getattr(old_state, "state", None) == getattr(new_state, "state", None)
            and getattr(old_state, "attributes", None) == getattr(new_state, "attributes", None)
        ):
            return

        is_html5, targets = _html5_event_entity_targets(self._hass, entity_id)
        if not is_html5:
            return
        attributes = getattr(new_state, "attributes", None)
        data = dict(attributes) if isinstance(attributes, Mapping) else {}
        callback_type = str(data.pop("event_type", "") or "").strip().lower()
        if callback_type not in {"received", "clicked", "closed"}:
            return
        data["target"] = targets
        try:
            await self._handle_html5_notification_callback(
                callback_type,
                data,
                source=f"html5_event_entity.{callback_type}",
            )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug(
                "home_alarm: HTML5 event entity callback failed error_type=%s",
                type(exc).__name__,
            )

    # ── Escalation management ─────────────────────────────────────────────

    def _device_escalation_runtime(self) -> dict:
        """In-progress per-device repeats. Kept out of portable backups."""
        notif = self._storage.data.get("notifications")
        if not isinstance(notif, dict):
            notif = {}
            self._storage.data["notifications"] = notif
        runtime = notif.get("runtime")
        if not isinstance(runtime, dict):
            runtime = {}
            notif["runtime"] = runtime
        records = runtime.get("device_escalations")
        if not isinstance(records, dict):
            records = {}
            runtime["device_escalations"] = records
        return records

    def _alarm_state_object(self):
        """The alarm entity's state, also after it was renamed in Home Assistant."""
        entity = ((getattr(self._hass, "data", None) or {}).get(DOMAIN) or {}).get("alarm_entity")
        entity_id = getattr(entity, "entity_id", None)
        getter = getattr(getattr(self._hass, "states", None), "get", None)
        if not callable(getter):
            return None
        return getter(entity_id if isinstance(entity_id, str) and entity_id else _ALARM_ENTITY_ID)

    def _alarm_repeat_still_active(self) -> bool:
        """Follow a definite entity state, and storage when the entity is absent."""
        storage_triggered = self._storage.data.get("state") == "triggered"
        try:
            entity = self._alarm_state_object()
        except Exception:  # noqa: BLE001 - a state-machine gap is not a disarm
            entity = None
        if entity is None:
            return storage_triggered
        entity_state = str(getattr(entity, "state", "") or "")
        if entity_state in {"", "unknown", "unavailable"}:
            return storage_triggered
        return entity_state == "triggered"

    def _device_repeat_stop_reason(self, device_id: str, context: dict) -> str | None:
        incident_id = context.get("alarm_incident_id") or context.get("incident_id")
        trigger_runtime = self._storage.data.get("trigger_runtime")
        if not isinstance(trigger_runtime, dict):
            trigger_runtime = {}
        current_incident = trigger_runtime.get("incident_id")
        if incident_id and current_incident != incident_id:
            return "incident"
        if not self._alarm_repeat_still_active():
            return "alarm"
        dev = (
            self._storage.data
            .get("notifications", {})
            .get("devices", {})
            .get(device_id, {})
        )
        if not notification_target_is_enabled(dev):
            return "device"
        esc = dev.get("escalation") if isinstance(dev.get("escalation"), dict) else {}
        if not esc.get("enabled", False):
            return "disabled"
        return None

    async def _save_device_escalation_runtime(self) -> None:
        try:
            await self._storage.save(emit_config_changed=False, include_history=False)
        except Exception:  # noqa: BLE001 - the in-memory loop still owns this attempt
            _LOGGER.exception("home_alarm: device escalation runtime save failed")

    async def _drop_device_escalation_record(self, device_id: str) -> None:
        records = self._device_escalation_runtime()
        if device_id not in records:
            return
        records.pop(device_id, None)
        await self._save_device_escalation_runtime()

    def _seed_device_escalation_record(
        self,
        device_id: str,
        event_type: str,
        context: dict,
        incident_id: str,
        esc: dict,
    ) -> None:
        try:
            interval = max(10, int(esc.get("interval_seconds", 30)))
        except (TypeError, ValueError):
            interval = 30
        self._device_escalation_runtime()[device_id] = {
            "incident_id": incident_id,
            "event_type": event_type,
            "context": copy.deepcopy(context),
            "count": 0,
            "pending_ids": [],
            "next_at": (utcnow() + timedelta(seconds=interval)).isoformat(timespec="seconds"),
        }

    def _spawn_background(self, coro, name: str) -> None:
        """Run optional follow-up work without delaying the caller."""
        creator = getattr(self._hass, "async_create_background_task", None)
        try:
            if callable(creator):
                creator(coro, name)
            elif callable(getattr(self._hass, "async_create_task", None)):
                self._hass.async_create_task(coro)
            else:
                task = asyncio.get_running_loop().create_task(coro, name=name)
                self._background_tasks.add(task)
                task.add_done_callback(self._background_tasks.discard)
        except Exception:  # noqa: BLE001
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            _LOGGER.debug("home_alarm: background task %s could not start", name, exc_info=True)

    def _launch_device_escalation(
        self,
        device_id: str,
        event_type: str,
        context: dict,
        incident_id: str,
    ) -> None:
        coro = self._device_escalation_loop(device_id, event_type, context)
        # Repeats run until the alarm clears. A background task keeps them out
        # of HA's startup and shutdown barriers; the stored record resumes them.
        creator = getattr(self._hass, "async_create_background_task", None)
        try:
            if callable(creator):
                task = creator(coro, f"home_alarm_notification_escalation_{device_id}")
            else:
                task = self._hass.async_create_task(coro)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            _LOGGER.exception(
                "home_alarm: escalation task creation failed for %s",
                device_id,
            )
            return
        self._escalation_tasks[device_id] = task
        self._escalation_task_incidents[device_id] = incident_id
        _LOGGER.debug("home_alarm: escalation task started for %s", device_id)

    async def _restore_device_escalations(self) -> None:
        """Resume repeats for an alarm that is still triggered after restart."""
        records = self._device_escalation_runtime()
        if self._storage.data.get("state") != "triggered":
            if records:
                records.clear()
                await self._save_device_escalation_runtime()
            return
        trigger_runtime = self._storage.data.get("trigger_runtime")
        if not isinstance(trigger_runtime, dict):
            trigger_runtime = {}
        current_incident = str(trigger_runtime.get("incident_id") or "")
        devices = self._storage.data.get("notifications", {}).get("devices", {})
        changed = False
        for device_id, record in list(records.items()):
            if not isinstance(record, dict):
                records.pop(device_id, None)
                changed = True
                continue
            incident_id = str(record.get("incident_id") or "")
            if current_incident and incident_id and incident_id != current_incident:
                records.pop(device_id, None)
                changed = True
                continue
            dev = devices.get(device_id, {}) if isinstance(devices, dict) else {}
            esc = dev.get("escalation") if isinstance(dev, dict) and isinstance(dev.get("escalation"), dict) else {}
            if not esc.get("enabled", False) or not notification_target_is_enabled(dev):
                records.pop(device_id, None)
                changed = True
                continue
            existing = self._escalation_tasks.get(device_id)
            if existing and not existing.done():
                continue
            context = record.get("context") if isinstance(record.get("context"), dict) else {}
            event_type = str(record.get("event_type") or "alarm_triggered")
            self._launch_device_escalation(device_id, event_type, context, incident_id)
        if changed:
            await self._save_device_escalation_runtime()

    async def _start_escalations(
        self,
        event_type: str,
        context: dict,
        target_ids: set[str],
    ) -> None:
        """Start an independent escalation task for each eligible device."""
        if self._tearing_down:
            return
        incident_id = str(context.get("alarm_incident_id") or context.get("incident_id") or "")
        devices = self._storage.data.get("notifications", {}).get("devices", {})
        seeded = False
        # One phone, one alert: a phone's Companion copy does not repeat
        # alongside its RUBISE target while RUBISE reaches it.
        target_ids = without_same_phone_companions(self._storage, target_ids)
        for device_id in target_ids:
            dev = devices.get(device_id, {})
            esc = dev.get("escalation", {})
            if not isinstance(esc, dict) or not esc.get("enabled", False):
                continue
            existing = self._escalation_tasks.get(device_id)
            if existing and not existing.done():
                previous_incident = self._escalation_task_incidents.get(device_id, "")
                if not incident_id or previous_incident == incident_id:
                    _LOGGER.debug(
                        "home_alarm: escalation already active for %s, skipping", device_id)
                    continue
                existing.cancel()
                self._escalation_task_incidents.pop(device_id, None)
                try:
                    await existing
                except asyncio.CancelledError:
                    pass
                except Exception:  # noqa: BLE001
                    _LOGGER.debug(
                        "home_alarm: previous escalation task ended during replacement",
                        exc_info=True,
                    )
            self._seed_device_escalation_record(
                device_id, event_type, context, incident_id, esc,
            )
            seeded = True
            self._launch_device_escalation(device_id, event_type, context, incident_id)
        if seeded:
            await self._save_device_escalation_runtime()

    async def _stop_all_escalations(self, *, clear_runtime: bool = False) -> None:
        """Cancel delivery without letting a stuck transport prevent cleanup."""
        tasks = set()
        for device_id, task in list(self._escalation_tasks.items()):
            if not task.done():
                task.cancel()
                tasks.add(task)
            else:
                self._escalation_tasks.pop(device_id, None)
                self._escalation_task_incidents.pop(device_id, None)
        if tasks:
            _, pending = await asyncio.wait(tasks, timeout=0.25)
            if pending:
                _LOGGER.error("home_alarm: escalation cancellation still pending count=%s", len(pending))
        if clear_runtime and not self._preserve_device_escalations:
            self._device_escalation_runtime().clear()
            await self._save_device_escalation_runtime()
        _LOGGER.debug("home_alarm: all escalation tasks stopped")

    def _claim_mirror_repeat(self, mirror_id: str, device_id: str, interval: int) -> bool:
        """Whether this phone's repeat also carries the mirror.

        Several phones repeat side by side; the mirror goes out once per round,
        with whichever of them comes first.
        """
        claims = self.__dict__.setdefault("_mirror_repeat_claims", {})
        owner, claimed_at = claims.get(mirror_id, ("", None))
        now = time_module.monotonic()
        if owner != device_id and claimed_at is not None and now - claimed_at < interval * 0.8:
            return False
        claims[mirror_id] = (device_id, now)
        return True

    async def _device_escalation_loop(
        self,
        device_id: str,
        event_type: str,
        context: dict,
    ) -> None:
        """Repeat notifications for one device until the alarm clears or the task is cancelled."""
        _LOGGER.debug("home_alarm: escalation loop started for %s", device_id)
        try:
            while True:
                record = self._device_escalation_runtime().get(device_id)
                if not isinstance(record, dict):
                    record = {}
                interval = 30
                dev = (
                    self._storage.data
                    .get("notifications", {})
                    .get("devices", {})
                    .get(device_id, {})
                )
                esc = dev.get("escalation") if isinstance(dev, dict) and isinstance(dev.get("escalation"), dict) else {}
                try:
                    interval = max(10, int(esc.get("interval_seconds", 30)))
                except (TypeError, ValueError):
                    interval = 30
                next_at = parse_utc_timestamp(record.get("next_at")) if record else None
                delay = interval
                if next_at is not None:
                    delay = max(0.0, (next_at - utcnow()).total_seconds())
                await asyncio.sleep(delay)
                stop_reason = self._device_repeat_stop_reason(device_id, context)
                if stop_reason:
                    _LOGGER.debug(
                        "home_alarm: escalation stopping — %s (%s)", stop_reason, device_id)
                    await self._drop_device_escalation_record(device_id)
                    break

                dev = (
                    self._storage.data
                    .get("notifications", {})
                    .get("devices", {})
                    .get(device_id, {})
                )
                esc = dev.get("escalation") if isinstance(dev, dict) and isinstance(dev.get("escalation"), dict) else {}
                try:
                    max_repeats = int(esc.get("max_repeats", 0) or 0)
                except (TypeError, ValueError):
                    max_repeats = 0
                mode_override: str | None = esc.get("mode_override") or None
                record = self._device_escalation_runtime().setdefault(device_id, {})
                try:
                    count = int(record.get("count") or 0)
                except (TypeError, ValueError):
                    count = 0
                devices = self._storage.data.get("notifications", {}).get("devices", {})
                if (
                    device_id in absence_skipped_target_ids(self._storage, devices, event_type, context)
                    or device_id in no_access_target_codes(self._storage, devices)
                ):
                    # Its person is absent or without access: nothing is sent
                    # until that changes.
                    record["next_at"] = (
                        utcnow() + timedelta(seconds=interval)
                    ).isoformat(timespec="seconds")
                    await self._save_device_escalation_runtime()
                    continue
                pending = [
                    str(item)
                    for item in (record.get("pending_ids") or [])
                    if str(item or "").strip()
                ]
                if not pending:
                    pending = [
                        target_id for target_id in independent_delivery_ids(
                            self._storage, event_type, context, [device_id],
                        )
                        if target_id == device_id
                        or self._claim_mirror_repeat(target_id, device_id, interval)
                    ]
                if not pending:
                    record["next_at"] = (
                        utcnow() + timedelta(seconds=interval)
                    ).isoformat(timespec="seconds")
                    await self._save_device_escalation_runtime()
                    continue

                next_count = count + 1
                _LOGGER.debug(
                    "home_alarm: escalation repeat #%d → %s", next_count, device_id)
                # If RUBISE refuses the repeat, the same phone's Companion
                # target carries it, unless that one is repeating by itself.
                companion_id = replaced_companion_id(devices, device_id)
                companion_task = self._escalation_tasks.get(companion_id)
                if companion_task is not None and not companion_task.done():
                    companion_id = ""
                failed_at = None
                for index, target_id in enumerate(pending):
                    try:
                        delivered = await async_send_notification(
                            self._hass,
                            self._storage,
                            event_type,
                            context,
                            target_device_id=target_id,
                            mode_override=mode_override,
                            propagate_target_errors=True,
                            _include_mirrors=False,
                            _companion_fallback=(companion_id or None) if target_id == device_id else None,
                        )
                    except asyncio.CancelledError:
                        raise
                    except Exception:  # noqa: BLE001
                        _LOGGER.exception(
                            "home_alarm: escalation repeat failed; will retry device=%s",
                            device_id,
                        )
                        delivered = set()
                    if not delivered and target_id == device_id:
                        failed_at = index
                        break
                    # A mirror that failed or was switched off misses this
                    # copy; it must never hold up the phone's next repeat.
                    record["pending_ids"] = pending[index + 1 :]
                    await self._save_device_escalation_runtime()
                if failed_at is not None:
                    record["pending_ids"] = pending[failed_at:]
                    record["next_at"] = (
                        utcnow() + timedelta(seconds=interval)
                    ).isoformat(timespec="seconds")
                    await self._save_device_escalation_runtime()
                    continue

                # A raised or empty transport result is not a delivered repeat.
                # Only a dispatcher-confirmed send consumes the repeat budget.
                count = next_count
                record["count"] = count
                record["pending_ids"] = []
                record["next_at"] = (
                    utcnow() + timedelta(seconds=interval)
                ).isoformat(timespec="seconds")
                await self._save_device_escalation_runtime()

                if max_repeats > 0 and count >= max_repeats:
                    _LOGGER.debug(
                        "home_alarm: escalation max_repeats (%d) reached for %s",
                        max_repeats, device_id,
                    )
                    await self._drop_device_escalation_record(device_id)
                    break

        except asyncio.CancelledError:
            _LOGGER.debug("home_alarm: escalation task cancelled for %s", device_id)
            raise
        except Exception:
            _LOGGER.exception(
                "home_alarm: escalation task failed for %s",
                device_id,
            )
        finally:
            # Remove from the tracking dict whether we finished or were cancelled.
            # A reload keeps the stored record so setup can resume it.
            if self._escalation_tasks.get(device_id) is asyncio.current_task():
                self._escalation_tasks.pop(device_id, None)
                self._escalation_task_incidents.pop(device_id, None)

    # ── Event handlers ────────────────────────────────────────────────────

    async def _on_triggered(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_triggered"):
            return
        generation = getattr(self, "_alarm_delivery_generation", 0)
        try:
            armed_mode = event.data.get("armed_mode", "?")
            mode_label = (
                self._storage.data.get("modes", {}).get(armed_mode, {}).get("label")
                or armed_mode
            )
            if not mode_label and event.data.get("trigger_source") == "always_on":
                # Triggered while disarmed by an Always on zone's sensor.
                mode_label = "Always on"
            zone = event.data.get("zone")
            sensor_name = event.data.get("initial_sensor", "?")
            # Append zone to sensor display string so every notification shows location
            sensor_display = f"{sensor_name} ({zone})" if zone else sensor_name
            ctx = {
                "sensor": sensor_display,
                "sensor_name": sensor_name,
                "sensor_id": event.data.get("initial_sensor_id"),
                "sensor_type": event.data.get("initial_sensor_type"),
                "zone": zone,
                "zone_name": zone,
                "mode":   mode_label,
                "armed_mode": armed_mode,
                "mode_label_source": self._mode_label_source(armed_mode),
                "alarm_state": "triggered",
                "state": "triggered",
                "severity": "critical",
                "source": event.data.get("source") or "alarm_triggered",
                "trigger_source": event.data.get("trigger_source") or "sensor",
                "triggered_at": event.data.get("triggered_at"),
                "incident_id": event.data.get("incident_id") or event.data.get("alarm_incident_id"),
                "alarm_incident_id": event.data.get("alarm_incident_id") or event.data.get("incident_id"),
                "alarm_mode_key": event.data.get("alarm_mode_key"),
                "mode_notification_severity": event.data.get("mode_notification_severity"),
                "mode_notification_resolution": event.data.get("mode_notification_resolution"),
                "mode_notification_snapshot_at": event.data.get("mode_notification_snapshot_at"),
            }
            if event.data.get("notification_already_sent"):
                target_ids = {
                    str(device_id)
                    for device_id in (event.data.get("notification_target_ids") or [])
                    if str(device_id or "").strip()
                }
                _LOGGER.debug(
                    "home_alarm: alarm_triggered bus initial notification already handled; targets=%s",
                    sorted(target_ids),
                )
                await self._start_escalations("alarm_triggered", ctx, target_ids)
                return
            # Send initial notification; collect resolved device IDs for escalation
            target_ids = await async_send_notification(
                self._hass, self._storage, "alarm_triggered", ctx)
            incident_id = ctx.get("incident_id")
            if incident_id and (
                self._storage.data.get("state") != "triggered"
                or self._storage.data.get("trigger_runtime", {}).get("incident_id") != incident_id
            ):
                return
            if getattr(self, "_alarm_delivery_generation", 0) != generation:
                return
            # Start independent per-device escalation loops for eligible devices
            await self._start_escalations("alarm_triggered", ctx, target_ids)
        except Exception:
            _LOGGER.exception("home_alarm: _on_triggered handler failed")

    def remember_state_actor(self, generation, actor: dict) -> None:
        """Who caused one state change, kept off the public event bus.

        The name and the acting device are matched to that one state change,
        so a later automatic change can never be credited to this person.
        """
        actors = self.__dict__.setdefault("_state_actors", {})
        actors[generation] = actor
        while len(actors) > _MAX_REMEMBERED_STATE_ACTORS:
            actors.pop(next(iter(actors)))

    def remember_unalerted_origins(self, incident_id, target_ids) -> None:
        """Duress origins that hold nothing to clear, kept off the event bus."""
        origins = self.__dict__.setdefault("_unalerted_origins", {})
        origins[incident_id] = frozenset(target_ids)
        while len(origins) > _MAX_REMEMBERED_STATE_ACTORS:
            origins.pop(next(iter(origins)))

    def _take_state_actor(self, event: Event) -> dict:
        actors = self.__dict__.get("_state_actors") or {}
        actor = actors.pop(event.data.get("state_generation"), None)
        return actor if isinstance(actor, dict) else {}

    async def _on_state_changed(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_state_changed"):
            return
        actor = self._take_state_actor(event)
        actor_context = {"user_name": actor["name"]} if actor.get("name") else {}
        acting_targets = {str(item) for item in actor.get("target_ids") or []}
        try:
            new_state = event.data.get("new_state")
            incident_states = {"pending", "triggered"}
            incident_id = event.data.get("alarm_incident_id")
            # Auto-reset and a cancelled entry end the incident without a
            # disarm. With no incident named, nothing else may be cleared.
            if (
                new_state != "disarmed"
                and incident_id
                and event.data.get("old_state") in incident_states
                and new_state not in incident_states
            ):
                await self._stop_all_escalations(clear_runtime=True)
                await async_clear_actionable_incident_notifications(
                    self._hass,
                    self._storage,
                    kind="alarm",
                    incident_id=incident_id,
                    spawn=self._spawn_background,
                )
            if new_state in _ARMED_STATES:
                # Use user-defined mode label if available; fall back to formatted key
                mode_label = (
                    self._storage.data.get("modes", {}).get(new_state, {}).get("label")
                    or new_state.replace("armed_", "").replace("_", " ").title()
                )
                await async_send_notification(
                    self._hass, self._storage, "alarm_armed", {
                        "mode": mode_label,
                        "armed_mode": new_state,
                        "mode_label_source": self._mode_label_source(new_state),
                        **actor_context,
                    }, _acting_target_ids=acting_targets)
            elif new_state == "disarmed":
                # Stop escalations BEFORE sending the disarmed notification.
                # Disarm ends the incident, so the restart record goes with it.
                await self._stop_all_escalations(clear_runtime=True)
                await async_clear_actionable_incident_notifications(
                    self._hass,
                    self._storage,
                    kind="alarm",
                    incident_id=event.data.get("alarm_incident_id"),
                    spawn=self._spawn_background,
                )
                await async_send_notification(
                    self._hass, self._storage, "alarm_disarmed", actor_context,
                    _acting_target_ids=acting_targets,
                )
        except Exception:
            _LOGGER.exception("home_alarm: _on_state_changed handler failed")

    async def _on_security_alert(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_security_alert"):
            return
        try:
            et = event.data.get("event_type")
            _LOGGER.warning("home_alarm: security_alert received event_type=%s", et)
            if et == "lockout_triggered":
                ctx = {"duration": event.data.get("lock_duration_seconds", 300)}
                await async_send_notification(
                    self._hass, self._storage, "locked_out", ctx)
            elif et in ("failed_pin", "access_rejected_locked"):
                await async_send_notification(
                    self._hass, self._storage, "failed_pin", {})
        except Exception:
            _LOGGER.exception("home_alarm: _on_security_alert handler failed")

    async def _on_sensor_anomaly(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_sensor_anomaly"):
            return
        if not sensor_alerts_allowed(self._storage.data, event.data.get("sensor_id")):
            return
        try:
            ctx = {
                "sensor": event.data.get("sensor_name") or event.data.get("sensor_id", "?"),
                "days":   event.data.get("elapsed_days", "?"),
            }
            await async_send_notification(
                self._hass, self._storage, "sensor_anomaly", ctx)
        except Exception:
            _LOGGER.exception("home_alarm: _on_sensor_anomaly handler failed")

    async def _on_sensor_health(self, event: Event) -> None:
        """Notify when a sensor goes offline or silent, or reports low battery or tamper."""
        if not self._accept_internal_alarm_event(event, "home_alarm_sensor_health"):
            return
        data = event.data or {}
        if not data.get("active") or not data.get("notify"):
            return
        # A disabled sensor keeps tamper reports. Offline and battery stay off.
        if data.get("issue") != "tamper" and not sensor_alerts_allowed(self._storage.data, data.get("sensor_id")):
            return
        notification_event = _SENSOR_HEALTH_NOTIFICATION_EVENTS.get(str(data.get("issue") or ""))
        if not notification_event:
            return
        try:
            name = data.get("sensor_name") or data.get("sensor_id", "?")
            await async_send_notification(
                self._hass, self._storage, notification_event, {"sensor": name, "sensor_name": name})
        except Exception:
            _LOGGER.exception("home_alarm: _on_sensor_health handler failed")

    async def _on_open_sensors(self, event: Event) -> None:
        """Tell the household the alarm armed with contacts still open."""
        if not self._accept_internal_alarm_event(event, "home_alarm_open_sensors"):
            return
        # The arm-request phase is shown to the person at the control; only
        # the moment the alarm is actually armed is worth a push.
        if event.data.get("phase") != "armed":
            return
        try:
            sensors = [row for row in event.data.get("sensors") or [] if isinstance(row, dict)]
            if not sensors:
                return
            mode = str(event.data.get("mode") or "")
            names = ", ".join(str(row.get("name") or row.get("sensor_id") or "?") for row in sensors)
            await async_send_notification(
                self._hass,
                self._storage,
                "armed_with_open_sensors",
                {
                    "sensor": names,
                    "sensor_name": names,
                    "mode": self._mode_label(mode),
                    "armed_mode": mode,
                    "mode_label_source": self._mode_label_source(mode),
                    "state": "armed",
                    "severity": "warning",
                    "source": "open_sensors",
                },
            )
        except Exception:
            _LOGGER.exception("home_alarm: _on_open_sensors handler failed")

    async def _on_sos_triggered(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_sos_triggered"):
            return
        try:
            sos = self._storage.get_sos_config()
            settings = sos.get("notification_settings") if isinstance(sos.get("notification_settings"), dict) else {}
            # The public event is neutral. Responders are still told what this is.
            data = with_private_facts(self._hass, self._storage, event.data)
            trigger_type = data.get("trigger_type", "?")
            source = data.get("trigger_source")
            if is_duress_notification("", data):
                # The public event leaves out the origin; responders' text does not change.
                current = self._storage.get_sos_runtime()
                if current.get("sos_incident_id") == data.get("incident_id"):
                    source = current.get("sos_trigger_source", source)
            if isinstance(source, dict):
                source_label = (
                    source.get("label")
                    or source.get("entity_id")
                    or source.get("sensor_id")
                    or source.get("kind")
                    or "source"
                )
            else:
                source_label = source or trigger_type
            ctx = {
                "trigger": trigger_type,
                "source": source_label,
                "mode": data.get("alarm_state_before", "?"),
                "severity": settings.get("severity", "emergency"),
                "profile": data.get("profile"),
                "behavior": data.get("behavior"),
                "incident_id": data.get("incident_id"),
            }
            target_ids = await async_send_notification(
                self._hass, self._storage, "sos_triggered", ctx)
            runtime = self._storage.get_sos_runtime()
            if data.get("incident_id") and data.get("incident_id") == runtime.get("sos_incident_id"):
                runtime["sos_notified_devices"] = sorted(target_ids)
                try:
                    await self._storage.save(emit_config_changed=False, include_history=False)
                except Exception as exc:  # noqa: BLE001
                    _LOGGER.debug("home_alarm: failed to persist SOS notification target metadata: %s", exc)
        except Exception:
            _LOGGER.exception("home_alarm: _on_sos_triggered handler failed")

    async def _on_sos_cleared(self, event: Event) -> None:
        if not self._accept_internal_alarm_event(event, "home_alarm_sos_cleared"):
            return
        try:
            await self.async_resolve_sos_clear(
                with_private_facts(self._hass, self._storage, event.data),
            )
        except Exception:
            _LOGGER.exception("home_alarm: _on_sos_cleared handler failed")

    async def async_resolve_sos_clear(self, data) -> None:
        """Take a cleared incident's alerts off every device."""
        duress = is_duress_notification("", data)
        devices = self._storage.data.get("notifications", {}).get("devices")
        unalerted = same_phone_target_ids(
            devices,
            (self.__dict__.get("_unalerted_origins") or {}).pop(data.get("incident_id"), ()),
        )
        if duress:
            # A panel holds an alert only if this began as an ordinary SOS.
            unalerted |= alarm_panel_target_ids(devices) - set(
                incident_recipient_ids(self._storage, str(data.get("incident_id") or "")))
        await async_clear_actionable_incident_notifications(
            self._hass,
            self._storage,
            kind="sos",
            incident_id=data.get("incident_id"),
            duress=duress,
            skip_native_target_ids=unalerted if duress else (),
            spawn=self._spawn_background,
        )

    def _mobile_action_source_matches(self, data: dict, target_device_id: str) -> bool:
        target = normalize_notify_service_id(target_device_id)
        candidates = {
            str(data.get(key) or "").strip()
            for key in (
                "device_id",
                "device",
                "target_device_id",
                "webhook_id",
                "source_device_id",
                "device_name",
            )
            if str(data.get(key) or "").strip()
        }
        action_data = data.get("action_data")
        if isinstance(action_data, dict):
            candidates.update(
                str(action_data.get(key) or "").strip()
                for key in ("device_id", "device", "target_device_id", "webhook_id", "source_device_id")
                if str(action_data.get(key) or "").strip()
            )
        normalized = {normalize_notify_service_id(candidate) for candidate in candidates}
        return target in normalized or target_device_id in candidates

    def _mobile_action_source_aliases(self, data: dict) -> set[str]:
        candidates = {
            str(data.get(key) or "").strip()
            for key in (
                "device_id", "device", "target_device_id", "webhook_id",
                "source_device_id", "device_name",
            )
            if str(data.get(key) or "").strip()
        }
        action_data = data.get("action_data")
        if isinstance(action_data, dict):
            candidates.update(
                str(action_data.get(key) or "").strip()
                for key in ("device_id", "device", "target_device_id", "webhook_id", "source_device_id")
                if str(action_data.get(key) or "").strip()
            )
        aliases = set()
        for candidate in candidates:
            value = candidate.lower()
            aliases.add(value)
            aliases.add(normalize_notify_service_id(value).lower())
        return aliases

    def _mobile_action_callback_matches(self, data: dict, record: dict) -> bool:
        expected = str(record.get("callback_correlation_hash") or "").strip()
        candidate = _find_rubise_action_correlation_id(data)
        return bool(
            expected
            and candidate
            and secrets.compare_digest(
                expected,
                notification_delivery_digest(candidate),
            )
        )

    def secure_notification_action_validator(self, data: dict, ha_user_id: str = "", *,
                                             owner_credential: bool = False):
        """Share live grant policy between Companion callbacks and signed delivery."""
        callback_correlation_id = _find_rubise_action_correlation_id(data)
        callback_target_id = _find_rubise_action_target_id(data)
        registry = secure_action_registry(self._hass)
        context_user_id = str(ha_user_id or "").strip()

        def _validate(grant: SecureNotificationGrant) -> str | None:
            devices = self._storage.data.get("notifications", {}).get("devices", {})
            device = devices.get(grant.target_id) if isinstance(devices, dict) else None
            if not notification_target_is_active(device) or not notification_target_is_enabled(device):
                return "secure_action_target_removed"
            security = companion_device_security(grant.target_id, device)
            if _native_role_controls_paused(self._storage, device):
                return "role_change_pending"
            if not security.get("assigned_user_id"):
                return "secure_action_device_unassigned"
            if str(security.get("assigned_user_id")) != grant.user_id:
                return "secure_action_user_mismatch"
            if str(security.get("assignment_revision") or "") != grant.assignment_revision:
                return "secure_action_device_mismatch"
            if security.get("usage_profile") != "personal":
                return "secure_action_device_profile_not_allowed"
            managed_device_id = str(
                device.get("rubise_mobile_device_id") or ""
            ).strip()
            native_target = (
                normalize_target_type(
                    device.get("target_type"),
                    device_id=grant.target_id,
                    service=str(device.get("service") or ""),
                ) == TARGET_RUBISE_NATIVE_APP
                or device.get("source") == "rubise_registration"
                or bool(managed_device_id)
                or str(grant.target_id).startswith("rubise_app_")
            )
            # Companion returns HA notification events and has no RUBISE app
            # profile session or signing keys. Native targets retain that gate.
            if native_target:
                profile_auth = self._hass.data.get(DOMAIN, {}).get("profile_auth")
                if (
                    not managed_device_id
                    or profile_auth is None
                    or not profile_auth.has_device_authority(managed_device_id)
                ):
                    return "profile_login_required"
            if owner_credential and not native_target:
                return "secure_action_capability_unavailable"
            if not owner_credential and security.get("secure_action_enabled") is not True:
                return "secure_action_capability_unavailable"
            if security.get("restore_reconciliation_required") is True:
                return "secure_action_device_mismatch"
            # Delivery availability is a cached outbound observation. A valid
            # returned grant must still work during notify-service rediscovery.
            actionable = _actionable_config(self._storage)
            if (
                self._storage.data.get("notifications", {}).get("enabled") is not True
                or (
                    actionable.get("enabled") is not True
                    and not _is_departure_arm_grant(grant)
                    and grant.kind != _SMART_ARM_CONFIRM_KIND
                )
                or resolve_companion_action_policy(
                    self._storage, grant.target_id, device, grant.action
                ).get("policy") not in (
                    {"secure_device", "secure_device_with_pin_fallback", "owner_credential"}
                    if owner_credential else {"secure_device", "secure_device_with_pin_fallback"}
                )
            ):
                return "secure_action_capability_unavailable"
            # The opaque, one-time grant remains bound to the current target,
            # user, assignment revision, policy, permission and alarm
            # incident. Companion does not guarantee that optional original
            # notification data is echoed. Verify explicit RUBISE transport
            # metadata when present and fail closed on a conflict, but do not
            # reject solely because the platform omitted that metadata.
            if callback_correlation_id and not registry.callback_correlation_matches(
                grant,
                callback_correlation_id,
            ):
                return "secure_action_device_mismatch"
            if callback_target_id:
                expected_targets = {
                    str(grant.target_id).strip().lower(),
                    normalize_notify_service_id(grant.target_id).lower(),
                }
                if str(callback_target_id).strip().lower() not in expected_targets:
                    return "secure_action_device_mismatch"
            expected_ha_user = str(security.get("ha_user_id") or "").strip()
            if expected_ha_user and context_user_id and expected_ha_user != context_user_id:
                return "secure_action_user_mismatch"
            user = self._storage.find_user_by_id(grant.user_id)
            if not user:
                return "secure_action_permission_denied"
            access = self._storage.evaluate_user_access_window(user)
            if not access.get("allowed"):
                return "secure_action_permission_denied"
            permission = (
                "disarm" if grant.action in {"disarm", *_ALARM_INCIDENT_ACTIONS}
                else "arm" if grant.action.startswith("arm_") else ""
            )
            if not permission or not user_can(user, permission):
                return "secure_action_permission_denied"
            alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
            current_incident_id = str(getattr(alarm_entity, "_alarm_incident_id", None) or "").strip()
            if grant.incident_id and current_incident_id != grant.incident_id:
                return "secure_action_incident_mismatch"
            if grant.entry_delay_id:
                current_entry_delay_id = str(
                    getattr(alarm_entity, "_entry_delay_notification_id", None) or ""
                ).strip()
                if current_entry_delay_id != grant.entry_delay_id:
                    return "secure_action_incident_mismatch"
            # The alarm entity is the authoritative state boundary. The HA
            # state machine can briefly lag during a transition or reconnect,
            # so use it only when the live entity has no state value.
            alarm_entity_state = str(getattr(alarm_entity, "_state", "") or "").strip().lower()

            state = self._alarm_state_object()
            state_value = alarm_entity_state or str(getattr(state, "state", "") or "").strip().lower()
            if grant.action == "disarm":
                valid_states = {"pending", "triggered"} if grant.kind == "entry_delay_disarm_pin" else {"triggered"}
                if state_value not in valid_states:
                    return "secure_action_state_changed"
            if grant.action in _ALARM_INCIDENT_ACTIONS and state_value != "triggered":
                return "secure_action_state_changed"
            if grant.kind == _SMART_ARM_CONFIRM_KIND and _smart_arm_confirmation_reason(
                self._hass, grant.metadata, grant.action,
            ):
                return "secure_action_state_changed"
            if _is_departure_arm_grant(grant):
                profile_id = str(grant.metadata.get("profile_id") or "")
                episode_id = str(grant.metadata.get("episode_id") or "")
                smart_arm = self._hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
                if not profile_id or not episode_id or not smart_arm:
                    return "secure_action_state_changed"
                try:
                    still_departed = smart_arm.location_quick_arm_status(
                        profile_id, episode_id, target_action=grant.action,
                        target_device_id=grant.target_id, authentication="pin_required",
                    )
                    if still_departed.get("ok") is not True:
                        return "secure_action_state_changed"
                except Exception:  # noqa: BLE001
                    return "secure_action_state_changed"
            return None

        return _validate

    async def _log_secure_action_refusal(self, grant, reason: str) -> None:
        """Record who was refused; the button itself identifies the person."""
        await self._storage.log_user_activity(
            self._storage.find_user_by_id(grant.user_id) or {"id": grant.user_id, "name": None},
            grant.action,
            "failure",
            reason,
            extra={
                "source": "secure_notification_action",
                "target_device_id": grant.target_id,
                "authorization_method": "secure_device",
            },
            defer_save=True,
        )

    async def _on_secure_mobile_notification_action(self, event: Event, action_id: str) -> None:
        data = event.data if isinstance(event.data, dict) else {}
        source_aliases = self._mobile_action_source_aliases(data)
        callback_correlation_id = _find_rubise_action_correlation_id(data)
        registry = secure_action_registry(self._hass)
        context = getattr(event, "context", None)
        _validate = self.secure_notification_action_validator(
            data, str(getattr(context, "user_id", None) or ""),
        )
        source_dimension = next(
            iter(sorted(source_aliases)),
            notification_delivery_digest(callback_correlation_id)[:24]
            if callback_correlation_id
            else "unknown_source",
        )
        result, grant = await registry.claim(
            action_id,
            source_dimension=source_dimension,
            validator=_validate,
        )
        if result != "accepted" or grant is None:
            if grant and grant.history_id:
                await mark_notification_history_interaction(
                    self._storage,
                    grant.history_id,
                    action_key=grant.kind,
                    action_label=self._notification_action_label(grant.kind),
                    authorization_method="secure_device",
                    authorization_result="rejected",
                    authorization_reason=result,
                    action_result="failure",
                    action_result_reason=result,
                    assigned_user_id=grant.user_id,
                )
            if grant is not None:
                await self._log_secure_action_refusal(grant, result)
                await self._send_secure_notification_action_confirmation(
                    grant,
                    result="failure",
                    reason=result,
                )
            return {
                "status": "rejected",
                "reason": str(result or "secure_action_rejected"),
            }

        user = self._storage.find_user_by_id(grant.user_id)
        device = self._storage.data.get("notifications", {}).get("devices", {}).get(grant.target_id)
        alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
        reason = "alarm_pipeline_unavailable"
        if isinstance(user, dict) and alarm_entity and hasattr(alarm_entity, "_execute_action_with_context"):
            def execution_guard() -> str | None:
                current_registry = self._hass.data.get(DOMAIN, {}).get(
                    "secure_notification_actions"
                )
                if current_registry is not registry or not registry.is_current(grant):
                    return "secure_action_unknown"
                return _validate(grant)

            try:
                reason = await alarm_entity._execute_action_with_context(
                    grant.action,
                    user,
                    "secure_notification_action",
                    source_context={
                        "source": "secure_notification_action",
                        "notification_target_device_id": grant.target_id,
                        "secure_notification_action": True,
                        "incident_id": grant.incident_id,
                        "entry_delay_id": grant.entry_delay_id,
                    },
                    execution_guard=execution_guard,
                )
                reason = str(reason or "")
            except Exception:  # noqa: BLE001
                _LOGGER.exception("home_alarm: secure notification alarm action failed")
                reason = "alarm_pipeline_failed"
            if reason and reason != "alarm_pipeline_failed":
                # Pre-commit / policy rejection — allow the same notification
                # button to be reused until TTL instead of burning the grant.
                registry.release(grant)
        accepted = not reason
        if accepted and _is_departure_arm_grant(grant):
            self._spawn_quick_arm_recipients(str(grant.metadata.get("profile_id") or ""), grant.target_id)
        if accepted and grant.kind == _SMART_ARM_CONFIRM_KIND:
            self._spawn_smart_arm_confirmed(grant.metadata)
        if grant.history_id:
            await mark_notification_history_interaction(
                self._storage,
                grant.history_id,
                action_key=grant.kind,
                action_label=self._notification_action_label(grant.kind),
                authorization_method="secure_device",
                authorization_result="accepted" if accepted else "rejected",
                authorization_reason=reason or None,
                action_result="success" if accepted else "failure",
                action_result_reason=reason or None,
                assigned_user_id=grant.user_id,
            )
        if isinstance(device, dict):
            security = companion_device_security(grant.target_id, device)
            security["last_secure_approval_at"] = utcnow().isoformat(timespec="seconds")
            security["last_secure_approval_result"] = "accepted" if accepted else "rejected"
        # The alarm records a completed action, and these refusals, itself.
        if reason and not (
            reason in {"permission_denied", "mode_disabled", "open_sensors", "already_armed",
                       "transition_already_active"}
            or (reason == "invalid_state_for_action" and grant.action.startswith("arm_"))
        ):
            await self._log_secure_action_refusal(grant, reason)
        # The phone is waiting on this reply. The confirmation is a separate
        # notification and must not hold the outcome behind its own delivery.
        self._spawn_background(
            self._send_secure_notification_action_confirmation(
                grant,
                result="success" if accepted else "failure",
                reason=reason or None,
                actor=str(user.get("name") or user.get("id") or "") if isinstance(user, dict) else None,
            ),
            "home_alarm_secure_action_confirmation",
        )
        return {
            "status": "completed" if accepted else "rejected",
            "reason": reason or None,
        }

    def _pin_action_incident_current(self, record: dict) -> bool | None:
        """Whether a PIN action's incident is still the active one.

        None when the action is not bound to an incident (it then relies on
        its expiry instead).
        """
        incident = str(record.get("incident_id") or record.get("entry_delay_id") or "").strip()
        if not incident:
            return None
        if str(record.get("kind") or "").startswith("sos_"):
            runtime = self._storage.get_sos_runtime()
            return runtime.get("sos_active") is True and str(runtime.get("sos_incident_id") or "") == incident
        alarm_entity = (getattr(self._hass, "data", {}) or {}).get(DOMAIN, {}).get("alarm_entity")
        current = getattr(alarm_entity, "_alarm_incident_id", None)
        return bool(current) and str(current) == incident

    def _mobile_action_reply_text(self, data: dict) -> str:
        for key in ("reply_text", "text", "response", "input_text"):
            if data.get(key):
                return str(data.get(key))
        action_data = data.get("action_data")
        if isinstance(action_data, dict):
            for key in ("reply_text", "text", "response", "input_text"):
                if action_data.get(key):
                    return str(action_data.get(key))
        return ""

    async def _mark_notification_action_result(
        self,
        action_id: str,
        result: str,
        *,
        reason: str | None = None,
        used: bool = True,
    ) -> dict:
        actionable = _actionable_config(self._storage)
        record = actionable.get("runtime", {}).get("actions", {}).get(action_id)
        if not isinstance(record, dict):
            return
        now = utcnow().isoformat(timespec="seconds")
        if used and not record.get("used_at"):
            record["used_at"] = now
        record["result"] = result
        record["result_reason"] = reason
        record["result_at"] = now
        try:
            # Action records are configuration runtime: no history rewrite.
            await self._storage.save(emit_config_changed=False, include_history=False)
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: failed to persist notification action result: %s", exc)
        if result in {"success", "failure"}:
            kind = str(record.get("kind") or "").strip()
            await mark_notification_history_interaction(
                self._storage,
                str(record.get("notification_history_id") or "").strip() or None,
                action_key=kind,
                action_label=self._notification_action_label(kind),
                authorization_method=(
                    "rubise_pin"
                    if _notification_action_requires_pin(record)
                    else "trusted_device"
                ),
                action_result=result,
                action_result_reason=reason,
            )

    def _notification_action_label(self, kind: str) -> str:
        if kind in {"notification_action_test_protected", "notification_action_test_pin_input"}:
            return "Notification action test"
        if kind in {"phone_departure_quick_arm_pin", "phone_departure_quick_arm_trusted"}:
            return "Quick Arm"
        if kind == _SMART_ARM_CONFIRM_KIND:
            return "Arm alarm"
        if kind in {"alarm_disarm_pin", "alarm_reminder_disarm_pin"}:
            return "Disarm alarm"
        if _ALARM_INCIDENT_PIN_KINDS.get(kind) == "silence_siren":
            return "Silence siren"
        if _ALARM_INCIDENT_PIN_KINDS.get(kind) == "false_alarm":
            return "Mark false alarm"
        if kind == "entry_delay_disarm_pin":
            return "Disarm entry delay"
        if kind in {"sos_clear_pin", "sos_clear_trusted"}:
            return "Clear SOS incident"
        if kind in {"sos_reminder_clear_pin", "sos_reminder_clear_trusted"}:
            return "Clear SOS reminder"
        if kind in {"sos_acknowledge", "sos_acknowledge_pin"}:
            return "Acknowledge SOS incident"
        if kind in {"sos_reminder_acknowledge", "sos_reminder_acknowledge_pin"}:
            return "Acknowledge SOS reminder"
        return "Notification action"

    def _notification_action_event_type(self, kind: str, result: str, reason: str | None) -> str:
        if result == "failure" and reason == "expired":
            return _ACTIONABLE_EXPIRED_EVENT
        if result == "failure" and reason in _ACTION_NO_LONGER_REASONS:
            return _ACTIONABLE_NO_LONGER_APPLIES_EVENT
        if result == "success":
            return _ACTION_RESULT_ACCEPTED_EVENTS.get(kind, _ACTIONABLE_RESULT_EVENT)
        if result == "failure":
            return _ACTION_RESULT_REJECTED_EVENTS.get(kind, _ACTIONABLE_RESULT_EVENT)
        return _ACTIONABLE_RESULT_EVENT

    def _notification_action_result_context(
        self,
        record: dict,
        *,
        kind: str,
        result: str,
        reason: str | None,
        actor: str | None = None,
    ) -> dict:
        devices = self._storage.data.get("notifications", {}).get("devices", {})
        target_device_id = str(record.get("target_device_id") or "").strip()
        device = devices.get(target_device_id, {}) if isinstance(devices, dict) else {}
        metadata = record.get("metadata") if isinstance(record.get("metadata"), dict) else {}
        profile = str(record.get("profile") or "").strip()
        behavior = str(record.get("behavior") or "").strip()
        incident_type = "Duress" if profile == "duress" or behavior in {"silent_duress", "silent_disarm"} else "SOS"
        success = result == "success"
        return {
            "action": self._notification_action_label(kind),
            "result": "accepted" if success else "rejected",
            "reason": str(reason or ""),
            "incident_type": incident_type,
            "alarm_state": self._storage.data.get("state") or "",
            "device_name": device.get("name") or target_device_id,
            "user_name": actor or "",
            "profile_id": metadata.get("profile_id") or profile,
            "profile_name": metadata.get("profile_name") or profile,
            "episode_id": metadata.get("episode_id") or "",
            "target_action": metadata.get("target_action") or "",
            "mode_label": metadata.get("mode_label") or "",
            "requested_mode": metadata.get("mode_label") or metadata.get("target_action") or "",
            "departure_actor": metadata.get("departure_actor_name") or "",
            "departure_actor_name": metadata.get("departure_actor_name") or "",
            "departure_entity_name": metadata.get("departure_actor_name") or "",
            "departure_actor_type": metadata.get("departure_actor_type") or "",
            "departure_actor_source": metadata.get("departure_actor_source") or "",
            "departure_person_name": metadata.get("departure_person_name") or "",
            "departure_device_name": metadata.get("departure_device_name") or "",
            "departure_trigger_entity_id": metadata.get("departure_trigger_entity_id") or "",
            "departure_subject_names": metadata.get("departure_subject_names") or [],
            "departure_subject_count": metadata.get("departure_subject_count") or 1,
            "departure_action_type": metadata.get("departure_action_type") or "quick_arm_accepted",
            "departure_trigger_policy": metadata.get("departure_trigger_policy") or "specific_person",
            "departure_home_zone_name": metadata.get("departure_home_zone_name") or "Home",
            "source": "notification action",
        }

    def _acknowledge_confirmation_off(self, kind: str, result: str) -> bool:
        """SOS / Duress > Send acknowledgement confirmation. A failure is always told."""
        if result != "success" or _ACTION_RESULT_ACCEPTED_EVENTS.get(kind) != "sos_action_acknowledge_accepted":
            return False
        policy = self._storage.get_sos_config().get("incident_policy")
        return isinstance(policy, dict) and policy.get("send_acknowledgement_confirmation", True) is False

    async def _send_notification_action_confirmation(
        self,
        action_id: str,
        *,
        result: str,
        reason: str | None = None,
        actor: str | None = None,
        duress: bool = False,
    ) -> None:
        actionable = _actionable_config(self._storage)
        confirmations = actionable.get("confirmations") if isinstance(actionable.get("confirmations"), dict) else {}
        record = actionable.get("runtime", {}).get("actions", {}).get(action_id)
        if not isinstance(record, dict):
            return
        kind = str(record.get("kind") or "").strip()
        quick_arm_action = kind in {
            "phone_departure_quick_arm_pin", "phone_departure_quick_arm_trusted", _SMART_ARM_CONFIRM_KIND,
        }
        if (not quick_arm_action and not actionable.get("enabled")) or confirmations.get("enabled", True) is False:
            return
        if result == "success" and confirmations.get("accepted", True) is False:
            return
        if result == "failure" and reason == "expired" and confirmations.get("expired", True) is False:
            return
        if result == "failure" and reason != "expired" and confirmations.get("rejected", True) is False:
            return
        if self._acknowledge_confirmation_off(kind, result):
            return
        target_device_id = str(record.get("target_device_id") or "").strip()
        if not target_device_id:
            return
        event_type = self._notification_action_event_type(kind, result, reason)
        profile = str(record.get("profile") or "").strip()
        behavior = str(record.get("behavior") or "").strip()
        silent_duress = duress or profile == "duress" or behavior in {"silent_duress", "silent_disarm"}
        if silent_duress:
            # "Full" is no longer honored: no setting may reveal duress.
            if str(confirmations.get("silent_duress_style") or "generic").strip().lower() == "none":
                return
            event_type = _ACTIONABLE_RESULT_EVENT

        context = self._notification_action_result_context(
            record,
            kind=kind,
            result=result,
            reason=reason,
            actor=actor,
        )
        if silent_duress:
            # Only neutral fields: the record's profile is literally "duress".
            context = {
                "action": "Notification action",
                "result": "received",
                "state": "Action received",
                "incident_type": "Incident",
                "source": "notification action",
                "severity": "info",
            }
        elif event_type == _ACTIONABLE_RESULT_EVENT:
            context.update({
                "action": "Notification action",
                "result": context.get("result"),
                "state": f"{context.get('action')} {context.get('result')}",
                "incident_type": "Incident",
            })
        try:
            await async_send_notification(
                self._hass,
                self._storage,
                event_type,
                context,
                target_device_id=target_device_id,
                mode_override="silent" if silent_duress else None,
                _discreet=silent_duress,
                _action_result=_action_result_link(
                    kind, str((record.get("metadata") or {}).get("target_action") or ""),
                    result, record.get("native_delivery_id"),
                ),
            )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: notification action confirmation failed: %s", exc)

    async def _send_secure_notification_action_confirmation(
        self,
        grant: SecureNotificationGrant,
        *,
        result: str,
        reason: str | None = None,
        actor: str | None = None,
        duress: bool = False,
        delivery_id: str | None = None,
    ) -> None:
        """Send the same accepted/rejected feedback for runtime-only grants.

        Secure action identifiers are deliberately never copied into the
        persistent legacy action registry, so their confirmation context must
        be constructed from the safe server-side grant instead.
        """
        if not self._secure_confirmation_wanted(grant, result, reason, duress=duress):
            return
        devices = self._storage.data.get("notifications", {}).get("devices", {})
        device = devices.get(grant.target_id, {}) if isinstance(devices, dict) else {}
        event_type = self._notification_action_event_type(grant.kind, result, reason)
        alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
        alarm_state = str(getattr(alarm_entity, "_state", "") or self._storage.data.get("state") or "")
        context = {
            "action": self._notification_action_label(grant.kind),
            "result": "accepted" if result == "success" else "rejected",
            "reason": str(reason or ""),
            "alarm_state": alarm_state,

            "device_name": device.get("name") or grant.target_id,
            "user_name": actor or "",
            "source": "secure notification action",
            "incident_type": "Alarm",
        }
        if duress:
            # Only neutral fields, as for a typed duress PIN on the older path.
            event_type = _ACTIONABLE_RESULT_EVENT
            context = {
                "action": "Notification action",
                "result": "received",
                "state": "Action received",
                "incident_type": "Incident",
                "source": "notification action",
                "severity": "info",
            }
        elif _is_departure_arm_grant(grant):
            context = {
                **self._quick_arm_departure_context(grant),
                "current_mode": alarm_state,
                **context,
            }
        try:
            await async_send_notification(
                self._hass,
                self._storage,
                event_type,
                context,
                target_device_id=grant.target_id,
                mode_override="silent" if duress else None,
                _discreet=duress,
                _action_result=_action_result_link(
                    grant.kind, grant.action, result, delivery_id or grant.native_delivery_id,
                ),
            )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: secure action confirmation failed: %s", exc)

    def _secure_confirmation_wanted(
        self, grant: SecureNotificationGrant, result: str, reason: str | None, *, duress: bool = False,
    ) -> bool:
        """Whether this grant's result would actually reach its phone."""
        notif = self._storage.data.get("notifications", {})
        actionable = _actionable_config(self._storage)
        confirmations = (
            actionable.get("confirmations")
            if isinstance(actionable.get("confirmations"), dict)
            else {}
        )
        quick_arm = _is_departure_arm_grant(grant) or grant.kind == _SMART_ARM_CONFIRM_KIND
        if (not quick_arm and not actionable.get("enabled")) or confirmations.get("enabled", True) is False:
            return False
        if result == "success" and confirmations.get("accepted", True) is False:
            return False
        if result == "failure" and reason == "expired" and confirmations.get("expired", True) is False:
            return False
        if result == "failure" and reason != "expired" and confirmations.get("rejected", True) is False:
            return False
        if self._acknowledge_confirmation_off(grant.kind, result):
            return False
        if duress and str(confirmations.get("silent_duress_style") or "generic").strip().lower() == "none":
            return False
        devices = notif.get("devices") if isinstance(notif.get("devices"), dict) else {}
        if not notif.get("enabled") or not notification_target_is_enabled(devices.get(grant.target_id)):
            return False
        event_type = (
            _ACTIONABLE_RESULT_EVENT if duress
            else self._notification_action_event_type(grant.kind, result, reason)
        )
        return not direct_event_opted_out(notif, event_type, None, grant.target_id)

    def _quick_arm_departure_context(self, grant: SecureNotificationGrant) -> dict:
        """Who left and which rule, for a runtime-only Quick Arm grant."""
        smart_arm = self._hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        build = getattr(smart_arm, "location_departure_context", None)
        if build is None:
            return {}
        try:
            return build(
                str(grant.metadata.get("profile_id") or ""),
                str(grant.metadata.get("episode_id") or ""),
            )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: quick arm departure context failed: %s", exc)
            return {}

    def direct_action_result_notice(
        self,
        grant: SecureNotificationGrant,
        *,
        outcome: str,
        reason: str | None,
        delivery_id: str | None,
        actor: str | None,
        duress: bool,
    ) -> dict | None:
        """The result to send for a direct command, or None if none will be shown.

        An expired or unknown outcome stays with the phone, which reports it
        itself: Home Assistant cannot say that the phone is still waiting.
        """
        if outcome == "completed":
            result, why = "success", None
        elif outcome == "already_in_state":
            result, why = "failure", "already_disarmed" if grant.action == "disarm" else "already_armed"
        elif outcome == "rejected":
            result, why = "failure", str(reason or "action_rejected")
        else:
            return None
        if not self._secure_confirmation_wanted(grant, result, why, duress=duress):
            return None
        return {"result": result, "reason": why, "actor": actor, "duress": duress, "delivery_id": delivery_id}

    def send_direct_action_result(self, grant: SecureNotificationGrant, notice: dict) -> None:
        """Send it as separate work: the phone is waiting for its command receipt."""
        self._spawn_background(
            self._send_secure_notification_action_confirmation(grant, **notice),
            "home_alarm_direct_action_result",
        )
        if (
            notice.get("result") == "success"
            and not notice.get("duress")
            and _is_departure_arm_grant(grant)
        ):
            self._spawn_quick_arm_recipients(str(grant.metadata.get("profile_id") or ""), grant.target_id)
        if notice.get("result") == "success" and grant.kind == _SMART_ARM_CONFIRM_KIND:
            self._spawn_smart_arm_confirmed(grant.metadata)

    def _spawn_smart_arm_confirmed(self, metadata: dict) -> None:
        """Tell the rule that its question was answered with Arm."""
        manager = self._hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if manager is not None:
            self._spawn_background(
                manager.async_confirmation_armed(
                    str(metadata.get("smart_arm_rule_id") or ""),
                    str(metadata.get("smart_arm_confirmation_id") or ""),
                ),
                "home_alarm_smart_arm_confirmed",
            )

    def _spawn_quick_arm_recipients(self, profile_id: str, acting_device_id: str) -> None:
        """Tell the rule's other recipients that Quick Arm armed the alarm."""
        async def notify() -> None:
            smart_arm = self._hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
            send = getattr(smart_arm, "async_notify_quick_arm_armed", None)
            if send is None:
                return
            try:
                await send(profile_id, acting_device_id=acting_device_id)
            except Exception as exc:  # noqa: BLE001
                _LOGGER.debug("home_alarm: quick arm recipient notice failed: %s", exc)

        self._spawn_background(notify(), "home_alarm_quick_arm_recipients")

    async def _mark_and_confirm_notification_action(
        self,
        action_id: str,
        result: str,
        *,
        reason: str | None = None,
        used: bool = True,
        actor: str | None = None,
        duress: bool = False,
    ) -> None:
        await self._mark_notification_action_result(action_id, result, reason=reason, used=used)
        # The result is recorded; its confirmation is a separate notification
        # and must not delay the reply the phone is waiting for.
        self._spawn_background(
            self._send_notification_action_confirmation(
                action_id,
                result=result,
                reason=reason,
                actor=actor,
                **({"duress": True} if duress else {}),
            ),
            "home_alarm_notification_action_confirmation",
        )

    async def _on_mobile_notification_received(self, event: Event) -> None:
        """Record Home Assistant Companion App receipt confirmations.

        This confirms that a Companion target emitted a receipt event. It does
        not imply that the user saw, read, or acted on the notification.
        """
        data = event.data if isinstance(event.data, dict) else {}
        delivery_id = _find_companion_delivery_id(data)
        event_device_ids = _companion_receipt_device_ids(data)
        diagnostic_device_id = event_device_ids[0] if event_device_ids else ""
        try:
            if delivery_id:
                matched = await confirm_notification_receipt(
                    self._storage,
                    delivery_id,
                    event_device_id=event_device_ids,
                    source="mobile_app_notification_received",
                )
            else:
                matched = await confirm_notification_receipt_by_event(
                    self._storage,
                    data,
                    event_device_id=event_device_ids,
                    source="mobile_app_notification_received",
                )
            if not matched:
                await record_notification_receipt_diagnostic(
                    self._storage,
                    data,
                    event_device_id=diagnostic_device_id,
                    source="mobile_app_notification_received",
                    reason="unmatched_receipt_event",
                    delivery_id=delivery_id,
                )
                _LOGGER.debug("home_alarm: ignored unmatched mobile notification receipt")
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: mobile notification receipt handler failed: %s", exc)

    async def _on_html5_notification_received(self, event: Event) -> None:
        """Compatibility entry point for direct callers; no legacy bus listener is installed."""
        data = event.data if isinstance(event.data, dict) else {}
        await self._handle_html5_notification_callback(
            "received", data, source="html5_notification.received"
        )

    async def _handle_html5_notification_callback(
        self,
        callback_type: str,
        data: dict,
        *,
        source: str,
    ) -> None:
        """Apply one normalized HTML5 event-entity callback to notification history."""
        delivery_id = _html5_delivery_id(data)
        targets = _html5_callback_targets(data)
        if callback_type == "received":
            matched = await confirm_notification_receipt(
                self._storage,
                delivery_id,
                event_device_id=targets,
                source=source,
            ) if delivery_id else False
            if not matched:
                await record_notification_receipt_diagnostic(
                    self._storage,
                    data,
                    event_device_id=targets[0] if targets else "",
                    source=source,
                    reason="unmatched_html5_received_event",
                    delivery_id=delivery_id,
                )
            return
        if callback_type == "clicked":
            await mark_notification_history_interaction_by_delivery(
                self._storage,
                delivery_id,
                action_key=str(data.get("action") or "").strip() or None,
                source=source,
            )
            return
        if callback_type == "closed":
            await mark_notification_history_cleared_by_delivery(
                self._storage,
                delivery_id,
                event_device_id=targets,
                source=source,
            )

    async def _on_html5_notification_clicked(self, event: Event) -> None:
        """Compatibility entry point for direct callers; no legacy bus listener is installed."""
        data = event.data if isinstance(event.data, dict) else {}
        await self._handle_html5_notification_callback(
            "clicked", data, source="html5_notification.clicked"
        )

    async def _on_html5_notification_closed(self, event: Event) -> None:
        """Compatibility entry point for direct callers; no legacy bus listener is installed."""
        data = event.data if isinstance(event.data, dict) else {}
        await self._handle_html5_notification_callback(
            "closed", data, source="html5_notification.closed"
        )

    async def _on_mobile_notification_cleared(self, event: Event) -> None:
        """Record that a Companion notification was cleared by the device/user."""
        data = event.data if isinstance(event.data, dict) else {}
        delivery_id = _find_companion_delivery_id(data)
        event_device_ids = _companion_receipt_device_ids(data)
        diagnostic_device_id = event_device_ids[0] if event_device_ids else ""
        try:
            matched = False
            if delivery_id:
                matched = await mark_notification_history_cleared_by_delivery(
                    self._storage,
                    delivery_id,
                    event_device_id=event_device_ids,
                    source="mobile_app_notification_cleared",
                )
            if not matched:
                await record_notification_receipt_diagnostic(
                    self._storage,
                    data,
                    event_device_id=diagnostic_device_id,
                    source="mobile_app_notification_cleared",
                    reason="unmatched_cleared_event",
                    delivery_id=delivery_id,
                )
                _LOGGER.debug("home_alarm: ignored unmatched mobile notification cleared event")
        except Exception as exc:  # noqa: BLE001
            _LOGGER.debug("home_alarm: mobile notification cleared handler failed: %s", exc)

    def mobile_notification_action_authorization(
        self,
        data: dict,
        ha_user_id: str,
    ) -> dict | None:
        """Resolve the UI requirement for an authenticated notification tap.

        This does not authorize execution. The action handler revalidates all
        policy and atomically consumes protected grants.
        """
        action_id = str(data.get("action") or data.get("action_id") or "").strip()
        if action_id.startswith(SECURE_ACTION_PREFIX):
            registry = secure_action_registry(self._hass)
            grant = registry.inspect(action_id)
            if grant is None:
                return None
            devices = self._storage.data.get("notifications", {}).get("devices", {})
            device = devices.get(grant.target_id) if isinstance(devices, dict) else None
            if not notification_target_is_active(device) or not notification_target_is_enabled(device):
                return None
            security = companion_device_security(grant.target_id, device)
            expected_ha_user = str(security.get("ha_user_id") or "").strip()
            if expected_ha_user and expected_ha_user != str(ha_user_id or "").strip():
                return None
            source_aliases = self._mobile_action_source_aliases(data)
            source_matches = bool(source_aliases and source_aliases & grant.source_aliases)
            callback_matches = registry.callback_correlation_matches(
                grant,
                _find_rubise_action_correlation_id(data),
            )
            if not source_matches and not callback_matches:
                return None
            return {
                "requires_pin": False,
                "label": self._notification_action_label(grant.kind),
            }

        if not action_id.startswith(_ACTIONABLE_ACTION_PREFIX):
            return None
        actions = _actionable_config(self._storage).get("runtime", {}).get("actions", {})
        record = actions.get(action_id) if isinstance(actions, dict) else None
        if not isinstance(record, dict):
            return None
        target_id = str(record.get("target_device_id") or "").strip()
        devices = self._storage.data.get("notifications", {}).get("devices", {})
        device = devices.get(target_id) if isinstance(devices, dict) else None
        if not notification_target_is_active(device):
            return None
        if (
            not self._mobile_action_source_matches(data, target_id)
            and not self._mobile_action_callback_matches(data, record)
        ):
            return None
        kind = str(record.get("kind") or "").strip()
        return {
            "requires_pin": _notification_action_requires_pin(record),
            "label": self._notification_action_label(kind),
        }

    async def async_process_authenticated_mobile_notification_action(
        self,
        data: dict,
        ha_user_id: str,
    ) -> None:
        """Run an app callback through the existing authoritative action engine."""
        event = Event(
            "mobile_app_notification_action",
            data,
            context=Context(user_id=str(ha_user_id or "").strip()),
        )
        outcome = await self._on_mobile_notification_action(event)
        if isinstance(outcome, dict):
            return outcome
        action_id = str(data.get("action") or data.get("action_id") or "").strip()
        record = _actionable_config(self._storage).get("runtime", {}).get("actions", {}).get(action_id)
        if isinstance(record, dict):
            result = str(record.get("result") or "")
            if result == "success":
                return {"status": "completed", "reason": record.get("result_reason")}
            if result == "failure":
                return {"status": "rejected", "reason": record.get("result_reason") or "action_rejected"}
            if result == "processing":
                return {"status": "outcome_unknown", "reason": "execution_interrupted"}
        return {"status": "submitted", "reason": None}

    async def _on_mobile_notification_action(self, event: Event) -> None:
        """Handle RUBISE mobile-app notification actions.

        Reply text may contain a PIN. It is passed directly to the existing
        authentication path and is never stored or logged here.
        """
        data = event.data if isinstance(event.data, dict) else {}
        action_id = str(data.get("action") or data.get("action_id") or "").strip()
        if action_id.startswith(SECURE_ACTION_PREFIX):
            try:
                return await self._on_secure_mobile_notification_action(event, action_id)
            except Exception:
                _LOGGER.exception("home_alarm: secure mobile notification action handler failed")
                return {"status": "outcome_unknown", "reason": "notification_action_failed"}
        if not action_id.startswith(_ACTIONABLE_ACTION_PREFIX):
            return

        try:
            actionable = _actionable_config(self._storage)
            actions = actionable.get("runtime", {}).get("actions", {})
            record = actions.get(action_id)
            if not isinstance(record, dict):
                _LOGGER.debug("home_alarm: ignored unknown notification action id")
                return
            target_device_id = str(record.get("target_device_id") or "").strip()
            target_device = (
                self._storage.data.get("notifications", {}).get("devices", {}).get(target_device_id)
            )
            if not notification_target_is_active(target_device):
                await self._mark_and_confirm_notification_action(
                    action_id, "failure", reason="target_excluded"
                )
                return
            kind = str(record.get("kind") or "").strip()
            await mark_notification_history_interaction(
                self._storage,
                str(record.get("notification_history_id") or "").strip() or None,
                action_key=kind,
                action_label=self._notification_action_label(kind),
            )
            durable_pin_action = _notification_action_requires_pin(record)
            # An old personal-phone PIN button must not accept another person's
            # alarm PIN after owner-bound authentication becomes available.
            personal_native = (
                bool(target_device.get("rubise_mobile_device_id"))
                and companion_device_security(target_device_id, target_device).get("usage_profile") == "personal"
            )
            if personal_native and kind in {
                *_ALARM_INCIDENT_PIN_KINDS, "alarm_disarm_pin", "alarm_reminder_disarm_pin",
                "entry_delay_disarm_pin",
            }:
                await self._mark_and_confirm_notification_action(
                    action_id, "failure", reason="owner_credential_required", used=False,
                )
                return
            if record.get("used_at") and (not durable_pin_action or record.get("result") == "success"):
                _LOGGER.debug("home_alarm: ignored already-used notification action")
                if durable_pin_action:
                    await self._mark_and_confirm_notification_action(
                        action_id, "failure", reason="already_used", used=False)
                return
            expires = parse_utc_timestamp(record.get("expires_at"))
            if expires and expires < utcnow():
                await self._mark_and_confirm_notification_action(action_id, "failure", reason="expired")
                return
            if durable_pin_action and self._pin_action_incident_current(record) is False:
                # The incident this button belongs to has ended.
                await self._mark_and_confirm_notification_action(action_id, "failure", reason="stale_incident")
                return

            target_device_id = str(record.get("target_device_id") or "").strip()
            incident_id = str(record.get("incident_id") or "").strip()

            callback_binding_present = bool(record.get("callback_correlation_hash"))
            callback_binding_required = (
                record.get("trusted_device_only") is True
                or (kind in _CALLBACK_BOUND_ACTION_KINDS and callback_binding_present)
            )
            source_matches = self._mobile_action_source_matches(data, target_device_id)
            callback_matches = self._mobile_action_callback_matches(data, record)
            if callback_binding_required and not source_matches and not callback_matches:
                await self._mark_and_confirm_notification_action(action_id, "failure", reason="device_mismatch")
                if kind.startswith("sos_"):
                    await self._storage.log_sos_audit(
                        "sos_notification_action_rejected",
                        result="failure",
                        extra={"incident_id": incident_id, "kind": kind, "reason": "device_mismatch"},
                    )
                else:
                    await self._storage.log_user_activity(
                        None,
                        "notification_action_rejected",
                        "failure",
                        "device_mismatch",
                        extra={"kind": kind, "target_device_id": target_device_id},
                    )
                return

            await self._mark_notification_action_result(action_id, "processing", used=not durable_pin_action)

            if kind in {"notification_action_test_protected", "notification_action_test_pin_input"}:
                # This is intentionally a no-op. In particular, never retain
                # or log reply_text from the PIN-input transport probe.
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "success",
                    reason="diagnostic_received",
                )
                return

            if kind in {"phone_departure_quick_arm_pin", "phone_departure_quick_arm_trusted"}:
                metadata = record.get("metadata") if isinstance(record.get("metadata"), dict) else {}
                target_action = str(metadata.get("target_action") or "arm_away").strip()
                if target_action not in {"arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass"}:
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="invalid_arm_action",
                        used=not durable_pin_action,
                    )
                    return

                alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity:
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="alarm_pipeline_unavailable",
                        used=not durable_pin_action,
                    )
                    return

                source_context = {
                    "source": "phone_departure_quick_arm",
                    "notification_target_device_id": target_device_id,
                    "notification_action_id": action_id,
                    "profile_id": metadata.get("profile_id"),
                    "profile_name": metadata.get("profile_name"),
                    "episode_id": metadata.get("episode_id"),
                    "departure_actor_name": metadata.get("departure_actor_name"),
                    "departure_actor_type": metadata.get("departure_actor_type"),
                    "departure_person_name": metadata.get("departure_person_name"),
                    "departure_device_name": metadata.get("departure_device_name"),
                    "departure_trigger_entity_id": metadata.get("departure_trigger_entity_id"),
                }
                assigned_user_id = str(metadata.get("assigned_user_id") or "").strip()
                profile_id = str(metadata.get("profile_id") or "").strip()
                episode_id = str(metadata.get("episode_id") or "").strip()

                def quick_arm_execution_guard() -> str | None:
                    if self._hass.data.get(DOMAIN, {}).get("alarm_entity") is not alarm_entity:
                        return "alarm_pipeline_unavailable"
                    current_actions = _actionable_config(self._storage).get("runtime", {}).get("actions", {})
                    if not isinstance(current_actions, dict) or current_actions.get(action_id) is not record:
                        return "notification_action_unavailable"
                    devices = self._storage.data.get("notifications", {}).get("devices", {})
                    current_device = devices.get(target_device_id) if isinstance(devices, dict) else None
                    if not notification_target_is_active(current_device) or not notification_target_is_enabled(current_device):
                        return "target_excluded"
                    if kind == "phone_departure_quick_arm_trusted":
                        security = companion_device_security(target_device_id, current_device)
                        if not assigned_user_id or str(security.get("assigned_user_id") or "").strip() != assigned_user_id:
                            return "device_assignment_mismatch"
                    if not profile_id or not episode_id:
                        return "stale_departure_episode"
                    smart_arm = self._hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
                    try:
                        still_departed = smart_arm.location_quick_arm_status(
                            profile_id, episode_id, target_action=target_action,
                            target_device_id=target_device_id,
                            authentication="no_pin" if kind == "phone_departure_quick_arm_trusted" else "pin_required",
                        )
                    except Exception:
                        return "stale_departure_episode"
                    if still_departed.get("ok") is not True:
                        return "stale_departure_episode"
                    return None

                if kind == "phone_departure_quick_arm_pin":
                    reply_text = self._mobile_action_reply_text(data)
                    if not reply_text:
                        await self._mark_and_confirm_notification_action(
                            action_id,
                            "failure",
                            reason="missing_pin",
                            used=False,
                        )
                        return
                    if not hasattr(alarm_entity, "async_execute_card_command"):
                        await self._mark_and_confirm_notification_action(
                            action_id,
                            "failure",
                            reason="alarm_pipeline_unavailable",
                            used=False,
                        )
                        return
                    result = await alarm_entity.async_execute_card_command(
                        target_action,
                        code=reply_text,
                        source="phone_departure_quick_arm",
                        request_id=action_id,
                        source_context=source_context,
                        execution_guard=quick_arm_execution_guard,
                    )
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "success" if result.get("accepted") else "failure",
                        reason=None if result.get("accepted") else str(result.get("reason") or "arm_rejected"),
                        used=False,
                        **_duress_pin_result(result),
                    )
                    if result.get("accepted") and not _duress_pin_result(result):
                        self._spawn_quick_arm_recipients(profile_id, target_device_id)
                    return

                if kind == "phone_departure_quick_arm_trusted":
                    devices = self._storage.data.get("notifications", {}).get("devices", {})
                    device = devices.get(target_device_id) if isinstance(devices, dict) else None
                    security = companion_device_security(target_device_id, device) if isinstance(device, dict) else {}
                    if not assigned_user_id or str(security.get("assigned_user_id") or "").strip() != assigned_user_id:
                        await self._mark_and_confirm_notification_action(
                            action_id,
                            "failure",
                            reason="device_assignment_mismatch",
                        )
                        return
                if guard_reason := quick_arm_execution_guard():
                    await self._mark_and_confirm_notification_action(
                        action_id, "failure", reason=guard_reason,
                    )
                    return
                user = self._storage.find_user_by_id(assigned_user_id) if assigned_user_id else None
                if not user:
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="missing_assigned_user",
                    )
                    return
                access = self._storage.evaluate_user_access_window(user)
                if not access.get("allowed"):
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason=str(access.get("reason") or "temporary_access_unavailable"),
                        actor=str(user.get("name") or user.get("id") or ""),
                    )
                    return
                if not user_can(user, "arm"):
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="permission_denied",
                        actor=str(user.get("name") or user.get("id") or ""),
                    )
                    return
                if not hasattr(alarm_entity, "_execute_action_with_context"):
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="alarm_pipeline_unavailable",
                        actor=str(user.get("name") or user.get("id") or ""),
                    )
                    return
                reason = await alarm_entity._execute_action_with_context(
                    target_action,
                    user,
                    "phone_departure_quick_arm_no_pin",
                    source_context=source_context,
                    execution_guard=quick_arm_execution_guard,
                )
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "failure" if reason else "success",
                    reason=str(reason or "") or None,
                    actor=str(user.get("name") or user.get("id") or ""),
                )
                if not reason:
                    self._spawn_quick_arm_recipients(profile_id, target_device_id)
                return

            if kind == _SMART_ARM_CONFIRM_KIND:
                metadata = record.get("metadata") if isinstance(record.get("metadata"), dict) else {}
                target_action = str(metadata.get("target_action") or "")
                reply_text = self._mobile_action_reply_text(data)
                alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
                failure = (
                    _smart_arm_confirmation_reason(self._hass, metadata, target_action)
                    or ("missing_pin" if not reply_text else None)
                    or (None if hasattr(alarm_entity, "async_execute_card_command") else "alarm_pipeline_unavailable")
                )
                if failure:
                    await self._mark_and_confirm_notification_action(
                        action_id, "failure", reason=failure, used=False,
                    )
                    return
                result = await alarm_entity.async_execute_card_command(
                    target_action,
                    code=reply_text,
                    source="notification_action",
                    request_id=action_id,
                    source_context={
                        "source": "notification_action",
                        "notification_target_device_id": target_device_id,
                        "notification_action_id": action_id,
                    },
                    execution_guard=lambda: _smart_arm_confirmation_reason(self._hass, metadata, target_action),
                )
                accepted = bool(result.get("accepted"))
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "success" if accepted else "failure",
                    reason=None if accepted else str(result.get("reason") or "arm_rejected"),
                    used=accepted,
                    **_duress_pin_result(result),
                )
                if accepted and not _duress_pin_result(result):
                    self._spawn_smart_arm_confirmed(metadata)
                return

            if kind in _ALARM_INCIDENT_PIN_KINDS:
                reply_text = self._mobile_action_reply_text(data)
                if not reply_text:
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="missing_pin", used=False)
                    return
                state = self._alarm_state_object()
                state_value = str(getattr(state, "state", "") or "").strip().lower()
                if state is None or state_value != "triggered":
                    reason = "no_longer_applies" if state is not None and state_value == "disarmed" else "stale_alarm_state"
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason=reason)
                    return
                alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity or not hasattr(alarm_entity, "async_execute_card_command"):
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="alarm_pipeline_unavailable", used=False)
                    return
                try:
                    result = await alarm_entity.async_execute_card_command(
                        _ALARM_INCIDENT_PIN_KINDS[kind],
                        code=reply_text,
                        source="notification_action",
                        request_id=action_id,
                        source_context={
                            "notification_target_device_id": target_device_id,
                            "notification_action_id": action_id,
                        },
                    )
                except Exception:  # noqa: BLE001
                    _LOGGER.exception("home_alarm: PIN notification incident action failed")
                    await self._mark_and_confirm_notification_action(
                        action_id, "failure", reason="alarm_pipeline_failed", used=False,
                    )
                    return
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "success" if result.get("accepted") else "failure",
                    reason=None if result.get("accepted") else str(result.get("reason") or "action_rejected"),
                    used=bool(result.get("accepted")),
                    **_duress_pin_result(result),
                )
                return

            if kind in {"alarm_disarm_pin", "alarm_reminder_disarm_pin", "entry_delay_disarm_pin"}:
                reply_text = self._mobile_action_reply_text(data)
                if not reply_text:
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="missing_pin", used=False)
                    return
                state = self._alarm_state_object()
                state_value = str(getattr(state, "state", "") or "").strip().lower()
                valid_states = {"pending", "triggered"} if kind == "entry_delay_disarm_pin" else {"triggered"}
                if state is None or state_value not in valid_states:
                    reason = "no_longer_applies" if state is not None and state.state == "disarmed" else "stale_alarm_state"
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason=reason)
                    return
                alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity or not hasattr(alarm_entity, "async_execute_card_command"):
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="alarm_pipeline_unavailable", used=False)
                    return
                try:
                    result = await alarm_entity.async_execute_card_command(
                        "disarm",
                        code=reply_text,
                        source="notification_action",
                        request_id=action_id,
                        source_context={
                            "notification_target_device_id": target_device_id,
                            "notification_action_id": action_id,
                        },
                    )
                except Exception:  # noqa: BLE001
                    _LOGGER.exception("home_alarm: PIN notification disarm action failed")
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="alarm_pipeline_failed",
                        used=False,
                    )
                    return
                if result.get("accepted") and result.get("sos_profile"):
                    record["profile"] = str(result.get("sos_profile") or "")
                    record["behavior"] = str(result.get("sos_behavior") or "")
                success_reason = "already_disarmed" if result.get("accepted") and state_value == "disarmed" else None
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "success" if result.get("accepted") else "failure",
                    reason=success_reason if result.get("accepted") else str(result.get("reason") or "disarm_rejected"),
                    # A successful PIN disarm consumes the button; a wrong PIN
                    # does not (the PIN lockout limits guessing).
                    used=bool(result.get("accepted")),
                    **_duress_pin_result(result),
                )
                return

            if kind in {
                "sos_acknowledge",
                "sos_acknowledge_pin",
                "sos_clear_pin",
                "sos_clear_trusted",
                "sos_reminder_acknowledge",
                "sos_reminder_acknowledge_pin",
                "sos_reminder_clear_pin",
                "sos_reminder_clear_trusted",
            }:
                runtime = self._storage.get_sos_runtime()
                active_id = str(runtime.get("sos_incident_id") or "").strip()
                if not runtime.get("sos_active") or not incident_id or active_id != incident_id:
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="stale_incident")
                    return

                actor = "notification_action"
                if kind in {"sos_acknowledge_pin", "sos_clear_pin", "sos_reminder_acknowledge_pin", "sos_reminder_clear_pin"}:
                    reply_text = self._mobile_action_reply_text(data)
                    if not reply_text:
                        await self._mark_and_confirm_notification_action(action_id, "failure", reason="missing_admin_pin", used=False)
                        return
                    # Same lockout as the keypad: a locked system checks only
                    # the admin override, within its small guess budget, and
                    # every wrong PIN is counted.
                    await async_prime_pin(self._storage, reply_text, "admins", "control")
                    override_available = getattr(self._storage, "admin_pin_override_available", None)
                    if callable(override_available) and not override_available():
                        await self._mark_and_confirm_notification_action(action_id, "failure", reason="pin_locked", used=False)
                        return
                    was_locked = bool(self._storage.get_lockout_state().get("locked"))
                    admin_user = self._storage.find_authorized_admin_by_pin(reply_text)
                    control_action = "acknowledge" if kind in {"sos_acknowledge_pin", "sos_reminder_acknowledge_pin"} else "clear"
                    ack_clear_user = None if admin_user or was_locked else self._storage.find_sos_incident_control_by_pin(
                        reply_text,
                        action=control_action,
                    )
                    if not admin_user and not ack_clear_user:
                        await self._storage.record_failed_attempt()
                        await self._mark_and_confirm_notification_action(
                            action_id,
                            "failure",
                            reason="pin_locked" if was_locked else "invalid_admin_pin",
                            used=False,
                        )
                        await self._storage.log_sos_audit(
                            "sos_incident_control_pin_rejected" if kind in {"sos_acknowledge_pin", "sos_clear_pin", "sos_reminder_acknowledge_pin", "sos_reminder_clear_pin"} else "sos_notification_action_rejected",
                            result="failure",
                            extra={"incident_id": incident_id, "kind": kind, "reason": "invalid_admin_pin"},
                        )
                        return
                    if admin_user:
                        await self._storage.record_successful_auth(admin_user)
                        actor = str(admin_user.get("name") or admin_user.get("id") or "notification_admin")
                    else:
                        actor = str(ack_clear_user.get("name") or "SOS incident control PIN")

                runtime = self._storage.get_sos_runtime()
                if not runtime.get("sos_active"):
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="no_active_sos_incident",
                        used=False,
                        actor=actor,
                    )
                    return

                alarm_entity = self._hass.data.get(DOMAIN, {}).get("alarm_entity")
                if not alarm_entity:
                    await self._mark_and_confirm_notification_action(action_id, "failure", reason="sos_pipeline_unavailable", used=False)
                    return
                try:
                    if kind in {"sos_acknowledge", "sos_acknowledge_pin", "sos_reminder_acknowledge", "sos_reminder_acknowledge_pin"}:
                        already_acknowledged = str(runtime.get("sos_incident_state") or "").strip().lower() == "acknowledged"
                        accepted = await alarm_entity._acknowledge_sos(actor)
                        result_reason = "already_acknowledged" if accepted and already_acknowledged else None
                    else:
                        accepted = await alarm_entity._clear_sos(actor)
                        result_reason = None
                except Exception:  # noqa: BLE001
                    _LOGGER.exception("home_alarm: SOS notification action failed")
                    await self._mark_and_confirm_notification_action(
                        action_id,
                        "failure",
                        reason="sos_pipeline_failed",
                        used=False,
                        actor=actor,
                    )
                    return
                await self._mark_and_confirm_notification_action(
                    action_id,
                    "success" if accepted else "failure",
                    reason=result_reason if accepted else "sos_action_rejected",
                    used=False,
                    actor=actor,
                )
                return

            await self._mark_and_confirm_notification_action(action_id, "failure", reason="unsupported_action")
        except Exception:
            _LOGGER.exception("home_alarm: mobile notification action handler failed")

    # ─────────────────────────────────────────────────────────────
    # Sensor Alerts — passive monitoring (independent of alarm state)
    # ─────────────────────────────────────────────────────────────

    def _mode_label_source(self, mode_key: str | None) -> str:
        """Return whether a mode's stored label is custom or a translatable default."""
        mode = self._storage.data.get("modes", {}).get(str(mode_key or ""), {})
        source = mode.get("label_source") if isinstance(mode, dict) else None
        if source in ("custom", "translated_default"):
            return source
        label = str(mode.get("label") or "").strip() if isinstance(mode, dict) else ""
        default = get_notification_label("en", "modes", str(mode_key or ""), "")
        return "custom" if label and label != default else "translated_default"

    def _mode_label(self, mode_key: str | None) -> str:
        mode = str(mode_key or "disarmed")
        return (
            self._storage.data.get("modes", {}).get(mode, {}).get("label")
            or ("Disarmed" if mode == "disarmed" else mode.replace("armed_", "").replace("_", " ").title())
        )

    def _sensor_alert_mode_key(self, reported: str | None = None) -> str:
        """The mode a rule's filter compares against.

        Exit delay, entry delay, and an active alarm all belong to the mode the
        system is armed in, so a rule for that mode keeps working through them.
        """
        mode = str(reported or "").strip()
        if not mode:
            entity = self._alarm_state_object()
            live = str(entity.state) if entity is not None else ""
            mode = (
                live if live and live not in UNRELIABLE_ENTITY_STATES
                else str(self._storage.data.get("state") or "disarmed")
            )
        return _rule_filter_mode({"state": mode, "last_armed": self._storage.data.get("last_armed")})

    def _sensor_alerts_enabled(self) -> bool:
        notif = self._storage.data.get("notifications", {})
        return bool(notif.get("enabled") and (
            notif.get("sensor_alerts", {}).get("enabled")
            or self._device_alert_data().get("rules")
        ))

    def _sensor_alert_rules(self) -> list[dict]:
        notif = self._storage.data.get("notifications", {})
        panel = notif.get("sensor_alerts", {})
        rules = list(panel.get("rules", [])) if panel.get("enabled") else []
        rules.extend(self._device_alert_data().get("rules", {}).values())
        return rules

    def _device_alert_data(self) -> dict:
        protocol = self._hass.data.get(DOMAIN, {}).get("mobile_protocol_manager")
        service = getattr(protocol, "_device_alert_service", None)
        try:
            value = service.store.data if service else self._storage.data.get("device_sensor_alerts", {})
            if not isinstance(value, dict) or value.get("schema_version", 1) != 1 or not isinstance(value.get("rules", {}), dict):
                return {}
            return value
        except ValueError:
            return {}

    def _device_alert_target(self, rule: dict) -> str | None:
        protocol = self._hass.data.get(DOMAIN, {}).get("mobile_protocol_manager")
        if protocol is None:
            return None
        current = self._device_alert_data().get("rules", {}).get(rule.get("id"))
        if not current or current.get("revision") != rule.get("revision") or not current.get("enabled"):
            return None
        record = protocol.devices.data.get("devices", {}).get(rule.get("owner_device_id"))
        if not isinstance(record, dict):
            return None
        from .mobile_device_manager import role_controls_paused
        if record.get("status") != "active" or record.get("usage_profile") not in {"personal", "notification_only"} or role_controls_paused(record):
            return None
        return protocol._mobile_notification_target(record)

    def _is_activity_event(self, event_value, state_value=None) -> bool:
        event_key = str(event_value or "").strip().lower()
        state_key = str(state_value or "").strip().lower()
        if state_key and state_key not in _SENSOR_ALERT_ACTIVE_STATES:
            return False
        if event_key in _SENSOR_ALERT_INACTIVE_EVENTS:
            return False
        if state_key in _SENSOR_ALERT_INACTIVE_EVENTS:
            return False
        return bool(event_key or state_key)

    def _schedule_timezone(self) -> str:
        return str(getattr(self._hass.config, "time_zone", None) or "UTC")

    def _cooldown_allows(self, rule: dict, now, target_key: str) -> bool:
        try:
            cooldown = int(rule.get("cooldown_seconds", 0) or 0)
        except (TypeError, ValueError):
            cooldown = 0
        if cooldown <= 0:
            return True
        per_target = rule.get("last_triggered_by_source") if isinstance(rule.get("last_triggered_by_source"), dict) else {}
        # The rule-wide time is only for legacy rules with no per-sensor map.
        last = per_target.get(target_key) if per_target else rule.get("last_triggered")
        if not last:
            return True
        try:
            last_dt = parse_utc_timestamp(last)
            return not last_dt or (now - last_dt).total_seconds() >= cooldown
        except Exception:
            return True

    def _independent_cooldown_allows(self, rule: dict, now, source_key: str) -> bool:
        """The rule's cooldown for what does not depend on a phone; starts it when allowed."""
        try:
            cooldown = int(rule.get("cooldown_seconds", 0) or 0)
        except (TypeError, ValueError):
            cooldown = 0
        runs = self.__dict__.setdefault("_sensor_alert_independent_runs", {})
        key = (str(rule.get("id") or rule.get("name") or ""), source_key)
        last = runs.get(key)
        if last is not None and 0 <= (now - last).total_seconds() < cooldown:
            return False
        runs.pop(key, None)
        runs[key] = now
        while len(runs) > _SENSOR_ALERT_MAX_SOURCE_LOCKS:
            runs.pop(next(iter(runs)))
        return True

    def _sensor_alert_target_ids(self, rule: dict) -> set[str]:
        if rule.get("owner_device_id"):
            target = self._device_alert_target(rule)
            return {target} if target else set()
        return _admin_sensor_alert_targets(
            self._storage, self._storage.data.get("notifications", {}), rule,
        )

    def _source_type(self, rule: dict) -> str:
        if str(rule.get("source_type") or "").lower() == "zone" or str(rule.get("type") or "").lower() == "zone":
            return "zone"
        return "sensor"

    def _schedule_allows(self, rule: dict, now) -> bool:
        return is_sensor_alert_rule_active_now(rule, now=now, timezone=self._schedule_timezone())

    def _record_sensor_alert(self, rule: dict, ctx: dict, now, target_ids: set[str]) -> None:
        sa = (
            self._storage.data.setdefault("device_sensor_alerts", {})
            if rule.get("owner_device_id") else
            self._storage.data.setdefault("notifications", {}).setdefault("sensor_alerts", {})
        )
        runtime = sa.setdefault("runtime", {})
        recent = runtime.setdefault("recent_alerts", [])
        zone_ids = list(rule.get("zone_ids") or rule.get("zones") or [])
        payload = {
            "event_type": "sensor_alert",
            "ts": now.isoformat(timespec="seconds"),
            "rule_id": rule.get("id"),
            "rule_name": rule.get("name") or rule.get("id"),
            "source_type": self._source_type(rule),
            "sensor_id": ctx.get("sensor_id") or ctx.get("entity_id"),
            "sensor_name": ctx.get("sensor_name") or ctx.get("sensor"),
            "zone_ids": zone_ids,
            "zone_names": [ctx.get("zone_name")] if ctx.get("zone_name") else [],
            "severity": normalize_notification_severity(rule.get("severity")),
            "schedule_matched": True,
            "targets": {
                "groups": list((rule.get("targets") or rule.get("target") or {}).get("groups", [])),
                "users": target_user_ids(rule.get("targets") or rule.get("target")),
                "devices": sorted(target_ids),
            },
        }
        recent.insert(0, payload)
        from .storage import prune_sensor_alert_recent_alerts
        prune_sensor_alert_recent_alerts(sa, now=now)
        settings = sa.get("settings", {}) if isinstance(sa.get("settings"), dict) else {}
        if settings.get("fire_events", True) and rule.get("fire_ha_event", True):
            self._hass.bus.async_fire(_SENSOR_ALERT_EVENT_TYPE, dict(payload))

    def _sensor_alert_source_lock(self, rule: dict, source_key: str) -> asyncio.Lock:
        """One send at a time per rule and sensor, so a cooldown cannot be raced."""
        locks = self.__dict__.setdefault("_sensor_alert_source_locks", {})
        key = (str(rule.get("id") or ""), source_key)
        lock = locks.get(key)
        if lock is None:
            if len(locks) >= _SENSOR_ALERT_MAX_SOURCE_LOCKS:
                for stale in [name for name, value in locks.items() if not value.locked()]:
                    del locks[stale]
            lock = locks[key] = asyncio.Lock()
        return lock

    async def _send_sensor_alert_to_rule(self, rule: dict, ctx: dict, now) -> bool:
        source_key = str(ctx.get("sensor_id") or ctx.get("entity_id") or "unknown")
        async with self._sensor_alert_source_lock(rule, source_key):
            if not rule.get("owner_device_id"):
                if not self._cooldown_allows(rule, now, source_key):
                    return False
                # Linked Alarm Reactions and mirrors go apart from phone
                # delivery, so they run even when no phone takes the alert.
                # They keep their own cooldown: a phone that missed the alert
                # still gets the next one, without running them again.
                independent = self._independent_cooldown_allows(rule, now, source_key)
                if independent:
                    self._start_sensor_alert_reactions(rule, ctx, now)
                return await self._dispatch_sensor_alert_to_rule(rule, ctx, now, mirrors=independent)
            # Notification transports must not hold the global configuration
            # transaction. The source lock retains duplicate suppression, while
            # brief transaction checks protect canonical rule reads/writes.
            async with storage_config_transaction(self._storage):
                current = self._device_alert_data().get("rules", {}).get(rule.get("id"))
                if (
                    not current
                    or current.get("revision") != rule.get("revision")
                    or not self._device_alert_target(current)
                ):
                    return False
                if not self._cooldown_allows(current, now, source_key):
                    return False
                committed_rule = copy.deepcopy(current)
            delivered = await self._dispatch_sensor_alert_to_rule(
                committed_rule, ctx, now
            )
            if not delivered:
                return False
            async with storage_config_transaction(self._storage):
                live = self._device_alert_data().get("rules", {}).get(rule.get("id"))
                if live:
                    # Other sensors of this rule may have sent meanwhile.
                    stamp = committed_rule.get("last_triggered")
                    live["last_triggered"] = stamp
                    by_source = live.get("last_triggered_by_source")
                    if not isinstance(by_source, dict):
                        by_source = live["last_triggered_by_source"] = {}
                    by_source[source_key] = stamp
            return True

    def _start_sensor_alert_reactions(self, rule: dict, ctx: dict, now) -> None:
        """Hand a fired administrator rule to the Alarm Reactions linked to it.

        Phone-owned rules are private to their phone and never start
        household automations.
        """
        try:
            rule_id = str(rule.get("id") or "").strip()
            if not rule_id or rule.get("owner_device_id") or rule.get("enabled", True) is False:
                return
            if sensor_alert_rule_expired(rule) or isinstance(rule.get("dependency_suspension"), dict):
                return
            engine = self._hass.data.get(DOMAIN, {}).get("recipe_engine")
            handler = getattr(engine, "async_on_sensor_alert", None)
            if not callable(handler):
                return
            zone_id = ctx.get("zone_id")
            context = {
                "rule_id": rule_id,
                "rule_name": str(rule.get("name") or "")[:160] or None,
                "sensor_id": str(ctx.get("sensor_id") or ctx.get("entity_id") or "") or None,
                "sensor_name": ctx.get("sensor_name") or ctx.get("sensor"),
                "zone_ids": [zone_id] if zone_id else [],
                "severity": normalize_notification_severity(rule.get("severity")),
                "ts": now.isoformat(timespec="seconds"),
            }
            self._spawn_background(
                handler(rule_id, context), f"home_alarm_sensor_alert_reactions_{rule_id}",
            )
        except Exception:  # noqa: BLE001 - reactions never block an alert
            _LOGGER.exception("home_alarm: Sensor Alert reactions could not start")

    async def _dispatch_sensor_alert_to_rule(self, rule: dict, ctx: dict, now, *, mirrors: bool = True) -> bool:
        if sensor_alert_rule_expired(rule):
            return False
        if isinstance(rule.get("dependency_suspension"), dict):
            return False
        target_ids = self._sensor_alert_target_ids(rule)
        if target_ids and not rule.get("owner_device_id"):
            # A device may turn off admin Sensor Alerts. These rules pick their
            # own targets, so turning them on is not offered.
            notif = self._storage.data.get("notifications", {})
            opted_out, _ = apply_subscriptions(
                notif,
                "sensor_alert",
                set(target_ids),
                is_admin=lambda dev_id, dev: _target_assigned_admin(self._storage, dev_id, dev),
            )
            for device_id in sorted(opted_out):
                target_ids.discard(device_id)
                device = notif.get("devices", {}).get(device_id)
                await record_notification_history(
                    self._storage,
                    status="skipped",
                    event_type="sensor_alert",
                    context={**ctx, "rule_id": rule.get("id"), "rule_name": rule.get("name")},
                    device_id=device_id,
                    device=device if isinstance(device, dict) else None,
                    requested_target_type="rule",
                    requested_target_id=str(rule.get("id") or "sensor_alert"),
                    requested_target_name=str(rule.get("name") or rule.get("id") or "Sensor alert"),
                    failure_code="device_unsubscribed",
                )
        # One phone, one alert: leave out the Companion copy of a phone RUBISE
        # reaches now; it stays the fallback if that RUBISE send is refused.
        ignore_absence = not rule.get("owner_device_id") and bool(_only_absent_left(
            self._storage, self._storage.data.get("notifications", {}).get("devices", {}), target_ids,
            "sensor_alert", {"severity": normalize_notification_severity(rule.get("severity"))},
        ))
        fallbacks = same_phone_fallbacks(self._storage, target_ids)
        target_ids = set(target_ids) - set(fallbacks.values())
        zone_label = (
            str(ctx.get("zone_name") or ctx.get("zone") or "").strip()
            if self._source_type(rule) == "zone" else ""
        )
        semaphore = asyncio.Semaphore(_SENSOR_ALERT_TARGET_CONCURRENCY)
        # Each mirror is its own delivery, so it goes out once per alert and
        # does not depend on any phone. Device-owned rules are private.
        mirror_ids = [] if rule.get("owner_device_id") or not mirrors else sorted(
            mirror_id
            for mirror_id, _mirror in _matching_event_output_mirrors(
                self._storage.data.get("notifications", {}).get("devices", {}),
                "sensor_alert",
                {**ctx, "severity": normalize_notification_severity(rule.get("severity"))},
            )
            if mirror_id not in target_ids
        )
        if not target_ids and not mirror_ids:
            _LOGGER.debug(
                "home_alarm: sensor_alert rule %r matched but no enabled targets",
                rule.get("name") or rule.get("id"),
            )
            return False

        async def deliver(device_id: str) -> str | None:
            async with semaphore:
                if sensor_alert_rule_expired(rule):
                    return None
                if rule.get("owner_device_id") and self._device_alert_target(rule) != device_id:
                    return None
                delivery_reports: dict[str, dict] = {}
                await asyncio.wait_for(async_send_notification(
                    self._hass,
                    self._storage,
                    "sensor_alert",
                    {
                        **ctx,
                        "severity": normalize_notification_severity(rule.get("severity")),
                        "rule_id": rule.get("id"),
                        "rule_name": rule.get("name"),
                        # Each device renders this in its own language.
                        "sensor_alert_copy": "rule",
                        **({"sensor_alert_zone": zone_label} if zone_label else {}),
                    },
                    target_device_id=device_id,
                    _include_mirrors=False,
                    delivery_reports=delivery_reports,
                    _companion_fallback=fallbacks.get(device_id),
                    _ignore_absence=ignore_absence,
                    _dispatch_guard=lambda rule=copy.deepcopy(rule), device_id=device_id: not sensor_alert_rule_expired(rule) and (
                        not rule.get("owner_device_id") or self._device_alert_target(rule) == device_id),
                ), _SENSOR_ALERT_TARGET_SECONDS)
                return device_id if delivery_reports.get(device_id, {}).get("accepted") is True else None

        # One slow or failing phone must not delay or cancel the others.
        ordered_targets = sorted(target_ids)
        results = await asyncio.gather(
            *(deliver(device_id) for device_id in [*ordered_targets, *mirror_ids]),
            return_exceptions=True,
        )
        for mirror_id, result in zip(mirror_ids, results[len(ordered_targets):]):
            if isinstance(result, Exception):
                _LOGGER.warning(
                    "home_alarm: sensor alert mirror failed rule=%s mirror=%s error_type=%s",
                    rule.get("id"), mirror_id, type(result).__name__,
                )
        # Only a recipient's delivery starts the cooldown: a mirror alone must
        # not make a phone that missed this alert wait for the next one.
        dispatched_targets: set[str] = set()
        for result in results[:len(ordered_targets)]:
            if isinstance(result, str):
                dispatched_targets.add(result)
            elif isinstance(result, Exception):
                _LOGGER.warning(
                    "home_alarm: sensor alert target failed rule=%s error_type=%s",
                    rule.get("id"),
                    type(result).__name__,
                )
        if not dispatched_targets:
            return False
        rule["last_triggered"] = now.isoformat(timespec="seconds")
        target_key = str(ctx.get("sensor_id") or ctx.get("entity_id") or "unknown")
        rule.setdefault("last_triggered_by_source", {})[target_key] = rule["last_triggered"]
        self._record_sensor_alert(rule, ctx, now, dispatched_targets)
        return True

    async def async_teardown_sensor_alerts(self) -> None:
        async with self._lifecycle_lock:
            await self._async_teardown_sensor_alerts_locked()


    async def _async_teardown_sensor_alerts_locked(self) -> None:
        for unsub in self._sensor_alert_unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect every remaining listener
                _LOGGER.debug(
                    "Sensor Alert listener teardown failed",
                    exc_info=True,
                )
        self._sensor_alert_unsubs.clear()

    async def async_reload_sensor_alerts(self) -> None:
        """Rebuild the explicit HA binary_sensor listeners used by Sensor Alerts."""
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            await self._async_reload_sensor_alerts_locked()

    async def _async_reload_sensor_alerts_locked(self) -> None:
        await self._async_teardown_sensor_alerts_locked()
        if not self._sensor_alerts_enabled():
            return
        rules = self._sensor_alert_rules()
        entities = sorted({
            str(entity_id or "").strip()
            for rule in rules
            if isinstance(rule, dict)
            and rule.get("enabled", True)
            and (
                rule.get("source") in {"binary_sensor", "monitoring_binary_sensor"}
                or rule.get("type") == "binary_sensor"
                or (
                    rule.get("source_type") == "sensor"
                    and bool(rule.get("entity_ids"))
                )
            )
            for entity_id in (rule.get("entity_ids") or rule.get("entities") or [])
            if str(entity_id or "").strip().startswith("binary_sensor.")
        })
        self._binary_alert_last_real = {
            entity_id: value for entity_id, value in self._binary_alert_last_real.items()
            if entity_id in entities
        }
        if not entities:
            return
        for entity_id in entities:
            state = self._hass.states.get(entity_id)
            if state is not None and is_real_entity_state(state.state):
                self._binary_alert_last_real[entity_id] = state.state
        unsub = async_track_state_change_event(
            self._hass,
            entities,
            self._on_binary_sensor_alert_state,
        )
        self._sensor_alert_unsubs.append(unsub)

    async def _on_binary_sensor_alert_state(self, event: Event) -> None:
        old_state = event.data.get("old_state")
        new_state = event.data.get("new_state")
        entity_id = event.data.get("entity_id")
        last_real = self._binary_alert_last_real.get(entity_id)
        if new_state is not None and is_real_entity_state(new_state.state):
            self._binary_alert_last_real[entity_id] = new_state.state
        if old_state is None or new_state is None:
            return
        if old_state.state == new_state.state:
            return
        await self._handle_binary_sensor_alert_state(entity_id, old_state, new_state, last_real=last_real)

    async def _handle_binary_sensor_alert_state(
        self, entity_id: str, old_state, new_state, *, last_real: str | None = None,
    ) -> None:
        try:
            if not self._sensor_alerts_enabled():
                return
            if not entity_alerts_allowed(
                self._storage.data, entity_id,
                device_class=(getattr(new_state, "attributes", None) or {}).get("device_class"),
            ):
                return
            new_value = str(new_state.state or "").lower()
            old_value = str(old_state.state or "").lower()
            if old_value in UNRELIABLE_ENTITY_STATES and last_real is not None:
                # After an outage, compare with the last real state. With none
                # known, the outage counts as inactive so an activation alerts.
                old_value = str(last_real).lower()
            notif = self._storage.data.get("notifications", {})
            sa = notif.get("sensor_alerts", {})
            now = utcnow()
            dirty = False
            alarm_state = self._alarm_state_object()
            current_mode = alarm_state.state if alarm_state else "disarmed"
            friendly = new_state.attributes.get("friendly_name") or entity_id
            device_class = str(new_state.attributes.get("device_class") or "unknown").lower()
            ctx = {
                "sensor": friendly,
                "sensor_name": friendly,
                "mode": self._mode_label(current_mode),
                "entity_id": entity_id,
                "state": new_value,
                "source": "monitoring_binary_sensor",
                "device_class": device_class,
            }

            for rule in self._sensor_alert_rules():
                if not isinstance(rule, dict) or not rule.get("enabled", True) or isinstance(rule.get("dependency_suspension"), dict):
                    continue
                if (
                    rule.get("source") not in {"binary_sensor", "monitoring_binary_sensor"}
                    and rule.get("type") != "binary_sensor"
                    and not (
                        rule.get("source_type") == "sensor"
                        and entity_id in (rule.get("entity_ids") or [])
                    )
                ):
                    continue
                if entity_id not in (rule.get("entity_ids") or rule.get("entities") or []):
                    continue
                active_states = [str(v).lower() for v in rule.get("active_states", ["on"])]
                if new_value not in active_states or old_value in active_states:
                    continue
                mode_filter = rule.get("mode_filter")
                if (
                    isinstance(mode_filter, dict)
                    and mode_filter.get("enabled")
                    # A saved switch with nothing ticked has always alerted.
                    and mode_filter.get("modes")
                    and self._sensor_alert_mode_key() not in mode_filter["modes"]
                ):
                    continue
                if not self._schedule_allows(rule, now):
                    continue
                if not self._cooldown_allows(rule, now, entity_id):
                    continue
                if await self._send_sensor_alert_to_rule(rule, ctx, now):
                    dirty = True

            if dirty:
                await self._storage.save()
        except Exception:
            _LOGGER.exception("home_alarm: binary sensor alert handling failed")

    @staticmethod
    def _sensor_event_zone_keys(event_data: dict) -> list:
        """Every zone the sensor belongs to, or its single compatibility zone."""
        zone_keys = event_data.get("zone_keys")
        if isinstance(zone_keys, (list, tuple)) and zone_keys:
            return list(zone_keys)
        return [event_data.get("zone_key")]

    def _sensor_event_matches_rule(self, rule, event_data: dict) -> bool:
        """Whether a managed-sensor rule applies to this event (not its timing)."""
        if not isinstance(rule, dict) or not rule.get("enabled", True) or isinstance(rule.get("dependency_suspension"), dict):
            return False
        source = rule.get("source")
        rtype = rule.get("source_type") or rule.get("type", "sensor")
        if source in {"binary_sensor", "monitoring_binary_sensor"} or rtype == "binary_sensor":
            return False
        sensor_id = str(event_data.get("sensor_id") or "").strip()
        sensor_event = event_data.get("event", "activity")
        if rtype == "zone":
            rule_zones = rule.get("zone_ids") or rule.get("zones") or []
            if not any(zone in rule_zones for zone in self._sensor_event_zone_keys(event_data)):
                return False
        elif source == "managed_sensor" or rtype == "sensor":
            if sensor_id not in (rule.get("sensor_ids") or rule.get("sensors") or []):
                return False
            filters = rule.get("camera_channel_filters") or {}
            if isinstance(filters, dict) and sensor_id in filters:
                if str(event_data.get("camera_channel_id") or "") not in filters[sensor_id]:
                    return False
        else:
            _LOGGER.debug(
                "home_alarm: unsupported sensor_alert rule kind ignored: %s",
                rule.get("id") or source or rtype,
            )
            return False
        event_types = rule.get("event_types", [])
        if event_types and "any" not in event_types and sensor_event not in event_types:
            return False
        mode_filter = rule.get("mode_filter", {})
        if isinstance(mode_filter, dict) and mode_filter.get("enabled"):
            if self._sensor_alert_mode_key(event_data.get("mode") or "disarmed") not in mode_filter.get("modes", []):
                return False
        return True

    def _sensor_alert_context_for_rule(self, rule: dict, ctx: dict, event_data: dict) -> dict:
        """A zone rule names the zone it matched, not the sensor's first zone."""
        if self._source_type(rule) != "zone":
            return ctx
        rule_zones = rule.get("zone_ids") or rule.get("zones") or []
        zone_key = next(
            (zone for zone in self._sensor_event_zone_keys(event_data) if zone in rule_zones),
            ctx.get("zone_id"),
        )
        if zone_key == ctx.get("zone_id"):
            return ctx
        zone = self._storage.data.get("zones", {}).get(zone_key)
        zone_name = zone.get("name") if isinstance(zone, dict) else None
        sensor_name = ctx.get("sensor_name")
        return {
            **ctx,
            "zone_id": zone_key,
            "zone_name": zone_name,
            "sensor": f"{sensor_name} ({zone_name})" if zone_name else sensor_name,
        }

    @staticmethod
    def _sensor_alert_rule_is_critical(rule: dict) -> bool:
        return normalize_notification_severity(rule.get("severity")) in _SENSOR_ALERT_CRITICAL_SEVERITIES

    def sensor_event_is_critical(self, event_data: dict) -> bool:
        """Whether this event would alert through a critical rule."""
        try:
            if not self._sensor_alerts_enabled() or not str(event_data.get("sensor_id") or "").strip():
                return False
            if not sensor_event_alerts_allowed(
                self._storage.data, str(event_data.get("sensor_id")).strip(),
                event_data.get("event"), event_data.get("sensor_type"),
            ):
                return False
            if not self._is_activity_event(event_data.get("event", "activity"), event_data.get("state")):
                return False
            return any(
                self._sensor_event_matches_rule(rule, event_data)
                and self._sensor_alert_rule_is_critical(rule)
                for rule in self._sensor_alert_rules()
            )
        except Exception:  # noqa: BLE001 - priority must never block the alert itself
            _LOGGER.debug("home_alarm: sensor alert priority check failed", exc_info=True)
            return False

    async def async_send_absence_notice(self, user: dict, reason: str, record: dict) -> set[str]:
        """Tell a person on their own phones that their absence started or ended."""
        user_id = str((user or {}).get("id") or "")
        if not user_id:
            return set()
        notif = self._storage.data.get("notifications", {}) or {}
        devices = notif.get("devices", {}) or {}
        own = [
            str(target_id) for target_id, device in devices.items()
            if target_owner(device) == user_id and notification_target_is_enabled(device)
        ]
        started = reason in ("started", "changed")
        until = (record or {}).get("until") if started else None
        context = {
            "user_name": str(user.get("name") or ""),
            "absence_until": until or "",
            "absence_reason": reason,
            "severity": "info",
            "source": "user_absence",
        }
        event_type = "user_absence_started" if started else "user_absence_ended"
        sent: set[str] = set()
        for target_id in own:
            try:
                sent.update(await async_send_notification(
                    self._hass, self._storage, event_type, dict(context),
                    target_device_id=target_id, _include_mirrors=False,
                ))
            except Exception:  # noqa: BLE001 - one phone must not stop the others
                _LOGGER.warning("home_alarm: absence notice to one target failed")
        return sent

    async def async_send_tag_used_notice(
        self, tag_name: str, user_name: str | None, place: str | None,
    ) -> set[str]:
        """Tell every administrator, on their own phones, that a tag was used."""
        devices = (self._storage.data.get("notifications", {}) or {}).get("devices", {}) or {}
        context = {
            "tag_name": tag_name,
            "tag_source": " · ".join(filter(None, (user_name, place))) or "Home Assistant",
            "user_name": user_name or "",
            "device_name": place or "",
            "severity": "info",
            "source": "tag_used",
        }
        sent: set[str] = set()
        for target_id in sorted(without_same_phone_companions(
            self._storage, assigned_security_admin_target_ids(self._storage, devices),
        )):
            try:
                sent.update(await async_send_notification(
                    self._hass, self._storage, "tag_used", dict(context),
                    target_device_id=target_id, _include_mirrors=False,
                ))
            except Exception:  # noqa: BLE001 - one phone must not stop the others
                _LOGGER.warning("home_alarm: tag alert to one target failed")
        return sent

    async def handle_sensor_event(self, event_data: dict) -> None:
        """Evaluate managed Sensor Alert rules and dispatch notifications."""
        try:
            if not self._sensor_alerts_enabled():
                return

            sensor_id = str(event_data.get("sensor_id") or "").strip()
            if not sensor_id or not sensor_event_alerts_allowed(
                self._storage.data, sensor_id, event_data.get("event"), event_data.get("sensor_type"),
            ):
                return
            sensor_name = event_data.get("sensor_name") or sensor_id
            zone_key = event_data.get("zone_key")
            zone_name = event_data.get("zone")
            sensor_event = event_data.get("event", "activity")
            sensor_state = event_data.get("state")
            current_mode = event_data.get("mode") or "disarmed"

            if not self._is_activity_event(sensor_event, sensor_state):
                return

            sensor_display = f"{sensor_name} ({zone_name})" if zone_name else sensor_name
            ctx = {
                "sensor": sensor_display,
                "sensor_name": sensor_name,
                "sensor_type": event_data.get("sensor_type"),
                "mode": self._mode_label(current_mode),
                "sensor_id": sensor_id,
                "zone_id": zone_key,
                "zone_name": zone_name,
                "event": sensor_event,
                "state": sensor_state,
            }

            now = utcnow()
            matched = [
                rule for rule in self._sensor_alert_rules()
                if self._sensor_event_matches_rule(rule, event_data)
                and self._schedule_allows(rule, now)
                and self._cooldown_allows(rule, now, sensor_id)
            ]
            # Critical rules take the first slots, so a slow routine rule
            # cannot delay them or use up their time in the queue.
            matched.sort(key=lambda rule: not self._sensor_alert_rule_is_critical(rule))
            semaphore = asyncio.Semaphore(_SENSOR_ALERT_RULE_CONCURRENCY)

            async def send(rule: dict) -> bool:
                async with semaphore:
                    return await self._send_sensor_alert_to_rule(
                        rule, self._sensor_alert_context_for_rule(rule, ctx, event_data), now,
                    )

            results = await asyncio.gather(
                *(send(rule) for rule in matched), return_exceptions=True,
            )
            for rule, result in zip(matched, results):
                if isinstance(result, Exception):
                    _LOGGER.error(
                        "home_alarm: sensor alert rule failed rule=%s error_type=%s",
                        rule.get("id"),
                        type(result).__name__,
                    )
            if any(result is True for result in results):
                await self._storage.save()

        except Exception:
            _LOGGER.exception("home_alarm: handle_sensor_event failed")
