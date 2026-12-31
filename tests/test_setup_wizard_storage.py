from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_storage_module():
    package_name = "_home_alarm_setup_wizard_storage_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class FakeStore:
        values = {}

        def __init__(self, *_args, **_kwargs):
            self.key = str(_args[2]) if len(_args) > 2 else str(id(self))

        @property
        def saved(self):
            return self.values.get(self.key)

        @saved.setter
        def saved(self, value):
            self.values[self.key] = value

        async def async_load(self):
            return self.saved

        async def async_save(self, data):
            self.saved = data

        async def async_remove(self):
            self.values.pop(self.key, None)

    helpers_storage.Store = FakeStore
    dt.utcnow = lambda: datetime(2026, 6, 3, 12, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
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


class SetupWizardStorageTests(unittest.TestCase):
    def test_setup_wizard_schema_is_added_without_dropping_progress(self):
        store = storage_module.AlarmStorage(None)
        store.data = {
            "setup_wizard": {
                "completed_at": "2026-06-01T10:00:00+00:00",
                "last_step": 5,
                "completed_steps": ["users"],
                "skipped_steps": ["actions"],
                "notification_test": {"ok": True},
                "reviewed_tabs": {"rf_bridge": "2026-06-01T11:00:00+00:00"},
            }
        }

        setup = store.get_setup_wizard()

        self.assertEqual(setup["completed_steps"], ["users"])
        self.assertEqual(setup["skipped_steps"], ["actions"])
        self.assertEqual(setup["last_step"], "5")
        self.assertIsNone(setup["dismissed_at"])
        self.assertIsNone(setup["readiness_snapshot"])
        self.assertEqual(setup["notification_test"], {"ok": True})
        self.assertIsNone(setup["action_test"])
        self.assertEqual(setup["reviewed_tabs"], {"rf_bridge": "2026-06-01T11:00:00+00:00"})

    def test_setup_wizard_schema_handles_missing_block(self):
        store = storage_module.AlarmStorage(None)
        store.data = {}

        setup = store.get_setup_wizard()

        self.assertIn("setup_wizard", store.data)
        self.assertIsNone(setup["completed_at"])
        self.assertEqual(setup["completed_steps"], [])
        self.assertEqual(setup["skipped_steps"], [])
        self.assertEqual(setup["reviewed_tabs"], {})


if __name__ == "__main__":
    unittest.main()
