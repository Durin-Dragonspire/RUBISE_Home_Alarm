from __future__ import annotations

import asyncio
from datetime import datetime, timedelta, timezone
from io import BytesIO
import importlib.util
from pathlib import Path
import sys
import tempfile
import threading
import types
import unittest
from unittest.mock import patch

from PIL import Image


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_camera_stills_test_package"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
spec = importlib.util.spec_from_file_location(f"{PACKAGE}.camera_stills", ROOT / "camera_stills.py")
stills_module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = stills_module
spec.loader.exec_module(stills_module)


class FakeStore:
    data = None

    def __init__(self, *args):
        pass

    async def async_load(self):
        return self.data

    async def async_save(self, data):
        import copy
        FakeStore.data = copy.deepcopy(data)


class CameraStillTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        FakeStore.data = None
        self._module_names = (
            "homeassistant", "homeassistant.helpers", "homeassistant.helpers.storage",
            "homeassistant.components", "homeassistant.components.camera",
            f"{PACKAGE}.camera_onvif",
        )
        self._previous_modules = {name: sys.modules.get(name) for name in self._module_names}
        storage_module = types.ModuleType("homeassistant.helpers.storage")
        storage_module.Store = FakeStore
        sys.modules["homeassistant"] = types.ModuleType("homeassistant")
        sys.modules["homeassistant.helpers"] = types.ModuleType("homeassistant.helpers")
        sys.modules["homeassistant.helpers.storage"] = storage_module
        self.temp = tempfile.TemporaryDirectory(dir=ROOT)
        self.background_tasks = []
        def background_task(coro, name):
            self.background_tasks.append(name)
            return asyncio.create_task(coro, name=name)
        self.hass = types.SimpleNamespace(
            config=types.SimpleNamespace(path=lambda *parts: str(Path(self.temp.name).joinpath(*parts))),
            async_create_task=lambda coro: (_ for _ in ()).throw(AssertionError("startup task created")),
            async_create_background_task=background_task,
            data={"home_alarm": {"config_entry": types.SimpleNamespace(options={
                "camera_onvif_credentials": {"camera_test": {"username": "admin", "password": "secret"}},
            })}},
        )
        self.camera = {"camera_id": "camera_test", "lifecycle": "managed", "source_kind": "manual",
                       "capture_interval": 0, "channels": {
                           "channel_person": {"event_capture": True},
                           "channel_motion": {"event_capture": False},
                       }}
        self.storage = types.SimpleNamespace(data={"camera_registry": {
            "cameras": {"camera_test": self.camera},
        }})
        self.manager = stills_module.CameraStillManager(self.hass, self.storage)
        await self.manager.async_setup()
        image = Image.new("RGB", (120, 80), "#3888a4")
        output = BytesIO()
        image.save(output, format="JPEG")
        self.image = output.getvalue()
        self.manager._capture = lambda camera: asyncio.sleep(0, result=stills_module._prepare_image(self.image, "image/jpeg"))

    async def asyncTearDown(self):
        await self.manager.async_teardown()
        self.temp.cleanup()
        for name, previous in self._previous_modules.items():
            if previous is None:
                sys.modules.pop(name, None)
            else:
                sys.modules[name] = previous

    async def _drain(self):
        await asyncio.gather(self.manager.event_queue.join(), self.manager.preview_queue.join())

    async def test_workers_are_background_and_file_scan_runs_off_loop(self):
        self.assertEqual(3, len(self.background_tasks))
        self.assertIn("home_alarm_camera_still_scheduler", self.background_tasks)
        loop_thread = threading.get_ident()
        scan_threads = []
        scan = stills_module._scan_still_files
        def tracked_scan(directory):
            scan_threads.append(threading.get_ident())
            return scan(directory)
        with patch.object(stills_module, "_scan_still_files", tracked_scan):
            await self.manager._prune()
        self.assertEqual(1, len(scan_threads))
        self.assertNotEqual(loop_thread, scan_threads[0])

    async def test_legacy_event_capture_is_disabled_and_manual_snapshot_works(self):
        self.assertFalse(self.manager.request("camera_test", channel_id="channel_motion"))
        self.assertFalse(self.manager.request("camera_test", channel_id="channel_person",
                                              detection_at="2026-09-23T10:00:00+00:00"))
        self.assertTrue(self.manager.request("camera_test", manual=True))
        await self._drain()
        self.assertEqual([], self.manager.list_events("camera_test"))
        self.assertIsNotNone(await self.manager.get_image("camera_test", "latest"))

    async def test_failure_does_not_stop_later_capture(self):
        async def fail(camera):
            raise ValueError("snapshot_unavailable")
        self.manager._capture = fail
        self.assertTrue(self.manager.request("camera_test", manual=True))
        await self._drain()
        self.assertEqual("snapshot_unavailable", self.manager.public_state("camera_test")["capture_error"])
        self.manager._capture = lambda camera: asyncio.sleep(0, result=stills_module._prepare_image(self.image, "image/jpeg"))
        self.assertTrue(self.manager.request("camera_test", manual=True))
        await self._drain()
        self.assertIsNone(self.manager.public_state("camera_test")["capture_error"])

    async def test_restart_expiry_and_camera_removal_cleanup(self):
        self.manager.request("camera_test", manual=True)
        await self._drain()
        event = dict(self.manager.index["previews"]["camera_test"])
        event.update({"id": "a" * 32, "file": "camera_test_" + "a" * 32 + ".jpg",
                      "channel_id": "channel_person", "detection_at": "2026-09-23T10:00:00+00:00",
                      "captured_at": (datetime.now(timezone.utc) - timedelta(hours=25)).isoformat()})
        (self.manager.directory / event["file"]).write_bytes(self.image)
        self.manager.index["events"].append(event)
        self.assertEqual([], self.manager.list_events("camera_test"))
        self.assertIsNone(await self.manager.get_image("camera_test", event["id"]))
        await self.manager.reconcile()
        self.assertEqual([], self.manager.list_events("camera_test"))
        self.manager.request("camera_test", manual=True)
        await self._drain()
        await self.manager.async_teardown()
        restarted = stills_module.CameraStillManager(self.hass, self.storage)
        await restarted.async_setup()
        self.assertIsNotNone(await restarted.get_image("camera_test", "latest"))
        self.storage.data["camera_registry"]["cameras"].clear()
        await restarted.reconcile()
        self.assertEqual([], list(restarted.directory.glob("camera_*.jpg")))
        await restarted.async_teardown()

    def test_invalid_or_oversized_images_rejected(self):
        with self.assertRaises(ValueError):
            stills_module._prepare_image(b"not a JPEG", "image/jpeg")
        with self.assertRaises(ValueError):
            stills_module._prepare_image(self.image, "image/gif")
        with self.assertRaises(ValueError):
            stills_module._prepare_image(b"x" * (stills_module.MAX_INPUT + 1), "image/jpeg")

    async def test_ha_and_onvif_still_sources_are_independent(self):
        camera_module = types.ModuleType("homeassistant.components.camera")
        async def get_ha_image(hass, entity_id, **kwargs):
            return types.SimpleNamespace(content_type="image/jpeg", content=self.image)
        camera_module.async_get_image = get_ha_image
        sys.modules["homeassistant.components"] = types.ModuleType("homeassistant.components")
        sys.modules["homeassistant.components.camera"] = camera_module
        self.camera["camera_entity_id"] = "camera.front"
        self.assertTrue((await self.manager._capture(self.camera)).startswith(b"\xff\xd8"))
        del self.camera["camera_entity_id"]
        self.camera.update(source_kind="onvif", onvif_endpoint={"host": "192.168.1.2", "port": 80},
                           onvif_profiles=[{"token": "profile"}])
        onvif_module = types.ModuleType(f"{PACKAGE}.camera_onvif")
        async def get_onvif_image(*args):
            return "image/jpeg", self.image
        onvif_module.snapshot = get_onvif_image
        sys.modules[onvif_module.__name__] = onvif_module
        self.assertTrue((await self.manager._capture(self.camera)).startswith(b"\xff\xd8"))

    async def test_ha_image_failure_reports_safe_source_code(self):
        camera_module = types.ModuleType("homeassistant.components.camera")
        async def get_ha_image(*args, **kwargs):
            raise RuntimeError("upstream error containing a private camera URL")
        camera_module.async_get_image = get_ha_image
        sys.modules["homeassistant.components"] = types.ModuleType("homeassistant.components")
        sys.modules["homeassistant.components.camera"] = camera_module
        self.camera["camera_entity_id"] = "camera.front"
        with self.assertRaisesRegex(ValueError, "^camera_snapshot_source_failed$"):
            await stills_module.CameraStillManager._capture(self.manager, self.camera)

    async def test_busy_camera_does_not_block_another_camera(self):
        second = {"camera_id": "camera_second", "lifecycle": "managed", "source_kind": "manual",
                  "capture_interval": 0, "channels": {}}
        self.storage.data["camera_registry"]["cameras"]["camera_second"] = second
        gate = asyncio.Event()
        completed = asyncio.Event()
        async def capture(camera):
            if camera["camera_id"] == "camera_test":
                await gate.wait()
            else:
                completed.set()
            return stills_module._prepare_image(self.image, "image/jpeg")
        self.manager._capture = capture
        self.assertFalse(self.manager.request("camera_test", channel_id="channel_person", detection_at="one"))
        self.manager.request("camera_test", manual=True)
        self.manager.request("camera_second", manual=True)
        await asyncio.wait_for(completed.wait(), 2)
        gate.set()
        await self._drain()
        self.assertIsNotNone(await self.manager.get_image("camera_second", "latest"))

    async def test_manual_preview_queue_is_bounded_and_auto_capture_rejected(self):
        second = {"camera_id": "camera_second", "lifecycle": "managed", "source_kind": "manual",
                  "capture_interval": 0, "channels": {}}
        self.storage.data["camera_registry"]["cameras"]["camera_second"] = second
        self.manager.preview_queue = asyncio.Queue(maxsize=1)
        self.assertTrue(self.manager.request("camera_test", manual=True))
        self.assertFalse(self.manager.request("camera_second", manual=True))
        self.assertEqual(1, self.manager.overflow)
        self.assertFalse(self.manager.request("camera_test", channel_id="channel_person", detection_at="fresh"))
        self.assertEqual(0, self.manager.event_queue.qsize())
        await self._drain()

    async def test_saved_interval_never_schedules_capture(self):
        self.camera["capture_interval"] = 30
        self.assertFalse(self.manager.request("camera_test"))
        await asyncio.sleep(0.05)
        self.assertEqual(0, self.manager.preview_queue.qsize())
        self.assertIsNone(await self.manager.get_image("camera_test", "latest"))

    async def test_failed_index_save_discards_new_manual_image(self):
        async def fail_save(data):
            raise OSError("index unavailable")
        self.manager.store.async_save = fail_save
        self.manager.request("camera_test", manual=True)
        await self._drain()
        self.assertEqual([], self.manager.list_events("camera_test"))
        self.assertEqual([], list(self.manager.directory.glob("camera_*.jpg")))
        self.assertEqual("OSError", self.manager.public_state("camera_test")["capture_error"])

    async def test_failed_preview_save_preserves_previous_image_and_timestamp(self):
        self.manager.request("camera_test", manual=True)
        await self._drain()
        previous = dict(self.manager.index["previews"]["camera_test"])
        old_image = await self.manager.get_image("camera_test", "latest")
        replacement = BytesIO()
        Image.new("RGB", (120, 80), "#ba4343").save(replacement, format="JPEG")
        self.manager._capture = lambda camera: asyncio.sleep(0, result=stills_module._prepare_image(
            replacement.getvalue(), "image/jpeg",
        ))
        async def fail_save(data):
            raise OSError("index unavailable")
        self.manager.store.async_save = fail_save
        self.manager.request("camera_test", manual=True)
        await self._drain()
        self.assertEqual(previous, self.manager.index["previews"]["camera_test"])
        self.assertEqual(old_image, await self.manager.get_image("camera_test", "latest"))
        self.assertEqual([previous["file"]], [path.name for path in self.manager.directory.glob("camera_*.jpg")])

    async def test_previous_latest_filename_survives_upgrade(self):
        self.manager.request("camera_test", manual=True)
        await self._drain()
        preview = self.manager.index["previews"]["camera_test"]
        old_path = self.manager.directory / preview["file"]
        legacy_path = self.manager.directory / "camera_test_latest.jpg"
        old_path.replace(legacy_path)
        preview["file"] = legacy_path.name
        await self.manager.store.async_save(self.manager.index)
        await self.manager.async_teardown()
        restarted = stills_module.CameraStillManager(self.hass, self.storage)
        await restarted.async_setup()
        self.assertIsNotNone(await restarted.get_image("camera_test", "latest"))
        await restarted.async_teardown()

    async def test_interval_changes_do_not_resume_capture(self):
        self.camera["capture_interval"] = 300
        self.assertFalse(self.manager.request("camera_test"))
        self.camera["capture_interval"] = 30
        self.assertFalse(self.manager.request("camera_test"))
        self.assertEqual(0, self.manager.preview_queue.qsize())
