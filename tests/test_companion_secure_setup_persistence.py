from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_notifications_module():
    package_name = "_home_alarm_secure_setup_persistence_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class HomeAssistant:
        pass

    class Event:
        pass

    class Context:
        def __init__(self, user_id=None):
            self.user_id = user_id

    core.HomeAssistant = HomeAssistant
    core.Event = Event
    core.Context = Context
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.notifications",
        ROOT / "notifications.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.notifications"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


notifications = _load_notifications_module()


class _Storage:
    def __init__(self, device_id, device):
        self.data = {
            "users": [{"id": "alice", "name": "Alice", "enabled": True, "pin_hash": "x"}],
            "notifications": {
                "devices": {device_id: device},
                "actionable": {
                    "enabled": True,
                    "default_protected_action_policy": "secure_device_with_pin_fallback",
                    "runtime": {"actions": {}},
                },
            },
        }

    def find_user_by_id(self, user_id):
        return next((row for row in self.data["users"] if row["id"] == user_id), None)

    def evaluate_user_access_window(self, user):
        return {"allowed": bool(user)}


def _pixel(*, source="service_name", available=True, enabled=True, secure=True):
    return {
        "name": "Pixel 9",
        "service": "mobile_app_pixel_9",
        "target_type": "mobile_app",
        "enabled": enabled,
        "available": available,
        "lifecycle_state": "active",
        "settings": {"platform_override": "android"},
        "runtime": {
            "detected_platform": "android",
            "detected_platform_source": source,
        },
        "companion_security": {
            "assigned_user_id": "alice",
            "usage_profile": "personal",
            "secure_action_enabled": secure,
            "default_policy": "secure_device_with_pin_fallback",
            "pin_fallback": False,
            "action_overrides": {},
        },
    }


class CompanionSecureSetupPersistenceTests(unittest.TestCase):
    def test_service_name_pixel_is_supported_at_setup(self):
        device = _pixel(source="service_name")
        self.assertEqual(
            "supported",
            notifications.companion_secure_action_capability("mobile_app_pixel_9", device),
        )

    def test_setup_stamp_keeps_capability_when_registry_later_misses(self):
        device = _pixel(source="unknown")
        device["runtime"]["detected_platform"] = "unknown"
        storage = _Storage("mobile_app_pixel_9", device)
        notifications.stamp_companion_secure_setup(
            storage, "mobile_app_pixel_9", device, enabled=True
        )
        device["runtime"]["detected_platform_source"] = "unknown"
        self.assertTrue(device["runtime"]["supports_authenticated_actions"])
        self.assertEqual(
            "supported",
            notifications.companion_secure_action_capability("mobile_app_pixel_9", device),
        )
        self.assertTrue(device["companion_security"]["setup_readiness"]["ready"])

    def test_second_notification_stays_secure_when_live_capability_is_unknown(self):
        hass = types.SimpleNamespace(data={})
        device = _pixel(source="unknown")
        device["runtime"]["supports_authenticated_actions"] = True
        storage = _Storage("mobile_app_pixel_9", device)
        action_id, method, _resolution = notifications._register_secure_notification_action(
            hass,
            storage,
            device_id="mobile_app_pixel_9",
            device=device,
            logical_action="disarm",
            kind="alarm_disarm_pin",
            event_type="alarm_triggered",
            expiration_seconds=600,
            incident_id="incident-1",
        )
        self.assertEqual("secure_device", method)
        self.assertTrue(str(action_id).startswith(notifications.SECURE_ACTION_PREFIX))

    def test_pin_fallback_only_when_transport_is_dead(self):
        hass = types.SimpleNamespace(data={})
        device = _pixel(source="service_name", available=False)
        device["runtime"]["supports_authenticated_actions"] = True
        storage = _Storage("mobile_app_pixel_9", device)
        action_id, method, resolution = notifications._register_secure_notification_action(
            hass,
            storage,
            device_id="mobile_app_pixel_9",
            device=device,
            logical_action="disarm",
            kind="alarm_disarm_pin",
            event_type="alarm_triggered",
            expiration_seconds=600,
            incident_id="incident-1",
        )
        self.assertTrue(resolution.get("fallback"))
        self.assertEqual("rubise_pin", method)
        self.assertTrue(action_id)
        self.assertFalse(str(action_id).startswith(notifications.SECURE_ACTION_PREFIX))

    def test_unknown_capability_alone_does_not_use_pin(self):
        hass = types.SimpleNamespace(data={})
        device = _pixel(source="unknown")
        device["runtime"]["detected_platform"] = "unknown"
        device["companion_security"]["secure_action_enabled"] = True
        storage = _Storage("mobile_app_pixel_9", device)
        _action_id, method, _resolution = notifications._register_secure_notification_action(
            hass,
            storage,
            device_id="mobile_app_pixel_9",
            device=device,
            logical_action="disarm",
            kind="alarm_disarm_pin",
            event_type="alarm_triggered",
            expiration_seconds=600,
        )
        self.assertEqual("secure_device", method)

    def test_catalog_reuses_setup_snapshot_instead_of_live_miss(self):
        device = _pixel(source="service_name")
        storage = _Storage("mobile_app_pixel_9", device)
        notifications.stamp_companion_secure_setup(
            storage, "mobile_app_pixel_9", device, enabled=True
        )
        device["available"] = False
        frozen = notifications.companion_device_readiness(
            storage, "mobile_app_pixel_9", device
        )
        live = notifications.companion_device_readiness(
            storage, "mobile_app_pixel_9", device, live=True
        )
        self.assertTrue(frozen["ready"])
        self.assertFalse(live["ready"])
        self.assertFalse(live["checks"]["target_available"])


if __name__ == "__main__":
    unittest.main()
