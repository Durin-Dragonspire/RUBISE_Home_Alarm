from __future__ import annotations

import asyncio
import ast
import importlib.util
import sys
import types
import unittest
from collections import deque
from pathlib import Path
from unittest.mock import Mock, patch

from aiohttp import web
from aiohttp.test_utils import make_mocked_request


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_mobile_camera_media_test_package"


class MediaSessionTests(unittest.TestCase):
    def setUp(self):
        package = types.ModuleType(PACKAGE)
        package.__path__ = [str(ROOT)]
        camera = {"camera_id": "camera_1", "lifecycle": "managed"}
        storage = types.SimpleNamespace(data={
            "camera_registry": {"cameras": {"camera_1": camera}},
            "users": [{"id": "alice", "role": "user", "enabled": True}],
        })
        manager = types.SimpleNamespace(storage=storage)
        devices = types.SimpleNamespace(require_for_connection=lambda *_args: {
            "status": "active", "assigned_user_id": "alice",
        })
        camera_module = types.ModuleType(f"{PACKAGE}.camera_manager")
        camera_module.registry_for = lambda value: value.data["camera_registry"]
        camera_module.camera_access_allowed = lambda item, **_kwargs: (
            item.get("lifecycle") == "managed" and
            item.get("mobile_access", {}).get("mode", "all") == "all"
        )
        protocol = types.ModuleType(f"{PACKAGE}.mobile_protocol")
        protocol.MobileProtocolError = type("MobileProtocolError", (Exception,), {})
        mobile_camera = types.ModuleType(f"{PACKAGE}.mobile_camera")
        mobile_camera._allowed = lambda *_args: (manager, camera)
        const = types.ModuleType(f"{PACKAGE}.const")
        const.DOMAIN = "home_alarm"
        ha = types.ModuleType("homeassistant")
        components = types.ModuleType("homeassistant.components")
        http = types.ModuleType("homeassistant.components.http")
        http.HomeAssistantView = type("HomeAssistantView", (), {})
        self.hass_key = http.KEY_HASS = web.AppKey("hass")
        modules = {
            PACKAGE: package,
            f"{PACKAGE}.camera_manager": camera_module,
            f"{PACKAGE}.mobile_protocol": protocol,
            f"{PACKAGE}.mobile_camera": mobile_camera,
            f"{PACKAGE}.const": const,
            "homeassistant": ha,
            "homeassistant.components": components,
            "homeassistant.components.http": http,
        }
        self.patcher = patch.dict(sys.modules, modules)
        self.patcher.start()
        spec = importlib.util.spec_from_file_location(
            f"{PACKAGE}.mobile_camera_media", ROOT / "mobile_camera_media.py")
        self.module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = self.module
        spec.loader.exec_module(self.module)
        self.hass = types.SimpleNamespace(data={"home_alarm": {
            "camera_manager": manager, "mobile_device_manager": devices,
            "profile_auth": types.SimpleNamespace(require_connection=lambda *_args, **_kwargs:
                types.SimpleNamespace(ha_user_id="ha_alice")),
        }})
        self.camera = camera
        self.media = self.module.MobileCameraMedia(self.hass)

    def tearDown(self):
        sys.modules.pop(f"{PACKAGE}.mobile_camera_media", None)
        self.patcher.stop()

    def _session(self, session_id="session"):
        self.media.sessions[session_id] = {
            "camera_id": "camera_1", "profile_id": "phone_1",
            "ha_user_id": "ha_alice", "stream": object(),
            "connection": object(),
            "expires": self.module.time.monotonic() + 60,
        }

    def test_hls_session_denied_after_policy_revocation(self):
        self._session()
        request = {"hass_user": types.SimpleNamespace(id="ha_alice")}
        self.assertIs(self.media.authorized(request, "session"), self.media.sessions["session"])
        self.camera["mobile_access"] = {"mode": "restricted", "allow": [], "deny": []}
        with self.assertRaises(web.HTTPForbidden):
            self.media.authorized(request, "session")
        self.assertNotIn("session", self.media.sessions)

    def test_closed_socket_ends_only_its_own_sessions(self):
        self._session("old")
        self._session("new")
        self.media.revoke_connection(self.media.sessions["old"]["connection"])
        self.assertEqual(["new"], list(self.media.sessions))

    def test_wrong_ha_identity_cannot_use_session(self):
        self._session()
        with self.assertRaises(web.HTTPForbidden):
            self.media.authorized({"hass_user": types.SimpleNamespace(id="ha_other")}, "session")

    def test_camera_revocation_closes_webrtc_session(self):
        closed = []
        self._session()
        self.media.sessions["session"].update({
            "camera": types.SimpleNamespace(close_webrtc_session=closed.append),
            "webrtc_id": "rtc_1",
        })
        self.media.revoke_camera("camera_1")
        self.assertEqual(["rtc_1"], closed)
        self.assertNotIn("session", self.media.sessions)

    def test_per_camera_capacity_is_bounded(self):
        for index in range(self.module.MAX_SESSIONS_PER_CAMERA):
            self._session(str(index))
        with self.assertRaises(self.module.MobileProtocolError):
            self.media._require_capacity("camera_1")

    def test_hls_session_denied_when_mobile_login_is_revoked(self):
        self._session()
        self.hass.data["home_alarm"]["profile_auth"].require_connection = (
            lambda *_args, **_kwargs: (_ for _ in ()).throw(ValueError("revoked")))
        with self.assertRaises(web.HTTPForbidden):
            self.media.authorized({"hass_user": types.SimpleNamespace(id="ha_alice")}, "session")
        self.assertNotIn("session", self.media.sessions)

    def test_revocation_cancels_inflight_hls_request(self):
        async def verify():
            self._session()
            waiting = asyncio.Event()
            task = asyncio.create_task(waiting.wait())
            await asyncio.sleep(0)
            self.media.sessions["session"]["requests"] = {task}
            self.media.revoke_camera("camera_1")
            with self.assertRaises(asyncio.CancelledError):
                await task
        asyncio.run(verify())

    def test_revocation_notifies_active_player(self):
        self._session()
        events = []
        self.media.sessions["session"].update({
            "subscription_key": 42,
            "connection": types.SimpleNamespace(send_message=events.append),
        })
        websocket_api = types.ModuleType("homeassistant.components.websocket_api")
        websocket_api.event_message = lambda key, event: {"id": key, "event": event}
        with patch.dict(sys.modules, {"homeassistant.components.websocket_api": websocket_api}):
            self.media.revoke_camera("camera_1")
        self.assertEqual(42, events[0]["id"])
        self.assertEqual("camera_media_revoked", events[0]["event"]["event_type"])

    def test_session_expires_without_any_followup_request(self):
        async def verify():
            closed = []
            with patch.object(self.module, "SESSION_LIFETIME_SECONDS", 0.02):
                self.media._reserve("session", {
                    "camera_id": "camera_1", "profile_id": "phone_1",
                    "ha_user_id": "ha_alice",
                    "camera": types.SimpleNamespace(close_webrtc_session=closed.append),
                    "webrtc_id": "rtc_1",
                })
                await asyncio.sleep(0.05)
            self.assertNotIn("session", self.media.sessions)
            self.assertEqual(["rtc_1"], closed)
        asyncio.run(verify())

    def test_pending_hls_open_reserves_capacity(self):
        async def verify():
            waiting = asyncio.Event()
            entered = asyncio.Event()
            count = 0
            limit = self.module.MAX_SESSIONS_PER_CAMERA
            class Stream:
                def add_provider(self, _name):
                    return None
                async def start(self):
                    return None
            class Entity:
                async def async_create_stream(self):
                    nonlocal count
                    count += 1
                    if count == limit:
                        entered.set()
                    await waiting.wait()
                    return Stream()
            entity = Entity()
            self.camera["camera_entity_id"] = "camera.test"
            camera_module = types.ModuleType("homeassistant.components.camera")
            camera_module.get_camera_from_entity_id = lambda *_args: entity
            connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
            with patch.dict(sys.modules, {"homeassistant.components.camera": camera_module}):
                tasks = [asyncio.create_task(self.media.open_hls(
                    connection, "phone_1", "camera_1"))
                    for _ in range(limit)]
                await asyncio.wait_for(entered.wait(), timeout=1)
                with self.assertRaises(self.module.MobileProtocolError):
                    await self.media.open_hls(connection, "phone_1", "camera_1")
                waiting.set()
                results = await asyncio.gather(*tasks)
                self.assertEqual(limit, len(results))
        asyncio.run(verify())

    def _onvif(self, uris=None, start_gate=None):
        """An ONVIF camera and Home Assistant's stream integration, as fakes.

        ``registered`` stands for the list Home Assistant keeps for itself.
        There is no ``update_source``: in Home Assistant 2026.10 it leaves a
        stream that isn't playing in a state where the next stop never returns.
        """
        registered = []

        class Stream:
            def __init__(self, source):
                self.source, self.available = source, True
                self.providers, self.running, self.stops, self.played = set(), False, 0, []

            def outputs(self):
                return dict.fromkeys(self.providers)

            def add_provider(self, name):
                self.providers.add(name)

            async def start(self):
                if start_gate is not None:
                    await start_gate.wait()
                if not self.running:
                    self.running, self.available = True, True
                    self.played.append(self.source)

            async def stop(self):
                """Also what Home Assistant calls when nobody has watched for a while."""
                self.providers.clear()
                await asyncio.sleep(0.01)
                if self.running:
                    self.running, self.stops = False, self.stops + 1

        def create_stream(_hass, source, **_kwargs):
            stream = Stream(source)
            registered.append(stream)
            return stream

        async def stream_uri(_hass, _endpoint, credentials, _token):
            await asyncio.sleep(0)
            return next(uris) if uris else f"rtsp://{credentials['password']}@camera"

        self.camera.update({
            "source_kind": "onvif", "onvif_endpoint": {}, "onvif_profiles": [{"token": "main"}],
        })
        self.options = {"camera_onvif_credentials": {"camera_1": {"username": "u", "password": "one"}}}
        self.hass.data["home_alarm"]["config_entry"] = types.SimpleNamespace(options=self.options)
        self.hass.data["stream"] = types.MappingProxyType({"streams": registered})
        camera_module = types.ModuleType("homeassistant.components.camera")
        camera_module.DynamicStreamSettings = object
        stream_module = types.ModuleType("homeassistant.components.stream")
        stream_module.create_stream = create_stream
        onvif_module = types.ModuleType(f"{PACKAGE}.camera_onvif")
        onvif_module.stream_uri = stream_uri
        patcher = patch.dict(sys.modules, {
            "homeassistant.components.camera": camera_module,
            "homeassistant.components.stream": stream_module,
            f"{PACKAGE}.camera_onvif": onvif_module,
        })
        patcher.start()
        self.addCleanup(patcher.stop)
        return registered

    async def _open(self, profile="phone_1"):
        connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
        return (await self.media.open_hls(connection, profile, "camera_1"))["session_id"]

    async def _settle(self):
        while self.media._releases:
            await asyncio.wait(tuple(self.media._releases))

    def test_closing_one_viewer_keeps_the_picture_for_the_other(self):
        async def verify():
            streams = self._onvif()
            first, second = await self._open("phone_1"), await self._open("phone_2")
            self.assertEqual(1, len(streams))
            self.media.close(first)
            await self._settle()
            self.assertNotIn(first, self.media.sessions)
            self.assertEqual((True, {"hls"}, 0), (streams[0].running, streams[0].providers, streams[0].stops))
            self.media.close(second)
            await self._settle()
            self.assertEqual((False, 1), (streams[0].running, streams[0].stops))
        asyncio.run(verify())

    def test_reopening_reuses_the_stream_and_leaves_home_assistants_list_alone(self):
        async def verify():
            streams = self._onvif()
            for _ in range(5):
                self.media.close(await self._open())
                await self._settle()
            self.assertEqual(1, len(streams))
            session = await self._open()
            self.assertTrue(streams[0].running)
            self.media.close(session)
            await self._settle()
            self.assertEqual(1, len(self.hass.data["stream"]["streams"]))
        asyncio.run(verify())

    def test_opening_while_the_last_viewer_closes_keeps_the_new_picture(self):
        async def verify():
            streams = self._onvif()
            first = await self._open("phone_1")
            for delay in (0, 0.005, 0.02):
                self.media.close(first)
                await asyncio.sleep(delay)
                first = await self._open("phone_2")
                await self._settle()
                self.assertTrue(streams[0].running, delay)
                self.assertEqual({"hls"}, streams[0].providers, delay)
        asyncio.run(verify())

    def test_revoking_one_phone_does_not_stop_the_other(self):
        async def verify():
            streams = self._onvif()
            await self._open("phone_1")
            kept = await self._open("phone_2")
            self.media.revoke_profile("phone_1")
            await self._settle()
            self.assertEqual([kept], list(self.media.sessions))
            self.assertTrue(streams[0].running)
        asyncio.run(verify())

    def test_cancelled_or_revoked_opening_leaves_nothing_running(self):
        async def verify():
            gate = asyncio.Event()
            streams = self._onvif(start_gate=gate)
            task = asyncio.create_task(self._open())
            await asyncio.sleep(0.01)
            task.cancel()
            with self.assertRaises(asyncio.CancelledError):
                await task
            await self._settle()
            self.assertEqual(({}, False), (self.media.sessions, streams[0].running))
            task = asyncio.create_task(self._open())
            await asyncio.sleep(0.01)
            self.media.revoke_camera("camera_1")
            gate.set()
            with self.assertRaises(self.module.MobileProtocolError):
                await task
            await self._settle()
            self.assertEqual(({}, False), (self.media.sessions, streams[0].running))
        asyncio.run(verify())

    def test_a_new_password_is_used_without_restarting_other_viewers(self):
        async def verify():
            streams = self._onvif()
            first = await self._open("phone_1")
            self.options["camera_onvif_credentials"]["camera_1"]["password"] = "two"
            second = await self._open("phone_2")
            self.assertEqual(["rtsp://one@camera"], streams[0].played)
            streams[0].available = False  # the camera refused the old password
            third = await self._open("phone_3")
            self.assertEqual(["rtsp://one@camera", "rtsp://two@camera"], streams[0].played)
            self.assertEqual({"hls"}, streams[0].providers)
            for session in (first, second, third):
                self.media.close(session)
            self.options["camera_onvif_credentials"]["camera_1"]["password"] = "three"
            await self._open()
            self.assertEqual("rtsp://three@camera", streams[0].played[-1])
        asyncio.run(verify())

    def test_a_stream_home_assistant_stopped_gets_the_new_address(self):
        """A phone in the background still counts as a viewer for 15 minutes."""
        async def verify():
            streams = self._onvif(uris=(f"rtsp://camera/{number}" for number in range(9)))
            await self._open("phone_1")
            await streams[0].stop()
            await asyncio.gather(self._open("phone_2"), self._open("phone_3"))
            self.assertEqual(["rtsp://camera/0", "rtsp://camera/1"], streams[0].played)
            self.assertTrue(streams[0].running)
        asyncio.run(verify())

    def test_opening_while_home_assistant_is_stopping_the_stream(self):
        async def verify():
            streams = self._onvif(uris=(f"rtsp://camera/{number}" for number in range(9)))
            await self._open("phone_1")
            idle = asyncio.create_task(streams[0].stop())
            await asyncio.sleep(0)
            await self._open("phone_2")
            await idle
            self.assertTrue(streams[0].running)
            self.assertEqual("rtsp://camera/1", streams[0].played[-1])
        asyncio.run(verify())

    def test_unloading_ends_every_session_and_stops_the_stream(self):
        async def verify():
            streams = self._onvif()
            await self._open("phone_1")
            await self._open("phone_2")
            await self.media.async_teardown()
            self.assertEqual({}, self.media.sessions)
            self.assertFalse(streams[0].running)
        asyncio.run(verify())
        source = (ROOT / "__init__.py").read_text(encoding="utf-8")
        self.assertIn('("mobile_camera_media", "async_teardown")', source)

    def _webrtc_entity(self, offer_handler):
        return types.SimpleNamespace(
            async_handle_async_webrtc_offer=offer_handler,
            async_get_webrtc_client_configuration=lambda: types.SimpleNamespace(
                to_frontend_dict=lambda: {"configuration": {"iceServers": []}}),
            close_webrtc_session=lambda _session_id: None,
        )

    def test_webrtc_delayed_answer_is_returned_once_by_poll(self):
        async def verify():
            callbacks = []
            async def offer_handler(_offer, _session_id, send_message):
                callbacks.append(send_message)
            entity = self._webrtc_entity(offer_handler)
            connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
            with patch.object(self.media, "webrtc_camera", return_value=entity):
                result = await self.media.open_webrtc(connection, "phone_1", "camera_1", "offer")
            self.assertEqual([], result["messages"])
            answer = {"type": "answer", "answer": "delayed-sdp"}
            callbacks[0](types.SimpleNamespace(as_dict=lambda: answer))
            self.assertEqual([answer], self.media.poll(result["session_id"]))
            self.assertEqual([], self.media.poll(result["session_id"]))
            self.media.close(result["session_id"])
        asyncio.run(verify())

    def test_webrtc_candidate_burst_cannot_evict_answer_or_error(self):
        async def verify():
            for critical in ({"type": "answer", "answer": "remote-sdp"},
                             {"type": "error", "code": "provider_failed", "message": "failed"}):
                with self.subTest(message_type=critical["type"]):
                    async def offer_handler(_offer, _session_id, send_message):
                        send_message(types.SimpleNamespace(as_dict=lambda: critical))
                        for index in range(300):
                            candidate = {"type": "candidate", "candidate": {"candidate": str(index)}}
                            send_message(types.SimpleNamespace(as_dict=lambda: candidate))
                    entity = self._webrtc_entity(offer_handler)
                    connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
                    with patch.object(self.media, "webrtc_camera", return_value=entity):
                        result = await self.media.open_webrtc(connection, "phone_1", "camera_1", "offer")
                    self.assertIn(critical, result["messages"])
                    self.assertLessEqual(len(result["messages"]), self.module.MAX_WEBRTC_MESSAGES)
                    self.assertIn({"type": "candidate", "candidate": {"candidate": "0"}}, result["messages"])
                    self.media.close(result["session_id"])
        asyncio.run(verify())

    def test_webrtc_interface_burst_preserves_early_listening_candidate(self):
        async def verify():
            listening = {"type": "candidate", "candidate": {
                "candidate": "candidate:listen 1 tcp 100 192.0.2.1 18555 typ host tcptype passive"}}
            answer = {"type": "answer", "answer": "remote-sdp"}
            error = {"type": "error", "code": "provider_failed"}

            async def offer_handler(_offer, _session_id, send_message):
                send_message(types.SimpleNamespace(as_dict=lambda: listening))
                for index in range(300):
                    candidate = {"type": "candidate", "candidate": {
                        "candidate": f"candidate:{index} 1 tcp 1 192.0.2.2 9 typ host tcptype active"}}
                    send_message(types.SimpleNamespace(as_dict=lambda: candidate))
                send_message(types.SimpleNamespace(as_dict=lambda: answer))
                send_message(types.SimpleNamespace(as_dict=lambda: error))

            entity = self._webrtc_entity(offer_handler)
            connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
            with patch.object(self.media, "webrtc_camera", return_value=entity):
                result = await self.media.open_webrtc(connection, "phone_1", "camera_1", "offer")
            self.assertIn(listening, result["messages"])
            self.assertIn(answer, result["messages"])
            self.assertIn(error, result["messages"])
            self.assertEqual(self.module.MAX_WEBRTC_MESSAGES, len(result["messages"]))
            self.assertEqual([], self.media.poll(result["session_id"]))
            self.media.close(result["session_id"])
        asyncio.run(verify())

    def test_cancelled_webrtc_offer_releases_session_and_provider(self):
        async def verify():
            entered = asyncio.Event()
            closed = []
            async def offer_handler(_offer, _session_id, _send_message):
                entered.set()
                await asyncio.Event().wait()
            entity = self._webrtc_entity(offer_handler)
            entity.close_webrtc_session = closed.append
            connection = types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"))
            with patch.object(self.media, "webrtc_camera", return_value=entity):
                task = asyncio.create_task(self.media.open_webrtc(connection, "phone_1", "camera_1", "offer"))
                await asyncio.wait_for(entered.wait(), timeout=1)
                webrtc_id = next(iter(self.media.sessions.values()))["webrtc_id"]
                task.cancel()
                with self.assertRaises(asyncio.CancelledError):
                    await task
            self.assertEqual({}, self.media.sessions)
            self.assertEqual([webrtc_id], closed)
        asyncio.run(verify())

    def _hls_views(self, calls):
        hls = types.ModuleType("homeassistant.components.stream.hls")
        for name in ("HlsMasterPlaylistView", "HlsPlaylistView", "HlsInitView",
                     "HlsSegmentView", "HlsPartView"):
            async def handle(_self, request, stream, sequence, part_num, view_name=name):
                calls.append((view_name, request, stream, sequence, part_num))
                return web.Response(body=b"media", content_type="video/mp4")
            setattr(hls, name, type(name, (), {"handle": handle}))
        return hls

    def _hls_request(self, resource):
        app = web.Application()
        app[self.hass_key] = self.hass
        request = make_mocked_request("GET", "/api/home_alarm/mobile/camera_media/session/" + resource,
                                      app=app)
        request["hass_user"] = types.SimpleNamespace(id="ha_alice")
        self.hass.data["home_alarm"]["mobile_camera_media"] = self.media
        return request

    def test_hls_proxy_uses_ha_app_key_and_routes_all_resource_types(self):
        async def verify():
            self._session()
            routes = {
                "master_playlist.m3u8": ("HlsMasterPlaylistView", "", ""),
                "playlist.m3u8": ("HlsPlaylistView", "", ""),
                "init.mp4": ("HlsInitView", "", ""),
                "segment/42.m4s": ("HlsSegmentView", "42", ""),
                "segment/42.0.m4s": ("HlsPartView", "42", "0"),
            }
            calls = []
            with patch.dict(sys.modules, {"homeassistant.components.stream.hls": self._hls_views(calls)}):
                for resource, expected in routes.items():
                    request = self._hls_request(resource)
                    response = await self.module.MobileCameraMediaView().get(request, "session", resource)
                    self.assertEqual(expected, (calls[-1][0], calls[-1][3], calls[-1][4]))
                    self.assertIs(calls[-1][1], request)
                    self.assertIs(calls[-1][2], self.media.sessions["session"]["stream"])
                    self.assertEqual(b"media", response.body)
                    self.assertEqual("no-store", response.headers["Cache-Control"])
                    self.assertEqual(set(), self.media.sessions["session"]["requests"])
        asyncio.run(verify())

    def test_hls_proxy_preserves_blocking_query_and_rejects_invalid_resources(self):
        async def verify():
            self._session()
            calls = []
            view = self.module.MobileCameraMediaView()
            with patch.dict(sys.modules, {"homeassistant.components.stream.hls": self._hls_views(calls)}):
                request = self._hls_request("playlist.m3u8?_HLS_msn=42&_HLS_part=0")
                await view.get(request, "session", "playlist.m3u8")
                self.assertEqual({"_HLS_msn": "42", "_HLS_part": "0"}, dict(calls[0][1].query))
                for query in ("_HLS_msn=-1", "_HLS_part=abc", "_HLS_msn=", "_HLS_msn=1234567890123"):
                    with self.assertRaises(web.HTTPBadRequest):
                        await view.get(self._hls_request("playlist.m3u8?" + query), "session", "playlist.m3u8")
                for resource in ("../init.mp4", "segment/-1.m4s", "segment/42.-1.m4s", "unknown"):
                    with self.assertRaises(web.HTTPNotFound):
                        await view.get(self._hls_request(resource), "session", resource)
            self.assertEqual(1, len(calls))
        asyncio.run(verify())

    def _media_api_handler(self):
        tree = ast.parse((ROOT / "mobile_api.py").read_text(encoding="utf-8"))
        functions = [node for node in tree.body if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
                     and node.name in {"websocket_mobile_camera_media", "_check_schema", "_send_safe_error"}]
        for node in functions:
            node.decorator_list = []
        namespace = {"__name__": f"{PACKAGE}.mobile_api", "__package__": PACKAGE,
                     "MobileProtocolError": self.module.MobileProtocolError,
                     "PROTOCOL_VERSION": 1, "_LOGGER": Mock()}
        exec(compile(ast.Module(body=functions, type_ignores=[]), str(ROOT / "mobile_api.py"), "exec"), namespace)
        sys.modules[f"{PACKAGE}.mobile_camera"]._context = lambda *_args: None
        self.hass.data["home_alarm"]["mobile_camera_media"] = self.media
        return namespace["websocket_mobile_camera_media"]

    def _connection(self):
        return types.SimpleNamespace(user=types.SimpleNamespace(id="ha_alice"), subscriptions={},
                                     send_result=Mock(), send_error=Mock())

    def test_media_api_offer_and_poll_deliver_ha_answer_format(self):
        async def verify():
            handler = self._media_api_handler()
            callbacks = []
            async def offer_handler(_offer, _session_id, send_message):
                callbacks.append(send_message)
                send_message(types.SimpleNamespace(as_dict=lambda: {"type": "answer", "answer": "initial-sdp"}))
            entity = self._webrtc_entity(offer_handler)
            connection = self._connection()
            message = {"id": 7, "schema_version": 1, "profile_id": "phone_1",
                       "operation": "webrtc_offer", "camera_id": "camera_1", "offer": "offer"}
            with patch.object(self.media, "webrtc_camera", return_value=entity):
                await handler(self.hass, connection, message)
            result = connection.send_result.call_args.args[1]
            self.assertEqual([{"type": "answer", "answer": "initial-sdp"}], result["messages"])
            self.assertIn(7, connection.subscriptions)
            self.assertEqual({"configuration": {"iceServers": []}}, result["configuration"])
            delayed = {"type": "candidate", "candidate": {"candidate": "remote-ice"}}
            callbacks[0](types.SimpleNamespace(as_dict=lambda: delayed))
            await handler(self.hass, connection, {"id": 8, "schema_version": 1, "profile_id": "phone_1",
                                                  "operation": "webrtc_poll", "session_id": result["session_id"]})
            self.assertEqual((8, {"messages": [delayed]}), connection.send_result.call_args.args)
            connection.send_error.assert_not_called()
            connection.subscriptions[7]()
            self.assertEqual({}, self.media.sessions)
            callbacks[0](types.SimpleNamespace(as_dict=lambda: delayed))
        asyncio.run(verify())

    def test_media_api_other_socket_cannot_drain_answer(self):
        async def verify():
            handler = self._media_api_handler()
            owner = self._connection()
            other = self._connection()
            self._session()
            answer = {"type": "answer", "answer": "remote-sdp"}
            self.media.sessions["session"].update({"connection": owner, "messages": deque([answer], maxlen=32)})
            message = {"id": 8, "schema_version": 1, "profile_id": "phone_1",
                       "operation": "webrtc_poll", "session_id": "session"}
            await handler(self.hass, other, message)
            other.send_result.assert_not_called()
            other.send_error.assert_called_once()
            self.assertEqual([answer], list(self.media.sessions["session"]["messages"]))
            await handler(self.hass, owner, message)
            self.assertEqual((8, {"messages": [answer]}), owner.send_result.call_args.args)
            owner.send_error.assert_not_called()
        asyncio.run(verify())

    def test_media_api_disconnect_closes_pending_webrtc_session(self):
        async def verify():
            handler = self._media_api_handler()
            closed = []
            async def offer_handler(_offer, _session_id, _send_message):
                return None
            entity = self._webrtc_entity(offer_handler)
            entity.close_webrtc_session = closed.append
            connection = self._connection()
            with patch.object(self.media, "webrtc_camera", return_value=entity):
                await handler(self.hass, connection, {"id": 7, "schema_version": 1, "profile_id": "phone_1",
                                                      "operation": "webrtc_offer", "camera_id": "camera_1", "offer": "offer"})
            webrtc_id = next(iter(self.media.sessions.values()))["webrtc_id"]
            connection.subscriptions[7]()
            self.assertEqual({}, self.media.sessions)
            self.assertEqual([webrtc_id], closed)
        asyncio.run(verify())


if __name__ == "__main__":
    unittest.main()
