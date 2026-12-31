from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_companion_module():
    package_name = "_home_alarm_companion_refresh_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")
    dt.utcnow = lambda: datetime(2026, 7, 9, 12, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    homeassistant.util = util
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    history_spec = importlib.util.spec_from_file_location(
        f"{package_name}.notification_history",
        ROOT / "notification_history.py",
    )
    history_module = importlib.util.module_from_spec(history_spec)
    sys.modules[f"{package_name}.notification_history"] = history_module
    assert history_spec.loader is not None
    history_spec.loader.exec_module(history_module)

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.companion_location_refresh",
        ROOT / "companion_location_refresh.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.companion_location_refresh"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


companion_location_refresh = _load_companion_module()


class FakeStorage:
    def __init__(self):
        self.data = {"notifications": {"history": {"records": []}}}

    async def save(self, *args, **kwargs):
        return None


class FakeServices:
    def __init__(self):
        self.calls = []

    async def async_call(self, domain, service, payload, blocking=False):
        self.calls.append({
            "domain": domain,
            "service": service,
            "payload": payload,
            "blocking": blocking,
        })


class CompanionLocationRefreshTests(unittest.TestCase):
    def test_hanging_notify_call_returns_unknown_outcome(self):
        class HangingServices(FakeServices):
            async def async_call(self, domain, service, payload, blocking=False):
                self.calls.append({
                    "domain": domain,
                    "service": service,
                    "payload": payload,
                    "blocking": blocking,
                })
                await asyncio.Event().wait()

        services = HangingServices()
        hass = types.SimpleNamespace(services=services)
        storage = FakeStorage()
        previous = companion_location_refresh.LOCATION_REFRESH_DELIVERY_TIMEOUT_SECONDS
        companion_location_refresh.LOCATION_REFRESH_DELIVERY_TIMEOUT_SECONDS = 0.01
        try:
            result = asyncio.run(
                companion_location_refresh.async_request_companion_location_refresh(
                    hass,
                    storage,
                    profile={"id": "profile_1", "name": "Phone departure"},
                    entity_id="device_tracker.phone",
                    device_id="mobile_app_phone",
                    notify_service="mobile_app_phone",
                    request_id="request_timeout",
                )
            )
        finally:
            companion_location_refresh.LOCATION_REFRESH_DELIVERY_TIMEOUT_SECONDS = previous

        self.assertFalse(result["ok"])
        self.assertTrue(result["outcome_unknown"])
        self.assertEqual(
            "location_refresh_delivery_outcome_unknown", result["reason"]
        )

    def test_location_refresh_command_is_always_silent(self):
        services = FakeServices()
        hass = types.SimpleNamespace(services=services)
        storage = FakeStorage()

        result = asyncio.run(companion_location_refresh.async_request_companion_location_refresh(
            hass,
            storage,
            profile={"id": "profile_1", "name": "Phone departure"},
            entity_id="device_tracker.phone",
            device_id="mobile_app_phone",
            notify_service="notify.mobile_app_phone",
            device_name="Phone",
            reason="manual_test",
            request_id="request_1",
        ))

        self.assertTrue(result["ok"])
        self.assertEqual(len(services.calls), 1)
        call = services.calls[0]
        self.assertEqual(call["domain"], "notify")
        self.assertEqual(call["service"], "mobile_app_phone")
        payload = call["payload"]
        self.assertEqual(payload["message"], "request_location_update")
        data = payload["data"]
        self.assertEqual(data["priority"], "high")
        self.assertEqual(data["ttl"], 30)
        self.assertEqual(data["visibility"], "secret")
        self.assertEqual(data["channel"], "silent")
        self.assertEqual(data["push"]["sound"], "none")
        self.assertFalse(data["android"]["notification"]["default_vibrate_timings"])
        self.assertIs(data["confirmation"], True)

    def test_debug_location_refresh_command_uses_long_ttl(self):
        services = FakeServices()
        hass = types.SimpleNamespace(services=services)
        storage = FakeStorage()

        result = asyncio.run(companion_location_refresh.async_request_companion_location_refresh(
            hass,
            storage,
            profile={"id": "profile_1", "name": "Phone departure"},
            entity_id="device_tracker.phone",
            device_id="mobile_app_phone",
            notify_service="mobile_app_phone",
            mode="full_debug",
            command="command_update_sensors",
            command_stage="sensor_update_fallback",
            request_id="request_2",
        ))

        self.assertTrue(result["ok"])
        self.assertEqual(result["command"], "command_update_sensors")
        self.assertEqual(result["command_stage"], "sensor_update_fallback")
        self.assertEqual(result["ttl_seconds"], 120)
        payload = services.calls[0]["payload"]
        self.assertEqual(payload["message"], "command_update_sensors")
        self.assertEqual(payload["data"]["ttl"], 120)
        self.assertEqual(payload["data"]["priority"], "high")
        self.assertEqual(payload["data"]["visibility"], "secret")

    def test_high_accuracy_command_is_silent_and_scoped(self):
        services = FakeServices()
        hass = types.SimpleNamespace(services=services)
        storage = FakeStorage()

        result = asyncio.run(companion_location_refresh.async_request_companion_location_refresh(
            hass,
            storage,
            profile={"id": "profile_1", "name": "Phone departure"},
            entity_id="device_tracker.phone",
            device_id="mobile_app_phone",
            notify_service="mobile_app_phone",
            mode="full_debug",
            command="command_high_accuracy_mode",
            command_stage="android_high_accuracy_on",
            high_accuracy_action="force_on",
            request_id="request_3",
        ))

        self.assertTrue(result["ok"])
        payload = services.calls[0]["payload"]
        self.assertEqual(payload["message"], "command_high_accuracy_mode")
        self.assertEqual(payload["data"]["command"], "force_on")
        self.assertEqual(payload["data"]["push"]["sound"], "none")
        self.assertIs(payload["data"]["confirmation"], True)


if __name__ == "__main__":
    unittest.main()
