"""Short-retention notification delivery history for RUBISE Home Alarm.

This module is deliberately best-effort. Notification delivery must keep
working even when history storage is corrupt, unavailable, or full.
"""

from __future__ import annotations

import copy
from contextlib import nullcontext
import hashlib
import inspect
import logging
import re
import secrets
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from homeassistant.util.dt import utcnow

try:
    from .notification_targets import is_duress_notification
except ImportError:  # pragma: no cover - direct local-module test imports
    from notification_targets import is_duress_notification  # type: ignore

try:
    from .time_utils import parse_utc_timestamp, resolve_local_wall_time
except ImportError:  # pragma: no cover - direct local unit tests
    from time_utils import parse_utc_timestamp, resolve_local_wall_time

_LOGGER = logging.getLogger(__name__)

NOTIFICATION_HISTORY_INVALIDATED_EVENT = (
    "home_alarm_notification_history_invalidated"
)

HISTORY_VERSION = 1
DEFAULT_RETENTION_DAYS = 7
MIN_RETENTION_DAYS = 1
MAX_RETENTION_DAYS = 7
MAX_RECORDS = 10_000
MESSAGE_PREVIEW_MAX_CHARS = 500
PENDING_INTERRUPT_SECONDS = 300

VALID_STATUSES = {"accepted", "failed", "skipped", "pending", "interrupted"}
VALID_DEVICE_DELIVERY_STATUSES = {"not_available", "not_confirmed", "confirmed", "failed"}
VALID_RECEIPT_STATES = {
    "not_requested",
    "awaiting_receipt",
    "receipt_confirmed",
    "receipt_confirmed_late",
    "receipt_event_unmatched",
    "no_receipt_observed",
    "unsupported",
}
VALID_INTERACTION_STATES = {"none", "action_used", "notification_cleared"}
DEFAULT_RECEIPT_THRESHOLD_MINUTES = 15
MIN_RECEIPT_THRESHOLD_MINUTES = 5
MAX_RECEIPT_THRESHOLD_MINUTES = 60
MAX_RECEIPT_DIAGNOSTICS = 50
VALID_CATEGORIES = {
    "alarm_lifecycle",
    "actionable_alarm",
    "sos_duress",
    "sensor_alerts",
    "temporary_access",
    "phone_departure",
    "system",
    "test",
}

SENSITIVE_PATTERNS = (
    # Any number that could be a PIN. The year of an ISO date is not one.
    re.compile(r"\b(?!(?:19|20)\d{2}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])(?!\d))\d{4,10}\b"),
    re.compile(r"(?i)(pin|token|secret|signature|credential|rfid|tag|uid|webhook|password)\s*[:=]\s*\S+"),
    re.compile(r"(?i)(latitude|longitude|lat|lon)\s*[:=]\s*-?\d+(?:\.\d+)?"),
)


def _iso_now() -> str:
    return utcnow().isoformat(timespec="seconds")


def _clamp_int(value: Any, default: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(value)
    except (TypeError, ValueError):
        return default
    return max(minimum, min(maximum, parsed))


def _parse_ts(value: Any):
    return parse_utc_timestamp(value)


def _local_date_boundary(value: Any, timezone_name: str, *, next_day: bool = False):
    """Resolve one HA-local calendar date to an exact UTC boundary."""
    text = str(value or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", text):
        return None
    try:
        local_date = datetime.strptime(text, "%Y-%m-%d")
        tzinfo = ZoneInfo(str(timezone_name or "UTC"))
    except (ValueError, ZoneInfoNotFoundError):
        return None
    if next_day:
        local_date += timedelta(days=1)
    return resolve_local_wall_time(
        local_date,
        tzinfo,
        ambiguous="earliest",
        nonexistent="next_valid",
    ).astimezone(timezone.utc)


def notification_history_default() -> dict:
    return {
        "version": HISTORY_VERSION,
        "retention_days": DEFAULT_RETENTION_DAYS,
        "store_message_preview": False,
        "receipt_threshold_minutes": DEFAULT_RECEIPT_THRESHOLD_MINUTES,
        "receipt_diagnostics": [],
        "records": [],
        "last_cleanup_at": None,
    }


def notification_config_payload(data_or_notifications: dict) -> dict:
    """Return notification configuration without runtime delivery history.

    History records and receipt diagnostics have dedicated paginated APIs and
    can grow to hundreds of kilobytes. They must not delay every config-panel
    load or be duplicated in each authoritative mutation snapshot.
    """
    source = data_or_notifications if isinstance(data_or_notifications, dict) else {}
    notifications = source.get("notifications") if "notifications" in source else source
    notifications = notifications if isinstance(notifications, dict) else {}
    payload = {key: value for key, value in notifications.items() if key != "history"}
    history = notifications.get("history")
    history = history if isinstance(history, dict) else {}
    payload["history"] = {
        "version": HISTORY_VERSION,
        "retention_days": _clamp_int(
            history.get("retention_days"),
            DEFAULT_RETENTION_DAYS,
            MIN_RETENTION_DAYS,
            MAX_RETENTION_DAYS,
        ),
        "store_message_preview": history.get("store_message_preview") is True,
        "receipt_threshold_minutes": _clamp_int(
            history.get("receipt_threshold_minutes"),
            DEFAULT_RECEIPT_THRESHOLD_MINUTES,
            MIN_RECEIPT_THRESHOLD_MINUTES,
            MAX_RECEIPT_THRESHOLD_MINUTES,
        ),
        "last_cleanup_at": history.get("last_cleanup_at"),
    }
    return payload


def normalize_notification_history_schema(data_or_notifications: dict) -> dict:
    """Normalize and return the notification history config."""
    if not isinstance(data_or_notifications, dict):
        data_or_notifications = {}
    if "notifications" in data_or_notifications:
        notifications = data_or_notifications.setdefault("notifications", {})
    else:
        notifications = data_or_notifications
    if not isinstance(notifications, dict):
        notifications = {}
    history = notifications.setdefault("history", {})
    if not isinstance(history, dict):
        history = {}
        notifications["history"] = history

    if (data_or_notifications.get("_storage_layout", {}).get("version") == 3
            and history.get("version") == HISTORY_VERSION
            and isinstance(history.get("records"), list)):
        return history

    history["version"] = HISTORY_VERSION
    history["retention_days"] = _clamp_int(
        history.get("retention_days"),
        DEFAULT_RETENTION_DAYS,
        MIN_RETENTION_DAYS,
        MAX_RETENTION_DAYS,
    )
    history["store_message_preview"] = history.get("store_message_preview") is True
    history["receipt_threshold_minutes"] = _clamp_int(
        history.get("receipt_threshold_minutes"),
        DEFAULT_RECEIPT_THRESHOLD_MINUTES,
        MIN_RECEIPT_THRESHOLD_MINUTES,
        MAX_RECEIPT_THRESHOLD_MINUTES,
    )
    records = history.get("records")
    if not isinstance(records, list):
        records = []
    clean_records = []
    for record in records:
        if not isinstance(record, dict):
            continue
        clean = dict(record)
        clean["status"] = _normalize_status(clean.get("status"))
        clean.setdefault("id", f"notification_delivery_{uuid.uuid4().hex}")
        clean.setdefault("batch_id", clean["id"])
        clean.setdefault("created_at", _iso_now())
        clean.setdefault("updated_at", clean.get("created_at"))
        clean.setdefault("send_attempted_at", clean.get("sent_at"))
        clean.setdefault("ha_accepted_at", clean.get("accepted_at"))
        clean.setdefault("failed_at", None)
        clean.setdefault("skipped_at", None)
        clean.setdefault("interrupted_at", None)
        clean.setdefault("device_delivery_status", clean.get("delivery_confirmation") or "not_available")
        clean["device_delivery_status"] = _normalize_device_delivery_status(clean.get("device_delivery_status"))
        clean.setdefault("device_delivered_at", None)
        clean.setdefault("device_delivery_source", None)
        clean.setdefault("device_delivery_message", None)
        clean["receipt_requested"] = bool(clean.get("receipt_requested", False))
        legacy_receipt = {
            "not_available": "not_requested",
            "not_confirmed": "awaiting_receipt",
            "confirmed": "receipt_confirmed",
            "failed": "no_receipt_observed",
        }.get(clean.get("device_delivery_status"), "not_requested")
        clean["receipt_state"] = _normalize_receipt_state(clean.get("receipt_state") or legacy_receipt)
        clean.setdefault("receipt_confirmed_at", clean.get("device_delivered_at"))
        clean.setdefault("receipt_threshold_at", None)
        clean.setdefault("expected_mobile_device_id", None)
        clean.setdefault("receipt_device_aliases", [])
        clean.setdefault("receipt_match_type", None)
        clean.setdefault("receipt_last_event_at", None)
        clean.setdefault("receipt_last_event_source", None)
        clean.setdefault("receipt_last_event_reason", None)
        clean.setdefault("receipt_correlation", {})
        clean.setdefault("delivery_correlation_hash", None)
        clean["interaction_state"] = _normalize_interaction_state(clean.get("interaction_state"))
        clean.setdefault("interaction_action_key", None)
        clean.setdefault("interaction_action_label", None)
        clean.setdefault("interaction_at", None)
        clean.setdefault("action_result", None)
        clean.setdefault("action_result_reason", None)
        clean.setdefault("action_result_at", None)
        if clean.get("device_delivery_source") is not None:
            clean["device_delivery_source"] = _safe_text(clean.get("device_delivery_source"), 120) or None
        if clean.get("device_delivery_message") is not None:
            clean["device_delivery_message"] = _safe_text(clean.get("device_delivery_message"), 240) or None
        if clean.get("expected_mobile_device_id") is not None:
            clean["expected_mobile_device_id"] = _safe_text(clean.get("expected_mobile_device_id"), 160) or None
        clean["receipt_device_aliases"] = _safe_alias_list(clean.get("receipt_device_aliases"))
        if clean.get("receipt_match_type") is not None:
            clean["receipt_match_type"] = _safe_text(clean.get("receipt_match_type"), 40) or None
        if clean.get("receipt_last_event_source") is not None:
            clean["receipt_last_event_source"] = _safe_text(clean.get("receipt_last_event_source"), 120) or None
        if clean.get("receipt_last_event_reason") is not None:
            clean["receipt_last_event_reason"] = _safe_text(clean.get("receipt_last_event_reason"), 120) or None
        clean["receipt_correlation"] = _safe_correlation(clean.get("receipt_correlation"))
        if clean.get("interaction_action_key") is not None:
            clean["interaction_action_key"] = _safe_text(clean.get("interaction_action_key"), 80) or None
        if clean.get("interaction_action_label") is not None:
            clean["interaction_action_label"] = _safe_text(clean.get("interaction_action_label"), 120) or None
        if clean.get("action_result") is not None:
            clean["action_result"] = _safe_text(clean.get("action_result"), 40) or None
        if clean.get("action_result_reason") is not None:
            clean["action_result_reason"] = _safe_text(clean.get("action_result_reason"), 120) or None
        for key, limit in {
            "departure_episode_id": 160,
            "phone_departure_profile_id": 160,
            "phone_departure_profile_name": 160,
            "departure_actor_name": 160,
            "departure_actor_type": 40,
            "departure_trigger_entity_id": 160,
            "departure_person_name": 160,
            "departure_device_name": 160,
            "departure_action_type": 80,
            "requested_mode": 80,
            "current_mode": 80,
            "arm_result": 80,
        }.items():
            clean[key] = _safe_text(clean.get(key), limit) or None
        clean["message_preview"] = _sanitize_message_preview(clean.get("message_preview"))
        clean_records.append(clean)
    history["records"] = clean_records[-MAX_RECORDS:]
    history["receipt_diagnostics"] = _normalize_receipt_diagnostics(history.get("receipt_diagnostics"))
    history.setdefault("last_cleanup_at", None)
    cleanup_notification_history(history)
    return history


def _normalize_status(status: Any) -> str:
    value = str(status or "pending").strip().lower()
    return value if value in VALID_STATUSES else "pending"


def _normalize_device_delivery_status(status: Any) -> str:
    value = str(status or "not_available").strip().lower()
    return value if value in VALID_DEVICE_DELIVERY_STATUSES else "not_available"


def _normalize_receipt_state(status: Any) -> str:
    value = str(status or "not_requested").strip().lower()
    return value if value in VALID_RECEIPT_STATES else "not_requested"


def _normalize_interaction_state(status: Any) -> str:
    value = str(status or "none").strip().lower()
    return value if value in VALID_INTERACTION_STATES else "none"


def new_notification_delivery_id() -> str:
    """Return an opaque per-device delivery token for Companion receipt matching."""
    return secrets.token_urlsafe(24)


def notification_delivery_digest(delivery_id: Any) -> str:
    return hashlib.sha256(str(delivery_id or "").encode("utf-8")).hexdigest()


def _short_digest(value: Any) -> str | None:
    text = str(value or "").strip()
    if not text:
        return None
    return notification_delivery_digest(text)[:16]


def _safe_alias_list(values: Any) -> list[str]:
    if not isinstance(values, (list, tuple, set)):
        values = [values] if values is not None else []
    seen: set[str] = set()
    aliases: list[str] = []
    for value in values:
        text = _safe_text(value, 160)
        if not text or text in seen:
            continue
        seen.add(text)
        aliases.append(text)
        if len(aliases) >= 24:
            break
    return aliases


def _hash_safe_value(value: Any) -> str | None:
    text = str(value or "").strip()
    if not text:
        return None
    return notification_delivery_digest(text)


def _safe_correlation(value: Any) -> dict:
    src = value if isinstance(value, dict) else {}
    clean: dict[str, Any] = {}
    for key in ("tag_hash", "title_hash", "message_hash", "event_type", "actionable"):
        if key in src:
            if key.endswith("_hash"):
                text = str(src.get(key) or "").strip()
                if re.fullmatch(r"[a-f0-9]{64}", text):
                    clean[key] = text
            elif key == "actionable":
                clean[key] = bool(src.get(key))
            else:
                safe = _safe_text(src.get(key), 80)
                if safe:
                    clean[key] = safe
    return clean


def build_receipt_correlation(
    *,
    title: Any = None,
    message: Any = None,
    tag: Any = None,
    event_type: Any = None,
    actionable: Any = None,
) -> dict:
    """Return privacy-safe correlation hashes for tokenless receipt fallback."""
    clean: dict[str, Any] = {}
    tag_hash = _hash_safe_value(tag)
    title_hash = _hash_safe_value(title)
    message_hash = _hash_safe_value(message)
    if tag_hash:
        clean["tag_hash"] = tag_hash
    if title_hash:
        clean["title_hash"] = title_hash
    if message_hash:
        clean["message_hash"] = message_hash
    event = _safe_text(event_type, 80)
    if event:
        clean["event_type"] = event
    if actionable is not None:
        clean["actionable"] = bool(actionable)
    return clean


def _normalize_receipt_diagnostics(values: Any) -> list[dict]:
    if not isinstance(values, list):
        return []
    clean: list[dict] = []
    for item in values[-MAX_RECEIPT_DIAGNOSTICS:]:
        if not isinstance(item, dict):
            continue
        entry = {
            "created_at": _safe_text(item.get("created_at"), 80) or _iso_now(),
            "source": _safe_text(item.get("source"), 120) or "mobile_app_notification_received",
            "reason": _safe_text(item.get("reason"), 120) or "unmatched",
            "event_device_id": _safe_text(item.get("event_device_id"), 160) or None,
            "delivery_hash_prefix": _safe_text(item.get("delivery_hash_prefix"), 24) or None,
            "keys_present": _safe_alias_list(item.get("keys_present")),
        }
        clean.append(entry)
    return clean


def _normalize_category(category: Any, event_type: str, context: dict | None, actionable: bool) -> str:
    explicit = str(category or "").strip()
    if explicit in VALID_CATEGORIES:
        return explicit
    ctx = context if isinstance(context, dict) else {}
    event = str(event_type or "").lower()
    if ctx.get("force_notification_test") or ctx.get("test") or "test" in event:
        return "test"
    if "sos" in event or "duress" in event:
        return "sos_duress"
    if "sensor_alert" in event or event == "sensor_anomaly":
        return "sensor_alerts"
    if "temporary" in event or "guest" in event:
        return "temporary_access"
    if "location" in event or "departure" in event or "auto_arm" in event:
        return "phone_departure"
    if actionable:
        return "actionable_alarm"
    if event.startswith("alarm_") or event.startswith("entry_delay") or event.startswith("exit_delay"):
        return "alarm_lifecycle"
    return "system"


def normalize_notification_category(
    event_type: str,
    context: dict | None = None,
    *,
    actionable: bool = False,
) -> str:
    """Expose the history category resolver to transport adapters."""
    return _normalize_category(None, event_type, context, actionable)


def _reason_for(event_type: str, context: dict | None, category: str) -> tuple[str, dict]:
    ctx = context if isinstance(context, dict) else {}
    event = str(event_type or "").strip()
    params: dict[str, str | int | float | bool | None] = {}

    def pick(*names: str) -> str:
        for name in names:
            value = ctx.get(name)
            if value is not None and str(value).strip():
                return str(value).strip()
        return ""

    sensor = pick("sensor_name", "sensor", "source_entity_name", "source")
    if sensor:
        params["sensor_name"] = sensor
    profile = pick("profile_name", "profile")
    if profile:
        params["profile_name"] = profile
    departure_actor = pick(
        "departure_actor_name", "departure_actor", "departure_person_name",
        "departure_device_name", "departure_entity_name",
    )
    if departure_actor and departure_actor != "?" and not departure_actor.startswith(("person.", "device_tracker.")):
        params["departure_actor"] = departure_actor
        params["departure_actor_type"] = pick("departure_actor_type") or "device"
    rule = pick("rule_name", "alert_rule_name")
    if rule:
        params["rule_name"] = rule
    minutes = ctx.get("cooldown_minutes") or ctx.get("minutes") or ctx.get("elapsed_minutes")
    if minutes is not None and str(minutes).strip():
        params["minutes"] = minutes

    if event in {"alarm_triggered", "alarm_triggered_actionable"}:
        return "notifications.history.reason.alarmTriggered", params
    if event.startswith("entry_delay"):
        return "notifications.history.reason.entryDelay", params
    if "still_triggered" in event or "reminder" in event:
        return "notifications.history.reason.stillTriggeredActivity", params
    if "escalat" in event:
        return "notifications.history.reason.alarmEscalation", params
    if category == "sos_duress":
        return "notifications.history.reason.sos", params
    if category == "sensor_alerts":
        return "notifications.history.reason.sensorAlert", params
    if category == "temporary_access":
        return "notifications.history.reason.temporaryAccess", params
    if category == "phone_departure":
        return "notifications.history.reason.locationAutoArm", params
    if category == "test":
        return "notifications.history.reason.test", params
    return "notifications.history.reason.system", params


def _safe_text(value: Any, limit: int = 200) -> str:
    text = str(value or "").strip()
    for pattern in SENSITIVE_PATTERNS:
        text = pattern.sub("[redacted]", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:limit]


def _sanitize_message_preview(value: Any) -> dict | None:
    if value is None:
        return None
    if isinstance(value, dict):
        title = _safe_text(value.get("title"), 160)
        message = _safe_text(value.get("message") or value.get("body"), MESSAGE_PREVIEW_MAX_CHARS)
        subtitle = _safe_text(value.get("subtitle"), 160)
    else:
        title = ""
        message = _safe_text(value, MESSAGE_PREVIEW_MAX_CHARS)
        subtitle = ""
    total = len(title) + len(message) + len(subtitle)
    if total > MESSAGE_PREVIEW_MAX_CHARS:
        remaining = max(0, MESSAGE_PREVIEW_MAX_CHARS - len(title) - len(subtitle))
        message = message[:remaining]
    preview = {"title": title, "message": message}
    if subtitle:
        preview["subtitle"] = subtitle
    return preview if title or message or subtitle else None


def _message_preview_from_prepared(prepared: dict | None, history: dict) -> dict | None:
    if not bool(history.get("store_message_preview")):
        return None
    prepared = prepared if isinstance(prepared, dict) else {}
    return _sanitize_message_preview({
        "title": prepared.get("title"),
        "subtitle": prepared.get("subtitle"),
        "message": prepared.get("message"),
    })


def safe_failure_message(exc: Any = None, *, code: str | None = None, message: str | None = None) -> tuple[str, str]:
    failure_code = str(code or "").strip() or "service_call_failed"
    if message:
        safe = _safe_text(message, 240)
    elif exc is not None:
        safe = _safe_text(str(exc), 240)
    else:
        safe = ""
    if not safe:
        safe = {
            "device_disabled": "Notification device is disabled.",
            "group_empty": "Notification group has no available devices.",
            "user_has_no_device": "This person has no enabled phone assigned.",
            "user_disabled": "This person is disabled or no longer exists.",
            "target_not_found": "Notification target was not found.",
            "notifications_disabled": "Notifications are disabled.",
            "rule_disabled": "Notification rule is disabled.",
            "rule_empty": "Notification rule has no targets.",
            "invalid_custom_event": "Custom event target is missing an event name.",
            "service_call_failed": "Notification service call failed.",
            "superseded_before_delivery": "Superseded before delivery by a newer alarm lifecycle state.",
            "interrupted": "RUBISE restarted before the notification result was known.",
            "user_access_ended": "Not sent: this person's temporary access is not active now.",
            "user_absent": "Not sent: this person is marked Absent. SOS alerts still reach them.",
        }.get(failure_code, "Notification request could not be completed.")
    return failure_code, safe


def _device_snapshot(device_id: str | None, device: dict | None) -> tuple[str, str, str | None]:
    did = str(device_id or "").strip()
    dev = device if isinstance(device, dict) else {}
    name = str(dev.get("name") or dev.get("service") or did or "Unknown device").strip()
    service = str(dev.get("service") or did or "").strip() or None
    return did, name, service


def _delivery_behavior(prepared: dict | None) -> str:
    prepared = prepared if isinstance(prepared, dict) else {}
    behavior = prepared.get("delivery_behavior") if isinstance(prepared.get("delivery_behavior"), dict) else {}
    return str(behavior.get("behavior") or behavior.get("source") or "device_default")


def _delivery_resolution(prepared: dict | None, context: dict | None) -> dict[str, str | None]:
    prepared = prepared if isinstance(prepared, dict) else {}
    ctx = context if isinstance(context, dict) else {}
    behavior = prepared.get("delivery_behavior") if isinstance(prepared.get("delivery_behavior"), dict) else {}
    return {
        "alarm_mode_key": _safe_text(behavior.get("mode_key") or ctx.get("alarm_mode_key"), 80) or None,
        "mode_notification_severity": _safe_text(
            behavior.get("mode_notification_severity") or ctx.get("mode_notification_severity"),
            40,
        ) or None,
        "mode_notification_resolution": _safe_text(
            behavior.get("mode_notification_resolution") or ctx.get("mode_notification_resolution"),
            80,
        ) or None,
        "mode_notification_snapshot_at": _safe_text(ctx.get("mode_notification_snapshot_at"), 80) or None,
        "requested_delivery_behavior": _safe_text(
            behavior.get("requested_behavior") or behavior.get("behavior"),
            40,
        ) or None,
        "effective_delivery_behavior": _safe_text(
            behavior.get("effective_behavior") or behavior.get("behavior"),
            40,
        ) or None,
        "delivery_resolution_source": _safe_text(
            behavior.get("resolution_source") or behavior.get("source"),
            80,
        ) or None,
        "message_editor_scope": _safe_text(behavior.get("message_editor_scope"), 40) or None,
        "effective_notification_mode": _safe_text(prepared.get("effective_mode"), 40) or None,
    }


def _severity(prepared: dict | None, context: dict | None) -> str:
    prepared = prepared if isinstance(prepared, dict) else {}
    ctx = context if isinstance(context, dict) else {}
    delivery_context = prepared.get("delivery_context") if isinstance(prepared.get("delivery_context"), dict) else {}
    return str(delivery_context.get("severity") or ctx.get("severity") or "default")


def _language(prepared: dict | None) -> str:
    prepared = prepared if isinstance(prepared, dict) else {}
    settings = prepared.get("settings") if isinstance(prepared.get("settings"), dict) else {}
    template = prepared.get("template") if isinstance(prepared.get("template"), dict) else {}
    return str(template.get("language") or settings.get("language") or "en")


def action_labels_from_payload(payload: dict | None) -> list[str]:
    payload = payload if isinstance(payload, dict) else {}
    data = payload.get("data") if isinstance(payload.get("data"), dict) else {}
    actions = data.get("actions") if isinstance(data.get("actions"), list) else []
    labels: list[str] = []
    for action in actions:
        if not isinstance(action, dict):
            continue
        title = str(action.get("title") or "").strip()
        if title:
            labels.append(title[:32])
    return labels[:3]


async def record_notification_history(
    storage,
    *,
    status: str,
    event_type: str,
    context: dict | None = None,
    prepared: dict | None = None,
    device_id: str | None = None,
    device: dict | None = None,
    requested_target_type: str | None = None,
    requested_target_id: str | None = None,
    requested_target_name: str | None = None,
    batch_id: str | None = None,
    actionable: bool = False,
    action_labels: list[str] | None = None,
    failure_code: str | None = None,
    failure_message_safe: str | None = None,
    send_attempted: bool = False,
    delivery_id: str | None = None,
) -> str | None:
    """Coalesce ordinary records; durably reserve a supplied stable delivery ID."""
    try:
        data = storage.data if hasattr(storage, "data") else {}
        history = _history_for_storage(storage)
        if delivery_id is not None:
            if not isinstance(delivery_id, str) or not delivery_id.startswith("device_alert_notice_") or len(delivery_id) > 128:
                raise ValueError("invalid_delivery_id")
            existing = next((item for item in history.get("records", []) if item.get("id") == delivery_id), None)
            if existing is not None:
                if existing.get("resolved_device_id") != device_id:
                    raise ValueError("delivery_target_mismatch")
                # A concurrent creator may still be awaiting its first commit.
                if _accepts_keyword(storage.save, "durable_history"):
                    await storage.save(emit_config_changed=False, durable_history=True)
                else:
                    await storage.save(emit_config_changed=False)
                return delivery_id
        now = _iso_now()
        did, dname, service = _device_snapshot(device_id, device or (prepared or {}).get("device"))
        status = _normalize_status(status)
        category = _normalize_category(None, event_type, context, actionable)
        departure_context = (context or {}) if category == "phone_departure" else {}
        delivery_resolution = _delivery_resolution(prepared, context)
        reason_key, reason_params = _reason_for(event_type, context, category)
        if failure_code and not failure_message_safe:
            failure_code, failure_message_safe = safe_failure_message(code=failure_code)
        record = {
            "id": delivery_id or f"notification_delivery_{uuid.uuid4().hex}",
            "batch_id": batch_id or f"notification_batch_{uuid.uuid4().hex}",
            "created_at": now,
            "updated_at": now,
            "send_attempted_at": now if (send_attempted or status in {"accepted", "failed"}) and status not in {"skipped", "interrupted"} else None,
            "ha_accepted_at": now if status == "accepted" else None,
            "failed_at": now if status == "failed" else None,
            "skipped_at": now if status == "skipped" else None,
            "interrupted_at": now if status == "interrupted" else None,
            "device_delivery_status": "not_available",
            "device_delivered_at": None,
            "device_delivery_source": None,
            "device_delivery_message": None,
            "receipt_requested": False,
            "receipt_state": "not_requested",
            "receipt_confirmed_at": None,
            "receipt_threshold_at": None,
            "expected_mobile_device_id": None,
            "delivery_correlation_hash": None,
            "interaction_state": "none",
            "interaction_action_key": None,
            "interaction_action_label": None,
            "interaction_at": None,
            "status": status,
            "event_type": str(event_type or "unknown"),
            "category": category,
            **({"duress": True} if is_duress_notification(event_type, context) else {}),
            "reason_key": reason_key,
            "reason_params": reason_params,
            "incident_id": _safe_text((context or {}).get("incident_id") or (context or {}).get("alarm_incident_id") or (context or {}).get("sos_incident_id"), 120) or None,
            "actionable": bool(actionable),
            "action_labels": [_safe_text(label, 32) for label in (action_labels or []) if str(label or "").strip()][:3],
            "requested_target_type": str(requested_target_type or "device"),
            "requested_target_id": _safe_text(requested_target_id, 160) or None,
            "requested_target_name": _safe_text(requested_target_name, 160) or None,
            "resolved_device_id": did or None,
            "resolved_device_name": dname,
            "notify_service_snapshot": _safe_text(service, 160) or None,
            "severity": _severity(prepared, context),
            "delivery_behavior": _delivery_behavior(prepared),
            **delivery_resolution,
            "language": _language(prepared),
            "source_rule_id": _safe_text((context or {}).get("rule_id"), 160) or None,
            "source_rule_name": _safe_text((context or {}).get("rule_name"), 160) or None,
            "source_profile_id": _safe_text((context or {}).get("profile_id"), 160) or None,
            "source_profile_name": _safe_text((context or {}).get("profile_name"), 160) or None,
            "departure_episode_id": _safe_text(departure_context.get("departure_episode_id") or departure_context.get("episode_id"), 160) or None,
            "phone_departure_profile_id": _safe_text(departure_context.get("phone_departure_profile_id") or departure_context.get("profile_id"), 160) or None,
            "phone_departure_profile_name": _safe_text(departure_context.get("phone_departure_profile_name") or departure_context.get("profile_name"), 160) or None,
            "departure_actor_name": _safe_text(departure_context.get("departure_actor_name") or departure_context.get("departure_actor") or departure_context.get("departure_entity_name"), 160) or None,
            "departure_actor_type": _safe_text(departure_context.get("departure_actor_type"), 40) or None,
            "departure_trigger_entity_id": _safe_text(departure_context.get("departure_trigger_entity_id") or departure_context.get("departure_trigger_entity") or departure_context.get("departure_entity"), 160) or None,
            "departure_person_name": _safe_text(departure_context.get("departure_person_name") or departure_context.get("departure_person"), 160) or None,
            "departure_device_name": _safe_text(departure_context.get("departure_device_name") or departure_context.get("departure_device"), 160) or None,
            "departure_action_type": _safe_text(departure_context.get("departure_action_type"), 80) or None,
            "requested_mode": _safe_text((context or {}).get("requested_mode") or (context or {}).get("requested_mode_label") or (context or {}).get("mode_label"), 80) or None,
            "current_mode": _safe_text((context or {}).get("current_mode"), 80) or None,
            "arm_result": _safe_text((context or {}).get("result") or (context or {}).get("reason"), 80) or None,
            "message_preview": _message_preview_from_prepared(prepared, history),
            "speech_timing": {
                key: value for key, value in (context or {}).items()
                if key in {"duration", "remaining_seconds", "days", "count", "attempts"}
                and isinstance(value, (int, float)) and not isinstance(value, bool)
                and 0 <= value <= 31536000
            },
            "failure_code": _safe_text(failure_code, 80) or None,
            "failure_message_safe": _safe_text(failure_message_safe, 240) or None,
        }
        history.setdefault("records", []).append(record)
        _journal_notification_record(storage, record)
        cleanup_notification_history(history, storage=storage)
        if delivery_id is not None:
            try:
                if _accepts_keyword(storage.save, "durable_history"):
                    await storage.save(emit_config_changed=False, durable_history=True)
                else:
                    await storage.save(emit_config_changed=False)
            except BaseException:
                previous = history["records"]
                kept = [item for item in previous if item is not record]
                prune = getattr(storage, "record_history_prune", None)
                if callable(prune):
                    prune(("notifications", "history", "records"), previous, kept)
                previous[:] = kept
                raise
        else:
            await _save_history_best_effort(storage)
        return str(record["id"])
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification history write failed: %s", exc)
        return None


def incident_recipient_ids(storage, incident_id) -> set[str]:
    """Targets History shows were sent (or tried) this incident, for its resolve."""
    incident = _safe_text(incident_id, 120)
    if not incident:
        return set()
    try:
        history = _history_for_storage(storage)
        return {
            str(record.get("resolved_device_id"))
            for record in history.get("records", [])
            if isinstance(record, dict)
            and record.get("incident_id") == incident
            and record.get("resolved_device_id")
            and record.get("status") != "skipped"
        }
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: could not read incident recipients: %s", exc)
        return set()


async def hide_incident_from_origin_feed(storage, incident_id, target_ids) -> int:
    """A phone that raises duress mid-incident loses the rows it already has."""
    incident = _safe_text(incident_id, 120)
    targets = {str(value) for value in target_ids or ()}
    if not incident or not targets:
        return 0
    try:
        history = _history_for_storage(storage)
        hidden = 0
        for record in history.get("records", []):
            if (
                isinstance(record, dict)
                and record.get("incident_id") == incident
                and str(record.get("resolved_device_id") or "") in targets
                and record.get("hidden_from_origin_feed") is not True
            ):
                record["hidden_from_origin_feed"] = True
                _journal_notification_record(storage, record)
                hidden += 1
        if hidden:
            await _save_history_best_effort(storage)
        return hidden
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: could not hide incident rows from origin feed: %s", exc)
        return 0


async def update_notification_history(
    storage,
    record_id: str | None,
    *,
    status: str,
    failure_code: str | None = None,
    failure_message_safe: str | None = None,
    exception: Any = None,
    mark_send_attempted: bool = False,
    device_delivery_status: str | None = None,
    device_delivered_at: str | None = None,
    device_delivery_source: str | None = None,
    device_delivery_message: str | None = None,
) -> None:
    """Update a pending notification-history record without raising."""
    if not record_id:
        return
    try:
        history = _history_for_storage(storage)
        for record in reversed(history.get("records", [])):
            if isinstance(record, dict) and record.get("id") == record_id:
                normalized = _normalize_status(status)
                now = _iso_now()
                record["status"] = normalized
                record["updated_at"] = now
                if (mark_send_attempted or normalized in {"accepted", "failed"}) and not record.get("send_attempted_at"):
                    record["send_attempted_at"] = now
                if normalized == "accepted" and not record.get("ha_accepted_at"):
                    record["ha_accepted_at"] = now
                elif normalized == "failed" and not record.get("failed_at"):
                    record["failed_at"] = now
                elif normalized == "skipped" and not record.get("skipped_at"):
                    record["skipped_at"] = now
                elif normalized == "interrupted" and not record.get("interrupted_at"):
                    record["interrupted_at"] = now
                if device_delivery_status is not None:
                    record["device_delivery_status"] = _normalize_device_delivery_status(device_delivery_status)
                else:
                    record["device_delivery_status"] = _normalize_device_delivery_status(record.get("device_delivery_status"))
                if device_delivered_at:
                    record["device_delivered_at"] = str(device_delivered_at).strip()[:80] or None
                if device_delivery_source:
                    record["device_delivery_source"] = _safe_text(device_delivery_source, 120) or None
                if device_delivery_message:
                    record["device_delivery_message"] = _safe_text(device_delivery_message, 240) or None
                if failure_code or failure_message_safe or exception is not None:
                    code, safe = safe_failure_message(exception, code=failure_code, message=failure_message_safe)
                    record["failure_code"] = code
                    record["failure_message_safe"] = safe
                break
        _journal_notification_record(storage, record_id=record_id)
        cleanup_notification_history(history, storage=storage)
        await _save_history_best_effort(storage)
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification history update failed: %s", exc)


async def update_notification_history_receipt_request(
    storage,
    record_id: str | None,
    *,
    receipt_requested: bool,
    receipt_state: str,
    delivery_id: str | None = None,
    expected_mobile_device_id: str | None = None,
    expected_device_aliases: list[str] | None = None,
    correlation: dict | None = None,
    threshold_minutes: Any = None,
    device_delivery_message: str | None = None,
) -> None:
    """Attach or update receipt-tracking metadata for one delivery record."""
    if not record_id:
        return
    try:
        history = _history_for_storage(storage)
        minutes = _clamp_int(
            threshold_minutes if threshold_minutes is not None else history.get("receipt_threshold_minutes"),
            DEFAULT_RECEIPT_THRESHOLD_MINUTES,
            MIN_RECEIPT_THRESHOLD_MINUTES,
            MAX_RECEIPT_THRESHOLD_MINUTES,
        )
        threshold_at = (utcnow() + timedelta(minutes=minutes)).isoformat(timespec="seconds")
        for record in reversed(history.get("records", [])):
            if isinstance(record, dict) and record.get("id") == record_id:
                record["receipt_requested"] = bool(receipt_requested)
                state = _normalize_receipt_state(receipt_state)
                record["receipt_state"] = state
                if delivery_id:
                    record["delivery_correlation_hash"] = notification_delivery_digest(delivery_id)
                if expected_device_aliases is not None:
                    record["receipt_device_aliases"] = _safe_alias_list(expected_device_aliases)
                if correlation is not None:
                    record["receipt_correlation"] = _safe_correlation(correlation)
                if receipt_requested:
                    record["receipt_threshold_at"] = threshold_at
                    record["device_delivery_status"] = "not_confirmed"
                elif state == "unsupported":
                    record["device_delivery_status"] = "not_available"
                if expected_mobile_device_id is not None:
                    record["expected_mobile_device_id"] = _safe_text(expected_mobile_device_id, 160) or None
                if device_delivery_message:
                    record["device_delivery_message"] = _safe_text(device_delivery_message, 240) or None
                record["updated_at"] = _iso_now()
                break
        _journal_notification_record(storage, record_id=record_id)
        cleanup_notification_history(history, storage=storage)
        await _save_history_best_effort(storage)
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification receipt request update failed: %s", exc)


def _alias_variants(value: Any) -> set[str]:
    text = str(value or "").strip()
    if not text:
        return set()
    values = {
        text,
        text.lower(),
        text.removeprefix("notify."),
        text.replace("notify.", ""),
        text.replace("notify_", ""),
    }
    for item in list(values):
        lowered = item.lower()
        for prefix in (
            "notify.mobile_app_",
            "notify_mobile_app_",
            "mobile_app_",
            "notify.",
            "notify_",
        ):
            if lowered.startswith(prefix):
                values.add(item[len(prefix):])
                values.add(lowered[len(prefix):])
    expanded = set(values)
    for item in list(values):
        expanded.add(item.lower())
        expanded.add(re.sub(r"[^a-z0-9]+", "_", item.lower()).strip("_"))
        expanded.add(re.sub(r"[^a-z0-9]+", "", item.lower()))
    return {item for item in expanded if item}


def _record_device_aliases(record: dict) -> set[str]:
    aliases: set[str] = set()
    for value in (
        record.get("expected_mobile_device_id"),
        record.get("resolved_device_id"),
        record.get("notify_service_snapshot"),
        *(record.get("receipt_device_aliases") if isinstance(record.get("receipt_device_aliases"), list) else []),
    ):
        aliases |= _alias_variants(value)
    return aliases


def _event_device_candidates(event_device_id: Any) -> list[str]:
    if isinstance(event_device_id, (list, tuple, set)):
        source = event_device_id
    else:
        source = [event_device_id]
    candidates: list[str] = []
    seen: set[str] = set()
    for value in source:
        candidate = str(value or "").strip()
        if not candidate or candidate in seen:
            continue
        seen.add(candidate)
        candidates.append(candidate)
    return candidates


def _receipt_device_match_type(record: dict, event_device_id: Any) -> str:
    candidates = _event_device_candidates(event_device_id)
    if not candidates:
        return "no_device_id"
    record_aliases = _record_device_aliases(record)
    for candidate in candidates:
        candidate_aliases = _alias_variants(candidate)
        if candidate_aliases & record_aliases:
            return "device_alias"
    return ""


def _receipt_device_matches(record: dict, event_device_id: Any) -> bool:
    return _receipt_device_match_type(record, event_device_id) == "device_alias"


def _mark_record_receipt_confirmed(
    record: dict,
    *,
    now,
    source: str | None,
    message: str | None,
    match_type: str,
) -> None:
    now_iso = now.isoformat(timespec="seconds")
    threshold = _parse_ts(record.get("receipt_threshold_at"))
    late = bool(threshold and now > threshold)
    record["receipt_state"] = "receipt_confirmed_late" if late else "receipt_confirmed"
    record["receipt_confirmed_at"] = now_iso
    record["receipt_match_type"] = _safe_text(match_type, 40) or None
    record["receipt_last_event_at"] = now_iso
    record["receipt_last_event_source"] = _safe_text(source or "mobile_app_notification_received", 120)
    record["receipt_last_event_reason"] = None
    record["device_delivery_status"] = "confirmed"
    record["device_delivered_at"] = now_iso
    record["device_delivery_source"] = _safe_text(source or "mobile_app_notification_received", 120)
    if message:
        record["device_delivery_message"] = _safe_text(message, 240) or None
    record["updated_at"] = now_iso


def _mark_record_receipt_unmatched(
    record: dict,
    *,
    now_iso: str,
    source: str | None,
    reason: str,
) -> None:
    if record.get("receipt_state") == "awaiting_receipt":
        record["receipt_state"] = "receipt_event_unmatched"
    record["receipt_last_event_at"] = now_iso
    record["receipt_last_event_source"] = _safe_text(source or "mobile_app_notification_received", 120)
    record["receipt_last_event_reason"] = _safe_text(reason, 120)
    record["device_delivery_message"] = _safe_text(reason.replace("_", " "), 240) or None
    record["updated_at"] = now_iso


DELIVERY_ATTEMPT_STATUSES = frozenset({
    "queued", "unavailable", "handled", "unconfirmed", "test_bypassed", "suppressed", "budget_or_coalesced",
    "accepted_by_fcm", "accepted_by_push_server", "provider_outcome_unknown", "invalid_destination",
    "sender_project_mismatch", "provider_temporarily_unavailable", "provider_rejected",
    "provider_auth_error", "payload_invalid", "payload_too_large", "expired", "processing",
    "relay_busy", "submission_unconfirmed", "forwarding_paused", "quota_general_exhausted",
    "quota_critical_exhausted", "burst_limited", "revoked", "authorization_invalid",
    "invalid_proof", "idempotency_conflict", "security_store_unavailable", "request_timeout", "payload_expired",
    "persistence_failed", "superseded", "device_suppressed",
})


def public_delivery_attempts(record):
    rows = record.get("delivery_attempts", [])
    if not isinstance(rows, list):
        return []
    return [{"channel": row["channel"], "status": row["status"], "observed_at": row["observed_at"]}
            for row in rows[-32:] if isinstance(row, dict)
            and row.get("channel") in {"direct", "wake", "content"}
            and row.get("status") in DELIVERY_ATTEMPT_STATUSES
            and isinstance(row.get("observed_at"), str)]


async def record_notification_delivery_attempt(storage, delivery_id, channel, status):
    """Transport facts are not device receipts and cannot change receipt status."""
    if channel not in {"direct", "wake", "content"}:
        return
    status = status if status in DELIVERY_ATTEMPT_STATUSES else "provider_outcome_unknown"
    digest = notification_delivery_digest(delivery_id)
    history = _history_for_storage(storage)
    for record in reversed(history.get("records", [])):
        if record.get("delivery_correlation_hash") != digest:
            continue
        rows = public_delivery_attempts(record)
        rows.append({"channel": channel, "status": status, "observed_at": _iso_now()})
        record["delivery_attempts"] = rows[-32:]
        _journal_notification_record(storage, record)
        # Existing coalesced history persistence, not another delivery ledger or
        # synchronous durability boundary on the direct/cloud send path.
        await _save_history_best_effort(storage)
        return


async def confirm_notification_receipt(
    storage,
    delivery_id: str | None,
    *,
    event_device_id: str | None = None,
    source: str | None = None,
    message: str | None = None,
    persist: bool = True,
) -> bool:
    """Mark a Companion receipt as confirmed when it matches a known delivery."""
    if not str(delivery_id or "").strip():
        return False
    digest = notification_delivery_digest(delivery_id)
    try:
        history = _history_for_storage(storage)
        now = utcnow()
        now_iso = now.isoformat(timespec="seconds")
        for record in reversed(history.get("records", [])):
            if not isinstance(record, dict):
                continue
            if record.get("delivery_correlation_hash") != digest:
                continue
            if not bool(record.get("receipt_requested")):
                _mark_record_receipt_unmatched(
                    record,
                    now_iso=now_iso,
                    source=source,
                    reason="receipt_not_requested",
                )
                _journal_notification_record(storage, record)
                cleanup_notification_history(history, storage=storage)
                if persist:
                    await _save_history_best_effort(storage)
                continue
            match_type = _receipt_device_match_type(record, event_device_id)
            if match_type != "device_alias":
                # The opaque delivery token is unique to this notification payload.
                # Companion may report a HA device-registry/webhook id that RUBISE has
                # not yet learned, so accept the token while preserving the weaker
                # match type for diagnostics.
                match_type = "token_only"
            _mark_record_receipt_confirmed(
                record,
                now=now,
                source=source,
                message=message,
                match_type=match_type,
            )
            _journal_notification_record(storage, record)
            cleanup_notification_history(history, storage=storage)
            if persist:
                await _save_history_best_effort(storage)
            return True
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification receipt confirmation failed: %s", exc)
    return False


def _normalized_event_key(value: Any) -> str:
    return re.sub(r"[^a-z0-9]+", "", str(value or "").lower())


def _event_value(value: Any, *keys: str, depth: int = 4) -> Any:
    if depth < 0:
        return None
    normalized_keys = {_normalized_event_key(key) for key in keys if str(key or "").strip()}
    if isinstance(value, dict):
        for key, child in value.items():
            if _normalized_event_key(key) in normalized_keys and str(child or "").strip():
                return child
        for child in value.values():
            found = _event_value(child, *keys, depth=depth - 1)
            if found is not None and str(found or "").strip():
                return found
    elif isinstance(value, list):
        for child in value:
            found = _event_value(child, *keys, depth=depth - 1)
            if found is not None and str(found or "").strip():
                return found
    return None


def receipt_correlation_from_event(data: dict | None) -> dict:
    """Build safe receipt correlation hashes from a Companion event payload."""
    payload = data if isinstance(data, dict) else {}
    return build_receipt_correlation(
        title=_event_value(payload, "title", "notification_title"),
        message=_event_value(payload, "message", "body", "notification_message"),
        tag=_event_value(
            payload,
            "tag",
            "notification_tag",
            "notificationTag",
            "android.notification.tag",
        ),
        event_type=_event_value(payload, "event_type", "eventType", "notification_event"),
        actionable=_event_value(payload, "actionable"),
    )


def _correlation_score(record: dict, event_correlation: dict) -> int:
    record_correlation = record.get("receipt_correlation") if isinstance(record.get("receipt_correlation"), dict) else {}
    if not record_correlation or not event_correlation:
        return 0
    score = 0
    if record_correlation.get("tag_hash") and record_correlation.get("tag_hash") == event_correlation.get("tag_hash"):
        score += 8
    if record_correlation.get("title_hash") and record_correlation.get("title_hash") == event_correlation.get("title_hash"):
        score += 2
    if record_correlation.get("message_hash") and record_correlation.get("message_hash") == event_correlation.get("message_hash"):
        score += 2
    if record_correlation.get("event_type") and record_correlation.get("event_type") == event_correlation.get("event_type"):
        score += 1
    return score


def _receipt_correlation_match_type(score: int) -> str:
    if score >= 8:
        return "fallback_correlation"
    if score >= 4:
        return "fallback_content"
    if score >= 2:
        return "fallback_message"
    return ""


async def confirm_notification_receipt_by_event(
    storage,
    data: dict | None,
    *,
    event_device_id: str | None = None,
    source: str | None = None,
    message: str | None = None,
) -> bool:
    """Best-effort Companion receipt match for events that do not echo the token."""
    event_correlation = receipt_correlation_from_event(data)
    try:
        history = _history_for_storage(storage)
        now = utcnow()
        matches: list[tuple[int, dict]] = []
        for record in reversed(history.get("records", [])):
            if not isinstance(record, dict):
                continue
            if record.get("receipt_state") not in {"awaiting_receipt", "receipt_event_unmatched"}:
                continue
            if not bool(record.get("receipt_requested")):
                continue
            device_matches = _receipt_device_matches(record, event_device_id)
            score = _correlation_score(record, event_correlation)
            if device_matches and _receipt_correlation_match_type(score):
                matches.append((score, record))
            elif score >= 8:
                matches.append((score, record))
        if matches:
            matches.sort(key=lambda item: item[0], reverse=True)
        if matches and (len(matches) == 1 or matches[0][0] > matches[1][0]):
            score, record = matches[0]
            _mark_record_receipt_confirmed(
                record,
                now=now,
                source=source,
                message=message,
                match_type=_receipt_correlation_match_type(score),
            )
            _journal_notification_record(storage, record)
            cleanup_notification_history(history, storage=storage)
            await _save_history_best_effort(storage)
            return True
        if matches:
            await record_notification_receipt_diagnostic(
                storage,
                data,
                event_device_id=event_device_id,
                source=source,
                reason="ambiguous_tokenless_receipt",
            )
        return False
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: tokenless notification receipt confirmation failed: %s", exc)
        return False


def _receipt_event_keys(value: Any, *, depth: int = 3) -> list[str]:
    keys: set[str] = set()
    if depth < 0:
        return []
    if isinstance(value, dict):
        for key, child in value.items():
            keys.add(str(key)[:80])
            keys.update(_receipt_event_keys(child, depth=depth - 1))
    elif isinstance(value, list):
        for child in value[:8]:
            keys.update(_receipt_event_keys(child, depth=depth - 1))
    return sorted(keys)[:40]


async def record_notification_receipt_diagnostic(
    storage,
    data: dict | None,
    *,
    event_device_id: str | None = None,
    source: str | None = None,
    reason: str = "unmatched",
    delivery_id: str | None = None,
) -> None:
    """Store a short, redacted diagnostic for receipt events that did not match."""
    try:
        history = _history_for_storage(storage)
        diagnostics = history.setdefault("receipt_diagnostics", [])
        diagnostics.append({
            "created_at": _iso_now(),
            "source": _safe_text(source or "mobile_app_notification_received", 120),
            "reason": _safe_text(reason, 120),
            "event_device_id": _safe_text(event_device_id, 160) or None,
            "delivery_hash_prefix": _short_digest(delivery_id),
            "keys_present": _receipt_event_keys(data if isinstance(data, dict) else {}),
        })
        history["receipt_diagnostics"] = _normalize_receipt_diagnostics(diagnostics)
        _journal_notification_metadata(storage, history)
        cleanup_notification_history(history, storage=storage)
        await _save_history_best_effort(storage)
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification receipt diagnostic write failed: %s", exc)


async def mark_notification_history_interaction(
    storage,
    record_id: str | None,
    *,
    action_key: str | None = None,
    action_label: str | None = None,
    authorization_method: str | None = None,
    authorization_result: str | None = None,
    authorization_reason: str | None = None,
    assigned_user_id: str | None = None,
    action_result: str | None = None,
    action_result_reason: str | None = None,
) -> None:
    """Record that a user interacted with an actionable notification."""
    if not record_id:
        return
    try:
        history = _history_for_storage(storage)
        now_iso = _iso_now()
        for record in reversed(history.get("records", [])):
            if isinstance(record, dict) and record.get("id") == record_id:
                record["interaction_state"] = "action_used"
                record["interaction_action_key"] = _safe_text(action_key, 80) or None
                record["interaction_action_label"] = _safe_text(action_label, 120) or None
                if authorization_method is not None:
                    record["authorization_method"] = _safe_text(authorization_method, 80) or None
                if authorization_result is not None:
                    record["authorization_result"] = _safe_text(authorization_result, 40) or None
                if authorization_reason is not None:
                    record["authorization_reason"] = _safe_text(authorization_reason, 120) or None
                if assigned_user_id is not None:
                    record["assigned_user_id"] = _safe_text(assigned_user_id, 120) or None
                if action_result is not None:
                    normalized_result = _safe_text(action_result, 40).lower()
                    record["action_result"] = (
                        normalized_result
                        if normalized_result in {"success", "failure"}
                        else "failure"
                    )
                    record["action_result_reason"] = (
                        _safe_text(action_result_reason, 120) or None
                    )
                    record["action_result_at"] = now_iso
                record["interaction_at"] = now_iso
                record["updated_at"] = now_iso
                break
        _journal_notification_record(storage, record_id=record_id)
        cleanup_notification_history(history, storage=storage)
        await _save_history_best_effort(storage)
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification interaction history update failed: %s", exc)


async def mark_notification_history_interaction_by_delivery(
    storage,
    delivery_id: str | None,
    *,
    action_key: str | None = None,
    action_label: str | None = None,
    source: str | None = None,
    persist: bool = True,
) -> bool:
    """Record a callback interaction using an opaque transport delivery id."""
    if not str(delivery_id or "").strip():
        return False
    digest = notification_delivery_digest(delivery_id)
    try:
        history = _history_for_storage(storage)
        now_iso = _iso_now()
        for record in reversed(history.get("records", [])):
            if not isinstance(record, dict):
                continue
            if record.get("delivery_correlation_hash") != digest:
                continue
            record["interaction_state"] = "notification_clicked"
            record["interaction_action_key"] = _safe_text(action_key, 80) or None
            record["interaction_action_label"] = _safe_text(action_label, 120) or None
            record["interaction_at"] = now_iso
            record["receipt_last_event_at"] = now_iso
            record["receipt_last_event_source"] = _safe_text(source, 120) or None
            record["updated_at"] = now_iso
            _journal_notification_record(storage, record)
            cleanup_notification_history(history, storage=storage)
            if persist:
                await _save_history_best_effort(storage)
            return True
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification callback history update failed: %s", exc)
    return False


async def mark_notification_history_cleared_by_delivery(
    storage,
    delivery_id: str | None,
    *,
    event_device_id: Any = None,
    source: str | None = None,
    persist: bool = True,
) -> bool:
    """Mark a Companion notification as cleared using its opaque delivery id."""
    if not str(delivery_id or "").strip():
        return False
    digest = notification_delivery_digest(delivery_id)
    try:
        history = _history_for_storage(storage)
        now_iso = _iso_now()
        for record in reversed(history.get("records", [])):
            if not isinstance(record, dict):
                continue
            if record.get("delivery_correlation_hash") != digest:
                continue
            match_type = _receipt_device_match_type(record, event_device_id)
            if match_type != "device_alias":
                match_type = "token_only"
            if record.get("interaction_state") != "action_used":
                record["interaction_state"] = "notification_cleared"
                record["interaction_action_key"] = None
                record["interaction_action_label"] = None
                record["interaction_at"] = now_iso
            record["receipt_last_event_at"] = now_iso
            record["receipt_last_event_source"] = _safe_text(source or "mobile_app_notification_cleared", 120)
            record["receipt_match_type"] = _safe_text(match_type, 40) or None
            record["updated_at"] = now_iso
            _journal_notification_record(storage, record)
            cleanup_notification_history(history, storage=storage)
            if persist:
                await _save_history_best_effort(storage)
            return True
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification cleared history update failed: %s", exc)
    return False


def _fire_notification_history_invalidated(storage) -> None:
    hass = getattr(storage, "_hass", None)
    bus = getattr(hass, "bus", None)
    fire = getattr(bus, "async_fire", None)
    if callable(fire):
        fire(
            NOTIFICATION_HISTORY_INVALIDATED_EVENT,
            {"feeds": ["notifications"]},
        )


async def _save_history_best_effort(storage) -> bool:
    marker = getattr(storage, "mark_history_dirty", None)
    if callable(marker):
        marker("notification_history_runtime", config=True, feeds={"notifications"})
        return True
    schedule_save = getattr(storage, "schedule_save", None)
    if callable(schedule_save) and _accepts_keyword(
        schedule_save, "notification_feed_invalidations"
    ):
        try:
            schedule_save(
                emit_config_changed=False,
                changed_domains={"notifications"},
                operation="notification_history_runtime",
                notification_feed_invalidations={"notifications"},
            )
            return True
        except Exception:
            _LOGGER.debug(
                "home_alarm: notification history retry task creation failed; using direct save",
                exc_info=True,
            )
    try:
        save = storage.save
        if _accepts_keyword(save, "emit_config_changed"):
            await save(emit_config_changed=False)
        else:
            await save()
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("home_alarm: notification history save failed: %s", exc)
        return False
    _fire_notification_history_invalidated(storage)
    return True


def _accepts_keyword(callback, keyword: str) -> bool:
    """Return whether a callable explicitly accepts a keyword or **kwargs."""
    try:
        parameters = inspect.signature(callback).parameters.values()
    except (TypeError, ValueError):
        return False
    return any(
        parameter.kind is inspect.Parameter.VAR_KEYWORD
        or (
            parameter.name == keyword
            and parameter.kind
            in {
                inspect.Parameter.POSITIONAL_OR_KEYWORD,
                inspect.Parameter.KEYWORD_ONLY,
            }
        )
        for parameter in parameters
    )


def _history_for_storage(storage):
    history = storage.data.get("notifications", {}).get("history")
    if history is not getattr(storage, "_notification_history_ready", None) or not isinstance(history, dict):
        history = normalize_notification_history_schema(storage.data)
        storage._notification_history_ready = history
    return history


def _journal_notification_record(storage, record=None, *, record_id=None):
    recorder = getattr(storage, "record_history_rows", None)
    if not callable(recorder):
        return
    if record_id is not None:
        record = next((r for r in storage.data["notifications"]["history"]["records"]
                       if r.get("id") == record_id), None)
    recorder(("notifications", "history", "records"), [record] if record is not None else [])


def _journal_notification_metadata(storage, history):
    recorder = getattr(storage, "record_history_change", None)
    if callable(recorder):
        for key in ("last_cleanup_at", "receipt_diagnostics"):
            if key in history:
                recorder(("notifications", "history", key))


def _notification_timeout_changes(record: dict, now) -> dict:
    changes = {}
    if record.get("status") == "pending":
        updated = _parse_ts(record.get("updated_at")) or _parse_ts(record.get("created_at"))
        if updated and updated < now - timedelta(seconds=PENDING_INTERRUPT_SECONDS):
            interrupted_at = (updated + timedelta(seconds=PENDING_INTERRUPT_SECONDS)).isoformat(timespec="seconds")
            code, message = safe_failure_message(code="interrupted")
            changes.update(status="interrupted", failure_code=code,
                           failure_message_safe=message, updated_at=interrupted_at,
                           interrupted_at=record.get("interrupted_at") or interrupted_at)
    if record.get("receipt_state") == "awaiting_receipt":
        threshold = _parse_ts(record.get("receipt_threshold_at"))
        if threshold and threshold < now:
            changes.update(receipt_state="no_receipt_observed", device_delivery_status="not_confirmed")
            previous = _parse_ts(changes.get("updated_at") or record.get("updated_at"))
            changes["updated_at"] = max(threshold, previous or threshold).isoformat(timespec="seconds")
    return changes


def retained_notification_history_records(history: dict, *, now=None):
    """Project retention without mutating journal-owned rows or containers."""
    cutoff = (now or utcnow()) - timedelta(days=_clamp_int(
        history.get("retention_days"), DEFAULT_RETENTION_DAYS, MIN_RETENTION_DAYS, MAX_RETENTION_DAYS))
    records = history.get("records", [])
    for index in range(max(0, len(records) - MAX_RECORDS), len(records)):
        record = records[index]
        if not isinstance(record, dict):
            continue
        created = _parse_ts(record.get("created_at"))
        if not created or created >= cutoff:
            yield record


def cleanup_notification_history(history: dict, *, now=None, storage=None) -> int:
    """Apply retention, pending interruption, and record-count cap."""
    if not isinstance(history, dict):
        return 0
    now = now or utcnow()
    retention_days = _clamp_int(
        history.get("retention_days"),
        DEFAULT_RETENTION_DAYS,
        MIN_RETENTION_DAYS,
        MAX_RETENTION_DAYS,
    )
    history["retention_days"] = retention_days
    cutoff = now - timedelta(days=retention_days)
    kept: list[dict] = []
    removed = 0
    previous = history.get("records", [])
    for record in previous:
        if not isinstance(record, dict):
            removed += 1
            continue
        created = _parse_ts(record.get("created_at"))
        if created and created < cutoff:
            removed += 1
            continue
        changes = _notification_timeout_changes(record, now)
        if changes:
            record.update(changes)
            if storage is not None:
                _journal_notification_record(storage, record)
        kept.append(record)
    if len(kept) > MAX_RECORDS:
        removed += len(kept) - MAX_RECORDS
        kept = kept[-MAX_RECORDS:]
    prune = getattr(storage, "record_history_prune", None)
    if callable(prune):
        prune(("notifications", "history", "records"), previous, kept)
    previous[:] = kept
    history["records"] = previous
    history["last_cleanup_at"] = _iso_now()
    if storage is not None:
        _journal_notification_metadata(storage, history)
    return removed


def public_notification_history_payload(
    data: dict,
    *,
    days: int | None = None,
    start: str | None = None,
    end: str | None = None,
    start_date: str | None = None,
    end_date: str | None = None,
    timezone_name: str = "UTC",
    device_id: str | None = None,
    group_id: str | None = None,
    result: str | None = None,
    category: str | None = None,
    limit: int | None = None,
    cursor: str | None = None,
) -> dict:
    history = normalize_notification_history_schema(data)
    retention_days = int(history.get("retention_days") or DEFAULT_RETENTION_DAYS)
    now = utcnow()
    records = list(retained_notification_history_records(history, now=now))
    end_exclusive = False
    if start_date:
        start_dt = _local_date_boundary(start_date, timezone_name)
    elif start:
        start_dt = _parse_ts(start)
    elif days:
        start_dt = now - timedelta(days=_clamp_int(days, retention_days, MIN_RETENTION_DAYS, retention_days))
    else:
        start_dt = now - timedelta(days=1)
    if end_date:
        end_dt = _local_date_boundary(end_date, timezone_name, next_day=True)
        end_exclusive = end_dt is not None
    else:
        end_dt = _parse_ts(end) if end else None
    retention_cutoff = now - timedelta(days=retention_days)
    if not start_dt or start_dt < retention_cutoff:
        start_dt = retention_cutoff

    device_filter = str(device_id or "").strip()
    group_filter = str(group_id or "").strip()
    result_filter = str(result or "").strip().lower()
    category_filter = str(category or "").strip()
    if result_filter and result_filter not in VALID_STATUSES:
        result_filter = ""
    if category_filter and category_filter not in VALID_CATEGORIES:
        category_filter = ""

    filtered: list[dict] = []
    for record in records:
        if not isinstance(record, dict):
            continue
        created = _parse_ts(record.get("created_at"))
        if created:
            if created < start_dt:
                continue
            if end_dt and (created >= end_dt if end_exclusive else created > end_dt):
                continue
        if device_filter and record.get("resolved_device_id") != device_filter:
            continue
        if group_filter and not (
            record.get("requested_target_type") == "group"
            and record.get("requested_target_id") == group_filter
        ):
            continue
        if category_filter and record.get("category") != category_filter:
            continue
        public_record = public_notification_history_record(record, now=now)
        if result_filter and public_record.get("status") != result_filter:
            continue
        filtered.append(public_record)
    filtered.sort(key=lambda item: str(item.get("created_at") or ""), reverse=True)
    summary = _summary(filtered)
    page_limit = _clamp_int(limit, 50, 1, 200)
    try:
        offset = max(0, int(cursor or 0))
    except (TypeError, ValueError):
        offset = 0
    page = filtered[offset:offset + page_limit]
    next_cursor = str(offset + page_limit) if offset + page_limit < len(filtered) else None
    return {
        "ok": True,
        "records": page,
        "next_cursor": next_cursor,
        "retention_days": retention_days,
        "store_message_preview": bool(history.get("store_message_preview")),
        "receipt_threshold_minutes": int(history.get("receipt_threshold_minutes") or DEFAULT_RECEIPT_THRESHOLD_MINUTES),
        "oldest_available_at": retention_cutoff.isoformat(timespec="seconds"),
        "summary": summary,
        "devices": _device_options(records),
        "groups": _group_options(records),
        "categories": sorted(VALID_CATEGORIES),
        "results": ["accepted", "failed", "skipped", "pending", "interrupted"],
        "receipt_diagnostics": _normalize_receipt_diagnostics(history.get("receipt_diagnostics")),
    }


def public_notification_history_record(record: dict, *, now=None) -> dict:
    safe = copy.deepcopy(record)
    safe.update(_notification_timeout_changes(record, now or utcnow()))
    for key in list(safe):
        if key not in {
            "id", "batch_id", "created_at", "updated_at", "status", "event_type", "category",
            "send_attempted_at", "ha_accepted_at", "failed_at", "skipped_at", "interrupted_at",
            "device_delivery_status", "device_delivered_at", "device_delivery_source", "device_delivery_message",
            "receipt_requested", "receipt_state", "receipt_confirmed_at", "receipt_threshold_at",
            "receipt_match_type", "receipt_last_event_at", "receipt_last_event_source", "receipt_last_event_reason",
            "interaction_state", "interaction_action_key", "interaction_action_label", "interaction_at",
            "action_result", "action_result_reason", "action_result_at",
            "reason_key", "reason_params", "incident_id", "actionable", "action_labels",
            "requested_target_type", "requested_target_id", "requested_target_name",
            "resolved_device_id", "resolved_device_name", "notify_service_snapshot",
            "severity", "delivery_behavior", "language", "source_rule_id",
            "alarm_mode_key", "mode_notification_severity", "mode_notification_resolution",
            "mode_notification_snapshot_at", "requested_delivery_behavior",
            "effective_delivery_behavior", "delivery_resolution_source",
            "message_editor_scope", "effective_notification_mode",
            "source_rule_name", "source_profile_id", "source_profile_name",
            "departure_episode_id", "phone_departure_profile_id", "phone_departure_profile_name",
            "departure_actor_name", "departure_actor_type", "departure_trigger_entity_id",
            "departure_person_name", "departure_device_name", "departure_action_type",
            "requested_mode", "current_mode", "arm_result",
            "message_preview", "failure_code", "failure_message_safe", "speech_timing",
        }:
            safe.pop(key, None)
    if safe.get("message_preview") is not None:
        safe["message_preview"] = _sanitize_message_preview(safe.get("message_preview"))
    return safe


def _summary(records: list[dict]) -> dict:
    summary = {status: 0 for status in ["accepted", "failed", "skipped", "pending", "interrupted"]}
    for record in records:
        status = _normalize_status(record.get("status"))
        summary[status] = summary.get(status, 0) + 1
    return summary


def _device_options(records: list[dict]) -> list[dict]:
    seen: dict[str, str] = {}
    for record in records:
        did = str(record.get("resolved_device_id") or "").strip()
        if did and did not in seen:
            seen[did] = str(record.get("resolved_device_name") or did)
    return [{"id": did, "name": name} for did, name in sorted(seen.items(), key=lambda item: item[1].lower())]


def _group_options(records: list[dict]) -> list[dict]:
    seen: dict[str, str] = {}
    for record in records:
        if record.get("requested_target_type") != "group":
            continue
        gid = str(record.get("requested_target_id") or "").strip()
        if gid and gid not in seen:
            seen[gid] = str(record.get("requested_target_name") or gid)
    return [{"id": gid, "name": name} for gid, name in sorted(seen.items(), key=lambda item: item[1].lower())]


def apply_notification_history_settings(
    storage,
    *,
    retention_days: Any = None,
    store_message_preview: Any = None,
    receipt_threshold_minutes: Any = None,
    cleanup: bool = True,
) -> dict:
    history = _history_for_storage(storage)
    if retention_days is not None:
        try:
            parsed = int(retention_days)
        except (TypeError, ValueError) as exc:
            raise ValueError("retention_days_invalid") from exc
        if parsed < MIN_RETENTION_DAYS or parsed > MAX_RETENTION_DAYS:
            raise ValueError("retention_days_out_of_range")
        history["retention_days"] = parsed
    if store_message_preview is not None:
        history["store_message_preview"] = bool(store_message_preview)
    if receipt_threshold_minutes is not None:
        try:
            parsed = int(receipt_threshold_minutes)
        except (TypeError, ValueError) as exc:
            raise ValueError("receipt_threshold_invalid") from exc
        if parsed < MIN_RECEIPT_THRESHOLD_MINUTES or parsed > MAX_RECEIPT_THRESHOLD_MINUTES:
            raise ValueError("receipt_threshold_out_of_range")
        history["receipt_threshold_minutes"] = parsed
    if cleanup:
        cleanup_notification_history(history, storage=storage)
    return history


async def update_notification_history_settings(
    storage,
    *,
    retention_days: Any = None,
    store_message_preview: Any = None,
    receipt_threshold_minutes: Any = None,
) -> dict:
    """Compatibility wrapper for non-panel callers.

    Panel configuration writes use the central transaction and call the
    in-memory helper above so persistence, audit and revision are atomic.
    """
    maintenance = getattr(storage, "history_maintenance_transaction", None)
    async with (maintenance() if callable(maintenance) else nullcontext()):
        history = _history_for_storage(storage)
        previous = copy.deepcopy(history)
        previous_generation = storage.data.get("_storage_layout", {}).get("history_generation")
        try:
            history = apply_notification_history_settings(
                storage,
                retention_days=retention_days,
                store_message_preview=store_message_preview,
                receipt_threshold_minutes=receipt_threshold_minutes,
            )
            commit = getattr(storage, "commit_history_mutation", None)
            if callable(commit):
                await commit(
                    changed_domains={"notifications"},
                    operation="notification_history_settings",
                )
            else:
                if _accepts_keyword(storage.save, "changed_domains"):
                    await storage.save(
                        emit_config_changed=True,
                        changed_domains={"notifications", "history"},
                        change_source="notification_history_settings",
                        operation="notification_history_settings",
                    )
                else:
                    await storage.save(emit_config_changed=True)
        except BaseException:
            if storage.data.get("_storage_layout", {}).get("history_generation") != previous_generation:
                raise
            history.clear()
            history.update(previous)
            raise
        return history


async def clear_notification_history(storage) -> None:
    maintenance = getattr(storage, "history_maintenance_transaction", None)
    async with (maintenance() if callable(maintenance) else nullcontext()):
        history = _history_for_storage(storage)
        previous = copy.deepcopy(history)
        previous_generation = storage.data.get("_storage_layout", {}).get("history_generation")
        try:
            history["records"] = []
            history["last_cleanup_at"] = _iso_now()
            commit = getattr(storage, "commit_history_mutation", None)
            if callable(commit):
                await commit(
                    changed_domains={"notifications"},
                    operation="notification_history_clear",
                )
            else:
                await storage.save(emit_config_changed=False)
        except BaseException:
            if storage.data.get("_storage_layout", {}).get("history_generation") != previous_generation:
                raise
            history.clear()
            history.update(previous)
            raise
