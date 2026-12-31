from __future__ import annotations

import importlib.util
import asyncio
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from xml.etree import ElementTree


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
spec = importlib.util.spec_from_file_location("camera_onvif_test_module", ROOT / "camera_onvif.py")
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)


def message(topic: str, active: bool, *, stamp: datetime | None = None, operation="Changed", source="1"):
    """The shape zeep returns: the event is the Message wildcard, ``_value_1``."""
    payload = types.SimpleNamespace(
        Source=types.SimpleNamespace(SimpleItem=[types.SimpleNamespace(
            Name="VideoSourceConfigurationToken", Value=source,
        )]), Key=None, Extension=None,
        UtcTime=stamp or datetime.now(timezone.utc), PropertyOperation=operation,
        Data=types.SimpleNamespace(SimpleItem=[types.SimpleNamespace(
            Name="State", Value="true" if active else "false",
        )]),
    )
    return types.SimpleNamespace(
        Topic=types.SimpleNamespace(_value_1=topic),
        Message=types.SimpleNamespace(_value_1=payload),
    )


def mixed_message(topic: str, motion: bool, human: bool):
    event = message(topic, motion)
    event.Message._value_1.Data.SimpleItem.append(types.SimpleNamespace(
        Name="IsHuman", Value="true" if human else "false",
    ))
    return event


class PullCamera:
    """One pull-point subscription that delivers the given batches."""

    def __init__(self, *batches, clock=None):
        self.batches = list(batches)
        self.clock = clock
        self.drained = asyncio.Event()
        self.closed = False

    async def update_xaddrs(self):
        pass

    async def create_devicemgmt_service(self):
        return types.SimpleNamespace(authless_GetSystemDateAndTime=self._time, GetSystemDateAndTime=self._time)

    async def _time(self):
        if self.clock is None:
            raise RuntimeError("not supported")
        now = datetime.now(timezone.utc) + self.clock
        return types.SimpleNamespace(UTCDateTime=types.SimpleNamespace(
            Date=types.SimpleNamespace(Year=now.year, Month=now.month, Day=now.day),
            Time=types.SimpleNamespace(Hour=now.hour, Minute=now.minute, Second=now.second),
        ))

    async def create_pullpoint_manager(self, *_):
        return self

    async def set_synchronization_point(self):
        pass

    def get_service(self):
        return self

    async def PullMessages(self, _):
        if not self.batches:
            self.drained.set()
            await asyncio.Event().wait()
        return types.SimpleNamespace(NotificationMessage=self.batches.pop(0))

    async def shutdown(self):
        pass

    async def close(self):
        pass


async def receive(camera):
    """Run the real adapter loop over the camera's batches."""
    records = []
    adapter = module.NativeOnvifAdapter(
        types.SimpleNamespace(async_create_background_task=lambda coro, name: asyncio.create_task(coro, name=name)),
        "camera_test", {"host": "192.168.1.2", "port": 80}, {"username": "user", "password": "pass"},
        lambda _, record: records.append(record), camera_factory=lambda *_: camera,
    )
    await adapter.start()
    await asyncio.wait_for(camera.drained.wait(), 5)
    status = adapter.status()
    await adapter.stop()
    return records, status


MOTION = "tns1:RuleEngine/CellMotionDetector/Motion"


class CameraOnvifTests(unittest.IsolatedAsyncioTestCase):
    async def test_stream_uri_stays_on_managed_camera_and_keeps_credentials_server_side(self):
        class FakeMedia:
            def __init__(self, uri):
                self.uri = uri

            async def GetStreamUri(self, _request):
                return types.SimpleNamespace(Uri=self.uri)

        class FakeCamera:
            def __init__(self, uri):
                self.uri = uri

            async def update_xaddrs(self):
                pass

            async def create_media_service(self):
                return FakeMedia(self.uri)

            async def close(self):
                pass

        endpoint = {"host": "192.168.1.2", "port": 80}
        credentials = {"username": "user", "password": "secret"}
        source = await module.stream_uri(None, endpoint, credentials, "profile1",
            camera_factory=lambda *_args: FakeCamera("rtsp://192.168.1.2:554/live"))
        self.assertEqual("rtsp://user:secret@192.168.1.2:554/live", source)
        for uri in ("rtsp://8.8.8.8/live", "http://192.168.1.2/live",
                    "rtsp://other:password@192.168.1.2/live"):
            with self.subTest(uri=uri), self.assertRaisesRegex(ValueError, "onvif_stream_uri_invalid"):
                await module.stream_uri(None, endpoint, credentials, "profile1",
                    camera_factory=lambda *_args: FakeCamera(uri))

    async def test_endpoint_rejects_nonlocal_or_url_host(self):
        for host in ("127.0.0.1", "8.8.8.8", "localhost", "camera.local", "0.0.0.0",
                     "169.254.1.2", "user:secret@192.168.1.2", "http://192.168.1.2"):
            with self.subTest(host=host), self.assertRaisesRegex(ValueError, "onvif_endpoint_invalid"):
                module.validate_endpoint(host, 80)
        self.assertEqual(("192.168.1.2", 80), module.validate_endpoint("192.168.1.2", 80))

    async def test_raw_xml_event_is_understood(self):
        element = ElementTree.fromstring(
            '<tt:Message xmlns:tt="http://www.onvif.org/ver10/schema" PropertyOperation="Changed"'
            f' UtcTime="{datetime.now(timezone.utc).isoformat()}">'
            '<tt:Source><tt:SimpleItem Name="Token" Value="1"/></tt:Source>'
            '<tt:Data><tt:SimpleItem Name="IsMotion" Value="true"/></tt:Data></tt:Message>'
        )
        record = module.normalized_message(types.SimpleNamespace(
            Topic=types.SimpleNamespace(_value_1=MOTION), Message=types.SimpleNamespace(_value_1=element)))
        self.assertEqual({"ismotion": True}, record["items"])

    async def test_older_message_shape_is_still_understood(self):
        event = message(MOTION, True)
        event.Message = types.SimpleNamespace(Message=event.Message._value_1)
        self.assertEqual({"state": True}, module.normalized_message(event)["items"])

    async def test_probe_lists_real_topics_and_no_placeholder(self):
        topics = ElementTree.fromstring(
            '<wstop:TopicSet xmlns:wstop="http://docs.oasis-open.org/wsn/t-1"'
            ' xmlns:tns1="http://www.onvif.org/ver10/topics" xmlns:tt="http://www.onvif.org/ver10/schema">'
            '<tns1:Device><Trigger><Relay wstop:topic="true"/></Trigger></tns1:Device>'
            '<tns1:RuleEngine><CellMotionDetector><Motion wstop:topic="true"><tt:MessageDescription>'
            '<tt:Data/></tt:MessageDescription></Motion></CellMotionDetector></tns1:RuleEngine></wstop:TopicSet>'
        )
        topic_set = types.SimpleNamespace(documentation=None, _value_1=list(topics), _attr_1={})
        self.assertEqual([MOTION, "tns1:Device/Trigger/Relay"], module._advertised_topics(topic_set))
        self.assertEqual([], module._advertised_topics({"documentation": None, "_value_1": [], "_attr_1": {}}))

    async def test_first_detection_after_connecting_is_reported(self):
        records, status = await receive(PullCamera(
            [message(MOTION, False, operation="Initialized", stamp=datetime(2020, 1, 1, tzinfo=timezone.utc))],
            [message(MOTION, True)], clock=timedelta(),
        ))
        self.assertEqual(["state"], [row["item_name"] for row in records])
        self.assertFalse(status["clock_problem"])
        self.assertEqual(0, status["clock_drops"])

    async def test_already_active_state_waits_for_the_next_change(self):
        records, _ = await receive(PullCamera([
            message(MOTION, True, operation="Initialized"), message(MOTION, True),
        ]))
        self.assertEqual([], records)
        records, _ = await receive(PullCamera([
            message(MOTION, True, operation="Initialized"), message(MOTION, False), message(MOTION, True),
        ]))
        self.assertEqual(1, len(records))

    async def test_late_active_baseline_does_not_hide_a_change(self):
        records, _ = await receive(PullCamera([
            message(MOTION, False, operation="Initialized"), message(MOTION, True, operation="Initialized"),
            message(MOTION, True),
        ]))
        self.assertEqual(1, len(records))

    async def test_sources_sharing_a_topic_keep_their_own_state(self):
        records, _ = await receive(PullCamera([
            message(MOTION, False, operation="Initialized", source="a"),
            message(MOTION, True, operation="Initialized", source="b"),
            message(MOTION, True, source="b"),
        ]))
        self.assertEqual([], records)

    async def test_wrong_camera_clock_is_compensated_but_old_events_are_not(self):
        skew = timedelta(hours=-3)
        now = datetime.now(timezone.utc)
        records, status = await receive(PullCamera([
            message(MOTION, False, stamp=now + skew), message(MOTION, True, stamp=now + skew),
            message("tns1:RuleEngine/Other", False, stamp=now + skew),
            message("tns1:RuleEngine/Other", True, stamp=now + skew - timedelta(minutes=5)),
        ], clock=skew))
        self.assertEqual([MOTION], [row["topic"] for row in records])
        self.assertEqual(1, status["clock_drops"])
        self.assertFalse(status["clock_problem"])

    async def test_clock_set_while_connected_is_noticed(self):
        camera = PullCamera(clock=timedelta())
        records = []
        adapter = module.NativeOnvifAdapter(None, "camera_test", {}, {}, lambda _, row: records.append(row))
        await adapter._measure_clock(camera)
        camera.clock = timedelta(minutes=10)
        now = datetime.now(timezone.utc) + camera.clock
        await adapter._receive(camera, message(MOTION, False, stamp=now))
        self.assertEqual(1, adapter.clock_drops)
        adapter._clock_checked -= module.CLOCK_RECHECK_SECONDS
        await adapter._receive(camera, message(MOTION, False, stamp=now))
        await adapter._receive(camera, message(MOTION, True, stamp=now))
        self.assertEqual(1, len(records))

    async def test_unreadable_clock_is_reported_until_events_are_usable(self):
        old = datetime.now(timezone.utc) - timedelta(minutes=5)
        records, status = await receive(PullCamera([message(MOTION, True, stamp=old)]))
        self.assertEqual(([], True, 1), (records, status["clock_problem"], status["clock_drops"]))
        records, status = await receive(PullCamera([
            message(MOTION, False, stamp=old), message(MOTION, False), message(MOTION, True)]))
        self.assertEqual((1, False), (len(records), status["clock_problem"]))

    async def test_stale_and_initialization_messages_are_not_events(self):
        topic = "tns1:RuleEngine/CellMotionDetector/Motion"
        self.assertIsNone(module.normalized_message(message(topic, True, operation="Initialized")))
        self.assertIsNone(module.normalized_message(message(
            topic, True, stamp=datetime.now(timezone.utc) - timedelta(minutes=5),
        )))
        self.assertIsNone(module.normalized_message(message("http://user:secret@host/path", True)))

    async def test_only_fresh_false_to_true_transition_reaches_alarm(self):
        topic = "tns1:RuleEngine/HumanShapeDetect"
        records = []
        adapter = module.NativeOnvifAdapter(
            None, "camera_test", {"host": "192.168.1.2", "port": 80},
            {"username": "admin", "password": "secret"},
            lambda camera_id, record: records.append((camera_id, record)),
            known_sources={module.onvif_source_ref(topic)},
        )
        adapter._accept(message(topic, True))
        adapter._accept(message(topic, True))
        self.assertEqual([], records)
        adapter._accept(message(topic, False))
        adapter._accept(message(topic, True))
        self.assertEqual(1, len(records))
        self.assertEqual(module.onvif_source_ref(topic), records[0][1]["source_ref"])
        self.assertEqual([], adapter.status()["unknown_topics"])

    async def test_shared_topic_tracks_boolean_items_independently(self):
        topic = "tns1:RuleEngine/Analytics"
        records = []
        adapter = module.NativeOnvifAdapter(None, "camera_test", {}, {},
                                            lambda _, record: records.append(record),
                                            known_sources={module.onvif_source_ref(topic)})
        adapter._accept(mixed_message(topic, False, False))
        adapter._accept(mixed_message(topic, True, False))
        self.assertEqual(["state"], [row["item_name"] for row in records])
        adapter._accept(mixed_message(topic, True, True))
        self.assertEqual(["state", "ishuman"], [row["item_name"] for row in records])
        self.assertEqual(["ishuman", "state"], adapter.status()["observed_topics"][0]["items"])

    async def test_unknown_topic_diagnostics_are_bounded(self):
        adapter = module.NativeOnvifAdapter(
            None, "camera_test", {}, {}, lambda *_: None,
        )
        for index in range(module.MAX_TOPICS + 10):
            adapter._accept(message(f"tns1:RuleEngine/Unknown{index}", False))
        self.assertEqual(module.MAX_TOPICS, len(adapter.status()["unknown_topics"]))
        self.assertEqual(0, len(adapter._last_occurrence))

    async def test_lost_subscription_is_reported_and_reconnected(self):
        callback = None

        class Service:
            async def PullMessages(self, _):
                callback()
                return types.SimpleNamespace(NotificationMessage=[])

        class Manager:
            closed = False

            async def set_synchronization_point(self):
                pass

            def get_service(self):
                return Service()

            async def shutdown(self):
                pass

        class Camera:
            async def update_xaddrs(self):
                pass

            async def create_pullpoint_manager(self, _, lost_callback):
                nonlocal callback
                callback = lost_callback
                return Manager()

            async def close(self):
                pass

        adapter = module.NativeOnvifAdapter(
            types.SimpleNamespace(async_create_background_task=lambda coro, name: asyncio.create_task(coro, name=name)), "camera_test",
            {"host": "192.168.1.2", "port": 80}, {"username": "user", "password": "pass"},
            lambda *_: None, camera_factory=lambda *_: Camera(),
        )
        await adapter.start()
        for _ in range(100):
            if adapter.reconnects:
                break
            await asyncio.sleep(0.001)
        self.assertEqual(1, adapter.reconnects)
        self.assertFalse(adapter.status()["connected"])
        await adapter.stop()

    async def test_probe_closes_transport_and_returns_no_credentials(self):
        camera = types.SimpleNamespace()
        camera.update_xaddrs = _async_return(None)
        camera.get_capabilities = _async_return({"PTZ": {}, "Events": {"XAddr": "http://camera/events"}})
        camera.close = _async_return(None)
        camera.create_devicemgmt_service = _async_return(types.SimpleNamespace(
            GetDeviceInformation=_async_return(types.SimpleNamespace(
                Manufacturer="Example", Model="A1", SerialNumber="123", FirmwareVersion="1.0",
            )),
        ))
        camera.create_media_service = _async_return(types.SimpleNamespace(
            GetProfiles=_async_return([types.SimpleNamespace(token="main", Name="Main")]),
        ))
        camera.create_events_service = _async_return(types.SimpleNamespace(
            GetEventProperties=_async_return(types.SimpleNamespace(TopicSet={})),
        ))
        details = await module.probe(None, "192.168.1.2", 80, "admin", "secret",
                                     camera_factory=lambda *args: camera)
        self.assertEqual("Example", details["manufacturer"])
        self.assertEqual("main", details["profiles"][0]["token"])
        self.assertNotIn("secret", str(details))
        self.assertNotIn("admin", str(details))

    async def test_discovery_filters_nonlocal_and_deduplicates(self):
        class Hass:
            async def async_add_executor_job(self, callback):
                return callback()

        def service(url):
            return types.SimpleNamespace(getXAddrs=lambda: [url], getEPR=lambda: "Camera")

        rows = await module.discover(Hass(), discover_sync=lambda: [
            service("http://192.168.1.2/onvif/device_service"),
            service("http://192.168.1.2/onvif/device_service"),
            service("http://8.8.8.8/onvif/device_service"),
        ])
        self.assertEqual([{"host": "192.168.1.2", "port": 80, "name": "Camera"}], rows)

    async def test_snapshot_is_one_shot_bounded_and_closes_transport(self):
        closed = []
        camera = types.SimpleNamespace(
            update_xaddrs=_async_return(None),
            create_media_service=_snapshot_media("http://192.168.1.2:80/snapshot"),
        )
        async def close():
            closed.append(True)
        camera.close = close
        mime, image = await module.snapshot(
            None, {"host": "192.168.1.2", "port": 80},
            {"username": "admin", "password": "secret"}, "main",
            camera_factory=lambda *args: camera,
            fetch_image=lambda *_: _async_return(b"\xff\xd8\xff" + b"image")(),
        )
        self.assertEqual("image/jpeg", mime)
        self.assertEqual(b"\xff\xd8\xffimage", image)
        self.assertEqual([True], closed)

    async def test_snapshot_rejects_external_uri_before_fetch(self):
        camera = types.SimpleNamespace(
            update_xaddrs=_async_return(None),
            create_media_service=_snapshot_media("https://other.example/snapshot"),
            close=_async_return(None),
        )
        with self.assertRaisesRegex(ValueError, "onvif_snapshot_uri_invalid"):
            await module.snapshot(None, {"host": "192.168.1.2", "port": 80},
                                  {"username": "admin", "password": "secret"}, "main",
                                  camera_factory=lambda *args: camera,
                                  fetch_image=lambda *_: self.fail("external fetch attempted"))

    async def test_snapshot_uses_the_port_the_camera_advertises(self):
        fetched = []

        async def fetch(uri, _credentials):
            fetched.append(uri)
            return b"\xff\xd8\xffimage"

        async def take(uri):
            await module.snapshot(
                None, {"host": "192.168.1.2", "port": 8000}, {"username": "admin", "password": "secret"}, "main",
                camera_factory=lambda *_: types.SimpleNamespace(
                    update_xaddrs=_async_return(None), create_media_service=_snapshot_media(uri),
                    close=_async_return(None)),
                fetch_image=fetch,
            )

        await take("http://192.168.1.2/snap.jpg")
        await take("http://192.168.1.2:81:81/snap.jpg")
        # A wrong LAN address still leads to the camera itself, never to that host.
        await take("http://192.168.1.108:80/snap.jpg")
        self.assertEqual(["http://192.168.1.2/snap.jpg", "http://192.168.1.2:81/snap.jpg",
                          "http://192.168.1.2:8000/snap.jpg"], fetched)
        for uri in ("http://8.8.8.8/snap.jpg", "http://user:pass@192.168.1.3/snap.jpg", "http://user:pass@192.168.1.2/snap.jpg",
                    "ftp://192.168.1.2/snap.jpg", "http://192.168.1.2:99999/snap.jpg", "", None):
            with self.subTest(uri=uri), self.assertRaisesRegex(ValueError, "^onvif_snapshot_uri_invalid$"):
                await take(uri)
        self.assertEqual(3, len(fetched))

    async def test_snapshot_fetch_is_bounded_and_never_follows_redirect(self):
        from aiohttp import web

        async def oversized(_):
            return web.Response(body=b"x" * (module.MAX_SNAPSHOT_BYTES + 8192))

        async def redirect(_):
            raise web.HTTPFound("http://8.8.8.8/secret")

        app = web.Application()
        app.router.add_get("/large", oversized)
        app.router.add_get("/redirect", redirect)
        runner = web.AppRunner(app)
        await runner.setup()
        site = web.TCPSite(runner, "127.0.0.1", 0)
        await site.start()
        try:
            port = site._server.sockets[0].getsockname()[1]
            credentials = {"username": "admin", "password": "secret"}
            with self.assertRaisesRegex(ValueError, "onvif_snapshot_invalid"):
                await module._fetch_snapshot_bytes(
                    f"http://127.0.0.1:{port}/large", credentials,
                )
            with self.assertRaisesRegex(ValueError, "onvif_snapshot_failed"):
                await module._fetch_snapshot_bytes(
                    f"http://127.0.0.1:{port}/redirect", credentials,
                )
        finally:
            await runner.cleanup()

    async def test_ptz_step_sends_short_move_and_stop(self):
        moves = []
        stops = []
        service = types.SimpleNamespace(
            create_type=lambda name: types.SimpleNamespace(),
            ContinuousMove=lambda request: _record_async(moves, request),
            Stop=lambda request: _record_async(stops, request),
        )
        camera = types.SimpleNamespace(
            update_xaddrs=_async_return(None), create_ptz_service=_async_return(service),
            close=_async_return(None),
        )
        await module.ptz_step(None, {"host": "192.168.1.2", "port": 80},
                              {"username": "admin", "password": "secret"}, "main", "left",
                              camera_factory=lambda *args: camera)
        self.assertEqual(1, len(moves))
        self.assertEqual(-0.25, moves[0].Velocity["PanTilt"]["x"])
        self.assertEqual(1, len(stops))


async def _record_async(target, value):
    target.append(value)


def _snapshot_media(uri):
    return _async_return(types.SimpleNamespace(
        GetSnapshotUri=_async_return(types.SimpleNamespace(Uri=uri))))


def _async_return(value):
    async def result(*args, **kwargs):
        return value
    return result


if __name__ == "__main__":
    unittest.main()
