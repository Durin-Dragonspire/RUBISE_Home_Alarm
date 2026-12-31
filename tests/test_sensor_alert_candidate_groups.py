"""Alert-only sensors are offered in the group of the source they come from."""
import ast
import asyncio
import sys
import types
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

API = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py"


def _load():
    tree = ast.parse(API.read_text(encoding="utf-8"))
    node = next(n for n in tree.body if getattr(n, "name", "") == "_build_sensor_alert_candidates")
    registry = SimpleNamespace(async_get=lambda _id: None)
    helpers = types.ModuleType("homeassistant.helpers")
    helpers.entity_registry = helpers.device_registry = SimpleNamespace(async_get=lambda _hass: registry)
    registrations = types.ModuleType("alert_groups_test.mobile_ha_registrations")
    registrations.hidden_app_entities = lambda _hass, _data: (set(), set())
    package = types.ModuleType("alert_groups_test")
    package.__path__ = []
    namespace = {
        "__package__": "alert_groups_test", "HomeAssistant": object,
        "ALERT_ONLY_ZONE": "__alert_only__", "SOS_ZONE": "__sos__",
        "is_integrated_rf_bridge_sensor": lambda sensor: sensor["source"] == "rf",
        "_card_sensor_source": lambda sensor: sensor["source"],
    }
    exec(compile(ast.Module([node], []), str(API), "exec"), namespace)
    modules = {
        "homeassistant": types.ModuleType("homeassistant"), "homeassistant.helpers": helpers,
        "alert_groups_test": package, "alert_groups_test.mobile_ha_registrations": registrations,
    }
    return namespace["_build_sensor_alert_candidates"], modules


class SensorAlertCandidateGroupTests(unittest.TestCase):
    def test_alert_only_sensors_stay_with_their_source(self):
        build, modules = _load()
        sources = {"leak": "ha_entity", "smoke": "mqtt", "gas": "rf", "odd": "custom", "door": "ha_entity"}
        storage = SimpleNamespace(data={
            "zones": {"__alert_only__": {"name": "Alert-only", "sensors": ["leak", "smoke", "gas"]}},
            "sensor_manager": {"sensors": {
                key: {"sensor_name": key, "source": source} for key, source in sources.items()
            }},
        })
        hass = SimpleNamespace(states=SimpleNamespace(async_all=lambda _domain: []))
        with patch.dict(sys.modules, modules):
            managed = asyncio.run(build(hass, storage))["managed"]
        groups = {name: sorted(row["sensor_id"] for row in rows) for name, rows in managed.items() if rows}
        self.assertEqual(
            groups, {"ha_entity": ["door", "leak"], "mqtt": ["smoke"], "rf_bridge": ["gas"], "custom": ["odd"]})
        self.assertTrue(next(row for row in managed["mqtt"])["alert_only"])


if __name__ == "__main__":
    unittest.main()
