from __future__ import annotations

import types
import unittest

from tests.test_smart_arm_triggers import smart_arm


class _MobileProtocol:
    def __init__(self, webhook_id: str = "webhook-1") -> None:
        self.devices = types.SimpleNamespace(
            data={
                "devices": {
                    "mobile-1": {
                        "profile_id": "profile-1",
                        "ha_registration_id": webhook_id,
                        "status": "active",
                        "usage_profile": "personal",
                    }
                }
            }
        )
        self.requests = []

    async def async_request_location(self, request):
        self.requests.append(dict(request))
        return dict(request)

    def location_request_status(self, request_id):
        return {
            "request_id": request_id,
            "status": "completed",
            "result": {
                "request_id": request_id,
                "result": "completed",
                "source": "live_requested",
                "upload_time": "2026-06-01T12:00:01+00:00",
            },
        }


class SmartArmNativeLocationTests(unittest.IsolatedAsyncioTestCase):
    def _manager(self, mobile, configured_webhook="webhook-1"):
        storage = types.SimpleNamespace(
            data={
                "notifications": {
                    "devices": {
                        "mobile_app_phone": {
                            "service": "notify.mobile_app_phone",
                            "enabled": True,
                            "webhook_id": configured_webhook,
                        }
                    }
                }
            }
        )
        hass = types.SimpleNamespace(
            data={"home_alarm": {"mobile_protocol_manager": mobile}}
        )
        return smart_arm.SmartArmTriggerManager(hass, storage, object())

    async def test_exact_personal_registration_uses_native_protocol(self):
        mobile = _MobileProtocol()
        manager = self._manager(mobile)
        companion_calls = []
        original = smart_arm._async_request_companion_location_refresh

        async def companion(*args, **kwargs):
            companion_calls.append((args, kwargs))
            return {"ok": True}

        smart_arm._async_request_companion_location_refresh = companion
        try:
            pending = {}
            result = await manager._send_location_refresh_stage(
                {},
                pending,
                {
                    "device_id": "mobile_app_phone",
                    "notify_service": "mobile_app_phone",
                },
                entity_id="device_tracker.phone",
                reason="stale_home",
                request_id="location_refresh_123",
                response_window_seconds=30,
                mode="runtime",
                command="request_location_update",
                command_stage="primary_location_update",
                ttl_seconds=30,
            )
        finally:
            smart_arm._async_request_companion_location_refresh = original

        self.assertEqual("rubise_mobile_protocol", result["transport"])
        self.assertEqual(1, len(mobile.requests))
        self.assertFalse(companion_calls)
        feedback = manager._location_refresh_command_feedback(pending)
        self.assertTrue(feedback["command_acknowledged"])
        self.assertEqual("completed", feedback["rubise_mobile_result"]["result"])

    async def test_nonmatching_webhook_preserves_companion_path(self):
        mobile = _MobileProtocol(webhook_id="different-webhook")
        manager = self._manager(mobile)
        companion_calls = []
        original = smart_arm._async_request_companion_location_refresh

        async def companion(*args, **kwargs):
            companion_calls.append((args, kwargs))
            return {"ok": True, "delivery_id": "official-companion"}

        smart_arm._async_request_companion_location_refresh = companion
        try:
            result = await manager._send_location_refresh_stage(
                {},
                {},
                {
                    "device_id": "mobile_app_phone",
                    "notify_service": "mobile_app_phone",
                },
                entity_id="device_tracker.phone",
                reason="stale_home",
                request_id="location_refresh_456",
                response_window_seconds=30,
                mode="runtime",
                command="request_location_update",
                command_stage="primary_location_update",
                ttl_seconds=30,
            )
        finally:
            smart_arm._async_request_companion_location_refresh = original

        self.assertEqual("official-companion", result["delivery_id"])
        self.assertEqual(1, len(companion_calls))
        self.assertFalse(mobile.requests)


if __name__ == "__main__":
    unittest.main()
