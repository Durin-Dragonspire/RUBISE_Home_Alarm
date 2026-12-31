"""Validated, target-bound native notification receipts for RUBISE mobile clients."""

from __future__ import annotations

import hashlib
import re
from collections import OrderedDict
from datetime import datetime, timezone

from .mobile_device_manager import MobileDeviceManager
from .mobile_protocol import MobileProtocolError, PROTOCOL_VERSION
from .notification_history import (
    _accepts_keyword,
    _fire_notification_history_invalidated,
    confirm_notification_receipt,
    mark_notification_history_cleared_by_delivery,
    mark_notification_history_interaction_by_delivery,
    normalize_notification_history_schema,
    notification_delivery_digest,
    public_delivery_attempts,
)

RECEIPT_STAGES = frozenset(
    {"app_received", "displayed", "opened", "dismissed", "action_selected"}
)
ACTION_PRESENTATIONS = frozenset(
    {"exact", "open_only", "open_app_confirmation"}
)
_OPAQUE = re.compile(r"^[A-Za-z0-9_.:-]{1,160}$")
_MAX_RUNTIME_RECEIPTS = 2048


def _required(value: object, code: str, limit: int = 160) -> str:
    text = str(value or "").strip()
    if len(text) > limit or not _OPAQUE.fullmatch(text):
        raise MobileProtocolError(code)
    return text


def _timestamp(value: object) -> str:
    text = str(value or "").strip()
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError as exc:
        raise MobileProtocolError("invalid_observed_at") from exc
    if parsed.tzinfo is None:
        raise MobileProtocolError("invalid_observed_at")
    parsed = parsed.astimezone(timezone.utc)
    if abs((datetime.now(timezone.utc) - parsed).total_seconds()) > 86400:
        raise MobileProtocolError("receipt_timestamp_out_of_range")
    return parsed.isoformat(timespec="milliseconds")


def _history_record(storage, notification_id: str, delivery_id: str) -> dict | None:
    digest = notification_delivery_digest(delivery_id)
    history = normalize_notification_history_schema(storage.data)
    for record in reversed(history.get("records", [])):
        if not isinstance(record, dict):
            continue
        if record.get("delivery_correlation_hash") != digest:
            continue
        if record.get("id") == notification_id or notification_id == delivery_id:
            return record
    return None


def _runtime_ledger(hass) -> OrderedDict[str, str]:
    domain = hass.data.setdefault("home_alarm", {})
    ledger = domain.get("mobile_notification_receipts")
    if not isinstance(ledger, OrderedDict):
        ledger = OrderedDict()
        domain["mobile_notification_receipts"] = ledger
    return ledger


def _receipt_belongs_to_device(storage, record: dict, device: dict) -> bool:
    expected = str(record.get("expected_mobile_device_id") or "")
    if expected == device.get("device_id"):
        return True
    aliases = {str(value) for value in (
        device.get("device_id"), device.get("ha_registration_id"),
        device.get("profile_id"),
    ) if value}
    recorded = {str(value) for value in record.get("receipt_device_aliases", []) if value}
    if aliases.isdisjoint(recorded):
        return False
    if not expected:
        return True
    # History stores a notification target ID, not necessarily a native device
    # ID. Both the current target binding and saved delivery aliases must match.
    targets = storage.data.get("notifications", {}).get("devices", {})
    target = targets.get(expected) if isinstance(targets, dict) else None
    return bool(isinstance(target, dict)
                and target.get("rubise_mobile_device_id") == device.get("device_id")
                and target.get("rubise_profile_id") == device.get("profile_id"))


def mobile_notification_delivery_status(storage, devices, *, profile_id: str,
                                        ha_user_id: str, delivery_id: str) -> dict:
    """Return a status only when the delivery is bound to this registration."""
    profile_id = _required(profile_id, "invalid_profile_id", 128)
    delivery_id = _required(delivery_id, "invalid_delivery_id")
    device = devices.require_for_connection(profile_id, ha_user_id)
    if device.get("status") != "active":
        raise MobileProtocolError("device_not_active")
    digest = notification_delivery_digest(delivery_id)
    history = normalize_notification_history_schema(storage.data)
    for record in reversed(history.get("records", [])):
        if not isinstance(record, dict) or record.get("delivery_correlation_hash") != digest:
            continue
        if not _receipt_belongs_to_device(storage, record, device):
            break
        timeline = record.get("mobile_receipt_timeline", [])
        stages = [row.get("stage") for row in timeline if isinstance(row, dict)]
        result = {
            "status": "accepted",
            "delivery_id": delivery_id,
            "delivery_attempts": public_delivery_attempts(record),
            "receipt_timeline": [
                {key: row[key] for key in ("stage", "observed_at", "execution_context") if key in row}
                for row in timeline if isinstance(row, dict)
            ],
        }
        if any(stage in {"app_received", "displayed", "opened", "action_selected"} for stage in stages):
            result["status"] = "delivered"
        elif record.get("status") in {"failed", "error"}:
            result["status"] = "failed"
        return result
    return {"status": "unverified", "delivery_id": delivery_id, "delivery_attempts": []}


async def async_record_mobile_notification_receipt(
    hass,
    storage,
    devices: MobileDeviceManager,
    message: dict,
    ha_user_id: str,
) -> dict:
    """Record one truthful native stage without accepting foreign deliveries."""
    if message.get("schema_version") != PROTOCOL_VERSION:
        raise MobileProtocolError("unsupported_schema")
    profile_id = _required(message.get("profile_id"), "invalid_profile_id", 128)
    device = devices.require_for_connection(profile_id, ha_user_id)
    if device.get("status") != "active":
        raise MobileProtocolError("device_not_active")
    platform = _required(message.get("platform"), "invalid_platform", 16)
    if platform != device.get("platform"):
        raise MobileProtocolError("platform_mismatch")
    notification_id = _required(
        message.get("notification_id"), "invalid_notification_id"
    )
    delivery_id = _required(message.get("delivery_id"), "invalid_delivery_id")
    stage = _required(message.get("stage"), "invalid_stage", 32)
    if stage not in RECEIPT_STAGES:
        raise MobileProtocolError("unsupported_receipt_stage")
    observed_at = _timestamp(message.get("observed_at"))
    idempotency_key = _required(
        message.get("idempotency_key"), "invalid_idempotency_key", 128
    )
    action_id = str(message.get("action_id") or "").strip()
    if action_id and (len(action_id) > 80 or not action_id.startswith("RUBISE_")):
        raise MobileProtocolError("invalid_action_id")
    action_presentation = str(message.get("action_presentation") or "").strip()
    if action_presentation and action_presentation not in ACTION_PRESENTATIONS:
        raise MobileProtocolError("invalid_action_presentation")
    execution_context = message.get("execution_context")
    if execution_context is not None and execution_context not in {"foreground", "background", "unknown"}:
        raise MobileProtocolError("invalid_execution_context")

    history_record = _history_record(storage, notification_id, delivery_id)
    if history_record is None:
        raise MobileProtocolError("receipt_target_mismatch")
    if not _receipt_belongs_to_device(storage, history_record, device):
        raise MobileProtocolError("receipt_target_mismatch")
    if execution_context is not None:
        for old in history_record.get("mobile_receipt_timeline", []):
            if old.get("stage") == stage and old.get("execution_context") != execution_context:
                raise MobileProtocolError("receipt_execution_context_conflict")
    fingerprint = hashlib.sha256(
        (
            f"{profile_id}\0{notification_id}\0{delivery_id}\0{stage}"
            f"\0{action_id}\0{action_presentation}"
            + (f"\0{execution_context}" if execution_context is not None else "")
        ).encode()
    ).hexdigest()
    ledger = _runtime_ledger(hass)
    previous = ledger.get(idempotency_key)
    if previous is not None:
        if previous != fingerprint:
            raise MobileProtocolError("idempotency_conflict")
        return {"accepted": True, "duplicate": True, "stage": stage}

    # Append before canonical helpers normalize/replace record dictionaries.
    timeline = history_record.setdefault("mobile_receipt_timeline", [])
    if not isinstance(timeline, list):
        timeline = []
    # A failed save can leave this in-memory stage present. Retry persistence,
    # not the append, and never acknowledge it through the runtime ledger early.
    timeline = [row for row in timeline if row.get("idempotency_hash") != fingerprint]
    timeline.append(
        {
            "stage": stage,
            "observed_at": observed_at,
            "platform": platform,
            "idempotency_hash": fingerprint,
            "action_selected": bool(action_id),
            **({"execution_context": execution_context} if execution_context is not None else {}),
            **(
                {"action_presentation": action_presentation}
                if action_presentation
                else {}
            ),
        }
    )
    history_record["mobile_receipt_timeline"] = timeline[-32:]

    aliases = [
        str(value)
        for value in (
            device.get("device_id"),
            device.get("ha_registration_id"),
            device.get("profile_id"),
        )
        if value
    ]
    if stage in {"app_received", "displayed"}:
        await confirm_notification_receipt(
            storage,
            delivery_id,
            persist=False,
            event_device_id=aliases,
            source=f"rubise_mobile_{stage}",
            message=(
                "RUBISE app accepted the notification"
                if stage == "app_received"
                else "Native notification presentation was requested"
            ),
        )
    elif stage in {"opened", "action_selected"}:
        await mark_notification_history_interaction_by_delivery(
            storage,
            delivery_id,
            persist=False,
            action_key=action_id or None,
            source=f"rubise_mobile_{stage}",
        )
    else:
        await mark_notification_history_cleared_by_delivery(
            storage,
            delivery_id,
            persist=False,
            event_device_id=aliases,
            source="rubise_mobile_dismissed",
        )

    # One strict boundary contains both the timeline and canonical history state.
    # Unlike legacy best-effort history helpers, failure must reach the caller.
    if _accepts_keyword(storage.save, "durable_history"):
        await storage.save(emit_config_changed=False, durable_history=True)
    else:
        await storage.save(emit_config_changed=False)
    _fire_notification_history_invalidated(storage)
    ledger[idempotency_key] = fingerprint
    ledger.move_to_end(idempotency_key)
    while len(ledger) > _MAX_RUNTIME_RECEIPTS:
        ledger.popitem(last=False)
    return {"accepted": True, "duplicate": False, "stage": stage}
