"""Smart Arm Triggers for RUBISE Home Alarm.

This module lets selected sensors request arming through the normal alarm
pipeline. It never mutates alarm state directly and intentionally does not
support automatic disarm.
"""

from __future__ import annotations

import inspect
import json
import asyncio
import hashlib
import logging
import math
import uuid
from copy import deepcopy
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from homeassistant.helpers.event import async_track_point_in_time, async_track_state_change_event
from homeassistant.util import dt as dt_util
from homeassistant.util.dt import parse_time

from .const import DOMAIN
from .notification_device_lifecycle import notification_target_is_enabled
from .open_sensors import (
    STATE_OPEN,
    is_real_entity_state,
    last_reported_contact_state,
    reconnect_is_unchanged,
)
from .time_utils import parse_utc_timestamp
from .notification_targets import same_phone_target_ids as _same_phone_target_ids
from .user_absence import (
    absent_entities as _absent_entities,
    absent_user_ids as _absent_user_ids,
    target_owner as _absence_target_owner,
)

try:  # Optional during lightweight unit tests that stub only this module.
    from .const import user_can as _user_can
    from .notifications import (
        async_send_notification as _async_send_notification,
        companion_device_security as _companion_device_security,
        _is_notification_mirror,
        independent_delivery_ids as _independent_delivery_ids,
        same_phone_fallbacks as _same_phone_fallbacks,
    )
except Exception:  # pragma: no cover - exercised by tests with stubbed HA modules
    _async_send_notification = None
    _companion_device_security = None
    _user_can = None
    _independent_delivery_ids = None
    _same_phone_fallbacks = None
    _is_notification_mirror = None

try:  # Optional during lightweight unit tests that stub only this module.
    from .companion_location_refresh import (
        async_request_companion_location_refresh as _async_request_companion_location_refresh,
    )
except Exception:  # pragma: no cover - exercised by tests with stubbed HA modules
    _async_request_companion_location_refresh = None

try:  # Optional during lightweight unit tests that stub only this module.
    from .phone_departure_history import (
        record_phone_departure_activity as _record_phone_departure_activity,
        should_record_detailed_update as _should_record_phone_departure_detailed_update,
    )
except Exception:  # pragma: no cover - exercised by tests with stubbed HA modules
    _record_phone_departure_activity = None
    _should_record_phone_departure_detailed_update = None

_LOGGER = logging.getLogger(__name__)

try:  # Lightweight unit tests may not provide Home Assistant's callback helper.
    from homeassistant.core import callback as ha_callback
except ImportError:  # pragma: no cover - exercised by isolated source tests
    def ha_callback(func):
        setattr(func, "_hass_callback", True)
        return func

LOCATION_REFRESH_RECEIPT_CONFIRMED_STATES = {
    "receipt_confirmed",
    "receipt_confirmed_late",
}

DAY_IDS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
DAY_INDEX_BY_ID = {day_id: index for index, day_id in enumerate(DAY_IDS)}

SMART_ARM_ACTIONS = (
    "arm_home",
    "arm_away",
    "arm_night",
    "arm_vacation",
    "arm_custom_bypass",
)
SMART_ARM_PIN_POLICIES = (
    "use_alarm_settings",
    "never_require_pin",
    "require_confirmation",
)
SMART_ARM_TRIGGER_TYPES = (
    "becomes_active",
    "becomes_inactive",
    "opens",
    "closes",
    "active_for",
    "inactive_for",
    "opens_then_closes",
)
SMART_ARM_SOURCE_KINDS = (
    "sensor",
    "ha_binary_sensor",
    "rf_bridge_sensor",
)
# Turning back is normal for buttons and motion, so only these triggers let the
# sensor itself cancel a delayed arm.
SMART_ARM_SELF_CLEARING_TRIGGERS = frozenset({"becomes_active", "opens"})
# A delayed arm that is later than this (Home Assistant was down) is dropped.
SMART_ARM_PENDING_MAX_LATE_SECONDS = 300
# Sensor arming waits this long after someone disarmed, unless the rule says otherwise.
SMART_ARM_DISARM_BLOCK_SECONDS = 600
# The same block reason is written to history again only after this long.
SMART_ARM_BLOCK_LOG_INTERVAL_SECONDS = 3600
# How long the Arm button of a "Require confirmation" rule stays valid.
SMART_ARM_CONFIRM_TTL_SECONDS = 600
SMART_ARM_CONFIRM_EVENT = "smart_arm_confirmation"
SMART_ARM_SCHEDULE_MODES = ("always", "scheduled", "disabled")
LOCATION_AWARE_TRIGGER_POLICIES = (
    "specific_person",
    "any_selected",
    "everyone_selected",
)
LOCATION_AWARE_PROFILE_BEHAVIORS = (
    "auto_arm",
    "quick_arm_prompt",
    "monitor_only",
)
LOCATION_AWARE_QUICK_ARM_AUTHENTICATION = (
    "pin_required",
    "no_pin",
)
LOCATION_CONFIRMATION_DEFAULT_ROUTE = "phone_arming_devices"
# "Only this rule's phones" is stored as the rule's devices plus nobody. The
# previous release keeps this value, so the choice survives a rollback.
LOCATION_CONFIRMATION_RULE_ONLY = "initiator_plus_selected"
LOCATION_AWARE_CONFIRMATION_ROUTES = (
    LOCATION_CONFIRMATION_DEFAULT_ROUTE,
    "initiator_only",
    LOCATION_CONFIRMATION_RULE_ONLY,
    "selected",
    "all_enabled",
)
LOCATION_AWARE_BLOCKED_RESULT_ROUTES = (
    "off",
    "initiator_only",
    "fallback",
)
LOCATION_HOUSEHOLD_UNKNOWN_POLICIES = ("ignore", "treat_as_home")
LOCATION_WIFI_ARMING_MODES = ("wifi_and_location", "wifi_or_location", "wifi_only")
LOCATION_WIFI_ARMING_MIN_GRACE_MINUTES = 3
LOCATION_WIFI_ARMING_MAX_GRACE_MINUTES = 60
# A departure that already armed (or prompted) the household suppresses later
# overlapping departures for this long, so one exit never produces two arms.
LOCATION_HOUSEHOLD_CLAIM_SECONDS = 10 * 60
# Wi-Fi evidence older than this cannot start or complete a departure.
LOCATION_WIFI_EVIDENCE_MAX_AGE_SECONDS = 2 * 60 * 60
# How long a Wi-Fi departure stays valid while waiting for the location half
# of a "Wi-Fi and location" rule.
LOCATION_WIFI_PAIRING_WINDOW_SECONDS = 60 * 60
# "Still on home Wi-Fi" evidence: how far it may precede the departure (phone and
# server clocks differ), how old a report may be, and the shortest hold it earns.
LOCATION_HOME_WIFI_CONFIRM_LEAD_SECONDS = 2 * 60
LOCATION_HOME_WIFI_REPORT_MAX_AGE_SECONDS = 2 * 60
LOCATION_HOME_WIFI_MIN_HOLD_SECONDS = 10 * 60
LOCATION_HOME_WIFI_MAX_HOLD_SECONDS = 65 * 60
# Active household refresh during a departure.
LOCATION_PEER_REFRESH_MAX_WAIT_SECONDS = 120
LOCATION_PEER_REFRESH_RATE_LIMIT_SECONDS = 90
# A rule whose person is marked Absent is paused for that reason.
LOCATION_PAUSED_USER_ABSENT = "user_absent"
# While paused, its stale-home check only looks again this often.
LOCATION_ABSENT_RECHECK_SECONDS = 15 * 60
# The departing phone is re-checked this long before the grace period ends.
LOCATION_DEPARTING_CONFIRM_LEAD_SECONDS = 60
# A location that implies an impossible trip needs a second report before it can
# start a departure. Confirming costs one reporting interval at most, so the
# limit can sit just above fast road travel: 50 m/s is 180 km/h.
LOCATION_FIX_MAX_SPEED_MPS = 50.0
# Below this, a fast-looking jump is ordinary GPS noise around the zone edge.
LOCATION_FIX_MIN_JUMP_METERS = 500.0
# Android reports accuracy as a 68% radius. Scaled by 1.6 it covers about 95%.
# This is the one location criterion: a reading proves the phone left only when
# that whole range is beyond the home zone plus the phone's departure grace,
# however large the range is. With no grace, 5 km at 200 m accuracy is proof and
# 535 m at 328 m is not.
LOCATION_FIX_ACCURACY_MARGIN = 1.6
# The most a person can widen "away" for a phone with poor GPS. It only delays
# proof of leaving: coming home is always judged against the real zone.
LOCATION_DEPARTURE_GRACE_MAX_METERS = 2000
# Refresh requests accept a sample up to 60 seconds old, so a report at least
# this much later cannot be a re-send of the sample being checked.
LOCATION_FIX_CONFIRM_SECONDS = 60
# Identical reports raise no state_changed event, so a hold looks for them,
# and keeps looking at a slower pace after it expires so it can never strand.
LOCATION_FIX_RECHECK_SECONDS = 30
LOCATION_FIX_EXPIRED_RECHECK_SECONDS = 5 * 60
# "Arm now", offered when a held departure ends unproven. The button's life
# matches a Quick Arm prompt, and the offer id takes the place of an episode id.
LOCATION_ARM_OFFER_TTL_SECONDS = 900
LOCATION_ARM_OFFER_PREFIX = "departure_offer_"
LOCATION_PROFILE_CONTENT_IGNORED_KEYS = frozenset({"runtime", "revision", "validation_errors", "status"})
LOCATION_AWARE_CONDITION_OPERATORS = (
    "state_equals",
    "state_not_equals",
    "state_in",
    "numeric_above",
    "numeric_below",
    "is_unknown",
    "is_unavailable",
)

ACTIVE_STATES = {"open", "motion", "active", "on", "detected", "triggered", "alarm", "home"}
INACTIVE_STATES = {"closed", "idle", "off", "clear", "cleared", "normal", "restored", "inactive", "no_motion", "not_home"}
ACTIVE_EVENTS = {"motion", "contact", "activity", "signal", "vibration", "remote_press", "smoke", "co", "water"}
INACTIVE_EVENTS = {"closed", "idle", "off", "clear", "cleared", "inactive", "no_motion"}
LOCATION_HOME_STATE = "home"
LOCATION_UNSAFE_STATES = {"", "unknown", "unavailable", "none", "null"}
LOCATION_RELIABILITY_DEFAULTS = {
    "stale_home_verification_enabled": False,
    "maximum_home_update_age_seconds": 30 * 60,
    "minimum_refresh_interval_seconds": 60 * 60,
    "refresh_response_window_seconds": 60,
    "late_refresh_response_window_seconds": 15 * 60,
    "wifi_departure_hint_enabled": False,
    "wifi_status_entity_id": "",
    "notify_on_stale": False,
    "notify_on_refresh_failure": False,
    "notify_on_recovery": False,
}
LOCATION_REFRESH_RUNTIME_TTL_SECONDS = 30
LOCATION_REFRESH_DEBUG_TTL_SECONDS = 120

BLOCK_REASONS = (
    "feature_disabled",
    "rule_disabled",
    "schedule_disabled",
    "schedule_inactive",
    "alarm_state_not_allowed",
    "alarm_triggered",
    "alarm_pending",
    "sos_active",
    "pending_rule_exists",
    "cooldown_active",
    "already_fired_this_window",
    "zone_not_clear",
    "sensor_not_clear",
    "entity_condition_failed",
    "motion_recently_detected",
    "manual_disarm_block",
    "unknown_source",
    "trigger_not_matched",
    "requires_confirmation",
    "pending_expired",
    "confirmation_not_sent",
    "dependency_suspended",
    "location_profile_disabled",
    "location_safety_ack_required",
    "location_entity_required",
    "location_invalid_entity",
    "location_state_unsafe",
    "location_not_home_before_departure",
    "location_not_away",
    "location_not_everyone_away",
    "location_stale",
    "location_condition_failed",
    "location_episode_active",
    "location_episode_completed",
    "location_alarm_not_disarmed",
    "location_household_home",
    "location_household_unknown",
    "location_superseded",
    "household_guard_exempt_ack_required",
    "wifi_only_ack_required",
    "wifi_arming_requires_device_owner",
    "location_wifi_not_departed",
    "location_trigger_wifi_only",
    "location_profile_revision_conflict",
    "awaiting_household_refresh",
    "location_fix_unconfirmed",
)


def _datetime_is_naive(value: datetime) -> bool:
    tzinfo = getattr(value, "tzinfo", None)
    return tzinfo is None or tzinfo.utcoffset(value) is None


def _timezone_from_name(value: str | None):
    name = str(value or "").strip()
    if not name:
        return None
    try:
        return ZoneInfo(name)
    except ZoneInfoNotFoundError:
        return None


def _normalize_day_id(value) -> str | None:
    if isinstance(value, int) and 0 <= value <= 6:
        return DAY_IDS[value]
    raw = str(value or "").strip().lower()
    aliases = {
        "monday": "mon",
        "mon": "mon",
        "tuesday": "tue",
        "tue": "tue",
        "wednesday": "wed",
        "wed": "wed",
        "thursday": "thu",
        "thu": "thu",
        "friday": "fri",
        "fri": "fri",
        "saturday": "sat",
        "sat": "sat",
        "sunday": "sun",
        "sun": "sun",
    }
    return aliases.get(raw)


def _normalize_days(value) -> list[str]:
    source = value if isinstance(value, list) else list(DAY_IDS)
    days: list[str] = []
    seen: set[str] = set()
    for item in source:
        day_id = _normalize_day_id(item)
        if day_id and day_id not in seen:
            seen.add(day_id)
            days.append(day_id)
    return days


def _normalize_time_string(value) -> str | None:
    raw = str(value or "").strip()
    if not raw:
        return None
    parsed = parse_time(raw)
    if not parsed:
        return None
    return f"{parsed.hour:02d}:{parsed.minute:02d}"


def _int_range(value, fallback: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(value)
    except (TypeError, ValueError):
        parsed = fallback
    return max(minimum, min(maximum, parsed))


def _seconds_range(value, fallback: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(float(value))
    except (TypeError, ValueError):
        parsed = fallback
    return max(minimum, min(maximum, parsed))


def _float_or_none(value):
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def home_zone_ready(hass) -> bool:
    """Home Assistant has a Home zone with a centre and a radius.

    Departures are measured from it, so arming on departure needs it.
    """
    states = getattr(hass, "states", None)
    obj = states.get("zone.home") if states is not None and hasattr(states, "get") else None
    attrs = getattr(obj, "attributes", {}) or {} if obj is not None else {}
    radius = _float_or_none(attrs.get("radius"))
    return bool(
        obj is not None and radius is not None and radius > 0
        and _float_or_none(attrs.get("latitude")) is not None
        and _float_or_none(attrs.get("longitude")) is not None
    )


def location_arming_newly_enabled(previous: dict | None, updated: dict | None) -> bool:
    """This change turns arming on departure on: the feature switch, a new
    enabled rule, or a rule switched on. Turning things off, editing and
    deleting never count, so nobody is stuck when the Home zone is missing.
    """
    previous = previous if isinstance(previous, dict) else {}
    updated = updated if isinstance(updated, dict) else {}

    def enabled_rules(config: dict) -> set[str]:
        return {
            str(item.get("id") or "")
            for item in config.get("profiles") or []
            if isinstance(item, dict) and item.get("enabled", True) is not False
        }

    if updated.get("enabled") is True and previous.get("enabled") is not True:
        return True
    return bool(enabled_rules(updated) - enabled_rules(previous))


def _distance_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    radius = 6371000.0
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)
    a = math.sin(delta_phi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda / 2) ** 2
    return radius * 2 * math.atan2(math.sqrt(a), math.sqrt(max(0.0, 1 - a)))


def _location_distance_unit(value) -> str:
    unit = str(value or "m").strip().lower()
    return "ft" if unit in {"ft", "feet", "foot"} else "m"


def _location_distance_for_unit(value, unit: str) -> int:
    fallback = 0
    maximum = 16400 if unit == "ft" else 5000
    try:
        parsed = round(float(value))
    except (TypeError, ValueError):
        parsed = fallback
    return max(0, min(maximum, int(parsed)))


def _list_of_strings(value) -> list[str]:
    if not isinstance(value, list):
        return []
    result: list[str] = []
    seen: set[str] = set()
    for item in value:
        text = str(item or "").strip()
        if text and text not in seen:
            seen.add(text)
            result.append(text)
    return result


def _exact_rubise_mobile_location_target(hass, storage, capability: dict) -> tuple[str | None, object | None]:
    """Resolve one Personal RUBISE app only through an exact webhook identifier."""
    device_id = str(capability.get("device_id") or "").strip()
    notifications = storage.data.get("notifications", {}) if hasattr(storage, "data") else {}
    devices = notifications.get("devices", {}) if isinstance(notifications, dict) else {}
    device = devices.get(device_id) if isinstance(devices, dict) else None
    if not isinstance(device, dict):
        return None, None
    settings = device.get("settings") if isinstance(device.get("settings"), dict) else {}
    details = device.get("registration_info") if isinstance(device.get("registration_info"), dict) else {}
    webhook_ids = {
        str(value).strip()
        for value in (
            device.get("webhook_id"),
            device.get("mobile_app_webhook_id"),
            settings.get("webhook_id"),
            settings.get("mobile_app_webhook_id"),
            details.get("webhook_id"),
        )
        if str(value or "").strip()
    }
    if not webhook_ids:
        return None, None
    manager = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    mobile_devices = getattr(getattr(manager, "devices", None), "data", {}).get("devices", {})
    matches = [
        record
        for record in mobile_devices.values()
        if isinstance(record, dict)
        and record.get("ha_registration_id") in webhook_ids
        and record.get("status") == "active"
        and record.get("usage_profile") == "personal"
        and str(record.get("profile_id") or "").strip()
    ] if isinstance(mobile_devices, dict) else []
    if len(matches) != 1:
        return None, None
    return str(matches[0]["profile_id"]), manager


def _normalize_location_notification_target(raw, legacy_device_id: str | None = None) -> dict:
    """Normalize the explicit notification route for a departure actor."""
    devices: list[str] = []
    groups: list[str] = []

    def add_device(value) -> None:
        text = str(value or "").strip()
        if text.startswith("device:"):
            text = text.split(":", 1)[1].strip()
        if text and text not in devices:
            devices.append(text)

    def add_group(value) -> None:
        text = str(value or "").strip()
        if text.startswith("group:"):
            text = text.split(":", 1)[1].strip()
        if text and text not in groups:
            groups.append(text)

    source = raw
    if isinstance(source, dict) and isinstance(source.get("target"), dict):
        source = source.get("target")
    if isinstance(source, dict):
        for item in _list_of_strings(source.get("devices")):
            add_device(item)
        for item in _list_of_strings(source.get("groups")):
            add_group(item)
    elif isinstance(source, list):
        for item in _list_of_strings(source):
            if item.startswith("group:"):
                add_group(item)
            else:
                add_device(item)

    if legacy_device_id:
        add_device(legacy_device_id)
    return {"devices": devices, "groups": groups}


def _location_notification_target_has_entries(target: dict | None) -> bool:
    return bool((target or {}).get("devices") or (target or {}).get("groups"))


def _boolean_type_errors(raw: dict | None, *fields: str) -> list[str]:
    source = raw if isinstance(raw, dict) else {}
    return [
        f"{field}_must_be_boolean"
        for field in fields
        if field in source and not isinstance(source.get(field), bool)
    ]


def _stored_bool(
    source: dict | None,
    key: str,
    *,
    missing: bool,
    invalid: bool = False,
) -> bool:
    """Read restored automation booleans without truthy-string coercion."""
    if not isinstance(source, dict) or key not in source:
        return missing
    value = source.get(key)
    return value if isinstance(value, bool) else invalid


def _has_nonrepairable_shape_error(errors: list[str]) -> bool:
    """Return whether normalization would change a malformed field's meaning.

    Disabled records may remain incomplete for later repair, but malformed
    typed/enumerated fields cannot be stored because normalization would erase
    the administrator's actual draft and could later make it operational with
    different semantics.
    """
    strict_codes = {
        "invalid_name",
        "invalid_source_kind",
        "invalid_trigger",
        "invalid_pin_policy",
        "invalid_schedule",
    }
    return any(
        error.endswith("_must_be_boolean") or error in strict_codes
        for error in errors
    )


def _normalize_location_reliability(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    defaults = LOCATION_RELIABILITY_DEFAULTS
    return {
        "stale_home_verification_enabled": _stored_bool(raw, "stale_home_verification_enabled", missing=defaults["stale_home_verification_enabled"], invalid=True),
        "maximum_home_update_age_seconds": _seconds_range(
            raw.get("maximum_home_update_age_seconds"),
            defaults["maximum_home_update_age_seconds"],
            5 * 60,
            24 * 60 * 60,
        ),
        "minimum_refresh_interval_seconds": _seconds_range(
            raw.get("minimum_refresh_interval_seconds"),
            defaults["minimum_refresh_interval_seconds"],
            5 * 60,
            24 * 60 * 60,
        ),
        "refresh_response_window_seconds": _seconds_range(
            raw.get("refresh_response_window_seconds"),
            defaults["refresh_response_window_seconds"],
            30,
            5 * 60,
        ),
        "late_refresh_response_window_seconds": _seconds_range(
            raw.get("late_refresh_response_window_seconds"),
            defaults["late_refresh_response_window_seconds"],
            5 * 60,
            60 * 60,
        ),
        "wifi_departure_hint_enabled": _stored_bool(raw, "wifi_departure_hint_enabled", missing=defaults["wifi_departure_hint_enabled"], invalid=False),
        "wifi_status_entity_id": str(raw.get("wifi_status_entity_id") or "").strip(),
        "notify_on_stale": _stored_bool(raw, "notify_on_stale", missing=defaults["notify_on_stale"], invalid=False),
        "notify_on_refresh_failure": _stored_bool(raw, "notify_on_refresh_failure", missing=defaults["notify_on_refresh_failure"], invalid=False),
        "notify_on_recovery": _stored_bool(raw, "notify_on_recovery", missing=defaults["notify_on_recovery"], invalid=False),
    }


def _normalize_location_entity_id(value) -> str:
    entity_id = str(value or "").strip()
    domain = entity_id.split(".", 1)[0] if "." in entity_id else ""
    if domain not in {"person", "device_tracker"}:
        return ""
    return entity_id


def _location_state_kind(value) -> str:
    state = str(value if value is not None else "").strip().lower()
    if state in LOCATION_UNSAFE_STATES:
        return "unsafe"
    if state == LOCATION_HOME_STATE:
        return "home"
    return "away"


def _is_location_home(value) -> bool:
    return _location_state_kind(value) == "home"


def _is_location_away(value) -> bool:
    return _location_state_kind(value) == "away"


def _normalize_location_condition(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    operator = str(raw.get("operator") or "state_equals").strip().lower()
    if operator not in LOCATION_AWARE_CONDITION_OPERATORS:
        operator = "state_equals"
    return {
        "id": str(raw.get("id") or "").strip() or f"loc_cond_{uuid.uuid4().hex[:8]}",
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "entity_id": str(raw.get("entity_id") or "").strip(),
        "operator": operator,
        "value": str(raw.get("value") if raw.get("value") is not None else "").strip(),
    }


def normalize_location_household_guard(raw: dict | None) -> dict:
    """Household-wide occupancy guard shared by every departure rule.

    Invalid stored flags fail closed (guard on). Unknown members do not block
    unless the administrator explicitly asks for that, so a phone that is
    switched off cannot silently disable departure arming.
    """
    raw = raw if isinstance(raw, dict) else {}
    policy = str(raw.get("unknown_policy") or "ignore").strip().lower()
    if policy not in LOCATION_HOUSEHOLD_UNKNOWN_POLICIES:
        policy = "ignore"
    extra = [
        entity_id
        for entity_id in (
            _normalize_location_entity_id(item) for item in _list_of_strings(raw.get("extra_entities"))
        )
        if entity_id
    ]
    peer = raw.get("peer_refresh") if isinstance(raw.get("peer_refresh"), dict) else {}
    return {
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=True),
        "unknown_policy": policy,
        "extra_entities": extra,
        "peer_refresh": {
            "enabled": _stored_bool(peer, "enabled", missing=True, invalid=True),
            "max_wait_seconds": _int_range(
                peer.get("max_wait_seconds"), 60, 0, LOCATION_PEER_REFRESH_MAX_WAIT_SECONDS
            ),
            "confirm_departing": _stored_bool(peer, "confirm_departing", missing=True, invalid=True),
        },
    }


def _normalize_location_wifi_arming(raw: dict | None) -> dict:
    raw = raw if isinstance(raw, dict) else {}
    mode = str(raw.get("mode") or "wifi_and_location").strip().lower()
    if mode not in LOCATION_WIFI_ARMING_MODES:
        mode = "wifi_and_location"
    return {
        "enabled": _stored_bool(raw, "enabled", missing=False, invalid=False),
        "mode": mode,
        "grace_minutes": _int_range(
            raw.get("grace_minutes"),
            10,
            LOCATION_WIFI_ARMING_MIN_GRACE_MINUTES,
            LOCATION_WIFI_ARMING_MAX_GRACE_MINUTES,
        ),
        "wifi_only_acknowledged": _stored_bool(
            raw, "wifi_only_acknowledged", missing=False, invalid=False
        ),
    }


def _normalize_location_activity_history(raw: dict | None) -> dict:
    raw = raw if isinstance(raw, dict) else {}
    policy = str(raw.get("coordinate_policy") or "global").strip().lower()
    if policy not in {"global", "none", "approximate", "exact"}:
        policy = "global"
    return {
        "record_detailed_updates": _stored_bool(
            raw, "record_detailed_updates", missing=False, invalid=False
        ),
        "coordinate_policy": policy,
    }


def normalize_location_aware_profile(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    profile_id = str(raw.get("id") or "").strip() or f"location_arm_{uuid.uuid4().hex[:8]}"
    name = str(raw.get("name") or "").strip() or f"Phone departure arming {profile_id[-4:]}"
    trigger_policy = str(raw.get("trigger_policy") or "specific_person").strip().lower()
    if trigger_policy not in LOCATION_AWARE_TRIGGER_POLICIES:
        trigger_policy = "specific_person"

    primary_entity = _normalize_location_entity_id(raw.get("primary_entity") or raw.get("entity_id"))
    entities = [_normalize_location_entity_id(entity_id) for entity_id in _list_of_strings(raw.get("entities"))]
    entities = [entity_id for entity_id in entities if entity_id]
    if primary_entity and primary_entity not in entities:
        entities.insert(0, primary_entity)
    if not primary_entity and entities:
        primary_entity = entities[0]

    target_action = str(raw.get("target_action") or raw.get("alarm_action") or "arm_away").strip()
    if target_action not in SMART_ARM_ACTIONS:
        target_action = "arm_away"

    behavior = str(raw.get("behavior") or raw.get("profile_behavior") or "auto_arm").strip().lower()
    if behavior not in LOCATION_AWARE_PROFILE_BEHAVIORS:
        behavior = "auto_arm"

    quick_arm_authentication = str(raw.get("quick_arm_authentication") or "pin_required").strip().lower()
    if quick_arm_authentication not in LOCATION_AWARE_QUICK_ARM_AUTHENTICATION:
        quick_arm_authentication = "pin_required"

    confirmation_targets = _list_of_strings(raw.get("confirmation_targets"))
    confirmation_route = str(raw.get("confirmation_route") or "").strip().lower()
    # Every profile saved before recipients were configurable stored the old
    # default, "initiator_only" with no targets, and nothing acted on it. This
    # moves it to the new default on read; any other stored choice is kept.
    if (
        confirmation_route not in LOCATION_AWARE_CONFIRMATION_ROUTES
        or (confirmation_route == "initiator_only" and not confirmation_targets)
    ):
        confirmation_route = LOCATION_CONFIRMATION_DEFAULT_ROUTE

    blocked_result_route = str(raw.get("blocked_result_route") or "off").strip().lower()
    if blocked_result_route not in LOCATION_AWARE_BLOCKED_RESULT_ROUTES:
        blocked_result_route = "off"

    conditions = raw.get("conditions") if isinstance(raw.get("conditions"), list) else []
    notifications = raw.get("notifications") if isinstance(raw.get("notifications"), dict) else {}
    grace_radius_unit = _location_distance_unit(raw.get("grace_radius_unit"))
    notification_target = _normalize_location_notification_target(
        raw.get("notification_target") if "notification_target" in raw else raw.get("primary_notification_target"),
        raw.get("quick_arm_device_id"),
    )
    quick_arm_device_id = str(raw.get("quick_arm_device_id") or "").strip()
    if not quick_arm_device_id and notification_target.get("devices"):
        quick_arm_device_id = str(notification_target["devices"][0])
    return {
        "id": profile_id,
        "name": name,
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "trigger_policy": trigger_policy,
        "primary_entity": primary_entity,
        "entities": entities,
        "target_action": target_action,
        "behavior": behavior,
        "notification_target": notification_target,
        "quick_arm_device_id": quick_arm_device_id,
        "assigned_user_id": str(raw.get("assigned_user_id") or "").strip(),
        "quick_arm_authentication": quick_arm_authentication,
        "no_pin_acknowledged": _stored_bool(
            raw, "no_pin_acknowledged", missing=False, invalid=False
        ),
        "confirmation_route": confirmation_route,
        "confirmation_targets": confirmation_targets,
        "blocked_result_route": blocked_result_route,
        "fallback_targets": _list_of_strings(raw.get("fallback_targets")),
        "grace_minutes": _int_range(raw.get("grace_minutes"), 5, 0, 60),
        "grace_radius_enabled": _stored_bool(
            raw, "grace_radius_enabled", missing=False, invalid=False
        ),
        "grace_radius_distance": _location_distance_for_unit(raw.get("grace_radius_distance"), grace_radius_unit),
        "grace_radius_unit": grace_radius_unit,
        "manual_disarm_suppression": _stored_bool(
            raw, "manual_disarm_suppression", missing=True, invalid=True
        ),
        "require_recent_update": _stored_bool(
            raw, "require_recent_update", missing=True, invalid=True
        ),
        "recent_update_hours": _int_range(raw.get("recent_update_hours"), 24, 1, 24 * 7),
        # Whether a started countdown waits for a good final fix. It never
        # changes what may start one. Missing means on. Only "off" is ever written, so existing rules and
        # older servers see exactly the data they saw before this setting.
        "require_confirmed_location": _stored_bool(
            raw, "require_confirmed_location", missing=True, invalid=True
        ),
        "location_reliability": _normalize_location_reliability(raw.get("location_reliability")),
        "activity_history": _normalize_location_activity_history(raw.get("activity_history")),
        "conditions": [_normalize_location_condition(item) for item in conditions if isinstance(item, dict)],
        "safety_acknowledged": _stored_bool(
            raw, "safety_acknowledged", missing=False, invalid=False
        ),
        "notifications": {
            "enabled": _stored_bool(
                notifications, "enabled", missing=False, invalid=False
            )
        },
        "owner_device_id": str(raw.get("owner_device_id") or "").strip()[:128],
        "revision": _int_range(raw.get("revision"), 0, 0, 2**31 - 1),
        "household_guard_exempt": _stored_bool(
            raw, "household_guard_exempt", missing=False, invalid=False
        ),
        "household_guard_exempt_acknowledged": _stored_bool(
            raw, "household_guard_exempt_acknowledged", missing=False, invalid=False
        ),
        "wifi_arming": _normalize_location_wifi_arming(raw.get("wifi_arming")),
        "runtime": deepcopy(raw.get("runtime") if isinstance(raw.get("runtime"), dict) else {}),
    }


def inspect_location_aware_profile(raw: dict | None) -> dict:
    profile = normalize_location_aware_profile(raw)
    source_raw = raw if isinstance(raw, dict) else {}
    errors: list[str] = _boolean_type_errors(
        source_raw,
        "enabled",
        "no_pin_acknowledged",
        "grace_radius_enabled",
        "manual_disarm_suppression",
        "require_recent_update",
        "require_confirmed_location",
        "safety_acknowledged",
        "household_guard_exempt",
        "household_guard_exempt_acknowledged",
    )
    errors.extend(_boolean_type_errors(
        source_raw.get("wifi_arming"), "enabled", "wifi_only_acknowledged"
    ))
    notifications_raw = source_raw.get("notifications")
    errors.extend(_boolean_type_errors(notifications_raw, "enabled"))
    errors.extend(_boolean_type_errors(
        source_raw.get("activity_history"), "record_detailed_updates"
    ))
    errors.extend(_boolean_type_errors(
        source_raw.get("location_reliability"),
        "stale_home_verification_enabled",
        "wifi_departure_hint_enabled",
        "notify_on_stale",
        "notify_on_refresh_failure",
        "notify_on_recovery",
    ))
    for condition in source_raw.get("conditions", []) if isinstance(source_raw.get("conditions"), list) else []:
        errors.extend(_boolean_type_errors(condition, "enabled"))
    if "name" in source_raw and not str(source_raw.get("name") or "").strip():
        errors.append("invalid_name")
    if not profile.get("entities"):
        errors.append("location_entity_required")
    if profile.get("trigger_policy") == "specific_person" and not profile.get("primary_entity"):
        errors.append("location_entity_required")
    if profile.get("enabled") and not profile.get("safety_acknowledged"):
        errors.append("location_safety_ack_required")
    if profile.get("target_action") not in SMART_ARM_ACTIONS:
        errors.append("invalid_alarm_action")
    notification_target_required = profile.get("enabled") and profile.get("behavior") in {"auto_arm", "quick_arm_prompt"}
    if notification_target_required and not _location_notification_target_has_entries(profile.get("notification_target")):
        errors.append("notification_target_required")
    if profile.get("enabled") and profile.get("behavior") == "quick_arm_prompt":
        if not _location_notification_target_has_entries(profile.get("notification_target")):
            errors.append("quick_arm_device_required")
        if profile.get("quick_arm_authentication") == "no_pin":
            if not profile.get("assigned_user_id"):
                errors.append("quick_arm_user_required")
            if not profile.get("no_pin_acknowledged"):
                errors.append("quick_arm_no_pin_ack_required")
    if profile.get("household_guard_exempt") and not profile.get("household_guard_exempt_acknowledged"):
        errors.append("household_guard_exempt_ack_required")
    wifi = profile.get("wifi_arming") or {}
    if wifi.get("enabled"):
        if not profile.get("owner_device_id"):
            errors.append("wifi_arming_requires_device_owner")
        if wifi.get("mode") == "wifi_only" and not wifi.get("wifi_only_acknowledged"):
            errors.append("wifi_only_ack_required")
    profile["validation_errors"] = errors
    profile["status"] = "disabled" if not profile.get("enabled", True) else ("invalid" if errors else "ready")
    return profile


def storage_location_aware_profile_from_normalized(profile: dict) -> dict:
    return {
        "id": profile["id"],
        "name": profile.get("name") or "",
        "enabled": bool(profile.get("enabled", True)),
        "trigger_policy": profile.get("trigger_policy") or "specific_person",
        "primary_entity": profile.get("primary_entity") or "",
        "entities": list(profile.get("entities") or []),
        "target_action": profile.get("target_action") or "arm_away",
        "behavior": profile.get("behavior") or "auto_arm",
        "notification_target": deepcopy(profile.get("notification_target") or {"devices": [], "groups": []}),
        "quick_arm_device_id": profile.get("quick_arm_device_id") or "",
        "assigned_user_id": profile.get("assigned_user_id") or "",
        "quick_arm_authentication": profile.get("quick_arm_authentication") or "pin_required",
        "no_pin_acknowledged": bool(profile.get("no_pin_acknowledged", False)),
        "confirmation_route": profile.get("confirmation_route") or LOCATION_CONFIRMATION_DEFAULT_ROUTE,
        "confirmation_targets": list(profile.get("confirmation_targets") or []),
        "blocked_result_route": profile.get("blocked_result_route") or "off",
        "fallback_targets": list(profile.get("fallback_targets") or []),
        "grace_minutes": int(profile.get("grace_minutes") or 0),
        "grace_radius_enabled": bool(profile.get("grace_radius_enabled", False)),
        "grace_radius_distance": int(profile.get("grace_radius_distance") or 0),
        "grace_radius_unit": _location_distance_unit(profile.get("grace_radius_unit")),
        "manual_disarm_suppression": bool(profile.get("manual_disarm_suppression", True)),
        "require_recent_update": bool(profile.get("require_recent_update", True)),
        "recent_update_hours": int(profile.get("recent_update_hours") or 24),
        **({"require_confirmed_location": False} if profile.get("require_confirmed_location") is False else {}),
        "location_reliability": _normalize_location_reliability(profile.get("location_reliability")),
        "activity_history": _normalize_location_activity_history(profile.get("activity_history")),
        "conditions": deepcopy(profile.get("conditions") or []),
        "safety_acknowledged": bool(profile.get("safety_acknowledged", False)),
        "notifications": deepcopy(profile.get("notifications") or {"enabled": False}),
        "owner_device_id": str(profile.get("owner_device_id") or ""),
        "revision": int(profile.get("revision") or 0),
        "household_guard_exempt": bool(profile.get("household_guard_exempt", False)),
        "household_guard_exempt_acknowledged": bool(profile.get("household_guard_exempt_acknowledged", False)),
        "wifi_arming": _normalize_location_wifi_arming(profile.get("wifi_arming")),
        "runtime": deepcopy(profile.get("runtime") or {}),
    }


def location_profile_content(profile: dict | None) -> dict:
    """Comparable user configuration of one profile (no runtime or revision)."""
    return {
        key: value
        for key, value in (profile or {}).items()
        if key not in LOCATION_PROFILE_CONTENT_IGNORED_KEYS
    }


def normalize_location_aware_config(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    profiles = []
    seen: set[str] = set()
    for item in raw.get("profiles", []) if isinstance(raw.get("profiles"), list) else []:
        profile = inspect_location_aware_profile(item)
        if profile["id"] in seen:
            continue
        seen.add(profile["id"])
        profiles.append(storage_location_aware_profile_from_normalized(profile))
    return {
        "enabled": _stored_bool(raw, "enabled", missing=False, invalid=False),
        "profiles": profiles,
        "household_guard": normalize_location_household_guard(raw.get("household_guard")),
    }


def default_smart_arm_schedule() -> dict:
    return {
        "mode": "always",
        "start": "22:00",
        "end": "06:00",
        "days": list(DAY_IDS),
        "timezone": "",
    }


def normalize_smart_arm_schedule(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    mode = str(raw.get("mode") or "always").strip().lower()
    if mode not in SMART_ARM_SCHEDULE_MODES:
        mode = "always"
    schedule = default_smart_arm_schedule()
    schedule.update({
        "mode": mode,
        "start": _normalize_time_string(raw.get("start") or raw.get("start_time")) or schedule["start"],
        "end": _normalize_time_string(raw.get("end") or raw.get("end_time")) or schedule["end"],
        "days": _normalize_days(raw.get("days", raw.get("days_of_week", list(DAY_IDS)))),
        # Smart Arm wall-clock windows inherit Home Assistant's live timezone.
        "timezone": "",
    })
    if not schedule["days"]:
        schedule["days"] = list(DAY_IDS)
    return schedule


def default_smart_arm_conditions() -> dict:
    return {
        "only_when_alarm_states": ["disarmed"],
        "block_when_alarm_triggered": True,
        "block_when_pending": True,
        "block_when_sos_active": True,
        "required_clear_zones": [],
        "required_clear_sensors": [],
        "required_active_entities": [],
        "required_inactive_entities": [],
        "no_motion_sensors": [],
        "no_motion_for_seconds": 0,
        "presence_entities_home": [],
        "presence_entities_away": [],
        "once_per_schedule_window": False,
        "cooldown_seconds": 600,
        "manual_disarm_block_seconds": SMART_ARM_DISARM_BLOCK_SECONDS,
    }


def normalize_smart_arm_conditions(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    defaults = default_smart_arm_conditions()
    states = _list_of_strings(raw.get("only_when_alarm_states"))
    if not states:
        states = defaults["only_when_alarm_states"]
    result = {
        "only_when_alarm_states": states,
        "block_when_alarm_triggered": _stored_bool(raw, "block_when_alarm_triggered", missing=defaults["block_when_alarm_triggered"], invalid=True),
        "block_when_pending": _stored_bool(raw, "block_when_pending", missing=defaults["block_when_pending"], invalid=True),
        "block_when_sos_active": _stored_bool(raw, "block_when_sos_active", missing=defaults["block_when_sos_active"], invalid=True),
        "required_clear_zones": _list_of_strings(raw.get("required_clear_zones")),
        "required_clear_sensors": _list_of_strings(raw.get("required_clear_sensors")),
        "required_active_entities": _list_of_strings(raw.get("required_active_entities")),
        "required_inactive_entities": _list_of_strings(raw.get("required_inactive_entities")),
        "no_motion_sensors": _list_of_strings(raw.get("no_motion_sensors")),
        "presence_entities_home": _list_of_strings(raw.get("presence_entities_home")),
        "presence_entities_away": _list_of_strings(raw.get("presence_entities_away")),
        "once_per_schedule_window": _stored_bool(
            raw, "once_per_schedule_window", missing=False, invalid=False
        ),
        "cooldown_seconds": _int_range(raw.get("cooldown_seconds"), defaults["cooldown_seconds"], 0, 86400),
        "no_motion_for_seconds": _int_range(raw.get("no_motion_for_seconds"), 0, 0, 86400),
        # Replaces block_after_manual_disarm_seconds, which was stored as 0 in
        # every rule but never checked, so that 0 is nobody's choice.
        "manual_disarm_block_seconds": _int_range(
            raw.get("manual_disarm_block_seconds"), defaults["manual_disarm_block_seconds"], 0, 86400
        ),
    }
    # Optional: present only when used, so existing rules keep their shape.
    if _stored_bool(raw, "require_nobody_home", missing=False, invalid=False):
        result["require_nobody_home"] = True
    return result


def normalize_smart_arm_rule(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    rule_id = str(raw.get("id") or "").strip()
    if not rule_id:
        rule_id = f"smart_arm_{uuid.uuid4().hex[:8]}"
    name = str(raw.get("name") or raw.get("label") or "").strip()
    if not name:
        name = f"Smart Arm Trigger {rule_id[-4:]}"

    source_raw = raw.get("source") if isinstance(raw.get("source"), dict) else {}
    source_kind = str(source_raw.get("kind") or raw.get("source_kind") or "sensor").strip().lower()
    if source_kind not in SMART_ARM_SOURCE_KINDS:
        source_kind = "sensor"
    source = {
        "kind": source_kind,
        "id": str(source_raw.get("id") or raw.get("source_id") or "").strip(),
        "entity_id": str(source_raw.get("entity_id") or raw.get("entity_id") or "").strip(),
        "name": str(source_raw.get("name") or raw.get("source_name") or "").strip(),
    }

    trigger_raw = raw.get("trigger") if isinstance(raw.get("trigger"), dict) else {}
    trigger_type = str(trigger_raw.get("type") or raw.get("trigger_type") or "becomes_active").strip().lower()
    if trigger_type not in SMART_ARM_TRIGGER_TYPES:
        trigger_type = "becomes_active"
    trigger = {
        "type": trigger_type,
        "duration_seconds": _int_range(trigger_raw.get("duration_seconds", raw.get("duration_seconds")), 0, 0, 86400),
        "window_seconds": _int_range(trigger_raw.get("window_seconds", raw.get("window_seconds")), 120, 1, 86400),
    }
    if trigger_type == "active_for" and trigger["duration_seconds"] <= 0:
        trigger["duration_seconds"] = 60
    if trigger_type == "inactive_for" and trigger["duration_seconds"] <= 0:
        trigger["duration_seconds"] = 60

    action_raw = raw.get("action") if isinstance(raw.get("action"), dict) else {}
    alarm_action = str(action_raw.get("alarm_action") or raw.get("alarm_action") or "arm_home").strip()
    if not alarm_action:
        alarm_action = "arm_home"
    pin_policy = str(action_raw.get("pin_policy") or "use_alarm_settings").strip()
    if pin_policy not in SMART_ARM_PIN_POLICIES:
        pin_policy = "use_alarm_settings"
    action = {
        "alarm_action": alarm_action,
        "pin_policy": pin_policy,
        "delay_seconds": _int_range(action_raw.get("delay_seconds", raw.get("delay_seconds")), 0, 0, 3600),
        "allow_cancel": _stored_bool(
            action_raw, "allow_cancel", missing=True, invalid=False
        ),
    }

    template = str(raw.get("template") or "custom").strip() or "custom"
    conditions_raw = dict(raw["conditions"]) if isinstance(raw.get("conditions"), dict) else {}
    if template == "manual_sensor":
        # Pressing an arm button is deliberate, even right after a disarm.
        conditions_raw.setdefault("manual_disarm_block_seconds", 0)
    normalized = {
        "id": rule_id,
        "name": name,
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "template": template,
        "source": source,
        "trigger": trigger,
        "action": action,
        "schedule": normalize_smart_arm_schedule(raw.get("schedule")),
        "conditions": normalize_smart_arm_conditions(conditions_raw),
        "run_once": _stored_bool(raw, "run_once", missing=False, invalid=False),
        "completed_at": str(raw.get("completed_at") or "") or None,
        "revision": _int_range(raw.get("revision"), 1, 1, 2**31 - 1),
        "runtime": deepcopy(raw.get("runtime") if isinstance(raw.get("runtime"), dict) else {}),
    }
    if isinstance(raw.get("dependency_suspension"), dict):
        normalized["dependency_suspension"] = raw["dependency_suspension"]
    return normalized


def inspect_smart_arm_rule(raw: dict | None) -> dict:
    rule = normalize_smart_arm_rule(raw)
    source_raw = raw if isinstance(raw, dict) else {}
    errors: list[str] = _boolean_type_errors(source_raw, "enabled", "run_once")
    action_raw = source_raw.get("action") if isinstance(source_raw.get("action"), dict) else {}
    errors.extend(_boolean_type_errors(action_raw, "allow_cancel"))
    conditions_raw = source_raw.get("conditions") if isinstance(source_raw.get("conditions"), dict) else {}
    errors.extend(_boolean_type_errors(
        conditions_raw,
        "block_when_alarm_triggered",
        "block_when_pending",
        "block_when_sos_active",
        "once_per_schedule_window",
        "require_nobody_home",
    ))
    if "name" in source_raw and not str(source_raw.get("name") or "").strip():
        errors.append("invalid_name")
    raw_source = source_raw.get("source") if isinstance(source_raw.get("source"), dict) else {}
    raw_source_kind = str(raw_source.get("kind") or source_raw.get("source_kind") or "sensor").strip().lower()
    if raw_source_kind not in SMART_ARM_SOURCE_KINDS:
        errors.append("invalid_source_kind")
    raw_trigger = source_raw.get("trigger") if isinstance(source_raw.get("trigger"), dict) else {}
    raw_trigger_type = str(raw_trigger.get("type") or source_raw.get("trigger_type") or "becomes_active").strip().lower()
    if raw_trigger_type not in SMART_ARM_TRIGGER_TYPES:
        errors.append("invalid_trigger")
    raw_pin_policy = str(action_raw.get("pin_policy") or "use_alarm_settings").strip()
    if raw_pin_policy not in SMART_ARM_PIN_POLICIES:
        errors.append("invalid_pin_policy")
    raw_schedule = source_raw.get("schedule") if isinstance(source_raw.get("schedule"), dict) else {}
    raw_schedule_mode = str(raw_schedule.get("mode") or "always").strip().lower()
    if raw_schedule_mode not in SMART_ARM_SCHEDULE_MODES:
        errors.append("invalid_schedule")
    if raw_schedule_mode == "scheduled":
        raw_start = raw_schedule.get("start") if "start" in raw_schedule else raw_schedule.get("start_time")
        raw_end = raw_schedule.get("end") if "end" in raw_schedule else raw_schedule.get("end_time")
        if not _normalize_time_string(raw_start) or not _normalize_time_string(raw_end):
            errors.append("invalid_schedule")
    source = rule.get("source", {})
    if not source.get("id") and not source.get("entity_id"):
        errors.append("source_required")
    if rule.get("action", {}).get("alarm_action") not in SMART_ARM_ACTIONS:
        errors.append("invalid_alarm_action")
    if str(rule.get("action", {}).get("alarm_action") or "").strip() == "disarm":
        errors.append("disarm_not_supported")
    if rule.get("trigger", {}).get("type") not in SMART_ARM_TRIGGER_TYPES:
        errors.append("invalid_trigger")
    schedule = rule.get("schedule", {})
    if schedule.get("mode") == "scheduled":
        if not _normalize_time_string(schedule.get("start")) or not _normalize_time_string(schedule.get("end")):
            errors.append("invalid_schedule")
        if not schedule.get("days"):
            errors.append("days_required")
    rule["validation_errors"] = errors
    if not rule.get("enabled", True):
        rule["scheduler_status"] = "completed" if rule.get("completed_at") else "disabled"
    else:
        rule["scheduler_status"] = (
            "suspended" if isinstance(rule.get("dependency_suspension"), dict)
            else "invalid" if errors else "ready"
        )
    return rule


def validate_smart_arm_rule(raw: dict | None) -> dict:
    rule = inspect_smart_arm_rule(raw)
    errors = rule.get("validation_errors") or []
    if errors:
        raise ValueError(errors[0])
    return rule


def storage_smart_arm_rule_from_normalized(rule: dict) -> dict:
    stored = {
        "id": rule["id"],
        "name": rule.get("name") or "",
        "enabled": bool(rule.get("enabled", True)),
        "template": rule.get("template") or "custom",
        "source": deepcopy(rule.get("source", {})),
        "trigger": deepcopy(rule.get("trigger", {})),
        "action": deepcopy(rule.get("action", {})),
        "schedule": deepcopy(rule.get("schedule", {})),
        "conditions": deepcopy(rule.get("conditions", {})),
        "revision": max(1, int(rule.get("revision") or 1)),
        "runtime": deepcopy(rule.get("runtime", {})),
    }
    if rule.get("run_once"):
        stored["run_once"] = True
    if rule.get("completed_at"):
        stored["completed_at"] = rule["completed_at"]
    if isinstance(rule.get("dependency_suspension"), dict):
        stored["dependency_suspension"] = deepcopy(rule["dependency_suspension"])
    return stored


SMART_ARM_RULE_CONTENT_IGNORED_KEYS = frozenset({
    "runtime", "revision", "completed_at", "dependency_suspension",
})


def _carry_rule_suspension(item: dict, current: dict | None) -> None:
    """Keep the server's pause across a save, until its reason is gone.

    Choosing other sensors, or turning the rule off and on again, resumes it.
    """
    item.pop("dependency_suspension", None)
    suspension = (current or {}).get("dependency_suspension")
    if not isinstance(suspension, dict):
        return
    if item.get("enabled", True) and not current.get("enabled", True):
        return
    missing = {str(value) for value in suspension.get("missing_sensor_ids") or []}
    if missing and not missing & _rule_sensor_refs(item):
        return
    suspension = deepcopy(suspension)
    if _rule_sensor_refs(item) != _rule_sensor_refs(current):
        # The person has just reviewed the rule; the old fingerprint would
        # keep it paused after the sensor returns.
        suspension.pop("expected_sensor_fingerprint", None)
    item["dependency_suspension"] = suspension


def _rule_sensor_refs(rule: dict) -> set[str]:
    source = rule.get("source") or {}
    conditions = rule.get("conditions") or {}
    return {
        str(value) for value in (
            source.get("id"), source.get("entity_id"),
            *(conditions.get("required_clear_sensors") or []),
            *(conditions.get("no_motion_sensors") or []),
        ) if value
    }


def smart_arm_rule_content(rule: dict) -> dict:
    """What a person configured, without server-owned bookkeeping."""
    stored = storage_smart_arm_rule_from_normalized(inspect_smart_arm_rule(rule))
    return {key: value for key, value in stored.items() if key not in SMART_ARM_RULE_CONTENT_IGNORED_KEYS}


def normalize_smart_arm_config(raw: dict | None) -> dict:
    raw = deepcopy(raw) if isinstance(raw, dict) else {}
    rules = []
    seen: set[str] = set()
    for item in raw.get("rules", []) if isinstance(raw.get("rules"), list) else []:
        rule = inspect_smart_arm_rule(item)
        if rule["id"] in seen:
            continue
        seen.add(rule["id"])
        rules.append(storage_smart_arm_rule_from_normalized(rule))
    runtime = raw.get("runtime") if isinstance(raw.get("runtime"), dict) else {}
    pending = runtime.get("pending")
    return {
        "enabled": _stored_bool(raw, "enabled", missing=True, invalid=False),
        "rules": rules,
        "runtime": {"pending": deepcopy(pending) if isinstance(pending, dict) else None},
        "location_aware_arming": normalize_location_aware_config(raw.get("location_aware_arming")),
    }


_PROFILE_VOLATILE_KEYS = {"runtime", "revision", "validation_errors", "readiness", "status", "last_result"}


def _profile_fingerprint(profile: dict) -> str:
    inspected = inspect_location_aware_profile(profile)
    return json.dumps(
        {k: v for k, v in inspected.items() if k not in _PROFILE_VOLATILE_KEYS},
        sort_keys=True, default=str,
    )


def validate_smart_arm_config(raw: dict | None, unchanged_profiles: dict | None = None) -> dict:
    """Validate a Smart Arm aggregate.

    ``unchanged_profiles`` maps stored profile ids to their stored form. An
    enabled profile that is byte-for-byte what is already saved is not
    revalidated: it is already inert (it fails closed when evaluated), and it
    must not block saving some other profile or rule.
    """
    if not isinstance(raw, dict):
        raise ValueError("invalid_smart_arm_config")
    if "enabled" in raw and not isinstance(raw.get("enabled"), bool):
        raise ValueError("enabled_must_be_boolean")
    if "rules" in raw and not isinstance(raw.get("rules"), list):
        raise ValueError("rules_must_be_list")
    location_raw = raw.get("location_aware_arming")
    if location_raw is not None and not isinstance(location_raw, dict):
        raise ValueError("invalid_location_aware_config")
    if isinstance(location_raw, dict):
        if "enabled" in location_raw and not isinstance(location_raw.get("enabled"), bool):
            raise ValueError("enabled_must_be_boolean")
        if "profiles" in location_raw and not isinstance(location_raw.get("profiles"), list):
            raise ValueError("profiles_must_be_list")
    normalized = normalize_smart_arm_config(raw)
    seen: set[str] = set()
    for item in raw.get("rules", []) if isinstance(raw.get("rules"), list) else []:
        rule = inspect_smart_arm_rule(item)
        if rule["id"] in seen:
            raise ValueError("duplicate_rule_id")
        seen.add(rule["id"])
        errors = rule.get("validation_errors") or []
        if errors and (
            rule.get("enabled", True) or _has_nonrepairable_shape_error(errors)
        ):
            raise ValueError(errors[0])
    raw_profiles = location_raw.get("profiles", []) if isinstance(location_raw, dict) else []
    for profile in raw_profiles:
        inspected = inspect_location_aware_profile(profile)
        errors = inspected.get("validation_errors") or []
        stored = (unchanged_profiles or {}).get(str(inspected.get("id") or ""))
        if (
            errors
            and stored is not None
            and not _has_nonrepairable_shape_error(errors)
            and _profile_fingerprint(profile) == _profile_fingerprint(stored)
        ):
            continue
        if errors and (
            inspected.get("enabled", True)
            or _has_nonrepairable_shape_error(errors)
        ):
            raise ValueError(errors[0])
    return normalized


def validate_smart_arm_config_update(raw: dict | None, existing: dict | None = None) -> dict:
    """Validate user configuration while retaining server-owned runtime state.

    API projections intentionally include runtime diagnostics so the editor can
    display them. They are not writable configuration, however: a browser may
    hold an older projection while departure evaluation advances. Preserve the
    canonical aggregate runtime and each stable-ID rule/profile runtime instead
    of accepting those echoed client values.
    """
    canonical = normalize_smart_arm_config(existing)
    stored_profiles = {
        str(item.get("id") or ""): item
        for item in (canonical.get("location_aware_arming") or {}).get("profiles", [])
        if isinstance(item, dict) and str(item.get("id") or "")
    }
    normalized = validate_smart_arm_config(raw, unchanged_profiles=stored_profiles)
    normalized["runtime"] = deepcopy(canonical.get("runtime") or {"pending": None})

    canonical_rules = {
        str(item.get("id") or ""): item
        for item in canonical.get("rules", [])
        if isinstance(item, dict) and str(item.get("id") or "")
    }
    raw_rules = {
        str(item.get("id") or ""): item
        for item in (raw or {}).get("rules", []) or []
        if isinstance(item, dict) and str(item.get("id") or "")
    } if isinstance(raw, dict) else {}
    for item in normalized.get("rules", []):
        rule_id = str(item.get("id") or "")
        current = canonical_rules.get(rule_id)
        item["runtime"] = deepcopy((current or {}).get("runtime") or {})
        _carry_rule_suspension(item, current)
        if current is None:
            item["revision"] = 1
            item.pop("completed_at", None)
            continue
        current_revision = int(current.get("revision") or 1)
        # Completion is server-owned; turning a completed rule back on re-arms it.
        if current.get("completed_at") and not item.get("enabled", True):
            item["completed_at"] = current["completed_at"]
        else:
            item.pop("completed_at", None)
        if smart_arm_rule_content(item) == smart_arm_rule_content(current):
            item["revision"] = current_revision
            continue
        sent = (raw_rules.get(rule_id) or {}).get("revision")
        if sent is not None and _int_range(sent, -1, -1, 2**31 - 1) != current_revision:
            raise ValueError("smart_arm_rule_revision_conflict")
        item["revision"] = current_revision + 1
    if isinstance(raw, dict):
        # A stale panel page must not silently drop a rule created elsewhere
        # (for example from the app) after it loaded, and a save that omits
        # rules keeps them. Removal is explicit.
        deleted_rules = set(_list_of_strings(raw.get("deleted_rule_ids")))
        present = {str(item.get("id") or "") for item in normalized.get("rules", [])}
        for rule_id, current in canonical_rules.items():
            if rule_id in present or rule_id in deleted_rules:
                continue
            normalized.setdefault("rules", []).append(deepcopy(current))

    canonical_location = canonical.get("location_aware_arming") or {}
    profile_runtime = {
        str(item.get("id") or ""): deepcopy(item.get("runtime") or {})
        for item in canonical_location.get("profiles", [])
        if isinstance(item, dict) and str(item.get("id") or "")
    }
    canonical_profiles = {
        str(item.get("id") or ""): item
        for item in canonical_location.get("profiles", [])
        if isinstance(item, dict) and str(item.get("id") or "")
    }
    location = normalized.get("location_aware_arming") or {}
    raw_location = (raw or {}).get("location_aware_arming") if isinstance(raw, dict) else None
    raw_profiles = {
        str(item.get("id") or ""): item
        for item in (raw_location or {}).get("profiles", []) or []
        if isinstance(item, dict) and str(item.get("id") or "")
    } if isinstance(raw_location, dict) else {}
    deleted = set(_list_of_strings((raw_location or {}).get("deleted_profile_ids"))) if isinstance(raw_location, dict) else set()
    if isinstance(raw_location, dict) and isinstance(location, dict):
        # A partial update (say, only the household check) must not silently turn
        # the whole feature off or reset the household check: keep what it omits.
        if "enabled" not in raw_location and "enabled" in canonical_location:
            location["enabled"] = bool(canonical_location["enabled"])
        if "household_guard" not in raw_location and canonical_location.get("household_guard"):
            location["household_guard"] = deepcopy(canonical_location["household_guard"])
    for item in location.get("profiles", []):
        profile_id = str(item.get("id") or "")
        current = canonical_profiles.get(profile_id)
        item["runtime"] = profile_runtime.get(profile_id, {})
        # The panel may edit device-owned rules but never creates or moves ownership.
        item["owner_device_id"] = str((current or {}).get("owner_device_id") or "")
        if current is None:
            item["revision"] = 1
            continue
        current_revision = int(current.get("revision") or 0)
        if location_profile_content(item) == location_profile_content(current):
            item["revision"] = current_revision
            continue
        sent = (raw_profiles.get(profile_id) or {}).get("revision")
        if sent is not None and _int_range(sent, -1, -1, 2**31 - 1) != current_revision:
            raise ValueError("location_profile_revision_conflict")
        item["revision"] = current_revision + 1
    if isinstance(location, dict) and isinstance(raw_location, dict):
        # A stale panel page must not silently drop a rule a phone created
        # after the page loaded. Removing one requires an explicit deletion.
        present = {str(item.get("id") or "") for item in location.get("profiles", [])}
        for profile_id, current in canonical_profiles.items():
            if profile_id in present or profile_id in deleted or not current.get("owner_device_id"):
                continue
            location.setdefault("profiles", []).append(deepcopy(current))
    return normalized


SMART_ARM_RULE_OPERATIONS = ("upsert", "delete", "set_enabled", "rearm")


def apply_smart_arm_rule_mutation(existing: dict | None, data: dict) -> tuple[dict, dict]:
    """Change one Smart Arm rule; returns (new config, result).

    Validation goes through ``validate_smart_arm_config_update`` so a rule
    changed here is held to exactly the same rules as a panel save.
    """
    operation = str(data.get("action") or "").strip().lower()
    if operation not in SMART_ARM_RULE_OPERATIONS:
        raise ValueError("invalid_recipe_mutation")
    canonical = normalize_smart_arm_config(existing)
    rules = canonical.get("rules", [])
    record_id = str(data.get("id") or (data.get("record") or {}).get("id") or "").strip()
    if not record_id:
        raise ValueError("recipe_id_required")
    index = next((idx for idx, item in enumerate(rules) if item.get("id") == record_id), -1)
    current = rules[index] if index >= 0 else None
    expected = data.get("expected_revision")
    if expected is not None:
        if current is None:
            raise KeyError("recipe_not_found")
        if _int_range(expected, -1, -1, 2**31 - 1) != int(current.get("revision") or 1):
            raise RuntimeError("smart_arm_rule_revision_conflict")
    candidate_rules = [deepcopy(item) for item in rules]
    deleted: list[str] = []
    if operation == "delete":
        if current is None:
            raise KeyError("recipe_not_found")
        candidate_rules.pop(index)
        deleted.append(record_id)
    elif operation == "upsert":
        record = deepcopy(data.get("record"))
        if not isinstance(record, dict):
            raise ValueError("recipe_record_required")
        record["id"] = record_id
        record.pop("runtime", None)
        if current is None:
            if len(candidate_rules) >= 128:
                raise ValueError("recipe_collection_limit_reached")
            candidate_rules.append(record)
        else:
            record["revision"] = current.get("revision")
            candidate_rules[index] = record
    else:
        if current is None:
            raise KeyError("recipe_not_found")
        record = candidate_rules[index]
        record["revision"] = current.get("revision")
        if operation == "set_enabled":
            if not isinstance(data.get("enabled"), bool):
                raise ValueError("enabled_must_be_boolean")
            record["enabled"] = data["enabled"]
        else:  # rearm
            record["enabled"] = True
    candidate = {**deepcopy(canonical), "rules": candidate_rules, "deleted_rule_ids": deleted}
    candidate.pop("runtime", None)
    updated = validate_smart_arm_config_update(candidate, existing)
    result_rule = next((item for item in updated.get("rules", []) if item.get("id") == record_id), None)
    if operation in {"set_enabled", "rearm"} and result_rule is not None:
        inspected = inspect_smart_arm_rule(result_rule)
        if result_rule.get("enabled") and inspected.get("validation_errors"):
            raise RuntimeError("recipe_not_operational")
    return updated, {"action": operation, "collection": "smart_arm_rules", "id": record_id, "record": result_rule}


def smart_arm_templates() -> list[dict]:
    return [
        {
            "id": "leave_house",
            "name": "Leave the house",
            "description": "Use a final exit, gate, or outside door to request Arm Away.",
            "defaults": {
                "template": "leave_house",
                "trigger": {"type": "opens_then_closes", "window_seconds": 120, "duration_seconds": 0},
                "action": {"alarm_action": "arm_away", "delay_seconds": 30, "pin_policy": "use_alarm_settings", "allow_cancel": True},
                "schedule": {"mode": "always", "start": "06:00", "end": "23:30", "days": list(DAY_IDS), "timezone": ""},
                "conditions": {**default_smart_arm_conditions(), "cooldown_seconds": 600},
            },
        },
        {
            "id": "bedtime",
            "name": "Bedtime arm",
            "description": "Use a bed sensor, bedside button, or bedroom routine sensor at night.",
            "defaults": {
                "template": "bedtime",
                "trigger": {"type": "active_for", "duration_seconds": 60, "window_seconds": 120},
                "action": {"alarm_action": "arm_night", "delay_seconds": 10, "pin_policy": "use_alarm_settings", "allow_cancel": True},
                "schedule": {"mode": "scheduled", "start": "22:00", "end": "06:00", "days": list(DAY_IDS), "timezone": ""},
                "conditions": {**default_smart_arm_conditions(), "once_per_schedule_window": True},
            },
        },
        {
            "id": "manual_sensor",
            "name": "Manual arming sensor",
            "description": "Use a deliberate button, switch, or helper entity.",
            "defaults": {
                "template": "manual_sensor",
                "trigger": {"type": "becomes_active", "duration_seconds": 0, "window_seconds": 120},
                "action": {"alarm_action": "arm_home", "delay_seconds": 10, "pin_policy": "use_alarm_settings", "allow_cancel": True},
                "schedule": {"mode": "always", "start": "22:00", "end": "06:00", "days": list(DAY_IDS), "timezone": ""},
                "conditions": {**default_smart_arm_conditions(), "manual_disarm_block_seconds": 0},
            },
        },
        {
            "id": "area_protection",
            "name": "Area protection",
            "description": "Arm a selected mode when an area becomes closed or inactive.",
            "defaults": {
                "template": "area_protection",
                "trigger": {"type": "closes", "duration_seconds": 0, "window_seconds": 120},
                "action": {"alarm_action": "arm_home", "delay_seconds": 30, "pin_policy": "use_alarm_settings", "allow_cancel": True},
                "schedule": {"mode": "always", "start": "22:00", "end": "06:00", "days": list(DAY_IDS), "timezone": ""},
                "conditions": default_smart_arm_conditions(),
            },
        },
    ]


class SmartArmTriggerManager:
    def __init__(self, hass, storage, alarm_entity):
        self._hass = hass
        self._storage = storage
        self._alarm_entity = alarm_entity
        self._active = False
        self._duration_handles: dict[tuple[str, str], callable] = {}
        # What each running countdown waits for, so a reload can resume it.
        self._duration_waits: dict[tuple[str, str], dict] = {}
        # Last known state of each rule source: {"active": bool, "clears": bool}.
        self._source_states: dict[tuple[str, str], dict] = {}
        self._source_last_real: dict[str, str] = {}
        self._block_logged: dict[str, tuple[str, datetime]] = {}
        # Open "Require confirmation" questions, by rule.
        self._confirmations: dict[str, dict] = {}
        self._location_handles: dict[str, callable] = {}
        self._location_reliability_handles: dict[str, callable] = {}
        self._location_refresh_handles: dict[str, callable] = {}
        self._location_runtime: dict[str, dict] = {}
        self._location_wifi_authority: dict[str, tuple[str, object]] = {}
        self._location_state_unsub = None
        self._source_state_unsub = None
        self._pending_unsub = None
        self._open_markers: dict[str, dict] = {}
        self._recent_evaluations: list[dict] = []
        self._tasks: set[asyncio.Task] = set()
        self._lifecycle_lock = asyncio.Lock()
        self._pending_lock = asyncio.Lock()
        # One household, one departure arm: serializes departure execution so
        # overlapping episodes cannot both pass the alarm-state check.
        self._location_arm_lock = asyncio.Lock()
        self._household_claim: dict | None = None
        self._location_confirm_handles: dict[str, callable] = {}
        self._peer_refresh_sent: dict[str, datetime] = {}
        # One coordinate-free record per configured tracker whose latest away
        # report has not proven a departure. Memory only: a restart drops it,
        # and a dropped hold can never arm.
        self._location_fix_holds: dict[str, dict] = {}
        # Arm now offers, by rule. Kept out of the runtime that status payloads copy.
        self._location_arm_offers: dict[str, dict] = {}
        self._location_fix_hold_handles: dict[str, callable] = {}
        # Set by the integration: owner_device_id -> location_reporting dict.
        self._device_reporting_resolver = None
        self._tearing_down = False

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._tearing_down = False
            try:
                await self._setup_locked()
            except Exception:
                await self._teardown_locked(clear_pending_handle=True)
                raise

    async def _setup_locked(self, *, preserve_location_episodes: bool = False) -> None:
        self._active = True
        self._seed_source_states()
        self._setup_source_state_listener()
        self._setup_location_state_listener()
        self._baseline_location_runtime(preserve_episodes=preserve_location_episodes)
        if preserve_location_episodes:
            self._restore_location_episode_handles()
        self._reschedule_location_reliability_checks()
        await self._restore_pending()

    async def async_reload(self, *, preserve_location_episodes: bool = False) -> None:
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            waits = dict(self._duration_waits)
            await self._teardown_locked(clear_pending_handle=True)
            try:
                await self._setup_locked(preserve_location_episodes=preserve_location_episodes)
                self._resume_duration_waits(waits)
            except Exception:
                await self._teardown_locked(clear_pending_handle=True)
                raise

    async def async_teardown(self, *, clear_pending_handle: bool = True) -> None:
        self._tearing_down = True
        async with self._lifecycle_lock:
            await self._teardown_locked(clear_pending_handle=clear_pending_handle)

    async def _teardown_locked(self, *, clear_pending_handle: bool = True) -> None:
        self._active = False
        for unsub in self._duration_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect remaining handles
                _LOGGER.debug("Smart Arm duration handle teardown failed", exc_info=True)
        self._duration_handles.clear()
        self._duration_waits.clear()
        for unsub in self._location_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect remaining handles
                _LOGGER.debug("Smart Arm location handle teardown failed", exc_info=True)
        self._location_handles.clear()
        for unsub in self._location_reliability_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect remaining handles
                _LOGGER.debug("Smart Arm reliability handle teardown failed", exc_info=True)
        self._location_reliability_handles.clear()
        for unsub in self._location_refresh_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect remaining handles
                _LOGGER.debug("Smart Arm refresh handle teardown failed", exc_info=True)
        self._location_refresh_handles.clear()
        for unsub in self._location_fix_hold_handles.values():
            try:
                unsub()
            except Exception:  # noqa: BLE001 - collect remaining handles
                _LOGGER.debug("Smart Arm location fix handle teardown failed", exc_info=True)
        self._location_fix_hold_handles.clear()
        if self._location_state_unsub:
            try:
                self._location_state_unsub()
            except Exception:  # noqa: BLE001 - continue listener teardown
                _LOGGER.debug("Smart Arm location listener teardown failed", exc_info=True)
            self._location_state_unsub = None
        if self._source_state_unsub:
            try:
                self._source_state_unsub()
            except Exception:  # noqa: BLE001 - continue listener teardown
                _LOGGER.debug("Smart Arm source listener teardown failed", exc_info=True)
            self._source_state_unsub = None
        if clear_pending_handle and self._pending_unsub:
            try:
                self._pending_unsub()
            except Exception:  # noqa: BLE001 - continue pending teardown
                _LOGGER.debug("Smart Arm pending handle teardown failed", exc_info=True)
            self._pending_unsub = None
        await self._cancel_callback_tasks()

    def _recipes(self) -> dict:
        return self._storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})

    def _config(self) -> dict:
        recipes = self._recipes()
        config = recipes.setdefault("smart_arm_triggers", {"enabled": True, "rules": [], "runtime": {"pending": None}})
        normalized = normalize_smart_arm_config(config)
        # Callers hold references to config["runtime"] across awaits; keep that
        # dict alive instead of swapping in a copy on every call.
        live_runtime = config.get("runtime") if isinstance(config.get("runtime"), dict) else None
        config.update(normalized)
        if live_runtime is not None and live_runtime is not config["runtime"]:
            live_runtime.clear()
            live_runtime.update(config["runtime"])
            config["runtime"] = live_runtime
        return config

    def _rules(self) -> list[dict]:
        return [inspect_smart_arm_rule(rule) for rule in self._config().get("rules", [])]

    def _location_config(self) -> dict:
        return self._config().setdefault("location_aware_arming", {"enabled": False, "profiles": []})

    def _location_profiles(self) -> list[dict]:
        return [inspect_location_aware_profile(profile) for profile in self._location_config().get("profiles", [])]

    def _get_location_profile(self, profile_id: str | None) -> dict | None:
        for profile in self._location_profiles():
            if profile.get("id") == str(profile_id or ""):
                return profile
        return None

    def _presence_state_object(self, entity_id: str):
        states = getattr(self._hass, "states", None)
        if not states or not hasattr(states, "get"):
            return None
        return states.get(entity_id)

    def _presence_state_value(self, entity_id: str) -> str | None:
        obj = self._presence_state_object(entity_id)
        return getattr(obj, "state", None) if obj is not None else None

    def _presence_updated_recently(self, entity_id: str, hours: int) -> bool:
        obj = self._presence_state_object(entity_id)
        if obj is None:
            return False
        changed = getattr(obj, "last_changed", None) or getattr(obj, "last_updated", None)
        if not isinstance(changed, datetime):
            return False
        if _datetime_is_naive(changed):
            changed = dt_util.as_utc(changed)
        return (dt_util.utcnow() - dt_util.as_utc(changed)).total_seconds() <= max(3600, int(hours or 24) * 3600)

    def _state_timestamp_iso(self, obj) -> str | None:
        changed = self._state_timestamp(obj)
        return changed.isoformat(timespec="seconds") if changed else None

    def _state_timestamp(self, obj) -> datetime | None:
        changed = getattr(obj, "last_updated", None) or getattr(obj, "last_changed", None)
        if not isinstance(changed, datetime):
            return None
        if _datetime_is_naive(changed):
            changed = dt_util.as_utc(changed)
        return dt_util.as_utc(changed)

    def _state_age_seconds(self, obj) -> int | None:
        changed = self._state_timestamp(obj)
        if not changed:
            return None
        return max(0, int((dt_util.utcnow() - changed).total_seconds()))

    def _state_updated_after(self, obj, requested_at: str | None, *, tolerance_seconds: int = 0) -> bool:
        changed = self._state_timestamp(obj)
        requested = parse_utc_timestamp(requested_at) if requested_at else None
        if not changed or not requested:
            return False
        if _datetime_is_naive(requested):
            requested = dt_util.as_utc(requested)
        requested = dt_util.as_utc(requested)
        tolerance = max(0, int(tolerance_seconds))
        if tolerance:
            return changed >= requested - timedelta(seconds=tolerance)
        return changed > requested

    def _refresh_window_elapsed_seconds(self, pending: dict) -> int | None:
        requested = parse_utc_timestamp(pending.get("requested_at")) if pending.get("requested_at") else None
        if not requested:
            return None
        return max(0, int((dt_util.utcnow() - dt_util.as_utc(requested)).total_seconds()))

    def _refresh_response_stage(self, pending: dict) -> str:
        if pending.get("timely_missed_at"):
            return "late"
        elapsed = self._refresh_window_elapsed_seconds(pending)
        timely = int(pending.get("response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["refresh_response_window_seconds"])
        return "late" if elapsed is not None and elapsed > timely else "timely"

    def _notification_history_record(self, record_id: str | None) -> dict | None:
        record_id = str(record_id or "").strip()
        if not record_id:
            return None
        notifications = self._storage.data.get("notifications") if isinstance(self._storage.data, dict) else {}
        history = (notifications or {}).get("history") if isinstance(notifications, dict) else {}
        for record in reversed((history or {}).get("records") or []):
            if isinstance(record, dict) and record.get("id") == record_id:
                return record
        return None

    def _location_refresh_command_feedback(self, pending: dict) -> dict:
        """Return command-level feedback without treating it as tracker freshness."""
        sources: list[str] = []
        trigger_after = str(pending.get("last_update_trigger_after") or "").strip()
        if pending.get("last_update_trigger_changed_at"):
            sources.append("last_update_trigger")
        receipt_state = None
        receipt_match_type = None
        receipt_confirmed_at = None
        receipt_record = self._notification_history_record(pending.get("notification_history_id"))
        if isinstance(receipt_record, dict):
            receipt_state = str(receipt_record.get("receipt_state") or "").strip()
            receipt_match_type = receipt_record.get("receipt_match_type")
            receipt_confirmed_at = receipt_record.get("receipt_confirmed_at") or receipt_record.get("device_delivered_at")
            if (
                receipt_state in LOCATION_REFRESH_RECEIPT_CONFIRMED_STATES
                or receipt_record.get("device_delivery_status") == "confirmed"
            ):
                sources.append("companion_receipt")
        native_result = None
        manager = getattr(self._hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
        status_reader = getattr(manager, "location_request_status", None)
        if callable(status_reader):
            for command_stage in pending.get("command_stages") or []:
                if not isinstance(command_stage, dict):
                    continue
                native_request_id = command_stage.get("location_request_id")
                if not native_request_id:
                    continue
                try:
                    status = status_reader(str(native_request_id))
                except Exception:  # noqa: BLE001 - diagnostics stay non-authoritative
                    status = None
                if isinstance(status, dict) and isinstance(status.get("result"), dict):
                    native_result = dict(status["result"])
                    sources.append("rubise_mobile_result")
                    break
        seen: set[str] = set()
        sources = [item for item in sources if item and not (item in seen or seen.add(item))]
        acknowledged = bool(sources)
        return {
            "command_acknowledged": acknowledged,
            "command_ack_sources": sources,
            "companion_receipt_state": receipt_state,
            "companion_receipt_match_type": receipt_match_type,
            "companion_receipt_confirmed_at": receipt_confirmed_at,
            "rubise_mobile_result": native_result,
            "last_update_trigger_entity_id": pending.get("last_update_trigger_entity_id"),
            "last_update_trigger_after": trigger_after or None,
            "last_update_trigger_changed_at": pending.get("last_update_trigger_changed_at"),
        }

    def _location_refresh_common_result_fields(self, pending: dict) -> dict:
        feedback = self._location_refresh_command_feedback(pending)
        return {
            "command_stages": list(pending.get("command_stages") or []),
            "phone_acknowledged": bool(feedback.get("command_acknowledged")),
            "last_update_trigger_observed": bool(feedback.get("last_update_trigger_changed_at")),
            "tracker_update_observed": False,
            "accepted_until": pending.get("accepted_until"),
            "ignored_late_update": False,
            **feedback,
        }

    def _location_refresh_accepted_until(self, requested_at: str | None, ttl_seconds: int | None) -> str | None:
        requested = parse_utc_timestamp(requested_at) if requested_at else None
        if not requested:
            return None
        try:
            ttl = int(ttl_seconds or LOCATION_REFRESH_RUNTIME_TTL_SECONDS)
        except (TypeError, ValueError):
            ttl = LOCATION_REFRESH_RUNTIME_TTL_SECONDS
        if _datetime_is_naive(requested):
            requested = dt_util.as_utc(requested)
        return (dt_util.as_utc(requested) + timedelta(seconds=max(1, ttl))).isoformat(timespec="seconds")

    def _append_location_refresh_stage(self, pending: dict, result: dict, *, stage: str, command: str) -> dict:
        stages = list(pending.get("command_stages") or [])
        stages.append({
            "stage": stage,
            "command": command,
            "status": "accepted" if result.get("ok") else "failed",
            "history_id": result.get("history_id"),
            "delivery_id": result.get("delivery_id"),
            "receipt_requested": result.get("receipt_requested"),
            "notify_service": result.get("notify_service"),
            "ttl_seconds": result.get("ttl_seconds"),
            "refresh_mode": result.get("refresh_mode"),
            "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
            "reason": result.get("reason"),
            "transport": result.get("transport"),
            "location_request_id": result.get("location_request_id"),
        })
        pending["command_stages"] = stages
        return pending

    async def _send_location_refresh_stage(
        self,
        profile: dict,
        pending: dict,
        capability: dict,
        *,
        entity_id: str,
        reason: str,
        request_id: str,
        response_window_seconds: int,
        mode: str,
        command: str,
        command_stage: str,
        ttl_seconds: int,
        high_accuracy_action: str | None = None,
    ) -> dict:
        result = None
        if self._rule_absent(profile) or entity_id in self._absent_entities_now():
            # Marked Absent while a request was under way: stop asking.
            result = {
                "ok": False,
                "accepted": False,
                "reason": LOCATION_PAUSED_USER_ABSENT,
                "history_id": None,
                "receipt_requested": False,
                "device_id": capability.get("device_id"),
                "notify_service": capability.get("notify_service"),
                "command": command,
                "command_stage": command_stage,
                "refresh_mode": mode,
                "ttl_seconds": ttl_seconds,
            }
            self._append_location_refresh_stage(pending, result, stage=command_stage, command=command)
            return result
        if command == "request_location_update":
            mobile_profile_id, mobile_manager = _exact_rubise_mobile_location_target(
                self._hass, self._storage, capability
            )
            if mobile_profile_id and mobile_manager is not None:
                native_request_id = f"{request_id}_{command_stage}"
                try:
                    deadline = dt_util.utcnow() + timedelta(
                        seconds=max(1, min(int(ttl_seconds), 900))
                    )
                    await mobile_manager.async_request_location({
                        "request_id": native_request_id,
                        "profile_id": mobile_profile_id,
                        # A longer answer window must not accept an older fix.
                        "freshness_seconds": max(
                            1, min(int(response_window_seconds), int(ttl_seconds), 3600)
                        ),
                        "accuracy_class": "high" if mode == "full_debug" else "balanced",
                        "reason": str(reason or "location_refresh")[:80],
                        "deadline": deadline.isoformat(),
                    })
                    result = {
                        "ok": True,
                        "reason": None,
                        "history_id": None,
                        "delivery_id": native_request_id,
                        "receipt_requested": False,
                        "notify_service": capability.get("notify_service"),
                        "ttl_seconds": ttl_seconds,
                        "refresh_mode": mode,
                        "transport": "rubise_mobile_protocol",
                        "location_request_id": native_request_id,
                    }
                except Exception as err:  # noqa: BLE001 - preserve Companion fallback
                    if str(err) == "mobile_device_unreachable":
                        # The protocol already tried this phone's live socket
                        # and its notify route. Companion would repeat that
                        # call and log a failed notification for an idle phone.
                        result = {
                            "ok": False,
                            "accepted": False,
                            "reason": "location_refresh_request_failed",
                            "phone_unreachable": True,
                            "history_id": None,
                            "receipt_requested": False,
                            "device_id": capability.get("device_id"),
                            "notify_service": capability.get("notify_service"),
                            "command": command,
                            "command_stage": command_stage,
                            "refresh_mode": mode,
                            "ttl_seconds": ttl_seconds,
                            "transport": "rubise_mobile_protocol",
                        }
                    else:
                        _LOGGER.debug(
                            "RUBISE native location refresh failed; retaining Companion fallback",
                            exc_info=True,
                        )
        if result is None:
            result = await _async_request_companion_location_refresh(
                self._hass,
                self._storage,
                profile=profile,
            entity_id=entity_id,
            device_id=capability.get("device_id"),
            notify_service=capability.get("notify_service"),
            device_name=capability.get("device_name"),
            reason=reason,
            request_id=f"{request_id}_{command_stage}",
            response_window_seconds=response_window_seconds,
            mode=mode,
            command=command,
            command_stage=command_stage,
            ttl_seconds=ttl_seconds,
                high_accuracy_action=high_accuracy_action,
            )
        self._append_location_refresh_stage(pending, result, stage=command_stage, command=command)
        return result

    async def _record_location_refresh_response(
        self,
        profile: dict,
        pending: dict,
        observed: dict,
        *,
        coordinate_state=None,
    ) -> dict:
        state_kind = observed.get("state_kind")
        stage = self._refresh_response_stage(pending)
        event_type = (
            "location_refresh_tracker_response_late"
            if stage == "late"
            else "location_refresh_tracker_response_timely"
        )
        status = "late_tracker_response" if stage == "late" else "timely_tracker_response"
        result = {
            "home": "fresh_home",
            "away": "fresh_away",
            "unsafe": "fresh_unavailable",
        }.get(str(state_kind or ""), "fresh_unknown")
        observed = {
            **observed,
            "status": status,
            "refresh_stage": stage,
            "result": result,
            "tracker_update_observed": True,
            "elapsed_seconds": self._refresh_window_elapsed_seconds(pending),
            "response_window_seconds": int(pending.get("response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["refresh_response_window_seconds"]),
            "late_window_seconds": int(pending.get("late_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["late_refresh_response_window_seconds"]),
            **self._location_refresh_common_result_fields(pending),
        }
        observed["tracker_update_observed"] = True
        profile_id = str(profile.get("id") or "").strip()
        runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
        runtime["consecutive_misses"] = 0
        runtime["last_result"] = observed
        runtime["pending_request"] = None
        handle = self._location_refresh_handles.pop(profile_id, None)
        if handle:
            try:
                handle()
            except Exception:  # noqa: BLE001 - runtime result remains authoritative
                _LOGGER.debug("Smart Arm refresh handle cancellation failed", exc_info=True)
        await self._record_phone_departure_activity(
            profile,
            event_type,
            entity_id=observed.get("entity_id"),
            new_state=observed.get("response_state"),
            outcome="success",
            reason=observed.get("reason"),
            extra=observed,
            coordinate_state=coordinate_state or self._presence_state_object(observed.get("response_entity_id") or observed.get("entity_id") or ""),
        )
        await self._log_location_history(
            profile,
            "location_aware_location_refresh_completed",
            "success",
            observed.get("reason"),
            extra=observed,
        )
        return observed

    async def _record_location_refresh_alarm_pause(self, profile: dict, result: dict) -> bool:
        profile_id = str(profile.get("id") or "").strip()
        runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
        alarm_state = str((result.get("preflight") or {}).get("alarm_state") or self._current_alarm_state())
        notice = runtime.get("alarm_pause_notice") if isinstance(runtime.get("alarm_pause_notice"), dict) else {}
        last = parse_utc_timestamp(notice.get("recorded_at")) if notice.get("recorded_at") else None
        same_state = notice.get("alarm_state") == alarm_state
        if last and same_state and (dt_util.utcnow() - dt_util.as_utc(last)).total_seconds() < 24 * 60 * 60:
            return False
        recorded_at = dt_util.utcnow().isoformat(timespec="seconds")
        runtime["alarm_pause_notice"] = {"alarm_state": alarm_state, "recorded_at": recorded_at}
        pause = {
            **result,
            "status": "paused_alarm_not_disarmed",
            "updated_at": recorded_at,
            "alarm_state": alarm_state,
        }
        runtime["last_result"] = pause
        await self._record_phone_departure_activity(
            profile,
            "location_refresh_paused_alarm_not_disarmed",
            entity_id=(result.get("preflight") or {}).get("entity_id") or profile.get("primary_entity"),
            outcome="skipped",
            reason="location_alarm_not_disarmed",
            extra=pause,
            coordinate_state=None,
        )
        return True

    def _home_zone_status(self) -> dict:
        obj = self._presence_state_object("zone.home")
        attrs = getattr(obj, "attributes", {}) or {} if obj is not None else {}
        radius = _float_or_none(attrs.get("radius"))
        has_center = _float_or_none(attrs.get("latitude")) is not None and _float_or_none(attrs.get("longitude")) is not None
        available = bool(obj is not None and radius is not None and radius > 0 and has_center)
        return {
            "available": available,
            "name": attrs.get("friendly_name") or attrs.get("name") or "Home",
            "radius": radius,
            "has_center": has_center,
            "state": getattr(obj, "state", None) if obj is not None else None,
            "status": "available" if available else "needs_attention",
        }

    def _home_zone_geometry(self) -> dict:
        obj = self._presence_state_object("zone.home")
        attrs = getattr(obj, "attributes", {}) or {} if obj is not None else {}
        lat = _float_or_none(attrs.get("latitude"))
        lon = _float_or_none(attrs.get("longitude"))
        radius = _float_or_none(attrs.get("radius"))
        return {
            "available": bool(obj is not None and lat is not None and lon is not None and radius is not None and radius > 0),
            "latitude": lat,
            "longitude": lon,
            "radius": radius,
        }

    def _presence_coordinates(self, entity_id: str) -> dict:
        obj = self._presence_state_object(entity_id)
        attrs = getattr(obj, "attributes", {}) or {} if obj is not None else {}
        lat = _float_or_none(attrs.get("latitude"))
        lon = _float_or_none(attrs.get("longitude"))
        return {
            "available": bool(obj is not None and lat is not None and lon is not None),
            "latitude": lat,
            "longitude": lon,
        }

    def _profile_grace_radius_meters(self, profile: dict) -> float:
        if not profile.get("grace_radius_enabled"):
            return 0.0
        distance = _float_or_none(profile.get("grace_radius_distance")) or 0.0
        if distance <= 0:
            return 0.0
        return distance * 0.3048 if _location_distance_unit(profile.get("grace_radius_unit")) == "ft" else distance

    def _location_grace_radius_check(self, profile: dict, entity_id: str | None) -> dict:
        extra_meters = self._profile_grace_radius_meters(profile)
        if extra_meters <= 0:
            return {"ok": True, "diagnostic_only": True}
        # The optional radius is a display margin for the setup map only. Home
        # Assistant's entity state remains the sole departure authority.
        result = {
            "ok": True,
            "diagnostic_only": True,
            "reason": "diagnostic_map_margin_only",
            "entity_id": entity_id,
            "display_margin_meters": round(extra_meters),
        }
        if not entity_id:
            return result
        home = self._home_zone_geometry()
        if not home.get("available"):
            return result
        coords = self._presence_coordinates(entity_id)
        if not coords.get("available"):
            return result
        distance = _distance_meters(
            float(home["latitude"]),
            float(home["longitude"]),
            float(coords["latitude"]),
            float(coords["longitude"]),
        )
        home_radius = float(home["radius"])
        limit = home_radius + extra_meters
        result.update({
            "distance_meters": round(distance),
            "home_radius_meters": round(home_radius),
            "display_margin_meters": round(extra_meters),
            "limit_meters": round(limit),
            "visually_within_display_margin": distance <= limit,
        })
        return result

    def _presence_entity_diagnostic(self, entity_id: str, recent_hours: int = 24) -> dict:
        obj = self._presence_state_object(entity_id)
        if obj is None:
            return {
                "entity_id": entity_id,
                "name": entity_id,
                "state": None,
                "state_kind": "missing",
                "exists": False,
                "updated_recently": False,
                "last_updated": None,
                "age_seconds": None,
                "coordinates_available": False,
                "accuracy_available": False,
            }
        attrs = getattr(obj, "attributes", {}) or {}
        lat = _float_or_none(attrs.get("latitude"))
        lon = _float_or_none(attrs.get("longitude"))
        accuracy = _float_or_none(attrs.get("gps_accuracy") if attrs.get("gps_accuracy") is not None else attrs.get("accuracy"))
        return {
            "entity_id": entity_id,
            "name": attrs.get("friendly_name") or attrs.get("name") or entity_id,
            "domain": entity_id.split(".", 1)[0] if "." in entity_id else "",
            "state": getattr(obj, "state", None),
            "state_kind": _location_state_kind(getattr(obj, "state", None)),
            "exists": True,
            "updated_recently": self._presence_updated_recently(entity_id, recent_hours),
            "last_updated": self._state_timestamp_iso(obj),
            "age_seconds": self._state_age_seconds(obj),
            "coordinates_available": lat is not None and lon is not None,
            "accuracy_available": accuracy is not None,
        }

    def _setup_location_state_listener(self) -> None:
        if self._location_state_unsub:
            return
        bus = getattr(self._hass, "bus", None)
        if not bus or not hasattr(bus, "async_listen"):
            return
        self._location_state_unsub = bus.async_listen("state_changed", self._handle_location_state_event)

    @ha_callback
    def _handle_location_state_event(self, event) -> None:
        data = getattr(event, "data", {}) or {}
        entity_id = str(data.get("entity_id") or "").strip()
        old_state_obj = data.get("old_state")
        new_state_obj = data.get("new_state")
        old_state = getattr(old_state_obj, "state", None)
        new_state = getattr(new_state_obj, "state", None)
        alarm_entity_id = str(getattr(self._alarm_entity, "entity_id", "") or "")
        if alarm_entity_id and entity_id == alarm_entity_id:
            self._schedule_callback_result(self._handle_location_alarm_state_change(old_state, new_state))
            return
        if not entity_id.startswith(("person.", "device_tracker.")):
            if entity_id in self._location_wifi_hint_entities():
                self._schedule_callback_result(self._handle_location_wifi_hint_state_change(entity_id, old_state, new_state))
            if self._location_refresh_pending_trigger_entity(entity_id):
                self._schedule_callback_result(self._handle_location_refresh_trigger_event(entity_id, old_state_obj, new_state_obj))
            return
        self._schedule_callback_result(self._handle_location_reliability_state_event(entity_id, old_state_obj, new_state_obj))
        self._schedule_callback_result(
            self.async_handle_presence_state_change(entity_id, old_state, new_state, old_state_obj=old_state_obj)
        )

    def _baseline_location_runtime(self, *, preserve_episodes: bool = False) -> None:
        profiles = {profile.get("id"): profile for profile in self._location_profiles()}
        self._location_runtime = {
            profile_id: self._location_runtime.get(profile_id, {})
            for profile_id in profiles
            if profile_id
        }
        self._location_wifi_authority = {
            profile_id: authority for profile_id, authority in self._location_wifi_authority.items()
            if profile_id in self._location_runtime
            and self._location_runtime[profile_id].get("wifi_departed_at") == authority[0]
        }
        configured = {entity_id for profile in profiles.values() for entity_id in profile.get("entities") or []}
        self._location_fix_holds = {
            entity_id: hold for entity_id, hold in self._location_fix_holds.items()
            if preserve_episodes and entity_id in configured
        }
        for profile_id, profile in profiles.items():
            if not profile_id:
                continue
            runtime = self._location_runtime.setdefault(profile_id, {})
            runtime["entity_states"] = {
                entity_id: _location_state_kind(self._presence_state_value(entity_id))
                for entity_id in profile.get("entities", [])
            }
            if not preserve_episodes:
                runtime["episode"] = None
                self._location_arm_offers.pop(profile_id, None)
            elif not self._episode_matches_rule(runtime.get("episode"), profile):
                runtime["episode"] = None
                runtime["last_reset_reason"] = "profile_changed"
            reliability = runtime.setdefault("reliability", {})
            if isinstance(reliability.get("pending_request"), dict):
                reliability["last_result"] = {
                    "status": "interrupted",
                    "reason": "restart_before_location_refresh_completed",
                    "requested_at": reliability.get("pending_request", {}).get("requested_at"),
                    "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
                }
                reliability["pending_request"] = None
            runtime["baseline_at"] = dt_util.utcnow().isoformat(timespec="seconds")

    def _episode_matches_rule(self, episode, profile: dict | None) -> bool:
        """Whether a departure started under the rule as it is now.

        A saved rule counts at once, but its reload waits for the disk. Someone
        who leaves in between starts a departure that the reload must keep.
        """
        digest = episode.get("rule_digest") if isinstance(episode, dict) else None
        return not digest or (profile is not None and digest == self._location_rule_digest(profile))

    def _restore_location_episode_handles(self) -> None:
        """Restore unchanged Phone Departure grace timers after a config reload."""
        if not self._active:
            return
        now = dt_util.utcnow()
        for profile in self._location_profiles():
            profile_id = str(profile.get("id") or "").strip()
            runtime = self._location_runtime.get(profile_id) if profile_id else None
            episode = runtime.get("episode") if isinstance(runtime, dict) else None
            # A household wait has lost its deadline timer too; re-evaluating
            # either re-creates the timer or reaches the decision.
            if (not isinstance(episode, dict) or episode.get("completed")
                    or episode.get("status") not in {"pending", "awaiting_household"}):
                continue
            execute_at = parse_utc_timestamp(episode.get("execute_at"))
            if not execute_at:
                runtime["episode"] = None
                runtime["last_reset_reason"] = "invalid_execute_at_after_reload"
                continue

            @ha_callback
            def _callback(_now: datetime, *, restored_profile_id: str = profile_id) -> None:
                self._location_handles.pop(restored_profile_id, None)
                self._schedule_callback_result(self.async_execute_location_episode(restored_profile_id))

            execute_at = dt_util.as_utc(execute_at)
            if execute_at <= now:
                self._schedule_callback_result(self.async_execute_location_episode(profile_id))
            else:
                self._location_handles[profile_id] = async_track_point_in_time(
                    self._hass,
                    _callback,
                    execute_at,
                )
        for entity_id in tuple(self._location_fix_holds):
            self._schedule_location_fix_check(entity_id)

    def _hidden_app_entities(self) -> set[str]:
        """Entities of non-active RUBISE app registrations not already in use."""
        try:
            from .mobile_ha_registrations import hidden_app_entities

            hidden, _ = hidden_app_entities(self._hass, getattr(self._storage, "data", {}))
        except Exception:  # noqa: BLE001 - never hide anything on failure
            return set()
        return hidden

    def _presence_entities(self) -> list[dict]:
        states = getattr(self._hass, "states", None)
        if not states or not hasattr(states, "async_all"):
            return []
        hidden = self._hidden_app_entities()
        result: list[dict] = []
        for domain in ("person", "device_tracker"):
            try:
                candidates = states.async_all(domain)
            except Exception:
                _LOGGER.debug(
                    "SmartArmTriggerManager could not enumerate %s presence entities",
                    domain,
                    exc_info=True,
                )
                candidates = []
            for item in candidates:
                entity_id = getattr(item, "entity_id", "")
                if entity_id in hidden:
                    continue
                attrs = getattr(item, "attributes", {}) or {}
                result.append({
                    "entity_id": entity_id,
                    "name": attrs.get("friendly_name") or attrs.get("name") or entity_id,
                    "domain": domain,
                    "state": getattr(item, "state", ""),
                    "updated_recently": self._presence_updated_recently(entity_id, 24),
                    "last_updated": self._state_timestamp_iso(item),
                    "coordinates_available": _float_or_none(attrs.get("latitude")) is not None and _float_or_none(attrs.get("longitude")) is not None,
                    "accuracy_available": _float_or_none(attrs.get("gps_accuracy") if attrs.get("gps_accuracy") is not None else attrs.get("accuracy")) is not None,
                })
        result.sort(key=lambda row: (0 if row.get("domain") == "person" else 1, str(row.get("name") or row.get("entity_id"))))
        return result

    def _location_runtime_for(self, profile_id: str) -> dict:
        runtime = self._location_runtime.setdefault(profile_id, {})
        runtime.setdefault("entity_states", {})
        runtime.setdefault("episode", None)
        runtime.setdefault("reliability", {})
        return runtime

    def set_device_reporting_resolver(self, resolver) -> None:
        self._device_reporting_resolver = resolver if callable(resolver) else None

    def _device_reporting(self, owner_device_id: str) -> dict | None:
        resolver = self._device_reporting_resolver
        if resolver is None and owner_device_id:
            protocol = getattr(self._hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
            if protocol is not None:
                from .phone_departure_mobile import service_for

                resolver = service_for(protocol).reporting_for_owner
        if not owner_device_id or resolver is None:
            return None
        try:
            reporting = resolver(owner_device_id)
        except Exception:  # noqa: BLE001 - fall back to the profile's own settings
            _LOGGER.debug("Smart Arm could not resolve device location reporting", exc_info=True)
            return None
        return reporting if isinstance(reporting, dict) else None

    def _device_paced_reliability(self, profile: dict) -> dict | None:
        """Stale-Home checks paced by the owning phone's own reporting interval."""
        reporting = self._device_reporting(str(profile.get("owner_device_id") or ""))
        if not reporting or reporting.get("mode") == "off":
            return None
        burst = reporting.get("wifi_burst") if isinstance(reporting.get("wifi_burst"), dict) else {}
        left_at = self._location_runtime_for(str(profile.get("id") or "")).get("wifi_left_at")
        left = parse_utc_timestamp(left_at) if left_at else None
        burst_active = (
            left is not None
            and reporting.get("background_execution", "continuous") != "system_managed"
            and burst.get("enabled") is not False
            and 0 <= (dt_util.utcnow() - dt_util.as_utc(left)).total_seconds()
            <= int(burst.get("duration_minutes") or 10) * 60
        )
        try:
            if burst_active:
                # The phone left home Wi-Fi: expect a departure and ask sooner.
                interval = int(burst.get("interval_minutes") or 1) * 60
            elif reporting.get("mode") == "interval":
                interval = int(reporting.get("interval_minutes") or 0) * 60
            else:
                return None
        except (TypeError, ValueError):
            return None
        if not 60 <= interval <= 3600:
            return None
        runtime = self._location_runtime_for(str(profile.get("id") or "")).setdefault("reliability", {})
        misses = int(runtime.get("consecutive_misses") or 0)
        return {
            "stale_home_verification_enabled": True,
            "maximum_home_update_age_seconds": interval + max(120, interval // 2),
            # One request per interval, doubling while the phone stays silent.
            "minimum_refresh_interval_seconds": min(3600, interval * 2 ** min(misses, 6)),
            "device_paced": True,
            "reporting_interval_seconds": interval,
            "wifi_burst_active": burst_active,
        }

    def _location_reliability_settings(self, profile: dict | None) -> dict:
        settings = _normalize_location_reliability((profile or {}).get("location_reliability"))
        paced = self._device_paced_reliability(profile or {}) if profile else None
        if paced:
            settings.update(paced)
        return settings

    async def async_reload_after_profile_change(self, changed_profile_ids: set[str]) -> None:
        """Reload while keeping unrelated departures, resetting only edited rules."""
        for profile_id in changed_profile_ids:
            runtime = self._location_runtime.get(profile_id)
            episode = runtime.get("episode") if isinstance(runtime, dict) else None
            if (isinstance(episode, dict) and episode.get("rule_digest")
                    and self._episode_matches_rule(episode, self._get_location_profile(profile_id))):
                continue  # Someone left after the edit; the reload restores the timer.
            if isinstance(runtime, dict):
                runtime["episode"] = None
                runtime["last_reset_reason"] = "profile_changed"
            handle = self._location_handles.pop(profile_id, None)
            if handle:
                try:
                    handle()
                except Exception:  # noqa: BLE001 - episode was already cleared
                    _LOGGER.debug("Smart Arm could not cancel an edited profile's grace timer", exc_info=True)
        await self.async_reload(preserve_location_episodes=True)

    def _notification_device_config(self, device_id: str | None) -> dict | None:
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        devices = notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}
        device = devices.get(str(device_id or "").strip())
        return device if isinstance(device, dict) else None

    def _notification_service_name(self, device_id: str | None, device: dict | None = None) -> str:
        device = device if isinstance(device, dict) else self._notification_device_config(device_id)
        if not isinstance(device, dict):
            return ""
        for key in ("service", "notify_service", "service_name"):
            text = str(device.get(key) or "").strip()
            if text:
                return text.removeprefix("notify.")
        return ""

    def _location_refresh_capability(self, profile: dict, entity_id: str | None = None) -> dict:
        route = self._resolve_location_notification_target(profile)
        if not route.get("ok"):
            return {
                "supported": False,
                "reason": route.get("reason") or "notification_target_unavailable",
                "device_id": None,
                "notify_service": None,
            }
        candidates = []
        for device_id in route.get("device_ids") or []:
            device = self._notification_device_config(device_id)
            service = self._notification_service_name(device_id, device)
            device_type = str((device or {}).get("target_type") or (device or {}).get("type") or "").lower()
            settings = (device or {}).get("settings") if isinstance((device or {}).get("settings"), dict) else {}
            looks_mobile = (
                service.startswith("mobile_app_")
                or str(device_id or "").startswith("mobile_app_")
                or device_type == "mobile_app"
            )
            enabled = notification_target_is_enabled(device)
            runtime = (device or {}).get("runtime") if isinstance((device or {}).get("runtime"), dict) else {}
            platform_override = str(settings.get("platform_override") or "auto").strip().lower()
            detected_platform = str(
                runtime.get("detected_platform")
                or (device or {}).get("detected_platform")
                or (device or {}).get("mobile_app_platform")
                or (device or {}).get("platform")
                or (device or {}).get("os")
                or "unknown"
            ).strip().lower()
            platform = platform_override if platform_override in {"android", "ios"} else detected_platform
            if platform not in {"android", "ios"}:
                platform = "unknown"
            if looks_mobile and service and enabled:
                candidates.append({
                    "device_id": str(device_id),
                    "notify_service": service,
                    "device_name": (device or {}).get("name") or str(device_id),
                    "platform": platform,
                    "ha_device_id": (device or {}).get("ha_device_id") or settings.get("ha_device_id"),
                    "last_update_trigger_entity_id": (
                        (device or {}).get("last_update_trigger_entity_id")
                        or settings.get("last_update_trigger_entity_id")
                    ),
                    "enabled": True,
                })
        if len(candidates) == 1:
            return {
                "supported": True,
                "reason": None,
                "entity_id": entity_id,
                **candidates[0],
                "receipt_confirmation_supported": True,
            }
        if len(candidates) > 1:
            return {
                "supported": False,
                "reason": "multiple_companion_refresh_targets",
                "entity_id": entity_id,
                "candidates": candidates,
            }
        return {
            "supported": False,
            "reason": "no_companion_refresh_target",
            "entity_id": entity_id,
            "device_id": None,
            "notify_service": None,
        }

    @staticmethod
    def _looks_like_companion_update_trigger_entity(entity_id: str | None, state_obj=None) -> bool:
        text = str(entity_id or "").lower().replace(".", "_")
        attrs = getattr(state_obj, "attributes", {}) or {} if state_obj is not None else {}
        friendly = str(attrs.get("friendly_name") or attrs.get("name") or "").lower()
        combined = f"{text} {friendly}".replace("-", " ").replace("_", " ")
        return "last update trigger" in combined or "lastupdatetrigger" in combined

    def _location_refresh_update_trigger_entities(self, profile: dict, pending: dict | None = None, entity_id: str | None = None) -> set[str]:
        """Return safe Companion last-update-trigger sensors for diagnostics."""
        result: set[str] = set()

        def add(value) -> None:
            if isinstance(value, str):
                text = value.strip()
                if text.startswith("sensor."):
                    result.add(text)
            elif isinstance(value, (list, tuple, set)):
                for item in value:
                    add(item)

        settings = self._location_reliability_settings(profile)
        add(settings.get("last_update_trigger_entity_id"))
        add(settings.get("last_update_trigger_entities"))
        add((pending or {}).get("last_update_trigger_entity_id"))
        add((pending or {}).get("last_update_trigger_entities"))

        capability = (pending or {}).get("capability") if isinstance((pending or {}).get("capability"), dict) else None
        if capability is None:
            capability = self._location_refresh_capability(profile, entity_id or (pending or {}).get("entity_id"))
        add((capability or {}).get("last_update_trigger_entity_id"))

        device_ids: set[str] = set()
        for value in ((capability or {}).get("ha_device_id"), (pending or {}).get("ha_device_id")):
            if str(value or "").strip():
                device_ids.add(str(value).strip())

        related = self._location_refresh_related_entities(profile, pending, entity_id)
        try:
            from homeassistant.helpers import entity_registry as er

            entity_reg = er.async_get(self._hass)
            for related_entity in related:
                entry = entity_reg.async_get(related_entity)
                if entry and getattr(entry, "device_id", None):
                    device_ids.add(str(entry.device_id))
            states = getattr(self._hass, "states", None)
            all_states = states.async_all("sensor") if states and hasattr(states, "async_all") else []
            for state_obj in all_states:
                sensor_entity = str(getattr(state_obj, "entity_id", "") or "")
                if not self._looks_like_companion_update_trigger_entity(sensor_entity, state_obj):
                    continue
                entry = entity_reg.async_get(sensor_entity)
                if entry and getattr(entry, "device_id", None) and str(entry.device_id) in device_ids:
                    result.add(sensor_entity)
        except Exception:
            _LOGGER.debug(
                "SmartArmTriggerManager could not enumerate Companion update-trigger entities",
                exc_info=True,
            )

        return result

    def _location_reliability_status_for(self, profile: dict) -> dict:
        profile = inspect_location_aware_profile(profile)
        settings = self._location_reliability_settings(profile)
        entity_id = profile.get("primary_entity") or (profile.get("entities") or [""])[0]
        diagnostic = self._presence_entity_diagnostic(entity_id, int(profile.get("recent_update_hours") or 24)) if entity_id else {}
        age_seconds = diagnostic.get("age_seconds")
        state_kind = diagnostic.get("state_kind")
        stale_home = (
            bool(settings.get("stale_home_verification_enabled"))
            and state_kind == "home"
            and age_seconds is not None
            and age_seconds >= int(settings.get("maximum_home_update_age_seconds") or 0)
        )
        capability = self._location_refresh_capability(profile, entity_id)
        runtime = deepcopy(self._location_runtime_for(profile.get("id", "")).get("reliability") or {})
        if not settings.get("stale_home_verification_enabled"):
            status = "disabled"
            reason = "stale_home_verification_disabled"
        elif profile.get("enabled") is False:
            status = "profile_disabled"
            reason = "location_profile_disabled"
        elif not diagnostic.get("exists"):
            status = "entity_missing"
            reason = "needs_presence_entity"
        elif state_kind == "unsafe":
            status = "entity_unavailable"
            reason = "entity_unavailable"
        elif state_kind != "home":
            status = "not_home"
            reason = "not_home"
        elif stale_home and self._current_alarm_state() != "disarmed":
            status = "paused_alarm_not_disarmed"
            reason = "location_alarm_not_disarmed"
        elif stale_home and capability.get("supported"):
            status = "stale_home_refresh_available"
            reason = "stale_home"
        elif stale_home:
            status = "stale_home_no_refresh_target"
            reason = capability.get("reason") or "no_companion_refresh_target"
        else:
            status = "fresh_home"
            reason = "fresh_home"
        return {
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "status": status,
            "reason": reason,
            "settings": settings,
            "entity": diagnostic,
            "stale_home": stale_home,
            "refresh_capability": capability,
            "alarm_state": self._current_alarm_state(),
            "runtime": runtime,
        }

    def location_reliability_status(self, profile_id: str | None = None, payload: dict | None = None) -> dict:
        if isinstance(payload, dict) and payload:
            profiles = [inspect_location_aware_profile(payload)]
        else:
            profiles = self._location_profiles()
            if profile_id:
                profiles = [profile for profile in profiles if profile.get("id") == str(profile_id)]
        results = [self._location_reliability_status_for(profile) for profile in profiles]
        return {
            "profiles": results,
            "profile_count": len(results),
            "enabled_count": len([item for item in results if item.get("status") != "disabled"]),
        }

    def _location_wifi_hint_entities(self) -> set[str]:
        entity_ids: set[str] = set()
        for profile in self._location_profiles():
            settings = self._location_reliability_settings(profile)
            if settings.get("wifi_departure_hint_enabled"):
                entity_id = str(settings.get("wifi_status_entity_id") or "").strip()
                if entity_id:
                    entity_ids.add(entity_id)
        return entity_ids

    def _profile_entities_for_policy(self, profile: dict) -> list[str]:
        entities = list(profile.get("entities") or [])
        if profile.get("trigger_policy") == "specific_person":
            return [profile.get("primary_entity") or (entities[0] if entities else "")]
        return entities

    def _absent_user_ids_now(self) -> frozenset[str]:
        """RUBISE users marked Absent right now. Read live on every check."""
        try:
            return _absent_user_ids(self._storage, dt_util.utcnow())
        except Exception:  # noqa: BLE001 - an unreadable record leaves departure as it was
            _LOGGER.debug("Smart Arm could not read user absences", exc_info=True)
            return frozenset()

    def _absent_entities_now(self) -> frozenset[str]:
        """Presence entities of people marked Absent right now."""
        try:
            return _absent_entities(self._hass, self._storage, dt_util.utcnow())
        except Exception:  # noqa: BLE001 - an unreadable record leaves departure as it was
            _LOGGER.debug("Smart Arm could not resolve absent people's entities", exc_info=True)
            return frozenset()

    def _rule_absent(
        self,
        profile: dict | None,
        *,
        absent_ids: frozenset[str] | None = None,
        absent_entities: frozenset[str] | None = None,
    ) -> bool:
        """Whether this departure rule is paused because its person is Absent.

        It is when the rule is assigned to an absent user, when its owning
        phone is, or when every person it watches is absent.
        """
        if not isinstance(profile, dict):
            return False
        absent = self._absent_user_ids_now() if absent_ids is None else absent_ids
        if not absent:
            return False
        if str(profile.get("assigned_user_id") or "") in absent:
            return True
        owner_id = str(profile.get("owner_device_id") or "")
        if owner_id:
            devices = ((getattr(self._storage, "data", {}) or {}).get("mobile_app") or {}).get("devices") or {}
            record = devices.get(owner_id) if isinstance(devices, dict) else None
            if isinstance(record, dict) and str(record.get("assigned_user_id") or "") in absent:
                return True
        entities = [entity_id for entity_id in self._profile_entities_for_policy(profile) if entity_id]
        if not entities:
            return False
        away_people = self._absent_entities_now() if absent_entities is None else absent_entities
        return all(entity_id in away_people for entity_id in entities)

    async def _pause_for_absence(self, profile: dict) -> dict | None:
        """Stop a paused rule: end its departure and say why. None when not paused."""
        if not self._rule_absent(profile):
            return None
        result = {"ok": False, "would_arm": False, "reason": LOCATION_PAUSED_USER_ABSENT}
        self._location_arm_offers.pop(profile.get("id"), None)
        episode = self._location_runtime_for(profile["id"]).get("episode")
        if isinstance(episode, dict) and not episode.get("completed"):
            await self._reset_location_episode(profile, reason=LOCATION_PAUSED_USER_ABSENT)
        self._remember_location_evaluation(profile, result)
        return result

    def _present_policy_entities(self, profile: dict, absent_entities: frozenset[str] | None = None) -> list[str]:
        """The rule's watched entities, leaving out people who are Absent."""
        away_people = self._absent_entities_now() if absent_entities is None else absent_entities
        return [entity_id for entity_id in self._profile_entities_for_policy(profile) if entity_id not in away_people]

    def _all_profile_entities_away(self, profile: dict) -> bool:
        entities = self._present_policy_entities(profile)
        if not entities or any(not entity_id for entity_id in entities):
            return False
        return all(_is_location_away(self._presence_state_value(entity_id)) for entity_id in entities)

    def _location_conditions_allow(self, profile: dict) -> dict:
        for condition in profile.get("conditions") or []:
            if condition.get("enabled") is False:
                continue
            entity_id = str(condition.get("entity_id") or "").strip()
            if not entity_id:
                return {"ok": False, "reason": "location_condition_failed", "condition_id": condition.get("id")}
            state = self._entity_state(entity_id)
            op = condition.get("operator")
            expected = str(condition.get("value") or "").strip()
            state_text = str(state if state is not None else "").strip()
            state_lc = state_text.lower()
            try:
                if op == "state_equals":
                    matched = state_text == expected
                elif op == "state_not_equals":
                    matched = state_text != expected
                elif op == "state_in":
                    allowed = {part.strip() for part in expected.split(",") if part.strip()}
                    if not allowed:
                        return {"ok": False, "reason": "location_condition_failed", "condition_id": condition.get("id")}
                    matched = state_text in allowed
                elif op == "numeric_above":
                    matched = float(state_text) > float(expected)
                elif op == "numeric_below":
                    matched = float(state_text) < float(expected)
                elif op == "is_unknown":
                    matched = state_lc == "unknown"
                elif op == "is_unavailable":
                    matched = state_lc == "unavailable"
                else:
                    return {"ok": False, "reason": "location_condition_failed", "condition_id": condition.get("id")}
            except (TypeError, ValueError):
                return {"ok": False, "reason": "location_condition_failed", "condition_id": condition.get("id")}
            if matched:
                return {
                    "ok": False,
                    "reason": "location_condition_failed",
                    "condition_id": condition.get("id"),
                    "entity_id": entity_id,
                    "operator": op,
                }
        return {"ok": True}

    def _household_guard_settings(self) -> dict:
        return normalize_location_household_guard(self._location_config().get("household_guard"))

    def _presence_person_states(self) -> list:
        states = getattr(self._hass, "states", None)
        if states is not None and hasattr(states, "async_all"):
            try:
                return list(states.async_all("person"))
            except Exception:  # noqa: BLE001 - guard falls back to direct entities
                _LOGGER.debug("Smart Arm could not enumerate person entities for the household guard", exc_info=True)
                return []
        if isinstance(states, dict):
            return [item for key, item in states.items() if str(key).startswith("person.")]
        return []

    @staticmethod
    def _person_tracker_ids(person_state) -> set[str]:
        attrs = getattr(person_state, "attributes", {}) or {}
        trackers = set()
        for value in (attrs.get("device_trackers"), attrs.get("source")):
            for item in value if isinstance(value, (list, tuple)) else [value]:
                text = str(item or "").strip()
                if text.startswith("device_tracker."):
                    trackers.add(text)
        return trackers

    def _presence_identity(self, entity_id: str, persons: list | None = None) -> frozenset[str]:
        """One individual: a person entity together with that person's trackers."""
        entity_id = str(entity_id or "").strip()
        if not entity_id:
            return frozenset()
        persons = self._presence_person_states() if persons is None else persons
        group = {entity_id}
        for person_state in persons:
            person_id = str(getattr(person_state, "entity_id", "") or "")
            trackers = self._person_tracker_ids(person_state)
            if person_id == entity_id or entity_id in trackers:
                group.add(person_id)
                group.update(trackers)
        group.discard("")
        return frozenset(group)

    def _identity_presence(self, identity: frozenset[str]) -> tuple[str, str]:
        """Return (kind, representative entity). A person entity is authoritative."""
        people = sorted(entity_id for entity_id in identity if entity_id.startswith("person."))
        candidates = people or sorted(identity)
        kinds = [(_location_state_kind(self._presence_state_value(entity_id)), entity_id) for entity_id in candidates]
        for kind, entity_id in kinds:
            if kind == "home":
                return "home", entity_id
        for kind, entity_id in kinds:
            if kind == "away":
                return "away", entity_id
        return "unknown", candidates[0] if candidates else ""

    def _household_entities(self) -> list[str]:
        entities: list[str] = []
        for profile in self._location_profiles():
            if profile.get("enabled") is False:
                continue
            for entity_id in profile.get("entities") or []:
                if entity_id and entity_id not in entities:
                    entities.append(entity_id)
        for entity_id in self._household_guard_settings().get("extra_entities") or []:
            if entity_id not in entities:
                entities.append(entity_id)
        return entities

    def _household_identities(self, persons: list | None = None) -> list[frozenset[str]]:
        """Household members who count now: anyone marked Absent is left out."""
        identities = self._all_household_identities(persons)
        absent = self._absent_entities_now()
        if not absent:
            return identities
        return [identity for identity in identities if not identity & absent]

    def _all_household_identities(self, persons: list | None = None) -> list[frozenset[str]]:
        persons = self._presence_person_states() if persons is None else persons
        identities: list[frozenset[str]] = []
        for entity_id in self._household_entities():
            identity = self._presence_identity(entity_id, persons)
            merged = [item for item in identities if item & identity]
            for item in merged:
                identities.remove(item)
                identity = identity | item
            identities.append(frozenset(identity))
        return identities

    def _departing_entities(self, profile: dict, departing_entity: str | None) -> list[str]:
        if profile.get("trigger_policy") == "everyone_selected":
            return [entity_id for entity_id in profile.get("entities") or [] if entity_id]
        entity_id = departing_entity or profile.get("primary_entity") or ""
        if not entity_id:
            entities = self._profile_entities_for_policy(profile)
            entity_id = entities[0] if entities else ""
        return [entity_id] if entity_id else []

    def _household_guard_check(self, profile: dict, departing_entity: str | None = None) -> dict:
        guard = self._household_guard_settings()
        if not guard.get("enabled") or profile.get("household_guard_exempt"):
            return {"ok": True}
        persons = self._presence_person_states()
        departing: set[str] = set()
        for entity_id in self._departing_entities(profile, departing_entity):
            departing |= self._presence_identity(entity_id, persons)
        for identity in self._household_identities(persons):
            if identity & departing:
                continue
            kind, entity_id = self._identity_presence(identity)
            if kind == "home":
                return {
                    "ok": False,
                    "reason": "location_household_home",
                    "household_entity": entity_id,
                    "household_name": self._presence_entity_diagnostic(entity_id).get("name") or entity_id,
                }
            if kind == "unknown" and guard.get("unknown_policy") == "treat_as_home":
                return {
                    "ok": False,
                    "reason": "location_household_unknown",
                    "household_entity": entity_id,
                    "household_name": self._presence_entity_diagnostic(entity_id).get("name") or entity_id,
                }
        return {"ok": True}

    def nobody_home_check(self) -> dict:
        """Whether every household member is away, for "nobody home" recipes.

        Uses the same people and trackers as Phone Departure's household
        check, and its Unknown policy, but applies even when that check is
        switched off: the recipe asked for it explicitly.
        """
        guard = self._household_guard_settings()
        persons = self._presence_person_states()
        identities = self._all_household_identities(persons)
        if not identities:
            # No Phone Departure household yet: every Home Assistant person.
            identities = [
                frozenset(self._presence_identity(entity_id, persons))
                for entity_id in (str(getattr(item, "entity_id", "") or "") for item in persons)
                if entity_id
            ]
        if not identities:
            return {"ok": False, "reason": "household_unavailable"}
        # People marked Absent are away by definition, wherever their phone is.
        absent = self._absent_entities_now()
        for identity in identities:
            if identity & absent:
                continue
            kind, entity_id = self._identity_presence(identity)
            name = self._presence_entity_diagnostic(entity_id).get("name") or entity_id
            if kind == "home":
                return {"ok": False, "reason": "household_home", "household_entity": entity_id, "household_name": name}
            if kind == "unknown" and guard.get("unknown_policy") == "treat_as_home":
                return {"ok": False, "reason": "household_unknown", "household_entity": entity_id, "household_name": name}
        return {"ok": True}

    def household_status(self) -> dict:
        """Coordinate-free household view for the panel and the app."""
        guard = self._household_guard_settings()
        members = []
        absent = self._absent_entities_now()
        for identity in self._all_household_identities():
            kind, entity_id = self._identity_presence(identity)
            if identity & absent:
                # Listed, but neither home nor unknown: they do not count.
                kind = "absent"
            members.append({
                "entity_id": entity_id,
                "entities": sorted(identity),
                "name": self._presence_entity_diagnostic(entity_id).get("name") or entity_id,
                "state_kind": kind,
            })
        return {"guard": guard, "members": members}

    def _location_prechecks(
        self,
        profile: dict,
        *,
        ignore_enabled: bool = False,
        departing_entity: str | None = None,
        trigger_source: str = "location",
    ) -> dict:
        if not ignore_enabled and not self._config().get("enabled", True):
            return {"ok": False, "reason": "feature_disabled"}
        if not ignore_enabled and not self._location_config().get("enabled", True):
            return {"ok": False, "reason": "feature_disabled"}
        if not ignore_enabled and profile.get("enabled") is False:
            return {"ok": False, "reason": "location_profile_disabled"}
        absent_entities = self._absent_entities_now()
        if self._rule_absent(profile, absent_entities=absent_entities):
            return {"ok": False, "reason": LOCATION_PAUSED_USER_ABSENT}
        owner = self._storage.data.get("mobile_app", {}).get("devices", {}).get(profile.get("owner_device_id"), {})
        if owner.get("departure_evidence_after"):
            boundary = parse_utc_timestamp(owner.get("departure_location_activated_at"))
            if (owner.get("status") != "active" or not boundary
                    or (owner.get("reenrollment") or {}).get("runtime_pending")):
                return {"ok": False, "reason": "location_stale"}
            evidence = [self._state_timestamp(self._presence_state_object(entity_id))
                        for entity_id in self._profile_entities_for_policy(profile)]
            if not evidence or any(value is None or value <= boundary for value in evidence):
                return {"ok": False, "reason": "location_stale"}
        errors = profile.get("validation_errors") or []
        if errors:
            return {"ok": False, "reason": errors[0]}
        if self._current_alarm_state() != "disarmed":
            return {"ok": False, "reason": "location_alarm_not_disarmed", "alarm_state": self._current_alarm_state()}
        # Wi-Fi evidence is its own fresh signal; tracker age does not gate it.
        if profile.get("require_recent_update", True) and trigger_source != "wifi":
            stale = [
                entity_id
                for entity_id in self._present_policy_entities(profile, absent_entities)
                if not self._presence_updated_recently(entity_id, int(profile.get("recent_update_hours") or 24))
            ]
            if stale:
                return {"ok": False, "reason": "location_stale", "entity_id": stale[0]}
        condition_result = self._location_conditions_allow(profile)
        if not condition_result.get("ok"):
            return condition_result
        guard_result = self._household_guard_check(profile, departing_entity)
        if not guard_result.get("ok"):
            return guard_result
        return {"ok": True}

    def _location_profile_readiness(self, profile: dict) -> dict:
        profile = inspect_location_aware_profile(profile)
        home_zone = self._home_zone_status()
        recent_hours = int(profile.get("recent_update_hours") or 24)
        entity_ids = [entity_id for entity_id in self._profile_entities_for_policy(profile) if entity_id]
        entity_diagnostics = [
            self._presence_entity_diagnostic(entity_id, recent_hours)
            for entity_id in entity_ids
        ]
        runtime = self._location_runtime_for(profile.get("id", "")) if profile.get("id") else {}
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        absent_entities = self._absent_entities_now()
        paused_reason = (
            LOCATION_PAUSED_USER_ABSENT
            if self._rule_absent(profile, absent_entities=absent_entities) else None
        )
        blocking: list[str] = []
        warnings: list[str] = []
        reason = "ready"
        status = "ready"

        if not home_zone.get("available"):
            blocking.append("needs_home_zone")
            status = "needs_home_zone"
            reason = "needs_home_zone"
        elif not entity_ids:
            blocking.append("needs_presence_entity")
            status = "needs_presence_entity"
            reason = "needs_presence_entity"
        elif profile.get("validation_errors"):
            blocking.extend(profile.get("validation_errors") or ["invalid_profile"])
            status = "invalid_profile"
            reason = "invalid_profile"
        elif paused_reason and profile.get("enabled") is not False:
            # Its person is marked Absent: nothing to repair, nothing to watch.
            status = "paused"
            reason = paused_reason
        else:
            # People marked Absent do not count, so their phones need no attention.
            present = [item for item in entity_diagnostics if item.get("entity_id") not in absent_entities]
            missing = next((item for item in present if not item.get("exists")), None)
            unsafe = next((item for item in present if item.get("state_kind") in {"missing", "unsafe"}), None)
            stale = next((item for item in present if profile.get("require_recent_update", True) and not item.get("updated_recently")), None)
            if missing:
                blocking.append("needs_presence_entity")
                status = "needs_presence_entity"
                reason = "needs_presence_entity"
            elif unsafe:
                blocking.append("entity_unavailable")
                status = "entity_unavailable"
                reason = "entity_unavailable"
            elif stale:
                blocking.append("presence_stale")
                status = "presence_stale"
                reason = "presence_stale"
            else:
                if profile.get("enabled") is not False and profile.get("behavior") in {"auto_arm", "quick_arm_prompt"}:
                    route_status = self._resolve_location_notification_target(profile)
                    if not route_status.get("ok"):
                        blocking.append(route_status.get("reason") or "notification_target_unavailable")
                        status = "needs_notification_target"
                        reason = route_status.get("reason") or "notification_target_unavailable"
                        return {
                            "profile_id": profile.get("id"),
                            "profile_name": profile.get("name"),
                            "status": status,
                            "reason": reason,
                            "ready": False,
                            "automation_blocking": blocking,
                            "map_warnings": warnings,
                            "home_zone": home_zone,
                            "alarm_state": self._current_alarm_state(),
                            "entities": entity_diagnostics,
                            "runtime": deepcopy(runtime),
                            "reliability": self._location_reliability_status_for(profile),
                        }
                condition_result = self._location_conditions_allow(profile)
                if not condition_result.get("ok"):
                    blocking.append(condition_result.get("reason") or "condition_error")
                    status = "blocked"
                    reason = condition_result.get("reason") or "condition_error"
                elif self._current_alarm_state() != "disarmed":
                    blocking.append("already_armed")
                    status = "already_armed"
                    reason = "already_armed"
                elif episode and episode.get("status") == "pending":
                    status = "grace_active"
                    reason = "grace_active"
                elif episode and episode.get("status") == "suppressed":
                    status = "suppressed"
                    reason = "suppressed"
                elif profile.get("enabled") is False or not self._location_config().get("enabled", True) or not self._config().get("enabled", True):
                    status = "paused"
                    reason = "feature_disabled" if profile.get("enabled") is not False else "location_profile_disabled"
                else:
                    has_home = any(item.get("state_kind") == "home" for item in entity_diagnostics)
                    has_away = any(item.get("state_kind") == "away" for item in entity_diagnostics)
                    status = "waiting_for_departure" if has_home or has_away else "ready"
                    reason = "waiting_for_departure" if has_home else ("already_away_no_episode" if has_away else "ready")

        if any(not item.get("coordinates_available") for item in entity_diagnostics):
            warnings.append("coordinates_unavailable")

        return {
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "status": status,
            "reason": reason,
            "ready": not blocking and status in {"ready", "waiting_for_departure"},
            "automation_blocking": blocking,
            "map_warnings": warnings,
            "home_zone": home_zone,
            "alarm_state": self._current_alarm_state(),
            "entities": entity_diagnostics,
            "runtime": deepcopy(runtime),
            "reliability": self._location_reliability_status_for(profile),
            "paused_reason": paused_reason,
        }

    def location_readiness(self, profile_id: str | None = None, payload: dict | None = None) -> dict:
        if isinstance(payload, dict) and payload:
            profiles = [inspect_location_aware_profile(payload)]
        else:
            profiles = self._location_profiles()
            if profile_id:
                profiles = [profile for profile in profiles if profile.get("id") == str(profile_id)]
        readiness = [self._location_profile_readiness(profile) for profile in profiles]
        enabled_profiles = [profile for profile in profiles if profile.get("enabled") is not False]
        feature_enabled = bool(self._location_config().get("enabled", True)) and bool(self._config().get("enabled", True))
        listener_active = bool(self._active and self._location_state_unsub)
        monitoring = enabled_profiles if feature_enabled and listener_active else []
        active = [
            item for item in readiness
            if item.get("status") != "paused" and not item.get("automation_blocking")
        ]
        ready = [item for item in readiness if item.get("ready") is True]
        needs_attention = [
            item for item in readiness
            if item.get("status") != "paused" and bool(item.get("automation_blocking"))
        ]
        return {
            "home_zone": self._home_zone_status(),
            "enabled": bool(self._location_config().get("enabled", True)),
            "smart_arm_enabled": bool(self._config().get("enabled", True)),
            "profile_count": len(self._location_profiles()),
            # Kept with its historical readiness semantics for older clients.
            # New clients must use monitoring_profile_count for listener state.
            "active_profile_count": len(active),
            "enabled_profile_count": len(enabled_profiles),
            "monitoring_profile_count": len(monitoring),
            "ready_profile_count": len(ready),
            "needs_attention_profile_count": len(needs_attention),
            "listener_active": listener_active,
            "profiles": readiness,
        }

    def _departure_trigger_matches(self, profile: dict, entity_id: str, old_state, new_state) -> dict:
        old_kind = _location_state_kind(old_state)
        new_kind = _location_state_kind(new_state)
        if new_kind == "unsafe":
            return {"ok": False, "reason": "location_state_unsafe"}
        if old_kind != "home":
            return {"ok": False, "reason": "location_not_home_before_departure"}
        if new_kind != "away":
            return {"ok": False, "reason": "location_not_away"}
        entities = self._profile_entities_for_policy(profile)
        if entity_id not in entities:
            return {"ok": False, "reason": "unknown_source"}
        if entity_id in self._absent_entities_now():
            # An Absent person's movements start nothing.
            return {"ok": False, "reason": LOCATION_PAUSED_USER_ABSENT}
        policy = profile.get("trigger_policy") or "specific_person"
        if policy == "specific_person" and entity_id != profile.get("primary_entity"):
            return {"ok": False, "reason": "unknown_source"}
        if policy == "everyone_selected" and not self._all_profile_entities_away(profile):
            return {"ok": False, "reason": "location_not_everyone_away"}
        return {"ok": True}

    async def _record_phone_departure_activity(
        self,
        profile: dict | None,
        event_type: str,
        *,
        episode: dict | None = None,
        entity_id: str | None = None,
        entity_name: str | None = None,
        old_state=None,
        new_state=None,
        outcome: str = "info",
        reason: str | None = None,
        detail_level: str = "summary",
        extra: dict | None = None,
        coordinate_state=None,
    ) -> None:
        if _record_phone_departure_activity is None:
            return
        try:
            if (
                detail_level == "detailed"
                and _should_record_phone_departure_detailed_update is not None
                and not _should_record_phone_departure_detailed_update(self._storage.data, profile, event_type)
            ):
                return
            await _record_phone_departure_activity(
                self._storage,
                event_type=event_type,
                profile=profile,
                episode=episode,
                entity_id=entity_id,
                entity_name=entity_name,
                old_state=old_state,
                new_state=new_state,
                outcome=outcome,
                reason=reason,
                detail_level=detail_level,
                extra=extra,
                coordinate_state=coordinate_state,
            )
        except Exception:
            _LOGGER.debug("SmartArmTriggerManager failed to write phone departure activity history", exc_info=True)

    async def async_handle_presence_state_change(
        self, entity_id: str, old_state, new_state, *, old_state_obj=None,
    ) -> None:
        if not self._active:
            return
        # An Absent person neither starts a departure nor ends anyone else's.
        entity_absent = entity_id in self._absent_entities_now()
        fix_status = "clear"
        if entity_absent:
            self._clear_location_fix_hold(entity_id)
        elif any(entity_id in (profile.get("entities") or []) for profile in self._location_profiles()):
            fix_status = self._assess_departure_fix(entity_id, old_state, new_state, old_state_obj)
        if _is_location_home(new_state) and not _is_location_home(old_state) and not entity_absent:
            for profile in self._location_profiles():
                if entity_id in (profile.get("entities") or []):
                    runtime = self._location_runtime_for(profile["id"])
                    runtime["wifi_returned_at"] = dt_util.utcnow().isoformat()
                    runtime.pop("wifi_departed_at", None)
            await self._cancel_household_episodes_for_return(entity_id)
        await self._resume_household_waiters()
        for profile in self._location_profiles():
            if entity_id not in (profile.get("entities") or []):
                continue
            runtime = self._location_runtime_for(profile["id"])
            runtime.setdefault("entity_states", {})[entity_id] = _location_state_kind(new_state)
            if await self._pause_for_absence(profile) is not None:
                continue  # Paused: its person is marked Absent.
            if entity_absent:
                # Another watched person is Absent: their reports change nothing here.
                self._remember_location_evaluation(
                    profile, {"ok": False, "would_arm": False, "reason": LOCATION_PAUSED_USER_ABSENT, "entity_id": entity_id}
                )
                continue
            event_type = "tracker_state_changed" if old_state != new_state else "tracker_update_observed"
            await self._record_phone_departure_activity(
                profile,
                event_type,
                entity_id=entity_id,
                entity_name=self._presence_entity_diagnostic(entity_id).get("name"),
                old_state=old_state,
                new_state=new_state,
                outcome="info",
                detail_level="summary" if old_state != new_state else "detailed",
                coordinate_state=self._presence_state_object(entity_id),
            )
            if _is_location_home(new_state):
                runtime.pop("wifi_departed_at", None)
                # Coming home ends this departure, and with it any Arm now offer.
                self._location_arm_offers.pop(profile["id"], None)
                await self._reset_location_episode(profile, reason="returned_home")
                continue
            episode = runtime.get("episode")
            if episode and episode.get("completed"):
                self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, "reason": "location_episode_completed"})
                continue
            if episode and episode.get("status") == "pending":
                self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, "reason": "location_episode_active"})
                if episode.get("fix_hold"):
                    # The countdown is over: this report may be the proof it needs.
                    self._schedule_callback_result(self.async_execute_location_episode(profile["id"]))
                continue
            wifi = profile.get("wifi_arming") or {}
            if wifi.get("enabled") and wifi.get("mode") == "wifi_only":
                self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, "reason": "location_trigger_wifi_only"})
                continue
            # A held report is still this phone's departure from home.
            trigger_old_state = "home" if fix_status in {"held", "confirmed"} else old_state
            trigger_result = self._departure_trigger_matches(profile, entity_id, trigger_old_state, new_state)
            if not trigger_result.get("ok"):
                self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, **trigger_result})
                continue
            precheck = self._location_prechecks(profile, departing_entity=entity_id)
            if not precheck.get("ok"):
                self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, **precheck})
                if fix_status == "held":
                    continue  # Every further report would repeat the same record.
                await self._record_phone_departure_activity(
                    profile,
                    "profile_needs_attention",
                    entity_id=entity_id,
                    old_state=old_state,
                    new_state=new_state,
                    outcome="blocked",
                    reason=precheck.get("reason"),
                    extra=precheck,
                    coordinate_state=self._presence_state_object(entity_id),
                )
                continue
            held_entity = entity_id if fix_status == "held" else self._other_held_entity(profile, entity_id)
            # Every rule needs a proven start. The optional wait only decides
            # what happens to a started countdown whose final fix is missing.
            if held_entity:
                await self._note_location_fix_hold(profile, held_entity)
                continue
            await self._start_location_episode(profile, entity_id)

    def _location_fix_report_time(self, entity_id: str, obj, *, follow_source: bool = True) -> datetime | None:
        """When a source last reported, even if the report changed nothing."""
        items = [obj]
        if follow_source and str(entity_id).startswith("person."):
            source = (getattr(obj, "attributes", {}) or {}).get("source")
            if isinstance(source, str) and source.startswith("device_tracker."):
                items.append(self._presence_state_object(source))
        times = []
        for item in items:
            for name in ("last_reported", "last_updated", "last_changed"):
                value = getattr(item, name, None)
                if isinstance(value, datetime):
                    times.append(dt_util.as_utc(value))
                    break
        return max(times, default=None)

    def _departure_fix_reading(self, entity_id: str) -> dict | None:
        """How a report relates to the home zone, without keeping coordinates."""
        obj = self._presence_state_object(entity_id)
        home = self._home_zone_geometry()
        coords = self._presence_coordinates(entity_id)
        if obj is None or not home.get("available") or not coords.get("available"):
            return None
        values = (coords["latitude"], coords["longitude"], home["latitude"], home["longitude"], home["radius"])
        if not all(math.isfinite(float(value)) for value in values):
            return None
        attrs = getattr(obj, "attributes", {}) or {}
        accuracy = _float_or_none(attrs.get("gps_accuracy") if attrs.get("gps_accuracy") is not None
                                  else attrs.get("accuracy"))
        if accuracy is not None and (not math.isfinite(accuracy) or accuracy < 0):
            accuracy = None
        distance = _distance_meters(
            float(home["latitude"]), float(home["longitude"]), float(coords["latitude"]), float(coords["longitude"]),
        )
        radius = float(home["radius"])
        grace = self._departure_grace_meters(entity_id)
        away_boundary = radius + grace
        # Zero is a reported exact fix: real GPS never sends it, a mock location
        # can, and Home Assistant uses it for trackers that state no accuracy.
        if accuracy is None:
            quality = "unmeasured" if distance > away_boundary else "poor"
        elif distance - LOCATION_FIX_ACCURACY_MARGIN * accuracy <= away_boundary:
            quality = "poor"
        else:
            quality = "good"
        # An approximate phone follows the same rule. The label only says why a
        # reading fell short: its large radius hides a nearby departure.
        if quality == "poor" and self._phone_location_is_approximate(entity_id):
            quality = "approximate"
        return {
            "at": self._location_fix_report_time(entity_id, obj) or dt_util.utcnow(),
            # The shortest trip this report implies: from the real zone edge to
            # the nearest point its accuracy circle allows. Grace plays no part.
            "min_trip_meters": max(0.0, distance - radius - (accuracy or 0.0)),
            "quality": quality,
            "inside_grace": grace > 0 and distance <= away_boundary,
            # The mirror of the proof above, always against the real zone.
            "proves_home": (
                accuracy is not None
                and distance + LOCATION_FIX_ACCURACY_MARGIN * accuracy <= radius
            ),
        }

    def _departure_grace_meters(self, entity_id: str) -> int:
        """The grace of the one RUBISE phone behind this source, or 0.

        A source that maps to no phone, or to several, has no single owner
        whose setting could apply, so it keeps the real zone.
        """
        domain_data = getattr(self._hass, "data", {}).get(DOMAIN, {})
        protocol = domain_data.get("mobile_protocol_manager")
        records = getattr(getattr(protocol, "devices", None), "data", None)
        records = records.get("devices") if isinstance(records, dict) else None
        if not isinstance(records, dict) or not records:
            return 0
        sources = {entity_id}
        if entity_id.startswith("person."):
            obj = self._presence_state_object(entity_id)
            source = (getattr(obj, "attributes", {}) or {}).get("source")
            if isinstance(source, str):
                sources.add(source)
        matched = []
        for record in records.values():
            if not isinstance(record, dict) or record.get("status") != "active":
                continue
            try:
                if protocol._dedicated_mobile_tracker(record, domain_data) in sources:
                    matched.append(record)
            except Exception:  # noqa: BLE001 - the real zone still applies
                _LOGGER.debug("Smart Arm could not resolve a phone's tracker", exc_info=True)
        if len(matched) != 1:
            return 0
        value = matched[0].get("departure_grace_meters")
        return value if type(value) is int and 0 <= value <= LOCATION_DEPARTURE_GRACE_MAX_METERS else 0

    def _fix_inside_grace(self, entity_id: str) -> bool:
        reading = self._departure_fix_reading(entity_id)
        return bool(reading and reading["inside_grace"])

    @staticmethod
    def _poor_fix_reason(reading: dict) -> str:
        if reading.get("inside_grace"):
            return "inside_departure_grace"
        return "approximate_location" if reading["quality"] == "approximate" else "poor_accuracy"

    def _phone_location_is_approximate(self, entity_id: str) -> bool:
        """Whether the RUBISE phone behind this source reported approximate location."""
        domain_data = getattr(self._hass, "data", {}).get(DOMAIN, {})
        protocol = domain_data.get("mobile_protocol_manager")
        phones = getattr(getattr(protocol, "_native_delivery_bridge", None), "location_approximate", None)
        if not phones:
            return False
        sources = {entity_id}
        if entity_id.startswith("person."):
            obj = self._presence_state_object(entity_id)
            source = (getattr(obj, "attributes", {}) or {}).get("source")
            if isinstance(source, str):
                sources.add(source)
        records = getattr(protocol.devices, "data", {}).get("devices", {})
        for _profile, device in phones:
            record = records.get(device)
            try:
                if isinstance(record, dict) and protocol._dedicated_mobile_tracker(record, domain_data) in sources:
                    return True
            except Exception:  # noqa: BLE001 - accuracy still applies to this reading
                _LOGGER.debug("Smart Arm could not resolve a phone's tracker", exc_info=True)
        return False

    def _last_home_report(self, entity_id: str, old_state_obj) -> datetime | None:
        """This person's newest report of being home, from any of their trackers."""
        times = []
        if old_state_obj is not None and _is_location_home(getattr(old_state_obj, "state", None)):
            times.append(self._location_fix_report_time(entity_id, old_state_obj, follow_source=False))
        for member in self._presence_identity(entity_id):
            obj = self._presence_state_object(member) if member != entity_id else None
            if obj is not None and _is_location_home(getattr(obj, "state", None)):
                times.append(self._location_fix_report_time(member, obj, follow_source=False))
        return max((value for value in times if value is not None), default=None)

    def _fix_implies_impossible_trip(self, entity_id: str, reading: dict, old_state_obj, hold=None) -> bool:
        trip = reading["min_trip_meters"]
        if trip < LOCATION_FIX_MIN_JUMP_METERS:
            return False
        # The home report seen when the hold opened still counts, so a poor
        # first report cannot hide the jump in the one after it.
        held_home = parse_utc_timestamp((hold or {}).get("last_home_at"))
        reports = [self._last_home_report(entity_id, old_state_obj),
                   dt_util.as_utc(held_home) if held_home else None]
        last_home = max((value for value in reports if value is not None), default=None)
        if last_home is None:
            return False
        if hold and hold.get("expired"):
            # This report is the second one saying away. Only a home report
            # newer than the first can still contradict it, so a phone that
            # reports rarely is never held forever.
            first = parse_utc_timestamp(hold.get("first_fix_at"))
            if first is not None and last_home <= dt_util.as_utc(first):
                return False
        seconds = max(1.0, (reading["at"] - last_home).total_seconds())
        return trip / seconds > LOCATION_FIX_MAX_SPEED_MPS

    def _location_fix_hold_seconds(self, entity_id: str) -> int:
        """Long enough for the phone's next scheduled report to arrive."""
        intervals = []
        for profile in self._location_profiles():
            if entity_id not in (profile.get("entities") or []):
                continue
            reporting = self._device_reporting(str(profile.get("owner_device_id") or ""))
            if reporting and reporting.get("mode") == "interval":
                try:
                    intervals.append(int(reporting.get("interval_minutes") or 15))
                except (TypeError, ValueError):
                    continue
        minutes = max(intervals) if intervals else 15
        return max(
            LOCATION_HOME_WIFI_MIN_HOLD_SECONDS,
            min(LOCATION_HOME_WIFI_MAX_HOLD_SECONDS, minutes * 60 + 120),
        )

    def _open_location_fix_hold(
        self, entity_id: str, at: datetime, last_home: datetime | None, reason: str = "poor_accuracy",
    ) -> dict:
        hold = {
            "id": f"location_fix_hold_{uuid.uuid4().hex[:8]}",
            "entity_id": entity_id,
            "reason": reason,
            "first_fix_at": at.isoformat(timespec="seconds"),
            "candidate_at": None,
            "last_seen_at": at.isoformat(),
            "last_home_at": last_home.isoformat() if last_home else None,
            "expires_at": (at + timedelta(seconds=self._location_fix_hold_seconds(entity_id))).isoformat(
                timespec="seconds"
            ),
            "expired": False,
            "noted_profiles": [],
        }
        self._location_fix_holds[entity_id] = hold
        self._schedule_location_fix_check(entity_id)
        return hold

    def _clear_location_fix_hold(self, entity_id: str) -> None:
        self._location_fix_holds.pop(entity_id, None)
        handle = self._location_fix_hold_handles.pop(entity_id, None)
        if handle:
            try:
                handle()
            except Exception:  # noqa: BLE001 - the callback re-checks the hold
                _LOGGER.debug("Smart Arm could not cancel a location fix check", exc_info=True)

    def _assess_departure_fix(self, entity_id: str, old_state, new_state, old_state_obj=None) -> str:
        """Decide whether this report may count as leaving home.

        Returns "clear" (nothing to add), "held" (not proven yet) or
        "confirmed" (a held departure has just been proven). A poor report is
        never treated as proof of being home.
        """
        hold = self._location_fix_holds.get(entity_id)
        kind = _location_state_kind(new_state)
        if kind == "home":
            self._clear_location_fix_hold(entity_id)
            return "clear"
        if kind != "away":
            return "held" if hold else "clear"
        if hold is None and _location_state_kind(old_state) != "home":
            return "clear"
        reading = self._departure_fix_reading(entity_id)
        if reading is None:
            if hold is None:
                return "clear"  # This source cannot be checked: today's behavior.
            obj = self._presence_state_object(entity_id)
            at = self._location_fix_report_time(entity_id, obj) if obj is not None else None
            if at:
                hold["last_seen_at"] = at.isoformat()
            first = parse_utc_timestamp(hold.get("first_fix_at"))
            if at and first and (at - dt_util.as_utc(first)).total_seconds() >= LOCATION_FIX_CONFIRM_SECONDS:
                self._clear_location_fix_hold(entity_id)
                return "confirmed"
            return "held"
        at = reading["at"]
        if hold is not None:
            hold["last_seen_at"] = at.isoformat()
        if reading["quality"] in {"poor", "approximate"}:
            reason = self._poor_fix_reason(reading)
            if hold is None:
                self._open_location_fix_hold(entity_id, at, self._last_home_report(entity_id, old_state_obj), reason)
            elif hold.get("reason") != "implausible_jump":
                hold["reason"] = reason
            return "held"
        candidate = parse_utc_timestamp(hold.get("candidate_at")) if hold else None
        if candidate is not None:
            if (at - dt_util.as_utc(candidate)).total_seconds() < LOCATION_FIX_CONFIRM_SECONDS:
                return "held"
            self._clear_location_fix_hold(entity_id)
            return "confirmed"
        if self._fix_implies_impossible_trip(entity_id, reading, old_state_obj, hold):
            if hold is None or hold.get("expired"):
                last_home = self._last_home_report(entity_id, old_state_obj)
                self._clear_location_fix_hold(entity_id)
                hold = self._open_location_fix_hold(entity_id, at, last_home)
            hold["reason"] = "implausible_jump"
            hold["candidate_at"] = at.isoformat()
            return "held"
        if reading["quality"] == "unmeasured":
            # It states no precision, so it needs a second report to agree. After
            # a long silence this report is that second one.
            if hold and hold.get("expired") and hold.get("reason") == "unmeasured_accuracy":
                self._clear_location_fix_hold(entity_id)
                return "confirmed"
            if hold is None or hold.get("expired"):
                last_home = self._last_home_report(entity_id, old_state_obj)
                self._clear_location_fix_hold(entity_id)
                hold = self._open_location_fix_hold(entity_id, at, last_home, "unmeasured_accuracy")
            hold["reason"] = "unmeasured_accuracy"
            hold["candidate_at"] = at.isoformat()
            return "held"
        if hold is None:
            return "clear"
        self._clear_location_fix_hold(entity_id)
        return "confirmed"

    def _departure_fix_problem(self, entity_id: str, episode: dict, persons: list) -> str | None:
        """Why this phone's newest evidence cannot complete a departure, if so."""
        reading = self._departure_fix_reading(entity_id)
        if reading is None:
            return None  # No coordinates to judge: today's behavior.
        poor_reason = self._poor_fix_reason(reading)
        identity = self._presence_identity(entity_id, persons)
        refresh = episode.get("peer_refresh") if isinstance(episode.get("peer_refresh"), dict) else {}
        asked = [
            value for value in (
                parse_utc_timestamp(target.get("requested_at"))
                for target in refresh.get("targets") or []
                if target.get("departing") and target.get("entity_id") in identity
                and target.get("status") in {"requested", "unanswered"}
            ) if value is not None
        ]
        if not asked:
            # This phone could not be asked, so its newest report is the evidence.
            return poor_reason if reading["quality"] in {"poor", "approximate"} else None
        # A request accepts a sample this old, but the report that started the
        # countdown can never confirm itself.
        floor = dt_util.as_utc(max(asked)) - timedelta(seconds=LOCATION_FIX_CONFIRM_SECONDS)
        started = parse_utc_timestamp(episode.get("trigger_fix_at"))
        if started is not None:
            floor = max(floor, dt_util.as_utc(started))
        readings = [reading]
        for member in identity:
            if member != entity_id and (other := self._departure_fix_reading(member)) is not None:
                readings.append(other)
        fresh = [item for item in readings if dt_util.as_utc(item["at"]) > floor]
        if any(item["quality"] in {"good", "unmeasured"} for item in fresh):
            return None
        return poor_reason if fresh else "no_fresh_fix"

    @staticmethod
    def _profile_waits_for_location(profile: dict) -> bool:
        return profile.get("require_confirmed_location") is not False

    def _fresh_fix_proves_home(self, profile: dict, trigger_entity: str | None, since) -> bool:
        """A report newer than ``since`` puts a departing phone wholly inside home."""
        since = parse_utc_timestamp(since)
        if since is None:
            return False
        floor = dt_util.as_utc(since)
        for entity_id in self._departing_entities(profile, trigger_entity):
            reading = self._departure_fix_reading(entity_id)
            if reading and reading["proves_home"] and dt_util.as_utc(reading["at"]) > floor:
                return True
        return False

    def _departure_fix_verdict(self, profile: dict, episode: dict) -> dict:
        """Whether the evidence at the end of the countdown proves the departure."""
        if episode.get("trigger_source") == "wifi":
            return {"ok": True}
        if not self._profile_waits_for_location(profile):
            return {"ok": True}
        persons = self._presence_person_states()
        for entity_id in self._departing_entities(profile, episode.get("trigger_entity")):
            problem = self._departure_fix_problem(entity_id, episode, persons)
            if problem:
                return {"ok": False, "reason": "location_fix_unconfirmed", "fix_reason": problem,
                        "entity_id": entity_id}
        return {"ok": True}

    async def _hold_for_departure_fix(self, profile: dict, episode: dict, verdict: dict) -> dict:
        """Wait for a report that proves it. Coming home cancels; nothing here arms."""
        profile_id = profile["id"]
        episode_id = episode.get("id")
        entity_id = verdict.get("entity_id") or episode.get("trigger_entity") or ""
        now = dt_util.utcnow()
        hold = episode.get("fix_hold")
        opening = not isinstance(hold, dict)
        if opening:
            hold = {
                "expires_at": (now + timedelta(seconds=self._location_fix_hold_seconds(entity_id))).isoformat(
                    timespec="seconds"
                ),
                "expired": False,
            }
            episode["fix_hold"] = hold
            # The bounded household wait is over; this hold has its own limit.
            for target in (episode.get("peer_refresh") or {}).get("targets") or []:
                if target.get("status") == "requested":
                    target["status"] = "unanswered"
        changed = opening or hold.get("reason") != verdict.get("fix_reason")
        hold["reason"] = verdict.get("fix_reason")
        expires = parse_utc_timestamp(hold.get("expires_at"))
        expiring = not hold.get("expired") and (expires is None or now >= dt_util.as_utc(expires))
        if expiring:
            hold["expired"] = True
        if hold.get("expired"):
            when = now + timedelta(seconds=LOCATION_FIX_EXPIRED_RECHECK_SECONDS)
        else:
            when = max(now + timedelta(seconds=1), min(
                dt_util.as_utc(expires), now + timedelta(seconds=LOCATION_FIX_RECHECK_SECONDS),
            ))
        episode["status"] = "pending"
        # A config reload restores this as the episode's next evaluation.
        episode["execute_at"] = when.isoformat(timespec="seconds")
        result = {
            "ok": False, "would_arm": False, "reason": "location_fix_unconfirmed",
            "fix_reason": hold["reason"], "retry_at": episode["execute_at"],
        }
        if hold.get("expired"):
            result["hold_expired"] = True
        episode["result"] = result
        # Rechecks repeat for as long as the phone is quiet; recent results must
        # not fill up with the same line.
        if changed or expiring:
            self._remember_location_evaluation(profile, result)
        handle_ref: dict[str, object] = {}

        @ha_callback
        def _recheck(_now: datetime) -> None:
            if self._location_handles.get(profile_id) is handle_ref.get("handle"):
                self._location_handles.pop(profile_id, None)
            current = self._location_runtime_for(profile_id).get("episode")
            if isinstance(current, dict) and current.get("id") == episode_id:
                self._schedule_callback_result(self.async_execute_location_episode(profile_id))

        old = self._location_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - the callback re-checks the episode id
                _LOGGER.debug("Smart Arm could not replace a location fix timer", exc_info=True)
        handle = async_track_point_in_time(self._hass, _recheck, when)
        handle_ref["handle"] = handle
        self._location_handles[profile_id] = handle
        if opening or expiring:
            await self._record_phone_departure_activity(
                profile,
                "arm_request_blocked",
                episode=episode,
                entity_id=entity_id,
                outcome="blocked",
                reason="location_fix_unconfirmed",
                extra=result,
            )
        if opening:
            # Asked outside the episode, so an unanswered retry never extends it,
            # and outside the arm lock, so a slow phone never delays another rule.
            self._schedule_callback_result(self._request_household_refresh(
                profile, {"id": episode_id, "trigger_entity": episode.get("trigger_entity")}, departing=True,
            ))
        if expiring:
            await self._offer_departure_arm(
                profile, entity_id, episode.get("trigger_fix_at") or episode.get("started_at"), episode=episode,
            )
        return result

    async def _offer_departure_arm(
        self, profile: dict, entity_id: str, departed_at, *, episode: dict | None = None,
    ) -> None:
        """Offer Arm now, once per departure, when a hold ends without arming."""
        if profile.get("behavior") not in {"auto_arm", "quick_arm_prompt"}:
            return
        if profile["id"] in self._location_arm_offers:
            return
        if entity_id in self._absent_entities_now() or self._rule_absent(profile):
            return  # No Arm now offer for, or to, someone marked Absent.
        started = parse_utc_timestamp(departed_at)
        if started is None or self._home_report_since(entity_id, started):
            return
        # The owner said this range does not count as having left.
        if self._fix_inside_grace(entity_id):
            return
        if not self._location_profile_still_departed(profile, entity_id).get("ok"):
            return
        if not self._location_prechecks(profile, departing_entity=entity_id).get("ok"):
            return
        quick_arm = profile.get("behavior") == "quick_arm_prompt"
        route = (
            self._resolve_location_quick_arm_target(profile) if quick_arm
            else self._resolve_location_notification_target(profile)
        )
        device_ids = [str(device_id) for device_id in route.get("device_ids") or []]
        if not route.get("ok") or not device_ids:
            return
        now = dt_util.utcnow()
        offer = {
            "id": f"{LOCATION_ARM_OFFER_PREFIX}{uuid.uuid4().hex[:12]}",
            "entity_id": entity_id,
            "departed_at": dt_util.as_utc(started).isoformat(),
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": (now + timedelta(seconds=LOCATION_ARM_OFFER_TTL_SECONDS)).isoformat(timespec="seconds"),
            "target_action": profile.get("target_action") or "arm_away",
            "device_ids": device_ids,
            "rule_digest": self._location_rule_digest(profile),
            "used": False,
        }
        # Recorded before the send yields, so a concurrent recheck cannot repeat it.
        self._location_arm_offers[profile["id"]] = offer
        sent = await self._send_location_notification(
            "phone_departure_arm_failed",
            profile,
            episode,
            target_device_ids=device_ids,
            extra_context={
                "departure_arm_offer_id": offer["id"],
                # Quick Arm's checks find the departure through this id.
                "episode_id": offer["id"],
                "reason": "location_fix_unconfirmed",
                "current_mode": self._current_alarm_state() or "",
                "quick_arm_authentication": (
                    (profile.get("quick_arm_authentication") or "pin_required") if quick_arm else "pin_required"
                ),
                "quick_arm_device_id": profile.get("quick_arm_device_id") or "",
                "assigned_user_id": profile.get("assigned_user_id") or "",
            },
        )
        await self._log_location_history(
            profile,
            "location_aware_arm_now_offered" if sent else "location_aware_arm_now_offer_failed",
            "success" if sent else "failure",
            "location_fix_unconfirmed",
            extra={"ok": False, "would_arm": False, "target_device_ids": device_ids},
        )

    def _home_report_since(self, entity_id: str, since: datetime) -> bool:
        last_home = self._last_home_report(entity_id, None)
        return last_home is not None and last_home > dt_util.as_utc(since)

    @staticmethod
    def _location_rule_digest(profile: dict) -> str:
        content = json.dumps(location_profile_content(profile), sort_keys=True, default=str)
        return hashlib.sha256(content.encode("utf-8")).hexdigest()

    def _location_arm_offer_status(
        self, profile_id: str, offer_id: str, *, target_action: str,
        target_device_id: str | None, authentication: str | None,
    ) -> dict:
        """Revalidate Arm now against the live rule, phone and alarm."""
        stale = {"ok": False, "reason": "stale_departure_episode"}
        profile = self._get_location_profile(profile_id)
        offer = self._location_arm_offers.get(profile_id)
        if (not self._active or self._tearing_down or not profile or not isinstance(offer, dict)
                or offer.get("id") != offer_id or offer.get("used")
                or profile.get("behavior") not in {"auto_arm", "quick_arm_prompt"}
                or offer.get("target_action") != target_action
                or profile.get("target_action") != target_action
                or offer.get("rule_digest") != self._location_rule_digest(profile)
                or target_device_id not in (offer.get("device_ids") or [])):
            return stale
        expires = parse_utc_timestamp(offer.get("expires_at"))
        departed = parse_utc_timestamp(offer.get("departed_at"))
        if expires is None or departed is None or dt_util.utcnow() >= dt_util.as_utc(expires):
            return stale
        if authentication == "no_pin":
            # Only Quick Arm's own assigned phone can skip the PIN.
            if (profile.get("behavior") != "quick_arm_prompt"
                    or profile.get("quick_arm_authentication") != "no_pin"
                    or profile.get("quick_arm_device_id") != target_device_id):
                return stale
            route = self._resolve_location_quick_arm_target(profile)
            if not route.get("ok"):
                return route
        elif authentication != "pin_required":
            return stale
        entity_id = str(offer.get("entity_id") or "")
        if (self._home_report_since(entity_id, departed)
                or self._fresh_fix_proves_home(profile, entity_id, departed)):
            return stale
        still_departed = self._location_profile_still_departed(profile, entity_id)
        if not still_departed.get("ok"):
            return still_departed
        return self._location_prechecks(profile, departing_entity=entity_id)

    def _other_held_entity(self, profile: dict, entity_id: str) -> str | None:
        """An "everyone left" rule is only as proven as its least proven member."""
        if profile.get("trigger_policy") != "everyone_selected":
            return None
        for member in self._present_policy_entities(profile):
            if member != entity_id and member in self._location_fix_holds:
                return member
        return None

    async def _note_location_fix_hold(self, profile: dict, entity_id: str) -> None:
        hold = self._location_fix_holds.get(entity_id)
        if hold is None:
            return
        result = {
            "ok": False, "would_arm": False, "reason": "location_fix_unconfirmed",
            "fix_reason": hold.get("reason"), "retry_at": hold.get("expires_at"),
        }
        self._remember_location_evaluation(profile, result)
        if hold.get("expired"):
            # A report after the wait ended, now outside any grace range.
            await self._offer_departure_arm(profile, entity_id, hold.get("first_fix_at"))
        if profile["id"] in hold["noted_profiles"]:
            return
        hold["noted_profiles"].append(profile["id"])
        await self._record_phone_departure_activity(
            profile,
            "arm_request_blocked",
            entity_id=entity_id,
            outcome="blocked",
            reason="location_fix_unconfirmed",
            extra=result,
        )
        # Asks through the same consent-checked refresh as a normal departure.
        await self._request_household_refresh(profile, {"id": hold["id"], "trigger_entity": entity_id}, departing=True)

    def _schedule_location_fix_check(self, entity_id: str) -> None:
        old = self._location_fix_hold_handles.pop(entity_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - the callback re-checks the hold
                _LOGGER.debug("Smart Arm could not replace a location fix check", exc_info=True)
        hold = self._location_fix_holds.get(entity_id)
        if hold is None or not self._active or self._tearing_down:
            return
        expires = parse_utc_timestamp(hold.get("expires_at"))
        now = dt_util.utcnow()
        if expires is None:
            hold["expired"] = True
        if hold.get("expired"):
            when = now + timedelta(seconds=LOCATION_FIX_EXPIRED_RECHECK_SECONDS)
        else:
            when = max(now + timedelta(seconds=1), min(dt_util.as_utc(expires), now + timedelta(
                seconds=LOCATION_FIX_RECHECK_SECONDS)))

        @ha_callback
        def _callback(_now: datetime) -> None:
            self._location_fix_hold_handles.pop(entity_id, None)
            self._schedule_callback_result(self._recheck_location_fix_hold(entity_id))

        self._location_fix_hold_handles[entity_id] = async_track_point_in_time(self._hass, _callback, when)

    async def _recheck_location_fix_hold(self, entity_id: str) -> None:
        hold = self._location_fix_holds.get(entity_id)
        if hold is None or not self._active:
            return
        obj = self._presence_state_object(entity_id)
        value = getattr(obj, "state", None) if obj is not None else None
        if _is_location_away(value):
            reported = self._location_fix_report_time(entity_id, obj)
            seen = parse_utc_timestamp(hold.get("last_seen_at"))
            if reported and (seen is None or reported > dt_util.as_utc(seen)):
                await self.async_handle_presence_state_change(entity_id, value, value)
        hold = self._location_fix_holds.get(entity_id)
        if hold is None:
            return
        if not hold.get("expired"):
            expires = parse_utc_timestamp(hold.get("expires_at"))
            if expires is None or dt_util.utcnow() >= dt_util.as_utc(expires):
                await self._expire_location_fix_hold(entity_id)
        if entity_id in self._location_fix_holds and entity_id not in self._location_fix_hold_handles:
            self._schedule_location_fix_check(entity_id)

    async def _expire_location_fix_hold(self, entity_id: str) -> None:
        """Stop waiting without arming. The next report can still prove it."""
        hold = self._location_fix_holds.get(entity_id)
        if hold is None:
            return
        hold.update(expired=True, candidate_at=None, noted_profiles=[])
        result = {
            "ok": False, "would_arm": False, "reason": "location_fix_unconfirmed",
            "fix_reason": hold.get("reason"), "hold_expired": True,
        }
        for profile in self._location_profiles():
            if entity_id not in (profile.get("entities") or []):
                continue
            if await self._pause_for_absence(profile) is not None:
                continue
            self._remember_location_evaluation(profile, result)
            await self._record_phone_departure_activity(
                profile,
                "arm_request_blocked",
                entity_id=entity_id,
                outcome="blocked",
                reason="location_fix_unconfirmed",
                extra=result,
            )
            if self._location_runtime_for(profile["id"]).get("episode") is None:
                await self._offer_departure_arm(profile, entity_id, hold.get("first_fix_at"))

    def _ha_device_for_entity(self, entity_id: str) -> str | None:
        try:
            from homeassistant.helpers import entity_registry as er

            entry = er.async_get(self._hass).async_get(entity_id)
        except Exception:  # noqa: BLE001 - registry unavailable in tests or during startup
            return None
        return getattr(entry, "device_id", None) if entry is not None else None

    def _refresh_targets_for_identity(self, identity: frozenset[str]) -> list[dict]:
        """Phones that can report a fresh location for one individual."""
        targets: list[dict] = []
        covered: set[str] = set()
        # Nobody marked Absent is asked for a location.
        absent_ids = self._absent_user_ids_now()
        absent_entities = self._absent_entities_now() if absent_ids else frozenset()
        identity = frozenset(identity) - absent_entities
        if not identity:
            return targets
        domain_data = getattr(self._hass, "data", {}).get(DOMAIN, {})
        protocol = domain_data.get("mobile_protocol_manager")
        devices = getattr(getattr(protocol, "devices", None), "data", {}) if protocol is not None else {}
        for record in (devices.get("devices", {}) if isinstance(devices, dict) else {}).values():
            if not isinstance(record, dict) or record.get("status") != "active":
                continue
            if record.get("usage_profile") != "personal":
                continue
            if str(record.get("assigned_user_id") or "") in absent_ids:
                continue
            try:
                tracker = protocol._dedicated_mobile_tracker(record, domain_data)
            except Exception:  # noqa: BLE001 - skip devices without a resolvable tracker
                tracker = None
            if not tracker or tracker not in identity:
                continue
            covered.add(tracker)
            reporting = record.get("location_reporting")
            if isinstance(reporting, dict) and reporting.get("mode") == "off":
                continue  # Its owner turned location updates off.
            targets.append({
                "key": f"rubise:{record.get('device_id')}",
                "kind": "rubise",
                "profile_id": record.get("profile_id"),
                "entity_id": tracker,
            })
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        configured = notifications.get("devices", {}) if isinstance(notifications, dict) else {}
        for entity_id in sorted(identity):
            if not entity_id.startswith("device_tracker.") or entity_id in covered:
                continue
            ha_device = self._ha_device_for_entity(entity_id)
            if not ha_device:
                continue
            for target_id, device in (configured.items() if isinstance(configured, dict) else ()):
                if not isinstance(device, dict) or not notification_target_is_enabled(device):
                    continue
                if absent_ids and _absence_target_owner(device) in absent_ids:
                    continue
                settings = device.get("settings") if isinstance(device.get("settings"), dict) else {}
                if (device.get("ha_device_id") or settings.get("ha_device_id")) != ha_device:
                    continue
                service = self._notification_service_name(target_id, device)
                if not service.startswith("mobile_app_"):
                    continue
                targets.append({
                    "key": f"companion:{target_id}",
                    "kind": "companion",
                    "device_id": str(target_id),
                    "notify_service": service,
                    "device_name": device.get("name") or str(target_id),
                    "entity_id": entity_id,
                })
                break
        return targets

    async def _send_refresh_request(
        self, profile: dict, episode: dict, target: dict, wait_seconds: int, *, departing: bool = False,
    ) -> bool:
        request_id = f"household_{episode.get('id')}_{uuid.uuid4().hex[:8]}"
        try:
            if target["kind"] == "rubise":
                protocol = getattr(self._hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
                if protocol is None:
                    return False
                deadline = dt_util.utcnow() + timedelta(seconds=min(900, max(120, wait_seconds + 120)))
                await protocol.async_request_location({
                    "request_id": request_id,
                    "profile_id": target["profile_id"],
                    "freshness_seconds": 60,
                    # The leaving phone must prove it left; a network fix cannot.
                    "accuracy_class": "high" if departing else "balanced",
                    "reason": "household_departure_check",
                    "deadline": deadline.isoformat(),
                })
                return True
            if _async_request_companion_location_refresh is None:
                return False
            result = await _async_request_companion_location_refresh(
                self._hass,
                self._storage,
                profile=profile,
                entity_id=target["entity_id"],
                device_id=target["device_id"],
                notify_service=target["notify_service"],
                device_name=target.get("device_name"),
                reason="household_departure_check",
                request_id=request_id,
                response_window_seconds=max(30, wait_seconds),
                mode="runtime",
            )
            return bool(result.get("ok"))
        except Exception:  # noqa: BLE001 - a silent phone never blocks the departure logic
            _LOGGER.debug("Household location refresh request failed", exc_info=True)
            return False

    async def _request_household_refresh(self, profile: dict, episode: dict, *, departing: bool) -> None:
        """Ask phones for a fresh location during a departure. Never arms."""
        settings = self._household_guard_settings().get("peer_refresh") or {}
        if not settings.get("enabled"):
            return
        if departing and not settings.get("confirm_departing"):
            return
        if self._rule_absent(profile):
            return  # A paused rule asks no phone for anything.
        persons = self._presence_person_states()
        absent = self._absent_entities_now()
        departing_identity: set[str] = set()
        for entity_id in self._departing_entities(profile, episode.get("trigger_entity")):
            identity = self._presence_identity(entity_id, persons)
            if not identity & absent:
                departing_identity |= identity
        if departing:
            identities = [frozenset(departing_identity)] if departing_identity else []
        elif not self._household_guard_settings().get("enabled") or profile.get("household_guard_exempt"):
            return  # Other members' locations cannot change this decision.
        else:
            identities = [item for item in self._household_identities(persons) if not item & departing_identity]
        refresh = episode.setdefault("peer_refresh", {"targets": []})
        wait_seconds = int(settings.get("max_wait_seconds") or 0)
        now = dt_util.utcnow()
        sent = 0
        for identity in identities:
            for target in self._refresh_targets_for_identity(identity):
                last = self._peer_refresh_sent.get(target["key"])
                if last and (now - last).total_seconds() < LOCATION_PEER_REFRESH_RATE_LIMIT_SECONDS:
                    continue
                self._peer_refresh_sent[target["key"]] = now
                ok = await self._send_refresh_request(profile, episode, target, wait_seconds, departing=departing)
                refresh["targets"].append({
                    "kind": target["kind"],
                    "entity_id": target["entity_id"],
                    "entities": sorted(identity),
                    "requested_at": now.isoformat(),
                    "status": "requested" if ok else "failed",
                    "departing": departing,
                })
                sent += 1 if ok else 0
        if sent:
            await self._record_phone_departure_activity(
                profile,
                "location_refresh_requested",
                episode=episode,
                entity_id=episode.get("trigger_entity"),
                outcome="info",
                reason="departing_phone_check" if departing else "household_check",
                extra={"requested": sent},
            )

    def _refresh_answered(self, target: dict) -> bool:
        requested = parse_utc_timestamp(target.get("requested_at"))
        if requested is None:
            return True
        for entity_id in target.get("entities") or [target.get("entity_id")]:
            obj = self._presence_state_object(entity_id or "")
            updated = getattr(obj, "last_updated", None) or getattr(obj, "last_changed", None)
            if isinstance(updated, datetime) and dt_util.as_utc(updated) > dt_util.as_utc(requested):
                return True
        return False

    def _household_refresh_outstanding(self, episode: dict) -> list[dict]:
        refresh = episode.get("peer_refresh") if isinstance(episode.get("peer_refresh"), dict) else {}
        waiting = [
            target
            for target in refresh.get("targets") or []
            if target.get("status") == "requested" and not self._refresh_answered(target)
        ]
        if waiting:
            # Someone marked Absent since they were asked is not waited for.
            absent = self._absent_entities_now()
            waiting = [
                target for target in waiting
                if not set(target.get("entities") or [target.get("entity_id")]) & absent
            ]
        return waiting

    def _household_wait_deadline(self, episode: dict) -> datetime | None:
        settings = self._household_guard_settings().get("peer_refresh") or {}
        execute_at = parse_utc_timestamp(episode.get("execute_at"))
        if execute_at is None:
            return None
        return dt_util.as_utc(execute_at) + timedelta(seconds=int(settings.get("max_wait_seconds") or 0))

    def _schedule_departing_confirmation(self, profile: dict, episode: dict, grace_seconds: int) -> None:
        profile_id = profile["id"]
        old = self._location_confirm_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - stale callbacks check the episode id
                _LOGGER.debug("Smart Arm could not cancel a departing-phone check", exc_info=True)
        if grace_seconds <= LOCATION_DEPARTING_CONFIRM_LEAD_SECONDS + 15:
            return  # Short grace: the departing phone is asked at the start.
        episode_id = episode.get("id")

        @ha_callback
        def _callback(_now: datetime) -> None:
            self._location_confirm_handles.pop(profile_id, None)
            current = self._location_runtime_for(profile_id).get("episode")
            if not isinstance(current, dict) or current.get("id") != episode_id or current.get("status") != "pending":
                return
            fresh = self._get_location_profile(profile_id)
            if fresh:
                self._schedule_callback_result(self._request_household_refresh(fresh, current, departing=True))

        self._location_confirm_handles[profile_id] = async_track_point_in_time(
            self._hass,
            _callback,
            dt_util.utcnow() + timedelta(seconds=grace_seconds - LOCATION_DEPARTING_CONFIRM_LEAD_SECONDS),
        )

    async def async_absence_changed(self) -> None:
        """Act at once when someone is marked Absent or comes back.

        An absent person's own departures stop now, a departure that was
        waiting on them in the household check goes ahead, and a rule that
        was paused starts its home checks again without waiting for the
        next recheck.
        """
        if not self._active or self._tearing_down:
            return
        for profile in self._location_profiles():
            await self._pause_for_absence(profile)
        self._reschedule_location_reliability_checks()
        await self._resume_household_waiters()

    async def _resume_household_waiters(self) -> None:
        for profile in self._location_profiles():
            episode = self._location_runtime_for(profile["id"]).get("episode")
            if isinstance(episode, dict) and episode.get("status") == "awaiting_household":
                if not self._household_refresh_outstanding(episode):
                    self._schedule_callback_result(self.async_execute_location_episode(profile["id"]))

    async def _cancel_household_episodes_for_return(self, entity_id: str) -> None:
        guard = self._household_guard_settings()
        if not guard.get("enabled"):
            return
        persons = self._presence_person_states()
        returning = self._presence_identity(entity_id, persons)
        if returning & self._absent_entities_now():
            return  # An Absent person coming home does not cancel anyone's departure.
        if not any(identity & returning for identity in self._household_identities(persons)):
            return
        for profile in self._location_profiles():
            if profile.get("household_guard_exempt"):
                continue
            episode = self._location_runtime_for(profile["id"]).get("episode")
            if not isinstance(episode, dict) or episode.get("status") not in {"pending", "awaiting_wifi", "awaiting_household"}:
                continue
            departing = self._presence_identity(str(episode.get("trigger_entity") or ""), persons)
            if returning & departing:
                continue  # The profile's own return path handles this.
            await self._reset_location_episode(profile, reason="household_returned")

    def _household_claim_active(self, episode: dict) -> dict | None:
        claim = self._household_claim
        if not isinstance(claim, dict) or claim.get("episode_id") == episode.get("id"):
            return None
        claimed_at = parse_utc_timestamp(claim.get("at"))
        if not claimed_at:
            return None
        age = (dt_util.utcnow() - dt_util.as_utc(claimed_at)).total_seconds()
        return claim if 0 <= age <= LOCATION_HOUSEHOLD_CLAIM_SECONDS else None

    async def _supersede_location_episode(self, profile: dict, episode: dict, claim: dict) -> dict:
        result = {
            "ok": False,
            "would_arm": False,
            "reason": "location_superseded",
            "superseded_by_profile_id": claim.get("profile_id"),
            "superseded_by_episode_id": claim.get("episode_id"),
        }
        episode["status"] = "superseded"
        episode["completed"] = True
        episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
        episode["result"] = deepcopy(result)
        self._remember_location_evaluation(profile, result)
        await self._record_phone_departure_activity(
            profile,
            "arm_request_blocked",
            episode=episode,
            entity_id=episode.get("trigger_entity"),
            outcome="skipped",
            reason="location_superseded",
            extra=result,
        )
        return result

    async def _handle_location_alarm_state_change(self, old_state, new_state) -> None:
        if _location_state_kind(new_state) == "unsafe":
            return
        if str(new_state or "").strip().lower() != "disarmed":
            # Arming by any route uses up an Arm now offer, so a later disarm
            # cannot bring back a button from before it.
            for offer in self._location_arm_offers.values():
                offer["used"] = True
            return
        for profile in self._location_profiles():
            self._location_runtime_for(profile["id"]).setdefault("reliability", {}).pop("alarm_pause_notice", None)
        self._reschedule_location_reliability_checks()
        for profile in self._location_profiles():
            runtime = self._location_runtime_for(profile["id"])
            episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
            if not episode or not episode.get("completed"):
                continue
            if not profile.get("manual_disarm_suppression", True):
                continue
            trigger_entity = episode.get("trigger_entity")
            if trigger_entity and _is_location_away(self._presence_state_value(trigger_entity)):
                episode["suppressed"] = True
                episode["suppressed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
                episode["status"] = "suppressed"
                await self._record_phone_departure_activity(
                    profile,
                    "profile_paused",
                    episode=episode,
                    entity_id=trigger_entity,
                    outcome="info",
                    reason="manual_disarm_suppression",
                    extra={"alarm_state": new_state},
                )

    async def _start_location_episode(
        self,
        profile: dict,
        trigger_entity: str,
        *,
        trigger_source: str = "location",
        grace_seconds_override: int | None = None,
    ) -> dict:
        profile_id = profile["id"]
        runtime = self._location_runtime_for(profile_id)
        now = dt_util.utcnow()
        grace_seconds = (
            int(profile.get("grace_minutes") or 0) * 60
            if grace_seconds_override is None
            else max(0, int(grace_seconds_override))
        )
        trigger_diagnostic = self._presence_entity_diagnostic(
            trigger_entity,
            int(profile.get("recent_update_hours") or 24),
        )
        actor = self._resolve_location_departure_actor(profile, trigger_entity)
        trigger_policy = str(profile.get("trigger_policy") or "specific_person")
        subject_names = [actor["name"]]
        if trigger_policy == "everyone_selected":
            subject_names = []
            for subject_entity in self._profile_entities_for_policy(profile):
                subject = self._resolve_location_departure_actor(profile, subject_entity)
                if subject["name"] not in subject_names:
                    subject_names.append(subject["name"])
        target_action = str(profile.get("target_action") or "arm_away")
        requested_mode = target_action.replace("arm_", "armed_", 1)
        home_state = self._presence_state_object("zone.home")
        home_attrs = getattr(home_state, "attributes", {}) or {}
        episode = {
            "id": f"location_episode_{uuid.uuid4().hex[:8]}",
            "departure_episode_id": None,
            "profile_id": profile_id,
            "profile_name": profile.get("name"),
            "trigger_entity": trigger_entity,
            "trigger_entity_name": actor["trigger_name"],
            "departure_trigger_entity_id": trigger_entity,
            "departure_trigger_entity_type": actor["trigger_type"],
            "departure_trigger_name": actor["trigger_name"],
            "departure_person_entity_id": actor["person_entity_id"],
            "departure_person_name": actor["person_name"],
            "departure_device_entity_id": actor["device_entity_id"],
            "departure_device_name": actor["device_name"],
            "departure_actor_name": actor["name"],
            "departure_actor_type": actor["type"],
            "departure_actor_source": actor["source"],
            "departure_subject_names": subject_names,
            "departure_subject_count": len(subject_names),
            "departure_trigger_policy": trigger_policy,
            "departure_detected_at": now.isoformat(timespec="seconds"),
            "departure_home_zone_name": home_attrs.get("friendly_name") or "Home",
            "requested_mode": requested_mode,
            "requested_mode_label": target_action.replace("arm_", "", 1).replace("_", " ").title(),
            "status": "pending" if grace_seconds > 0 else "executing",
            "started_at": now.isoformat(timespec="seconds"),
            "execute_at": (now + timedelta(seconds=grace_seconds)).isoformat(timespec="seconds"),
            "completed": False,
            "suppressed": False,
            "trigger_source": trigger_source,
            "wifi_departed_at": runtime.get("wifi_departed_at") if trigger_source == "wifi" else None,
            "rule_digest": self._location_rule_digest(profile),
        }
        trigger_fix_at = self._location_fix_report_time(trigger_entity, self._presence_state_object(trigger_entity))
        episode["trigger_fix_at"] = trigger_fix_at.isoformat() if trigger_fix_at else None
        episode["departure_episode_id"] = episode["id"]
        runtime["episode"] = episode
        self._remember_location_evaluation(profile, {"ok": True, "would_arm": True, "reason": "pending", "grace_seconds": grace_seconds})
        await self._record_phone_departure_activity(
            profile,
            "departure_episode_started",
            episode=episode,
            entity_id=trigger_entity,
            entity_name=actor["name"],
            old_state="home",
            new_state=self._presence_state_value(trigger_entity),
            outcome="pending",
            reason="home_to_away",
            extra={"grace_seconds": grace_seconds},
            coordinate_state=self._presence_state_object(trigger_entity),
        )
        await self._request_household_refresh(profile, episode, departing=False)
        if not self._location_episode_current(runtime, episode):
            return {"ok": False, "reason": "location_episode_cancelled"}
        if grace_seconds <= LOCATION_DEPARTING_CONFIRM_LEAD_SECONDS + 15:
            await self._request_household_refresh(profile, episode, departing=True)
        else:
            self._schedule_departing_confirmation(profile, episode, grace_seconds)
        if not self._location_episode_current(runtime, episode):
            return {"ok": False, "reason": "location_episode_cancelled"}
        if grace_seconds <= 0:
            return await self.async_execute_location_episode(profile_id)
        await self._record_phone_departure_activity(
            profile,
            "departure_grace_started",
            episode=episode,
            entity_id=trigger_entity,
            outcome="pending",
            reason="grace_started",
            extra={"grace_seconds": grace_seconds, "execute_at": episode.get("execute_at")},
            coordinate_state=self._presence_state_object(trigger_entity),
        )

        episode_id = episode["id"]
        handle_ref: dict[str, object] = {}

        @ha_callback
        def _callback(_now: datetime) -> None:
            handle = handle_ref.get("handle")
            if self._location_handles.get(profile_id) is handle:
                self._location_handles.pop(profile_id, None)
            current = self._location_runtime_for(profile_id).get("episode")
            if (
                not isinstance(current, dict)
                or current.get("id") != episode_id
            ):
                _LOGGER.debug(
                    "Smart Arm ignored a stale Phone Departure grace callback "
                    "profile_id=%s episode_id=%s",
                    profile_id,
                    episode_id,
                )
                return
            self._schedule_callback_result(
                self.async_execute_location_episode(profile_id)
            )

        old = self._location_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:
                _LOGGER.warning(
                    "Smart Arm could not cancel a replaced Phone Departure "
                    "grace callback profile_id=%s; stale-callback guard remains active",
                    profile_id,
                    exc_info=True,
                )
        handle = async_track_point_in_time(
            self._hass,
            _callback,
            now + timedelta(seconds=grace_seconds),
        )
        handle_ref["handle"] = handle
        self._location_handles[profile_id] = handle
        return {"ok": True, "pending": True, "episode_id": episode["id"], "grace_seconds": grace_seconds}

    async def _reset_location_episode(self, profile: dict, *, reason: str = "reset") -> dict:
        profile_id = profile["id"]
        confirm = self._location_confirm_handles.pop(profile_id, None)
        if confirm:
            try:
                confirm()
            except Exception:  # noqa: BLE001 - the callback re-checks the episode
                _LOGGER.debug("Smart Arm could not cancel a departing-phone check", exc_info=True)
        handle = self._location_handles.pop(profile_id, None)
        if handle:
            try:
                handle()
            except Exception:
                _LOGGER.warning(
                    "Smart Arm could not cancel a Phone Departure grace callback "
                    "profile_id=%s; episode guard remains active",
                    profile_id,
                    exc_info=True,
                )
        runtime = self._location_runtime_for(profile_id)
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        # Invalidate before logging yields; a concurrent return must cancel an
        # evaluator already holding this episode, not clear its replacement.
        runtime["episode"] = None
        if not runtime.get("wifi_departed_at"):
            self._location_wifi_authority.pop(profile_id, None)
        if episode:
            episode["completed"] = True
            await self._record_phone_departure_activity(
                profile,
                "departure_grace_cancelled",
                episode=episode,
                entity_id=episode.get("trigger_entity"),
                outcome="cancelled",
                reason=reason,
                coordinate_state=self._presence_state_object(episode.get("trigger_entity") or ""),
            )
        runtime["last_reset_reason"] = reason
        runtime["last_reset_at"] = dt_util.utcnow().isoformat(timespec="seconds")
        return {"ok": True, "reset": True}

    def _reschedule_location_reliability_checks(self) -> None:
        for handle in self._location_reliability_handles.values():
            try:
                handle()
            except Exception:  # noqa: BLE001 - continue reliability reschedule
                _LOGGER.debug("Smart Arm reliability reschedule cleanup failed", exc_info=True)
        self._location_reliability_handles.clear()
        if not self._active:
            return
        for profile in self._location_profiles():
            self._schedule_location_reliability_check(profile)

    def _schedule_location_reliability_check(self, profile: dict, *, delay_seconds: int | None = None) -> None:
        if not self._active or self._tearing_down:
            return
        profile_id = str(profile.get("id") or "").strip()
        if not profile_id:
            return
        settings = self._location_reliability_settings(profile)
        if not settings.get("stale_home_verification_enabled"):
            return
        old = self._location_reliability_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - replace with current schedule
                _LOGGER.debug("Smart Arm replaced reliability handle cleanup failed", exc_info=True)
        if self._current_alarm_state() != "disarmed":
            return
        entity_id = profile.get("primary_entity") or (profile.get("entities") or [""])[0]
        age = self._state_age_seconds(self._presence_state_object(entity_id)) if entity_id else None
        threshold = int(settings.get("maximum_home_update_age_seconds") or 1800)
        if self._rule_absent(profile):
            # Paused: no phone is asked; look again later in case the absence ended.
            delay_seconds = LOCATION_ABSENT_RECHECK_SECONDS
        elif delay_seconds is None:
            delay_seconds = 60 if age is None else max(10, min(300, threshold - int(age)))
            if age is not None and int(age) >= threshold:
                delay_seconds = 10
            runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
            last = parse_utc_timestamp(runtime.get("last_refresh_requested_at")) if runtime.get("last_refresh_requested_at") else None
            cooldown = int(settings.get("minimum_refresh_interval_seconds") or 3600)
            if last and cooldown > 0:
                remaining = cooldown - int((dt_util.utcnow() - dt_util.as_utc(last)).total_seconds())
                if remaining > 0:
                    delay_seconds = max(delay_seconds, remaining + 1)

        @ha_callback
        def _callback(_now: datetime) -> None:
            self._location_reliability_handles.pop(profile_id, None)
            self._schedule_callback_result(self._evaluate_location_reliability_profile(profile_id))

        self._location_reliability_handles[profile_id] = async_track_point_in_time(
            self._hass,
            _callback,
            dt_util.utcnow() + timedelta(seconds=max(10, int(delay_seconds))),
        )

    async def _evaluate_location_reliability_profile(self, profile_id: str) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {"ok": False, "reason": "profile_not_found"}
        try:
            status = self._location_reliability_status_for(profile)
            if self._rule_absent(profile):
                return {**status, "paused_reason": LOCATION_PAUSED_USER_ABSENT}
            if status.get("status") == "stale_home_refresh_available":
                await self.async_request_location_refresh(profile_id, reason="stale_home", manual=False)
            return status
        finally:
            refreshed = self._get_location_profile(profile_id)
            if refreshed:
                self._schedule_location_reliability_check(refreshed)

    async def _handle_location_wifi_hint_state_change(self, entity_id: str, old_state, new_state) -> dict:
        if old_state == new_state:
            return {"ok": False, "reason": "unchanged"}
        results = []
        for profile in self._location_profiles():
            settings = self._location_reliability_settings(profile)
            if not settings.get("wifi_departure_hint_enabled") or settings.get("wifi_status_entity_id") != entity_id:
                continue
            if self._rule_absent(profile):
                continue  # Paused: its person is marked Absent.
            primary = profile.get("primary_entity") or (profile.get("entities") or [""])[0]
            if primary and _is_location_home(self._presence_state_value(primary)):
                await self._record_phone_departure_activity(
                    profile,
                    "wifi_hint_detected",
                    entity_id=primary,
                    old_state=old_state,
                    new_state=new_state,
                    outcome="info",
                    reason="wifi_hint",
                    extra={"wifi_entity_id": entity_id},
                    coordinate_state=self._presence_state_object(primary),
                )
                results.append(await self.async_request_location_refresh(profile.get("id"), reason="wifi_hint", manual=False))
            else:
                await self._record_phone_departure_activity(
                    profile,
                    "wifi_hint_ignored",
                    entity_id=primary,
                    old_state=old_state,
                    new_state=new_state,
                    outcome="skipped",
                    reason="tracker_not_home",
                    extra={"wifi_entity_id": entity_id},
                    coordinate_state=self._presence_state_object(primary),
                )
        return {"ok": True, "results": results}

    def _location_refresh_related_entities(self, profile: dict, pending: dict | None = None, entity_id: str | None = None) -> set[str]:
        """Return HA location entities that can satisfy one refresh request.

        A Companion location refresh is sent to a phone notify service, but the
        configured departure entity may be a Person. Home Assistant often emits
        the immediate update on the source device_tracker before, or instead of,
        a separate person state event. We only accept explicitly linked source
        trackers exposed by Home Assistant state attributes, not name guesses.
        """
        related: set[str] = set()

        def add(value) -> None:
            if isinstance(value, str):
                text = value.strip()
                if text.startswith(("person.", "device_tracker.")):
                    related.add(text)
            elif isinstance(value, (list, tuple, set)):
                for item in value:
                    add(item)

        add(entity_id)
        add((pending or {}).get("entity_id"))
        add(profile.get("primary_entity"))

        for current in list(related):
            obj = self._presence_state_object(current)
            attrs = getattr(obj, "attributes", {}) or {} if obj is not None else {}
            for key in (
                "source",
                "entity_id",
                "device_tracker",
                "device_tracker_entity_id",
                "device_trackers",
                "trackers",
                "sources",
            ):
                add(attrs.get(key))

        return related

    def _location_refresh_observed_update(self, profile: dict, pending: dict, *, event_entity_id: str | None = None, event_state_obj=None) -> dict | None:
        related = self._location_refresh_related_entities(profile, pending, event_entity_id)
        if event_entity_id and event_entity_id not in related:
            return None
        candidates = [event_entity_id] if event_entity_id else []
        candidates.extend(sorted(related))
        seen: set[str] = set()
        for candidate in candidates:
            if not candidate or candidate in seen:
                continue
            seen.add(candidate)
            obj = event_state_obj if candidate == event_entity_id and event_state_obj is not None else self._presence_state_object(candidate)
            if obj is None:
                continue
            if not self._state_updated_after(obj, pending.get("requested_at")):
                continue
            state = getattr(obj, "state", None)
            state_kind = _location_state_kind(state)
            status = "updated"
            reason = "tracker_updated_after_refresh"
            if candidate != pending.get("entity_id"):
                reason = "source_tracker_updated_after_refresh"
            if state_kind == "home":
                status = "updated_still_home"
                reason = "tracker_updated_still_home" if candidate == pending.get("entity_id") else "source_tracker_updated_still_home"
            elif state_kind == "away":
                status = "updated_away"
                reason = "tracker_updated_away" if candidate == pending.get("entity_id") else "source_tracker_updated_away"
            elif state_kind == "unsafe":
                status = "updated_unavailable"
                reason = "tracker_updated_unavailable" if candidate == pending.get("entity_id") else "source_tracker_updated_unavailable"
            profile_entity = pending.get("entity_id")
            profile_obj = self._presence_state_object(profile_entity or "")
            return {
                "status": status,
                "reason": reason,
                "entity_id": profile_entity,
                "response_entity_id": candidate,
                "state_kind": state_kind,
                "response_state": state,
                "profile_state": getattr(profile_obj, "state", None) if profile_obj is not None else None,
                "profile_state_kind": _location_state_kind(getattr(profile_obj, "state", None)) if profile_obj is not None else None,
                "requested_at": pending.get("requested_at"),
                "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
                "response_last_updated": self._state_timestamp_iso(obj),
                "profile_last_updated": self._state_timestamp_iso(profile_obj),
                "related_entities": sorted(related),
                "matched_by": "event" if event_entity_id else "timeout_reconciliation",
                "last_update_trigger_entity_id": pending.get("last_update_trigger_entity_id"),
                "last_update_trigger_before": pending.get("last_update_trigger_before"),
                "last_update_trigger_after": pending.get("last_update_trigger_after"),
                "last_update_trigger_changed_at": pending.get("last_update_trigger_changed_at"),
                "coordinate_state": obj,
            }
        return None

    async def _handle_location_reliability_state_event(self, entity_id: str, old_state_obj, new_state_obj) -> dict:
        results = []
        for profile in self._location_profiles():
            profile_id = profile.get("id")
            if not profile_id:
                continue
            runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
            pending = runtime.get("pending_request") if isinstance(runtime.get("pending_request"), dict) else None
            if not pending:
                continue
            result = self._location_refresh_observed_update(
                profile,
                pending,
                event_entity_id=entity_id,
                event_state_obj=new_state_obj,
            )
            if not result:
                continue
            coordinate_state = result.pop("coordinate_state", None)
            recorded = await self._record_location_refresh_response(
                profile,
                pending,
                result,
                coordinate_state=coordinate_state or new_state_obj,
            )
            results.append(recorded)
        return {"ok": True, "results": results}

    def _location_refresh_pending_trigger_entity(self, entity_id: str) -> bool:
        entity_id = str(entity_id or "").strip()
        if not entity_id:
            return False
        for profile_id in list(self._location_runtime.keys()):
            reliability = self._location_runtime_for(profile_id).get("reliability") or {}
            pending = reliability.get("pending_request") if isinstance(reliability.get("pending_request"), dict) else None
            if not pending:
                continue
            if entity_id in set(pending.get("last_update_trigger_entities") or []):
                return True
        return False

    async def _handle_location_refresh_trigger_event(self, entity_id: str, old_state_obj, new_state_obj) -> dict:
        results = []
        for profile in self._location_profiles():
            profile_id = profile.get("id")
            if not profile_id:
                continue
            runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
            pending = runtime.get("pending_request") if isinstance(runtime.get("pending_request"), dict) else None
            if not pending or entity_id not in set(pending.get("last_update_trigger_entities") or []):
                continue
            if not self._state_updated_after(new_state_obj, pending.get("requested_at")):
                continue
            old_value = getattr(old_state_obj, "state", None)
            new_value = getattr(new_state_obj, "state", None)
            changed_at = self._state_timestamp_iso(new_state_obj) or dt_util.utcnow().isoformat(timespec="seconds")
            trigger = {
                "status": "update_trigger_observed",
                "reason": "last_update_trigger_push_notification"
                if str(new_value or "").strip().lower() == "push notification"
                else "last_update_trigger_observed",
                "entity_id": pending.get("entity_id"),
                "last_update_trigger_entity_id": entity_id,
                "last_update_trigger_before": old_value,
                "last_update_trigger_after": new_value,
                "last_update_trigger_changed_at": changed_at,
                "requested_at": pending.get("requested_at"),
                "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
            }
            pending.update(trigger)
            runtime["pending_request"] = pending
            runtime["last_update_trigger"] = trigger
            await self._record_phone_departure_activity(
                profile,
                "location_refresh_update_trigger_observed",
                entity_id=pending.get("entity_id"),
                outcome="info",
                reason=trigger["reason"],
                extra=trigger,
                coordinate_state=None,
            )
            results.append(trigger)
        return {"ok": True, "results": results}

    def _location_refresh_preflight(self, profile: dict, *, reason: str, manual: bool, force: bool = False) -> dict:
        settings = self._location_reliability_settings(profile)
        entity_id = profile.get("primary_entity") or (profile.get("entities") or [""])[0]
        # Nobody marked Absent is asked for a location, not even by a test.
        absent_entities = self._absent_entities_now()
        if self._rule_absent(profile, absent_entities=absent_entities) or (entity_id and entity_id in absent_entities):
            return {"ok": False, "reason": LOCATION_PAUSED_USER_ABSENT, "entity_id": entity_id}
        if force:
            if not entity_id:
                return {"ok": False, "reason": "location_entity_required"}
            capability = self._location_refresh_capability(profile, entity_id)
            if not capability.get("supported"):
                return {"ok": False, "reason": capability.get("reason") or "no_companion_refresh_target", "entity_id": entity_id, "capability": capability}
            return {
                "ok": True,
                "entity_id": entity_id,
                "settings": settings,
                "capability": capability,
                "force": True,
                "debug_override": True,
                "state": self._presence_state_value(entity_id),
            }
        if not manual and not settings.get("stale_home_verification_enabled"):
            return {"ok": False, "reason": "stale_home_verification_disabled"}
        if not manual and (not self._config().get("enabled", True) or not self._location_config().get("enabled", True)):
            return {"ok": False, "reason": "feature_disabled"}
        if profile.get("enabled") is False:
            return {"ok": False, "reason": "location_profile_disabled"}
        if not manual and self._current_alarm_state() != "disarmed":
            return {"ok": False, "reason": "location_alarm_not_disarmed", "alarm_state": self._current_alarm_state()}
        if not entity_id:
            return {"ok": False, "reason": "location_entity_required"}
        state = self._presence_state_value(entity_id)
        if _location_state_kind(state) == "unsafe":
            return {"ok": False, "reason": "location_state_unsafe", "entity_id": entity_id}
        if not _is_location_home(state):
            return {"ok": False, "reason": "not_home", "entity_id": entity_id}
        capability = self._location_refresh_capability(profile, entity_id)
        if not capability.get("supported"):
            return {"ok": False, "reason": capability.get("reason") or "no_companion_refresh_target", "entity_id": entity_id, "capability": capability}
        runtime = self._location_runtime_for(profile.get("id", "")).setdefault("reliability", {})
        if isinstance(runtime.get("pending_request"), dict):
            return {"ok": False, "reason": "location_refresh_pending", "entity_id": entity_id}
        last = parse_utc_timestamp(runtime.get("last_refresh_requested_at")) if runtime.get("last_refresh_requested_at") else None
        cooldown = int(settings.get("minimum_refresh_interval_seconds") or 3600)
        if last:
            remaining = cooldown - int((dt_util.utcnow() - dt_util.as_utc(last)).total_seconds())
            if remaining > 0 and not manual:
                return {"ok": False, "reason": "location_refresh_cooldown", "remaining_seconds": remaining}
        if reason == "stale_home":
            age = self._state_age_seconds(self._presence_state_object(entity_id))
            threshold = int(settings.get("maximum_home_update_age_seconds") or 1800)
            if age is None or age < threshold:
                return {"ok": False, "reason": "home_update_not_stale", "age_seconds": age, "threshold_seconds": threshold}
        return {"ok": True, "entity_id": entity_id, "settings": settings, "capability": capability}

    def _schedule_location_refresh_timeout(self, profile: dict, delay_seconds: int, *, stage: str = "timely") -> None:
        if not self._active or self._tearing_down:
            return
        profile_id = str(profile.get("id") or "").strip()
        if not profile_id:
            return
        old = self._location_refresh_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - replace with current timeout
                _LOGGER.debug("Smart Arm replaced refresh handle cleanup failed", exc_info=True)

        @ha_callback
        def _callback(_now: datetime) -> None:
            self._location_refresh_handles.pop(profile_id, None)
            self._schedule_callback_result(self._complete_location_refresh_timeout(profile_id, stage=stage))

        self._location_refresh_handles[profile_id] = async_track_point_in_time(
            self._hass,
            _callback,
            dt_util.utcnow() + timedelta(seconds=max(15, int(delay_seconds))),
        )

    async def _complete_location_refresh_timeout(self, profile_id: str, *, stage: str = "timely") -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {"ok": False, "reason": "profile_not_found"}
        runtime = self._location_runtime_for(profile_id).setdefault("reliability", {})
        pending = runtime.get("pending_request") if isinstance(runtime.get("pending_request"), dict) else None
        if not pending:
            return {"ok": False, "reason": "no_pending_location_refresh"}
        observed = self._location_refresh_observed_update(profile, pending)
        if observed:
            coordinate_state = observed.pop("coordinate_state", None)
            return await self._record_location_refresh_response(
                profile,
                pending,
                observed,
                coordinate_state=coordinate_state,
            )
        if stage != "final":
            now_iso = dt_util.utcnow().isoformat(timespec="seconds")
            feedback = self._location_refresh_command_feedback(pending)
            reason = (
                "location_refresh_command_received_no_tracker_yet"
                if feedback.get("command_acknowledged")
                else "location_refresh_no_timely_response"
            )
            event_type = (
                "location_refresh_command_received_no_tracker_yet"
                if feedback.get("command_acknowledged")
                else "location_refresh_no_timely_response"
            )
            result = {
                "status": "no_timely_response",
                "reason": reason,
                "entity_id": pending.get("entity_id"),
                "requested_at": pending.get("requested_at"),
                "updated_at": now_iso,
                "response_window_seconds": int(pending.get("response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["refresh_response_window_seconds"]),
                "late_window_seconds": int(pending.get("late_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["late_refresh_response_window_seconds"]),
                "related_entities": sorted(self._location_refresh_related_entities(profile, pending)),
                "profile_last_updated": self._state_timestamp_iso(self._presence_state_object(pending.get("entity_id") or "")),
                **self._location_refresh_common_result_fields(pending),
            }
            pending["timely_missed_at"] = now_iso
            pending["status"] = "no_timely_response"
            pending.update({
                key: value
                for key, value in feedback.items()
                if key.startswith("companion_") or key.startswith("command_")
            })
            runtime["pending_request"] = pending
            runtime["last_result"] = result
            late_window = int(pending.get("late_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["late_refresh_response_window_seconds"])
            elapsed = self._refresh_window_elapsed_seconds(pending) or result["response_window_seconds"]
            self._schedule_location_refresh_timeout(profile, max(60, late_window - elapsed), stage="final")
            await self._record_phone_departure_activity(
                profile,
                event_type,
                entity_id=pending.get("entity_id"),
                outcome="no_timely_response",
                reason=result.get("reason"),
                extra=result,
                coordinate_state=None,
            )
            await self._log_location_history(
                profile,
                "location_aware_location_refresh_no_timely_response",
                "info",
                result.get("reason"),
                extra=result,
            )
            return result
        feedback = self._location_refresh_command_feedback(pending)
        acknowledged = bool(feedback.get("command_acknowledged"))
        result = {
            "status": "phone_ack_no_tracker_update" if acknowledged else "no_phone_ack",
            "reason": "location_refresh_phone_ack_no_tracker_update" if acknowledged else "location_refresh_no_phone_ack",
            "entity_id": pending.get("entity_id"),
            "requested_at": pending.get("requested_at"),
            "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
            "response_window_seconds": int(pending.get("response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["refresh_response_window_seconds"]),
            "late_window_seconds": int(pending.get("late_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["late_refresh_response_window_seconds"]),
            "related_entities": sorted(self._location_refresh_related_entities(profile, pending)),
            "profile_last_updated": self._state_timestamp_iso(self._presence_state_object(pending.get("entity_id") or "")),
            **self._location_refresh_common_result_fields(pending),
        }
        runtime["last_result"] = result
        runtime["pending_request"] = None
        runtime["consecutive_misses"] = int(runtime.get("consecutive_misses") or 0) + 1
        await self._record_phone_departure_activity(
            profile,
            "location_refresh_phone_ack_no_tracker_update" if acknowledged else "location_refresh_no_phone_ack",
            entity_id=pending.get("entity_id"),
            outcome="no_response",
            reason=result.get("reason"),
            extra=result,
            coordinate_state=None,
        )
        await self._log_location_history(
            profile,
            "location_aware_location_refresh_no_response",
            "info",
            result.get("reason"),
            extra=result,
        )
        return result

    async def async_request_location_refresh(
        self,
        profile_id: str | None,
        *,
        payload: dict | None = None,
        reason: str = "manual_test",
        manual: bool = True,
        wait: bool = False,
        force: bool = False,
        mode: str = "runtime",
        bypass_cooldown: bool = False,
        allow_sensor_update_fallback: bool = False,
        allow_high_accuracy_pulse: bool = False,
    ) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile and isinstance(payload, dict):
            profile = inspect_location_aware_profile(payload)
        if not profile:
            return {"ok": False, "reason": "profile_not_found"}
        refresh_mode = "full_debug" if mode == "full_debug" else "runtime"
        ttl_seconds = (
            LOCATION_REFRESH_DEBUG_TTL_SECONDS
            if refresh_mode == "full_debug"
            else LOCATION_REFRESH_RUNTIME_TTL_SECONDS
        )
        force_preflight = bool(force or (refresh_mode == "full_debug" and bypass_cooldown))
        preflight = self._location_refresh_preflight(profile, reason=reason, manual=manual, force=force_preflight)
        if not preflight.get("ok"):
            result = {
                "ok": False,
                "requested": False,
                "reason": preflight.get("reason") or "blocked",
                "profile_id": profile.get("id"),
                "profile_name": profile.get("name"),
                "no_alarm_action_performed": True,
                "preflight": preflight,
            }
            self._location_runtime_for(profile.get("id", "")).setdefault("reliability", {})["last_result"] = result
            if not manual and result.get("reason") == "location_alarm_not_disarmed":
                await self._record_location_refresh_alarm_pause(profile, result)
                return result
            quiet_preflight_reasons = {
                "location_refresh_cooldown",
                "location_refresh_pending",
                "home_update_not_stale",
                LOCATION_PAUSED_USER_ABSENT,
            }
            if manual or result.get("reason") not in quiet_preflight_reasons:
                await self._record_phone_departure_activity(
                    profile,
                    "location_refresh_preflight_blocked",
                    entity_id=preflight.get("entity_id") or profile.get("primary_entity"),
                    outcome="blocked",
                    reason=result.get("reason"),
                    extra=result,
                    coordinate_state=None,
                )
            return result
        if _async_request_companion_location_refresh is None:
            await self._record_phone_departure_activity(
                profile,
                "location_refresh_command_failed",
                entity_id=profile.get("primary_entity"),
                outcome="failure",
                reason="companion_location_refresh_unavailable",
                coordinate_state=None,
            )
            return {
                "ok": False,
                "requested": False,
                "reason": "companion_location_refresh_unavailable",
                "profile_id": profile.get("id"),
                "no_alarm_action_performed": True,
            }
        capability = preflight["capability"]
        settings = preflight["settings"]
        entity_id = preflight["entity_id"]
        configured_response_window = int(settings.get("refresh_response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["refresh_response_window_seconds"])
        # How long to wait for the phone's answer. This is separate from the
        # command's short TTL: background phones often answer minutes later.
        response_window_seconds = (
            max(configured_response_window, LOCATION_REFRESH_DEBUG_TTL_SECONDS)
            if refresh_mode == "full_debug"
            else configured_response_window
        )
        late_window_seconds = max(
            response_window_seconds,
            int(settings.get("late_refresh_response_window_seconds") or LOCATION_RELIABILITY_DEFAULTS["late_refresh_response_window_seconds"]),
        )
        requested_at = dt_util.utcnow().isoformat()
        request_id = f"location_refresh_{uuid.uuid4().hex[:10]}"
        runtime = self._location_runtime_for(profile.get("id", "")).setdefault("reliability", {})
        trigger_entities = sorted(self._location_refresh_update_trigger_entities(
            profile,
            {
                "entity_id": entity_id,
                "device_id": capability.get("device_id"),
                "ha_device_id": capability.get("ha_device_id"),
                "capability": capability,
            },
            entity_id,
        ))
        runtime["pending_request"] = {
            "id": request_id,
            "reason": reason,
            "force": bool(force_preflight),
            "refresh_mode": refresh_mode,
            "ttl_seconds": ttl_seconds,
            "entity_id": entity_id,
            "requested_at": requested_at,
            "accepted_until": self._location_refresh_accepted_until(requested_at, ttl_seconds),
            "response_window_seconds": response_window_seconds,
            "late_window_seconds": late_window_seconds,
            "status": "awaiting_tracker_update",
            "command_stages": [],
            "device_id": capability.get("device_id"),
            "notify_service": capability.get("notify_service"),
            "ha_device_id": capability.get("ha_device_id"),
            "device_platform": capability.get("platform") or "unknown",
            "capability": capability,
            "last_update_trigger_entities": trigger_entities,
            "last_update_trigger_before": {
                trigger_entity: self._presence_state_value(trigger_entity)
                for trigger_entity in trigger_entities
            },
        }
        runtime["last_refresh_requested_at"] = requested_at
        pending = runtime.get("pending_request") if isinstance(runtime.get("pending_request"), dict) else {}
        request_result = await self._send_location_refresh_stage(
            profile,
            pending,
            capability,
            entity_id=entity_id,
            reason=reason,
            request_id=request_id,
            response_window_seconds=response_window_seconds,
            mode=refresh_mode,
            command="request_location_update",
            command_stage="primary_location_update",
            ttl_seconds=ttl_seconds,
        )
        runtime["pending_request"] = pending
        if not request_result.get("ok"):
            runtime["pending_request"] = None
            runtime["last_result"] = {
                **request_result,
                "status": "request_failed",
                "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
                "command_stages": list(pending.get("command_stages") or []),
            }
            await self._record_phone_departure_activity(
                profile,
                "location_refresh_command_failed",
                entity_id=entity_id,
                outcome="failure",
                reason=request_result.get("reason") or "location_refresh_request_failed",
                extra=request_result,
                coordinate_state=None,
            )
            return {
                **request_result,
                "requested": False,
                "profile_id": profile.get("id"),
                "no_alarm_action_performed": True,
            }
        high_accuracy_was_enabled = False
        if refresh_mode == "full_debug":
            if (
                allow_high_accuracy_pulse
                and str(capability.get("platform") or "").lower() == "android"
                and not self._location_refresh_observed_update(profile, pending)
            ):
                high_accuracy_on = await self._send_location_refresh_stage(
                    profile,
                    pending,
                    capability,
                    entity_id=entity_id,
                    reason=reason,
                    request_id=request_id,
                    response_window_seconds=response_window_seconds,
                    mode=refresh_mode,
                    command="command_high_accuracy_mode",
                    command_stage="android_high_accuracy_on",
                    ttl_seconds=ttl_seconds,
                    high_accuracy_action="force_on",
                )
                high_accuracy_was_enabled = bool(high_accuracy_on.get("ok"))
                runtime["pending_request"] = pending
            if allow_sensor_update_fallback and not self._location_refresh_observed_update(profile, pending):
                await self._send_location_refresh_stage(
                    profile,
                    pending,
                    capability,
                    entity_id=entity_id,
                    reason=reason,
                    request_id=request_id,
                    response_window_seconds=response_window_seconds,
                    mode=refresh_mode,
                    command="command_update_sensors",
                    command_stage="sensor_update_fallback",
                    ttl_seconds=ttl_seconds,
                )
                runtime["pending_request"] = pending
            if high_accuracy_was_enabled and not self._location_refresh_observed_update(profile, pending):
                await self._send_location_refresh_stage(
                    profile,
                    pending,
                    capability,
                    entity_id=entity_id,
                    reason=reason,
                    request_id=request_id,
                    response_window_seconds=response_window_seconds,
                    mode=refresh_mode,
                    command="request_location_update",
                    command_stage="post_high_accuracy_location_update",
                    ttl_seconds=ttl_seconds,
                )
                runtime["pending_request"] = pending
        if pending:
            pending.update({
                "notification_history_id": request_result.get("history_id"),
                "receipt_requested": request_result.get("receipt_requested"),
                "command_accepted_at": dt_util.utcnow().isoformat(timespec="seconds"),
            })
            runtime["pending_request"] = pending
        runtime["last_result"] = {
            **request_result,
            "status": "request_sent",
            "requested_at": requested_at,
            "updated_at": dt_util.utcnow().isoformat(timespec="seconds"),
            "refresh_mode": refresh_mode,
            "ttl_seconds": ttl_seconds,
            "accepted_until": pending.get("accepted_until"),
            "command_stages": list(pending.get("command_stages") or []),
            "response_window_seconds": response_window_seconds,
            "late_window_seconds": late_window_seconds,
        }
        self._schedule_location_refresh_timeout(profile, response_window_seconds, stage="timely")
        await self._record_phone_departure_activity(
            profile,
            "location_refresh_command_accepted",
            entity_id=entity_id,
            outcome="success",
            reason=reason,
            extra={
                "request_id": request_id,
                "notification_history_id": request_result.get("history_id"),
                "receipt_requested": request_result.get("receipt_requested"),
                "response_window_seconds": response_window_seconds,
                "late_window_seconds": late_window_seconds,
                "refresh_mode": refresh_mode,
                "ttl_seconds": ttl_seconds,
                "accepted_until": pending.get("accepted_until"),
                "command_stages": list(pending.get("command_stages") or []),
                "notify_service": capability.get("notify_service"),
                "device_id": capability.get("device_id"),
                "device_platform": capability.get("platform") or "unknown",
                "last_update_trigger_entities": trigger_entities,
                "status": "awaiting_tracker_update",
                "force": bool(force_preflight),
            },
            coordinate_state=None,
        )
        await self._log_location_history(
            profile,
            "location_aware_location_refresh_requested",
            "success",
            reason,
            extra={"request_id": request_id, "entity_id": entity_id, "device_id": capability.get("device_id")},
        )
        if wait:
            # A caller holding an HTTP request never waits the full long window.
            deadline = dt_util.utcnow() + timedelta(
                seconds=min(response_window_seconds, LOCATION_REFRESH_DEBUG_TTL_SECONDS) + 1
            )
            while dt_util.utcnow() < deadline:
                pending = runtime.get("pending_request")
                if not pending or pending.get("timely_missed_at"):
                    break
                await asyncio.sleep(0.5)
        if high_accuracy_was_enabled:
            if not isinstance(pending, dict):
                last_result = runtime.get("last_result") if isinstance(runtime.get("last_result"), dict) else {}
                pending = {
                    "command_stages": list(last_result.get("command_stages") or []),
                    "accepted_until": last_result.get("accepted_until"),
                }
            await self._send_location_refresh_stage(
                profile,
                pending,
                capability,
                entity_id=entity_id,
                reason=reason,
                request_id=request_id,
                response_window_seconds=response_window_seconds,
                mode=refresh_mode,
                command="command_high_accuracy_mode",
                command_stage="android_high_accuracy_off",
                ttl_seconds=ttl_seconds,
                high_accuracy_action="force_off",
            )
            current_pending = runtime.get("pending_request") if isinstance(runtime.get("pending_request"), dict) else None
            if current_pending:
                current_pending["command_stages"] = list(pending.get("command_stages") or [])
                runtime["pending_request"] = current_pending
        return {
            **request_result,
            "requested": True,
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "entity_id": entity_id,
            "request_id": request_id,
            "command": "request_location_update",
            "refresh_mode": refresh_mode,
            "ttl_seconds": ttl_seconds,
            "accepted_until": pending.get("accepted_until"),
            "command_stages": list(pending.get("command_stages") or []),
            "notify_service": capability.get("notify_service"),
            "notify_device_id": capability.get("device_id"),
            "notify_device_name": capability.get("device_name"),
            "notification_history_id": request_result.get("history_id"),
            "receipt_requested": request_result.get("receipt_requested"),
            "last_update_trigger_entities": trigger_entities,
            "response_window_seconds": response_window_seconds,
            "late_window_seconds": late_window_seconds,
            "preflight": preflight,
            "force": bool(force_preflight),
            "no_alarm_action_performed": True,
            "runtime": deepcopy(runtime),
        }

    def _location_profile_still_departed(self, profile: dict, trigger_entity: str | None) -> dict:
        policy = profile.get("trigger_policy") or "specific_person"
        if policy == "everyone_selected":
            if not self._all_profile_entities_away(profile):
                return {"ok": False, "reason": "location_not_everyone_away"}
            for entity_id in self._present_policy_entities(profile):
                radius_check = self._location_grace_radius_check(profile, entity_id)
                if not radius_check.get("ok"):
                    return radius_check
            return {"ok": True}
        entity_id = trigger_entity or profile.get("primary_entity")
        state = self._presence_state_value(entity_id)
        if _location_state_kind(state) == "unsafe":
            return {"ok": False, "reason": "location_state_unsafe", "entity_id": entity_id}
        if not _is_location_away(state):
            return {"ok": False, "reason": "location_not_away", "entity_id": entity_id}
        radius_check = self._location_grace_radius_check(profile, entity_id)
        if not radius_check.get("ok"):
            return radius_check
        return {"ok": True}

    def _resolve_location_departure_actor(
        self,
        profile: dict,
        trigger_entity: str | None,
        episode: dict | None = None,
    ) -> dict:
        """Resolve and snapshot the human identity behind a departure event."""
        entity_id = str((episode or {}).get("trigger_entity") or profile.get("primary_entity") or "").strip()
        if trigger_entity:
            entity_id = str(trigger_entity).strip()
        snapshot_name = str((episode or {}).get("departure_actor_name") or "").strip()
        if snapshot_name and snapshot_name not in {"?", "None", "null"}:
            return {
                "name": snapshot_name,
                "type": str((episode or {}).get("departure_actor_type") or "device"),
                "entity_id": entity_id,
                "trigger_type": str((episode or {}).get("departure_trigger_entity_type") or entity_id.partition(".")[0]),
                "trigger_name": str((episode or {}).get("departure_trigger_name") or (episode or {}).get("trigger_entity_name") or snapshot_name),
                "person_entity_id": str((episode or {}).get("departure_person_entity_id") or ""),
                "person_name": str((episode or {}).get("departure_person_name") or ""),
                "device_entity_id": str((episode or {}).get("departure_device_entity_id") or ""),
                "device_name": str((episode or {}).get("departure_device_name") or ""),
                "source": str((episode or {}).get("departure_actor_source") or "episode_snapshot"),
            }
        diagnostic = self._presence_entity_diagnostic(entity_id, int(profile.get("recent_update_hours") or 24))
        trigger_name = str(diagnostic.get("name") or "").strip()
        if trigger_name == entity_id:
            trigger_name = ""
        trigger_type = entity_id.partition(".")[0]
        person_entity_id = entity_id if trigger_type == "person" else ""
        person_name = trigger_name if person_entity_id else ""
        device_entity_id = entity_id if trigger_type == "device_tracker" else ""
        device_name = trigger_name if device_entity_id else ""

        state_obj = self._presence_state_object(entity_id)
        attrs = getattr(state_obj, "attributes", {}) or {}
        if person_entity_id:
            source_tracker = str(attrs.get("source") or "").strip()
            if source_tracker.startswith("device_tracker."):
                device_entity_id = source_tracker
                tracker_diag = self._presence_entity_diagnostic(source_tracker, int(profile.get("recent_update_hours") or 24))
                candidate = str(tracker_diag.get("name") or "").strip()
                device_name = candidate if candidate != source_tracker else ""
        elif device_entity_id:
            states = getattr(self._hass, "states", None)
            person_states = []
            if states is not None and hasattr(states, "async_all"):
                try:
                    person_states = list(states.async_all("person"))
                except Exception:
                    _LOGGER.debug(
                        "SmartArmTriggerManager could not enumerate person entities while resolving departure actor",
                        exc_info=True,
                    )
                    person_states = []
            elif isinstance(states, dict):
                person_states = [item for key, item in states.items() if str(key).startswith("person.")]
            for person_state in person_states:
                person_attrs = getattr(person_state, "attributes", {}) or {}
                if str(person_attrs.get("source") or "").strip() != entity_id:
                    continue
                person_entity_id = str(getattr(person_state, "entity_id", "") or "")
                person_name = str(person_attrs.get("friendly_name") or person_attrs.get("name") or "").strip()
                if person_name:
                    break

        if person_name:
            return {"name": person_name, "type": "person", "entity_id": person_entity_id or entity_id,
                    "trigger_type": trigger_type, "trigger_name": trigger_name or person_name,
                    "person_entity_id": person_entity_id, "person_name": person_name,
                    "device_entity_id": device_entity_id, "device_name": device_name, "source": "trigger_person" if trigger_type == "person" else "associated_person"}
        if device_name or trigger_name:
            name = device_name or trigger_name
            return {"name": name, "type": "device", "entity_id": device_entity_id or entity_id,
                    "trigger_type": trigger_type, "trigger_name": trigger_name or name,
                    "person_entity_id": "", "person_name": "", "device_entity_id": device_entity_id,
                    "device_name": device_name or name, "source": "trigger_device"}
        for candidate in (
            (episode or {}).get("trigger_entity_name"),
            profile.get("departure_entity_name"),
            profile.get("primary_entity_name"),
            profile.get("entity_name"),
            profile.get("actor_name"),
        ):
            text = str(candidate or "").strip()
            if text and text != entity_id and text not in {"?", "None", "null"}:
                return {"name": text, "type": "profile", "entity_id": entity_id, "trigger_type": trigger_type,
                        "trigger_name": text, "person_entity_id": "", "person_name": "",
                        "device_entity_id": device_entity_id, "device_name": "", "source": "configured_name"}
        for candidate in (profile.get("profile_name"), profile.get("name")):
            text = str(candidate or "").strip()
            if text and text != str(profile.get("id") or ""):
                return {"name": text, "type": "profile", "entity_id": entity_id, "trigger_type": trigger_type,
                        "trigger_name": text, "person_entity_id": "", "person_name": "",
                        "device_entity_id": device_entity_id, "device_name": "", "source": "profile_name"}
        return {"name": "Tracked device", "type": "device", "entity_id": entity_id,
                "trigger_type": trigger_type, "trigger_name": "Tracked device", "person_entity_id": "",
                "person_name": "", "device_entity_id": device_entity_id, "device_name": "", "source": "generic_fallback"}

    def _location_departure_actor_name(self, profile: dict, episode: dict | None = None) -> str:
        return self._resolve_location_departure_actor(
            profile,
            (episode or {}).get("trigger_entity") or profile.get("primary_entity"),
            episode,
        )["name"]

    def _location_action_context(self, action: str, profile: dict, episode: dict | None = None) -> dict:
        mode = str(action or "arm_away").replace("arm_", "", 1)
        mode_key = f"armed_{mode}"
        departure_entity = (episode or {}).get("trigger_entity") or profile.get("primary_entity") or ""
        actor = self._resolve_location_departure_actor(profile, departure_entity, episode)
        subjects = list((episode or {}).get("departure_subject_names") or [actor["name"]])
        return {
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "target_action": action,
            "mode": mode,
            "armed_mode": mode_key,
            "mode_label": mode.replace("_", " ").title(),
            "departure_entity": departure_entity,
            "departure_entity_name": actor["name"],
            "departure_actor": actor["name"],
            "departure_actor_name": actor["name"],
            "departure_actor_type": actor["type"],
            "departure_actor_source": actor["source"],
            "departure_person": actor["person_name"],
            "departure_person_name": actor["person_name"],
            "departure_device": actor["device_name"],
            "departure_device_name": actor["device_name"],
            "departure_trigger_entity": departure_entity,
            "departure_trigger_entity_id": departure_entity,
            "departure_profile": profile.get("name") or "",
            "departure_profile_name": profile.get("name") or "",
            "departure_subject_names": subjects,
            "departure_subjects": ", ".join(subjects),
            "departure_subject_count": len(subjects),
            "departure_action_type": "quick_arm" if profile.get("behavior") == "quick_arm_prompt" else profile.get("behavior") or "auto_arm",
            "departure_trigger_policy": (episode or {}).get("departure_trigger_policy") or profile.get("trigger_policy") or "specific_person",
            "departure_episode_id": (episode or {}).get("id") or "",
            "departure_home_zone_name": (episode or {}).get("departure_home_zone_name") or "Home",
            "requested_mode": mode_key,
            "requested_mode_label": mode.replace("_", " ").title(),
            "episode_id": (episode or {}).get("id") or "",
        }

    def _phone_arming_device_ids(self) -> list[str]:
        """Enabled devices of every enabled rule that can arm or prompt."""
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        devices = notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}
        mobile = self._storage.data.get("mobile_app", {}) if hasattr(self._storage, "data") else {}
        registrations = mobile.get("devices", {}) if isinstance(mobile, dict) else {}
        found: list[str] = []
        for profile in self._location_profiles():
            if not profile.get("enabled", True) or profile.get("behavior") == "monitor_only":
                continue
            members = list(self._resolve_location_notification_target(profile).get("device_ids") or [])
            owner = registrations.get(str(profile.get("owner_device_id") or "")) if isinstance(registrations, dict) else None
            if isinstance(owner, dict) and owner.get("native_target_id"):
                members.append(str(owner["native_target_id"]))
            for device_id in members:
                if device_id not in found and notification_target_is_enabled(devices.get(device_id)):
                    found.append(device_id)
        return found

    def _location_armed_recipient_ids(self, profile: dict, route_device_ids: list[str]) -> list[str]:
        """Who is told that this rule armed the alarm.

        The rule's own devices are the "initiator". A choice that resolves to
        nobody still tells them, so an arm is never announced to no one.
        """
        recipients = self._location_confirmation_target_ids(
            profile, route_device_ids=route_device_ids,
        )
        return recipients or list(route_device_ids)

    def location_departure_context(self, profile_id: str, episode_id: str | None = None) -> dict:
        """Who left and which rule, for a result sent after the episode ended."""
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {}
        runtime = self._location_runtime.get(profile_id) or {}
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        if episode is not None and str(episode.get("id") or "") != str(episode_id or ""):
            episode = None
        return self._location_action_context(profile.get("target_action") or "arm_away", profile, episode)

    def _one_target_per_phone(self, target_ids) -> tuple[list[str], dict[str, str]]:
        """These targets once per phone, and the Companion copy each RUBISE one replaces."""
        ids = [str(item) for item in target_ids]
        fallbacks = _same_phone_fallbacks(self._storage, ids) if _same_phone_fallbacks is not None else {}
        left_out = set(fallbacks.values())
        return [item for item in ids if item not in left_out], fallbacks

    async def async_notify_quick_arm_armed(self, profile_id: str, *, acting_device_id: str) -> set[str]:
        """Tell the other recipients; the acting phone gets its own confirmation."""
        profile = self._get_location_profile(profile_id)
        if not profile:
            return set()
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        # Both apps on the phone that answered already know.
        acting = _same_phone_target_ids(notifications.get("devices"), [acting_device_id])
        recipients = [
            device_id
            for device_id in self._location_armed_recipient_ids(profile, [acting_device_id])
            if device_id not in acting
        ]
        if not recipients:
            return set()
        runtime = self._location_runtime.get(profile_id) or {}
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        return await self._send_location_confirmation(
            profile,
            episode,
            event_type="phone_departure_arm_success",
            target_device_ids=recipients,
            result={"ok": True, "action": profile.get("target_action") or "arm_away"},
        )

    def _location_confirmation_target_ids(
        self,
        profile: dict,
        initiator_device_id: str | None = None,
        *,
        route_device_ids: list[str] | None = None,
    ) -> list[str]:
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        devices = notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}
        groups = notifications.get("groups", {}) if isinstance(notifications.get("groups"), dict) else {}
        route = str(profile.get("confirmation_route") or LOCATION_CONFIRMATION_DEFAULT_ROUTE)
        selected = [str(item or "").strip() for item in profile.get("confirmation_targets") or [] if str(item or "").strip()]
        if route == "initiator_only" and not selected:
            route = LOCATION_CONFIRMATION_DEFAULT_ROUTE
        target_ids: list[str] = []

        def add_device(device_id: str | None) -> None:
            device_id = str(device_id or "").strip()
            if (
                device_id
                and device_id not in target_ids
                and isinstance(devices.get(device_id), dict)
                and notification_target_is_enabled(devices.get(device_id))
            ):
                target_ids.append(device_id)

        def add_initiator() -> None:
            if route_device_ids is not None:
                for device_id in route_device_ids:
                    add_device(device_id)
            else:
                add_device(initiator_device_id or profile.get("quick_arm_device_id"))

        def add_selected(item: str) -> None:
            if item.startswith("group:"):
                group_id = item.split(":", 1)[1]
                for device_id in groups.get(group_id, []) if isinstance(groups.get(group_id), list) else []:
                    add_device(device_id)
                return
            if item.startswith("device:"):
                add_device(item.split(":", 1)[1])
                return
            if item in groups:
                for device_id in groups.get(item, []) if isinstance(groups.get(item), list) else []:
                    add_device(device_id)
                return
            add_device(item)

        if route == LOCATION_CONFIRMATION_DEFAULT_ROUTE:
            add_initiator()
            for device_id in self._phone_arming_device_ids():
                add_device(device_id)
        if route in {"initiator_only", "initiator_plus_selected"}:
            add_initiator()
        if route in {"initiator_plus_selected", "selected"}:
            for item in selected:
                add_selected(item)
        if route == "all_enabled":
            for device_id, device in devices.items():
                # The sender adds the mirrors that repeat this event.
                if _is_notification_mirror is None or not _is_notification_mirror(device_id, device):
                    add_device(device_id)
        return target_ids

    def _resolve_location_notification_target(
        self,
        profile: dict,
        *,
        target: dict | None = None,
    ) -> dict:
        notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
        devices = notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}
        groups = notifications.get("groups", {}) if isinstance(notifications.get("groups"), dict) else {}
        route = _normalize_location_notification_target(
            target if target is not None else profile.get("notification_target"),
            profile.get("quick_arm_device_id"),
        )
        if not _location_notification_target_has_entries(route):
            return {"ok": False, "reason": "notification_target_required", "device_ids": [], "target": route}

        target_ids: list[str] = []

        def add_device(device_id: str | None) -> None:
            device_id = str(device_id or "").strip()
            device = devices.get(device_id)
            if device_id and notification_target_is_enabled(device) and device_id not in target_ids:
                target_ids.append(device_id)

        for device_id in route.get("devices") or []:
            add_device(device_id)
        for group_id in route.get("groups") or []:
            group_id = str(group_id or "").strip()
            members = [
                device_id
                for device_id in groups.get(group_id, []) if isinstance(groups.get(group_id, []), list)
            ] if group_id != "all" else list(devices.keys())
            for device_id in members:
                add_device(device_id)

        if not target_ids:
            return {"ok": False, "reason": "notification_target_unavailable", "device_ids": [], "target": route}
        return {"ok": True, "reason": None, "device_ids": target_ids, "target": route}

    def _resolve_location_quick_arm_target(self, profile: dict) -> dict:
        """Resolve the one app device explicitly assigned to Quick Arm."""
        device_id = str(profile.get("quick_arm_device_id") or "").strip()
        if not device_id:
            return {
                "ok": False,
                "reason": "quick_arm_device_required",
                "device_ids": [],
                "target": {"devices": [], "groups": []},
            }
        resolved = self._resolve_location_notification_target(
            profile,
            target={"devices": [device_id], "groups": []},
        )
        if not resolved.get("ok"):
            return {**resolved, "reason": "quick_arm_device_unavailable"}
        if profile.get("quick_arm_authentication") == "no_pin":
            notifications = self._storage.data.get("notifications", {}) if hasattr(self._storage, "data") else {}
            devices = notifications.get("devices", {}) if isinstance(notifications.get("devices"), dict) else {}
            device = devices.get(device_id) if isinstance(devices.get(device_id), dict) else {}
            security = device.get("companion_security") if isinstance(device.get("companion_security"), dict) else {}
            expected_user_id = str(profile.get("assigned_user_id") or "").strip()
            actual_user_id = str(security.get("assigned_user_id") or "").strip()
            if not expected_user_id or actual_user_id != expected_user_id:
                return {
                    "ok": False,
                    "reason": "quick_arm_device_assignment_mismatch",
                    "device_ids": [],
                    "target": resolved.get("target"),
                }
        return resolved

    async def _send_location_notification(
        self,
        event_type: str,
        profile: dict,
        episode: dict | None,
        *,
        target_device_id: str | None = None,
        target_device_ids: list[str] | None = None,
        extra_context: dict | None = None,
    ) -> set[str]:
        if _async_send_notification is None:
            return set()
        action = profile.get("target_action") or "arm_away"
        context = {
            **self._location_action_context(action, profile, episode),
            "source": "phone_departure_arming",
            **(extra_context or {}),
        }
        try:
            if target_device_ids is not None:
                # Each phone and each mirror is one delivery, so a mirror goes
                # out once and one failed phone cannot lose the others.
                device_ids, fallbacks = self._one_target_per_phone(target_device_ids)
                mirror_ids = [
                    delivery_id
                    for delivery_id in (
                        _independent_delivery_ids(self._storage, event_type, context, device_ids)
                        if _independent_delivery_ids is not None else ()
                    )
                    if delivery_id not in device_ids and delivery_id not in fallbacks.values()
                ]
                sent: set[str] = set()
                for delivery_id in [*device_ids, *mirror_ids]:
                    try:
                        sent.update(await _async_send_notification(
                            self._hass,
                            self._storage,
                            event_type,
                            context,
                            target_device_id=delivery_id,
                            _include_mirrors=False,
                            **({"_companion_fallback": fallbacks[delivery_id]} if delivery_id in fallbacks else {}),
                        ))
                    except Exception as exc:  # noqa: BLE001
                        _LOGGER.warning(
                            "SmartArmTriggerManager location notification target failed event=%s error_type=%s",
                            event_type,
                            type(exc).__name__,
                        )
                return sent
            return await _async_send_notification(
                self._hass,
                self._storage,
                event_type,
                context,
                target_device_id=target_device_id,
            )
        except Exception as exc:  # noqa: BLE001
            _LOGGER.warning(
                "SmartArmTriggerManager failed to send location notification event=%s profile=%s: %s",
                event_type,
                profile.get("id"),
                exc,
            )
            return set()

    async def _send_location_confirmation(
        self,
        profile: dict,
        episode: dict | None,
        *,
        event_type: str,
        initiator_device_id: str | None = None,
        result: dict | None = None,
        target_device_ids: list[str] | None = None,
    ) -> set[str]:
        sent: set[str] = set()
        alarm_result = (result or {}).get("alarm_result") if isinstance((result or {}).get("alarm_result"), dict) else (result or {})
        reason = (result or {}).get("reason") or alarm_result.get("reason")
        current_mode = alarm_result.get("state") or alarm_result.get("current_mode") or self._current_alarm_state()
        device_ids = target_device_ids if target_device_ids is not None else self._location_confirmation_target_ids(profile, initiator_device_id)
        sent.update(await self._send_location_notification(
            event_type,
            profile,
            episode,
            target_device_ids=list(device_ids),
            extra_context={
                "alarm_result": deepcopy(result or {}),
                "reason": reason or "",
                "current_mode": current_mode or "",
            },
        ))
        return sent

    async def _send_location_quick_arm_prompt(
        self,
        profile: dict,
        episode: dict,
        *,
        target_device_ids: list[str] | None = None,
    ) -> dict:
        if target_device_ids is None:
            route = self._resolve_location_quick_arm_target(profile)
            target_device_ids = list(route.get("device_ids") or [])
        if not target_device_ids:
            return {
                "ok": False,
                "would_arm": False,
                "prompt_sent": False,
                "reason": "notification_target_required",
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        sent = await self._send_location_notification(
            "phone_departure_quick_arm_prompt",
            profile,
            episode,
            target_device_ids=target_device_ids,
            extra_context={
                "quick_arm_authentication": profile.get("quick_arm_authentication") or "pin_required",
                "assigned_user_id": profile.get("assigned_user_id") or "",
            },
        )
        ok = bool(set(target_device_ids) & set(sent))
        return {
            "ok": ok,
            "would_arm": False,
            "prompt_sent": ok,
            "target_device_ids": target_device_ids,
            "action": profile.get("target_action") or "arm_away",
            "reason": None if ok else "quick_arm_prompt_failed",
            "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
        }

    async def async_execute_location_episode(self, profile_id: str) -> dict:
        async with self._location_arm_lock:
            return await self._execute_location_episode_locked(profile_id)

    def _location_episode_current(self, runtime: dict, episode: dict) -> bool:
        if runtime.get("episode") is not episode or episode.get("completed"):
            return False
        if episode.get("trigger_source") == "wifi" or episode.get("wifi_departed_at"):
            return self._location_wifi_episode_current(runtime, episode)
        return True

    def _location_wifi_episode_current(self, runtime: dict, episode: dict) -> bool:
        departed = parse_utc_timestamp(episode.get("wifi_departed_at"))
        if (not departed or self._wifi_evidence_superseded(runtime, departed)
                or episode.get("wifi_departed_at") != runtime.get("wifi_departed_at")):
            return False
        authority = self._location_wifi_authority.get(episode.get("profile_id"))
        if authority and authority[0] == episode.get("wifi_departed_at"):
            try:
                if not authority[1]():
                    return False
            except Exception:
                return False
        return True

    def _home_wifi_hold_until(self, profile: dict, runtime: dict, episode: dict) -> datetime | None:
        """When a phone's "still on home Wi-Fi" report stops holding this arm.

        Missing or old evidence never blocks: a phone that really left may be
        unable to report anything, and that departure must still arm.
        """
        if episode.get("trigger_source") == "wifi" or profile.get("behavior") == "monitor_only":
            return None
        reporting = self._device_reporting(str(profile.get("owner_device_id") or ""))
        if not reporting or reporting.get("block_arm_on_home_wifi") is False:
            return None
        confirmed = parse_utc_timestamp(runtime.get("home_wifi_confirmed_at"))
        started = parse_utc_timestamp(episode.get("started_at"))
        if not confirmed or not started:
            return None
        confirmed = dt_util.as_utc(confirmed)
        earliest = dt_util.as_utc(started) - timedelta(seconds=LOCATION_HOME_WIFI_CONFIRM_LEAD_SECONDS)
        if confirmed < earliest:
            return None
        left = parse_utc_timestamp(runtime.get("wifi_left_at"))
        if left and dt_util.as_utc(left) >= confirmed:
            return None
        # The phone repeats its report with each away sample, so the hold must
        # outlast one reporting interval.
        minutes = reporting.get("interval_minutes") if reporting.get("mode") == "interval" else 15
        hold = max(
            LOCATION_HOME_WIFI_MIN_HOLD_SECONDS,
            min(LOCATION_HOME_WIFI_MAX_HOLD_SECONDS, int(minutes or 15) * 60 + 120),
        )
        until = confirmed + timedelta(seconds=hold)
        return until if until > dt_util.utcnow() else None

    async def _hold_for_home_wifi(self, profile: dict, episode: dict, until: datetime) -> dict:
        profile_id = profile["id"]
        first_hold = not episode.get("home_wifi_hold")
        episode["home_wifi_hold"] = True
        episode["status"] = "pending"
        # A config reload restores this as the episode's next evaluation.
        episode["execute_at"] = until.isoformat(timespec="seconds")
        result = {
            "ok": False, "would_arm": False, "reason": "location_on_home_wifi",
            "retry_at": episode["execute_at"],
        }
        episode["result"] = result
        self._remember_location_evaluation(profile, result)
        episode_id = episode.get("id")
        handle_ref: dict[str, object] = {}

        @ha_callback
        def _recheck(_now: datetime) -> None:
            if self._location_handles.get(profile_id) is handle_ref.get("handle"):
                self._location_handles.pop(profile_id, None)
            current = self._location_runtime_for(profile_id).get("episode")
            if isinstance(current, dict) and current.get("id") == episode_id:
                self._schedule_callback_result(self.async_execute_location_episode(profile_id))

        old = self._location_handles.pop(profile_id, None)
        if old:
            try:
                old()
            except Exception:  # noqa: BLE001 - the callback re-checks the episode id
                _LOGGER.debug("Smart Arm could not replace a home Wi-Fi hold timer", exc_info=True)
        handle = async_track_point_in_time(self._hass, _recheck, until)
        handle_ref["handle"] = handle
        self._location_handles[profile_id] = handle
        if first_hold:
            trigger_entity = episode.get("trigger_entity") or profile.get("primary_entity")
            await self._record_phone_departure_activity(
                profile,
                "arm_request_blocked",
                episode=episode,
                entity_id=trigger_entity,
                outcome="blocked",
                reason="location_on_home_wifi",
                extra=result,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
        return result

    def _location_departure_evidence(self, profile: dict, runtime: dict, episode: dict) -> dict:
        wifi = profile.get("wifi_arming") or {}
        wifi_dependent = (episode.get("trigger_source") == "wifi" or episode.get("wifi_departed_at")
                          or (wifi.get("enabled") and wifi.get("mode") in {"wifi_only", "wifi_and_location"}))
        if wifi_dependent:
            if not wifi.get("enabled") or not self._location_wifi_episode_current(runtime, episode):
                return {"ok": False, "reason": "location_wifi_not_departed"}
            departed = parse_utc_timestamp(episode.get("wifi_departed_at"))
            age = (dt_util.utcnow() - departed).total_seconds()
            if not 0 <= age <= LOCATION_WIFI_EVIDENCE_MAX_AGE_SECONDS:
                return {"ok": False, "reason": "wifi_evidence_out_of_window"}
            if wifi.get("mode") in {"wifi_only", "wifi_or_location"} and episode.get("trigger_source") == "wifi":
                return {"ok": True}
            if wifi.get("mode") != "wifi_and_location" or not self._wifi_departure_current(runtime):
                return {"ok": False, "reason": "location_wifi_not_departed"}
        return self._location_profile_still_departed(profile, episode.get("trigger_entity"))

    def location_quick_arm_status(
        self, profile_id: str, episode_id: str, *, target_action: str,
        target_device_id: str | None = None, authentication: str | None = None,
    ) -> dict:
        """Revalidate a notification's live episode without using a status copy."""
        if str(episode_id).startswith(LOCATION_ARM_OFFER_PREFIX):
            return self._location_arm_offer_status(
                profile_id, episode_id, target_action=target_action,
                target_device_id=target_device_id, authentication=authentication,
            )
        profile = self._get_location_profile(profile_id)
        runtime = self._location_runtime.get(profile_id, {})
        episode = runtime.get("episode")
        if (not self._active or self._tearing_down or not profile or not isinstance(episode, dict)
                or str(episode.get("id") or "") != episode_id or episode.get("suppressed")
                or (episode.get("completed") and episode.get("status") != "prompt_sent")
                or profile.get("behavior") != "quick_arm_prompt"
                or profile.get("target_action") != target_action
                or (target_device_id is not None and profile.get("quick_arm_device_id") != target_device_id)
                or (authentication is not None and profile.get("quick_arm_authentication") != authentication)):
            return {"ok": False, "reason": "stale_departure_episode"}
        route = self._resolve_location_quick_arm_target(profile)
        if not route.get("ok"):
            return route
        precheck = self._location_prechecks(
            profile, departing_entity=episode.get("trigger_entity"),
            trigger_source=episode.get("trigger_source") or "location",
        )
        return precheck if not precheck.get("ok") else self._location_departure_evidence(profile, runtime, episode)

    async def _execute_location_episode_locked(self, profile_id: str) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {"ok": False, "error": "profile_not_found"}
        runtime = self._location_runtime_for(profile_id)
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        if not episode:
            return {"ok": False, "error": "no_location_episode"}
        if not self._location_episode_current(runtime, episode):
            return {"ok": False, "reason": "location_episode_cancelled"}
        paused = await self._pause_for_absence(profile)
        if paused is not None:
            return paused  # Its person was marked Absent after it started.
        trigger_entity = episode.get("trigger_entity") or profile.get("primary_entity")
        outstanding = self._household_refresh_outstanding(episode)
        deadline = self._household_wait_deadline(episode)
        if outstanding and deadline is not None and dt_util.utcnow() < deadline:
            # Fresh answers are on their way; decide when they arrive, or at
            # the bounded deadline with whatever arrived.
            episode["status"] = "awaiting_household"
            handle_ref: dict[str, object] = {}
            episode_id = episode.get("id")

            @ha_callback
            def _deadline(_now: datetime) -> None:
                if self._location_handles.get(profile_id) is handle_ref.get("handle"):
                    self._location_handles.pop(profile_id, None)
                current = self._location_runtime_for(profile_id).get("episode")
                if isinstance(current, dict) and current.get("id") == episode_id:
                    current["peer_refresh_deadline_passed"] = True
                    self._schedule_callback_result(self.async_execute_location_episode(profile_id))

            old = self._location_handles.pop(profile_id, None)
            if old:
                try:
                    old()
                except Exception:  # noqa: BLE001 - the callback re-checks the episode id
                    _LOGGER.debug("Smart Arm could not replace a household wait timer", exc_info=True)
            handle = async_track_point_in_time(self._hass, _deadline, deadline)
            handle_ref["handle"] = handle
            self._location_handles[profile_id] = handle
            result = {"ok": False, "would_arm": False, "reason": "awaiting_household_refresh", "waiting_for": len(outstanding)}
            self._remember_location_evaluation(profile, result)
            return result
        if episode.get("status") == "awaiting_household":
            episode["status"] = "pending"
        home_wifi_until = self._home_wifi_hold_until(profile, runtime, episode)
        if home_wifi_until is not None:
            return await self._hold_for_home_wifi(profile, episode, home_wifi_until)
        episode.pop("home_wifi_hold", None)
        # A "Wi-Fi and location" rule still missing its Wi-Fi half waits for that first.
        wifi_rule = profile.get("wifi_arming") or {}
        if not (episode.get("trigger_source") != "wifi" and wifi_rule.get("enabled")
                and wifi_rule.get("mode") == "wifi_and_location" and not self._wifi_departure_current(runtime)):
            if (episode.get("trigger_source") != "wifi" and not self._profile_waits_for_location(profile)
                    and self._fresh_fix_proves_home(profile, episode.get("trigger_entity"),
                                                    episode.get("trigger_fix_at") or episode.get("started_at"))):
                result = {"ok": False, "would_arm": False, "reason": "location_not_away"}
                self._remember_location_evaluation(profile, result)
                await self._reset_location_episode(profile, reason="returned_home")
                return result
            verdict = self._departure_fix_verdict(profile, episode)
            # Anything else that ends this departure, such as a manual arm,
            # still ends it below instead of waiting behind the hold.
            if (not verdict.get("ok")
                    and self._location_departure_evidence(profile, runtime, episode).get("ok")
                    and self._location_prechecks(
                        profile, departing_entity=episode.get("trigger_entity"),
                        trigger_source=episode.get("trigger_source") or "location",
                    ).get("ok")):
                return await self._hold_for_departure_fix(profile, episode, verdict)
            episode.pop("fix_hold", None)
        await self._record_phone_departure_activity(
            profile,
            "departure_grace_completed",
            episode=episode,
            entity_id=trigger_entity,
            outcome="info",
            reason="grace_completed",
            coordinate_state=self._presence_state_object(trigger_entity or ""),
        )
        wifi_sourced = episode.get("trigger_source") == "wifi"
        if not self._location_episode_current(runtime, episode):
            return {"ok": False, "reason": "location_episode_cancelled"}
        wifi = profile.get("wifi_arming") or {}
        if (
            not wifi_sourced
            and wifi.get("enabled")
            and wifi.get("mode") == "wifi_and_location"
            and not self._wifi_departure_current(runtime)
        ):
            # The location half is done; the Wi-Fi half completes it later.
            episode["status"] = "awaiting_wifi"
            result = {"ok": False, "would_arm": False, "reason": "location_wifi_not_departed"}
            episode["result"] = result
            self._remember_location_evaluation(profile, result)
            return result
        if not wifi_sourced and wifi.get("enabled") and wifi.get("mode") == "wifi_and_location":
            episode["wifi_departed_at"] = runtime.get("wifi_departed_at")
        still_departed = self._location_departure_evidence(profile, runtime, episode)
        if not still_departed.get("ok"):
            episode["status"] = "blocked"
            episode["completed"] = True
            episode["result"] = still_departed
            self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, **still_departed})
            await self._record_phone_departure_activity(
                profile,
                "departure_grace_cancelled",
                episode=episode,
                entity_id=trigger_entity,
                outcome="cancelled",
                reason=still_departed.get("reason"),
                extra=still_departed,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
            return still_departed
        precheck = self._location_prechecks(
            profile,
            departing_entity=episode.get("trigger_entity"),
            trigger_source=episode.get("trigger_source") or "location",
        )
        if not precheck.get("ok"):
            episode["status"] = "blocked"
            episode["completed"] = True
            episode["result"] = precheck
            self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, **precheck})
            await self._record_phone_departure_activity(
                profile,
                "arm_request_skipped_already_armed" if precheck.get("reason") == "location_alarm_not_disarmed" else "arm_request_blocked",
                episode=episode,
                entity_id=trigger_entity,
                outcome="blocked",
                reason=precheck.get("reason"),
                extra=precheck,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
            return precheck
        action = profile.get("target_action") or "arm_away"
        behavior = profile.get("behavior") or "auto_arm"
        claim = self._household_claim_active(episode)
        # An arm supersedes everything; a prompt only supersedes other prompts,
        # so a household member's automatic arm is never dropped for a prompt.
        if claim and behavior != "monitor_only" and (
            claim.get("kind") == "armed" or behavior == "quick_arm_prompt"
        ):
            return await self._supersede_location_episode(profile, episode, claim)
        if behavior == "monitor_only":
            result = {
                "ok": True,
                "would_arm": False,
                "monitor_only": True,
                "action": action,
                "reason": "monitor_only",
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
            episode["completed"] = True
            episode["status"] = "monitored"
            episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
            episode["result"] = deepcopy(result)
            self._remember_location_evaluation(profile, result)
            await self._record_phone_departure_activity(
                profile,
                "arm_request_blocked",
                episode=episode,
                entity_id=trigger_entity,
                outcome="skipped",
                reason=result.get("reason"),
                extra=result,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
            await self._log_location_history(profile, "location_aware_monitor_only_completed", "success", result.get("reason"), extra=result)
            return result

        route_status = (
            self._resolve_location_quick_arm_target(profile)
            if behavior == "quick_arm_prompt"
            else self._resolve_location_notification_target(profile)
        )
        if not route_status.get("ok"):
            result = {
                "ok": False,
                "would_arm": False,
                "action": action,
                "reason": route_status.get("reason") or "notification_target_unavailable",
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
            episode["completed"] = True
            episode["status"] = "failed"
            episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
            episode["result"] = deepcopy(result)
            self._remember_location_evaluation(profile, result)
            await self._record_phone_departure_activity(
                profile,
                "profile_needs_attention",
                episode=episode,
                entity_id=trigger_entity,
                outcome="blocked",
                reason=result.get("reason"),
                extra=result,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
            await self._log_location_history(
                profile,
                "location_aware_notification_target_unavailable",
                "failure",
                result.get("reason"),
                extra=result,
            )
            return result
        route_device_ids = list(route_status.get("device_ids") or [])

        if behavior == "quick_arm_prompt":
            if not self._location_episode_current(runtime, episode):
                return {"ok": False, "reason": "location_episode_cancelled"}
            result = await self._send_location_quick_arm_prompt(profile, episode, target_device_ids=route_device_ids)
            if result.get("ok"):
                self._claim_household(profile, episode, "prompt")
            episode["completed"] = True
            episode["status"] = "prompt_sent" if result.get("ok") else "failed"
            episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
            episode["result"] = deepcopy(result)
            self._remember_location_evaluation(profile, result)
            await self._record_phone_departure_activity(
                profile,
                "quick_arm_prompt_sent",
                episode=episode,
                entity_id=trigger_entity,
                outcome="success" if result.get("ok") else "failure",
                reason=result.get("reason"),
                extra=result,
                coordinate_state=self._presence_state_object(trigger_entity or ""),
            )
            await self._log_location_history(
                profile,
                "location_aware_quick_arm_prompt_sent" if result.get("ok") else "location_aware_quick_arm_prompt_failed",
                "success" if result.get("ok") else "failure",
                result.get("reason"),
                extra=result,
            )
            return result

        alarm_entity = self._alarm_entity

        def departure_execution_guard() -> str | None:
            try:
                current_profile = self._get_location_profile(profile_id)
                integration = getattr(self._hass, "data", {}).get(DOMAIN, {})
                if (not self._active or self._tearing_down or self._alarm_entity is not alarm_entity
                        or integration.get("smart_arm_triggers", self) is not self
                        or integration.get("alarm_entity", alarm_entity) is not alarm_entity
                        or self._location_runtime.get(profile_id) is not runtime
                        or not self._location_episode_current(runtime, episode) or not current_profile
                        or current_profile.get("revision") != profile.get("revision")
                        or location_profile_content(current_profile) != location_profile_content(profile)):
                    return "location_episode_cancelled"
                precheck = self._location_prechecks(
                    current_profile, departing_entity=episode.get("trigger_entity"),
                    trigger_source=episode.get("trigger_source") or "location",
                )
                if not precheck.get("ok"):
                    return precheck.get("reason") or "location_episode_cancelled"
                evidence = self._location_departure_evidence(current_profile, runtime, episode)
                if not evidence.get("ok"):
                    return evidence.get("reason") or "location_episode_cancelled"
                route = self._resolve_location_notification_target(current_profile)
                return None if route.get("ok") else route.get("reason") or "notification_target_unavailable"
            except Exception:
                return "location_episode_cancelled"

        await self._record_phone_departure_activity(
            profile,
            "auto_arm_requested",
            episode=episode,
            entity_id=trigger_entity,
            outcome="pending",
            reason="departure_grace_completed",
            extra={"target_action": action, "target_device_ids": route_device_ids},
            coordinate_state=self._presence_state_object(trigger_entity or ""),
        )
        try:
            if guard_reason := departure_execution_guard():
                refused = {"ok": False, "would_arm": False, "action": action, "reason": guard_reason}
                # Left open, this episode would block every later departure
                # until the phone came home, with nothing in history to say why.
                if self._location_episode_current(runtime, episode):
                    episode["status"] = "blocked"
                    episode["completed"] = True
                    episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
                    episode["result"] = deepcopy(refused)
                    self._remember_location_evaluation(profile, refused)
                    await self._record_phone_departure_activity(
                        profile,
                        "arm_request_blocked",
                        episode=episode,
                        entity_id=trigger_entity,
                        outcome="blocked",
                        reason=guard_reason,
                        extra=refused,
                        coordinate_state=self._presence_state_object(trigger_entity or ""),
                    )
                return refused
            command_result = await alarm_entity.async_execute_card_command(
                action,
                code=None,
                source="location_aware_auto_arm",
                request_id=f"location_arm_{profile_id}_{episode.get('id')}",
                source_context={
                    **self._location_action_context(action, profile, episode),
                    "source": "location_aware_auto_arm",
                    "source_id": profile_id,
                    "source_name": profile.get("name"),
                    "profile_id": profile_id,
                    "profile_name": profile.get("name"),
                    "departure_entity": episode.get("trigger_entity"),
                },
                execution_guard=departure_execution_guard,
            )
            ok = bool(command_result.get("accepted"))
            result = {
                "ok": ok,
                "would_arm": ok,
                "action": action,
                "alarm_result": command_result,
                "reason": None if ok else command_result.get("reason") or "alarm_action_failed",
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        except Exception as exc:
            result = {
                "ok": False,
                "would_arm": False,
                "action": action,
                "reason": "alarm_action_failed",
                "error_type": type(exc).__name__,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        if result.get("ok"):
            self._claim_household(profile, episode, "armed")
        episode["completed"] = True
        episode["status"] = "armed" if result.get("ok") else "failed"
        episode["completed_at"] = dt_util.utcnow().isoformat(timespec="seconds")
        episode["result"] = deepcopy(result)
        self._remember_location_evaluation(profile, result)
        history_event = "arm_request_accepted" if result.get("ok") else (
            "arm_request_skipped_already_armed" if result.get("reason") == "already_armed" else "arm_request_failed"
        )
        await self._record_phone_departure_activity(
            profile,
            history_event,
            episode=episode,
            entity_id=trigger_entity,
            outcome="success" if result.get("ok") else ("skipped" if result.get("reason") == "already_armed" else "failure"),
            reason=result.get("reason"),
            extra=result,
            coordinate_state=self._presence_state_object(trigger_entity or ""),
        )
        if result.get("ok"):
            await self._send_location_confirmation(
                profile,
                episode,
                event_type="phone_departure_arm_success",
                initiator_device_id=profile.get("quick_arm_device_id"),
                target_device_ids=self._location_armed_recipient_ids(profile, route_device_ids),
                result=result,
            )
        elif result.get("reason") == "already_armed":
            await self._send_location_confirmation(
                profile,
                episode,
                event_type="phone_departure_arm_blocked",
                initiator_device_id=profile.get("quick_arm_device_id"),
                target_device_ids=route_device_ids,
                result=result,
            )
        elif not result.get("ok"):
            await self._send_location_confirmation(
                profile,
                episode,
                event_type="phone_departure_arm_failed",
                initiator_device_id=profile.get("quick_arm_device_id"),
                target_device_ids=route_device_ids,
                result=result,
            )
        await self._log_location_history(profile, "location_aware_auto_arm_completed" if result.get("ok") else "location_aware_auto_arm_failed", "success" if result.get("ok") else "failure", result.get("reason"), extra=result)
        return result

    @staticmethod
    def _wifi_evidence_superseded(runtime: dict, left_at: datetime) -> bool:
        returned = parse_utc_timestamp(runtime.get("wifi_returned_at"))
        boundaries = (parse_utc_timestamp(runtime.get(key)) for key in ("wifi_left_at", "wifi_departed_at"))
        return bool((returned and left_at <= returned) or any(
            boundary and left_at < boundary for boundary in boundaries
        ))

    async def _advance_wifi_left_boundary(self, profile: dict, runtime: dict, left_at: datetime) -> None:
        runtime["wifi_left_at"] = left_at.isoformat()
        departed = parse_utc_timestamp(runtime.get("wifi_departed_at"))
        if departed and left_at > departed:
            runtime.pop("wifi_departed_at", None)
            self._location_wifi_authority.pop(profile["id"], None)
            episode = runtime.get("episode")
            if isinstance(episode, dict) and not episode.get("completed") and episode.get("wifi_departed_at"):
                await self._reset_location_episode(profile, reason="wifi_departure_superseded")

    def _wifi_departure_current(self, runtime: dict) -> bool:
        departed = parse_utc_timestamp(runtime.get("wifi_departed_at")) if runtime.get("wifi_departed_at") else None
        if not departed or self._wifi_evidence_superseded(runtime, departed):
            return False
        age = (dt_util.utcnow() - dt_util.as_utc(departed)).total_seconds()
        return 0 <= age <= LOCATION_WIFI_PAIRING_WINDOW_SECONDS

    async def async_handle_wifi_evidence(self, profile_id: str, evidence: dict, *, authorization_check=None) -> dict:
        """Evaluate a phone's Wi-Fi report. The server alone decides to arm.

        ``evidence`` is already authenticated and ownership-checked by the
        mobile service: {"kind": "departed"|"returned", "request_id",
        "left_at", "grace_seconds"}.
        """
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {"ok": False, "reason": "profile_not_found"}
        runtime = self._location_runtime_for(profile_id)
        if authorization_check is not None and not authorization_check():
            return {"ok": False, "reason": "wifi_authority_changed"}
        seen = runtime.setdefault("wifi_requests", {})
        request_id = str(evidence.get("request_id") or "")
        if request_id and request_id in seen:
            if seen[request_id].get("reason") != "wifi_grace_not_elapsed":
                return deepcopy(seen[request_id])
            seen.pop(request_id)
        result = await self._evaluate_wifi_evidence(profile, runtime, evidence, authorization_check=authorization_check)
        # Elapsed time can change on a stable-ID retry. Successful/terminal
        # outcomes remain deduplicated, including uncertain successful replies.
        if request_id and result.get("reason") != "wifi_grace_not_elapsed":
            seen[request_id] = deepcopy(result)
            while len(seen) > 32:
                seen.pop(next(iter(seen)))
        return result

    async def _evaluate_wifi_evidence(self, profile: dict, runtime: dict, evidence: dict, *, authorization_check=None) -> dict:
        if authorization_check is not None and not authorization_check():
            return {"ok": False, "reason": "wifi_authority_changed"}
        paused = await self._pause_for_absence(profile)
        if paused is not None:
            return {"ok": False, "reason": LOCATION_PAUSED_USER_ABSENT}
        kind = evidence.get("kind")
        wifi = profile.get("wifi_arming") or {}
        entity_id = profile.get("primary_entity") or (profile.get("entities") or [""])[0]
        if kind == "left":
            left_at = parse_utc_timestamp(evidence.get("left_at"))
            if not left_at or not -60 <= (dt_util.utcnow() - left_at).total_seconds() <= LOCATION_WIFI_EVIDENCE_MAX_AGE_SECONDS:
                return {"ok": False, "reason": "wifi_evidence_out_of_window"}
            if self._wifi_evidence_superseded(runtime, left_at):
                return {"ok": False, "reason": "wifi_evidence_superseded"}
            await self._advance_wifi_left_boundary(profile, runtime, left_at)
            if self._wifi_evidence_superseded(runtime, left_at):
                return {"ok": False, "reason": "wifi_evidence_superseded"}
            await self._record_phone_departure_activity(
                profile, "wifi_hint_observed", entity_id=entity_id, outcome="info", reason="wifi_left",
            )
            # Start asking this phone now instead of waiting for its schedule.
            for target in self._refresh_targets_for_identity(frozenset({entity_id})):
                last = self._peer_refresh_sent.get(target["key"])
                now = dt_util.utcnow()
                if last and (now - last).total_seconds() < LOCATION_PEER_REFRESH_RATE_LIMIT_SECONDS:
                    continue
                self._peer_refresh_sent[target["key"]] = now
                await self._send_refresh_request(profile, {"id": "wifi_left"}, target, 60)
            self._schedule_location_reliability_check(profile)
            episode = runtime.get("episode")
            if isinstance(episode, dict) and episode.get("home_wifi_hold") and not episode.get("completed"):
                # The phone really left: the arm it was holding can proceed.
                await self.async_execute_location_episode(profile["id"])
            return {"ok": True, "reason": "wifi_hint_recorded"}
        if kind == "home_confirmed":
            observed = parse_utc_timestamp(evidence.get("left_at"))
            if not observed:
                return {"ok": False, "reason": "wifi_evidence_out_of_window"}
            observed = dt_util.as_utc(observed)
            age = (dt_util.utcnow() - observed).total_seconds()
            if not -60 <= age <= LOCATION_HOME_WIFI_REPORT_MAX_AGE_SECONDS:
                return {"ok": False, "reason": "wifi_evidence_out_of_window"}
            left = parse_utc_timestamp(runtime.get("wifi_left_at"))
            if left and observed <= dt_util.as_utc(left):
                return {"ok": False, "reason": "wifi_evidence_superseded"}
            previous = parse_utc_timestamp(runtime.get("home_wifi_confirmed_at"))
            if not previous or observed > dt_util.as_utc(previous):
                runtime["home_wifi_confirmed_at"] = observed.isoformat()
            return {"ok": True, "reason": "home_wifi_confirmed"}
        if kind == "returned":
            returned = parse_utc_timestamp(evidence.get("left_at"))
            now = dt_util.utcnow()
            if not returned or not -60 <= (now - returned).total_seconds() <= LOCATION_WIFI_EVIDENCE_MAX_AGE_SECONDS:
                return {"ok": False, "reason": "wifi_evidence_out_of_window"}
            previous = parse_utc_timestamp(runtime.get("wifi_returned_at"))
            boundaries = [parse_utc_timestamp(runtime.get(key)) for key in ("wifi_departed_at", "wifi_left_at")]
            departed = max((value for value in boundaries if value is not None), default=None)
            if (previous and returned < previous) or (departed and returned < departed):
                return {"ok": False, "reason": "wifi_evidence_superseded"}
            runtime["wifi_returned_at"] = returned.isoformat()
            runtime.pop("wifi_left_at", None)
            runtime.pop("wifi_departed_at", None)
            episode = runtime.get("episode")
            if (isinstance(episode, dict) and not episode.get("completed") and (
                    episode.get("trigger_source") == "wifi" or
                    (wifi.get("enabled") and wifi.get("mode") == "wifi_and_location"))):
                await self._reset_location_episode(profile, reason="wifi_returned")
            await self._record_phone_departure_activity(
                profile, "wifi_hint_observed", entity_id=entity_id, outcome="info", reason="wifi_returned",
            )
            return {"ok": True, "reason": "wifi_returned"}
        if kind != "departed":
            return {"ok": False, "reason": "invalid_wifi_evidence"}
        now = dt_util.utcnow()
        left_at = parse_utc_timestamp(evidence.get("left_at"))
        try:
            grace_seconds = int(evidence.get("grace_seconds"))
        except (TypeError, ValueError):
            grace_seconds = -1
        if not left_at:
            return {"ok": False, "reason": "invalid_wifi_evidence"}
        left_at = dt_util.as_utc(left_at)
        elapsed = (now - left_at).total_seconds()
        if elapsed < -60 or elapsed > LOCATION_WIFI_EVIDENCE_MAX_AGE_SECONDS:
            return {"ok": False, "reason": "wifi_evidence_out_of_window"}
        if self._wifi_evidence_superseded(runtime, left_at):
            return {"ok": False, "reason": "wifi_evidence_superseded"}
        await self._record_phone_departure_activity(
            profile, "wifi_hint_observed", entity_id=entity_id, outcome="info", reason="wifi_left",
            extra={"elapsed_seconds": int(max(0, elapsed))},
        )
        if self._wifi_evidence_superseded(runtime, left_at):
            return {"ok": False, "reason": "wifi_evidence_superseded"}
        if authorization_check is not None and not authorization_check():
            return {"ok": False, "reason": "wifi_authority_changed"}
        if not wifi.get("enabled"):
            return {"ok": True, "reason": "wifi_hint_recorded"}
        required = int(wifi.get("grace_minutes") or LOCATION_WIFI_ARMING_MIN_GRACE_MINUTES) * 60
        if grace_seconds < required or elapsed < required - 30:
            return {"ok": False, "reason": "wifi_grace_not_elapsed", "required_seconds": required}
        await self._advance_wifi_left_boundary(profile, runtime, left_at)
        if self._wifi_evidence_superseded(runtime, left_at):
            return {"ok": False, "reason": "wifi_evidence_superseded"}
        if authorization_check is not None and not authorization_check():
            return {"ok": False, "reason": "wifi_authority_changed"}
        runtime["wifi_departed_at"] = left_at.isoformat()
        if authorization_check is not None:
            self._location_wifi_authority[profile["id"]] = (runtime["wifi_departed_at"], authorization_check)
        mode = wifi.get("mode")
        episode = runtime.get("episode") if isinstance(runtime.get("episode"), dict) else None
        if episode and episode.get("status") == "awaiting_wifi":
            episode["wifi_departed_at"] = runtime["wifi_departed_at"]
            episode["status"] = "pending"
            return await self.async_execute_location_episode(profile["id"])
        if episode and not episode.get("completed"):
            return {"ok": True, "reason": "location_episode_active"}
        if mode == "wifi_and_location" and (
            not _is_location_away(self._presence_state_value(entity_id))
            or entity_id in self._location_fix_holds
        ):
            return {"ok": True, "reason": "waiting_for_location"}
        precheck = self._location_prechecks(profile, departing_entity=entity_id, trigger_source="wifi")
        if not precheck.get("ok"):
            self._remember_location_evaluation(profile, {"ok": False, "would_arm": False, **precheck})
            return precheck
        # The phone already waited the Wi-Fi grace without reconnecting.
        return await self._start_location_episode(
            profile, entity_id, trigger_source="wifi", grace_seconds_override=0
        )

    def _claim_household(self, profile: dict, episode: dict, kind: str) -> None:
        self._household_claim = {
            "kind": kind,
            "profile_id": profile.get("id"),
            "episode_id": episode.get("id"),
            "at": dt_util.utcnow().isoformat(timespec="seconds"),
        }

    def _remember_location_evaluation(self, profile: dict, result: dict) -> None:
        item = {
            "ts": dt_util.utcnow().isoformat(timespec="seconds"),
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "result": deepcopy(result),
        }
        self._recent_evaluations.append(item)
        self._recent_evaluations = self._recent_evaluations[-20:]

    async def _log_location_history(self, profile: dict, action: str, result: str, details: str | None, extra: dict | None = None) -> None:
        try:
            await self._storage.log_user_activity(
                None,
                action,
                result,
                details=details,
                extra={
                    "source": "location_aware_auto_arm",
                    "profile_id": profile.get("id"),
                    "profile_name": profile.get("name"),
                    "target_action": profile.get("target_action"),
                    **(extra or {}),
                },
            )
        except Exception:
            _LOGGER.debug("SmartArmTriggerManager failed to write location-aware history", exc_info=True)

    async def async_test_location_profile(self, profile_id: str | None, payload: dict | None = None) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile and isinstance(payload, dict):
            profile = inspect_location_aware_profile(payload)
        if not profile:
            return {"ok": False, "error": "profile_not_found"}
        precheck = self._location_prechecks(profile)
        still_departed = self._location_profile_still_departed(profile, profile.get("primary_entity"))
        readiness = self._location_profile_readiness(profile)
        would_arm = bool(precheck.get("ok") and still_departed.get("ok"))
        result = {
            "ok": True,
            "test": True,
            "would_arm": would_arm,
            "reason": "allowed" if would_arm else (precheck.get("reason") if not precheck.get("ok") else still_departed.get("reason")),
            "profile_id": profile.get("id"),
            "target_action": profile.get("target_action"),
            "readiness": readiness,
            "no_alarm_action_performed": True,
            "checks": {
                "precheck": precheck,
                "departure": still_departed,
            },
        }
        self._remember_location_evaluation(profile, result)
        return result

    async def async_test_location_profile_arm_now(self, profile_id: str | None, payload: dict | None = None) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile and isinstance(payload, dict):
            profile = inspect_location_aware_profile(payload)
        if not profile:
            return {"ok": False, "error": "profile_not_found", "test_arm": True}

        precheck = self._location_prechecks(profile, ignore_enabled=True)
        action = profile.get("target_action") or "arm_away"
        if not precheck.get("ok"):
            result = {
                "ok": False,
                "test": True,
                "test_arm": True,
                "would_arm": False,
                "accepted": False,
                "reason": precheck.get("reason") or "blocked",
                "profile_id": profile.get("id"),
                "profile_name": profile.get("name"),
                "target_action": action,
                "checks": {"precheck": precheck},
                "no_alarm_action_performed": True,
            }
            self._remember_location_evaluation(profile, result)
            return result

        try:
            command_result = await self._alarm_entity.async_execute_card_command(
                action,
                code=None,
                source="location_aware_auto_arm",
                request_id=f"location_test_arm_{profile.get('id')}_{uuid.uuid4().hex[:8]}",
                source_context={
                    **self._location_action_context(action, profile, None),
                    "source": "location_aware_auto_arm",
                    "source_id": profile.get("id"),
                    "source_name": profile.get("name"),
                    "profile_id": profile.get("id"),
                    "profile_name": profile.get("name"),
                    "test": True,
                },
            )
            accepted = bool(command_result.get("accepted"))
            result = {
                "ok": accepted,
                "test": True,
                "test_arm": True,
                "would_arm": accepted,
                "accepted": accepted,
                "reason": None if accepted else command_result.get("reason") or "alarm_action_failed",
                "profile_id": profile.get("id"),
                "profile_name": profile.get("name"),
                "target_action": action,
                "alarm_result": command_result,
                "no_alarm_action_performed": False,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        except Exception as exc:
            result = {
                "ok": False,
                "test": True,
                "test_arm": True,
                "would_arm": False,
                "accepted": False,
                "reason": "alarm_action_failed",
                "error_type": type(exc).__name__,
                "profile_id": profile.get("id"),
                "profile_name": profile.get("name"),
                "target_action": action,
                "no_alarm_action_performed": True,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }

        self._remember_location_evaluation(profile, result)
        await self._log_location_history(
            profile,
            "location_aware_test_arm_completed" if result.get("ok") else "location_aware_test_arm_failed",
            "success" if result.get("ok") else "failure",
            result.get("reason"),
            extra={**result, "alarm_result": result.get("alarm_result")},
        )
        return result

    async def async_simulate_location_departure(self, profile_id: str | None, payload: dict | None = None) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile and isinstance(payload, dict):
            profile = inspect_location_aware_profile(payload)
        if not profile:
            return {"ok": False, "error": "profile_not_found", "no_alarm_action_performed": True}

        readiness = self._location_profile_readiness(profile)
        precheck = self._location_prechecks(profile, ignore_enabled=True)
        entities = self._profile_entities_for_policy(profile)
        entity_id = profile.get("primary_entity") or (entities[0] if entities else "")
        radius_check = self._location_grace_radius_check(profile, entity_id) if entity_id else {"ok": False, "reason": "location_entity_required"}
        departure = {
            "ok": bool(entity_id) and bool(radius_check.get("ok")),
            "reason": "simulated_departure" if entity_id and radius_check.get("ok") else radius_check.get("reason", "location_entity_required"),
            "entity_id": entity_id,
            "radius_check": radius_check,
        }
        would_arm = bool(precheck.get("ok") and departure.get("ok") and not readiness.get("automation_blocking"))
        result = {
            "ok": True,
            "simulation": True,
            "would_arm": would_arm,
            "reason": "allowed" if would_arm else (precheck.get("reason") if not precheck.get("ok") else readiness.get("reason")),
            "profile_id": profile.get("id"),
            "profile_name": profile.get("name"),
            "target_action": profile.get("target_action"),
            "grace_seconds": int(profile.get("grace_minutes") or 0) * 60,
            "readiness": readiness,
            "checks": {
                "precheck": precheck,
                "departure": departure,
            },
            "no_alarm_action_performed": True,
        }
        self._remember_location_evaluation(profile, result)
        return result

    async def async_reset_location_episode(self, profile_id: str) -> dict:
        profile = self._get_location_profile(profile_id)
        if not profile:
            return {"ok": False, "error": "profile_not_found"}
        return await self._reset_location_episode(profile, reason="manual_reset")

    def _local_now(self, now: datetime | None = None) -> datetime:
        if now is None:
            now = dt_util.utcnow()
        if _datetime_is_naive(now):
            now = dt_util.as_local(dt_util.as_utc(now))
        else:
            now = dt_util.as_local(now)
        return now

    def _schedule_local_now(self, schedule: dict, now: datetime | None = None) -> datetime:
        local_now = self._local_now(now)
        timezone_name = schedule.get("timezone") or getattr(
            getattr(self._hass, "config", None),
            "time_zone",
            None,
        )
        tzinfo = _timezone_from_name(timezone_name)
        return local_now.astimezone(tzinfo) if tzinfo else local_now

    def schedule_status(self, schedule: dict, now: datetime | None = None) -> dict:
        schedule = normalize_smart_arm_schedule(schedule)
        mode = schedule.get("mode", "always")
        if mode == "disabled":
            return {"active": False, "reason": "schedule_disabled", "window_id": None}
        if mode == "always":
            local_now = self._schedule_local_now(schedule, now)
            return {"active": True, "reason": "always", "window_id": f"always:{local_now.date().isoformat()}"}

        start = parse_time(schedule.get("start") or "")
        end = parse_time(schedule.get("end") or "")
        if not start or not end:
            return {"active": False, "reason": "schedule_inactive", "window_id": None}

        local_now = self._schedule_local_now(schedule, now)
        today = local_now.date()
        now_time = local_now.time().replace(second=0, microsecond=0)
        days = set(schedule.get("days") or DAY_IDS)
        # Equal times mean all day, as in recipes.
        if start < end:
            active = DAY_IDS[local_now.weekday()] in days and start <= now_time < end
            return {
                "active": active,
                "reason": "scheduled" if active else "schedule_inactive",
                "window_id": f"{today.isoformat()}:{schedule['start']}-{schedule['end']}" if active else None,
            }

        start_day = today if now_time >= start else today - timedelta(days=1)
        active = DAY_IDS[start_day.weekday()] in days and (now_time >= start or now_time < end)
        return {
            "active": active,
            "reason": "scheduled" if active else "schedule_inactive",
            "window_id": f"{start_day.isoformat()}:{schedule['start']}-{schedule['end']}" if active else None,
        }

    def _setup_source_state_listener(self) -> None:
        """Subscribe to HA binary sensors offered by the Smart Trigger editor."""
        entity_ids = sorted({
            str(rule.get("source", {}).get("entity_id") or "").strip()
            for rule in self._rules()
            if rule.get("enabled", True)
            and not isinstance(rule.get("dependency_suspension"), dict)
            and rule.get("source", {}).get("kind") == "ha_binary_sensor"
            and str(rule.get("source", {}).get("entity_id") or "").strip()
        })
        self._source_last_real = {
            entity_id: value for entity_id, value in self._source_last_real.items() if entity_id in entity_ids
        }
        if not entity_ids:
            return
        for entity_id in entity_ids:
            value = str(self._entity_state(entity_id) or "").strip().lower()
            if is_real_entity_state(value):
                self._source_last_real[entity_id] = value

        @ha_callback
        def _state_changed(event) -> None:
            data = getattr(event, "data", None) or {}
            new_state = data.get("new_state")
            old_state = data.get("old_state")
            if new_state is None:
                return
            entity_id = str(
                getattr(new_state, "entity_id", None)
                or data.get("entity_id")
                or ""
            ).strip()
            new_value = str(getattr(new_state, "state", "") or "").strip().lower()
            old_value = str(getattr(old_state, "state", "") or "").strip().lower()
            if not entity_id or not is_real_entity_state(new_value):
                return
            last_real = self._source_last_real.get(entity_id)
            self._source_last_real[entity_id] = new_value
            # An outage is not a change: compare with the last real state.
            if new_value == old_value or reconnect_is_unchanged(
                old_value, last_real, new_value, ACTIVE_STATES,
            ):
                return
            self._schedule_callback_result(self.async_handle_sensor_event({
                "sensor_id": entity_id,
                "sensor_name": (getattr(new_state, "attributes", {}) or {}).get("friendly_name") or entity_id,
                "sensor_type": "binary_sensor",
                "source_kind": "ha_binary_sensor",
                "source_id": entity_id,
                "entity_id": entity_id,
                "event": "state_changed",
                "state": new_value,
                "old_state": old_value,
                "previous_state_known": is_real_entity_state(old_value) or last_real is not None,
                "ts": dt_util.utcnow().isoformat(timespec="seconds"),
            }))

        self._source_state_unsub = async_track_state_change_event(
            self._hass, entity_ids, _state_changed
        )

    def _payload_active(self, payload: dict) -> bool | None:
        raw_state = str(payload.get("state") if payload.get("state") is not None else "").strip().lower()
        raw = payload.get("raw") if isinstance(payload.get("raw"), dict) else {}
        if not raw_state and raw.get("new_state") is not None:
            raw_state = str(raw.get("new_state") or "").strip().lower()
        if raw_state in ACTIVE_STATES:
            return True
        if raw_state in INACTIVE_STATES:
            return False
        event = str(payload.get("event") or "").strip().lower()
        if event in INACTIVE_EVENTS:
            return False
        if event in ACTIVE_EVENTS:
            return True
        return None

    def _rule_matches_source(self, rule: dict, payload: dict) -> bool:
        source = rule.get("source", {})
        source_kind = str(source.get("kind") or "sensor").strip()
        payload_kind = str(payload.get("source_kind") or "").strip()
        if payload_kind and source_kind != payload_kind:
            return False
        source_id = str(source.get("id") or "").strip()
        entity_id = str(source.get("entity_id") or "").strip()
        payload_ids = {
            str(payload.get("sensor_id") or "").strip(),
            str(payload.get("source_id") or "").strip(),
        }
        payload_entity = str(payload.get("entity_id") or "").strip()
        if source_id and source_id in payload_ids:
            return True
        if entity_id and entity_id == payload_entity:
            return True
        if source_id and source_id == payload_entity:
            return True
        return False

    def _current_alarm_state(self) -> str:
        return str(getattr(self._alarm_entity, "_state", None) or getattr(self._alarm_entity, "_mode", None) or "disarmed")

    def _sos_active(self) -> bool:
        return bool(self._storage.get_sos_runtime().get("sos_active")) if hasattr(self._storage, "get_sos_runtime") else False

    def _entity_state(self, entity_id: str) -> str | None:
        state = getattr(self._hass, "states", None)
        if not state or not hasattr(state, "get"):
            return None
        obj = state.get(entity_id)
        return getattr(obj, "state", None) if obj is not None else None

    def _sensor_entity_id(self, sensor_id: str) -> str | None:
        sensor = self._storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id, {})
        for binding in sensor.get("bindings", []) if isinstance(sensor.get("bindings"), list) else []:
            if not isinstance(binding, dict):
                continue
            cfg = binding.get("config", {}) if isinstance(binding.get("config"), dict) else {}
            entity_id = cfg.get("entity_id")
            if entity_id:
                return str(entity_id)
        return None

    def _sensor_clear(self, sensor_id: str) -> bool:
        entity_id = self._sensor_entity_id(sensor_id)
        if entity_id:
            state = str(self._entity_state(entity_id) or "").strip().lower()
            if state in ACTIVE_STATES:
                return False
        return True

    def _zone_clear(self, zone_key: str) -> bool:
        zone = self._storage.data.get("zones", {}).get(zone_key, {})
        for sensor_id in zone.get("sensors", []) if isinstance(zone, dict) else []:
            if not self._sensor_clear(str(sensor_id)):
                return False
        return True

    def _conditions_allow(self, rule: dict, payload: dict | None = None) -> dict:
        conditions = rule.get("conditions", {})
        current = self._current_alarm_state()
        pending = self._config().setdefault("runtime", {}).get("pending")

        if conditions.get("block_when_alarm_triggered", True) and current == "triggered":
            return {"ok": False, "reason": "alarm_triggered"}
        if conditions.get("block_when_pending", True) and current in {"pending", "arming", "arming_home", "arming_away"}:
            return {"ok": False, "reason": "alarm_pending"}
        if conditions.get("block_when_sos_active", True) and self._sos_active():
            return {"ok": False, "reason": "sos_active"}
        allowed_states = set(conditions.get("only_when_alarm_states") or [])
        if allowed_states and current not in allowed_states:
            return {"ok": False, "reason": "alarm_state_not_allowed", "alarm_state": current}
        if pending:
            return {"ok": False, "reason": "pending_rule_exists", "pending_rule_id": pending.get("rule_id")}

        runtime = rule.get("runtime") if isinstance(rule.get("runtime"), dict) else {}
        last_fired_at = parse_utc_timestamp(runtime.get("last_fired_at")) if runtime.get("last_fired_at") else None
        cooldown = int(conditions.get("cooldown_seconds") or 0)
        now = dt_util.utcnow()
        if last_fired_at and cooldown > 0:
            if _datetime_is_naive(last_fired_at):
                last_fired_at = dt_util.as_utc(last_fired_at)
            if (now - last_fired_at).total_seconds() < cooldown:
                return {"ok": False, "reason": "cooldown_active"}

        disarm_block = int(conditions.get("manual_disarm_block_seconds") or 0)
        disarmed_at = getattr(self._alarm_entity, "last_person_disarm_at", None)
        if (
            disarm_block and isinstance(disarmed_at, datetime)
            and 0 <= (now - disarmed_at).total_seconds() < disarm_block
        ):
            return {"ok": False, "reason": "manual_disarm_block"}

        schedule_info = self.schedule_status(rule.get("schedule"))
        if conditions.get("once_per_schedule_window") and runtime.get("last_schedule_window_id"):
            if runtime.get("last_schedule_window_id") == schedule_info.get("window_id"):
                return {"ok": False, "reason": "already_fired_this_window"}

        for zone_key in conditions.get("required_clear_zones") or []:
            if not self._zone_clear(str(zone_key)):
                return {"ok": False, "reason": "zone_not_clear", "zone": zone_key}
        for sensor_id in conditions.get("required_clear_sensors") or []:
            if not self._sensor_clear(str(sensor_id)):
                return {"ok": False, "reason": "sensor_not_clear", "sensor_id": sensor_id}
        for entity_id in conditions.get("required_active_entities") or []:
            if str(self._entity_state(str(entity_id)) or "").lower() not in ACTIVE_STATES:
                return {"ok": False, "reason": "entity_condition_failed", "entity_id": entity_id}
        for entity_id in conditions.get("required_inactive_entities") or []:
            if str(self._entity_state(str(entity_id)) or "").lower() not in INACTIVE_STATES:
                return {"ok": False, "reason": "entity_condition_failed", "entity_id": entity_id}
        for entity_id in conditions.get("presence_entities_home") or []:
            if str(self._entity_state(str(entity_id)) or "").lower() == "home":
                return {"ok": False, "reason": "entity_condition_failed", "entity_id": entity_id}
        if conditions.get("require_nobody_home"):
            household = self.nobody_home_check()
            if not household.get("ok"):
                return household
        return {"ok": True, "schedule_window_id": schedule_info.get("window_id")}

    def _schedule_allows(self, rule: dict) -> dict:
        if not self._config().get("enabled", True):
            return {"ok": False, "reason": "feature_disabled"}
        if not rule.get("enabled", True):
            return {"ok": False, "reason": "rule_disabled"}
        if isinstance(rule.get("dependency_suspension"), dict):
            return {"ok": False, "reason": "dependency_suspended"}
        if rule.get("validation_errors"):
            return {"ok": False, "reason": "unknown_source", "errors": rule.get("validation_errors")}
        schedule = self.schedule_status(rule.get("schedule"))
        if not schedule.get("active"):
            return {"ok": False, "reason": schedule.get("reason") or "schedule_inactive"}
        return {"ok": True, **schedule}

    def _evaluate_rule(self, rule: dict, payload: dict | None = None) -> dict:
        schedule_result = self._schedule_allows(rule)
        if not schedule_result.get("ok"):
            return {"ok": False, "would_run": False, "reason": schedule_result.get("reason"), **schedule_result}
        condition_result = self._conditions_allow(rule, payload)
        if not condition_result.get("ok"):
            return {"ok": False, "would_run": False, "reason": condition_result.get("reason"), **condition_result}
        return {
            "ok": True,
            "would_run": True,
            "reason": "allowed",
            "action": rule.get("action", {}).get("alarm_action"),
            "delay_seconds": rule.get("action", {}).get("delay_seconds", 0),
            "schedule_window_id": condition_result.get("schedule_window_id") or schedule_result.get("window_id"),
        }

    def _trigger_matches_now(self, rule: dict, payload: dict) -> bool:
        active = self._payload_active(payload)
        if active is None:
            return False
        trigger = rule.get("trigger", {})
        trigger_type = trigger.get("type")
        if trigger_type in {"becomes_active", "opens"}:
            return active
        if trigger_type in {"becomes_inactive", "closes"}:
            return not active
        return False

    def _start_callback_task(self, result) -> None:
        if not inspect.isawaitable(result):
            return
        if not self._active or self._tearing_down:
            if inspect.iscoroutine(result):
                result.close()
            return
        try:
            task = self._hass.async_create_task(result)
        except Exception:
            if inspect.iscoroutine(result):
                result.close()
            _LOGGER.exception("SmartArmTriggerManager callback task creation failed")
            return
        self._tasks.add(task)

        def _done(done_task: asyncio.Task) -> None:
            self._tasks.discard(done_task)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception(
                    "SmartArmTriggerManager callback result retrieval failed"
                )
                return
            if error is not None:
                _LOGGER.error(
                    "SmartArmTriggerManager callback failed error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)

    def _schedule_callback_result(self, result) -> None:
        if not inspect.isawaitable(result):
            return
        try:
            self._hass.loop.call_soon_threadsafe(self._start_callback_task, result)
        except RuntimeError:
            if inspect.iscoroutine(result):
                result.close()
            _LOGGER.debug("SmartArmTriggerManager callback could not be scheduled; event loop is closed", exc_info=True)

    async def _cancel_callback_tasks(self) -> None:
        current = asyncio.current_task()
        tasks = [
            task
            for task in tuple(self._tasks)
            if task is not current and not task.done()
        ]
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._tasks = {
            task
            for task in self._tasks
            if task is current and not task.done()
        }

    @staticmethod
    def _source_key(rule: dict) -> tuple[str, str]:
        source = rule.get("source") or {}
        return str(source.get("kind") or "sensor"), str(source.get("id") or source.get("entity_id") or "")

    def _seed_source_states(self) -> None:
        """Start contact sources from their last recorded state.

        Otherwise the first routine "closed" report after a restart would look
        like the door had just been closed.
        """
        sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
        for rule in self._rules():
            key = self._source_key(rule)
            if key in self._source_states or key[1] not in sensors:
                continue
            state = last_reported_contact_state(self._storage.data.get("activity_log"), key[1])
            if state is not None:
                self._source_states[key] = {"active": state == STATE_OPEN, "clears": state != STATE_OPEN}

    async def async_handle_sensor_event(self, payload: dict) -> None:
        if not self._active:
            return
        active = self._payload_active(payload)
        matched = []
        for rule in self._rules():
            if self._rule_matches_source(rule, payload):
                matched.append((rule, dict(self._source_states.get(self._source_key(rule)) or {})))
        if active is not None:
            for rule, previous in matched:
                self._source_states[self._source_key(rule)] = {
                    "active": active, "clears": previous.get("clears", False) or not active,
                }
            await self._cancel_pending_when_reversed([rule for rule, _previous in matched], active)
        for rule, previous in matched:
            if payload.get("previous_state_known") is False:
                # First state after a restart or outage: nothing is known to have changed.
                self._remember_evaluation(
                    rule, {"ok": False, "would_run": False, "reason": "trigger_not_matched"}, payload,
                )
                continue
            trigger_type = rule.get("trigger", {}).get("type")
            if trigger_type in {"active_for", "inactive_for"}:
                self._handle_duration_trigger(rule, payload, previous)
                continue
            if active is None:
                self._remember_evaluation(
                    rule,
                    {"ok": False, "would_run": False, "reason": "unknown_source"},
                    payload,
                )
                continue
            if trigger_type == "opens_then_closes":
                await self._handle_open_then_close(rule, payload)
                continue
            # A repeated "closed" report is not another closing. Repeated
            # activity stays valid: many sensors never report a clear.
            repeated_clear = not active and previous.get("active") is False
            if self._trigger_matches_now(rule, payload) and not repeated_clear:
                await self._fire_or_block(rule, payload, reason="sensor_event")
            else:
                self._remember_evaluation(rule, {"ok": False, "would_run": False, "reason": "trigger_not_matched"}, payload)

    async def _cancel_pending_when_reversed(self, rules: list[dict], active: bool) -> None:
        """Cancel a delayed arm when its own sensor turns back during the delay."""
        pending = self._config().setdefault("runtime", {}).get("pending")
        if not isinstance(pending, dict) or pending.get("allow_cancel") is not True:
            return
        rule = next((item for item in rules if item["id"] == pending.get("rule_id")), None)
        trigger_type = (rule or {}).get("trigger", {}).get("type")
        if rule is None or trigger_type in SMART_ARM_SELF_CLEARING_TRIGGERS:
            return
        if active != (trigger_type == "active_for"):
            await self.async_cancel_pending(cancelled_by="sensor_changed_back")

    def _cancel_duration_wait(self, key: tuple[str, str]) -> None:
        self._duration_waits.pop(key, None)
        unsub = self._duration_handles.pop(key, None)
        if unsub:
            try:
                unsub()
            except Exception:
                _LOGGER.warning(
                    "Smart Arm could not cancel an obsolete duration trigger "
                    "rule_id=%s; stale-callback guard remains active",
                    key[0],
                    exc_info=True,
                )

    def _handle_duration_trigger(self, rule: dict, payload: dict, previous: dict) -> None:
        """Count from the moment the state began, not from its last report."""
        active = self._payload_active(payload)
        trigger = rule.get("trigger", {})
        key = (rule["id"], trigger.get("type"))
        wants_active = trigger.get("type") == "active_for"
        if active is None:
            return  # Not a state report, so the state still holds.
        if active != wants_active:
            self._cancel_duration_wait(key)
            return
        if key in self._duration_handles:
            return
        # Already in this state and already counted. A sensor that never
        # reports a clear has no other way to start again.
        if previous.get("active") is wants_active and (not wants_active or previous.get("clears")):
            return
        due = dt_util.utcnow() + timedelta(seconds=int(trigger.get("duration_seconds") or 60))
        self._start_duration_wait(rule, payload, due)

    def _start_duration_wait(self, rule: dict, payload: dict, due: datetime) -> None:
        trigger = rule.get("trigger", {})
        key = (rule["id"], trigger.get("type"))
        handle_ref: dict[str, object] = {}

        @ha_callback
        def _callback(now: datetime) -> None:
            handle = handle_ref.get("handle")
            if self._duration_handles.get(key) is not handle:
                _LOGGER.debug(
                    "Smart Arm ignored a stale duration callback rule_id=%s "
                    "trigger=%s",
                    rule.get("id"),
                    trigger.get("type"),
                )
                return
            self._duration_handles.pop(key, None)
            self._duration_waits.pop(key, None)
            self._schedule_callback_result(self._finish_duration_wait(key, payload))

        handle = async_track_point_in_time(self._hass, _callback, due)
        handle_ref["handle"] = handle
        self._duration_handles[key] = handle
        self._duration_waits[key] = {
            "due": due, "payload": payload,
            "source": deepcopy(rule.get("source")), "trigger": deepcopy(trigger),
        }

    async def _finish_duration_wait(self, key: tuple[str, str], payload: dict) -> None:
        rule = self._get_rule(key[0])
        if rule is None:
            return
        source = rule.get("source") or {}
        entity_id = source.get("entity_id") or self._sensor_entity_id(str(source.get("id") or ""))
        value = self._entity_state(entity_id) if entity_id else None
        started = (payload.get("raw") or {}).get("new_state")
        if value is not None and {value, started} == {"on", "off"}:
            return  # It changed back; that report is still on its way.
        if value is not None and not is_real_entity_state(value):
            result = {"ok": False, "would_run": False, "reason": "unknown_source"}
            self._remember_evaluation(rule, result, payload)
            await self._record_block(rule, result, payload)
            return
        await self._fire_or_block(rule, payload, reason=key[1])

    def _resume_duration_waits(self, waits: dict[tuple[str, str], dict]) -> None:
        """Continue countdowns of rules whose sensor and trigger did not change."""
        now = dt_util.utcnow()
        for key, wait in waits.items():
            rule = self._get_rule(key[0])
            if (
                rule is not None and rule.get("enabled", True) and key not in self._duration_handles
                and rule.get("source") == wait["source"] and rule.get("trigger") == wait["trigger"]
            ):
                self._start_duration_wait(rule, wait["payload"], max(now, wait["due"]))

    async def _handle_open_then_close(self, rule: dict, payload: dict) -> None:
        active = self._payload_active(payload)
        if active is None:
            self._remember_evaluation(
                rule,
                {"ok": False, "would_run": False, "reason": "unknown_source"},
                payload,
            )
            return
        rule_id = rule["id"]
        now = dt_util.utcnow()
        if active:
            window = int(rule.get("trigger", {}).get("window_seconds") or 120)
            self._open_markers[rule_id] = {
                "expires_at": (now + timedelta(seconds=window)).isoformat(timespec="seconds"),
                "payload": deepcopy(payload),
            }
            self._remember_evaluation(rule, {"ok": False, "would_run": False, "reason": "waiting_for_close"}, payload)
            return
        marker = self._open_markers.get(rule_id)
        if not marker:
            self._remember_evaluation(rule, {"ok": False, "would_run": False, "reason": "trigger_not_matched"}, payload)
            return
        expires = parse_utc_timestamp(marker.get("expires_at"))
        if not expires or now > expires:
            self._open_markers.pop(rule_id, None)
            self._remember_evaluation(rule, {"ok": False, "would_run": False, "reason": "trigger_not_matched"}, payload)
            return
        self._open_markers.pop(rule_id, None)
        await self._fire_or_block(rule, payload, reason="opens_then_closes")

    async def _fire_or_block(self, rule: dict, payload: dict | None = None, *, reason: str = "sensor_event") -> dict:
        result = self._evaluate_rule(rule, payload)
        self._remember_evaluation(rule, result, payload)
        if not result.get("ok"):
            await self._record_block(rule, result, payload)
            return result
        self._block_logged.pop(rule["id"], None)
        action = rule.get("action", {})
        if action.get("pin_policy") == "require_confirmation":
            return await self._ask_for_confirmation(rule, payload, result)
        delay = int(action.get("delay_seconds") or 0)
        if delay > 0:
            return await self._start_pending(rule, payload, result, reason=reason)
        return await self._execute_rule(rule, payload, reason=reason, schedule_window_id=result.get("schedule_window_id"))

    async def _record_block(self, rule: dict, result: dict, payload: dict | None) -> None:
        """Record why a rule did not arm, once per reason and hour.

        A motion rule is blocked on every movement while the alarm is armed;
        writing each one would flood history and storage.
        """
        reason = str(result.get("reason") or "")
        now = dt_util.utcnow()
        logged = self._block_logged.get(rule["id"])
        if (
            logged and logged[0] == reason
            and (now - logged[1]).total_seconds() < SMART_ARM_BLOCK_LOG_INTERVAL_SECONDS
        ):
            return
        self._block_logged[rule["id"]] = (reason, now)
        await self._log_history(rule, "smart_arm_blocked", "blocked", reason or None, payload, extra=result)
        await self._record_rule_result(rule, result)

    def _confirmation_target_ids(self) -> list[str]:
        """Phones that may answer: enabled, and not of someone who cannot arm."""
        if _companion_device_security is None:
            return []
        devices = self._storage.data.get("notifications", {}).get("devices")
        found = []
        for device_id, device in (devices.items() if isinstance(devices, dict) else ()):
            if not isinstance(device, dict) or not notification_target_is_enabled(device):
                continue
            user_id = str(_companion_device_security(str(device_id), device).get("assigned_user_id") or "").strip()
            user = self._storage.find_user_by_id(user_id) if user_id else None
            if user_id and not _user_can(user, "arm"):
                continue
            found.append(str(device_id))
        return found

    async def _ask_for_confirmation(self, rule: dict, payload: dict | None, evaluation: dict) -> dict:
        """Ask every phone that can arm; the answer arms through the normal pipeline."""
        now = dt_util.utcnow()
        open_question = self._confirmations.get(rule["id"])
        if open_question and now < open_question["ask_again_at"]:
            return {"ok": False, "would_run": False, "reason": "requires_confirmation"}
        action = rule["action"]["alarm_action"]
        mode = action.replace("arm_", "", 1)
        question = {
            "id": f"smart_arm_confirm_{uuid.uuid4().hex[:12]}",
            "action": action,
            "expires_at": now + timedelta(seconds=SMART_ARM_CONFIRM_TTL_SECONDS),
            "ask_again_at": now + timedelta(seconds=max(
                SMART_ARM_CONFIRM_TTL_SECONDS, int(rule["conditions"].get("cooldown_seconds") or 0),
            )),
            "schedule_window_id": evaluation.get("schedule_window_id"),
            "payload": deepcopy(payload or {}),
        }
        # Recorded before sending, so another event cannot ask twice.
        self._confirmations[rule["id"]] = question
        targets, fallbacks = self._one_target_per_phone(self._confirmation_target_ids())
        sent: set[str] = set()
        if _async_send_notification is not None:
            context = {
                "smart_arm_rule_id": rule["id"],
                "smart_arm_confirmation_id": question["id"],
                "target_action": action,
                "armed_mode": f"armed_{mode}",
                "mode_label": mode.replace("_", " ").title(),
                "rule_name": rule.get("name") or "",
                "sensor_name": (payload or {}).get("sensor_name") or rule["source"].get("name") or "",
                "source": "smart_arm_trigger",
            }
            for device_id in targets:
                try:
                    sent.update(await _async_send_notification(
                        self._hass, self._storage, SMART_ARM_CONFIRM_EVENT, context,
                        target_device_id=device_id, _include_mirrors=False,
                        **({"_companion_fallback": fallbacks[device_id]} if device_id in fallbacks else {}),
                    ))
                except Exception as exc:  # noqa: BLE001 - one phone must not lose the others
                    _LOGGER.warning(
                        "Smart Arm confirmation could not be sent to one phone error_type=%s", type(exc).__name__,
                    )
        if not sent:
            self._confirmations.pop(rule["id"], None)
        result = {
            "ok": False, "would_run": False,
            "reason": "requires_confirmation" if sent else "confirmation_not_sent",
        }
        self._remember_evaluation(rule, result, payload)
        if sent:
            await self._log_history(rule, "smart_arm_confirmation_sent", "pending", None, payload, extra=result)
            await self._record_rule_result(rule, result)
        else:
            await self._record_block(rule, result, payload)
        return result

    def confirmation_status(self, rule_id: str, confirmation_id: str, *, target_action: str) -> dict:
        """Whether this Arm button may still arm: same rule, still unanswered, still allowed."""
        rule = self._get_rule(rule_id)
        question = self._confirmations.get(str(rule_id or ""))
        if (
            not self._active or self._tearing_down or rule is None or not question
            or question["id"] != confirmation_id
            or dt_util.utcnow() >= question["expires_at"]
            or question["action"] != target_action
            or rule["action"].get("alarm_action") != target_action
            or rule["action"].get("pin_policy") != "require_confirmation"
        ):
            return {"ok": False, "reason": "no_longer_applies"}
        return self._evaluate_rule(rule, question["payload"])

    async def async_confirmation_armed(self, rule_id: str, confirmation_id: str) -> None:
        """Close the question after a phone armed, so no other phone can answer it."""
        question = self._confirmations.get(str(rule_id or ""))
        rule = self._get_rule(rule_id)
        if not question or question["id"] != confirmation_id or rule is None:
            return
        self._confirmations.pop(rule["id"], None)
        result = {
            "ok": True, "action": question["action"], "confirmed": True,
            "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
        }
        await self._log_history(rule, "smart_arm_completed", "success", None, question["payload"], extra=result)
        await self._record_rule_result(
            rule, result, fired=True, schedule_window_id=question.get("schedule_window_id"),
        )

    async def _start_pending(self, rule: dict, payload: dict | None, evaluation: dict, *, reason: str) -> dict:
        async with self._pending_lock:
            runtime = self._config().setdefault("runtime", {})
            existing = runtime.get("pending")
            if isinstance(existing, dict):
                return {
                    "ok": False,
                    "pending": True,
                    "reason": "pending_action_exists",
                    "pending_id": existing.get("id"),
                }
            pending_id = f"pending_smart_arm_{uuid.uuid4().hex[:8]}"
            delay = int(rule.get("action", {}).get("delay_seconds") or 0)
            now = dt_util.utcnow()
            execute_at = now + timedelta(seconds=delay)
            pending = {
                "id": pending_id,
                "rule_id": rule["id"],
                "rule_name": rule.get("name"),
                "alarm_action": rule.get("action", {}).get("alarm_action"),
                "source_name": (payload or {}).get("sensor_name") or rule.get("source", {}).get("name"),
                "created_at": now.isoformat(timespec="seconds"),
                "execute_at": execute_at.isoformat(timespec="seconds"),
                "remaining_seconds": delay,
                "allow_cancel": bool(rule.get("action", {}).get("allow_cancel", True)),
                "payload": deepcopy(payload or {}),
                "schedule_window_id": evaluation.get("schedule_window_id"),
                "reason": reason,
            }
            runtime["pending"] = pending
            try:
                await self._storage.save(include_history=False)
            except BaseException:
                runtime["pending"] = None
                raise
            await self._log_history(rule, "smart_arm_pending_started", "pending", None, payload, extra={"delay_seconds": delay})
            self._schedule_pending(pending)
            return {"ok": True, "pending": True, "pending_id": pending_id, "delay_seconds": delay}

    def _schedule_pending(self, pending: dict, *, when: datetime | None = None) -> None:
        if not self._active or self._tearing_down:
            return
        if self._pending_unsub:
            try:
                self._pending_unsub()
            except Exception:
                _LOGGER.warning(
                    "Smart Arm could not cancel a replaced pending-action callback; "
                    "stale-callback guard remains active",
                    exc_info=True,
                )
            self._pending_unsub = None
        execute_at = parse_utc_timestamp(pending.get("execute_at"))
        if not execute_at:
            return

        pending_id = str(pending.get("id") or "")
        handle_ref: dict[str, object] = {}

        @ha_callback
        def _callback(now: datetime) -> None:
            handle = handle_ref.get("handle")
            runtime_pending = self._config().setdefault("runtime", {}).get("pending")
            if (
                self._pending_unsub is not handle
                or not isinstance(runtime_pending, dict)
                or str(runtime_pending.get("id") or "") != pending_id
            ):
                _LOGGER.debug(
                    "Smart Arm ignored a stale pending-action callback "
                    "pending_id=%s",
                    pending_id,
                )
                return
            self._pending_unsub = None
            self._schedule_callback_result(self.async_execute_pending())

        handle = async_track_point_in_time(
            self._hass,
            _callback,
            when or dt_util.as_utc(execute_at),
        )
        handle_ref["handle"] = handle
        self._pending_unsub = handle

    async def _restore_pending(self) -> None:
        pending = self._config().setdefault("runtime", {}).get("pending")
        if not pending:
            return
        execute_at = parse_utc_timestamp(pending.get("execute_at"))
        if not execute_at:
            self._config().setdefault("runtime", {})["pending"] = None
            await self._storage.save(include_history=False)
            return
        if dt_util.utcnow() >= dt_util.as_utc(execute_at):
            await self.async_execute_pending()
        else:
            self._schedule_pending(pending)

    async def async_cancel_pending(self, *, cancelled_by: str = "config_panel") -> dict:
        async with self._pending_lock:
            runtime = self._config().setdefault("runtime", {})
            pending = runtime.get("pending")
            if not pending:
                return {"ok": False, "error": "no_pending_smart_arm"}
            if self._pending_unsub:
                try:
                    self._pending_unsub()
                except Exception:  # noqa: BLE001 - persisted cancellation is authoritative
                    _LOGGER.debug("Smart Arm pending cancellation cleanup failed", exc_info=True)
                self._pending_unsub = None
            rule = self._get_rule(pending.get("rule_id"))
            runtime["pending"] = None
            try:
                await self._storage.save(include_history=False)
            except BaseException:
                runtime["pending"] = pending
                self._schedule_pending(pending)
                raise
            if rule:
                await self._log_history(rule, "smart_arm_pending_cancelled", "cancelled", cancelled_by, pending.get("payload"), extra={"pending_id": pending.get("id")})
            return {"ok": True, "cancelled": True}

    async def async_execute_pending(self) -> dict:
        async with self._pending_lock:
            runtime = self._config().setdefault("runtime", {})
            pending = runtime.get("pending")
            if not pending:
                return {"ok": False, "error": "no_pending_smart_arm"}
            rule = self._get_rule(pending.get("rule_id"))
            runtime["pending"] = None
            try:
                await self._storage.save(include_history=False)
            except BaseException:
                runtime["pending"] = pending
                self._schedule_pending(
                    pending,
                    when=dt_util.utcnow() + timedelta(seconds=60),
                )
                raise
        if not rule:
            return {"ok": False, "error": "rule_not_found"}
        payload = pending.get("payload") if isinstance(pending.get("payload"), dict) else {}
        execute_at = parse_utc_timestamp(pending.get("execute_at"))
        late = (dt_util.utcnow() - dt_util.as_utc(execute_at)).total_seconds() if execute_at else 0
        if late > SMART_ARM_PENDING_MAX_LATE_SECONDS:
            expired = {"ok": False, "would_run": False, "reason": "pending_expired"}
            await self._log_history(rule, "smart_arm_blocked", "blocked", "pending_expired", payload, extra=expired)
            await self._record_rule_result(rule, expired)
            return expired
        evaluation = self._evaluate_rule(rule, payload)
        if not evaluation.get("ok"):
            await self._log_history(rule, "smart_arm_blocked", "blocked", evaluation.get("reason"), payload, extra=evaluation)
            await self._record_rule_result(rule, evaluation)
            return evaluation
        return await self._execute_rule(rule, payload, reason="pending_elapsed", schedule_window_id=pending.get("schedule_window_id") or evaluation.get("schedule_window_id"))

    async def _execute_rule(self, rule: dict, payload: dict | None, *, reason: str, schedule_window_id: str | None = None) -> dict:
        action = rule.get("action", {}).get("alarm_action")
        if action not in SMART_ARM_ACTIONS:
            result = {"ok": False, "error": "unsupported_alarm_action", "action": action}
            await self._record_rule_result(rule, result)
            return result
        await self._log_history(rule, "smart_arm_started", "started", None, payload, extra={"alarm_action": action})
        try:
            if hasattr(self._alarm_entity, "async_execute_card_command"):
                command_result = await self._alarm_entity.async_execute_card_command(
                    action,
                    code=None,
                    source="smart_arm_trigger",
                    request_id=f"smart_arm_{rule['id']}",
                    source_context={
                        "source": "smart_arm_trigger",
                        "source_id": rule.get("id"),
                        "source_name": rule.get("name"),
                        "sensor_id": (payload or {}).get("sensor_id") or rule.get("source", {}).get("id"),
                        "sensor_name": (payload or {}).get("sensor_name") or rule.get("source", {}).get("name"),
                    },
                )
                ok = bool(command_result.get("accepted"))
                result = {
                    "ok": ok,
                    "action": action,
                    "alarm_result": command_result,
                    "error": None if ok else command_result.get("reason") or "alarm_action_failed",
                    "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
                }
            else:
                result = {"ok": False, "error": "alarm_entity_unavailable", "action": action}
        except Exception as exc:
            result = {
                "ok": False,
                "error": "alarm_action_failed",
                "error_type": type(exc).__name__,
                "action": action,
                "timestamp": dt_util.utcnow().isoformat(timespec="seconds"),
            }
        if result.get("ok"):
            result["schedule_window_id"] = schedule_window_id
            await self._log_history(rule, "smart_arm_completed", "success", None, payload, extra=result)
        else:
            await self._log_history(rule, "smart_arm_failed", "failure", result.get("error"), payload, extra=result)
        await self._record_rule_result(rule, result, fired=bool(result.get("ok")), schedule_window_id=schedule_window_id)
        return result

    async def async_test_rule(self, rule_id: str, payload: dict | None = None) -> dict:
        rule = self._get_rule(rule_id)
        if not rule:
            return {"ok": False, "error": "rule_not_found"}
        payload = payload or {
            "sensor_id": rule.get("source", {}).get("id"),
            "sensor_name": rule.get("source", {}).get("name"),
            "entity_id": rule.get("source", {}).get("entity_id"),
            "event": "activity",
            "state": "on",
        }
        trigger_type = rule.get("trigger", {}).get("type")
        if trigger_type in {"becomes_inactive", "closes", "inactive_for"}:
            payload["state"] = "off"
        elif trigger_type == "opens_then_closes":
            payload["state"] = "closed"
        evaluation = self._evaluate_rule(rule, payload)
        if evaluation.get("ok") and rule.get("action", {}).get("pin_policy") == "require_confirmation":
            evaluation = {**evaluation, "reason": "requires_confirmation", "requires_confirmation": True}
        await self._log_history(rule, "smart_arm_evaluated", "success" if evaluation.get("ok") else "blocked", evaluation.get("reason"), payload, extra={**evaluation, "test": True})
        return {"ok": True, "test": True, **evaluation}

    def _get_rule(self, rule_id: str | None) -> dict | None:
        for rule in self._rules():
            if rule["id"] == str(rule_id or ""):
                return rule
        return None

    async def _record_rule_result(self, rule: dict, result: dict, *, fired: bool = False, schedule_window_id: str | None = None) -> None:
        ts = dt_util.utcnow().isoformat(timespec="seconds")
        rules = self._config().setdefault("rules", [])
        for idx, raw in enumerate(rules):
            candidate = inspect_smart_arm_rule(raw)
            if candidate["id"] != rule["id"]:
                continue
            runtime = candidate.setdefault("runtime", {})
            runtime["last_evaluated_at"] = ts
            runtime["last_result"] = deepcopy(result)
            runtime["last_blocked_reason"] = result.get("reason") or result.get("error")
            if fired:
                runtime["last_fired_at"] = ts
                if schedule_window_id:
                    runtime["last_schedule_window_id"] = schedule_window_id
                if candidate.get("run_once"):
                    candidate["enabled"] = False
                    candidate["completed_at"] = ts
            rules[idx] = storage_smart_arm_rule_from_normalized(candidate)
            break
        await self._storage.save(include_history=False)

    def _remember_evaluation(self, rule: dict, result: dict, payload: dict | None) -> None:
        item = {
            "ts": dt_util.utcnow().isoformat(timespec="seconds"),
            "rule_id": rule.get("id"),
            "rule_name": rule.get("name"),
            "sensor_id": (payload or {}).get("sensor_id"),
            "sensor_name": (payload or {}).get("sensor_name"),
            "result": deepcopy(result),
        }
        self._recent_evaluations.append(item)
        self._recent_evaluations = self._recent_evaluations[-20:]

    async def _log_history(self, rule: dict, action: str, result: str, details: str | None, payload: dict | None, extra: dict | None = None) -> None:
        try:
            await self._storage.log_user_activity(
                None,
                action,
                result,
                details=details,
                extra={
                    "rule_id": rule.get("id"),
                    "rule_name": rule.get("name"),
                    "source_id": (payload or {}).get("sensor_id") or rule.get("source", {}).get("id"),
                    "source_name": (payload or {}).get("sensor_name") or rule.get("source", {}).get("name"),
                    "alarm_action": rule.get("action", {}).get("alarm_action"),
                    **(extra or {}),
                },
            )
        except Exception:
            _LOGGER.debug("SmartArmTriggerManager failed to write history", exc_info=True)

    def get_rule_views(self) -> list[dict]:
        views = []
        for rule in self._rules():
            runtime = rule.setdefault("runtime", {})
            source = rule.get("source", {})
            trigger = rule.get("trigger", {})
            action = rule.get("action", {})
            schedule = rule.get("schedule", {})
            schedule_info = self.schedule_status(schedule)
            rule["source_summary"] = source.get("name") or source.get("id") or source.get("entity_id") or "Unknown source"
            rule["trigger_summary"] = trigger.get("type")
            rule["action_summary"] = action.get("alarm_action")
            rule["schedule_active"] = bool(schedule_info.get("active"))
            rule["schedule_reason"] = schedule_info.get("reason")
            rule["condition_summary"] = self._condition_summary(rule.get("conditions", {}))
            rule["last_result"] = deepcopy(runtime.get("last_result"))
            views.append(rule)
        return views

    def _condition_summary(self, conditions: dict) -> dict:
        enabled = []
        if conditions.get("only_when_alarm_states"):
            enabled.append("alarm_state")
        if conditions.get("block_when_alarm_triggered", True):
            enabled.append("block_triggered")
        if conditions.get("block_when_pending", True):
            enabled.append("block_pending")
        if conditions.get("block_when_sos_active", True):
            enabled.append("block_sos")
        if conditions.get("cooldown_seconds"):
            enabled.append("cooldown")
        if conditions.get("manual_disarm_block_seconds"):
            enabled.append("manual_disarm_block")
        if conditions.get("once_per_schedule_window"):
            enabled.append("once_per_window")
        if conditions.get("required_clear_zones"):
            enabled.append("zones_clear")
        if conditions.get("required_clear_sensors"):
            enabled.append("sensors_clear")
        return {"enabled": enabled, "count": len(enabled)}

    def source_options(self) -> dict:
        sensors = self._storage.data.get("sensor_manager", {}).get("sensors", {})
        managed = []
        rf = []
        for sensor_id, sensor in sensors.items():
            row = {
                "id": sensor_id,
                "name": sensor.get("sensor_name") or sensor_id,
                "type": sensor.get("sensor_type") or "unknown",
                "enabled": sensor.get("enabled", True),
                "entity_id": self._sensor_entity_id(sensor_id),
            }
            if str(sensor.get("origin") or "").lower() in {"integrated_rf_bridge", "rf_bridge", "rf_bridge_external", "external_rf_bridge"}:
                rf.append(row)
            else:
                managed.append(row)
        binary = []
        states = getattr(self._hass, "states", None)
        hidden = self._hidden_app_entities()
        if states and hasattr(states, "async_all"):
            try:
                for state in states.async_all("binary_sensor"):
                    if getattr(state, "entity_id", "") in hidden:
                        continue
                    binary.append({
                        "id": getattr(state, "entity_id", ""),
                        "entity_id": getattr(state, "entity_id", ""),
                        "name": (getattr(state, "attributes", {}) or {}).get("friendly_name") or getattr(state, "entity_id", ""),
                        "state": getattr(state, "state", ""),
                    })
            except Exception:
                _LOGGER.debug(
                    "SmartArmTriggerManager could not enumerate binary-sensor source options",
                    exc_info=True,
                )
        return {"managed": managed, "rf_bridge": rf, "binary_sensors": binary}

    def status(self) -> dict:
        pending = self._config().setdefault("runtime", {}).get("pending")
        if pending:
            execute_at = parse_utc_timestamp(pending.get("execute_at"))
            if execute_at:
                pending["remaining_seconds"] = max(0, int((dt_util.as_utc(execute_at) - dt_util.utcnow()).total_seconds()))
        return {
            "active": bool(self._active),
            "enabled": bool(self._config().get("enabled", True)),
            "pending": deepcopy(pending) if isinstance(pending, dict) else None,
            "recent_evaluations": deepcopy(self._recent_evaluations[-20:]),
            "rule_count": len(self._config().get("rules", [])),
        }

    def location_status(self) -> dict:
        profiles = self._location_profiles()
        runtime = {}
        for profile in profiles:
            profile_id = profile.get("id")
            if not profile_id:
                continue
            item = deepcopy(self._location_runtime_for(profile_id))
            episode = item.get("episode")
            if isinstance(episode, dict) and episode.get("execute_at"):
                execute_at = parse_utc_timestamp(episode.get("execute_at"))
                if execute_at:
                    item["remaining_seconds"] = max(0, int((dt_util.as_utc(execute_at) - dt_util.utcnow()).total_seconds()))
            runtime[profile_id] = item
        return {
            "active": bool(self._active),
            "enabled": bool(self._location_config().get("enabled", True)),
            "profile_count": len(profiles),
            "runtime": runtime,
        }

    def _owner_device_summary(self, owner_device_id: str) -> dict | None:
        """Coordinate-free owner name and reporting summary for the panel."""
        if not owner_device_id:
            return None
        protocol = getattr(self._hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
        devices = getattr(getattr(protocol, "devices", None), "data", {}) if protocol is not None else {}
        record = devices.get("devices", {}).get(owner_device_id) if isinstance(devices, dict) else None
        if not isinstance(record, dict):
            return {"name": "", "active": False, "reporting": None}
        reporting = self._device_reporting(owner_device_id) or {}
        return {
            "name": str(record.get("device_name") or record.get("name") or "")[:120],
            "active": record.get("status") == "active",
            "reporting": {
                "mode": reporting.get("mode", "off"),
                "background_execution": reporting.get("background_execution", "continuous"),
                "interval_minutes": reporting.get("interval_minutes"),
                "home_wifi_network_count": len(reporting.get("home_wifi_networks") or []),
                "wifi_burst_enabled": bool((reporting.get("wifi_burst") or {}).get("enabled")),
                "departure_grace_meters": (
                    record["departure_grace_meters"]
                    if type(record.get("departure_grace_meters")) is int else 0
                ),
            } if reporting else None,
        }

    def location_payload(self) -> dict:
        profiles = []
        status = self.location_status()
        absent_ids = self._absent_user_ids_now()
        absent_entities = self._absent_entities_now() if absent_ids else frozenset()
        for profile in self._location_profiles():
            item = deepcopy(profile)
            item["runtime"] = deepcopy(status.get("runtime", {}).get(profile.get("id"), {}))
            # Shown as "Paused: absent"; never stored with the rule.
            item["paused_reason"] = (
                LOCATION_PAUSED_USER_ABSENT
                if self._rule_absent(profile, absent_ids=absent_ids, absent_entities=absent_entities) else None
            )
            owner = self._owner_device_summary(str(profile.get("owner_device_id") or ""))
            if owner is not None:
                item["owner"] = owner
            profiles.append(item)
        return {
            "enabled": bool(self._location_config().get("enabled", True)),
            "profiles": profiles,
            "runtime": status,
            "home_zone": self._home_zone_status(),
            "readiness": self.location_readiness(),
            "reliability": self.location_reliability_status(),
            "presence_entities": self._presence_entities(),
            "trigger_policies": list(LOCATION_AWARE_TRIGGER_POLICIES),
            "condition_operators": list(LOCATION_AWARE_CONDITION_OPERATORS),
            "household_guard": self._household_guard_settings(),
            "household": self.household_status(),
            "wifi_arming_modes": list(LOCATION_WIFI_ARMING_MODES),
        }

    def payload(self) -> dict:
        return {
            "enabled": bool(self._config().get("enabled", True)),
            "rules": self.get_rule_views(),
            "runtime": self.status(),
            "templates": smart_arm_templates(),
            "source_options": self.source_options(),
            "block_reasons": list(BLOCK_REASONS),
            "location_aware_arming": self.location_payload(),
        }
