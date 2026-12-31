"""Mobile camera authorization is enforced before any media projection."""

import importlib.util
import sys
import types
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_mobile_camera_access_test_package"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
spec = importlib.util.spec_from_file_location(f"{PACKAGE}.camera_manager", ROOT / "camera_manager.py")
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)
camera_access_allowed = module.camera_access_allowed
validate_camera_access = module.validate_camera_access
control_button_allowed = module.control_button_allowed


class MobileCameraAccessTests(unittest.TestCase):
    def test_defaults_to_every_active_profile(self):
        camera = {"lifecycle": "managed"}
        self.assertTrue(camera_access_allowed(camera, user_id="", profile_id="shared_1", is_admin=False))
        self.assertTrue(camera_access_allowed(camera, user_id="guest_1", profile_id="phone_1", is_admin=False))
        self.assertFalse(camera_access_allowed(camera, user_id="guest_1", profile_id="phone_1",
                                               is_admin=False, user_enabled=False))

    def test_restrictions_and_deny_precedence(self):
        camera = {"lifecycle": "managed", "mobile_access": {
            "mode": "restricted", "allow": ["user:alice", "profile:wall_1"],
            "deny": ["profile:wall_1"],
        }}
        self.assertTrue(camera_access_allowed(camera, user_id="alice", profile_id="phone_1", is_admin=False))
        self.assertFalse(camera_access_allowed(camera, user_id="", profile_id="wall_1", is_admin=False))
        self.assertFalse(camera_access_allowed(camera, user_id="bob", profile_id="phone_2", is_admin=True))

    def test_admin_only_requires_rubise_admin_identity(self):
        camera = {"lifecycle": "managed", "mobile_access": {
            "mode": "admin_only", "allow": [], "deny": ["user:blocked"],
        }}
        self.assertTrue(camera_access_allowed(camera, user_id="admin", profile_id="phone_1", is_admin=True))
        self.assertFalse(camera_access_allowed(camera, user_id="", profile_id="wall_1", is_admin=True))
        self.assertFalse(camera_access_allowed(camera, user_id="blocked", profile_id="phone_2", is_admin=True))

    def test_invalid_policy_fails_closed(self):
        policies = [
            {"mode": "all", "allow": ["user:x", "user:x"], "deny": []},
            {"mode": "unknown", "allow": [], "deny": []},
            {"mode": "all", "allow": ["http://bad"], "deny": []},
            {"mode": "all", "allow": [], "deny": [], "extra": True},
        ]
        for policy in policies:
            with self.subTest(policy=policy):
                with self.assertRaisesRegex(ValueError, "camera_access_invalid"):
                    validate_camera_access(policy)
                self.assertFalse(camera_access_allowed({"lifecycle": "managed", "mobile_access": policy},
                                                       user_id="admin", profile_id="phone_1", is_admin=True))

    def test_only_matching_ptz_buttons_can_be_mapped(self):
        self.assertTrue(control_button_allowed("left", "button.driveway_ptz_left"))
        self.assertTrue(control_button_allowed("zoom_in", "button.driveway_ptz_zoom_in"))
        self.assertFalse(control_button_allowed("left", "button.driveway_reboot"))
        self.assertFalse(control_button_allowed("left", "button.driveway_ptz_right"))
        self.assertFalse(control_button_allowed("up", "switch.driveway_ptz_up"))


if __name__ == "__main__":
    unittest.main()
