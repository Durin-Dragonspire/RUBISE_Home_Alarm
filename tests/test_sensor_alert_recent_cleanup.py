from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_storage_module():
    package_name = "_home_alarm_sensor_alert_recent_cleanup_test"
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
    dt.utcnow = lambda: datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(str(value).replace("Z", "+00:00")) if value else None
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


def _config(recent_alerts, *, max_entries=100, retention_days=30):
    return {
        "notifications": {
            "sensor_alerts": {
                "enabled": True,
                "rules": [{"id": "rule1", "name": "Night Alert"}],
                "settings": {
                    "recent_alerts": {
                        "max_entries": max_entries,
                        "retention_days": retention_days,
                    }
                },
                "runtime": {"recent_alerts": list(recent_alerts)},
            }
        }
    }


class SensorAlertRecentCleanupTests(unittest.TestCase):
    def test_prune_keeps_newest_entries_by_limit(self):
        config = _config(
            [
                {"rule_id": f"rule{i}", "ts": f"2026-06-16T10:{i:02d}:00+00:00"}
                for i in range(11)
            ],
            max_entries=10,
        )

        result = storage_module.prune_sensor_alert_recent_alerts(
            config,
            now=datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc),
        )

        recent = config["notifications"]["sensor_alerts"]["runtime"]["recent_alerts"]
        self.assertEqual([row["rule_id"] for row in recent], [f"rule{i}" for i in range(10, 0, -1)])
        self.assertEqual(result["removed_by_limit"], 1)

    def test_prune_removes_entries_older_than_retention(self):
        config = _config(
            [
                {"rule_id": "expired", "ts": "2026-06-01T12:00:00+00:00"},
                {"rule_id": "fresh", "ts": "2026-06-16T11:00:00+00:00"},
            ],
            retention_days=7,
        )

        result = storage_module.prune_sensor_alert_recent_alerts(
            config,
            now=datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc),
        )

        recent = config["notifications"]["sensor_alerts"]["runtime"]["recent_alerts"]
        self.assertEqual([row["rule_id"] for row in recent], ["fresh"])
        self.assertEqual(result["removed_expired"], 1)

    def test_malformed_timestamps_do_not_crash(self):
        config = _config(
            [
                {"rule_id": "valid", "ts": "2026-06-16T11:00:00+00:00"},
                {"rule_id": "malformed", "ts": "not-a-date"},
                "not a dict",
            ],
            max_entries=10,
        )

        result = storage_module.prune_sensor_alert_recent_alerts(
            config,
            now=datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc),
        )

        recent = config["notifications"]["sensor_alerts"]["runtime"]["recent_alerts"]
        self.assertEqual([row["rule_id"] for row in recent], ["valid", "malformed"])
        self.assertEqual(result["removed_malformed"], 1)

    def test_clear_recent_alerts_preserves_rules_and_settings(self):
        store = storage_module.AlarmStorage(None)
        store.data = _config(
            [{"rule_id": "rule1", "ts": "2026-06-16T11:00:00+00:00"}],
            max_entries=25,
            retention_days=14,
        )

        result = store.clear_sensor_alert_recent_alerts()

        sensor_alerts = store.data["notifications"]["sensor_alerts"]
        self.assertEqual(result["removed"], 1)
        self.assertEqual(sensor_alerts["runtime"]["recent_alerts"], [])
        self.assertEqual(sensor_alerts["rules"], [{"id": "rule1", "name": "Night Alert"}])
        self.assertEqual(sensor_alerts["settings"]["recent_alerts"]["max_entries"], 25)


if __name__ == "__main__":
    unittest.main()
