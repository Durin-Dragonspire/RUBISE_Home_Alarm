"""Private, bounded still-image capture for managed cameras."""

from __future__ import annotations

import asyncio
from datetime import datetime, timezone
from io import BytesIO
import logging
import os
from pathlib import Path
import re
import tempfile
import time
from uuid import uuid4

_LOGGER = logging.getLogger(__name__)
INTERVALS = frozenset({30, 45, 60, 120, 300})
MAX_INPUT = 4 * 1024 * 1024
MAX_OUTPUT = 512 * 1024
MAX_EVENTS_PER_CAMERA = 24
MAX_EVENTS_TOTAL = 256
MAX_DISK_BYTES = 64 * 1024 * 1024
EVENT_TTL = 24 * 3600


def _prepare_image(data: bytes, mime: str) -> bytes:
    from PIL import Image, ImageOps, UnidentifiedImageError

    if mime not in {"image/jpeg", "image/png"} or not isinstance(data, bytes) or not 0 < len(data) <= MAX_INPUT:
        raise ValueError("camera_image_invalid")
    try:
        with Image.open(BytesIO(data)) as source:
            if source.format not in {"JPEG", "PNG"} or source.width * source.height > 20_000_000:
                raise ValueError("camera_image_invalid")
            image = ImageOps.exif_transpose(source)
            image.thumbnail((640, 360))
            output = BytesIO()
            image.convert("RGB").save(output, format="JPEG", quality=72, optimize=True)
            encoded = output.getvalue()
    except (UnidentifiedImageError, OSError, Image.DecompressionBombError) as exc:
        raise ValueError("camera_image_invalid") from exc
    if len(encoded) > MAX_OUTPUT:
        raise ValueError("camera_image_too_large")
    return encoded


def _write_private(path: Path, data: bytes) -> None:
    descriptor, temporary = tempfile.mkstemp(prefix=".capture_", dir=path.parent)
    try:
        with os.fdopen(descriptor, "wb") as handle:
            handle.write(data)
        os.chmod(temporary, 0o600)
        os.replace(temporary, path)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def _event_live(item: dict) -> bool:
    try:
        age = time.time() - datetime.fromisoformat(item["captured_at"]).timestamp()
        return 0 <= age < EVENT_TTL
    except (KeyError, TypeError, ValueError):
        return False


def _scan_still_files(directory: Path) -> dict[str, Path]:
    return {path.name: path for path in directory.glob("camera_*.jpg") if path.is_file()}


class CameraStillManager:
    def __init__(self, hass, storage):
        self.hass = hass
        self.storage = storage
        self.directory = Path(hass.config.path(".storage")) / "home_alarm_camera_stills"
        self.store = None
        self.index = {"version": 1, "previews": {}, "events": []}
        self.event_queue = asyncio.Queue(maxsize=32)
        self.preview_queue = asyncio.Queue(maxsize=16)
        self._wakeup = asyncio.Event()
        self._pending = set()
        self._active = set()
        self._workers = []
        self._scheduler = None
        self._save_lock = asyncio.Lock()
        self._failures = {}
        self._errors = {}
        self.overflow = 0
        self.ready = False
        self._last_prune = time.monotonic()

    def _cameras(self):
        return self.storage.data.get("camera_registry", {}).get("cameras", {})

    async def async_setup(self):
        from homeassistant.helpers.storage import Store
        self.store = Store(self.hass, 1, "home_alarm_camera_stills_index")
        loaded = await self.store.async_load()
        if isinstance(loaded, dict) and loaded.get("version") == 1:
            self.index = {"version": 1,
                          "previews": loaded.get("previews") if isinstance(loaded.get("previews"), dict) else {},
                          "events": loaded.get("events", [])[-2048:] if isinstance(loaded.get("events"), list) else []}
        await asyncio.to_thread(self.directory.mkdir, mode=0o700, parents=True, exist_ok=True)
        if os.name != "nt":
            await asyncio.to_thread(os.chmod, self.directory, 0o700)
        await self._prune()
        self._workers = [self.hass.async_create_background_task(
            self._run(), f"home_alarm_camera_still_capture_{index}",
        ) for index in range(2)]
        self._scheduler = self.hass.async_create_background_task(
            self._schedule(), "home_alarm_camera_still_scheduler",
        )
        self.ready = True

    async def async_teardown(self):
        self.ready = False
        for task in [self._scheduler, *self._workers]:
            if task:
                task.cancel()
        await asyncio.gather(*(task for task in [self._scheduler, *self._workers] if task),
                             return_exceptions=True)
        self._scheduler = None
        self._workers = []

    def request(self, camera_id: str, *, channel_id: str = "", detection_at: str = "",
                manual: bool = False) -> bool:
        if not manual or channel_id:
            return False
        camera = self._cameras().get(camera_id)
        if not self.ready or not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
            return False
        if channel_id:
            channel = camera.get("channels", {}).get(channel_id)
            if not channel or channel.get("event_capture") is not True:
                return False
        key = (camera_id, channel_id, detection_at) if channel_id else (camera_id, "preview")
        if key in self._pending or key in self._active:
            return True
        try:
            queue = self.event_queue if channel_id else self.preview_queue
            queue.put_nowait((camera_id, channel_id, detection_at, manual))
            self._pending.add(key)
            self._wakeup.set()
            return True
        except asyncio.QueueFull:
            self.overflow += 1
            return False

    async def _schedule(self):
        while True:
            now = time.monotonic()
            if now - self._last_prune >= 3600:
                try:
                    await self._prune()
                except Exception:
                    _LOGGER.warning("Camera still retention cleanup failed", exc_info=True)
                self._last_prune = now
            await asyncio.sleep(3600)

    async def _capture(self, camera: dict) -> bytes:
        if camera.get("camera_entity_id"):
            from homeassistant.components.camera import async_get_image
            try:
                image = await async_get_image(self.hass, camera["camera_entity_id"], timeout=10,
                                              width=960, height=540)
            except Exception as exc:
                raise ValueError("camera_snapshot_source_failed") from exc
            mime, raw = image.content_type, image.content
        elif camera.get("source_kind") == "onvif":
            from .camera_onvif import snapshot
            entry = self.hass.data.get("home_alarm", {}).get("config_entry")
            credentials = getattr(entry, "options", {}).get("camera_onvif_credentials", {}).get(camera["camera_id"])
            profiles = camera.get("onvif_profiles") or []
            if not isinstance(credentials, dict) or not profiles:
                raise ValueError("camera_snapshot_unavailable")
            mime, raw = await snapshot(self.hass, camera["onvif_endpoint"], credentials, profiles[0]["token"])
        else:
            raise ValueError("camera_snapshot_unavailable")
        return await asyncio.to_thread(_prepare_image, raw, mime)

    async def _run(self):
        while True:
            if self.event_queue.empty() and self.preview_queue.empty():
                self._wakeup.clear()
                if self.event_queue.empty() and self.preview_queue.empty():
                    await self._wakeup.wait()
            queue = self.event_queue if not self.event_queue.empty() else self.preview_queue
            try:
                camera_id, channel_id, detection_at, manual = queue.get_nowait()
            except asyncio.QueueEmpty:
                continue
            key = (camera_id, channel_id, detection_at) if channel_id else (camera_id, "preview")
            claimed = False
            try:
                if camera_id in self._active:
                    queue.put_nowait((camera_id, channel_id, detection_at, manual))
                    self._wakeup.set()
                    await asyncio.sleep(0.1)
                    continue
                self._pending.discard(key)
                self._active.add(camera_id)
                self._active.add(key)
                claimed = True
                camera = self._cameras().get(camera_id)
                if not isinstance(camera, dict) or camera.get("lifecycle") != "managed":
                    continue
                if not manual or channel_id:
                    continue
                async with asyncio.timeout(15):
                    image = await self._capture(camera)
                if self._cameras().get(camera_id) is not camera or camera.get("lifecycle") != "managed":
                    continue
                if not manual or channel_id:
                    continue
                captured_at = datetime.now(timezone.utc).isoformat(timespec="microseconds")
                item_id = uuid4().hex
                filename = f"{camera_id}_{item_id}.jpg"
                metadata = {"camera_id": camera_id, "captured_at": captured_at,
                            "bytes": len(image), "file": filename}
                async with self._save_lock:
                    previous_events = list(self.index["events"])
                    previous_previews = dict(self.index["previews"])
                    await asyncio.to_thread(_write_private, self.directory / filename, image)
                    try:
                        if channel_id:
                            metadata.update({"id": item_id, "channel_id": channel_id,
                                             "detection_at": detection_at})
                            self.index["events"].append(metadata)
                        else:
                            self.index["previews"][camera_id] = metadata
                        await self._prune_locked()
                    except Exception:
                        self.index["events"] = previous_events
                        self.index["previews"] = previous_previews
                        await asyncio.to_thread((self.directory / filename).unlink, missing_ok=True)
                        raise
                self._failures[camera_id] = 0
                self._errors.pop(camera_id, None)
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                self._failures[camera_id] = min(self._failures.get(camera_id, 0) + 1, 8)
                self._errors[camera_id] = type(exc).__name__ if not isinstance(exc, ValueError) else str(exc)
                _LOGGER.warning("Camera still capture failed camera_id=%s error_type=%s", camera_id, type(exc).__name__)
            finally:
                if claimed:
                    self._active.discard(camera_id)
                    self._active.discard(key)
                queue.task_done()

    async def _prune(self):
        async with self._save_lock:
            await self._prune_locked()

    async def _prune_locked(self):
        cameras = self._cameras()
        now = time.time()
        existing = await asyncio.to_thread(_scan_still_files, self.directory)
        retained = []
        counts = {}
        total_bytes = 0
        for item in reversed(self.index["events"]):
            if not isinstance(item, dict):
                continue
            camera_id = item.get("camera_id")
            try:
                age = now - datetime.fromisoformat(item["captured_at"]).timestamp()
                size = int(item["bytes"])
            except (KeyError, TypeError, ValueError):
                continue
            filename = item.get("file")
            if (isinstance(filename, str) and re.fullmatch(r"camera_[a-z0-9_]{1,80}_[a-f0-9]{32}\.jpg", filename)
                    and camera_id in cameras and 0 <= age < EVENT_TTL
                    and counts.get(camera_id, 0) < MAX_EVENTS_PER_CAMERA
                    and len(retained) < MAX_EVENTS_TOTAL and total_bytes + size <= MAX_DISK_BYTES
                    and filename in existing):
                retained.append(item)
                counts[camera_id] = counts.get(camera_id, 0) + 1
                total_bytes += size
        self.index["events"] = list(reversed(retained))
        self.index["previews"] = {camera_id: item for camera_id, item in self.index["previews"].items()
                                  if camera_id in cameras and isinstance(item, dict)
                                  and isinstance(item.get("file"), str)
                                  and re.fullmatch(rf"{re.escape(camera_id)}_(?:latest|[a-f0-9]{{32}})\.jpg", item["file"])
                                  and item["file"] in existing}
        owned = {item["file"] for item in self.index["events"]}
        owned.update(item["file"] for item in self.index["previews"].values())
        await self.store.async_save(self.index)
        for filename, path in existing.items():
            if filename not in owned:
                try:
                    await asyncio.to_thread(path.unlink, missing_ok=True)
                except OSError:
                    _LOGGER.warning("Camera still cleanup failed file=%s", path.name)

    async def reconcile(self):
        await self._prune()

    def public_state(self, camera_id: str) -> dict:
        return {"preview": {key: value for key, value in self.index["previews"].get(camera_id, {}).items() if key != "file"},
                "event_count": sum(item.get("camera_id") == camera_id and _event_live(item)
                                   for item in self.index["events"] if isinstance(item, dict)),
                "capture_error": self._errors.get(camera_id) or ("unavailable" if not self.ready else None),
                "capture_failures": self._failures.get(camera_id, 0),
                "capture_busy": camera_id in self._active}

    def list_events(self, camera_id: str, offset: int = 0, limit: int = 20) -> list[dict]:
        rows = [item for item in reversed(self.index["events"])
                if isinstance(item, dict) and item.get("camera_id") == camera_id and _event_live(item)]
        fields = {"id", "camera_id", "channel_id", "detection_at", "captured_at", "bytes"}
        return [{key: value for key, value in item.items() if key in fields} for item in rows[offset:offset + limit]]

    async def get_image(self, camera_id: str, image_id: str) -> bytes | None:
        item = (self.index["previews"].get(camera_id) if image_id == "latest" else next(
            (row for row in self.index["events"] if isinstance(row, dict)
             and row.get("camera_id") == camera_id and row.get("id") == image_id and _event_live(row)), None))
        if not item or camera_id not in self._cameras():
            return None
        filename = item.get("file", "")
        if not isinstance(filename, str) or not re.fullmatch(
            rf"{re.escape(camera_id)}_(?:latest|[a-f0-9]{{32}})\.jpg", filename
        ):
            return None
        path = self.directory / filename
        try:
            return await asyncio.to_thread(path.read_bytes)
        except FileNotFoundError:
            return None


class DisabledCameraStills:
    """Inert adapter for minimal integration harnesses without HA configuration."""

    async def async_setup(self):
        return None

    async def async_teardown(self):
        return None

    def request(self, *args, **kwargs):
        return False

    def public_state(self, camera_id):
        return {"preview": {}, "event_count": 0, "capture_error": "unavailable"}
