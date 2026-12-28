"""Profile-scoped, read-only camera projections for the mobile client."""

from __future__ import annotations

import asyncio
import base64
from datetime import datetime, timedelta, timezone

from .camera_manager import camera_access_allowed, control_button_allowed, registry_for
from .const import DOMAIN
from .mobile_protocol import MobileProtocolError

_CAPTURE_LIMIT = asyncio.Semaphore(2)


def _context(hass, connection, profile_id: str):
    domain = hass.data.get(DOMAIN, {})
    authority = domain.get("profile_auth")
    manager = domain.get("camera_manager")
    if authority is None or manager is None:
        raise MobileProtocolError("camera_unavailable")
    principal = authority.require_connection(connection, profile_id=profile_id)
    user_id = principal.user_id
    user = next((item for item in manager.storage.data.get("users", [])
                 if isinstance(item, dict) and item.get("id") == user_id), None)
    enabled = bool(user and user.get("enabled", True)) if user_id else principal.scope == "shared_terminal"
    return manager, user_id, bool(user and user.get("role") == "admin"), enabled


def _allowed(hass, connection, profile_id: str, camera_id: str):
    manager, user_id, admin, enabled = _context(hass, connection, profile_id)
    camera = registry_for(manager.storage)["cameras"].get(camera_id)
    if not isinstance(camera, dict) or not camera_access_allowed(
        camera, user_id=user_id, profile_id=profile_id, is_admin=admin,
        user_enabled=enabled,
    ):
        raise MobileProtocolError("camera_access_denied")
    return manager, camera


def list_cameras(hass, connection, profile_id: str) -> dict:
    manager, user_id, admin, enabled = _context(hass, connection, profile_id)
    runtime = {row["camera_id"]: row for row in manager.public_state()["cameras"]}
    cameras = []
    for camera in registry_for(manager.storage)["cameras"].values():
        if not camera_access_allowed(camera, user_id=user_id, profile_id=profile_id,
                                     is_admin=admin, user_enabled=enabled):
            continue
        status = runtime.get(camera["camera_id"], {})
        stream_types = []
        if camera.get("camera_entity_id"):
            try:
                from homeassistant.components.camera import get_camera_from_entity_id
                from homeassistant.components.camera.const import StreamType
                entity = get_camera_from_entity_id(hass, camera["camera_entity_id"])
                capabilities = entity.camera_capabilities.frontend_stream_types
                if StreamType.WEB_RTC in capabilities:
                    from .mobile_camera_media import service_for
                    try:
                        service_for(hass).webrtc_camera(connection, profile_id, camera["camera_id"])
                        stream_types.append("webrtc")
                    except MobileProtocolError:
                        pass
                if StreamType.HLS in capabilities:
                    stream_types.append("hls")
            except Exception:
                pass
        elif camera.get("source_kind") == "onvif":
            stream_types.append("hls")
        controls = []
        if camera.get("source_kind") == "onvif" and camera.get("onvif_ptz_supported"):
            if any(row.get("ptz_continuous") for row in camera.get("onvif_profiles", [])):
                controls = ["left", "right", "up", "down", "zoom_in", "zoom_out"]
        elif camera.get("mobile_controls") and camera.get("ha_device_id"):
            from homeassistant.helpers import entity_registry as er
            entries = er.async_get(hass)
            controls = [direction for direction, entity_id in camera["mobile_controls"].items()
                        if control_button_allowed(direction, entity_id)
                        and (entry := entries.async_get(entity_id)) is not None
                        and entry.device_id == camera["ha_device_id"] and entry.disabled_by is None
                        and (state := hass.states.get(entity_id)) is not None
                        and state.state not in {"unavailable", "unknown"}]
        cameras.append({
            "camera_id": camera["camera_id"], "name": camera["name"],
            "connected": bool(status.get("onvif_status", {}).get("connected"))
            if camera.get("source_kind") == "onvif" else bool(status.get("media_available")),
            "stream_types": stream_types,
            "controls": controls,
            "channels": [{"channel_id": row["channel_id"], "name": row.get("name", ""),
                          "available": row.get("available", False),
                          "last_seen": row.get("last_detected"),
                          "detection_type": row.get("detection_type")}
                         for row in status.get("channels", {}).values()],
        })
    return {"cameras": cameras}


def camera_timeline(hass, connection, profile_id: str, camera_id: str) -> dict:
    manager, camera = _allowed(hass, connection, profile_id, camera_id)
    channel_ids = set(camera.get("channels", {}))
    cutoff = datetime.now(timezone.utc) - timedelta(days=31)
    events = []
    for day, rows in manager.storage.data.get("activity_log", {}).items():
        if str(day) < cutoff.date().isoformat() or not isinstance(rows, list):
            continue
        for row in rows:
            if (isinstance(row, dict) and row.get("camera_id") == camera_id
                    and row.get("camera_channel_id") in channel_ids):
                events.append({key: row.get(key) for key in (
                    "ts", "camera_channel_id", "event", "state", "sensor_name"
                )})
    events.sort(key=lambda row: row["ts"] or "", reverse=True)
    return {"events": events[:100]}


async def camera_snapshot(hass, connection, profile_id: str, camera_id: str) -> dict:
    manager, _ = _allowed(hass, connection, profile_id, camera_id)
    async with _CAPTURE_LIMIT:
        before = manager.stills.public_state(camera_id).get("preview", {}).get("captured_at")
        if not manager.stills.request(camera_id, manual=True):
            raise MobileProtocolError("camera_capture_busy")
        for _ in range(40):
            await asyncio.sleep(0.25)
            manager, _ = _allowed(hass, connection, profile_id, camera_id)
            state = manager.stills.public_state(camera_id)
            preview = state.get("preview", {})
            if preview.get("captured_at") and preview.get("captured_at") != before:
                image = await manager.stills.get_image(camera_id, "latest")
                _allowed(hass, connection, profile_id, camera_id)
                if image:
                    return {"mime_type": "image/jpeg", "image_base64": base64.b64encode(image).decode("ascii")}
            if state.get("capture_error") and not state.get("capture_busy"):
                break
        raise MobileProtocolError("camera_capture_unavailable")
