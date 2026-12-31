from __future__ import annotations

import sys
import types
import unittest

from tests.test_mobile_location_api import mobile_api


PACKAGE = mobile_api.__name__.rsplit(".", 1)[0]


class _Access:
    def __init__(self, granted):
        self.granted = granted
        self.calls = []

    def grant(self, profile_id, device_id, connection, *, include_shared=False):
        self.calls.append((profile_id, device_id, connection, include_shared))
        return {"method": "admin_pin"} if self.granted else None


class _Devices:
    def __init__(self, record):
        self.record = record

    def get_by_profile(self, profile_id):
        return self.record if profile_id == "profile-1" else None


class _Protocol:
    def __init__(self, record):
        self.devices = _Devices(record)

    @staticmethod
    def is_approved_wall_panel(record):
        return (
            record.get("status") == "active"
            and record.get("usage_profile") == "shared_alarm_interface"
            and record.get("approved_usage_profile") == "shared_alarm_interface"
        )


class PanelAdminGateTests(unittest.TestCase):
    """A wall panel changes its role or signs out only with the admin PIN."""

    def setUp(self):
        self.record = {
            "device_id": "device-1",
            "status": "active",
            "usage_profile": "shared_alarm_interface",
            "approved_usage_profile": "shared_alarm_interface",
        }
        self.access = _Access(granted=False)
        access_module = types.ModuleType(f"{PACKAGE}.mobile_admin_access")
        access_module.admin_access_for = lambda _protocol: self.access
        devices_module = sys.modules[f"{PACKAGE}.mobile_device_manager"]
        self._saved = (
            sys.modules.get(access_module.__name__),
            getattr(devices_module, "role_controls_paused", None),
        )
        sys.modules[access_module.__name__] = access_module
        devices_module.role_controls_paused = lambda record: (
            (record.get("role_request") or {}).get("status") == "pending_approval"
        )
        self.hass = types.SimpleNamespace(
            data={"home_alarm": {"mobile_protocol_manager": _Protocol(self.record)}}
        )

    def tearDown(self):
        saved_access, saved_paused = self._saved
        name = f"{PACKAGE}.mobile_admin_access"
        if saved_access is None:
            sys.modules.pop(name, None)
        else:
            sys.modules[name] = saved_access
        devices_module = sys.modules[f"{PACKAGE}.mobile_device_manager"]
        if saved_paused is None:
            delattr(devices_module, "role_controls_paused")
        else:
            devices_module.role_controls_paused = saved_paused

    def test_an_approved_panel_needs_the_admin_grant(self):
        with self.assertRaises(mobile_api.MobileProtocolError) as raised:
            mobile_api._require_panel_admin(self.hass, "socket", "profile-1")
        self.assertEqual("panel_admin_required", raised.exception.args[0])
        self.assertEqual(
            [("profile-1", "device-1", "socket", True)], self.access.calls
        )

        self.access.granted = True
        mobile_api._require_panel_admin(self.hass, "socket", "profile-1")

    def test_other_devices_and_paused_panels_are_not_asked(self):
        for profile in ("personal", "notification_only"):
            self.record["usage_profile"] = profile
            mobile_api._require_panel_admin(self.hass, "socket", "profile-1")
        self.record["usage_profile"] = "shared_alarm_interface"
        # An approved role change is already on its way to an administrator.
        self.record["role_request"] = {"status": "pending_approval"}
        mobile_api._require_panel_admin(self.hass, "socket", "profile-1")
        mobile_api._require_panel_admin(self.hass, "socket", "unknown-profile")
        self.assertEqual([], self.access.calls)

    def test_role_requests_and_sign_out_both_check_the_gate(self):
        import inspect

        request = inspect.getsource(mobile_api.websocket_mobile_request_role)
        self.assertIn('if not msg["cancel"]:', request)
        self.assertIn("_require_panel_admin(hass, connection", request)
        unregister = inspect.getsource(mobile_api.websocket_mobile_unregister_device)
        self.assertIn("_require_panel_admin(hass, connection", unregister)


if __name__ == "__main__":
    unittest.main()
