from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_storage_module():
    package_name = "_home_alarm_temporary_access_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class FakeStore:
        def __init__(self, *_args, **_kwargs):
            self.saved = None

        async def async_load(self):
            return None

        async def async_save(self, data):
            self.saved = data

    helpers_storage.Store = FakeStore
    dt.utcnow = lambda: datetime(2026, 6, 25, 8, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(str(value)) if value else None
    helpers.storage = helpers_storage
    util.dt = dt
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.storage"] = helpers_storage
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.storage",
        ROOT / "storage.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.storage"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


storage_module = _load_storage_module()


class _FakeHass:
    class config:
        time_zone = "Europe/Lisbon"


class TemporaryAccessStorageTests(unittest.TestCase):
    def setUp(self):
        self.store = storage_module.AlarmStorage(_FakeHass())
        self.store.data = {}

    def test_input_timezone_is_parse_context_but_persisted_timezone_follows_ha(self):
        access = self.store.normalize_temporary_access({
            "enabled": True,
            "starts_at": "2026-06-25T08:00",
            "ends_at": "2026-06-25T09:00",
            "timezone": "America/New_York",
        })
        self.assertEqual(access["timezone"], "Europe/Lisbon")
        self.assertEqual(access["starts_at"], "2026-06-25T12:00:00+00:00")


    def test_normalizes_local_window_to_utc_and_computes_boundaries(self):
        access = self.store.normalize_temporary_access(
            {
                "enabled": True,
                "starts_at": "2026-06-25T08:00",
                "ends_at": "2026-06-25T17:30",
                "timezone": "Europe/Lisbon",
            }
        )
        user = {"id": "guest_cleaner", "enabled": True, "temporary_access": access}

        self.assertEqual(access["starts_at"], "2026-06-25T07:00:00+00:00")
        self.assertEqual(access["ends_at"], "2026-06-25T16:30:00+00:00")

        scheduled = self.store.evaluate_user_access_window(
            user,
            datetime(2026, 6, 25, 6, 59, 59, tzinfo=timezone.utc),
        )
        self.assertFalse(scheduled["allowed"])
        self.assertEqual(scheduled["status"], "scheduled")
        self.assertEqual(scheduled["reason"], "temporary_access_scheduled")

        active = self.store.evaluate_user_access_window(
            user,
            datetime(2026, 6, 25, 7, 0, tzinfo=timezone.utc),
        )
        self.assertTrue(active["allowed"])
        self.assertEqual(active["status"], "active")

        expired = self.store.evaluate_user_access_window(
            user,
            datetime(2026, 6, 25, 16, 30, tzinfo=timezone.utc),
        )
        self.assertFalse(expired["allowed"])
        self.assertEqual(expired["status"], "expired")
        self.assertEqual(expired["reason"], "temporary_access_expired")

    def test_disabled_user_status_overrides_temporary_window(self):
        access = self.store.normalize_temporary_access(
            {
                "enabled": True,
                "starts_at": "2026-06-25T08:00",
                "ends_at": "2026-06-25T17:30",
                "timezone": "Europe/Lisbon",
            }
        )
        user = {"id": "guest_cleaner", "enabled": False, "temporary_access": access}

        result = self.store.evaluate_user_access_window(
            user,
            datetime(2026, 6, 25, 9, 0, tzinfo=timezone.utc),
        )

        self.assertFalse(result["allowed"])
        self.assertEqual(result["status"], "disabled")
        self.assertEqual(result["reason"], "user_disabled")

    def test_temporary_access_requires_valid_end_after_start(self):
        with self.assertRaisesRegex(ValueError, "temporary_access_end_required"):
            self.store.normalize_temporary_access(
                {"enabled": True, "starts_at": "2026-06-25T08:00", "timezone": "Europe/Lisbon"}
            )

        with self.assertRaisesRegex(ValueError, "temporary_access_invalid_range"):
            self.store.normalize_temporary_access(
                {
                    "enabled": True,
                    "starts_at": "2026-06-25T17:30",
                    "ends_at": "2026-06-25T08:00",
                    "timezone": "Europe/Lisbon",
                }
            )

    def test_expired_user_pin_still_resolves_for_access_denial(self):
        access = self.store.normalize_temporary_access(
            {
                "enabled": True,
                "starts_at": "2026-06-25T08:00",
                "ends_at": "2026-06-25T09:00",
                "timezone": "Europe/Lisbon",
            }
        )
        user = {
            "id": "guest_cleaner",
            "name": "Cleaner",
            "enabled": True,
            "pin_hash": storage_module.hash_pin("2468"),
            "temporary_access": access,
        }
        self.store.data = {"users": [user]}

        resolved = self.store.find_user_by_pin("2468")

        self.assertEqual(resolved["id"], "guest_cleaner")
        result = self.store.evaluate_user_access_window(
            resolved,
            datetime(2026, 6, 25, 8, 0, tzinfo=timezone.utc),
        )
        self.assertFalse(result["allowed"])
        self.assertEqual(result["reason"], "temporary_access_expired")

    def test_authorized_admin_pin_rejects_inactive_temporary_admins(self):
        def admin(user_id, pin, temporary_access=None):
            return {
                "id": user_id,
                "name": user_id,
                "role": "admin",
                "enabled": True,
                "pin_hash": storage_module.hash_pin(pin),
                "temporary_access": temporary_access or {"enabled": False},
            }

        permanent = admin("permanent", "1111")
        active = admin(
            "active",
            "2222",
            {
                "enabled": True,
                "starts_at": "2026-06-25T07:00:00+00:00",
                "ends_at": "2026-06-25T09:00:00+00:00",
                "timezone": "UTC",
            },
        )
        expired = admin(
            "expired",
            "3333",
            {
                "enabled": True,
                "starts_at": "2026-06-25T06:00:00+00:00",
                "ends_at": "2026-06-25T07:30:00+00:00",
                "timezone": "UTC",
            },
        )
        scheduled = admin(
            "scheduled",
            "4444",
            {
                "enabled": True,
                "starts_at": "2026-06-25T09:00:00+00:00",
                "ends_at": "2026-06-25T10:00:00+00:00",
                "timezone": "UTC",
            },
        )
        self.store.data = {"users": [permanent, active, expired, scheduled]}

        self.assertEqual(
            "permanent", self.store.find_authorized_admin_by_pin("1111")["id"]
        )
        self.assertEqual(
            "active", self.store.find_authorized_admin_by_pin("2222")["id"]
        )
        self.assertIsNone(self.store.find_authorized_admin_by_pin("3333"))
        self.assertIsNone(self.store.find_authorized_admin_by_pin("4444"))

    def test_permanent_admin_count_excludes_temporary_admins(self):
        self.store.data = {
            "users": [
                {"id": "permanent", "role": "admin", "enabled": True},
                {
                    "id": "temporary",
                    "role": "admin",
                    "enabled": True,
                    "temporary_access": {
                        "enabled": True,
                        "starts_at": "2026-06-25T07:00:00+00:00",
                        "ends_at": "2026-06-25T09:00:00+00:00",
                    },
                },
                {"id": "disabled", "role": "admin", "enabled": False},
            ]
        }

        self.assertEqual(1, self.store.count_permanent_admins())
        self.assertTrue(self.store.is_permanent_admin(self.store.data["users"][0]))
        self.assertFalse(self.store.is_permanent_admin(self.store.data["users"][1]))

    def test_config_lock_admin_pin_requires_permanent_admin(self):
        storage_module = sys.modules[self.store.__class__.__module__]
        self.store.data = {
            "users": [
                {
                    "id": "temporary",
                    "role": "admin",
                    "enabled": True,
                    "pin_hash": storage_module.hash_pin("2222"),
                    "temporary_access": {"enabled": True},
                }
            ]
        }

        self.assertFalse(self.store.config_lock_has_enabled_admin_pin())
        self.store.data["users"].append({
            "id": "permanent",
            "role": "admin",
            "enabled": True,
            "pin_hash": storage_module.hash_pin("1111"),
        })
        self.assertTrue(self.store.config_lock_has_enabled_admin_pin())

    def test_rejects_nonexistent_spring_forward_wall_time(self):
        with self.assertRaisesRegex(ValueError, "temporary_access_nonexistent_local_time"):
            self.store.normalize_temporary_access(
                {
                    "enabled": True,
                    "starts_at": "2026-03-29T01:30",
                    "ends_at": "2026-03-29T03:00",
                    "timezone": "Europe/Lisbon",
                }
            )

    def test_temporary_access_rejects_string_booleans(self):
        for field in (
            "enabled",
            "notify_on_start",
            "notify_before_expiry",
            "notify_on_expiry",
        ):
            with self.subTest(field=field):
                with self.assertRaisesRegex(
                    ValueError,
                    rf"temporary_access_{field}_must_be_boolean",
                ):
                    self.store.normalize_temporary_access({field: "false"})

    def test_false_temporary_access_flags_remain_false(self):
        access = self.store.normalize_temporary_access(
            {
                "enabled": False,
                "notify_on_start": False,
                "notify_before_expiry": False,
                "notify_on_expiry": False,
            }
        )

        self.assertFalse(access["enabled"])
        self.assertFalse(access["notify_on_start"])
        self.assertFalse(access["notify_before_expiry"])
        self.assertFalse(access["notify_on_expiry"])

    def test_fall_back_fold_never_widens_temporary_access(self):
        access = self.store.normalize_temporary_access(
            {
                "enabled": False,
                "starts_at": "2026-10-25T01:15",
                "ends_at": "2026-10-25T01:45",
                "timezone": "Europe/Lisbon",
            }
        )
        self.assertEqual(access["starts_at"], "2026-10-25T01:15:00+00:00")
        self.assertEqual(access["ends_at"], "2026-10-25T00:45:00+00:00")
        with self.assertRaisesRegex(ValueError, "temporary_access_invalid_range"):
            self.store.normalize_temporary_access(
                {
                    "enabled": True,
                    "starts_at": "2026-10-25T01:15",
                    "ends_at": "2026-10-25T01:45",
                    "timezone": "Europe/Lisbon",
                }
            )

if __name__ == "__main__":
    unittest.main()
