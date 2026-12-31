from __future__ import annotations

import ast
import base64
from pathlib import Path
import re
import types
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
CLASS = next(node for node in ast.parse(SOURCE).body
             if isinstance(node, ast.ClassDef) and node.name == "AlarmCameraStillsView")


class Stills:
    def __init__(self):
        self.refreshes = []

    def public_state(self, camera_id):
        return {"preview": {}, "event_count": 1}

    def request(self, camera_id, **kwargs):
        self.refreshes.append(camera_id)
        return True

    def list_events(self, camera_id, offset):
        return [{"id": "a" * 32, "captured_at": "2026-09-23T10:00:00+00:00"}]

    async def get_image(self, camera_id, image_id):
        return b"\xff\xd8\xfftest" if image_id == "latest" else None


class CameraStillsApiTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        async def body(request):
            request.read_count += 1
            return request.body
        self.namespace = {
            "HomeAssistantView": object,
            "DOMAIN": "home_alarm",
            "_require_admin_session": lambda request: None if request.admin else {"error": "forbidden", "status": 403},
            "_request_json_object": body,
            "_error": lambda code, status: {"error": code, "status": status},
            "_no_cache_json": lambda data: {"payload": data, "no_store": True},
            "base64": base64,
            "re": re,
            "_LOGGER": types.SimpleNamespace(exception=lambda *args: None),
        }
        module = ast.fix_missing_locations(ast.Module(body=[CLASS], type_ignores=[]))
        exec(compile(module, "api.py", "exec"), self.namespace)
        self.view = self.namespace["AlarmCameraStillsView"]()
        self.stills = Stills()
        manager = types.SimpleNamespace(stills=self.stills, public_state=lambda: {"cameras": [{
            "camera_id": "camera_one", "media_available": True, "source_missing": False,
            "channels": {"person": {"available": False}},
        }]}, storage=types.SimpleNamespace(data={
            "camera_registry": {"cameras": {"camera_one": {"lifecycle": "managed"}}},
        }))
        hass = types.SimpleNamespace(data={"home_alarm": {"camera_manager": manager}})
        self.request = types.SimpleNamespace(admin=True, body={}, read_count=0, app={"hass": hass})

    async def test_admin_check_happens_before_body_read(self):
        self.request.admin = False
        result = await self.view.post(self.request)
        self.assertEqual(403, result["status"])
        self.assertEqual(0, self.request.read_count)

    async def test_status_does_not_require_camera_id_or_discovery(self):
        self.request.body = {"action": "status"}
        result = await self.view.post(self.request)
        self.assertTrue(result["no_store"])
        self.assertIn("camera_one", result["payload"]["cameras"])
        self.assertFalse(result["payload"]["health"]["camera_one"]["channels_available"]["person"])

    async def test_health_failure_does_not_hide_still_status(self):
        manager = self.request.app["hass"].data["home_alarm"]["camera_manager"]
        manager.public_state = lambda: (_ for _ in ()).throw(RuntimeError("health unavailable"))
        self.request.body = {"action": "status"}
        result = await self.view.post(self.request)
        self.assertIn("camera_one", result["payload"]["cameras"])
        self.assertEqual({}, result["payload"]["health"])

    async def test_manual_refresh_and_image_are_bounded_to_known_camera(self):
        self.request.body = {"action": "refresh", "camera_id": "camera_one"}
        self.assertEqual("queued", (await self.view.post(self.request))["payload"]["result"])
        self.assertEqual(["camera_one"], self.stills.refreshes)
        self.request.body = {"action": "image", "camera_id": "camera_one", "image_id": "latest"}
        result = await self.view.post(self.request)
        self.assertTrue(result["no_store"])
        self.assertEqual(b"\xff\xd8\xfftest", base64.b64decode(result["payload"]["image_base64"]))
        self.request.body["camera_id"] = "camera_unknown"
        self.assertEqual(404, (await self.view.post(self.request))["status"])

    async def test_invalid_offset_and_disabled_capture_rejected(self):
        self.request.body = {"action": "list", "camera_id": "camera_one", "offset": -1}
        self.assertEqual(400, (await self.view.post(self.request))["status"])
        self.request.app["hass"].data["home_alarm"]["camera_manager"].storage.data["camera_registry"]["cameras"]["camera_one"]["lifecycle"] = "disabled"
        self.request.body = {"action": "refresh", "camera_id": "camera_one"}
        self.assertEqual(409, (await self.view.post(self.request))["status"])


if __name__ == "__main__":
    unittest.main()
