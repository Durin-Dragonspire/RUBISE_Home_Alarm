"""API validation for MQTT binding extras, command format and sensor import."""
from __future__ import annotations

import ast
import copy
import types
import unittest
from pathlib import Path

import mqtt_runtime
from notification_device_lifecycle import security_admin_fallback_target_ids

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API = ROOT / "api.py"
FUNCTIONS = {
    "_reject_unknown_keys", "_mqtt_topic_is_valid", "_mqtt_effective_topics", "_mqtt_binding_topic_conflicts",
    "_validate_mqtt_binding_extras", "_validate_mqtt_binding", "_validate_mqtt_sensor_import",
    "_validate_mqtt_config", "_validate_mqtt_update_payload",
    "_validate_sensor_protection", "_apply_sensor_protection",
}
CONSTANTS = {
    "_MQTT_BINDING_INT_LIMITS", "_MQTT_BINDING_PATH_KEYS", "_MQTT_IMPORT_SENSOR_TYPES",
    "_MQTT_IMPORT_MAX_SENSORS", "_MQTT_DISCOVERY_SENSOR_SOURCE_KEYS",
}


def load_api():
    tree = ast.parse(API.read_text(encoding="utf-8"))
    const_tree = ast.parse((ROOT / "const.py").read_text(encoding="utf-8"))
    defaults = next(
        ast.literal_eval(node.value) for node in const_tree.body
        if isinstance(node, ast.AnnAssign) and getattr(node.target, "id", "") == "DEFAULT_MQTT_CONFIG"
    )
    namespace = {
        "_error": lambda message, status=400: {"error": message, "status": status},
        "_no_cache_json": lambda data, status=200: {**data, "status": status},
        "DEFAULT_MQTT_CONFIG": defaults,
        "output_topic_conflict": mqtt_runtime.output_topic_conflict,
        "_mqtt_binding_filters_overlap": mqtt_runtime.binding_filters_overlap,
        "_MQTT_COMMAND_PROTOCOLS": mqtt_runtime.COMMAND_PROTOCOLS,
        "_MQTT_COMPAT_COMMAND_PAYLOAD_KEYS": mqtt_runtime.COMPAT_COMMAND_PAYLOAD_KEYS,
        "_MQTT_STATE_PAYLOAD_KEYS": mqtt_runtime.STATE_PAYLOAD_KEYS,
        "_validate_mqtt_payload_names": mqtt_runtime.validate_payload_names,
        "copy": copy,
        "ZONE_SOURCE_USER": "user",
        "UNASSIGNED_ZONE": "_unassigned",
        "SOS_ZONE": "_sos",
        "ALERT_ONLY_ZONE": "__alert_only__",
        "utcnow": lambda: __import__("datetime").datetime(2026, 10, 1, tzinfo=__import__("datetime").timezone.utc),
        "reconcile_sensor_alert_dependency_suspensions": lambda data, **kwargs: None,
        "security_admin_fallback_target_ids": security_admin_fallback_target_ids,
        "_normalize_simple_sensor_alert_rule": lambda rule, storage, hass=None, existing_ids=None: dict(rule),
    }
    nodes = []
    for node in tree.body:
        if isinstance(node, ast.FunctionDef) and node.name in FUNCTIONS:
            nodes.append(node)
        elif isinstance(node, (ast.Assign, ast.AnnAssign)):
            targets = node.targets if isinstance(node, ast.Assign) else [node.target]
            if any(getattr(target, "id", "") in CONSTANTS for target in targets):
                nodes.append(node)
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(API), "exec"), namespace)
    namespace["defaults"] = defaults
    return namespace


API_NS = load_api()


def binding(**config):
    base = {"topic": "zigbee2mqtt/Front Door", "payload_format": "json", "json_state_path": "contact",
            "open_payloads": ["false"], "closed_payloads": ["true"]}
    base.update(config)
    return {"kind": "mqtt_state", "enabled": True, "id": "b", "config": base}


class BindingValidationTests(unittest.TestCase):
    def setUp(self):
        self.mqtt = copy.deepcopy(API_NS["defaults"])
        self.validate = lambda item: API_NS["_validate_mqtt_binding"](item, self.mqtt)

    def test_guided_setup_fields_are_accepted(self):
        self.assertIsNone(self.validate(binding(
            retrigger_seconds=2, auto_clear_seconds=5, preset="zigbee2mqtt", battery_path="battery",
            battery_low_path="battery_low", battery_ok_path="battery_ok", battery_low_threshold=20,
            tamper_path="tamper", signal_path="linkquality", supervision_hours=24,
            availability={"topic": "zigbee2mqtt/Front Door/availability", "online_payloads": ["online"],
                          "offline_payloads": ["offline"], "json_path": "state"},
        )))

    def test_extras_are_bounded(self):
        for bad in ({"retrigger_seconds": 3601}, {"auto_clear_seconds": -1}, {"supervision_hours": True},
                    {"battery_low_threshold": 101}, {"battery_path": 5}, {"preset": "x" * 65},
                    {"availability": {"topic": "a/#", "online_payloads": ["on"], "offline_payloads": ["off"]}},
                    {"availability": {"topic": "zigbee2mqtt/Front Door", "online_payloads": ["on"], "offline_payloads": ["off"]}},
                    {"availability": {"topic": "t/a", "online_payloads": [], "offline_payloads": ["off"]}},
                    {"availability": {"topic": "t/a", "online_payloads": ["on"], "offline_payloads": ["off"], "extra": 1}}):
            with self.subTest(bad=bad):
                self.assertIsNotNone(self.validate(binding(**bad)))

    def test_match_ids_may_be_a_short_list_of_strings(self):
        self.assertIsNone(self.validate(binding(json_sensor_id_path="value", match_sensor_id=["1111", "2222"])))
        for bad in ([], ["1"] * 9, [1], [""]):
            with self.subTest(bad=bad):
                self.assertIsNotNone(self.validate(binding(json_sensor_id_path="value", match_sensor_id=bad)))


class CommandFormatValidationTests(unittest.TestCase):
    def candidate(self, **commands):
        mqtt = copy.deepcopy(API_NS["defaults"])
        mqtt["commands"].update(commands)
        return mqtt

    def test_protocol_and_payload_names(self):
        validate = API_NS["_validate_mqtt_config"]
        self.assertIsNone(validate(self.candidate(protocol="compatible", payloads={"arm_away": "away"})))
        self.assertIsNotNone(validate(self.candidate(protocol="loose")))
        self.assertIsNotNone(validate(self.candidate(payloads={"arm_away": "x", "disarm": "X"})))
        mqtt = self.candidate()
        mqtt["state_payloads"] = {"armed_away": "ARMED_AWAY"}
        self.assertIsNone(validate(mqtt))
        mqtt["state_payloads"] = {"exploded": "BOOM"}
        self.assertIsNotNone(validate(mqtt))

    def test_update_payload_allows_the_new_keys(self):
        validate = API_NS["_validate_mqtt_update_payload"]
        self.assertIsNone(validate({"commands": {"protocol": "compatible", "payloads": {}}, "state_payloads": {}}))
        self.assertIsNotNone(validate({"commands": {"nonsense": 1}}))


class SensorImportValidationTests(unittest.TestCase):
    def setUp(self):
        self.sensors = {"hall": {"sensor_id": "hall", "bindings": [
            {"kind": "mqtt_state", "config": {"topic": "home/gw/433toMQTT", "payload_format": "json",
                                              "json_state_path": "value", "json_sensor_id_path": "value",
                                              "match_sensor_id": "1111", "active_payloads": ["1111"]}},
        ]}}
        self.storage = types.SimpleNamespace(data={"sensor_manager": {"sensors": self.sensors}})
        self.mqtt = copy.deepcopy(API_NS["defaults"])
        self.validate = lambda items: API_NS["_validate_mqtt_sensor_import"](self.storage, items, self.mqtt)

    def item(self, sensor_id="front_door", **config):
        return {"sensor_id": sensor_id, "sensor_name": "Front door", "sensor_type": "door", "binding": binding(**config)}

    def test_valid_batch(self):
        self.assertIsNone(self.validate([self.item(), self.item("back_door", topic="zigbee2mqtt/Back Door")]))

    def test_rejections(self):
        cases = {
            "empty": [],
            "too_many": [self.item(f"s{index}", topic=f"z/{index}") for index in range(65)],
            "bad_id": [self.item("Front Door")],
            "existing_id": [self.item("hall", topic="z/x")],
            "duplicate_in_batch": [self.item(), self.item()],
            "bad_type": [{**self.item(), "sensor_type": "laser"}],
            "unknown_key": [{**self.item(), "zone": "x"}],
            "wrong_kind": [{**self.item(), "binding": {"kind": "ha_entity_state", "config": {}}}],
        }
        for name, items in cases.items():
            with self.subTest(name=name):
                self.assertIsNotNone(self.validate(items))

    def test_overlapping_bindings_are_refused(self):
        overlapping = self.item("gate", topic="home/gw/433toMQTT", json_state_path="value",
                                json_sensor_id_path="value", match_sensor_id=["1111", "2222"],
                                open_payloads=["1111"], closed_payloads=["2222"])
        result = self.validate([overlapping])
        self.assertEqual((result["error"], result["conflicts_with"]), ("binding_overlap", "hall"))
        disjoint = self.item("gate", topic="home/gw/433toMQTT", json_state_path="value",
                             json_sensor_id_path="value", match_sensor_id=["3333", "4444"],
                             open_payloads=["3333"], closed_payloads=["4444"])
        self.assertIsNone(self.validate([disjoint]))


class FakeStorage:
    def __init__(self, devices=None):
        self.data = {
            "zones": {
                "entrance": {"name": "Entrance", "sensors": []},
                "interior": {"name": "Interior", "sensors": []},
                "__alert_only__": {"name": "Alert-only sensors", "sensors": [], "hidden": True, "system": "alert_only"},
                "_sos": {"name": "SOS", "sensors": []},
            },
            "sensor_manager": {"sensors": {}},
            "notifications": {
                "groups": {"all": [], "security_admin": list(devices or [])},
                "devices": {device: {"enabled": True} for device in devices or []},
                "sensor_alerts": {"enabled": False, "rules": [], "settings": {"default_group": "security_admin"}},
            },
        }
        self.moved = []

    def move_sensors_to_alert_only(self, sensor_ids, **_kwargs):
        self.moved.extend(sensor_ids)
        self.data["zones"]["__alert_only__"]["sensors"].extend(sensor_ids)
        return {"ok": True}

    def sync_alert_only_zone(self, *args, **kwargs):
        return None

    def sync_sos_zone(self, *args, **kwargs):
        return None


class ImportProtectionTests(unittest.TestCase):
    def test_protection_validation(self):
        validate = API_NS["_validate_sensor_protection"]
        zones = FakeStorage().data["zones"]
        self.assertIsNone(validate(None, zones))
        self.assertIsNone(validate({}, zones))
        self.assertIsNone(validate({"zone_id": "interior"}, zones))
        self.assertIsNone(validate({"notify": True}, zones))
        for bad in ({"zone_id": "garage"}, {"zone_id": "_sos"}, {"zone_id": "__alert_only__"},
                    {"zone_id": "_unassigned"}, {"notify": False}, {"zone_id": "interior", "notify": True},
                    {"zone": "interior"}, "interior"):
            with self.subTest(bad=bad):
                self.assertIsNotNone(validate(bad, zones))

    def test_zones_and_hazard_rule_are_applied(self):
        storage = FakeStorage(devices=["phone"])
        sensors = [
            {"sensor_id": "front_door", "sensor_name": "Front door", "protection": {"zone_id": "entrance"}},
            {"sensor_id": "hall_motion", "sensor_name": "Hall motion", "protection": {"zone_id": "interior"}},
            {"sensor_id": "kitchen_leak", "sensor_name": "Kitchen leak", "protection": {"notify": True}},
            {"sensor_id": "fob", "sensor_name": "Fob", "protection": {}},
        ]
        result = API_NS["_apply_sensor_protection"](storage, sensors)
        zones = storage.data["zones"]
        self.assertEqual(zones["entrance"]["sensors"], ["front_door"])
        self.assertEqual(zones["interior"]["sensors"], ["hall_motion"])
        self.assertEqual(storage.moved, ["kitchen_leak"])
        alerts = storage.data["notifications"]["sensor_alerts"]
        self.assertTrue(alerts["enabled"])
        self.assertEqual(len(alerts["rules"]), 1)
        rule = alerts["rules"][0]
        self.assertEqual(rule["sensor_ids"], ["kitchen_leak"])
        self.assertEqual(rule["schedule"], {"mode": "always"})
        self.assertEqual(rule["targets"], {"groups": ["security_admin"], "devices": []})
        self.assertEqual(result["alert_rule_id"], rule["id"])
        self.assertTrue(result["sensor_alerts_enabled"])
        self.assertEqual(result["warnings"], [])
        self.assertEqual(result["zones_assigned"], {"front_door": "entrance", "hall_motion": "interior"})

    def test_every_choice_is_remembered_so_no_zone_is_never_replaced(self):
        storage = FakeStorage()
        managed = {sensor_id: {} for sensor_id in ("picked", "none", "old_caller")}
        storage.data["sensor_manager"] = {"sensors": managed}
        API_NS["_apply_sensor_protection"](storage, [
            {"sensor_id": "picked", "sensor_name": "Picked", "protection": {"zone_id": "entrance"}},
            {"sensor_id": "none", "sensor_name": "None", "protection": {}},
            {"sensor_id": "old_caller", "sensor_name": "Old caller"},
        ])
        self.assertEqual(managed["picked"].get("zone_source"), "user")
        self.assertEqual(managed["none"].get("zone_source"), "user")
        self.assertNotIn("zone_source", managed["old_caller"])

    def test_no_notification_devices_is_a_warning(self):
        storage = FakeStorage()
        result = API_NS["_apply_sensor_protection"](
            storage, [{"sensor_id": "smoke", "sensor_name": "Smoke", "protection": {"notify": True}}])
        self.assertEqual(result["warnings"], ["notification_targets_empty"])

    def test_admin_phone_fallback_is_not_reported_as_no_targets(self):
        storage = FakeStorage()
        storage.data["users"] = [{"id": "owner", "role": "admin", "enabled": True}]
        storage.data["notifications"]["devices"]["mobile_app_owner"] = {
            "enabled": True, "target_type": "mobile_app", "rubise_assigned_user_id": "owner"}
        result = API_NS["_apply_sensor_protection"](
            storage, [{"sensor_id": "smoke", "sensor_name": "Smoke", "protection": {"notify": True}}])
        self.assertEqual(result["warnings"], [])

    def test_a_hazard_alert_goes_to_every_phone_while_no_administrator_has_one(self):
        # A newcomer's phone belongs to nobody yet; its smoke alert must still arrive.
        for devices, warnings in (({"mobile_app_pixel": {"enabled": True, "target_type": "mobile_app"}}, []),
                                  ({}, ["notification_targets_empty"])):
            with self.subTest(devices=list(devices)):
                storage = FakeStorage()
                storage.data["users"] = [{"id": "owner", "role": "admin", "enabled": True}]
                storage.data["notifications"]["devices"].update(devices)
                result = API_NS["_apply_sensor_protection"](
                    storage, [{"sensor_id": "smoke", "sensor_name": "Smoke", "protection": {"notify": True}}])
                rule = storage.data["notifications"]["sensor_alerts"]["rules"][0]
                self.assertEqual(rule["targets"], {"groups": ["all"], "devices": []})
                self.assertEqual(result["warnings"], warnings)

    def test_rule_ids_never_collide(self):
        storage = FakeStorage(devices=["phone"])
        storage.data["notifications"]["sensor_alerts"]["rules"] = [{"id": "hazard_smoke"}]
        result = API_NS["_apply_sensor_protection"](
            storage, [{"sensor_id": "smoke", "sensor_name": "Smoke", "protection": {"notify": True}}])
        self.assertEqual(result["alert_rule_id"], "hazard_smoke_2")

    def test_import_validation_checks_protection(self):
        storage = types.SimpleNamespace(data=FakeStorage().data)
        item = {"sensor_id": "front_door", "sensor_name": "Front door", "sensor_type": "door",
                "binding": binding(), "protection": {"zone_id": "garage"}}
        result = API_NS["_validate_mqtt_sensor_import"](storage, [item], copy.deepcopy(API_NS["defaults"]))
        self.assertEqual(result["error"], "unknown_zone")


if __name__ == "__main__":
    unittest.main()
