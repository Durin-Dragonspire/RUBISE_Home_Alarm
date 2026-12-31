from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_panel_approval_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package
    secure = types.ModuleType(f"{package_name}.mobile_secure_actions")
    secure._verify_es256 = lambda _key, _body, signature: None if signature == "valid" else "invalid_action_signature"
    sys.modules[secure.__name__] = secure
    protocol = types.ModuleType(f"{package_name}.mobile_protocol")
    protocol.user_can = lambda user, permission: permission in user.get("permissions", [])
    sys.modules[protocol.__name__] = protocol
    spec = importlib.util.spec_from_file_location(
        f"{package_name}.mobile_panel_approval", ROOT / "mobile_panel_approval.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


mobile = _load_module()


class _Devices:
    def __init__(self):
        self.data = {"devices": {
            "panel": {
                "device_id": "panel", "device_name": "Hall panel", "profile_id": "panel-profile",
                "status": "active", "usage_profile": "shared_alarm_interface", "security_epoch": 3,
            },
            "panel-2": {
                "device_id": "panel-2", "device_name": "Kitchen panel",
                "profile_id": "panel-profile-2", "status": "active",
                "usage_profile": "shared_alarm_interface", "security_epoch": 3,
            },
            "phone": {
                "device_id": "phone", "device_name": "Alex phone", "profile_id": "phone-profile",
                "status": "active", "usage_profile": "personal", "security_epoch": 4,
                "assigned_user_id": "user-1", "action_key": {"public_key": "test"},
            },
            "notify": {
                "device_id": "notify", "profile_id": "notify-profile", "status": "active",
                "usage_profile": "notification_only", "security_epoch": 1,
            },
        }}

    def require_for_connection(self, profile_id, ha_user_id):
        row = next((item for item in self.data["devices"].values() if item["profile_id"] == profile_id), None)
        if row is None or ha_user_id != "ha-user":
            raise ValueError("device_connection_mismatch")
        return dict(row)


class _Storage:
    def evaluate_user_access_window(self, _user):
        return {"allowed": True}


class _Alarm:
    def __init__(self):
        self.calls = []

    async def async_execute_authenticated_action(self, action, user, method, **kwargs):
        self.calls.append((action, user["id"], method, kwargs))
        return True


class _Protocol:
    def __init__(self):
        self.devices = _Devices()
        self.storage = _Storage()
        self.alarm = _Alarm()
        self._revision = 9
        self.user = {"id": "user-1", "name": "Alex", "permissions": ["arm", "disarm"]}

    def _snapshot(self, _record):
        return {"supported_actions": ["arm_home", "disarm"]}

    def _assigned_user(self, record):
        return self.user if record.get("assigned_user_id") == "user-1" else None

    def _action_execution_guard(self, *_args, **_kwargs):
        return lambda: None


class MobilePanelApprovalTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.protocol = _Protocol()
        self.service = mobile.MobilePanelApprovalService(self.protocol)

    def _request(self):
        return self.service.create(
            "panel-profile", "ha-user", action="disarm", request_id="request-1"
        )

    def test_only_shared_panel_creates_and_only_personal_resolves(self):
        request = self._request()
        resolved = self.service.resolve("phone-profile", "ha-user", request["approval_value"])
        self.assertEqual("Hall panel", resolved["panel_name"])
        with self.assertRaisesRegex(mobile.MobilePanelApprovalError, "personal_device_required"):
            self.service.resolve("notify-profile", "ha-user", request["approval_value"])

    async def test_signed_approval_executes_once_and_repeats_return_same_result(self):
        request = self._request()
        challenge = self.service.challenge("phone-profile", "ha-user", request["approval_value"])
        first = await self.service.approve(
            "phone-profile", "ha-user", approval_value=request["approval_value"],
            challenge_id=challenge["challenge_id"], signature="valid",
        )
        self.assertEqual("completed", first["status"])
        self.assertEqual(1, len(self.protocol.alarm.calls))
        second_phone_result = self.service.resolve(
            "phone-profile", "ha-user", request["approval_value"]
        )
        self.assertEqual("completed", second_phone_result["status"])
        challenge2 = self.service.challenge
        with self.assertRaisesRegex(mobile.MobilePanelApprovalError, "approval_request_completed"):
            challenge2("phone-profile", "ha-user", request["approval_value"])
        self.assertEqual("completed", self.service.status("panel-profile", "ha-user", "request-1")["status"])

    async def test_invalid_signature_and_changed_state_never_execute(self):
        request = self._request()
        challenge = self.service.challenge("phone-profile", "ha-user", request["approval_value"])
        with self.assertRaisesRegex(mobile.MobilePanelApprovalError, "invalid_action_signature"):
            await self.service.approve(
                "phone-profile", "ha-user", approval_value=request["approval_value"],
                challenge_id=challenge["challenge_id"], signature="bad",
            )
        self.assertEqual([], self.protocol.alarm.calls)
        challenge = self.service.challenge("phone-profile", "ha-user", request["approval_value"])
        self.protocol._revision += 1
        result = await self.service.approve(
            "phone-profile", "ha-user", approval_value=request["approval_value"],
            challenge_id=challenge["challenge_id"], signature="valid",
        )
        self.assertEqual("rejected", result["status"])
        self.assertEqual("approval_context_changed", result["reason_code"])
        self.assertEqual([], self.protocol.alarm.calls)

    def test_replacing_and_cancelling_requests_fail_closed(self):
        first = self._request()
        second = self.service.create(
            "panel-profile", "ha-user", action="arm_home", request_id="request-2"
        )
        replaced = self.service.resolve(
            "phone-profile", "ha-user", first["approval_value"]
        )
        self.assertEqual("replaced", replaced["status"])
        cancelled = self.service.cancel("panel-profile", "ha-user", "request-2")
        self.assertEqual("cancelled", cancelled["status"])
        resolved_cancel = self.service.resolve(
            "phone-profile", "ha-user", second["approval_value"]
        )
        self.assertEqual("cancelled", resolved_cancel["status"])

    def test_create_retry_is_idempotent_and_request_ids_are_panel_scoped(self):
        first = self._request()
        retry = self._request()
        self.assertEqual(first["approval_value"], retry["approval_value"])
        other = self.service.create(
            "panel-profile-2", "ha-user", action="disarm", request_id="request-1"
        )
        self.assertNotEqual(first["approval_value"], other["approval_value"])
        self.assertEqual(
            "pending",
            self.service.status("panel-profile-2", "ha-user", "request-1")["status"],
        )

    async def test_approver_epoch_or_key_change_before_execution_fails_closed(self):
        request = self._request()
        challenge = self.service.challenge("phone-profile", "ha-user", request["approval_value"])
        self.protocol.devices.data["devices"]["phone"]["security_epoch"] += 1
        result = await self.service.approve(
            "phone-profile", "ha-user", approval_value=request["approval_value"],
            challenge_id=challenge["challenge_id"], signature="valid",
        )
        self.assertEqual("rejected", result["status"])
        self.assertEqual("approver_context_changed", result["reason_code"])
        self.assertEqual([], self.protocol.alarm.calls)

    def test_approval_value_parser_rejects_non_base64url_text(self):
        with self.assertRaisesRegex(mobile.MobilePanelApprovalError, "approval_value_invalid"):
            self.service.resolve(
                "phone-profile", "ha-user", "RUBISE-APPROVAL:v1:" + "!" * 43
            )


if __name__ == "__main__":
    unittest.main()
