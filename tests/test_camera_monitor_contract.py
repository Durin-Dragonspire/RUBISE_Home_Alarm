from __future__ import annotations

import ast
from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class CameraMonitorContractTests(unittest.TestCase):
    def test_admin_only_still_api_and_no_public_image_path(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        view = next(node for node in tree.body if isinstance(node, ast.ClassDef)
                    and node.name == "AlarmCameraStillsView")
        self.assertIn('url = "/api/home_alarm/cameras/stills"', ast.get_source_segment(source, view))
        self.assertIn("requires_auth = True", ast.get_source_segment(source, view))
        post = next(node for node in view.body if isinstance(node, ast.AsyncFunctionDef) and node.name == "post")
        post_text = ast.get_source_segment(source, post)
        self.assertLess(post_text.index("_require_admin_session(request)"), post_text.index("await _request_json_object(request)"))
        self.assertIn('if action == "status":', post_text)
        self.assertIn('if action == "image":', post_text)
        self.assertIn("_no_cache_json", post_text)
        self.assertIn("register(AlarmCameraStillsView", source)

    def test_camera_panel_has_manual_snapshot_without_monitor_polling(self):
        source = (ROOT / "www/home_alarm/components/cameras.js").read_text(encoding="utf-8")
        self.assertNotIn('camera-tab-monitor', source)
        self.assertNotIn('_refreshMonitorStatus', source)
        self.assertNotIn('_loadMonitorImages', source)
        self.assertNotIn('capture_settings', source)
        self.assertIn('_takeSnapshot(camera.camera_entity_id)', source)
        self.assertIn('--rubise-dialog-max-width:min(760px,calc(100dvw - 24px))', source)
        self.assertIn('overflow-x:hidden', source)
        self.assertIn('flex-wrap:wrap; gap:8px; justify-content:flex-end', source)
        self.assertIn("if (action === \"status\" && this._testPollBusy) return", source)
        self.assertIn("this._testPollId++", source)

    def test_portable_backup_has_settings_but_no_image_store(self):
        source = (ROOT / "backup_restore.py").read_text(encoding="utf-8")
        self.assertIn('"camera_registry"', source)
        self.assertNotIn("home_alarm_camera_stills_index", source)
        self.assertNotIn("home_alarm_camera_stills/", source)

    def test_camera_mutations_disable_automatic_capture(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        view = next(node for node in ast.parse(source).body if isinstance(node, ast.ClassDef)
                    and node.name == "AlarmCamerasView")
        post = next(node for node in view.body if isinstance(node, ast.AsyncFunctionDef) and node.name == "post")
        code = ast.get_source_segment(source, post)
        self.assertIn('raise ValueError("camera_automatic_capture_disabled")', code)
        self.assertIn('if action == "capture_channel":', code)
        self.assertIn('if reload_needed:', code)
        self.assertIn('raise ValueError("camera_event_type_required")', code)
        self.assertIn('raise ValueError("onvif_item_name_required")', code)
        self.assertIn('updated_channel.pop(key, None)', code)
        self.assertIn('updated_channel.pop("event_capture", None)', code)


if __name__ == "__main__":
    unittest.main()
