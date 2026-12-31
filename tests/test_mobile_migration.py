from __future__ import annotations

import copy
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_mobile_migration_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    modules = {
        "const": {"DOMAIN": "home_alarm"},
        "notification_device_lifecycle": {
            "notification_target_is_active": lambda row: isinstance(row, dict)
            and row.get("lifecycle_state", "active") == "active",
            "notification_target_is_enabled": lambda row: isinstance(row, dict)
            and row.get("enabled") is True
            and row.get("lifecycle_state", "active") == "active",
        },
        "notification_targets": {
            "TARGET_MOBILE_APP": "mobile_app",
            "normalize_target_type": lambda value, **_kwargs: value or "mobile_app",
        },
        "notifications": {
            "NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES": (
                "full",
                "hide_sensitive",
                "generic",
                "hide_names",
            ),
            "NOTIFICATION_MODES": ("silent", "vibrate", "sound"),
            "NOTIFICATION_OVERRIDE_PROFILES": (
                "critical",
                "android_alarm_stream",
                "ios_critical",
            ),
            "NOTIFICATION_RECEIPT_POLICIES": (
                "automatic",
                "request",
                "disabled",
            ),
            "SEVERITY_LEVELS": ("info", "warning", "critical", "emergency"),
            "normalize_notification_lock_screen_privacy": lambda value, fallback="full": (
                value
                if value in {"full", "hide_sensitive", "generic", "hide_names"}
                else "generic"
                if value
                else fallback
            ),
            "normalize_notification_mode": lambda value, fallback=None: (
                value if value in {"silent", "vibrate", "sound"} else fallback
            ),
            "normalize_notification_receipt_policy": lambda value, fallback="automatic": (
                value
                if value in {"automatic", "request", "disabled"}
                else fallback
            ),
        },
        "smart_arm_triggers": {
            "validate_smart_arm_config_update": lambda value, _existing: copy.deepcopy(value),
        },
    }
    for name, attributes in modules.items():
        module = types.ModuleType(f"{package_name}.{name}")
        for key, value in attributes.items():
            setattr(module, key, value)
        sys.modules[module.__name__] = module

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.mobile_migration", ROOT / "mobile_migration.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


migration = _load_module()


class _Storage:
    def __init__(self):
        self.saved = []
        self.fail_save = False
        self.data = {
            "users": [{"id": "rubise-user", "name": "Alex"}],
            "notifications": {
                "devices": {
                    "mobile_app_official": {
                        "name": "Official Companion",
                        "enabled": True,
                        "available": True,
                        "target_type": "mobile_app",
                        "service": "mobile_app_official",
                        "push_token": "must-not-copy",
                        "settings": {
                            "language": "pt",
                            "notification_mode": "vibrate",
                            "severity_modes": {
                                "info": "silent",
                                "warning": "sound",
                                "critical": "sound",
                                "emergency": "sound",
                            },
                            "allow_volume_override": True,
                            "override_profile": "critical",
                            "override_severities": {"emergency": True},
                            "receipt_tracking": "request",
                            "lock_screen_privacy": "hide_sensitive",
                            "ttl": 999,
                            "channel": "official-secret-channel",
                        },
                    },
                    "mobile_app_rubise": {
                        "name": "RUBISE app",
                        "enabled": True,
                        "available": True,
                        "target_type": "mobile_app",
                        "service": "mobile_app_rubise",
                        "secure_key": "keep-destination-key",
                        "settings": {
                            "language": "en",
                            "notification_mode": "sound",
                            "ttl": 0,
                            "channel": "rubise-native",
                        },
                    },
                },
                "groups": {
                    "all": ["mobile_app_official"],
                    "security_admin": ["mobile_app_official"],
                    "other": ["unrelated"],
                },
                "message_templates": {
                    "device_overrides": {
                        "mobile_app_official": {
                            "alarm_triggered": {"title": "Official title"}
                        },
                        "mobile_app_rubise": {"old": {"title": "Old"}},
                    }
                },
            },
            "sensor_manager": {
                "recipes": {
                    "smart_arm_triggers": {
                        "enabled": True,
                        "location_aware_arming": {
                            "enabled": True,
                            "profiles": [
                                {
                                    "id": "departure-home",
                                    "name": "Leave home",
                                    "assigned_user_id": "rubise-user",
                                    "entities": [
                                        "device_tracker.official_phone",
                                        "person.alex",
                                    ],
                                    "primary_entity": "device_tracker.official_phone",
                                    "notification_target": {
                                        "devices": ["mobile_app_official"],
                                        "groups": ["security_admin"],
                                        "push_token": "must-never-be-exposed",
                                    },
                                    "location_reliability": {
                                        "stale_home_verification_enabled": True
                                    },
                                }
                            ],
                        },
                    }
                }
            },
        }

    async def save(self, **kwargs):
        if self.fail_save:
            raise RuntimeError("save_failed")
        self.saved.append(kwargs)


class _Devices:
    def require_for_connection(self, profile_id, ha_user_id):
        if profile_id != "profile-1" or ha_user_id != "ha-admin":
            raise ValueError("connection_mismatch")
        return {
            "profile_id": profile_id,
            "assigned_user_id": "rubise-user",
            "ha_registration_id": "webhook-rubise",
        }


class _Protocol:
    def _mobile_notification_target(self, _record):
        return "mobile_app_rubise"

    def _dedicated_mobile_tracker(self, _record, _domain_data):
        return "device_tracker.rubise_phone"


class _State:
    def __init__(self, *, valid=True):
        self.state = "home" if valid else "unknown"
        self.attributes = (
            {"latitude": 38.7, "longitude": -9.1} if valid else {}
        )
        self.last_updated = datetime.now(timezone.utc)


class _States:
    def __init__(self):
        self.sample = _State()

    def get(self, entity_id):
        return self.sample if entity_id == "device_tracker.rubise_phone" else None


class _SmartArm:
    def __init__(self):
        self.reloads = []

    def location_readiness(self, profile_id=None):
        return {
            "profiles": [
                {
                    "profile_id": profile_id,
                    "ready": True,
                    "status": "waiting_for_departure",
                    "reason": "waiting_for_departure",
                }
            ]
        }

    async def async_reload(self, *, preserve_location_episodes=False):
        self.reloads.append(preserve_location_episodes)


class MobileMigrationTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.storage = _Storage()
        self.smart_arm = _SmartArm()
        self.hass = types.SimpleNamespace(
            states=_States(),
            data={"home_alarm": {"smart_arm_triggers": self.smart_arm}},
        )
        self.coordinator = migration.MobileMigrationCoordinator(
            self.hass, self.storage, _Devices(), _Protocol()
        )

    async def test_notification_copy_is_preview_first_and_allowlisted(self):
        source_before = copy.deepcopy(
            self.storage.data["notifications"]["devices"]["mobile_app_official"]
        )
        preview = self.coordinator.preview_notification(
            "profile-1", "ha-admin", "mobile_app_official"
        )
        self.assertFalse(preview["preview"]["source_companion_will_be_changed"])
        self.assertEqual([], preview["preview"]["forbidden_fields_copied"])
        result = await self.coordinator.confirm_notification(
            "profile-1", "ha-admin", preview["operation_id"]
        )

        target = self.storage.data["notifications"]["devices"]["mobile_app_rubise"]
        self.assertEqual("pt", target["settings"]["language"])
        self.assertEqual("vibrate", target["settings"]["notification_mode"])
        self.assertEqual("request", target["settings"]["receipt_tracking"])
        self.assertEqual(
            "hide_sensitive", target["settings"]["lock_screen_privacy"]
        )
        self.assertEqual(0, target["settings"]["ttl"])
        self.assertEqual("rubise-native", target["settings"]["channel"])
        self.assertEqual("keep-destination-key", target["secure_key"])
        self.assertNotIn("push_token", target)
        self.assertEqual(
            source_before,
            self.storage.data["notifications"]["devices"]["mobile_app_official"],
        )
        self.assertIn(
            "mobile_app_rubise",
            self.storage.data["notifications"]["groups"]["security_admin"],
        )
        self.assertNotIn(
            "mobile_app_rubise", self.storage.data["notifications"]["groups"]["other"]
        )
        override = self.storage.data["notifications"]["message_templates"][
            "device_overrides"
        ]["mobile_app_rubise"]
        self.assertEqual({"alarm_triggered": {"title": "Official title"}}, override)
        self.assertFalse(result["source_companion_changed"])
        # Revoking this phone later offers the Companion back.
        self.assertEqual("mobile_app_official", target["migrated_from_target_id"])

    async def test_notification_preview_rejects_stale_configuration(self):
        preview = self.coordinator.preview_notification(
            "profile-1", "ha-admin", "mobile_app_official"
        )
        self.storage.data["notifications"]["devices"]["mobile_app_official"][
            "settings"
        ]["language"] = "de"
        with self.assertRaisesRegex(
            migration.MobileMigrationError, "migration_preview_stale"
        ):
            await self.coordinator.confirm_notification(
                "profile-1", "ha-admin", preview["operation_id"]
            )

    async def test_tracker_switch_requires_sample_and_preserves_profile_policy(self):
        self.hass.states.sample = _State(valid=False)
        preview = self.coordinator.preview_tracker(
            "profile-1",
            "ha-admin",
            "departure-home",
            "device_tracker.official_phone",
        )
        self.assertFalse(preview["preview"]["new_tracker_sample"]["valid"])
        with self.assertRaisesRegex(
            migration.MobileMigrationError, "new_tracker_sample_required"
        ):
            await self.coordinator.confirm_tracker(
                "profile-1", "ha-admin", preview["operation_id"]
            )

        self.hass.states.sample = _State(valid=True)
        preview = self.coordinator.preview_tracker(
            "profile-1",
            "ha-admin",
            "departure-home",
            "device_tracker.official_phone",
        )
        result = await self.coordinator.confirm_tracker(
            "profile-1", "ha-admin", preview["operation_id"]
        )
        profile = self.storage.data["sensor_manager"]["recipes"][
            "smart_arm_triggers"
        ]["location_aware_arming"]["profiles"][0]
        self.assertEqual("device_tracker.rubise_phone", profile["primary_entity"])
        self.assertEqual(
            ["device_tracker.rubise_phone", "person.alex"], profile["entities"]
        )
        self.assertEqual(
            ["mobile_app_official"], profile["notification_target"]["devices"]
        )
        self.assertTrue(
            profile["location_reliability"]["stale_home_verification_enabled"]
        )
        self.assertTrue(result["reliability_warning_preserved"])
        self.assertFalse(result["official_companion_changed"])
        self.assertEqual([False], self.smart_arm.reloads)

    async def test_notification_save_failure_rolls_back_every_change(self):
        before = copy.deepcopy(self.storage.data["notifications"])
        preview = self.coordinator.preview_notification(
            "profile-1", "ha-admin", "mobile_app_official"
        )
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.coordinator.confirm_notification(
                "profile-1", "ha-admin", preview["operation_id"]
            )
        self.assertEqual(before, self.storage.data["notifications"])

    def test_overview_labels_both_sources_without_merging(self):
        overview = self.coordinator.overview("profile-1", "ha-admin")
        self.assertEqual("Alex", overview["assigned_user"]["name"])
        self.assertEqual(
            "mobile_app_official", overview["notification_sources"][0]["id"]
        )
        self.assertEqual(
            ["device_tracker.official_phone"],
            overview["phone_departure_profiles"][0]["current_trackers"],
        )
        self.assertTrue(overview["safety"]["source_companion_unchanged"])
        route = overview["phone_departure_profiles"][0]["notification_target"]
        self.assertEqual(["mobile_app_official"], route["devices"])
        self.assertEqual(["security_admin"], route["groups"])
        self.assertNotIn("push_token", route)


if __name__ == "__main__":
    unittest.main()
