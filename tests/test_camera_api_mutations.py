from __future__ import annotations

import ast
import copy
from contextlib import asynccontextmanager
import logging
from pathlib import Path
import re
import sys
import types
import unittest

from tests.test_camera_manager import camera_manager, fixture


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
VIEW = next(node for node in ast.parse(SOURCE).body
            if isinstance(node, ast.ClassDef) and node.name == "AlarmCamerasView")
STATUS_HELPER = next(node for node in ast.parse(SOURCE).body
                     if isinstance(node, ast.FunctionDef) and node.name == "_camera_mutation_http_status")
PACKAGE = "_camera_api_mutation_test_package"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
sys.modules[f"{PACKAGE}.camera_manager"] = camera_manager


@asynccontextmanager
async def config_transaction(request, storage):
    yield


class CameraApiMutationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = fixture()
        self.storage.data["camera_registry"]["cameras"]["camera_test"]["name"] = "Test camera"
        self.storage.append_config_audit = lambda **kwargs: None
        def add_sensor(sensor_id, name, sensor_type, **kwargs):
            record = {"sensor_id": sensor_id, "sensor_name": name, "sensor_type": sensor_type,
                      "origin": kwargs.get("origin"), "origin_detail": kwargs.get("origin_detail"),
                      "enabled": True, "bindings": []}
            self.storage.data["sensor_manager"]["sensors"][sensor_id] = record
            return record
        self.storage.add_managed_sensor = add_sensor
        self.reload_callbacks = []

        async def request_body(request):
            return request.body

        async def save(*args, **kwargs):
            return None

        def restore(data, original, roots):
            data.clear()
            data.update(copy.deepcopy(original))

        self.namespace = {
            "__name__": f"{PACKAGE}.api", "__package__": PACKAGE,
            "HomeAssistantView": object, "DOMAIN": "home_alarm", "copy": copy, "re": re,
            "_require_admin_session": lambda request: None,
            "_get_storage": lambda hass: self.storage,
            "_request_json_object": request_body,
            "_error": lambda code, status: {"error": code, "status": status},
            "_no_cache_json": lambda data: data,
            "config_lock_transaction": config_transaction,
            "_save_specialized_mutation": save,
            "restore_configuration_roots_snapshot": restore,
            "defer_post_commit": lambda request, callback, **kwargs: self.reload_callbacks.append(kwargs["name"]),
            "ALERT_ONLY_ZONE": "alert_only",
            "_LOGGER": logging.getLogger(__name__),
        }
        module = ast.fix_missing_locations(ast.Module(body=[STATUS_HELPER, VIEW], type_ignores=[]))
        exec(compile(module, "api.py", "exec"), self.namespace)
        self.view = self.namespace["AlarmCamerasView"]()
        manager = types.SimpleNamespace(async_reload=lambda: None,
                                        stills=types.SimpleNamespace(reconcile=lambda: None))
        hass = types.SimpleNamespace(
            data={"home_alarm": {"camera_manager": manager}},
            states={"binary_sensor.front_motion": object(), "binary_sensor.new": object()},
        )
        self.request = types.SimpleNamespace(app={"hass": hass}, body={})

    async def test_rebind_clears_old_event_filter(self):
        self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]["event_capture"] = True
        self.request.body = {
            "action": "set_channel", "camera_id": "camera_test", "channel_id": "channel_event",
            "source_ref": "binary_sensor.new", "source_event_type": "",
            "detection_type": "person", "destination": "diagnostics",
        }
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        self.assertNotIn("source_event_type", channel)
        self.assertNotIn("event_capture", channel)

    async def test_rebind_to_existing_binary_source_is_rejected(self):
        self.request.body = {
            "action": "set_channel", "camera_id": "camera_test", "channel_id": "channel_event",
            "source_ref": "binary_sensor.front_motion", "source_event_type": "person",
            "detection_type": "person", "destination": "diagnostics",
        }
        result = await self.view.post(self.request)
        self.assertEqual("camera_detection_source_conflict", result["error"])
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        self.assertEqual("event.front_event", channel["source_ref"])

    async def test_automatic_capture_is_rejected_and_legacy_flags_can_be_cleared(self):
        for body in (
            {"action": "capture_settings", "camera_id": "camera_test", "interval": 30},
            {"action": "capture_channel", "camera_id": "camera_test",
             "channel_id": "channel_motion", "enabled": True},
        ):
            self.request.body = body
            result = await self.view.post(self.request)
            self.assertEqual("camera_automatic_capture_disabled", result.get("error"), result)
        for body in (
            {"action": "capture_settings", "camera_id": "camera_test", "interval": 0},
            {"action": "capture_channel", "camera_id": "camera_test",
             "channel_id": "channel_motion", "enabled": False},
        ):
            self.request.body = body
            result = await self.view.post(self.request)
            self.assertEqual("ok", result.get("result"), result)
        self.assertEqual([], self.reload_callbacks)

    async def test_unfiltered_event_capture_opt_in_is_rejected(self):
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        channel.pop("source_event_type")
        self.request.body = {"action": "capture_channel", "camera_id": "camera_test",
                             "channel_id": "channel_event", "enabled": True}
        result = await self.view.post(self.request)
        self.assertEqual("camera_automatic_capture_disabled", result["error"])
        self.assertFalse(channel.get("event_capture", False))

    async def test_alert_and_alarm_routes_are_independent(self):
        self.request.body = {"action": "route_channel", "camera_id": "camera_test",
                             "channel_id": "channel_person", "alert_enabled": False,
                             "alarm_enabled": True}
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_person"]
        self.assertFalse(channel["alert_enabled"])
        self.assertTrue(channel["alarm_enabled"])
        self.request.body["alarm_enabled"] = False
        self.request.body["alert_enabled"] = True
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        self.assertEqual("alert_only", channel["destination"])

    async def test_editing_a_channel_does_not_enable_a_disabled_sensor(self):
        data = self.storage.data
        channel = data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_person"]
        sensor = data["sensor_manager"]["sensors"]["sensor_person"]
        sensor["enabled"] = False
        self.storage.update_managed_sensor = lambda sensor_id, patch: sensor.update(patch)
        self.request.app["hass"].states["binary_sensor.front_person"] = object()
        self.request.body = {"action": "set_channel", "camera_id": "camera_test", "channel_id": "channel_person",
                             "source_ref": "binary_sensor.front_person", "detection_type": "vehicle",
                             "destination": "alarm_sensor"}
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        self.assertFalse(sensor["enabled"])
        data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_person"]["destination"] = "diagnostics"
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        self.assertTrue(sensor["enabled"])

    async def _forget_video_only(self, **sensor):
        data = self.storage.data
        data["camera_registry"]["cameras"]["camera_test"].update(
            {"lifecycle": "excluded", "channels": {}, "sensor_id": "sensor_person"})
        data["sensor_manager"]["sensors"]["sensor_person"].update({"origin_detail": "camera_test", "bindings": [], **sensor})
        deleted = []
        self.storage.delete_managed_sensor = deleted.append
        self.request.body = {"action": "forget", "camera_id": "camera_test"}
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        self.assertNotIn("camera_test", data["camera_registry"]["cameras"])
        return deleted

    async def test_forget_removes_the_cameras_own_unused_sensor(self):
        self.assertEqual(["sensor_person"], await self._forget_video_only())

    async def test_forget_keeps_a_sensor_bound_elsewhere(self):
        self.assertEqual([], await self._forget_video_only(
            bindings=[{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.door"}}]))

    async def test_forget_keeps_a_sensor_named_in_an_alert_rule(self):
        self.storage.data["notifications"] = {"sensor_alerts": {"rules": [
            {"sensor_ids": ["sensor_person", "sensor_door"]}]}}
        self.assertEqual([], await self._forget_video_only())

    async def test_split_channel_moves_binding_once(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["sensor_id"] = "sensor_person"
        camera["channels"]["channel_motion"]["sensor_id"] = "sensor_person"
        sensor = self.storage.data["sensor_manager"]["sensors"]["sensor_person"]
        sensor["origin_detail"] = "camera_test"
        sensor["bindings"].append({"kind": "camera_detection", "config": {
            "camera_id": "camera_test", "channel_id": "channel_motion",
        }})
        self.storage.data["notifications"] = {"sensor_alerts": {"rules": [{
            "source_type": "sensor", "sensor_ids": ["sensor_person"],
            "camera_channel_filters": {"sensor_person": ["channel_motion"]},
        }]}}
        self.request.body = {"action": "split_channel", "camera_id": "camera_test",
                             "channel_id": "channel_motion"}
        result = await self.view.post(self.request)
        self.assertEqual("ok", result.get("result"), result)
        new_id = camera_manager.sensor_id_for("channel_motion")
        self.assertEqual(new_id, camera["channels"]["channel_motion"]["sensor_id"])
        self.assertEqual(["channel_person"], [binding["config"]["channel_id"] for binding in sensor["bindings"]])
        self.assertEqual(["channel_motion"], [binding["config"]["channel_id"] for binding in
                         self.storage.data["sensor_manager"]["sensors"][new_id]["bindings"]])
        rule = self.storage.data["notifications"]["sensor_alerts"]["rules"][0]
        self.assertIn(new_id, rule["sensor_ids"])
        self.assertEqual([], rule["camera_channel_filters"]["sensor_person"])
        self.assertEqual(["channel_motion"], rule["camera_channel_filters"][new_id])
        second = await self.view.post(self.request)
        self.assertEqual("camera_channel_already_separate", second.get("error"))


if __name__ == "__main__":
    unittest.main()
