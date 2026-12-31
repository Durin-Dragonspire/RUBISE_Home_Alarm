"""A Home Assistant entity rename must not leave a sensor unprotected."""
from __future__ import annotations

import asyncio
import copy
import importlib
import sys
import types
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_entity_renames_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
renames = importlib.import_module(f"{PACKAGE}.entity_renames")

OLD, NEW = "binary_sensor.front_door", "binary_sensor.hall_door"


def _config():
    return {
        "sensor_manager": {
            "sensors": {
                "front_door_ext": {
                    "sensor_id": "front_door_ext", "sensor_name": OLD,
                    "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": OLD}}],
                },
                "other_ext": {
                    "sensor_id": "other_ext",
                    "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": f"{OLD}_2"}}],
                },
            },
            "recipes": {
                "input_adapters": [{"id": "a", "entity_id": OLD}],
                "alarm_reactions": [{"actions": [
                    {"target_id": "light.hall", "entity_id": "light.hall", "params": {}},
                ]}],
                "smart_arm_triggers": {
                    "location_aware_arming": {"profiles": [
                        {"entities": ["person.ana"], "primary_entity": "person.ana"},
                    ]},
                    "rules": [],
                },
            },
        },
        "camera_registry": {"cameras": {"c": {
            "camera_entity_id": "camera.gate",
            "controls": {"left": "button.gate_left"},
            "channels": {"m": {"source_ref": OLD}},
        }}},
        "device_capability_registry": {
            "registered_targets": {"light.hall": {"id": "light.hall", "entity_id": "light.hall"}},
            "discovery_exclusions": {"alarm_sensor": {OLD: {"entity_id": OLD}}},
        },
        "notifications": {
            "devices": {
                "notify.tablet": {"name": "Tablet", "enabled": True},
                "mobile_app_ana": {"enabled": True},
            },
            "groups": {"all": ["notify.tablet", "mobile_app_ana"]},
            "sensor_alerts": {"rules": [
                {"id": "r", "entity_ids": [OLD, NEW], "entities": [OLD], "sensor_ids": [OLD]},
            ]},
        },
        "security": {"sos": {"trigger_sources": [
            {"kind": "ha_entity_state", "config": {"entity_id": OLD}},
        ]}},
        "history": [{"entity_id": OLD}],
        "audit_log": {"entries": [{"changes": [{"after": {"entity_id": OLD}}]}]},
    }


class RenameReferencesTests(unittest.TestCase):
    def test_a_sensor_and_everything_that_uses_its_entity_follow_the_rename(self):
        data = _config()
        changes, domains = renames.rename_entity_references(data, OLD, NEW)
        sensor = data["sensor_manager"]["sensors"]["front_door_ext"]
        self.assertEqual(sensor["bindings"][0]["config"]["entity_id"], NEW)
        self.assertEqual(sensor["sensor_name"], OLD, "a chosen name is not a reference")
        self.assertEqual(data["sensor_manager"]["recipes"]["input_adapters"][0]["entity_id"], NEW)
        self.assertEqual(data["camera_registry"]["cameras"]["c"]["channels"]["m"]["source_ref"], NEW)
        self.assertEqual(data["security"]["sos"]["trigger_sources"][0]["config"]["entity_id"], NEW)
        rule = data["notifications"]["sensor_alerts"]["rules"][0]
        self.assertEqual((rule["entity_ids"], rule["entities"], rule["sensor_ids"]), ([NEW], [NEW], [NEW]))
        self.assertTrue({"sensors", "sensor_alerts", "sos"} <= domains)
        self.assertTrue(all(row["before"] == OLD and row["after"] == NEW for row in changes))

    def test_a_similar_entity_history_and_hidden_discoveries_stay_as_they_are(self):
        data = _config()
        before = copy.deepcopy(data)
        renames.rename_entity_references(data, OLD, NEW)
        self.assertEqual(
            data["sensor_manager"]["sensors"]["other_ext"],
            before["sensor_manager"]["sensors"]["other_ext"],
        )
        for section in ("history", "audit_log"):
            self.assertEqual(data[section], before[section])
        self.assertEqual(
            data["device_capability_registry"]["discovery_exclusions"],
            before["device_capability_registry"]["discovery_exclusions"],
        )

    def test_targets_keep_the_id_that_other_records_point_at(self):
        data = _config()
        renames.rename_entity_references(data, "light.hall", "light.entrance")
        target = data["device_capability_registry"]["registered_targets"]["light.hall"]
        self.assertEqual((target["id"], target["entity_id"]), ("light.hall", "light.entrance"))
        action = data["sensor_manager"]["recipes"]["alarm_reactions"][0]["actions"][0]
        self.assertEqual((action["target_id"], action["entity_id"]), ("light.hall", "light.entrance"))

        data["notifications"]["devices"]["notify.wall"] = {"auto_discovered": True, "enabled": False}
        renames.rename_entity_references(data, "notify.tablet", "notify.wall")
        self.assertEqual(data["notifications"]["devices"]["notify.tablet"]["entity_id"], "notify.wall")
        self.assertNotIn("notify.wall", data["notifications"]["devices"])
        self.assertEqual(data["notifications"]["groups"]["all"], ["notify.tablet", "mobile_app_ana"])

    def test_people_and_camera_buttons_follow(self):
        data = _config()
        renames.rename_entity_references(data, "person.ana", "person.ana_silva")
        renames.rename_entity_references(data, "button.gate_left", "button.gate_west")
        location = data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]
        self.assertEqual(location["profiles"][0], {
            "entities": ["person.ana_silva"], "primary_entity": "person.ana_silva",
        })
        self.assertEqual(data["camera_registry"]["cameras"]["c"]["controls"]["left"], "button.gate_west")

    def test_a_paused_rule_can_still_resume_and_a_removed_sensor_restore(self):
        data = _config()
        rule = data["notifications"]["sensor_alerts"]["rules"][0]
        rule["dependency_suspension"] = {
            "missing_sensor_ids": [OLD],
            "expected_sensor_fingerprint": renames._sensor_fingerprint([OLD]),
        }
        data["resource_lifecycle"] = {"tombstones": {
            "alarm_sensor:gone": {"resource_type": "alarm_sensor", "exclusion_recovery": {
                "resource": {"bindings": [{"config": {"entity_id": OLD}}]}}},
            "action_target:x": {"resource_type": "action_target", "exclusion_recovery": {
                "resource": {"entity_id": OLD}}},
        }}
        renames.rename_entity_references(data, OLD, NEW)
        self.assertEqual(rule["dependency_suspension"], {
            "missing_sensor_ids": [NEW],
            "expected_sensor_fingerprint": renames._sensor_fingerprint([NEW]),
        })
        removed = data["resource_lifecycle"]["tombstones"]
        self.assertEqual(
            removed["alarm_sensor:gone"]["exclusion_recovery"]["resource"]["bindings"][0]["config"]["entity_id"], NEW)
        self.assertEqual(removed["action_target:x"]["exclusion_recovery"]["resource"]["entity_id"], OLD)

    def test_an_entity_that_is_not_used_changes_nothing(self):
        data = _config()
        before = copy.deepcopy(data)
        self.assertEqual(renames.rename_entity_references(data, "light.x", "light.y"), ([], set()))
        self.assertEqual(data, before)


class _Storage:
    def __init__(self, data, failures=0):
        self.data = data
        self.failures = failures
        self.saves = []
        self.audits = []

    def append_config_audit(self, **entry):
        self.audits.append(entry)

    async def save(self, **kwargs):
        if self.failures:
            self.failures -= 1
            raise RuntimeError("disk")
        self.saves.append(kwargs)


class _Hass:
    def async_create_background_task(self, coro, _name):
        return asyncio.get_running_loop().create_task(coro)


def _event(old, new, **data):
    return types.SimpleNamespace(
        data={"action": "update", "old_entity_id": old, "entity_id": new, "changes": {}, **data})


class RenameManagerTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        delays = renames._RETRY_DELAYS_SECONDS
        renames._RETRY_DELAYS_SECONDS = (0, 0)
        self.addCleanup(setattr, renames, "_RETRY_DELAYS_SECONDS", delays)
        self.calls = calls = []

        class Adapters:
            def rename_entity(self, old, new):
                calls.append(("rename", old, new))

            async def async_reload(self):
                calls.append(("reload",))

        class Broken:
            async def async_reload(self):
                raise RuntimeError("recipes")

        class Alarm:
            def _watch_open_sensor_bypass(self):
                calls.append(("bypass",))

        class MQTT:
            async def async_reload(self):
                calls.append(("mqtt",))

        self.domain = {
            "event_adapters": Adapters(), "recipe_engine": Broken(), "mqtt_manager": MQTT(), "alarm_entity": Alarm(),
        }

    def _entity(self, storage):
        return storage.data["sensor_manager"]["sensors"]["front_door_ext"]["bindings"][0]["config"]["entity_id"]

    async def test_renames_are_saved_audited_and_reloaded_in_order(self):
        storage = _Storage(_config())
        manager = renames.EntityRenameManager(_Hass(), storage, self.domain)
        manager.handle_registry_event(_event(OLD, "binary_sensor.temp"))
        manager.handle_registry_event(_event("binary_sensor.temp", NEW))
        await manager._task
        self.assertEqual(self._entity(storage), NEW)
        self.assertEqual(len(storage.saves), 1)
        self.assertTrue(storage.saves[0]["emit_config_changed"])
        self.assertEqual([row["target_id"] for row in storage.audits], ["binary_sensor.temp", NEW])
        self.assertEqual(self.calls, [
            ("rename", OLD, "binary_sensor.temp"), ("rename", "binary_sensor.temp", NEW),
            ("reload",), ("mqtt",), ("bypass",),
        ])

    async def test_other_registry_changes_and_unused_entities_write_nothing(self):
        storage = _Storage(_config())
        manager = renames.EntityRenameManager(_Hass(), storage, self.domain)
        for event in (
            _event(None, OLD), _event(OLD, OLD), _event(OLD, NEW, action="remove"),
        ):
            manager.handle_registry_event(event)
        self.assertIsNone(manager._task)
        manager.handle_registry_event(_event("light.x", "light.y"))
        await manager._task
        self.assertEqual((storage.saves, storage.audits, self.calls), ([], [], []))

    async def test_a_failed_save_is_undone_and_tried_again(self):
        storage = _Storage(_config(), failures=1)
        manager = renames.EntityRenameManager(_Hass(), storage, self.domain)
        with self.assertLogs(renames._LOGGER, "WARNING"):
            manager.handle_registry_event(_event(OLD, NEW))
            await manager._task
        self.assertEqual(self._entity(storage), NEW)
        self.assertEqual(len(storage.saves), 1)

        storage = _Storage(_config(), failures=9)
        manager = renames.EntityRenameManager(_Hass(), storage, {})
        with self.assertLogs(renames._LOGGER, "ERROR"):
            manager.handle_registry_event(_event(OLD, NEW))
            await manager._task
        self.assertEqual(self._entity(storage), OLD)


if __name__ == "__main__":
    unittest.main()
