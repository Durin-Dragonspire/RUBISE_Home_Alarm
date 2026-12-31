"""Home Assistant WebSocket registration for the RUBISE mobile protocol."""

from __future__ import annotations

import asyncio
import json
import logging
from datetime import datetime, timezone

import voluptuous as vol
from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.components import websocket_api

from .const import DOMAIN, PASSWORD_MIN_LENGTH
from .mobile_device_manager import MobileDeviceError
from .mobile_feeds import mobile_activity_feed, mobile_notification_feed
from .mobile_migration import MobileMigrationCoordinator, MobileMigrationError
from .mobile_protocol import MobileProtocolError, PROTOCOL_VERSION
from .mobile_receipts import (
    RECEIPT_STAGES,
    async_record_mobile_notification_receipt,
    mobile_notification_delivery_status,
)
from .mobile_secure_actions import MobileSecureActionError
from .runtime_deadline import finish_requests

_LOGGER = logging.getLogger(__name__)


def _manager(hass):
    manager = hass.data.get(DOMAIN, {}).get("mobile_protocol_manager")
    if manager is None:
        raise MobileProtocolError("mobile_runtime_unavailable")
    return manager


def _devices(hass):
    manager = hass.data.get(DOMAIN, {}).get("mobile_device_manager")
    if manager is None:
        raise MobileProtocolError("mobile_runtime_unavailable")
    return manager


def _storage(hass):
    storage = hass.data.get(DOMAIN, {}).get("storage")
    if storage is None or getattr(storage, "data", {}) is None:
        raise MobileProtocolError("mobile_runtime_unavailable")
    return storage


def _migration(hass):
    domain_data = hass.data.get(DOMAIN, {})
    coordinator = domain_data.get("mobile_migration_coordinator")
    if coordinator is None:
        coordinator = MobileMigrationCoordinator(
            hass, _storage(hass), _devices(hass), _manager(hass)
        )
        domain_data["mobile_migration_coordinator"] = coordinator
    return coordinator


def _require_admin(connection) -> None:
    if getattr(getattr(connection, "user", None), "is_admin", False) is not True:
        raise MobileMigrationError("admin_required")


def _raw_ha_user_id(connection) -> str:
    user_id = str(getattr(getattr(connection, "user", None), "id", "") or "")
    if not user_id:
        raise MobileProtocolError("ha_user_unavailable")
    return user_id


def _profile_auth(hass):
    authority = hass.data.get(DOMAIN, {}).get("profile_auth")
    if authority is None:
        raise MobileProtocolError("profile_auth_unavailable")
    return authority


def _setup_service(hass):
    from .mobile_setup import MobileSetupService
    return MobileSetupService(_storage(hass), _devices(hass))


def _receipt_time(value) -> float | None:
    """When the phone says it showed an alert, or ``None`` if that isn't a time."""
    try:
        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
        return parsed.timestamp() if parsed.tzinfo else None
    except (ValueError, OverflowError, OSError):
        return None


def _strict_nonnegative_int(value):
    if type(value) is not int or value < 0:
        raise vol.Invalid("expected a non-negative integer")
    return value


def _siren_minutes(value):
    """How long the phone's own siren rings; a bool is not a number of minutes.

    Same choices as notification_targets.ALARM_SIREN_MINUTES (0 = until disarmed).
    """
    if type(value) is not int or value not in (0, 1, 5, 10, 15, 30):
        raise vol.Invalid("expected a siren duration")
    return value


def _vibration_ms(low, high):
    """Same limits as notification_targets.ALARM_VIBRATION_LIMITS."""
    def check(value):
        if type(value) is not int or not low <= value <= high:
            raise vol.Invalid("expected a vibration time in milliseconds")
        return value
    return check


_DEVICE_SETUP_COMMON = {
    vol.Required("request_id"): str,
    vol.Required("security_epoch"): _strict_nonnegative_int,
    vol.Required("expected_device_id"): str,
    vol.Required("expected_user_id"): str,
}
_DEVICE_LANGUAGE_SETTINGS_SCHEMA = {
    vol.Optional("language"): str,
    vol.Optional("language_mode"): vol.In(("follow_app", "explicit")),
    vol.Optional("language_explicit"): str,
    vol.Optional("observed_device_locale"): str,
    # Derived fields may be echoed by a current client and are ignored by the
    # service. They cannot select a catalog or grant any capability.
    vol.Optional("language_schema_version"): _strict_nonnegative_int,
    vol.Optional("resolved_language"): str,
}
_DEVICE_SETUP_REQUEST_SCHEMA = vol.Any(
    {
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): "save",
        vol.Required("expected_revision"): str,
        vol.Required("configuration"): {
            vol.Required("name"): str,
            vol.Required("enabled"): bool,
            vol.Required("settings"): {
                **_DEVICE_LANGUAGE_SETTINGS_SCHEMA,
                vol.Optional("notification_mode"): vol.In(("silent", "vibrate", "sound")),
                vol.Optional("severity_modes"): {
                    vol.Optional("info"): vol.In(("silent", "vibrate", "sound")),
                    vol.Optional("warning"): vol.In(("silent", "vibrate", "sound")),
                    vol.Optional("critical"): vol.In(("silent", "vibrate", "sound")),
                    vol.Optional("emergency"): vol.In(("silent", "vibrate", "sound")),
                },
                vol.Optional("action_input"): vol.In(("device_unlock", "pin_reply", "pin_keypad")),
                vol.Optional("subscriptions"): {str: vol.Any(None, bool)},
                vol.Optional("event_modes"): {str: vol.Any(None, vol.In(("silent", "vibrate", "sound")))},
                vol.Optional("skip_own_actions"): bool,
                vol.Optional("push_fallback"): vol.In(("all", "important", "urgent")),
                vol.Optional("alarm_presentation"): {
                    vol.Optional("style"): vol.In(("notification", "full_screen")),
                    vol.Optional("sound"): vol.In(("default", "alarm", "notification", "vibrate", "silent")),
                    vol.Optional("persistent"): bool,
                    vol.Optional("repeat_sound"): bool,
                    vol.Optional("siren_minutes"): _siren_minutes,
                    vol.Optional("vibration"): {
                        vol.Required("style"): vol.In(("pulsing", "short")),
                        vol.Required("total_ms"): _vibration_ms(2000, 60000),
                        vol.Required("pulse_ms"): _vibration_ms(200, 2000),
                        vol.Required("pause_ms"): _vibration_ms(200, 3000),
                    },
                },
            },
        },
    },
    {
        # Per-setting sync: each change carries the version last seen and how
        # long ago (by the phone's clock) the person made it.
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): "patch",
        vol.Required("changes"): vol.All(
            [{
                vol.Required("path"): vol.All(str, vol.Length(min=1, max=80)),
                vol.Optional("value"): vol.Any(None, bool, str, int, dict),
                vol.Optional("base_version"): _strict_nonnegative_int,
                vol.Optional("age_ms"): int,
            }],
            vol.Length(min=1, max=64),
        ),
        vol.Optional("complete"): bool,
    },
    {
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): "save_language",
        vol.Required("expected_revision"): str,
        vol.Required("configuration"): {
            vol.Required("settings"): _DEVICE_LANGUAGE_SETTINGS_SCHEMA,
        },
    },
    {
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): "complete_shared",
        vol.Required("expected_revision"): str,
    },
    {
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): "create_group",
        vol.Required("label"): str,
    },
    {
        **_DEVICE_SETUP_COMMON,
        vol.Required("operation"): vol.In(("join_group", "leave_group")),
        vol.Required("group_id"): str,
        vol.Required("expected_revision"): str,
    },
)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/device_setup_read",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_device_setup_read(hass, connection, msg):
    try:
        _check_schema(msg)
        async with _storage(hass)._persistence_lock:
            principal = _profile_auth(hass).require_connection(connection, profile_id=msg["profile_id"])
            result = _setup_service(hass).read(principal)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/repair_notification_transport",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("expected_webhook"): str,
    vol.Optional("webhook"): str,
})
@websocket_api.async_response
async def websocket_repair_notification_transport(hass, connection, msg):
    try:
        from .mobile_transport_repair import repair_transport
        _check_schema(msg)
        result = await repair_transport(
            _devices(hass),
            lambda: _profile_auth(hass).require_connection(connection, profile_id=msg["profile_id"]),
            expected_webhook=msg["expected_webhook"], webhook=msg.get("webhook"),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Mobile notification transport repair failed")
        connection.send_error(msg["id"], "setup_save_failed", "Notification transport repair could not be saved")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/device_setup_update",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): _DEVICE_SETUP_REQUEST_SCHEMA,
})
@websocket_api.async_response
async def websocket_device_setup_update(hass, connection, msg):
    try:
        _check_schema(msg)
        if not all(isinstance(msg["request"].get(key), str) for key in ("expected_device_id", "expected_user_id")):
            raise MobileProtocolError("setup_identity_required")
        result = await _setup_service(hass).mutate(
            lambda: _profile_auth(hass).require_connection(connection, profile_id=msg["profile_id"]),
            msg["request"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Mobile setup persistence failed")
        connection.send_error(msg["id"], "setup_save_failed", "Device setup could not be saved")


def _ha_user_id(hass, connection, profile_id: str, *, registration: bool = False) -> str:
    user_id = _raw_ha_user_id(connection)
    _profile_auth(hass).require_connection(
        connection, profile_id=profile_id, registration=registration
    )
    return user_id


def _require_panel_admin(hass, connection, profile_id: str) -> None:
    """An approved Alarm Panel changes its role or signs out only with the
    admin PIN: anyone can touch a wall tablet. Other devices are unaffected,
    and an administrator can still remove the panel in Home Assistant."""
    from .mobile_admin_access import admin_access_for
    from .mobile_device_manager import role_controls_paused

    protocol = _manager(hass)
    record = protocol.devices.get_by_profile(profile_id)
    if not isinstance(record, dict) or not protocol.is_approved_wall_panel(record):
        return
    if role_controls_paused(record):
        return
    grant = admin_access_for(protocol).grant(
        profile_id, record["device_id"], connection, include_shared=True
    )
    if grant is None:
        raise MobileProtocolError("panel_admin_required")


def _send_safe_error(connection, message_id: int, error: Exception) -> None:
    code = getattr(error, "code", "mobile_request_failed")
    message = "RUBISE mobile request failed"
    retry_after = getattr(error, "retry_after", None)
    if type(retry_after) is int and retry_after > 0:
        # Only the wait, never why: the app turns it into "try again in N minutes".
        message += f"; retry_after={retry_after}"
    connection.send_error(message_id, code, message)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/cameras",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("operation"): vol.In(("list", "snapshot", "timeline")),
    vol.Optional("camera_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_cameras(hass, connection, msg) -> None:
    from .mobile_camera import camera_snapshot, camera_timeline, list_cameras
    try:
        _check_schema(msg)
        operation = msg["operation"]
        if operation == "list":
            result = list_cameras(hass, connection, msg["profile_id"])
        else:
            camera_id = msg.get("camera_id", "")
            if not camera_id:
                raise MobileProtocolError("camera_id_required")
            if operation == "snapshot":
                result = await camera_snapshot(hass, connection, msg["profile_id"], camera_id)
            else:
                result = camera_timeline(hass, connection, msg["profile_id"], camera_id)
        connection.send_result(msg["id"], result)
    except MobileProtocolError as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile camera request failed")
        connection.send_error(msg["id"], "camera_unavailable", "RUBISE mobile camera request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/camera_media",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("operation"): vol.In(("open", "webrtc_config", "webrtc_offer", "webrtc_poll", "webrtc_candidate", "control", "status", "close")),
    vol.Optional("camera_id"): str,
    vol.Optional("session_id"): str,
    vol.Optional("offer"): str,
    vol.Optional("candidate"): dict,
    vol.Optional("direction"): str,
})
@websocket_api.async_response
async def websocket_mobile_camera_media(hass, connection, msg) -> None:
    from .mobile_camera import _allowed, _context
    from .mobile_camera_media import service_for
    try:
        _check_schema(msg)
        profile_id = msg["profile_id"]
        media = service_for(hass)
        operation = msg["operation"]
        if operation == "close":
            session_id = msg.get("session_id", "")
            session = media.sessions.get(session_id)
            if (not session or session["profile_id"] != profile_id
                    or session["ha_user_id"] != connection.user.id
                    or session["connection"] is not connection):
                raise MobileProtocolError("camera_session_unavailable")
            key = session.get("subscription_key")
            if key is not None and isinstance(getattr(connection, "subscriptions", None), dict):
                connection.subscriptions.pop(key, None)
            media.close(session_id, profile_id=profile_id)
            result = {"closed": True}
        else:
            try:
                _context(hass, connection, profile_id)
            except Exception:
                session_id = msg.get("session_id", "")
                session = media.sessions.get(session_id)
                if (session and session["profile_id"] == profile_id
                        and session["ha_user_id"] == connection.user.id
                        and session["connection"] is connection):
                    media.close(session_id, profile_id=profile_id, notify=True)
                raise
        if operation == "open":
            camera_id = msg.get("camera_id", "")
            if not camera_id:
                raise MobileProtocolError("camera_id_required")
            result = await media.open_hls(connection, profile_id, camera_id)
        elif operation == "webrtc_config":
            camera_id = msg.get("camera_id", "")
            if not camera_id:
                raise MobileProtocolError("camera_id_required")
            entity = media.webrtc_camera(connection, profile_id, camera_id)
            result = entity.async_get_webrtc_client_configuration().to_frontend_dict()
        elif operation == "webrtc_offer":
            camera_id = msg.get("camera_id", "")
            if not camera_id or not isinstance(msg.get("offer"), str):
                raise MobileProtocolError("camera_offer_invalid")
            result = await media.open_webrtc(connection, profile_id, camera_id, msg["offer"])
        elif operation != "close":
            media._prune()
            session_id = msg.get("session_id", "")
            session = media.sessions.get(session_id)
            if (not session or session["profile_id"] != profile_id
                    or session["ha_user_id"] != connection.user.id
                    or session["connection"] is not connection):
                raise MobileProtocolError("camera_session_unavailable")
            _allowed(hass, connection, profile_id, session["camera_id"])
            if operation == "webrtc_poll":
                result = {"messages": media.poll(session_id)}
            elif operation == "webrtc_candidate":
                await media.candidate(session_id, msg.get("candidate"))
                result = {"accepted": True}
            elif operation == "control":
                await media.control(connection, profile_id, session_id, msg.get("direction", ""))
                result = {"accepted": True}
            else:
                result = {"active": True}
        if operation in {"open", "webrtc_offer"}:
            session_id = result["session_id"]
            if isinstance(getattr(connection, "subscriptions", None), dict):
                connection.subscriptions[msg["id"]] = lambda: media.close(session_id)
                media.sessions[session_id]["subscription_key"] = msg["id"]
        connection.send_result(msg["id"], result)
    except MobileProtocolError as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception as exc:
        _LOGGER.warning("RUBISE mobile camera media request failed error_type=%s", type(exc).__name__)
        connection.send_error(msg["id"], "camera_media_unavailable", "RUBISE mobile camera request failed")


def _check_schema(msg: dict) -> None:
    if msg["schema_version"] != PROTOCOL_VERSION:
        raise MobileProtocolError("unsupported_schema")


_PROFILE_CONTEXT_SCHEMA = {
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("installation_id"): str,
}


def _profile_context(connection, msg: dict) -> dict:
    _check_schema(msg)
    return {
        "profile_id": msg["profile_id"],
        "installation_id": msg["installation_id"],
        "ha_user_id": _raw_ha_user_id(connection),
    }


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_discovery",
    **_PROFILE_CONTEXT_SCHEMA,
})
@websocket_api.async_response
async def websocket_profile_discovery(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        record = _devices(hass).require_for_connection(
            context["profile_id"], context["ha_user_id"]
        )
        # Discovery is permitted only after the app has established its
        # non-interactive device anchor. It returns no profile permissions.
        authority._binding(**context)
        terminal = (
            record.get("status") == "active"
            and record.get("usage_profile") == "shared_alarm_interface"
            and record.get("approved_usage_profile") == "shared_alarm_interface"
        )
        linked = authority.linked_user(
            profile_id=context["profile_id"], ha_user_id=context["ha_user_id"]
        ) if not terminal else None
        connection.send_result(msg["id"], {
            "schema_version": PROTOCOL_VERSION,
            "mode": "shared_terminal" if terminal else "personal",
            "profiles": [] if terminal else authority.discovery(),
            "linked_user_id": linked,
        })
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_challenge",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("operation"): vol.In((
        "login", "linked_login", "renew", "shared_terminal", "panel_enroll", "setup",
        "location_activation",
    )),
    vol.Optional("user_id", default=""): str,
})
@websocket_api.async_response
async def websocket_profile_challenge(hass, connection, msg) -> None:
    try:
        connection.send_result(msg["id"], _profile_auth(hass).challenge(
            **_profile_context(connection, msg), operation=msg["operation"],
            user_id=msg["user_id"],
        ))
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_login",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("user_id"): str,
    vol.Optional("credential"): str,
    vol.Optional("linked", default=False): bool,
    vol.Optional("requested_role"): vol.In(("personal", "notification_only")),
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_profile_login(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        result = await authority.async_login(
            **context, user_id=msg["user_id"], credential=msg.get("credential"),
            linked=msg["linked"], requested_role=msg.get("requested_role"),
            authorization=msg["authorization"],
        )
        authority.bind_connection(connection, result["access_token"], **context)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE profile enrollment failed")
        connection.send_error(msg["id"], "profile_enrollment_failed", "RUBISE device enrollment could not be completed. Retry sign-in.")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/location_activation",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_mobile_location_activation(hass, connection, msg):
    try:
        result = await _profile_auth(hass).async_confirm_location_activation(
            connection, **_profile_context(connection, msg), authorization=msg["authorization"])
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_renew",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("user_id"): str,
    vol.Required("refresh_token"): str,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_profile_renew(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        result = await authority.async_renew(
            msg["refresh_token"], user_id=msg["user_id"], authorization=msg["authorization"],
            **context,
        )
        authority.bind_connection(connection, result["access_token"], **context)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_terminal_login",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_profile_terminal_login(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        result = _profile_auth(hass).bind_shared_terminal(
            connection, authorization=msg["authorization"], **context
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


def _panel_admin_check(hass, ha_user_id: str, *, method: str, credential: str):
    """The administrator check for setting up a panel, run by the authority."""
    from .mobile_admin_access import admin_access_for

    access = admin_access_for(_manager(hass))

    async def verify(principal):
        return await access.verify(principal, ha_user_id, method=method, credential=credential,
                                   attempted_action="alarm_panel_setup")
    return verify


def _panel_enrollment_offer(hass, record: dict | None) -> dict:
    """What the app needs to ask which kind of device this is.

    ``ask`` is true while nobody has set the device up, and for a panel that
    was signed out: neither has a person whose sign-in should come first. A
    panel left for another role goes on to that role's sign-in, and a request
    that waits for an administrator is not asked again.
    """
    from .mobile_admin_access import admin_access_for

    record = record if isinstance(record, dict) else {}
    signed_out_panel = (record.get("status") == "signed_out"
                        and record.get("usage_profile") == "shared_alarm_interface"
                        and not record.get("role_transition_requested"))
    waiting = (record.get("role_request") or {}).get("status") == "pending_approval"
    return {
        "methods": admin_access_for(_manager(hass)).methods(),
        "admin_password_accepted": admin_access_for(_manager(hass)).admin_password_accepted(),
        "ask": not waiting and (signed_out_panel or (
            record.get("status") == "pending" and not record.get("assigned_user_id"))),
        "suggested_role": "shared_alarm_interface" if signed_out_panel else None,
    }


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_enroll",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("method"): vol.In(("admin_pin", "config_lock_password")),
    vol.Required("credential"): str,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_panel_enroll(hass, connection, msg) -> None:
    """Set this device up as an Alarm Panel with an administrator's PIN."""
    try:
        context = _profile_context(connection, msg)
        result = await _profile_auth(hass).async_enroll_panel(
            connection, authorization=msg["authorization"], **context,
            verify_admin=_panel_admin_check(
                hass, context["ha_user_id"], method=msg["method"], credential=msg["credential"]),
        )
        connection.send_result(msg["id"], result)
        # Ends what this socket had open as a person, after its answer.
        _manager(hass).revoke_profile_connection(connection, reason="security_changed")
        _schedule_native_target_reconciliation(hass)
    except _recipes_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE Alarm Panel setup failed")
        connection.send_error(msg["id"], "panel_enrollment_failed", "RUBISE Alarm Panel setup could not be completed.")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_current",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_profile_current(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        principal = _profile_auth(hass).require_connection(
            connection, profile_id=msg["profile_id"]
        )
        authority = _profile_auth(hass)
        user = next((row for row in _storage(hass).data.get("users", [])
                     if isinstance(row, dict) and row.get("id") == principal.user_id), None)
        is_admin = bool(user and user.get("role") == "admin")
        connection.send_result(msg["id"], {
            "schema_version": PROTOCOL_VERSION,
            "user_id": principal.user_id or None,
            "name": user.get("name") if user else None,
            "scope": principal.scope,
            "login_method": principal.login_method,
            # Administrators must keep an app password; the app prompts one
            # still signed in with a PIN to set it.
            "password_required": is_admin,
            "password_missing": bool(principal.user_id) and authority.password_required(principal.user_id),
            "password_configured": bool(principal.user_id) and authority.password_configured(principal.user_id),
            "profile_password_min_length": PASSWORD_MIN_LENGTH,
        })
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_update",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("current_credential"): str,
    vol.Optional("name"): str,
    vol.Optional("new_pin"): str,
})
@websocket_api.async_response
async def websocket_profile_update(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        principal = authority.require_connection(
            connection, profile_id=msg["profile_id"]
        )
        result = await authority.async_update_profile(
            authority.connection_token(connection, profile_id=msg["profile_id"]),
            current_credential=msg["current_credential"], name=msg.get("name"),
            pin=msg.get("new_pin"), **context,
        )
        connection.send_result(msg["id"], result)
        if result.get("session_revoked", True):
            authority.revoke_user_connections(principal.user_id)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_password",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("current_credential"): str,
    vol.Optional("password"): vol.Any(str, None),
    vol.Optional("confirm_remove", default=False): bool,
})
@websocket_api.async_response
async def websocket_profile_password(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        principal = authority.require_connection(
            connection, profile_id=msg["profile_id"]
        )
        await authority.async_change_password(
            authority.connection_token(connection, profile_id=msg["profile_id"]),
            current_credential=msg["current_credential"], password=msg.get("password"),
            confirm_remove=msg["confirm_remove"], **context,
        )
        connection.send_result(msg["id"], {"schema_version": PROTOCOL_VERSION,
                                            "session_revoked": True})
        authority.revoke_user_connections(principal.user_id)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_reset_complete",
    **_PROFILE_CONTEXT_SCHEMA,
    vol.Required("user_id"): str,
    vol.Required("setup_code"): str,
    vol.Required("password"): str,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_profile_reset_complete(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        await _profile_auth(hass).async_complete_reset(
            user_id=msg["user_id"], setup_code=msg["setup_code"],
            password=msg["password"], authorization=msg["authorization"], **context,
        )
        connection.send_result(msg["id"], {"schema_version": PROTOCOL_VERSION,
                                            "completed": True})
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_devices",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_profile_devices(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        principal = _profile_auth(hass).require_connection(
            connection, profile_id=msg["profile_id"]
        )
        rows = []
        for record in _devices(hass).data.get("devices", {}).values():
            if not isinstance(record, dict) or record.get("assigned_user_id") != principal.user_id:
                continue
            rows.append({
                "device_id": record.get("device_id"),
                "admin_alias": record.get("admin_alias"),
                "device_name": record.get("device_name"),
                "platform": record.get("platform"),
                "app_version": record.get("app_version"),
                "status": record.get("status"),
                "current": record.get("device_id") == principal.device_id,
                "created_at": record.get("created_at"),
                "updated_at": record.get("updated_at"),
                "last_seen_at": record.get("last_seen_at"),
            })
        connection.send_result(msg["id"], {"schema_version": PROTOCOL_VERSION,
                                            "devices": rows})
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_device_manage",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("device_id"): str,
    vol.Required("operation"): vol.In(("rename", "revoke")),
    vol.Optional("name"): str,
    vol.Optional("confirmed", default=False): bool,
})
@websocket_api.async_response
async def websocket_profile_device_manage(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        current_device = False
        principal = _profile_auth(hass).require_connection(
            connection, profile_id=msg["profile_id"]
        )
        record = _devices(hass).data.get("devices", {}).get(msg["device_id"])
        if not isinstance(record, dict) or record.get("assigned_user_id") != principal.user_id:
            raise MobileDeviceError("device_not_found")
        if msg["operation"] == "rename":
            result = await _devices(hass).async_admin_manage(
                action="set_alias", device_ids=[msg["device_id"]], alias=msg.get("name")
            )
        else:
            if msg["confirmed"] is not True:
                raise MobileDeviceError("explicit_confirmation_required")
            current_device = msg["device_id"] == principal.device_id
            result = await _devices(hass).async_admin_manage(
                action="revoke", device_ids=[msg["device_id"]], confirmed=True,
                actor={"source": "mobile_profile", "user_id": principal.user_id},
            )
            if current_device:
                _profile_auth(hass).unbind_connection(connection)
            await _profile_auth(hass).async_invalidate_device(msg["device_id"])
        connection.send_result(msg["id"], result)
        if current_device:
            _manager(hass).revoke_profile_connection(connection)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/profile_logout",
    **_PROFILE_CONTEXT_SCHEMA,
})
@websocket_api.async_response
async def websocket_profile_logout(hass, connection, msg) -> None:
    try:
        context = _profile_context(connection, msg)
        authority = _profile_auth(hass)
        token = authority.connection_token(
            connection, profile_id=msg["profile_id"], registration=True
        )
        device_id = await authority.async_logout(token, **context)
        authority.unbind_connection(connection)
        media = hass.data.get(DOMAIN, {}).get("mobile_camera_media")
        if media is not None:
            media.revoke_profile(msg["profile_id"])
        await _devices(hass).async_mark_signed_out(
            device_id, preserve_registration_keys=True
        )
        await authority.async_invalidate_device(device_id)
        connection.send_result(msg["id"], {"schema_version": PROTOCOL_VERSION,
                                            "status": "signed_out"})
        _manager(hass).revoke_profile_connection(connection, reason="signed_out")
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)


def _schedule_native_target_reconciliation(hass) -> None:
    async def _reconcile_native_target() -> None:
        try:
            from .notifications import async_discover_devices

            await async_discover_devices(hass, _devices(hass).storage)
        except Exception:  # noqa: BLE001 - registration remains valid
            _LOGGER.warning(
                "RUBISE mobile target reconciliation deferred after registration",
                exc_info=True,
            )

    schedule = getattr(hass, "async_create_task", None)
    if callable(schedule):
        schedule(_reconcile_native_target())


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/register_pending_device",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("installation_id"): str,
        vol.Required("platform"): vol.In(("android", "ios")),
        vol.Required("app_version"): str,
        vol.Required("device_name"): str,
        vol.Optional("ha_registration_id"): vol.Any(str, None),
    }
)
@websocket_api.async_response
async def websocket_register_pending_device(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = await _devices(hass).async_discover_registration(
            profile_id=msg["profile_id"],
            ha_user_id=_raw_ha_user_id(connection),
            installation_id=msg["installation_id"],
            platform=msg["platform"],
            app_version=msg["app_version"],
            device_name=msg["device_name"],
            ha_registration_id=msg.get("ha_registration_id"),
        )
        # Here and not in profile discovery: released apps refuse a discovery
        # answer with a key they don't know.
        result = {**result, "panel_enrollment": _panel_enrollment_offer(
            hass, _devices(hass).get_by_profile(msg["profile_id"])),
            "profile_password_min_length": PASSWORD_MIN_LENGTH}
        connection.send_result(msg["id"], result)
        _schedule_native_target_reconciliation(hass)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile pending-device registration failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/reenrollment",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("operation"): vol.In(("begin", "challenge", "setup", "authenticate", "enroll_panel", "preview", "commit", "status", "cancel")),
    vol.Required("request_id"): str,
    vol.Optional("payload", default=dict): dict,
    vol.Optional("authorization"): dict,
})
@websocket_api.async_response
async def websocket_mobile_reenrollment(hass, connection, msg):
    """HA-authenticated, request-scoped recovery; no operational principal."""
    try:
        _check_schema(msg)
        authority = _profile_auth(hass)
        if authority._state is None:
            await authority.async_load(only_if_unavailable=True)
        service = authority.reenrollment
        context = {"ha_user_id": _raw_ha_user_id(connection), "request_id": msg["request_id"]}
        operation, payload = msg["operation"], msg["payload"]
        if operation == "begin":
            required = {"profile_id", "installation_id", "platform", "app_version", "device_name", "ha_registration_id", "key", "identity_key"}
            if not required <= set(payload) or set(payload) - required - {"replace_active"}:
                raise MobileDeviceError("invalid_reenrollment_request")
            result = await service.begin(**context, **payload)
            from .mobile_admin_access import admin_access_for
            result["panel_enrollment"] = {
                "methods": admin_access_for(_manager(hass)).methods(),
                "admin_password_accepted": admin_access_for(_manager(hass)).admin_password_accepted(),
                "panel_only": result.pop("panel_only"),
                "suggested_role": result.pop("previous_role"),
            }
            result["profile_password_min_length"] = PASSWORD_MIN_LENGTH
        elif operation == "challenge":
            if set(payload) != {"operation", "payload"}:
                raise MobileDeviceError("invalid_reenrollment_request")
            result = await service.challenge(**context, **payload)
        elif operation == "enroll_panel":
            result = await service.enroll_panel(
                **context, payload=payload, authorization=msg.get("authorization"),
                verify_admin=_panel_admin_check(
                    hass, context["ha_user_id"], method=str(payload.get("method") or ""),
                    credential=payload.get("credential")))
        else:
            result = await service.execute(**context, operation=operation, payload=payload,
                                           authorization=msg.get("authorization"))
        # Session authority is bound only after durable replacement/session commits.
        if result.get("session"):
            record = _devices(hass).get_by_profile(result["profile_id"])
            authority.bind_connection(connection, result["session"]["access_token"],
                                      profile_id=record["profile_id"], ha_user_id=context["ha_user_id"],
                                      installation_id=record["installation_id"])
        connection.send_result(msg["id"], result)
        if result.get("status") == "committed":
            _schedule_native_target_reconciliation(hass)
    except _recipes_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile re-enrollment failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/session_start",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("installation_id"): str,
        vol.Required("platform"): vol.In(("android", "ios")),
        vol.Required("app_version"): str,
        vol.Required("device_name"): str,
        vol.Optional("ha_registration_id"): vol.Any(str, None),
        vol.Required("app_protocol_versions"): [vol.Coerce(int)],
        vol.Optional("terminal_authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_mobile_session_start(hass, connection, msg) -> None:
    """Register, negotiate, subscribe, and bootstrap in one network turn."""
    request_received_at = datetime.now(timezone.utc)
    unsubscribe = None
    try:
        _check_schema(msg)
        try:
            ha_user_id = _ha_user_id(hass, connection, msg["profile_id"])
        except MobileDeviceError as error:
            if getattr(error, "code", None) != "profile_login_required":
                raise
            # Older approved shared terminals retain their device-scoped
            # contract. Personal devices must negotiate profile auth and can
            # never enter this compatibility branch.
            ha_user_id = _raw_ha_user_id(connection)
            try:
                _profile_auth(hass).bind_registered_shared_terminal(
                    connection,
                    profile_id=msg["profile_id"],
                    ha_user_id=ha_user_id,
                    installation_id=msg["installation_id"],
                    authorization=msg.get("terminal_authorization"),
                )
            except MobileDeviceError:
                raise MobileProtocolError("profile_login_required") from None
        registration = await _devices(hass).async_register_pending(
            profile_id=msg["profile_id"],
            ha_user_id=ha_user_id,
            installation_id=msg["installation_id"],
            platform=msg["platform"],
            app_version=msg["app_version"],
            device_name=msg["device_name"],
            ha_registration_id=msg.get("ha_registration_id"),
        )
        manager = _manager(hass)
        negotiation = manager.negotiate(
            msg["profile_id"],
            ha_user_id,
            msg["app_protocol_versions"],
            msg["app_version"],
        )
        result = {"registration": registration, "negotiation": negotiation}
        if negotiation.get("outcome") == "compatible":
            unsubscribe = manager.subscribe(
                connection, msg["id"], msg["profile_id"], ha_user_id
            )
            connection.subscriptions[msg["id"]] = unsubscribe
            result["snapshot"] = manager.bootstrap(
                msg["profile_id"], ha_user_id,
                request_received_at=request_received_at,
            )
        connection.send_result(msg["id"], result)
        _schedule_native_target_reconciliation(hass)
    except (MobileDeviceError, MobileProtocolError) as error:
        if callable(unsubscribe):
            unsubscribe()
            connection.subscriptions.pop(msg["id"], None)
        if getattr(error, "code", None) == "profile_login_required":
            connection.send_error(
                msg["id"], "app_upgrade_required",
                "This RUBISE app version must be updated before personal access.",
            )
        else:
            _send_safe_error(connection, msg["id"], error)
    except Exception:
        if callable(unsubscribe):
            unsubscribe()
            connection.subscriptions.pop(msg["id"], None)
        _LOGGER.exception("RUBISE mobile session start failed")
        connection.send_error(
            msg["id"], "mobile_request_failed", "RUBISE mobile request failed"
        )


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/role_state",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_role_state(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        connection.send_result(msg["id"], _devices(hass).role_state(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"], registration=True)))
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile role state failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/request_role",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request_id"): str,
    vol.Required("requested_role"): vol.In(("personal", "shared_alarm_interface", "notification_only")),
    vol.Required("base_security_epoch"): vol.All(int, vol.Range(min=0)),
    vol.Optional("cancel", default=False): bool,
})
@websocket_api.async_response
async def websocket_mobile_request_role(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        principal = _profile_auth(hass).require_connection(
            connection, profile_id=msg["profile_id"], registration=True,
        )
        if not msg["cancel"]:
            _require_panel_admin(hass, connection, msg["profile_id"])
        result = await _devices(hass).async_request_role(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"], registration=True), request_id=msg["request_id"],
            requested_role=msg["requested_role"], base_security_epoch=msg["base_security_epoch"],
            cancel=msg["cancel"],
            authenticated_owner=principal.user_id if principal.scope == "personal" else None,
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile role request failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


_REGISTRATION_RECOVERY_SCHEMA = {
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("installation_id"): str,
    vol.Required("platform"): vol.In(("android", "ios")),
    vol.Required("app_version"): str,
    vol.Required("device_name"): str,
    vol.Optional("ha_registration_id"): vol.Any(str, None),
}


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/registration_recovery_challenge",
        **_REGISTRATION_RECOVERY_SCHEMA,
        vol.Required("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Required("public_key"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_registration_recovery_challenge(hass, connection, msg) -> None:
    try:
        result = _manager(hass).registration_recovery_challenge(
            msg, _raw_ha_user_id(connection)
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile registration recovery challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/recover_registration",
        **_REGISTRATION_RECOVERY_SCHEMA,
        vol.Required("authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_mobile_recover_registration(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_recover_registration(
            msg, _raw_ha_user_id(connection)
        )
        connection.send_result(msg["id"], result)
        _schedule_native_target_reconciliation(hass)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile registration recovery failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/device_anchor_rebind_challenge",
        **_REGISTRATION_RECOVERY_SCHEMA,
        vol.Required("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Required("public_key"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_device_anchor_rebind_challenge(hass, connection, msg) -> None:
    try:
        result = _manager(hass).device_anchor_rebind_challenge(msg, _raw_ha_user_id(connection))
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile device-anchor challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/rebind_registration",
        **_REGISTRATION_RECOVERY_SCHEMA,
        vol.Required("authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_mobile_rebind_registration(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_rebind_registration(msg, _raw_ha_user_id(connection))
        connection.send_result(msg["id"], result)
        _schedule_native_target_reconciliation(hass)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile device-anchor rebind failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")

@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/admin_device_catalog",
        vol.Optional("history_cursor"): vol.Coerce(str),
        vol.Optional("history_limit", default=12): vol.All(
            vol.Coerce(int), vol.Range(min=1, max=50)
        ),
    }
)
@websocket_api.async_response
async def websocket_admin_device_catalog(hass, connection, msg) -> None:
    """Return the same pending/active RUBISE App registrations the phone just created."""
    try:
        _require_admin(connection)
        manager = _devices(hass)
        catalog = manager.paginated_panel_catalog(
            history_cursor=msg.get("history_cursor"),
            history_limit=msg.get("history_limit", 12),
        )
        connection.send_result(
            msg["id"],
            {
                **catalog,
                "revision": manager.revision,
                "registration_settings": manager.registration_settings(),
            },
        )
    except MobileMigrationError as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile admin registration catalog failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/register_key",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("purpose"): vol.In(
            ("identity", "device_anchor", "action", "recovery", "trusted_action")
        ),
        vol.Required("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Required("public_key"): str,
        vol.Required("hardware_backed"): bool,
        vol.Required("authentication_required"): bool,
        vol.Optional("rotation_authorization"): dict,
        vol.Optional("trusted_authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_register_mobile_key(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        async def register():
            return await _manager(hass).async_register_key(msg, _raw_ha_user_id(connection))

        if msg["purpose"] in {"identity", "device_anchor"}:
            result = await register()
        else:
            try:
                result = await _profile_auth(hass).async_register_device_key(connection, msg, register)
            finally:
                try:
                    _manager(hass)._handle_config_update({"domains": ["mobile_app"]})
                except Exception:
                    _LOGGER.warning("RUBISE key update projection deferred", exc_info=True)
        connection.send_result(msg["id"], {"device_id": result["device_id"]})
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile key registration failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/trusted_actions",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("enabled"): bool,
    }
)
@websocket_api.async_response
async def websocket_mobile_trusted_actions(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _profile_auth(hass).require_connection(
            connection, profile_id=msg["profile_id"]
        )
        result = await _manager(hass).async_set_trusted_actions(
            msg, _raw_ha_user_id(connection)
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE trusted action policy update failed")
        connection.send_error(
            msg["id"], "mobile_request_failed", "RUBISE mobile request failed"
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/widget_key_challenge",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Optional("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Optional("public_key"): str,
        vol.Optional("hardware_backed"): bool,
        vol.Optional("key_class", default="widget_action"): vol.In(("widget_action", "widget_confirmed_action")),
        vol.Optional("authentication_required", default=False): bool,
        vol.Optional("protection_class"): vol.In(("device_unlocked", "user_presence")),
        vol.Optional("allowed_actions"): vol.All([str], vol.Length(min=1, max=6)),
        vol.Optional("keys"): vol.All([dict], vol.Length(min=1, max=2)),
    }
)
@websocket_api.async_response
async def websocket_mobile_widget_key_challenge(hass, connection, msg) -> None:
    try:
        result = _manager(hass).widget_key_challenge(msg, _ha_user_id(hass, connection, msg["profile_id"]))
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile widget key challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/register_widget_key",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Optional("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Optional("public_key"): str,
        vol.Optional("hardware_backed"): bool,
        vol.Optional("key_class", default="widget_action"): vol.In(("widget_action", "widget_confirmed_action")),
        vol.Optional("authentication_required", default=False): bool,
        vol.Optional("protection_class"): vol.In(("device_unlocked", "user_presence")),
        vol.Optional("allowed_actions"): vol.All([str], vol.Length(min=1, max=6)),
        vol.Optional("keys"): vol.All([dict], vol.Length(min=1, max=2)),
        vol.Required("authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_register_mobile_widget_key(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_register_widget_key(
            msg, _ha_user_id(hass, connection, msg["profile_id"])
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile widget key registration failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/revoke_widget_key",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
    }
)
@websocket_api.async_response
async def websocket_revoke_mobile_widget_key(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_revoke_widget_key(
            msg, _ha_user_id(hass, connection, msg["profile_id"])
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile widget key revocation failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/key_rotation_challenge",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("purpose"): vol.In(("action",)),
        vol.Required("algorithm"): vol.In(("ES256_DER", "ES256_X963")),
        vol.Required("public_key"): str,
        vol.Required("hardware_backed"): bool,
        vol.Required("authentication_required"): bool,
    }
)
@websocket_api.async_response
async def websocket_mobile_key_rotation_challenge(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = _manager(hass).key_rotation_challenge(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile key rotation challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/action_challenge",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("action"): str,
        vol.Required("alarm_revision"): vol.Coerce(int),
    }
)
@websocket_api.async_response
async def websocket_mobile_action_challenge(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = _manager(hass).action_challenge(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            msg["action"],
            msg["alarm_revision"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile action challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/sos_raise_challenge",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
    }
)
@websocket_api.async_response
async def websocket_mobile_sos_raise_challenge(hass, connection, msg) -> None:
    from .mobile_sos_raise import service_for

    try:
        _check_schema(msg)
        manager = _manager(hass)
        result = service_for(manager).challenge(
            msg, _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile SOS challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        # Deliberately closed: the phone cannot choose a behavior, profile or
        # location here. Those belong to the server's SOS configuration.
        vol.Required("type"): "home_alarm/mobile/sos_raise",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("server_generation"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("command_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("idempotency_key"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("authorization"): {
            vol.Required("method"): "signature",
            vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
            vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
        },
    }
)
@websocket_api.async_response
async def websocket_mobile_sos_raise(hass, connection, msg) -> None:
    from .mobile_sos_raise import service_for

    try:
        _check_schema(msg)
        manager = _manager(hass)
        ha_user_id = _ha_user_id(hass, connection, msg["profile_id"])
        result = dict(await service_for(manager).async_raise(msg, ha_user_id))
        result["snapshot"] = manager.bootstrap(msg["profile_id"], ha_user_id)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile SOS command failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/active_incidents_challenge",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("purpose"): vol.In(("review", "clear")),
        vol.Optional("incident_id"): vol.All(str, vol.Length(min=1, max=160)),
    }
)
@websocket_api.async_response
async def websocket_mobile_active_incidents_challenge(hass, connection, msg) -> None:
    from .mobile_active_incidents import service_for

    try:
        _check_schema(msg)
        result = service_for(_manager(hass)).challenge(
            msg, _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile incident challenge failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/active_incidents_review",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("server_generation"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("authorization"): {
            vol.Required("method"): "signature",
            vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
            vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
        },
    }
)
@websocket_api.async_response
async def websocket_mobile_active_incidents_review(hass, connection, msg) -> None:
    from .mobile_active_incidents import service_for

    try:
        _check_schema(msg)
        result = await service_for(_manager(hass)).async_review(
            msg, _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile incident review failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/active_incidents_clear",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("server_generation"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("command_id"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("idempotency_key"): vol.All(str, vol.Length(min=1, max=128)),
        vol.Required("incident_id"): vol.All(str, vol.Length(min=1, max=160)),
        vol.Required("authorization"): {
            vol.Required("method"): "signature",
            vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
            vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
            vol.Optional("pin"): vol.All(str, vol.Length(min=1, max=32)),
        },
    }
)
@websocket_api.async_response
async def websocket_mobile_active_incidents_clear(hass, connection, msg) -> None:
    from .mobile_active_incidents import service_for

    try:
        _check_schema(msg)
        result = await service_for(_manager(hass)).async_clear(
            msg, _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile incident clear failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/negotiate",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("app_protocol_versions"): [vol.Coerce(int)],
        vol.Required("app_version"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_negotiate(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = _manager(hass).negotiate(
            msg["profile_id"],
            _raw_ha_user_id(connection),
            msg["app_protocol_versions"],
            msg["app_version"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile protocol negotiation failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/bootstrap",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_bootstrap(hass, connection, msg) -> None:
    request_received_at = datetime.now(timezone.utc)
    try:
        _check_schema(msg)
        result = _manager(hass).bootstrap(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]),
            request_received_at=request_received_at,
            connection=connection,
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile bootstrap failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/arming_check",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("action"): vol.All(str, vol.Length(max=40)),
    }
)
@websocket_api.async_response
async def websocket_mobile_arming_check(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = _manager(hass).arming_check(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            msg["action"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile arming check failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/diagnostics",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_diagnostics(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = _manager(hass).diagnostics(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]))
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile diagnostics failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/subscribe",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_subscribe(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        unsubscribe = _manager(hass).subscribe(
            connection, msg["id"], msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"])
        )
        connection.subscriptions[msg["id"]] = unsubscribe
        connection.send_result(msg["id"])
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile subscribe failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/command",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("command_id"): str,
        vol.Required("idempotency_key"): str,
        vol.Required("profile_id"): str,
        vol.Required("server_generation"): str,
        vol.Required("alarm_revision"): vol.Coerce(int),
        vol.Required("action"): str,
        vol.Required("created_at"): str,
        vol.Optional("arguments", default={}): dict,
        vol.Optional("authorization"): dict,
    }
)
@websocket_api.async_response
async def websocket_mobile_command(hass, connection, msg) -> None:
    try:
        manager = _manager(hass)
        ha_user_id = _ha_user_id(hass, connection, msg["profile_id"])
        result = await manager.async_command(msg, ha_user_id)
        # Return the authoritative post-command projection on the same
        # websocket response. The app must not tear down a healthy live
        # subscription and repeat connection discovery merely to learn the
        # state produced by a command that already completed.
        result = dict(result)
        result["snapshot"] = manager.bootstrap(msg["profile_id"], ha_user_id)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile command failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/panel_silence_verify",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("request_id"): str,
        vol.Required("idempotency_key"): str,
        vol.Required("episode_id"): str,
        vol.Required("pin"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_panel_silence_verify(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_panel_silence_verify(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE panel silence verification failed")
        connection.send_error(
            msg["id"],
            "mobile_request_failed",
            "RUBISE mobile request failed",
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/app_unlock",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("request_id"): str,
        vol.Required("idempotency_key"): str,
        vol.Required("pin"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_app_unlock(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_app_unlock(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile app unlock verification failed")
        connection.send_error(
            msg["id"],
            "mobile_request_failed",
            "RUBISE mobile request failed",
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/notification_test",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("request_id"): str,
        vol.Required("idempotency_key"): str,
        vol.Optional("mode", default="direct"): vol.In(
            ("direct", "wake_recovery", "critical_content", "offline_guard")
        ),
    }
)
@websocket_api.async_response
async def websocket_mobile_notification_test(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_test_notification(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification self-test failed")
        connection.send_error(
            msg["id"],
            "mobile_request_failed",
            "RUBISE mobile request failed",
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/notification_test_status",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("delivery_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_notification_test_status(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = mobile_notification_delivery_status(
            _storage(hass), _devices(hass), profile_id=msg["profile_id"],
            ha_user_id=_ha_user_id(hass, connection, msg["profile_id"]),
            delivery_id=msg["delivery_id"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification status failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/location_request_result",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("request_id"): str,
        vol.Required("result"): vol.In(("completed", "deferred", "timed_out", "failed", "rejected")),
        vol.Required("upload_time"): str,
        vol.Required("source"): vol.In(("push_requested", "live_requested")),
        vol.Optional("sample_time"): str,
        vol.Optional("accuracy"): vol.All(vol.Coerce(int), vol.Range(min=1, max=100000)),
        vol.Optional("safe_reason"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_location_request_result(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_location_request_result(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile location-request result failed")
        connection.send_error(
            msg["id"],
            "mobile_request_failed",
            "RUBISE mobile request failed",
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/notification_action_prepare",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("action_id"): str,
        vol.Required("delivery_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_notification_action_prepare(hass, connection, msg) -> None:
    try:
        result = _manager(hass).prepare_notification_action(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification-action preparation failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/notification_action",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("request_id"): str,
        vol.Required("idempotency_key"): str,
        vol.Required("action_id"): str,
        vol.Required("delivery_id"): str,
        vol.Optional("reply_text"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_notification_action(hass, connection, msg) -> None:
    try:
        result = await _manager(hass).async_notification_action(
            msg,
            _ha_user_id(hass, connection, msg["profile_id"]),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification action failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


_FEED_SCHEMA = {
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Optional("limit", default=50): vol.All(vol.Coerce(int), vol.Range(min=1, max=100)),
    vol.Optional("cursor", default=0): vol.All(vol.Coerce(int), vol.Range(min=0)),
}

_ACTIVITY_QUERY_SCHEMA = {
    vol.Optional("start_at"): str,
    vol.Optional("end_at"): str,
    vol.Optional("anchor_at"): str,
    vol.Optional("direction", default="around"): vol.In(("around", "older", "newer")),
    vol.Optional("order", default="newest"): vol.In(("newest", "oldest")),
    vol.Optional("kinds", default=["sensor", "user_action"]): vol.All(
        [vol.In(("sensor", "user_action"))], vol.Length(min=1, max=2)
    ),
    vol.Optional("search", default=""): vol.All(str, vol.Length(max=80)),
    vol.Optional("page_cursor"): vol.All(str, vol.Length(min=1, max=256)),
}


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/activity_feed",
        **_FEED_SCHEMA,
        **_ACTIVITY_QUERY_SCHEMA,
    }
)
@websocket_api.async_response
async def websocket_mobile_activity_feed(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = mobile_activity_feed(
            _storage(hass),
            _devices(hass),
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            limit=msg["limit"],
            cursor=msg["cursor"],
            start_at=msg.get("start_at"),
            end_at=msg.get("end_at"),
            anchor_at=msg.get("anchor_at"),
            direction=msg["direction"],
            order=msg["order"],
            kinds=msg["kinds"],
            search=msg["search"],
            page_cursor=msg.get("page_cursor"),
            home_timezone=str(
                getattr(getattr(hass, "config", None), "time_zone", "UTC") or "UTC"
            ),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile activity feed failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")



@websocket_api.websocket_command(
    {vol.Required("type"): "home_alarm/mobile/notification_feed", **_FEED_SCHEMA}
)
@websocket_api.async_response
async def websocket_mobile_notification_feed(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = mobile_notification_feed(
            _storage(hass),
            _devices(hass),
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            limit=msg["limit"],
            cursor=msg["cursor"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification feed failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/migration_overview",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_migration_overview(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_admin(connection)
        result = _migration(hass).overview(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]))
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileMigrationError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile migration overview failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/migration_notification_preview",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("source_target_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_migration_notification_preview(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_admin(connection)
        result = _migration(hass).preview_notification(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["source_target_id"]
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileMigrationError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification migration preview failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/migration_notification_confirm",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("operation_id"): str,
        vol.Required("confirmed"): bool,
    }
)
@websocket_api.async_response
async def websocket_mobile_migration_notification_confirm(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_admin(connection)
        if msg.get("confirmed") is not True:
            raise MobileMigrationError("explicit_confirmation_required")
        result = await _migration(hass).confirm_notification(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["operation_id"]
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileMigrationError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification migration confirmation failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/migration_tracker_preview",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("phone_departure_profile_id"): str,
        vol.Required("current_tracker_id"): str,
    }
)
@websocket_api.async_response
async def websocket_mobile_migration_tracker_preview(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_admin(connection)
        result = _migration(hass).preview_tracker(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            msg["phone_departure_profile_id"],
            msg["current_tracker_id"],
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileMigrationError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile tracker migration preview failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/migration_tracker_confirm",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("operation_id"): str,
        vol.Required("confirmed"): bool,
    }
)
@websocket_api.async_response
async def websocket_mobile_migration_tracker_confirm(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_admin(connection)
        if msg.get("confirmed") is not True:
            raise MobileMigrationError("explicit_confirmation_required")
        result = await _migration(hass).confirm_tracker(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["operation_id"]
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError, MobileMigrationError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile tracker migration confirmation failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")

@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/push_status",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("local_channel"): bool,
        vol.Required("cloud_registration"): bool,
        vol.Required("notification_permission"): vol.In(
            ("authorized", "provisional", "denied", "not_determined", "unknown")
        ),
        vol.Required("provider_token_generation"): vol.All(
            vol.Coerce(int), vol.Range(min=0, max=2_147_483_647)
        ),
        vol.Optional("last_successful_receive"): vol.Any(str, None),
        vol.Optional(
            "action_authorization", default="always_authenticate"
        ): vol.In(("unlocked_device_fast", "always_authenticate", "status_only")),
        # Whether the phone has a screen lock. Without one, protected
        # notification actions fall back to the PIN request.
        vol.Optional("device_secure"): bool,
        # The app applies its own notification settings (presentation intent),
        # and which settings version it holds.
        vol.Optional("presentation_mode"): vol.In(("phone_settings_v1",)),
        vol.Optional("presentation_settings_seq"): vol.All(
            vol.Coerce(int), vol.Range(min=0, max=2_147_483_647)
        ),
    }
)
@websocket_api.async_response
async def websocket_mobile_push_status(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = await _devices(hass).async_update_push_status(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            local_channel=msg["local_channel"],
            cloud_registration=msg["cloud_registration"],
            notification_permission=msg["notification_permission"],
            provider_token_generation=msg["provider_token_generation"],
            last_successful_receive=msg.get("last_successful_receive"),
            action_authorization=msg["action_authorization"],
            device_secure=msg.get("device_secure"),
            presentation_mode=msg.get("presentation_mode"),
            presentation_settings_seq=msg.get("presentation_settings_seq"),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile push status update failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/widget_status",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("platform"): vol.In(("android", "ios")),
        vol.Required("supported_families"): vol.All([str], vol.Length(max=12)),
        vol.Optional("configured_count"): vol.Any(
            None, vol.All(vol.Coerce(int), vol.Range(min=0, max=64))
        ),
        vol.Required("snapshot_revision"): vol.All(
            vol.Coerce(int), vol.Range(min=0, max=2_147_483_647)
        ),
        vol.Optional("last_refresh"): vol.Any(str, None),
    }
)
@websocket_api.async_response
async def websocket_mobile_widget_status(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        result = await _devices(hass).async_update_widget_status(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            platform=msg["platform"],
            supported_families=msg["supported_families"],
            configured_count=msg.get("configured_count"),
            snapshot_revision=msg["snapshot_revision"],
            last_refresh=msg.get("last_refresh"),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile widget status update failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/unregister_device",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("installation_id"): str,
        vol.Required("confirmed"): bool,
        vol.Optional("revoke_registration", default=True): bool,
        vol.Optional("transition_role"): vol.In(("personal", "notification_only")),
    }
)
@websocket_api.async_response
async def websocket_mobile_unregister_device(hass, connection, msg) -> None:
    try:
        _check_schema(msg)
        _require_panel_admin(hass, connection, msg["profile_id"])
        result = await _devices(hass).async_unregister(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            installation_id=msg["installation_id"],
            confirmed=msg["confirmed"],
            revoke_registration=msg.get("revoke_registration", True),
            transition_role=msg.get("transition_role"),
        )
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile device unregister failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


def _confirm_displayed(hass, msg) -> None:
    """The app was opened later and says when it had shown this alert."""
    try:
        from .mobile_delivery_bridge import service_for
        record = _devices(hass).get_by_profile(msg["profile_id"])
        service_for(_manager(hass)).confirm_receipt(
            msg["profile_id"], record["device_id"], msg["notification_id"], msg["delivery_id"],
            displayed_at=_receipt_time(msg["observed_at"]))
    except Exception:  # noqa: BLE001 - the receipt itself is already recorded
        _LOGGER.debug("RUBISE could not match a receipt to its delivery")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "home_alarm/mobile/notification_receipt",
        vol.Required("schema_version"): vol.Coerce(int),
        vol.Required("profile_id"): str,
        vol.Required("notification_id"): str,
        vol.Required("delivery_id"): str,
        vol.Required("stage"): vol.In(tuple(RECEIPT_STAGES)),
        vol.Required("platform"): vol.In(("android", "ios")),
        vol.Required("observed_at"): str,
        vol.Required("idempotency_key"): str,
        vol.Optional("action_id"): str,
        vol.Optional("action_presentation"): vol.In(
            ("exact", "open_only", "open_app_confirmation")
        ),
        vol.Optional("execution_context"): vol.In(("foreground", "background", "unknown")),
    }
)
@websocket_api.async_response
async def websocket_mobile_notification_receipt(hass, connection, msg) -> None:
    try:
        result = await async_record_mobile_notification_receipt(
            hass, _storage(hass), _devices(hass), msg, _ha_user_id(hass, connection, msg["profile_id"])
        )
        if msg["stage"] == "displayed":
            _confirm_displayed(hass, msg)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile notification receipt failed")
        connection.send_error(msg["id"], "mobile_request_failed", "RUBISE mobile request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/notification_channel_ready",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Optional("delivery_features"): vol.All([vol.All(str, vol.Length(max=64))], vol.Length(max=16)),
})
@websocket_api.async_response
async def websocket_mobile_notification_channel_ready(hass, connection, msg) -> None:
    from .mobile_delivery_bridge import service_for
    try:
        _check_schema(msg)
        user_id = _ha_user_id(hass, connection, msg["profile_id"])
        result = await service_for(_manager(hass)).ready(
            connection, msg["profile_id"], user_id, delivery_features=msg.get("delivery_features"))
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        connection.send_error(msg["id"], "notification_channel_unavailable", "Notification channel unavailable")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/notification_handled",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("notification_id"): str,
    vol.Required("delivery_id"): str,
    vol.Required("notification_revision"): _strict_nonnegative_int,
    vol.Required("connection_generation"): str,
    vol.Required("presentation"): vol.In(("accepted", "suppressed")),
})
@websocket_api.async_response
async def websocket_mobile_notification_handled(hass, connection, msg) -> None:
    from .mobile_delivery_bridge import service_for
    try:
        _check_schema(msg)
        user_id = _ha_user_id(hass, connection, msg["profile_id"])
        result = service_for(_manager(hass)).acknowledge(connection, msg, user_id)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        connection.send_error(msg["id"], "notification_receipt_unavailable", "Notification receipt unavailable")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/cloud_delivery",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("operation"): vol.In(("status", "prepare", "commit", "local_only", "pause", "resume")),
    vol.Optional("policy_epoch"): _strict_nonnegative_int,
    vol.Optional("destination"): str,
    vol.Optional("app_key"): str,
    vol.Optional("content_key"): str,
    vol.Optional("capability"): str,
    # Push service the phone uses; apps send it only when status lists "services".
    vol.Optional("service"): dict,
    # Proof returned by a phone enrolling through a direct service.
    vol.Optional("challenge"): str,
})
@websocket_api.async_response
async def websocket_mobile_cloud_delivery(hass, connection, msg) -> None:
    from .mobile_cloud_state import CloudRateLimited, CloudStateError
    from .mobile_delivery_bridge import service_for
    try:
        _check_schema(msg)
        profile = msg["profile_id"]
        user_id = _ha_user_id(hass, connection, profile)
        manager = _manager(hass)
        device = manager.devices.require_for_connection(profile, user_id)
        bridge = service_for(manager)
        await bridge.initialize()
        cloud = bridge.cloud
        operation = msg["operation"]
        if operation == "prepare":
            from .mobile_push_services import validate_service
            service = validate_service(msg.get("service"))
            if not cloud.authorized(profile, device["device_id"]) or not cloud.available(service):
                raise CloudStateError("cloud_enrollment_unavailable")
            result = await cloud.state.prepare(
                profile=profile, device=device["device_id"], destination=msg.get("destination"),
                app_key=msg.get("app_key"), content_key=msg.get("content_key"),
                platform=device.get("platform"), expected_epoch=msg.get("policy_epoch"),
                authority=cloud.authority(profile, device["device_id"]), service=service,
            )
            bridge.enabled_profiles.add(profile)
            if service["type"] == "rubise_cloud":
                result["gateway_url"] = service["gateway_url"]
            else:
                await cloud.send_proof(profile, device["device_id"])
        elif operation == "commit":
            result = await cloud.commit(profile, device["device_id"], msg.get("policy_epoch"),
                                        capability=msg.get("capability"), challenge=msg.get("challenge"))
            await bridge.coordinator.ledger.registration_repaired(profile, device["device_id"])
        elif operation == "local_only":
            await cloud.state.disable(profile, device["device_id"], msg.get("policy_epoch"))
            bridge.enabled_profiles.add(profile)
            result = cloud.status(profile, device["device_id"])
        elif operation == "pause":
            await cloud.state.pause(profile, device["device_id"], msg.get("policy_epoch"))
            bridge.enabled_profiles.add(profile)
            result = cloud.status(profile, device["device_id"])
        elif operation == "resume":
            result = await cloud.resume(
                profile, device["device_id"], msg.get("policy_epoch"), msg.get("destination"),
                msg.get("app_key"), msg.get("content_key"))
            bridge.enabled_profiles.add(profile)
            await bridge.coordinator.ledger.registration_repaired(profile, device["device_id"])
        else:
            result = cloud.status(profile, device["device_id"])
            from .mobile_cloud_state import UnavailableCloudState
            result["configured"] = not isinstance(cloud.state, UnavailableCloudState)
            result.update(cloud.offers())
            result["pause_supported"] = True
            result["availability"] = bridge.coordinator.ledger.availability(profile, device["device_id"])
        connection.send_result(msg["id"], result)
    except CloudRateLimited as error:
        # The wait is not secret; the app shows it instead of retrying blindly.
        connection.send_error(msg["id"], str(error), f"retry_after={error.retry_after}")
    except CloudStateError as error:
        connection.send_error(msg["id"], str(error), "Cloud transport setup could not be completed")
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        connection.send_error(msg["id"], "cloud_transport_unavailable", "Cloud transport unavailable")


def _widget_json(payload: dict, *, status: int = 200) -> web.Response:
    return web.json_response(
        payload,
        status=status,
        headers={
            "Cache-Control": "no-store, max-age=0",
            "Pragma": "no-cache",
            "X-Content-Type-Options": "nosniff",
        },
    )


async def _widget_request_payload(request) -> dict:
    length = request.content_length
    if length is not None and length > 8192:
        raise MobileProtocolError("widget_request_too_large")
    # A chunked body has no length, so read at most one byte past the limit. One read
    # returns only what has arrived, and a phone's body often comes in several packets.
    try:
        body = b""
        while len(body) <= 8192 and (part := await request.content.read(8193 - len(body))):
            body += part
    except Exception as error:  # noqa: BLE001 - any transport failure is a bad request
        raise MobileProtocolError("invalid_widget_request") from error
    if len(body) > 8192:
        raise MobileProtocolError("widget_request_too_large")
    try:
        payload = json.loads(body)
    except (TypeError, ValueError) as error:
        raise MobileProtocolError("invalid_widget_request") from error
    if not isinstance(payload, dict):
        raise MobileProtocolError("invalid_widget_request")
    if payload.get("schema_version") != PROTOCOL_VERSION:
        raise MobileProtocolError("unsupported_schema")
    return payload


def _widget_error(error: Exception, *, projection: dict | None = None) -> web.Response:
    code = str(getattr(error, "code", "widget_request_failed"))[:80]
    status = 409 if code in {
        "action_not_available",
        "stale_alarm_revision",
        "widget_action_out_of_scope",
    } else 429 if code == "widget_rate_limited" else 400
    if code in {
        "widget_authority_unavailable",
        "device_not_active",
        "user_unavailable",
    }:
        status = 403
    if code == "mobile_runtime_unavailable":  # RUBISE is starting or restarting.
        status = 503
    payload = {"success": False, "code": code}
    if isinstance(projection, dict):
        payload["projection"] = projection
    return _widget_json(payload, status=status)


class MobileNotificationChallengeView(HomeAssistantView):
    """One-use proof for notification-only background recovery; no session renewal."""

    url = "/api/home_alarm/mobile/notifications/challenge"
    name = "api:home_alarm:mobile_notification_challenge"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 2048:
                return _widget_json({"code": "invalid_request"}, status=400)
            payload = vol.Schema({
                vol.Required("schema_version"): 1,
                vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("installation_id"): vol.All(str, vol.Length(min=1, max=160)),
                # Empty for an alarm panel's check-in, which has no personal profile session.
                vol.Required("user_id"): vol.All(str, vol.Length(max=128)),
                vol.Optional("operation", default="notification_sync"): vol.In(
                    ("notification_sync", "notification_catchup")),
            })(await request.json())
            if not payload["user_id"] and payload["operation"] != "notification_catchup":
                return _widget_json({"code": "invalid_request"}, status=400)
            challenge = _profile_auth(request.app["hass"]).challenge(
                profile_id=payload["profile_id"], installation_id=payload["installation_id"],
                ha_user_id=request["hass_user"].id, user_id=payload["user_id"],
                operation=payload["operation"])
            return _widget_json({**challenge, "notification_sync_authority_v1": True,
                                 "notification_catchup_v1": True,
                                 "notification_reconcile_v1": True,
                                 "notification_channel_health_v1": True,
                                 "location_precision_v1": True,
                                 "notification_execution_context_v1": True})
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except Exception:
            return _widget_json({"code": "notification_sync_unavailable"}, status=403)


_PIN_ACTION_CONTEXT = {
    vol.Required("schema_version"): 1,
    vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
    vol.Required("installation_id"): vol.All(str, vol.Length(min=1, max=160)),
    # Empty for an alarm panel, which has no personal profile session.
    vol.Required("user_id"): vol.All(str, vol.Length(max=128)),
}


class MobileNotificationActionChallengeView(HomeAssistantView):
    """One-use device proof for a PIN notification action sent outside the app."""

    url = "/api/home_alarm/mobile/notifications/action/challenge"
    name = "api:home_alarm:mobile_notification_action_challenge"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 2048:
                return _widget_json({"code": "invalid_request"}, status=400)
            payload = vol.Schema(_PIN_ACTION_CONTEXT)(await request.json())
            challenge = _profile_auth(request.app["hass"]).challenge(
                profile_id=payload["profile_id"], installation_id=payload["installation_id"],
                ha_user_id=request["hass_user"].id, user_id=payload["user_id"],
                operation="notification_action")
            return _widget_json({**challenge, "notification_action_authority_v1": True})
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except Exception:
            return _widget_json({"code": "notification_action_unavailable"}, status=403)


# PIN actions still running after their phone hung up (kept until done).
_PIN_ACTION_TASKS: set[asyncio.Task] = set()


def _pin_action_done(task: asyncio.Task) -> None:
    _PIN_ACTION_TASKS.discard(task)
    if not task.cancelled() and isinstance(task.exception(), Exception):
        # Its answer went nowhere; the action record keeps the outcome.
        _LOGGER.debug("RUBISE PIN action finished after the phone hung up: %s",
                      type(task.exception()).__name__)


class MobileNotificationActionView(HomeAssistantView):
    """Run a PIN notification action from the keypad pop-up or a notification reply.

    The phone proves its registration with a signed one-use challenge; the
    alarm PIN authorizes the action. Unlock-authorized (secure) actions keep
    their own signed path and are refused here.
    """

    url = "/api/home_alarm/mobile/notifications/action"
    name = "api:home_alarm:mobile_notification_action"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 4096:
                return _widget_json({"code": "invalid_request"}, status=400)
            payload = vol.Schema({
                **_PIN_ACTION_CONTEXT,
                vol.Optional("refresh_token"): vol.All(str, vol.Length(min=32, max=256)),
                vol.Required("authorization"): {
                    vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
                },
                vol.Required("request_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("idempotency_key"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("action_id"): vol.All(str, vol.Length(min=1, max=80)),
                vol.Required("delivery_id"): vol.All(str, vol.Length(min=1, max=160)),
                vol.Required("pin"): vol.All(str, vol.Match(r"^[0-9]{4,10}$")),
            })(await request.json())
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except Exception:
            return _widget_json({"code": "invalid_request"}, status=400)
        hass = request.app["hass"]
        ha_user_id = request["hass_user"].id
        try:
            _profile_auth(hass).require_notification_action(
                payload.get("refresh_token"), user_id=payload["user_id"],
                authorization=payload["authorization"], profile_id=payload["profile_id"],
                installation_id=payload["installation_id"], ha_user_id=ha_user_id)
        except Exception:
            return _widget_json({"code": "notification_action_unauthorized"}, status=403)
        message = {
            "schema_version": PROTOCOL_VERSION,
            "profile_id": payload["profile_id"],
            "request_id": payload["request_id"],
            "idempotency_key": payload["idempotency_key"],
            "action_id": payload["action_id"],
            "delivery_id": payload["delivery_id"],
        }
        manager = _manager(hass)
        try:
            if manager.prepare_notification_action(message, ha_user_id).get("requires_pin") is not True:
                return _widget_json({"code": "pin_action_required"}, status=403)
            # HA cancels a handler when the phone hangs up. A wrong PIN can
            # take seconds to record, so the action runs as its own task and
            # always finishes instead of being left half-processed.
            action = asyncio.get_running_loop().create_task(manager.async_notification_action(
                {**message, "reply_text": payload["pin"]}, ha_user_id))
            _PIN_ACTION_TASKS.add(action)
            action.add_done_callback(_pin_action_done)
            result = await asyncio.shield(action)
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError) as error:
            return _widget_json({"code": str(getattr(error, "code", "") or "notification_action_failed")[:80]},
                                status=409)
        except Exception:
            _LOGGER.exception("RUBISE PIN notification action failed")
            return _widget_json({"code": "notification_action_failed"}, status=500)


# Receipts that will never be accepted however often the phone retries.
_PERMANENT_RECEIPT_ERRORS = frozenset({
    "receipt_timestamp_out_of_range", "invalid_observed_at", "platform_mismatch",
    "unsupported_receipt_stage", "invalid_action_id", "invalid_action_presentation",
    "receipt_target_mismatch", "idempotency_conflict", "unsupported_schema",
    "receipt_execution_context_conflict",
})


class MobileNotificationSyncView(HomeAssistantView):
    """Bounded direct HA recovery after one cloud wake; requires both logins."""

    url = "/api/home_alarm/mobile/notifications/sync"
    name = "api:home_alarm:mobile_notification_sync"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 32768:
                return _widget_json({"code": "invalid_request"}, status=400)
            payload = await request.json()
            schema = vol.Schema({
                vol.Required("schema_version"): 1,
                vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("installation_id"): vol.All(str, vol.Length(min=1, max=160)),
                vol.Optional("session_token"): vol.All(str, vol.Length(min=32, max=256)),
                vol.Optional("user_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Optional("refresh_token"): vol.All(str, vol.Length(min=32, max=256)),
                vol.Optional("authorization"): {
                    vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
                },
                vol.Required("acknowledgments"): vol.All([{
                    vol.Required("notification_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("delivery_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("notification_revision"): _strict_nonnegative_int,
                    vol.Required("connection_generation"): vol.All(str, vol.Length(min=1, max=160)),
                }], vol.Length(max=8)),
                vol.Optional("acknowledgments_only", default=False): bool,
                vol.Optional("receipts", default=[]): vol.All([{
                    vol.Required("notification_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("delivery_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("stage"): vol.In(RECEIPT_STAGES),
                    vol.Required("observed_at"): vol.All(str, vol.Length(min=1, max=64)),
                    vol.Required("idempotency_key"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Optional("execution_context"): vol.In(("foreground", "background", "unknown")),
                    vol.Optional("action_id"): vol.All(str, vol.Length(min=1, max=80)),
                    vol.Optional("action_presentation"): vol.All(str, vol.Length(min=1, max=64)),
                }], vol.Length(max=32)),
            })(payload)
            hass = request.app["hass"]
            context = {"profile_id": schema["profile_id"], "installation_id": schema["installation_id"],
                       "ha_user_id": request["hass_user"].id}
            legacy = "session_token" in schema and not any(key in schema for key in ("user_id", "refresh_token", "authorization"))
            signed = "session_token" not in schema and all(key in schema for key in ("user_id", "refresh_token", "authorization"))
            if not legacy and not signed:
                return _widget_json({"code": "invalid_request"}, status=400)
            if legacy:
                principal = _profile_auth(hass).require_session(schema["session_token"], **context)
            else:
                principal = _profile_auth(hass).require_notification_sync(schema["refresh_token"],
                    user_id=schema["user_id"], authorization=schema["authorization"], **context)
            from .mobile_delivery_bridge import service_for
            bridge = service_for(_manager(hass))
            await bridge.initialize()
            # Initialization may yield during outbox restoration. Validate current
            # authority afterward, immediately before the synchronous pull.
            if legacy:
                principal = _profile_auth(hass).require_session(schema["session_token"], **context)
            else:
                _profile_auth(hass).recheck_notification_sync(schema["refresh_token"], principal)
            result = bridge.pull(principal.profile_id, principal.device_id, schema["acknowledgments"],
                                 acknowledgments_only=schema["acknowledgments_only"],
                                 notification_only=principal.scope == "notification_sync")
            if schema["receipts"]:
                result["accepted_receipts"] = await self.record_receipts(
                    hass, bridge, principal, schema["receipts"])
            return _widget_json(result)
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except Exception:
            return _widget_json({"code": "notification_sync_unavailable"}, status=403)

    @staticmethod
    async def record_receipts(hass, bridge, principal, receipts) -> list[str]:
        accepted = []
        for receipt in receipts:
            # Only a posted notification closes the delivery, even with receipts
            # off. "Received" is also recorded when the alert was then blocked.
            if receipt["stage"] == "displayed":
                bridge.confirm_receipt(principal.profile_id, principal.device_id,
                                       receipt["notification_id"], receipt["delivery_id"],
                                       displayed_at=_receipt_time(receipt["observed_at"]))
                try:
                    await bridge.forget_missed(principal.profile_id, principal.device_id,
                                               receipt["delivery_id"])
                except Exception:
                    _LOGGER.debug("RUBISE could not remove a received alert from the missed list")
            # One receipt at a time: a receipt that can never be recorded
            # (too old, its history pruned, wrong platform) is reported as
            # done so the phone drops it, instead of failing every sync.
            try:
                recorded = await async_record_mobile_notification_receipt(
                    hass, _storage(hass), _devices(hass),
                    {**receipt, "schema_version": 1, "profile_id": principal.profile_id, "platform": "android"},
                    principal.ha_user_id)
            except MobileProtocolError as error:
                if getattr(error, "code", "") in _PERMANENT_RECEIPT_ERRORS:
                    accepted.append(receipt["idempotency_key"])
                continue
            except Exception:
                # Transient (for example storage): the phone keeps it.
                _LOGGER.warning("RUBISE notification receipt could not be recorded; the phone will retry")
                continue
            if recorded.get("accepted") is True:
                accepted.append(receipt["idempotency_key"])
        return accepted


class MobileNotificationCatchupView(HomeAssistantView):
    """One signed background check-in: read missed alerts, submit receipts.

    It grants no command, settings or interactive authority.
    """

    url = "/api/home_alarm/mobile/notifications/catchup"
    name = "api:home_alarm:mobile_notification_catchup"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 32768:
                return _widget_json({"code": "invalid_request"}, status=400)
            schema = vol.Schema({
                vol.Required("schema_version"): 1,
                vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("installation_id"): vol.All(str, vol.Length(min=1, max=160)),
                # Empty for an alarm panel, which proves only its device.
                vol.Required("user_id"): vol.All(str, vol.Length(max=128)),
                vol.Required("authorization"): {
                    vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
                },
                vol.Exclusive("checkin_token", "authority"): vol.All(str, vol.Length(min=1, max=256)),
                vol.Exclusive("refresh_token", "authority"): vol.All(str, vol.Length(min=1, max=256)),
                vol.Optional("acknowledged", default=[]): vol.All(
                    [vol.All(str, vol.Length(min=1, max=160))], vol.Length(max=24)),
                vol.Optional("interval_seconds"): vol.All(int, vol.Range(min=30, max=3600)),
                # Incident alerts this phone is showing, to learn which have ended.
                vol.Optional("visible_incidents", default=[]): vol.All(
                    [vol.All(str, vol.Length(min=1, max=160))], vol.Length(max=24)),
                # Whether Android still hides the alarm alert this phone could not show.
                vol.Optional("notification_channel_state"): vol.In(("blocked", "ok")),
                # Only this word about the permission. Never a coordinate.
                vol.Optional("location_precision"): vol.In(("precise", "approximate", "unavailable")),
                vol.Optional("receipts", default=[]): vol.All([{
                    vol.Required("notification_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("delivery_id"): vol.All(str, vol.Length(min=1, max=160)),
                    vol.Required("stage"): vol.In(RECEIPT_STAGES),
                    vol.Required("observed_at"): vol.All(str, vol.Length(min=1, max=64)),
                    vol.Required("idempotency_key"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Optional("execution_context"): vol.In(("foreground", "background", "unknown")),
                    vol.Optional("action_id"): vol.All(str, vol.Length(min=1, max=80)),
                    vol.Optional("action_presentation"): vol.All(str, vol.Length(min=1, max=64)),
                }], vol.Length(max=32)),
            })(await request.json())
            hass = request.app["hass"]
            authority = _profile_auth(hass)
            tokens = {key: schema[key] for key in ("checkin_token", "refresh_token") if key in schema}
            if len(tokens) != (1 if schema["user_id"] else 0):
                return _widget_json({"code": "invalid_request"}, status=400)
            principal, issued = await authority.async_notification_catchup(
                profile_id=schema["profile_id"], installation_id=schema["installation_id"],
                ha_user_id=request["hass_user"].id, user_id=schema["user_id"],
                authorization=schema["authorization"], **tokens)
            from .mobile_delivery_bridge import service_for
            bridge = service_for(_manager(hass))
            await bridge.initialize()
            # Initialization may yield, so authority is checked again before the read.
            current = {"checkin_token": issued["checkin_token"]} if issued else tokens
            authority.recheck_notification_catchup(principal, **current)
            # Alerts this phone reports having shown must not come back as missed.
            shown = [receipt["delivery_id"] for receipt in schema["receipts"]
                     if receipt["stage"] == "displayed"]
            result = await bridge.catch_up(principal.profile_id, principal.device_id,
                                           [*schema["acknowledged"], *shown],
                                           interval_seconds=schema.get("interval_seconds"),
                                           visible_incidents=schema["visible_incidents"],
                                           channel_state=schema.get("notification_channel_state"),
                                           location_precision=schema.get("location_precision"))
            if issued:
                result.update(issued)
            if schema["receipts"] and "retry_after" not in result:
                result["accepted_receipts"] = await MobileNotificationSyncView.record_receipts(
                    hass, bridge, principal, schema["receipts"])
            # The next check-in needs no extra round trip while this stays valid.
            result["next_challenge"] = {**authority.challenge(
                profile_id=principal.profile_id, installation_id=principal.installation_id,
                ha_user_id=principal.ha_user_id, user_id=principal.user_id,
                operation="notification_catchup"), "notification_reconcile_v1": True,
                "notification_channel_health_v1": True, "location_precision_v1": True}
            result["schema_version"] = 1
            return _widget_json(result, status=429 if "retry_after" in result else 200)
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except Exception as error:
            # Only this code tells the phone to discard its check-in authority.
            # An outage or a used challenge must never cost it that.
            code = ("checkin_authority_invalid" if getattr(error, "code", "") == "profile_session_invalid"
                    else "notification_catchup_unavailable")
            return _widget_json({"code": code}, status=403)


class MobileWidgetStatusView(HomeAssistantView):
    """Verify that a native widget can reach its registered HTTPS authority."""

    url = "/api/home_alarm/mobile/widget/status"
    name = "api:home_alarm:mobile_widget_status"
    requires_auth = False
    methods = ["POST"]

    async def post(self, request):
        payload: dict = {}
        try:
            manager = _manager(request.app["hass"])
        except MobileProtocolError as error:
            return _widget_error(error)
        try:
            payload = await _widget_request_payload(request)
            result = manager.widget_status(payload)
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
            projection = manager.widget_rejection_projection(
                payload,
                str(getattr(error, "code", "widget_request_failed"))[:80],
            )
            return _widget_error(error, projection=projection)
        except Exception:
            _LOGGER.exception("RUBISE public widget status failed")
            return _widget_json(
                {"success": False, "code": "widget_request_failed"}, status=500
            )


class MobileWidgetChallengeView(HomeAssistantView):
    """Issue one short-lived challenge; the lookup handle cannot execute it."""

    url = "/api/home_alarm/mobile/widget/challenge"
    name = "api:home_alarm:mobile_widget_challenge"
    requires_auth = False
    methods = ["POST"]

    async def post(self, request):
        payload: dict = {}
        try:
            manager = _manager(request.app["hass"])
        except MobileProtocolError as error:
            return _widget_error(error)
        try:
            payload = await _widget_request_payload(request)
            result = manager.widget_action_challenge(payload)
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
            projection = manager.widget_rejection_projection(
                payload,
                str(getattr(error, "code", "widget_request_failed"))[:80],
            )
            return _widget_error(error, projection=projection)
        except Exception:
            _LOGGER.exception("RUBISE public widget challenge failed")
            return _widget_json(
                {"success": False, "code": "widget_request_failed"}, status=500
            )


class MobileWidgetActionView(HomeAssistantView):
    """Verify a one-use signature and execute through the mobile alarm pipeline."""

    url = "/api/home_alarm/mobile/widget/action"
    name = "api:home_alarm:mobile_widget_action"
    requires_auth = False
    methods = ["POST"]

    async def post(self, request):
        payload: dict = {}
        try:
            manager = _manager(request.app["hass"])
        except MobileProtocolError as error:
            return _widget_error(error)
        try:
            payload = await _widget_request_payload(request)
            result = await manager.async_widget_action(payload)
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
            projection = manager.widget_rejection_projection(
                payload,
                str(getattr(error, "code", "widget_request_failed"))[:80],
            )
            return _widget_error(error, projection=projection)
        except Exception:
            _LOGGER.exception("RUBISE public widget action failed")
            return _widget_json(
                {"success": False, "code": "widget_request_failed"}, status=500
            )


class MobileDirectCommandView(HomeAssistantView):
    """Accept one pre-authorized, expiring app command over direct HTTPS."""

    url = "/api/home_alarm/mobile/command/submit"
    name = "api:home_alarm:mobile_direct_command"
    requires_auth = False
    methods = ["POST"]

    async def post(self, request):
        from .mobile_reliable_commands import service_for
        try:
            payload = await _widget_request_payload(request)
            result = await service_for(_manager(request.app["hass"])).submit(
                payload, wait_for_outcome=False
            )
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
            return _widget_error(error)
        except Exception:
            _LOGGER.exception("RUBISE direct mobile command failed")
            return _widget_json(
                {"success": False, "code": "direct_command_failed"}, status=500
            )


class MobileDirectCommandReceiptView(HomeAssistantView):
    """Reconcile a command with its device-scoped receipt bearer token."""

    url = "/api/home_alarm/mobile/command/receipt"
    name = "api:home_alarm:mobile_direct_command_receipt"
    requires_auth = False
    methods = ["POST"]

    async def post(self, request):
        from .mobile_reliable_commands import service_for
        try:
            payload = await _widget_request_payload(request)
            result = await service_for(_manager(request.app["hass"])).receipt(payload)
            return _widget_json({"success": True, "result": result})
        except (MobileDeviceError, MobileProtocolError, MobileSecureActionError) as error:
            return _widget_error(error)
        except Exception:
            _LOGGER.exception("RUBISE direct mobile receipt lookup failed")
            return _widget_json(
                {"success": False, "code": "command_receipt_failed"}, status=500
            )


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/device_alert_challenge",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
})
@websocket_api.async_response
async def websocket_device_alert_challenge(hass, connection, msg):
    from .device_sensor_alerts import DeviceAlertError, service_for
    try:
        _check_schema(msg)
        result = service_for(_manager(hass)).challenge(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["request"])
        connection.send_result(msg["id"], result)
    except (DeviceAlertError, MobileDeviceError, MobileProtocolError, ValueError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Device alert challenge failed")
        connection.send_error(msg["id"], "device_alert_request_failed", "Device alert request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/device_alert_request",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_device_alert_request(hass, connection, msg):
    from .device_sensor_alerts import DeviceAlertError, service_for
    try:
        _check_schema(msg)
        result = await service_for(_manager(hass)).execute(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["request"], msg["authorization"])
        connection.send_result(msg["id"], result)
    except (DeviceAlertError, MobileDeviceError, MobileProtocolError, ValueError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Device alert request failed")
        connection.send_error(msg["id"], "device_alert_request_failed", "Device alert request failed")


def _phone_departure(hass):
    from .phone_departure_mobile import service_for
    return service_for(_manager(hass))


def _phone_departure_errors():
    from .phone_departure_mobile import PhoneDepartureError
    from .profile_auth import ProfileAuthError
    return (PhoneDepartureError, ProfileAuthError, MobileDeviceError, MobileProtocolError, ValueError)


class MobileBackgroundDepartureView(HomeAssistantView):
    """Personal, signed Wi-Fi evidence only; never renews a profile session."""

    url = "/api/home_alarm/mobile/phone_departure/background"
    name = "api:home_alarm:mobile_background_departure"
    requires_auth = True
    methods = ["POST"]

    async def post(self, request):
        try:
            if request.content_length is None or request.content_length > 8192:
                return _widget_json({"code": "invalid_request"}, status=400)
            payload = vol.Schema({
                vol.Required("schema_version"): 1,
                vol.Required("profile_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("installation_id"): vol.All(str, vol.Length(min=1, max=160)),
                vol.Required("user_id"): vol.All(str, vol.Length(min=1, max=128)),
                vol.Required("refresh_token"): vol.All(str, vol.Length(min=32, max=256)),
                vol.Required("request"): dict,
                vol.Optional("authorization"): {
                    vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
                    vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
                },
            })(await request.json())
            if payload["request"].get("operation") != "wifi":
                return _widget_json({"code": "invalid_request"}, status=400)
            hass = request.app["hass"]
            context = {key: payload[key] for key in ("profile_id", "installation_id", "user_id")}
            context["ha_user_id"] = request["hass_user"].id

            check_authority = _profile_auth(hass).background_departure_guard(payload["refresh_token"], **context)
            check_authority()
            service = _phone_departure(hass)
            if "authorization" not in payload:
                return _widget_json({**service.challenge(payload["profile_id"], context["ha_user_id"], payload["request"]),
                                     "background_wifi_v1": True})
            result = await service.execute(payload["profile_id"], context["ha_user_id"], payload["request"],
                                           payload["authorization"], authority_check=check_authority)
            return _widget_json(result)
        except vol.Invalid:
            return _widget_json({"code": "invalid_request"}, status=400)
        except _phone_departure_errors():
            return _widget_json({"code": "phone_departure_authority_unavailable"}, status=403)
        except Exception:
            _LOGGER.warning("Background Wi-Fi evidence failed; the phone may retry")
            return _widget_json({"code": "phone_departure_unavailable"}, status=503)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/overview",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_phone_departure_overview(hass, connection, msg):
    try:
        _check_schema(msg)
        service = _phone_departure(hass)
        ha_user_id = _ha_user_id(hass, connection, msg["profile_id"])
        try:
            await service.async_repair_owned_rules(msg["profile_id"], ha_user_id)
        except _phone_departure_errors():
            pass  # The overview below reports the same error.
        except Exception:  # noqa: BLE001 - reading never fails because of a repair
            _LOGGER.warning("Phone departure target repair failed", exc_info=True)
        result = service.overview(msg["profile_id"], ha_user_id, connection)
        connection.send_result(msg["id"], result)
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure overview failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/challenge",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
})
@websocket_api.async_response
async def websocket_phone_departure_challenge(hass, connection, msg):
    try:
        _check_schema(msg)
        result = _phone_departure(hass).challenge(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["request"])
        connection.send_result(msg["id"], result)
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure challenge failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/request",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_phone_departure_request(hass, connection, msg):
    try:
        _check_schema(msg)
        result = await _phone_departure(hass).execute(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]),
            msg["request"], msg["authorization"], connection)
        connection.send_result(msg["id"], result)
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure request failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/elevate",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("method"): vol.In(["own_credential", "admin_pin", "config_lock_password"]),
    vol.Required("credential"): str,
})
@websocket_api.async_response
async def websocket_phone_departure_elevate(hass, connection, msg):
    try:
        _check_schema(msg)
        result = await _phone_departure(hass).elevate(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            method=msg["method"], credential=msg["credential"])
        connection.send_result(msg["id"], result)
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure elevation failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/elevation_end",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_phone_departure_elevation_end(hass, connection, msg):
    try:
        _check_schema(msg)
        result = _phone_departure(hass).end_elevation(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]))
        connection.send_result(msg["id"], result)
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure elevation end failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/phone_departure/test",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("rule_id"): str,
    vol.Required("kind"): vol.In(["readiness", "simulate"]),
})
@websocket_api.async_response
async def websocket_phone_departure_test(hass, connection, msg):
    """Dry runs only: never arms, disarms or changes the alarm."""
    try:
        _check_schema(msg)
        service = _phone_departure(hass)
        record = service._device(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]))
        rule = service._rule(msg["rule_id"])
        # Only the phone that owns the rule, or an elevated administrator,
        # may read its readiness and location diagnostics.
        if rule.get("owner_device_id") != record["device_id"] and not service.elevation(
            msg["profile_id"], record["device_id"], connection
        ):
            from .phone_departure_mobile import PhoneDepartureError
            raise PhoneDepartureError("phone_departure_not_owner")
        manager = service._smart_arm()
        if msg["kind"] == "readiness":
            result = await manager.async_test_location_profile(msg["rule_id"])
        else:
            result = await manager.async_simulate_location_departure(msg["rule_id"])
        connection.send_result(msg["id"], {"schema_version": 1, "result": result})
    except _phone_departure_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("Phone departure test failed")
        connection.send_error(msg["id"], "phone_departure_request_failed", "Phone departure request failed")


def _recipes(hass):
    from .recipes_mobile import service_for
    return service_for(_manager(hass))


def _recipes_errors():
    from .mobile_admin_access import AdminAccessError
    from .recipes_mobile import RecipesMobileError
    return _phone_departure_errors() + (RecipesMobileError, AdminAccessError)


async def _recipes_call(connection, msg, work, failure: str) -> None:
    try:
        _check_schema(msg)
        connection.send_result(msg["id"], await work())
    except _recipes_errors() as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("%s failed", failure)
        connection.send_error(msg["id"], "recipes_request_failed", "Recipes request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/recipes/overview",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_recipes_overview(hass, connection, msg):
    async def work():
        return _recipes(hass).overview(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _recipes_call(connection, msg, work, "Recipes overview")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/recipes/challenge",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
})
@websocket_api.async_response
async def websocket_recipes_challenge(hass, connection, msg):
    async def work():
        return _recipes(hass).challenge(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["request"])
    await _recipes_call(connection, msg, work, "Recipes challenge")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/recipes/request",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("request"): dict,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_recipes_request(hass, connection, msg):
    async def work():
        return await _recipes(hass).execute(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]),
            msg["request"], msg["authorization"], connection)
    await _recipes_call(connection, msg, work, "Recipes request")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/recipes/approve",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("schedule_id"): str,
    vol.Required("expected_revision"): int,
    vol.Required("credential"): str,
})
@websocket_api.async_response
async def websocket_recipes_approve(hass, connection, msg):
    async def work():
        return await _recipes(hass).approve(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            schedule_id=msg["schedule_id"], expected_revision=msg["expected_revision"],
            pin=msg["credential"])
    await _recipes_call(connection, msg, work, "Recipes approval")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/recipes/test",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("collection"): str,
    vol.Required("recipe_id"): str,
    vol.Optional("phase", default="start"): vol.In(["start", "end"]),
    vol.Optional("confirm_live", default=False): bool,
})
@websocket_api.async_response
async def websocket_recipes_test(hass, connection, msg):
    """A preview unless ``confirm_live``; a live test runs the real actions."""
    async def work():
        return await _recipes(hass).test(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            collection=msg["collection"], record_id=msg["recipe_id"], phase=msg["phase"],
            confirm_live=msg["confirm_live"])
    await _recipes_call(connection, msg, work, "Recipes test")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/admin_access/status",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_admin_access_status(hass, connection, msg):
    async def work():
        return _recipes(hass).elevation_status(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _recipes_call(connection, msg, work, "Admin access status")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/admin_access/elevate",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("method"): vol.In(["own_credential", "admin_pin", "config_lock_password"]),
    vol.Required("credential"): str,
})
@websocket_api.async_response
async def websocket_admin_access_elevate(hass, connection, msg):
    async def work():
        return await _recipes(hass).elevate(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            method=msg["method"], credential=msg["credential"])
    await _recipes_call(connection, msg, work, "Admin access")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/admin_access/end",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_admin_access_end(hass, connection, msg):
    async def work():
        return _recipes(hass).end_elevation(msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]))
    await _recipes_call(connection, msg, work, "Admin access end")


def _absence(hass):
    from .mobile_absence import service_for
    return service_for(_manager(hass))


async def _absence_call(connection, msg, work, failure: str) -> None:
    from .mobile_absence import MobileAbsenceError

    try:
        _check_schema(msg)
        connection.send_result(msg["id"], await work())
    except _recipes_errors() + (MobileAbsenceError,) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("%s failed", failure)
        connection.send_error(msg["id"], "absence_request_failed", "Absence request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/absence/status",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_absence_status(hass, connection, msg):
    async def work():
        return _absence(hass).status(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _absence_call(connection, msg, work, "Absence status")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/absence/set",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("user_id"): str,
    vol.Optional("until"): vol.Any(None, str),
    vol.Optional("end"): bool,
})
@websocket_api.async_response
async def websocket_absence_set(hass, connection, msg):
    """Needs admin access proven with an admin PIN, also for one's own absence."""
    async def work():
        return await _absence(hass).set(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            user_id=msg["user_id"], until=msg.get("until"), end=msg.get("end"))
    await _absence_call(connection, msg, work, "Absence change")


def _panel_access(hass):
    from .mobile_panel_access import service_for
    return service_for(_manager(hass))


async def _panel_access_call(connection, msg, work, failure: str) -> None:
    from .mobile_panel_access import PanelAccessError

    try:
        _check_schema(msg)
        connection.send_result(msg["id"], await work())
    except _phone_departure_errors() + (PanelAccessError,) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("%s failed", failure)
        connection.send_error(msg["id"], "panel_access_failed", "RUBISE panel access failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_access/status",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_panel_access_status(hass, connection, msg):
    async def work():
        return _panel_access(hass).status(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _panel_access_call(connection, msg, work, "Panel access status")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_access/challenge",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_panel_access_challenge(hass, connection, msg):
    async def work():
        return _panel_access(hass).challenge(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _panel_access_call(connection, msg, work, "Panel access challenge")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_access/open",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("panel"): vol.In(["config", "history"]),
    vol.Optional("proof"): vol.Any(
        {
            vol.Required("method"): "device_unlock",
            vol.Required("challenge_id"): vol.All(str, vol.Length(max=128)),
            vol.Required("signature"): vol.All(str, vol.Length(max=1024)),
        },
        {
            vol.Required("method"): "admin_pin",
            vol.Required("pin"): vol.All(str, vol.Length(max=128)),
        },
    ),
})
@websocket_api.async_response
async def websocket_panel_access_open(hass, connection, msg):
    async def work():
        return await _panel_access(hass).open(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            panel=msg["panel"], proof=msg.get("proof"))
    await _panel_access_call(connection, msg, work, "Panel access")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_access/close",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
})
@websocket_api.async_response
async def websocket_panel_access_close(hass, connection, msg):
    async def work():
        return _panel_access(hass).close(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _panel_access_call(connection, msg, work, "Panel access close")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/panel_access/renew",
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
    vol.Required("panel"): vol.In(["config", "history"]),
    vol.Optional("proof"): vol.Any(
        {
            vol.Required("method"): "device_unlock",
            vol.Required("challenge_id"): vol.All(str, vol.Length(min=1, max=128)),
            vol.Required("signature"): vol.All(str, vol.Length(min=1, max=1024)),
        },
        {
            vol.Required("method"): "admin_pin",
            vol.Required("pin"): vol.All(str, vol.Length(min=1, max=128)),
        },
    ),
})
@websocket_api.async_response
async def websocket_panel_access_renew(hass, connection, msg):
    async def work():
        return await _panel_access(hass).renew(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            panel=msg["panel"], proof=msg.get("proof"))
    await _panel_access_call(connection, msg, work, "Panel access renewal")


def _reader_service(hass):
    from .mobile_credential_readers import service_for
    return service_for(_manager(hass))


_READER_BASE = {
    vol.Required("schema_version"): vol.Coerce(int),
    vol.Required("profile_id"): str,
}


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/reader_catalog",
    **_READER_BASE,
})
@websocket_api.async_response
async def websocket_mobile_reader_catalog(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = _reader_service(hass).catalog(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"])
        )
        can_administer = bool(getattr(getattr(connection, "user", None), "is_admin", False))
        result["can_administer"] = can_administer
        if can_administer:
            users = _storage(hass).data.get("users", [])
            if isinstance(users, dict):
                users = users.values()
            result["issuance_users"] = [
                {"user_id": row.get("id"), "name": row.get("name")}
                for row in users
                if isinstance(row, dict) and row.get("enabled", True) and row.get("id")
            ][:100]
            result["available_external_readers"] = _reader_service(
                hass
            ).external_reader_catalog(
                msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"])
            )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile reader catalog failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/reader_capabilities_report",
    **_READER_BASE,
    vol.Required("report"): dict,
})
@websocket_api.async_response
async def websocket_mobile_reader_capabilities_report(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = await _reader_service(hass).report_capabilities(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            msg["report"],
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile reader capability report failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/external_reader_link",
    **_READER_BASE,
    vol.Required("reader_id"): str,
    vol.Required("linked"): bool,
})
@websocket_api.async_response
async def websocket_mobile_external_reader_link(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        _require_admin(connection)
        result = await _reader_service(hass).set_external_reader_link(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            reader_id=msg["reader_id"],
            linked=msg["linked"],
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE external reader link failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/reader_session_open",
    **_READER_BASE,
    vol.Required("reader_id"): str,
    vol.Required("purpose"): str,
})
@websocket_api.async_response
async def websocket_mobile_reader_session_open(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = _reader_service(hass).open_session(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            reader_id=msg["reader_id"],
            purpose=msg["purpose"],
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile reader session open failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/reader_session_close",
    **_READER_BASE,
    vol.Required("reader_session_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_reader_session_close(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = _reader_service(hass).close_session(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            msg["reader_session_id"],
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile reader session close failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_presentation_challenge",
    **_READER_BASE,
    vol.Required("reader_session_id"): str,
    vol.Required("presentation_id"): str,
    vol.Required("credential_format"): str,
    vol.Required("evidence_digest"): str,
    vol.Optional("requested_action"): str,
    vol.Optional("pending_action_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_credential_presentation_challenge(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = _reader_service(hass).presentation_challenge(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            session_id=msg["reader_session_id"],
            presentation_id=msg["presentation_id"],
            credential_format=msg["credential_format"],
            evidence_digest=msg["evidence_digest"],
            requested_action=msg.get("requested_action"),
            pending_action_id=msg.get("pending_action_id"),
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile credential challenge failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_present",
    **_READER_BASE,
    vol.Required("reader_session_id"): str,
    vol.Required("presentation_id"): str,
    vol.Required("credential_format"): str,
    vol.Required("credential_value"): str,
    vol.Required("challenge_id"): str,
    vol.Required("signature"): str,
    vol.Optional("requested_action"): str,
    vol.Optional("pending_action_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_credential_present(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        result = await _reader_service(hass).present(
            msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]),
            session_id=msg["reader_session_id"],
            presentation_id=msg["presentation_id"],
            credential_format=msg["credential_format"],
            credential_value=msg["credential_value"],
            challenge_id=msg["challenge_id"],
            signature=msg["signature"],
            requested_action=msg.get("requested_action"),
            pending_action_id=msg.get("pending_action_id"),
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile credential presentation failed")
        connection.send_error(msg["id"], "reader_request_failed", "Reader request failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_issue_material",
    **_READER_BASE,
    vol.Required("user_id"): str,
    vol.Required("label"): str,
    vol.Optional("allowed_actions"): [str],
    vol.Optional("state_aware_arm_action"): str,
    vol.Optional("request_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_credential_issue_material(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        _require_admin(connection)
        service = _reader_service(hass)
        # Issuing is an Alarm Panel tool, as in the app.
        service.require_panel(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"])
        )
        result = await service.issue_opaque_credential(
            user_id=msg["user_id"],
            label=msg["label"],
            allowed_actions=msg.get("allowed_actions"),
            state_aware_arm_action=msg.get("state_aware_arm_action", "arm_away"),
            actor=_raw_ha_user_id(connection),
            request_id=msg.get("request_id"),
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError, KeyError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile credential issuance failed")
        connection.send_error(msg["id"], "credential_issue_failed", "Credential issue failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_issue_confirm",
    **_READER_BASE,
    vol.Required("issuance_id"): str,
    vol.Required("credential_value"): str,
})
@websocket_api.async_response
async def websocket_mobile_credential_issue_confirm(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        _require_admin(connection)
        service = _reader_service(hass)
        service.require_panel(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"])
        )
        result = await service.confirm_opaque_credential(
            issuance_id=msg["issuance_id"],
            credential_value=msg["credential_value"],
            actor=_raw_ha_user_id(connection),
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError, KeyError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile credential confirmation failed")
        connection.send_error(msg["id"], "credential_issue_failed", "Credential issue failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_issue_cancel",
    **_READER_BASE,
    vol.Required("issuance_id"): str,
})
@websocket_api.async_response
async def websocket_mobile_credential_issue_cancel(hass, connection, msg):
    from .mobile_credential_readers import MobileCredentialReaderError
    try:
        _check_schema(msg)
        _require_admin(connection)
        _ha_user_id(hass, connection, msg["profile_id"])
        result = await _reader_service(hass).cancel_opaque_credential(
            issuance_id=msg["issuance_id"], actor=_raw_ha_user_id(connection)
        )
        connection.send_result(msg["id"], result)
    except (MobileCredentialReaderError, MobileDeviceError, MobileProtocolError, ValueError, KeyError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile credential cancellation failed")
        connection.send_error(msg["id"], "credential_issue_failed", "Credential issue failed")


def _registration_service(hass):
    from .mobile_credential_registration import service_for
    return service_for(_manager(hass))


async def _registration_call(connection, msg, work, failure: str) -> None:
    from .mobile_credential_readers import MobileCredentialReaderError
    from .mobile_credential_registration import CredentialRegistrationError
    try:
        _check_schema(msg)
        connection.send_result(msg["id"], await work())
    except _phone_departure_errors() + (CredentialRegistrationError, MobileCredentialReaderError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("%s failed", failure)
        connection.send_error(msg["id"], "credential_registration_failed", "Credential registration failed")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_registration/options",
    **_READER_BASE,
})
@websocket_api.async_response
async def websocket_mobile_credential_registration_options(hass, connection, msg):
    async def work():
        return _registration_service(hass).options(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection)
    await _registration_call(connection, msg, work, "Credential registration options")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_registration/challenge",
    **_READER_BASE,
    vol.Required("request"): dict,
})
@websocket_api.async_response
async def websocket_mobile_credential_registration_challenge(hass, connection, msg):
    async def work():
        return _registration_service(hass).challenge(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection, msg["request"])
    await _registration_call(connection, msg, work, "Credential registration challenge")


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/credential_registration/request",
    **_READER_BASE,
    vol.Required("request"): dict,
    vol.Required("authorization"): dict,
})
@websocket_api.async_response
async def websocket_mobile_credential_registration_request(hass, connection, msg):
    async def work():
        return await _registration_service(hass).execute(
            msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
            msg["request"], msg["authorization"])
    await _registration_call(connection, msg, work, "Credential registration")


def _approval_service(hass):
    from .mobile_panel_approval import service_for
    return service_for(_manager(hass))


async def _approval_call(hass, connection, msg, operation):
    from .mobile_panel_approval import MobilePanelApprovalError
    try:
        _check_schema(msg)
        profile_id = msg["profile_id"]
        ha_user_id = _ha_user_id(hass, connection, profile_id)
        result = await operation(_approval_service(hass), profile_id, ha_user_id)
        connection.send_result(msg["id"], result)
    except (MobilePanelApprovalError, MobileDeviceError, MobileProtocolError, ValueError, KeyError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE mobile panel approval failed")
        connection.send_error(msg["id"], "panel_approval_failed", "Panel approval failed")


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_create", **_READER_BASE, vol.Required("action"): str, vol.Required("request_id"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_create(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return service.create(profile_id, ha_user_id, action=msg["action"], request_id=msg["request_id"])
    await _approval_call(hass, connection, msg, call)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_resolve", **_READER_BASE, vol.Required("approval_value"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_resolve(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return service.resolve(profile_id, ha_user_id, msg["approval_value"])
    await _approval_call(hass, connection, msg, call)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_challenge", **_READER_BASE, vol.Required("approval_value"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_challenge(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return service.challenge(profile_id, ha_user_id, msg["approval_value"])
    await _approval_call(hass, connection, msg, call)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_approve", **_READER_BASE, vol.Required("approval_value"): str, vol.Required("challenge_id"): str, vol.Required("signature"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_approve(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return await service.approve(
            profile_id, ha_user_id, approval_value=msg["approval_value"],
            challenge_id=msg["challenge_id"], signature=msg["signature"],
        )
    await _approval_call(hass, connection, msg, call)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_status", **_READER_BASE, vol.Required("request_id"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_status(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return service.status(profile_id, ha_user_id, msg["request_id"])
    await _approval_call(hass, connection, msg, call)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/panel_approval_cancel", **_READER_BASE, vol.Required("request_id"): str})
@websocket_api.async_response
async def websocket_mobile_panel_approval_cancel(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return service.cancel(profile_id, ha_user_id, msg["request_id"])
    await _approval_call(hass, connection, msg, call)


async def _tag_call(hass, connection, msg, operation):
    from .mobile_credential_readers import MobileCredentialReaderError
    from .mobile_tags import MobileTagError, service_for
    try:
        _check_schema(msg)
        profile_id = msg["profile_id"]
        ha_user_id = _ha_user_id(hass, connection, profile_id)
        result = await operation(service_for(_manager(hass)), profile_id, ha_user_id)
        connection.send_result(msg["id"], result)
    except (MobileTagError, MobileCredentialReaderError, MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE tag request failed")
        connection.send_error(msg["id"], "tag_request_failed", "Tag request failed")


_TAG_CODE = {
    **_READER_BASE,
    vol.Required("credential_format"): vol.All(str, vol.Length(max=40)),
    vol.Required("credential_value"): vol.All(str, vol.Length(max=2048)),
}


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/tags/resolve",
    **_TAG_CODE,
})
@websocket_api.async_response
async def websocket_mobile_tags_resolve(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        result = service.resolve(
            profile_id, ha_user_id,
            credential_format=msg["credential_format"], value=msg["credential_value"],
        )
        if result["kind"] == "action" and result["reason"]:
            await service.log_refusal(
                profile_id, ha_user_id, result["tag_id"], result["name"], result["reason"])
        return result
    await _tag_call(hass, connection, msg, call)


@websocket_api.websocket_command({
    vol.Required("type"): "home_alarm/mobile/tags/run",
    **_TAG_CODE,
    vol.Required("run_id"): str,
    vol.Optional("authorization"): dict,
    vol.Optional("command_id"): vol.All(str, vol.Length(max=128)),
    vol.Optional("confirmed"): bool,
})
@websocket_api.async_response
async def websocket_mobile_tags_run(hass, connection, msg):
    async def call(service, profile_id, ha_user_id):
        return await service.run(
            profile_id, ha_user_id, run_id=msg["run_id"],
            credential_format=msg["credential_format"], value=msg["credential_value"],
            authorization=msg.get("authorization"),
            command_id=msg.get("command_id"), confirmed=msg.get("confirmed") is True,
        )
    await _tag_call(hass, connection, msg, call)


def _tag_admin_command(name, method, extra=()):
    @websocket_api.websocket_command({
        vol.Required("type"): f"home_alarm/mobile/tags/{name}", **_READER_BASE, **dict(extra),
    })
    @websocket_api.async_response
    async def command(hass, connection, msg):
        async def work():
            return getattr(_recipes(hass), method)(
                msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), connection,
                **{key.schema: msg[key.schema] for key, _ in extra})
        await _recipes_call(connection, msg, work, f"Tag {name}")
    return command


_ONE_TAG = ((vol.Required("tag_id"), vol.All(str, vol.Length(max=128))),)
websocket_mobile_tags_overview = _tag_admin_command("overview", "tags_overview")
websocket_mobile_tags_label = _tag_admin_command("label", "tag_label", _ONE_TAG)
websocket_mobile_tags_preview = _tag_admin_command("preview", "tag_preview", _ONE_TAG)


_INCIDENT_READ = {
    vol.Required("schema_version"): vol.Coerce(int), vol.Required("profile_id"): str,
    vol.Optional("household", default=False): bool,
    vol.Optional("limit", default=50): vol.All(int, vol.Range(min=1, max=100)),
    vol.Optional("cursor", default=0): vol.All(int, vol.Range(min=0, max=100000)),
}


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/incidents", **_INCIDENT_READ})
@websocket_api.async_response
async def websocket_mobile_incidents(hass, connection, msg):
    await _incident_read(hass, connection, msg)


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/incident_detail",
                                 **_INCIDENT_READ, vol.Required("incident_id"): str})
@websocket_api.async_response
async def websocket_mobile_incident_detail(hass, connection, msg):
    await _incident_read(hass, connection, msg)


async def _incident_read(hass, connection, msg):
    try:
        _check_schema(msg)
        from .mobile_incidents import service_for
        result = service_for(_manager(hass)).read(msg["profile_id"],
            _ha_user_id(hass, connection, msg["profile_id"]), connection,
            incident_id=msg.get("incident_id"), household=msg["household"],
            limit=msg["limit"], cursor=msg["cursor"])
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE incident read failed")
        connection.send_error(msg["id"], "mobile_request_failed", "Incident unavailable")


_READINESS_BASE = {vol.Required("schema_version"): vol.Coerce(int),
                   vol.Required("profile_id"): str, vol.Required("run_id"): str}


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/readiness_start",
    **_READINESS_BASE, vol.Required("notifications"): bool})
@websocket_api.async_response
async def websocket_mobile_readiness_start(hass, connection, msg):
    await _readiness_call(hass, connection, msg, "start")


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/readiness_status", **_READINESS_BASE})
@websocket_api.async_response
async def websocket_mobile_readiness_status(hass, connection, msg):
    await _readiness_call(hass, connection, msg, "status")


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/readiness_cancel", **_READINESS_BASE})
@websocket_api.async_response
async def websocket_mobile_readiness_cancel(hass, connection, msg):
    await _readiness_call(hass, connection, msg, "cancel")


@websocket_api.websocket_command({vol.Required("type"): "home_alarm/mobile/readiness_location",
    **_READINESS_BASE, vol.Required("sample_time"): str,
    vol.Required("accuracy"): vol.All(int, vol.Range(min=1, max=100000))})
@websocket_api.async_response
async def websocket_mobile_readiness_location(hass, connection, msg):
    await _readiness_call(hass, connection, msg, "location")


async def _readiness_call(hass, connection, msg, operation):
    try:
        _check_schema(msg)
        from .mobile_readiness import service_for
        service = service_for(_manager(hass))
        args = (msg["profile_id"], _ha_user_id(hass, connection, msg["profile_id"]), msg["run_id"])
        if operation == "start":
            result = await service.start(*args, notifications=msg["notifications"])
        elif operation == "cancel":
            result = await service.cancel(*args)
        elif operation == "location":
            result = await service.location(*args, msg["sample_time"], msg["accuracy"])
        else:
            result = service.status(*args)
        connection.send_result(msg["id"], result)
    except (MobileDeviceError, MobileProtocolError) as error:
        _send_safe_error(connection, msg["id"], error)
    except Exception:
        _LOGGER.exception("RUBISE readiness check failed")
        connection.send_error(msg["id"], "mobile_request_failed", "Check unavailable")


_MOBILE_API_REGISTRATION_VERSION = 31


async def async_register_mobile_api(hass) -> None:
    """Register RUBISE mobile commands, replacing handlers after a code reload."""
    guard = "home_alarm_mobile_websocket_registered"
    if hass.data.get(guard) == _MOBILE_API_REGISTRATION_VERSION:
        return
    for command in (
        websocket_mobile_incidents,
        websocket_mobile_incident_detail,
        websocket_mobile_readiness_start,
        websocket_mobile_readiness_status,
        websocket_mobile_readiness_cancel,
        websocket_mobile_readiness_location,
        websocket_device_setup_read,
        websocket_repair_notification_transport,
        websocket_device_setup_update,
        websocket_profile_discovery,
        websocket_profile_challenge,
        websocket_profile_login,
        websocket_profile_renew,
        websocket_profile_terminal_login,
        websocket_profile_current,
        websocket_profile_update,
        websocket_profile_password,
        websocket_profile_reset_complete,
        websocket_profile_devices,
        websocket_profile_device_manage,
        websocket_profile_logout,
        websocket_device_alert_challenge,
        websocket_device_alert_request,
        websocket_phone_departure_overview,
        websocket_phone_departure_challenge,
        websocket_phone_departure_request,
        websocket_phone_departure_elevate,
        websocket_phone_departure_elevation_end,
        websocket_phone_departure_test,
        websocket_recipes_overview,
        websocket_recipes_challenge,
        websocket_recipes_request,
        websocket_recipes_approve,
        websocket_recipes_test,
        websocket_admin_access_status,
        websocket_admin_access_elevate,
        websocket_admin_access_end,
        websocket_absence_status,
        websocket_absence_set,
        websocket_panel_access_status,
        websocket_panel_access_challenge,
        websocket_panel_access_open,
        websocket_panel_access_close,
        websocket_panel_access_renew,
        websocket_mobile_cameras,
        websocket_mobile_camera_media,
        websocket_mobile_reader_catalog,
        websocket_mobile_reader_capabilities_report,
        websocket_mobile_external_reader_link,
        websocket_mobile_reader_session_open,
        websocket_mobile_reader_session_close,
        websocket_mobile_credential_presentation_challenge,
        websocket_mobile_credential_present,
        websocket_mobile_credential_issue_material,
        websocket_mobile_credential_issue_confirm,
        websocket_mobile_credential_issue_cancel,
        websocket_mobile_credential_registration_options,
        websocket_mobile_credential_registration_challenge,
        websocket_mobile_credential_registration_request,
        websocket_mobile_panel_approval_create,
        websocket_mobile_panel_approval_resolve,
        websocket_mobile_panel_approval_challenge,
        websocket_mobile_panel_approval_approve,
        websocket_mobile_panel_approval_status,
        websocket_mobile_panel_approval_cancel,
        websocket_mobile_tags_resolve,
        websocket_mobile_tags_run,
        websocket_mobile_tags_overview,
        websocket_mobile_tags_label,
        websocket_mobile_tags_preview,
        websocket_register_pending_device,
        websocket_mobile_location_activation,
        websocket_mobile_reenrollment,
        websocket_panel_enroll,
        websocket_mobile_session_start,
        websocket_mobile_role_state,
        websocket_mobile_request_role,
        websocket_mobile_registration_recovery_challenge,
        websocket_mobile_recover_registration,
        websocket_mobile_device_anchor_rebind_challenge,
        websocket_mobile_rebind_registration,
        websocket_admin_device_catalog,
        websocket_register_mobile_key,
        websocket_mobile_trusted_actions,
        websocket_mobile_widget_key_challenge,
        websocket_register_mobile_widget_key,
        websocket_revoke_mobile_widget_key,
        websocket_mobile_key_rotation_challenge,
        websocket_mobile_action_challenge,
        websocket_mobile_negotiate,
        websocket_mobile_bootstrap,
        websocket_mobile_arming_check,
        websocket_mobile_diagnostics,
        websocket_mobile_subscribe,
        websocket_mobile_command,
        websocket_mobile_sos_raise_challenge,
        websocket_mobile_sos_raise,
        websocket_mobile_active_incidents_challenge,
        websocket_mobile_active_incidents_review,
        websocket_mobile_active_incidents_clear,
        websocket_mobile_app_unlock,
        websocket_mobile_panel_silence_verify,
        websocket_mobile_notification_test,
        websocket_mobile_notification_test_status,
        websocket_mobile_location_request_result,
        websocket_mobile_notification_action_prepare,
        websocket_mobile_notification_action,
        websocket_mobile_activity_feed,
        websocket_mobile_notification_feed,
        websocket_mobile_migration_overview,
        websocket_mobile_migration_notification_preview,
        websocket_mobile_migration_notification_confirm,
        websocket_mobile_migration_tracker_preview,
        websocket_mobile_migration_tracker_confirm,
        websocket_mobile_push_status,
        websocket_mobile_widget_status,
        websocket_mobile_unregister_device,
        websocket_mobile_notification_receipt,
        websocket_mobile_notification_channel_ready,
        websocket_mobile_notification_handled,
        websocket_mobile_cloud_delivery,
    ):
        websocket_api.async_register_command(hass, command)
    from .mobile_camera_media import MobileCameraMediaView
    for view in (
        MobileWidgetStatusView,
        MobileNotificationSyncView,
        MobileNotificationChallengeView,
        MobileNotificationCatchupView,
        MobileBackgroundDepartureView,
        MobileNotificationActionChallengeView,
        MobileNotificationActionView,
        MobileWidgetChallengeView,
        MobileWidgetActionView,
        MobileDirectCommandView,
        MobileDirectCommandReceiptView,
        MobileCameraMediaView,
    ):
        hass.http.register_view(finish_requests(view))
    hass.data[guard] = _MOBILE_API_REGISTRATION_VERSION
