"""Per-setting sync between a phone and the panel: the latest change wins."""
from __future__ import annotations

import ast
import copy
import importlib
import sys
import types
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_notification_settings_sync_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
sync = importlib.import_module(f"{PACKAGE}.notification_settings_sync")


def _target():
    return {"enabled": True, "name": "Phone", "settings": {
        "notification_mode": "vibrate", "severity_modes": {"critical": "sound"}, "language": "en"}}


class SyncTests(unittest.TestCase):
    def test_paths_cover_owner_settings_only(self):
        for path in ("enabled", "name", "notification_mode", "severity_modes.emergency",
                     "alarm_presentation", "action_input", "subscriptions.alarm_armed", "language"):
            self.assertTrue(sync.valid_path(path), path)
        for path in ("allow_volume_override", "severity_modes.loud", "subscriptions.nope",
                     "settings_meta", "platform_override", 7):
            self.assertFalse(sync.valid_path(path), path)

    def test_write_and_read_nested_values(self):
        target = _target()
        sync.write_path(target, "severity_modes.info", "silent")
        sync.write_path(target, "subscriptions.alarm_armed", False)
        self.assertEqual(sync.read_path(target, "severity_modes.info"), "silent")
        self.assertEqual(target["settings"]["severity_modes"], {"critical": "sound", "info": "silent"})
        sync.write_path(target, "subscriptions.alarm_armed", None)
        self.assertNotIn("subscriptions", target["settings"])
        sync.write_path(target, "enabled", False)
        self.assertTrue(target["delivery_preference_configured"])

    def test_stamps_count_up_and_never_go_back_in_time(self):
        target = _target()
        self.assertEqual(sync.stamp(target, "name", by="panel", at=100.0), 1)
        self.assertEqual(sync.stamp(target, "name", by="phone", at=50.0), 2)
        self.assertEqual(target["settings_meta"]["name"]["at"], 100.0)
        self.assertEqual(target["settings_seq"], 2)
        self.assertEqual(sync.field_versions(target), {"name": 2})

    def test_latest_change_wins(self):
        target = _target()
        sync.stamp(target, "notification_mode", by="panel", at=1000.0)
        self.assertTrue(sync.wins(target, "notification_mode", base_version=1, changed_at=0.0))
        self.assertFalse(sync.wins(target, "notification_mode", base_version=0, changed_at=999.0))
        self.assertTrue(sync.wins(target, "notification_mode", base_version=0, changed_at=1000.0))
        self.assertTrue(sync.wins(target, "never_changed", base_version=None, changed_at=0.0))

    def test_change_age_is_bounded(self):
        self.assertEqual(sync.change_time(1000.0, -5000), 1000.0)
        self.assertEqual(sync.change_time(1000.0, 2500), 997.5)
        self.assertEqual(sync.change_time(10**9, 10**15), 10**9 - sync.MAX_CHANGE_AGE_SECONDS)
        self.assertEqual(sync.change_time(1000.0, "soon"), 1000.0)
        self.assertEqual(sync.change_time(1000.0, True), 1000.0)

    def test_stamp_differences_marks_only_changed_settings(self):
        before = _target()
        after = copy.deepcopy(before)
        after["settings"]["severity_modes"]["critical"] = "vibrate"
        after["enabled"] = False
        changed = sync.stamp_differences(before, after, by="panel", at=5.0)
        self.assertEqual(sorted(changed), ["enabled", "severity_modes.critical"])
        self.assertEqual(after["settings_meta"]["enabled"]["by"], "panel")


class PanelPatchTests(unittest.TestCase):
    def test_panel_cannot_write_versions_and_stamps_its_edits(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        function = next(node for node in tree.body
                        if isinstance(node, ast.FunctionDef) and node.name == "_normalize_notifications_patch")
        namespace = {"copy": copy}
        exec(compile(ast.Module(body=[function], type_ignores=[]), "api.py", "exec"), namespace)
        with self.assertRaisesRegex(ValueError, "notification_settings_versions_managed"):
            namespace["_normalize_notifications_patch"]({"devices": {"phone": {"settings_meta": {}}}})
        self.assertIn('stamp_differences(before, after, by="panel", at=now)', source)


if __name__ == "__main__":
    unittest.main()
