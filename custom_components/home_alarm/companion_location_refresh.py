"""Best-effort Home Assistant Companion App location refresh commands.

This adapter sends the Companion App's silent location update command through
the configured mobile_app notify service. It is deliberately diagnostic-only:
the command result can confirm that Home Assistant accepted the request, but it
never authorizes arming and never stores location coordinates.
"""

from __future__ import annotations

import asyncio
import logging

from .notification_history import (
    build_receipt_correlation,
    new_notification_delivery_id,
    record_notification_history,
    update_notification_history,
    update_notification_history_receipt_request,
)

_LOGGER = logging.getLogger(__name__)

LOCATION_REFRESH_RUNTIME_TTL_SECONDS = 30
LOCATION_REFRESH_DEBUG_TTL_SECONDS = 120
LOCATION_REFRESH_DELIVERY_TIMEOUT_SECONDS = 15.0


def _consume_late_delivery_result(task: asyncio.Task) -> None:
    if task.cancelled():
        return
    task.exception()

ALLOWED_LOCATION_REFRESH_COMMANDS = {
    "request_location_update",
    "command_update_sensors",
    "command_high_accuracy_mode",
}

SILENT_LOCATION_REFRESH_DATA = {
    "ttl": LOCATION_REFRESH_RUNTIME_TTL_SECONDS,
    "priority": "high",
    "visibility": "secret",
    "sticky": False,
    "persistent": False,
    "timeout": 1,
    "channel": "silent",
    "push": {"sound": "none"},
    "android": {"notification": {"default_vibrate_timings": False}},
}


def _silent_location_refresh_data(ttl_seconds: int | None) -> dict:
    try:
        ttl = int(ttl_seconds if ttl_seconds is not None else LOCATION_REFRESH_RUNTIME_TTL_SECONDS)
    except (TypeError, ValueError):
        ttl = LOCATION_REFRESH_RUNTIME_TTL_SECONDS
    ttl = max(1, min(ttl, LOCATION_REFRESH_DEBUG_TTL_SECONDS))
    data = dict(SILENT_LOCATION_REFRESH_DATA)
    data["ttl"] = ttl
    data["push"] = dict(SILENT_LOCATION_REFRESH_DATA.get("push") or {})
    data["android"] = {
        "notification": dict((SILENT_LOCATION_REFRESH_DATA.get("android") or {}).get("notification") or {})
    }
    return data


def _normalize_notify_service(value: str | None) -> str:
    service = str(value or "").strip()
    return service.removeprefix("notify.")


def _receipt_aliases(*values) -> list[str]:
    aliases: list[str] = []
    seen: set[str] = set()
    for value in values:
        text = str(value or "").strip()
        if not text:
            continue
        for item in (text, text.removeprefix("notify."), text.replace("notify.", "")):
            if item and item not in seen:
                seen.add(item)
                aliases.append(item)
    return aliases


async def async_request_companion_location_refresh(
    hass,
    storage,
    *,
    profile: dict,
    entity_id: str,
    device_id: str | None,
    notify_service: str | None,
    device_name: str | None = None,
    reason: str = "manual_test",
    request_id: str | None = None,
    response_window_seconds: int = 45,
    mode: str = "runtime",
    command: str = "request_location_update",
    command_stage: str = "primary_location_update",
    ttl_seconds: int | None = None,
    high_accuracy_action: str | None = None,
) -> dict:
    """Ask one Companion App target to push a fresh location update."""
    service = _normalize_notify_service(notify_service)
    if not service.startswith("mobile_app_"):
        return {"ok": False, "reason": "no_companion_refresh_target"}
    refresh_mode = "full_debug" if mode == "full_debug" else "runtime"
    command_name = command if command in ALLOWED_LOCATION_REFRESH_COMMANDS else "request_location_update"
    if ttl_seconds is None:
        ttl_seconds = (
            LOCATION_REFRESH_DEBUG_TTL_SECONDS
            if refresh_mode == "full_debug"
            else LOCATION_REFRESH_RUNTIME_TTL_SECONDS
        )

    delivery_id = new_notification_delivery_id()
    tag = f"rubise_location_refresh_{request_id or delivery_id[:12]}"
    context = {
        "profile_id": profile.get("id"),
        "profile_name": profile.get("name"),
        "tracker_entity_id": entity_id,
        "reason": reason,
        "silent_companion_command": True,
        "response_window_seconds": int(response_window_seconds),
        "refresh_mode": refresh_mode,
        "command": command_name,
        "command_stage": command_stage,
        "ttl_seconds": int(ttl_seconds),
    }
    device = {
        "name": device_name or device_id or service,
        "service": f"notify.{service}",
        "enabled": True,
    }
    history_id = await record_notification_history(
        storage,
        status="pending",
        event_type="phone_location_refresh_requested",
        context=context,
        device_id=device_id,
        device=device,
        requested_target_type="device",
        requested_target_id=device_id,
        requested_target_name=device_name or device_id,
        send_attempted=True,
    )
    await update_notification_history_receipt_request(
        storage,
        history_id,
        receipt_requested=True,
        receipt_state="awaiting_receipt",
        delivery_id=delivery_id,
        expected_mobile_device_id=device_id or service,
        expected_device_aliases=_receipt_aliases(device_id, service, notify_service),
        correlation=build_receipt_correlation(
            tag=tag,
            event_type="phone_location_refresh_requested",
            actionable=False,
        ),
        device_delivery_message="Awaiting Companion location-refresh receipt.",
    )

    payload_data = {
        "tag": tag,
        "confirmation": True,
        **_silent_location_refresh_data(ttl_seconds),
        "rubise_delivery_id": delivery_id,
        "delivery_id": delivery_id,
        "confirmation_id": delivery_id,
    }
    if command_name == "command_high_accuracy_mode" and high_accuracy_action:
        payload_data["command"] = high_accuracy_action
    payload = {
        "message": command_name,
        "data": payload_data,
    }
    try:
        services = getattr(hass, "services", None)
        if not services or not hasattr(services, "async_call"):
            raise RuntimeError("notify_service_unavailable")
        service_task = asyncio.create_task(
            services.async_call("notify", service, payload, blocking=True)
        )
        try:
            await asyncio.wait_for(
                asyncio.shield(service_task),
                timeout=LOCATION_REFRESH_DELIVERY_TIMEOUT_SECONDS,
            )
        except asyncio.TimeoutError:
            service_task.add_done_callback(_consume_late_delivery_result)
            await update_notification_history(
                storage,
                history_id,
                status="interrupted",
                mark_send_attempted=True,
                device_delivery_status="outcome_unknown",
                device_delivery_message=(
                    "Home Assistant did not finish the Companion location-refresh "
                    "request before the delivery deadline."
                ),
            )
            return {
                "ok": False,
                "accepted": False,
                "outcome_unknown": True,
                "reason": "location_refresh_delivery_outcome_unknown",
                "history_id": history_id,
                "receipt_requested": True,
                "device_id": device_id,
                "notify_service": service,
                "command": command_name,
                "command_stage": command_stage,
                "refresh_mode": refresh_mode,
                "ttl_seconds": int(ttl_seconds),
            }
        await update_notification_history(
            storage,
            history_id,
            status="accepted",
            mark_send_attempted=True,
            device_delivery_status="not_confirmed",
            device_delivery_message="Home Assistant accepted the Companion location-refresh request.",
        )
        return {
            "ok": True,
            "accepted": True,
            "history_id": history_id,
            "receipt_requested": True,
            "device_id": device_id,
            "notify_service": service,
            "command": command_name,
            "command_stage": command_stage,
            "refresh_mode": refresh_mode,
            "ttl_seconds": int(ttl_seconds),
        }
    except Exception as exc:  # noqa: BLE001
        _LOGGER.debug("Companion location refresh request failed: %s", exc)
        await update_notification_history(
            storage,
            history_id,
            status="failed",
            exception=exc,
            mark_send_attempted=True,
            device_delivery_status="failed",
            device_delivery_message="Home Assistant rejected the Companion location-refresh request.",
        )
        return {
            "ok": False,
            "accepted": False,
            "reason": "location_refresh_request_failed",
            "history_id": history_id,
            "device_id": device_id,
            "notify_service": service,
            "command": command_name,
            "command_stage": command_stage,
            "refresh_mode": refresh_mode,
            "ttl_seconds": int(ttl_seconds),
        }
