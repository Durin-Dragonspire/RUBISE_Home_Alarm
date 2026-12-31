import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

from test_mobile_protocol import (  # noqa: E402
    _Alarm,
    _Connection,
    _Hass,
    _Storage,
    device_module,
    protocol_module,
)


class MobileLocationRequestProtocolTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = _Storage()
        self.alarm = _Alarm(self.storage.data["users"][0])
        self.hass = _Hass(self.alarm)
        self.devices = device_module.MobileDeviceManager(self.hass, self.storage)
        pending = await self.devices.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
            ha_registration_id="webhook-registration-1",
        )
        await self.devices.async_assign(
            pending["device_id"], assigned_user_id="alice", usage_profile="personal"
        )
        self.protocol = protocol_module.MobileProtocolManager(
            self.hass, self.storage, self.devices
        )
        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _device_id: True,
            require_connection=lambda _connection, *, profile_id: (
                profile_id == "profile-1"
            ),
        )
        self.pushes = []

        async def send_push(record, command):
            self.pushes.append((dict(record), dict(command)))
            return True

        self.hass.data["home_alarm"]["mobile_location_notify_sender"] = send_push

    def _request(self, request_id="location-request-1"):
        return {
            "request_id": request_id,
            "profile_id": "profile-1",
            "freshness_seconds": 60,
            "accuracy_class": "high",
            "reason": "phone_departure",
            "deadline": (
                datetime.now(timezone.utc) + timedelta(minutes=2)
            ).isoformat(),
        }

    async def test_request_is_profile_bound_and_result_is_coordinate_free(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 73, "profile-1", "ha-user-1")
        command = await self.protocol.async_request_location(self._request())
        self.assertEqual("webhook-registration-1", command["device_id"])
        self.assertEqual(1, len(connection.events))
        self.assertEqual("location_request", connection.events[0][1]["event_type"])

        now = datetime.now(timezone.utc)
        payload = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": command["request_id"],
            "result": "completed",
            "source": "live_requested",
            "sample_time": now.isoformat(),
            "upload_time": now.isoformat(),
            "accuracy": 12,
        }
        result = await self.protocol.async_location_request_result(
            payload,
            "ha-user-1",
        )
        self.assertEqual("completed", result["result"])
        self.assertNotIn("gps", result)

        duplicate = await self.protocol.async_location_request_result(
            dict(payload),
            "ha-user-1",
        )
        self.assertEqual(result, duplicate)

        conflict = {
            key: value
            for key, value in payload.items()
            if key not in {"sample_time", "accuracy"}
        }
        conflict["result"] = "failed"
        with self.assertRaisesRegex(ValueError, "location_result_conflict"):
            await self.protocol.async_location_request_result(
                conflict,
                "ha-user-1",
            )

    async def test_result_rechecks_delivery_identity_and_semantics(self):
        command = await self.protocol.async_request_location(
            self._request("location-result-hardening")
        )
        now = datetime.now(timezone.utc)
        completed = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": command["request_id"],
            "result": "completed",
            "source": "push_requested",
            "sample_time": now.isoformat(),
            "upload_time": now.isoformat(),
            "accuracy": 8,
        }

        with self.assertRaisesRegex(ValueError, "incomplete_location_result"):
            await self.protocol.async_location_request_result(
                {
                    key: value
                    for key, value in completed.items()
                    if key not in {"sample_time", "accuracy"}
                },
                "ha-user-1",
            )
        with self.assertRaisesRegex(ValueError, "invalid_location_source"):
            await self.protocol.async_location_request_result(
                {**completed, "source": "live_requested"},
                "ha-user-1",
            )

        device_id = next(iter(self.devices.data["devices"]))
        self.devices.data["devices"][device_id]["ha_registration_id"] = "replacement-webhook"
        with self.assertRaisesRegex(ValueError, "location_request_device_mismatch"):
            await self.protocol.async_location_request_result(
                completed,
                "ha-user-1",
            )

    async def test_late_coordinate_free_timeout_is_accepted_within_one_day(self):
        command = await self.protocol.async_request_location(
            self._request("location-late-timeout")
        )
        now = datetime.now(timezone.utc)
        stored = self.protocol._location_requests[command["request_id"]]
        stored["created_at"] = (now - timedelta(minutes=5)).isoformat()
        stored["request"]["deadline"] = (now - timedelta(minutes=2)).isoformat()

        result = await self.protocol.async_location_request_result(
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "request_id": command["request_id"],
                "result": "timed_out",
                "source": "push_requested",
                "upload_time": now.isoformat(),
                "safe_reason": "deadline_expired",
            },
            "ha-user-1",
        )

        self.assertEqual("timed_out", result["result"])
        self.assertNotIn("sample_time", result)
        self.assertNotIn("accuracy", result)

    async def test_offline_request_uses_coordinate_free_push_fallback(self):
        command = await self.protocol.async_request_location(
            self._request("location-request-push")
        )
        self.assertEqual("location-request-push", command["request_id"])
        self.assertEqual(1, len(self.pushes))
        pushed = self.pushes[0][1]
        self.assertNotIn("gps", pushed)
        self.assertNotIn("latitude", pushed)
        self.assertEqual("rubise_mobile_location_request_v1", pushed["schema"])

    async def test_offline_request_uses_exact_rubise_ha_notify_service(self):
        device_id = next(iter(self.devices.data["devices"]))
        record = self.devices.data["devices"][device_id]
        record["native_target_id"] = "mobile_app_alice_phone"
        self.storage.data["notifications"] = {
            "devices": {
                "mobile_app_alice_phone": {
                    "service": "mobile_app_alice_phone",
                    "target_type": "rubise_native_app",
                    "mobile_app_app_id": "io.rubisehomealarm.app",
                    "mobile_app_device_id": "install-1",
                    "mobile_app_webhook_id": "webhook-registration-1",
                }
            }
        }
        entry = types.SimpleNamespace(
            entry_id="rubise-entry",
            title="Alice phone",
            data={
                "app_id": "io.rubisehomealarm.app",
                "device_id": "install-1",
                "webhook_id": "webhook-registration-1",
                "device_name": "Alice phone",
                "app_data": {
                    "push_url": "https://gateway.invalid/v1/push",
                    "push_token": "must-not-be-read",
                },
            },
        )
        self.hass.config_entries = types.SimpleNamespace(
            async_entries=lambda domain: [entry] if domain == "mobile_app" else []
        )

        class Services:
            def __init__(self):
                self.calls = []

            def async_services(self):
                return {
                    "notify": {
                        "mobile_app": object(),
                        "mobile_app_alice_phone": object(),
                    }
                }

            async def async_call(self, domain, service, payload, *, blocking=False):
                self.calls.append((domain, service, payload, blocking))

        self.hass.services = Services()
        self.hass.data["home_alarm"].pop("mobile_location_notify_sender", None)

        command = await self.protocol.async_request_location(
            self._request("location-request-ha-notify")
        )

        self.assertEqual("location-request-ha-notify", command["request_id"])
        self.assertEqual(1, len(self.hass.services.calls))
        domain, service, payload, blocking = self.hass.services.calls[0]
        self.assertEqual(("notify", "mobile_app"), (domain, service))
        self.assertEqual(["webhook-registration-1"], payload["target"])
        self.assertTrue(blocking)
        self.assertEqual(command, payload["data"]["rubise_envelope"])
        self.assertNotIn("push_url", payload)
        self.assertNotIn("push_token", payload)

    async def test_official_companion_registration_cannot_receive_rubise_location(self):
        entry = types.SimpleNamespace(
            entry_id="companion-entry",
            title="Alice phone",
            data={
                "app_id": "io.homeassistant.companion.android",
                "device_id": "install-1",
                "webhook_id": "webhook-registration-1",
                "device_name": "Alice phone",
            },
        )
        self.hass.config_entries = types.SimpleNamespace(
            async_entries=lambda domain: [entry] if domain == "mobile_app" else []
        )
        self.hass.services = types.SimpleNamespace(
            async_services=lambda: {"notify": {"mobile_app_alice_phone": object()}}
        )
        self.hass.data["home_alarm"].pop("mobile_location_notify_sender", None)

        with self.assertRaisesRegex(ValueError, "mobile_device_unreachable"):
            await self.protocol.async_request_location(
                self._request("location-request-companion-rejected")
            )

    async def test_coordinates_and_notification_only_requests_fail_closed(self):
        command = await self.protocol.async_request_location(self._request())
        with self.assertRaisesRegex(ValueError, "location_coordinates_forbidden"):
            await self.protocol.async_location_request_result(
                {
                    "schema_version": 1,
                    "profile_id": "profile-1",
                    "request_id": command["request_id"],
                    "result": "completed",
                    "source": "live_requested",
                    "upload_time": datetime.now(timezone.utc).isoformat(),
                    "gps": [38.72, -9.14],
                },
                "ha-user-1",
            )
        device_id = next(iter(self.devices.data["devices"]))
        self.devices.data["devices"][device_id]["usage_profile"] = "notification_only"
        with self.assertRaisesRegex(ValueError, "location_not_allowed"):
            await self.protocol.async_request_location(self._request("location-request-2"))
