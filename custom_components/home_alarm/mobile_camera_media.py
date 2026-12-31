"""Revocable, profile-scoped HLS sessions using Home Assistant's stream output."""

from __future__ import annotations

import asyncio
import logging
import re
import secrets
import time
from collections import deque

from aiohttp import web
from homeassistant.components.http import HomeAssistantView

from .const import DOMAIN
from .mobile_camera import _allowed
from .mobile_protocol import MobileProtocolError

_LOGGER = logging.getLogger(__name__)
MAX_SESSIONS = 16
MAX_SESSIONS_PER_CAMERA = 4
SESSION_LIFETIME_SECONDS = 900
MAX_WEBRTC_MESSAGES = 128


class _SharedStream:
    """The one stream RUBISE keeps for a camera, and the sessions watching it.

    Home Assistant keeps every stream it creates until it stops, so RUBISE reuses
    this one instead of creating another for each viewer.
    """

    def __init__(self):
        self.lock = asyncio.Lock()
        self.stream = None
        self.viewers: set[str] = set()


class MobileCameraMedia:
    def __init__(self, hass):
        self.hass = hass
        self.sessions: dict[str, dict] = {}
        self._shared: dict[str, _SharedStream] = {}
        self._releases: set[asyncio.Task] = set()

    async def _open_shared(self, session_id: str, camera_id: str, source_for) -> object:
        """Start the camera's stream for one more viewer."""
        shared = self._shared.setdefault(camera_id, _SharedStream())
        # Counted before the lock: a release that is already waiting must see
        # this viewer and leave the stream running.
        shared.viewers.add(session_id)
        try:
            async with shared.lock:
                source = await source_for()
                if session_id not in shared.viewers:
                    # Closed or revoked while the camera was answering.
                    raise MobileProtocolError("camera_session_unavailable")
                if shared.stream is None:
                    from homeassistant.components.camera import DynamicStreamSettings
                    from homeassistant.components.stream import create_stream
                    shared.stream = create_stream(
                        self.hass, source, options={},
                        dynamic_stream_settings=DynamicStreamSettings(),
                        stream_label="rubise_mobile_camera")
                elif not shared.stream.outputs() or (shared.stream.source != source and (
                    shared.viewers == {session_id} or not shared.stream.available
                )):
                    # Home Assistant stops a stream that nobody has watched for
                    # a while, even if its phones still count as viewers. Some
                    # cameras give a new address every time, so a new viewer
                    # must not restart a picture that others are watching.
                    #
                    # Not update_source: in Home Assistant 2026.10 it leaves a
                    # stream that isn't playing in a state where the next stop
                    # never returns. This also waits for a stop under way.
                    await shared.stream.stop()
                    shared.stream.source = source
                shared.stream.add_provider("hls")
                await shared.stream.start()
                return shared.stream
        except BaseException:
            self._release_shared(session_id, camera_id)
            raise

    def _release_shared(self, session_id: str, camera_id: str) -> None:
        """Take one viewer away, and stop the stream after the last one."""
        shared = self._shared.get(camera_id)
        if shared is None or session_id not in shared.viewers:
            return
        shared.viewers.discard(session_id)
        if shared.viewers:
            return
        task = asyncio.get_running_loop().create_task(self._stop_unwatched(shared))
        self._releases.add(task)
        task.add_done_callback(self._releases.discard)

    @staticmethod
    async def _stop_unwatched(shared: _SharedStream) -> None:
        async with shared.lock:
            if shared.stream is None or shared.viewers:
                return
            try:
                await shared.stream.stop()
            except Exception:  # noqa: BLE001 - the next viewer starts it again
                _LOGGER.warning("home_alarm: a camera stream did not stop cleanly", exc_info=True)

    async def async_teardown(self) -> None:
        """End every session before RUBISE is unloaded."""
        for session_id in list(self.sessions):
            self._remove(session_id, notify=True)
        if self._releases:
            await asyncio.wait(tuple(self._releases), timeout=10)

    def _reserve(self, session_id: str, session: dict) -> None:
        session["expires"] = time.monotonic() + SESSION_LIFETIME_SECONDS
        session["expiry_handle"] = asyncio.get_running_loop().call_later(
            SESSION_LIFETIME_SECONDS, self._remove, session_id, True)
        self.sessions[session_id] = session

    def _remove(self, session_id: str, notify: bool = False):
        session = self.sessions.pop(session_id, None)
        if session and (handle := session.get("expiry_handle")) is not None:
            handle.cancel()
        if session and notify and session.get("subscription_key") is not None:
            try:
                from homeassistant.components import websocket_api
                session["connection"].send_message(websocket_api.event_message(
                    session["subscription_key"],
                    {"event_type": "camera_media_revoked", "session_id": session_id},
                ))
            except Exception:
                pass
        if session:
            try:
                current = asyncio.current_task()
            except RuntimeError:
                current = None
            for task in tuple(session.get("requests", ())):
                if task is not current:
                    task.cancel()
        if session and session.get("webrtc_id"):
            try:
                session["camera"].close_webrtc_session(session["webrtc_id"])
            except Exception:
                pass
        if session:
            self._release_shared(session_id, session["camera_id"])

    def _prune(self):
        now = time.monotonic()
        for key, value in list(self.sessions.items()):
            if value["expires"] <= now:
                self._remove(key, notify=True)

    def _require_capacity(self, camera_id: str):
        self._prune()
        if (len(self.sessions) >= MAX_SESSIONS or
                sum(row["camera_id"] == camera_id for row in self.sessions.values()) >= MAX_SESSIONS_PER_CAMERA):
            raise MobileProtocolError("camera_media_busy")

    async def open_webrtc(self, connection, profile_id: str, camera_id: str,
                          offer: str) -> dict:
        entity = self.webrtc_camera(connection, profile_id, camera_id)
        self._require_capacity(camera_id)
        if not 0 < len(offer) <= 65536:
            raise MobileProtocolError("camera_media_busy")
        session_id = secrets.token_urlsafe(24)
        webrtc_id = secrets.token_hex(16)
        messages = deque(maxlen=MAX_WEBRTC_MESSAGES)
        session = {
            "camera_id": camera_id, "profile_id": profile_id,
            "ha_user_id": connection.user.id, "connection": connection,
            "camera": entity,
            "webrtc_id": webrtc_id, "messages": messages,
        }
        self._reserve(session_id, session)

        def send_message(message):
            if session_id not in self.sessions:
                return
            payload = message.as_dict()
            if len(messages) == messages.maxlen:
                # Keep early listening/relay candidates, not just the tail of
                # an interface burst. Answers and errors always take priority.
                if payload.get("type") == "candidate":
                    return
                queued_candidate = next((row for row in reversed(messages)
                                         if row.get("type") == "candidate"), None)
                if queued_candidate is not None:
                    messages.remove(queued_candidate)
            messages.append(payload)

        try:
            await entity.async_handle_async_webrtc_offer(
                offer, webrtc_id, send_message)
            _allowed(self.hass, connection, profile_id, camera_id)
            if session_id not in self.sessions:
                entity.close_webrtc_session(webrtc_id)
                raise MobileProtocolError("camera_session_unavailable")
        except BaseException:
            self._remove(session_id)
            raise
        return {"session_id": session_id, "messages": self.poll(session_id),
                "configuration": entity.async_get_webrtc_client_configuration().to_frontend_dict()}

    def webrtc_camera(self, connection, profile_id: str, camera_id: str):
        from homeassistant.components.camera import Camera, get_camera_from_entity_id
        from homeassistant.components.camera.const import StreamType
        from homeassistant.components.camera.webrtc import CameraWebRTCProvider
        _, camera = _allowed(self.hass, connection, profile_id, camera_id)
        entity_id = camera.get("camera_entity_id")
        if not entity_id:
            raise MobileProtocolError("camera_webrtc_unavailable")
        entity = get_camera_from_entity_id(self.hass, entity_id)
        if StreamType.WEB_RTC not in entity.camera_capabilities.frontend_stream_types:
            raise MobileProtocolError("camera_webrtc_unavailable")
        provider = entity.webrtc_provider
        if provider is not None:
            can_close = type(provider).async_close_session is not CameraWebRTCProvider.async_close_session
        else:
            can_close = type(entity).close_webrtc_session is not Camera.close_webrtc_session
        if not can_close:
            raise MobileProtocolError("camera_webrtc_unavailable")
        return entity

    def poll(self, session_id: str) -> list[dict]:
        session = self.sessions.get(session_id)
        if not session or "messages" not in session:
            raise MobileProtocolError("camera_session_unavailable")
        messages = list(session["messages"])
        session["messages"].clear()
        return messages

    async def candidate(self, session_id: str, candidate: dict):
        from webrtc_models import RTCIceCandidateInit
        session = self.sessions.get(session_id)
        if not session or "webrtc_id" not in session:
            raise MobileProtocolError("camera_session_unavailable")
        if not isinstance(candidate, dict) or len(str(candidate)) > 8192:
            raise MobileProtocolError("camera_candidate_invalid")
        try:
            parsed = RTCIceCandidateInit.from_dict(candidate)
        except (ValueError, TypeError) as exc:
            raise MobileProtocolError("camera_candidate_invalid") from exc
        await session["camera"].async_on_webrtc_candidate(session["webrtc_id"], parsed)

    async def control(self, connection, profile_id: str, session_id: str,
                      direction: str):
        if direction not in {"left", "right", "up", "down", "zoom_in", "zoom_out"}:
            raise MobileProtocolError("camera_control_invalid")
        session = self.sessions.get(session_id)
        if not session or session["profile_id"] != profile_id:
            raise MobileProtocolError("camera_session_unavailable")
        manager, camera = _allowed(self.hass, connection, profile_id, session["camera_id"])
        now = time.monotonic()
        if now - session.get("last_control", 0) < 0.5:
            raise MobileProtocolError("camera_control_busy")
        session["last_control"] = now
        if camera.get("source_kind") == "onvif":
            from .camera_onvif import ptz_step
            profile = next((row for row in camera.get("onvif_profiles", [])
                            if row.get("ptz_continuous")), None)
            entry = self.hass.data.get(DOMAIN, {}).get("config_entry")
            credentials = getattr(entry, "options", {}).get("camera_onvif_credentials", {}).get(session["camera_id"])
            if not camera.get("onvif_ptz_supported") or not profile or not isinstance(credentials, dict):
                raise MobileProtocolError("camera_control_unavailable")
            await ptz_step(self.hass, camera["onvif_endpoint"], credentials,
                           profile["token"], direction)
        else:
            entity_id = camera.get("mobile_controls", {}).get(direction)
            if not entity_id or not camera.get("ha_device_id"):
                raise MobileProtocolError("camera_control_unavailable")
            from homeassistant.helpers import entity_registry as er
            from .camera_manager import control_button_allowed
            entry = er.async_get(self.hass).async_get(entity_id)
            state = self.hass.states.get(entity_id)
            if (entry is None or entry.device_id != camera["ha_device_id"]
                    or entry.disabled_by is not None or not control_button_allowed(direction, entity_id)
                    or state is None or state.state in {"unavailable", "unknown"}):
                raise MobileProtocolError("camera_control_unavailable")
            await asyncio.wait_for(self.hass.services.async_call(
                "button", "press", {"entity_id": entity_id}, blocking=True,
            ), timeout=5)
        _allowed(self.hass, connection, profile_id, session["camera_id"])

    async def open_hls(self, connection, profile_id: str, camera_id: str) -> dict:
        _, camera = _allowed(self.hass, connection, profile_id, camera_id)
        self._require_capacity(camera_id)
        session_id = secrets.token_urlsafe(24)
        self._reserve(session_id, {
            "camera_id": camera_id, "profile_id": profile_id,
            "ha_user_id": connection.user.id, "connection": connection,
        })
        try:
            entity_id = camera.get("camera_entity_id")
            if entity_id:
                from homeassistant.components.camera import get_camera_from_entity_id
                entity = get_camera_from_entity_id(self.hass, entity_id)
                stream = await entity.async_create_stream()
                if stream is None:
                    raise MobileProtocolError("camera_media_unavailable")
                stream.add_provider("hls")
                await stream.start()
            elif camera.get("source_kind") == "onvif":
                from .camera_onvif import stream_uri
                entry = self.hass.data.get(DOMAIN, {}).get("config_entry")
                credentials = getattr(entry, "options", {}).get("camera_onvif_credentials", {}).get(camera_id)
                profiles = camera.get("onvif_profiles", [])
                if not isinstance(credentials, dict) or not profiles:
                    raise MobileProtocolError("camera_media_unavailable")
                stream = await self._open_shared(session_id, camera_id, lambda: stream_uri(
                    self.hass, camera["onvif_endpoint"], credentials, profiles[0]["token"]))
            else:
                raise MobileProtocolError("camera_media_unavailable")
            _allowed(self.hass, connection, profile_id, camera_id)
            if session_id not in self.sessions:
                raise MobileProtocolError("camera_session_unavailable")
        except BaseException:
            self._remove(session_id)
            raise
        self.sessions[session_id].update({"stream": stream, "requests": set()})
        return {"path": f"/api/home_alarm/mobile/camera_media/{session_id}/master_playlist.m3u8",
                "session_id": session_id, "expires_in": SESSION_LIFETIME_SECONDS}

    def close(self, session_id: str, *, profile_id: str | None = None,
              notify: bool = False):
        session = self.sessions.get(session_id)
        if session and (profile_id is None or session["profile_id"] == profile_id):
            self._remove(session_id, notify=notify)

    def revoke_camera(self, camera_id: str):
        for key, session in list(self.sessions.items()):
            if session["camera_id"] == camera_id:
                self._remove(key, notify=True)

    def revoke_profile(self, profile_id: str):
        for key, session in list(self.sessions.items()):
            if session["profile_id"] == profile_id:
                self._remove(key, notify=True)

    def revoke_connection(self, connection):
        for key, session in list(self.sessions.items()):
            if session["connection"] is connection:
                self._remove(key, notify=True)

    def authorized(self, request, session_id: str):
        self._prune()
        session = self.sessions.get(session_id)
        if not session or request["hass_user"].id != session["ha_user_id"]:
            raise web.HTTPForbidden()
        domain = self.hass.data.get(DOMAIN, {})
        manager = domain.get("camera_manager")
        devices = domain.get("mobile_device_manager")
        authority = domain.get("profile_auth")
        if manager is None or devices is None or authority is None or "stream" not in session:
            self.close(session_id, notify=True)
            raise web.HTTPForbidden()
        try:
            principal = authority.require_connection(
                session["connection"], profile_id=session["profile_id"])
            if principal.ha_user_id != session["ha_user_id"]:
                raise ValueError("identity")
            device = devices.require_for_connection(session["profile_id"], session["ha_user_id"])
            if device.get("status") != "active":
                raise ValueError("inactive")
            from .camera_manager import camera_access_allowed, registry_for
            camera = registry_for(manager.storage)["cameras"].get(session["camera_id"])
            user_id = str(device.get("assigned_user_id") or "")
            user = next((row for row in manager.storage.data.get("users", [])
                         if isinstance(row, dict) and row.get("id") == user_id), None)
            enabled = bool(user and user.get("enabled", True)) if user_id else (
                device.get("usage_profile") == "shared_alarm_interface")
            if not isinstance(camera, dict) or not camera_access_allowed(
                camera, user_id=user_id, profile_id=session["profile_id"],
                is_admin=bool(user and user.get("role") == "admin"), user_enabled=enabled,
            ):
                raise ValueError("access")
        except Exception:
            self.close(session_id, notify=True)
            raise web.HTTPForbidden() from None
        return session


def service_for(hass) -> MobileCameraMedia:
    domain = hass.data.setdefault(DOMAIN, {})
    service = domain.get("mobile_camera_media")
    if service is None:
        service = MobileCameraMedia(hass)
        domain["mobile_camera_media"] = service
    return service


class MobileCameraMediaView(HomeAssistantView):
    url = r"/api/home_alarm/mobile/camera_media/{session_id:[A-Za-z0-9_-]+}/{resource:.*}"
    name = "api:home_alarm:mobile_camera_media"
    requires_auth = True
    methods = ["GET"]

    async def get(self, request, session_id: str, resource: str):
        from homeassistant.components.http import KEY_HASS
        media = service_for(request.app[KEY_HASS])
        session = media.authorized(request, session_id)
        from homeassistant.components.stream.hls import (
            HlsInitView, HlsMasterPlaylistView, HlsPartView,
            HlsPlaylistView, HlsSegmentView,
        )
        stream = session["stream"]
        sequence = ""
        part_num = ""
        if resource == "master_playlist.m3u8":
            view = HlsMasterPlaylistView()
        elif resource == "playlist.m3u8":
            view = HlsPlaylistView()
        elif resource == "init.mp4":
            view = HlsInitView()
        elif match := re.fullmatch(r"segment/([0-9]{1,12})(?:\.([0-9]{1,5}))?\.m4s", resource):
            sequence, part_num = match.group(1), match.group(2) or ""
            view = HlsPartView() if part_num else HlsSegmentView()
        else:
            raise web.HTTPNotFound()
        if resource == "playlist.m3u8" and any(
            key in request.query and not re.fullmatch(r"[0-9]{1,12}", request.query[key])
            for key in ("_HLS_msn", "_HLS_part")
        ):
            raise web.HTTPBadRequest()
        task = asyncio.current_task()
        session.setdefault("requests", set()).add(task)
        try:
            response = await view.handle(request, stream, sequence, part_num)
            media.authorized(request, session_id)
            response.headers["Cache-Control"] = "no-store"
            return response
        finally:
            session["requests"].discard(task)
