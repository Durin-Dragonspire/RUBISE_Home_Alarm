from __future__ import annotations

import asyncio
import types
import unittest

import device_capabilities


def state(entity_id: str, value: str = "off", **attrs):
    return types.SimpleNamespace(
        entity_id=entity_id,
        state=value,
        attributes={"friendly_name": attrs.pop("friendly_name", entity_id), **attrs},
    )


class FakeStates(dict):
    def async_all(self):
        return list(self.values())


class FakeServices:
    def __init__(self):
        self.calls = []

    async def async_call(self, domain, service, service_data, blocking=False):
        self.calls.append((domain, service, service_data, blocking))


class DeviceCapabilityTests(unittest.TestCase):
    def test_light_supports_alarm_friendly_actions_and_parameters(self):
        cap = device_capabilities.infer_entity_capability(
            state("light.hall", "on", supported_color_modes=["brightness"])
        )

        self.assertEqual(cap["domain"], "light")
        self.assertIn("turn_on", cap["capabilities"])
        self.assertIn("turn_off", cap["capabilities"])
        self.assertIn("toggle", cap["capabilities"])
        self.assertIn("brightness_pct", cap["capabilities"]["turn_on"]["parameters"])

    def test_never_switched_light_and_switch_stay_usable(self):
        for entity_id in ("light.garden", "switch.porch"):
            cap = device_capabilities.infer_entity_capability(state(entity_id, "unknown"))
            self.assertTrue(cap["available"], entity_id)
            self.assertNotIn("entity_unavailable", cap["warnings"])
            hass = types.SimpleNamespace(states=FakeStates({entity_id: state(entity_id, "unknown")}))
            self.assertTrue(device_capabilities.validate_action_target(hass, entity_id, "turn_on")["ok"], entity_id)

    def test_unavailable_light_and_unknown_siren_are_blocked(self):
        for entity_id, value in (("light.garden", "unavailable"), ("switch.porch", "unavailable"), ("siren.hall", "unknown"), ("lock.front", "unknown")):
            cap = device_capabilities.infer_entity_capability(state(entity_id, value))
            self.assertFalse(cap["available"], entity_id)
            self.assertIn("entity_unavailable", cap["warnings"])

    def test_lock_unlock_is_marked_security_sensitive(self):
        cap = device_capabilities.infer_entity_capability(state("lock.front_door", "locked"))
        unlock = cap["capabilities"]["unlock"]

        self.assertTrue(unlock["requires_confirmation"])
        self.assertTrue(unlock["risky"])
        self.assertIn("security_sensitive_action", unlock["warnings"])

    def test_unknown_domain_returns_manual_only_warning(self):
        cap = device_capabilities.infer_entity_capability(state("vacuum.robot", "docked"))

        self.assertIn("unknown_capability", cap["warnings"])
        self.assertFalse(cap["capabilities"]["manual_service"]["supported"])

    def test_service_call_mapping_for_scene_script_and_button(self):
        self.assertEqual(
            device_capabilities.build_service_call("scene.evening", "activate_scene")["service"],
            "turn_on",
        )
        self.assertEqual(
            device_capabilities.build_service_call("script.alarm", "run_script")["domain"],
            "script",
        )
        self.assertEqual(
            device_capabilities.build_service_call("button.test", "press_button")["service"],
            "press",
        )

    def test_legacy_action_targets_migrate_into_registry(self):
        data = {
            "sensor_manager": {
                "action_targets": [
                    {"id": "hall", "entity_id": "light.hall", "friendly_name": "Hall Light"}
                ]
            }
        }

        registry = device_capabilities.ensure_device_capability_registry(data)

        self.assertIn("hall", registry["registered_targets"])
        self.assertEqual(registry["registered_targets"]["hall"]["name"], "Hall Light")

    def test_registry_marks_missing_and_untested_registered_target(self):
        hass = types.SimpleNamespace(states=FakeStates({"light.hall": state("light.hall")}))
        data = {
            "device_capability_registry": {
                "registered_targets": {
                    "missing": {"id": "missing", "entity_id": "switch.missing", "name": "Missing switch"}
                }
            }
        }

        payload = device_capabilities.build_device_capability_registry(hass, data)
        target = payload["registered_targets"][0]

        self.assertIn("entity_missing", target["warnings"])
        self.assertIn("untested_target", target["warnings"])

    def test_malformed_persisted_target_booleans_fail_closed(self):
        target = device_capabilities.normalize_registered_target({
            "id": "legacy",
            "entity_id": "switch.legacy",
            "enabled": "false",
            "auto_added": "true",
        })

        self.assertFalse(target["enabled"])
        self.assertFalse(target["auto_added"])

    def test_discovery_exclusion_hides_only_the_selected_category_and_restores(self):
        states = FakeStates({
            "light.hall": state("light.hall"),
            "switch.siren": state("switch.siren"),
        })
        hass = types.SimpleNamespace(states=states)
        data = {}

        record = device_capabilities.exclude_discovered_entity(
            data,
            "action_target",
            "light.hall",
            name="Hall light",
            excluded_at="2026-08-01T20:00:00+00:00",
        )

        self.assertEqual(record["entity_id"], "light.hall")
        self.assertTrue(device_capabilities.entity_discovery_is_excluded(
            data, "action_target", "light.hall"
        ))
        payload = device_capabilities.build_device_capability_registry(hass, data)
        self.assertEqual(
            [item["entity_id"] for item in payload["entities"]],
            ["switch.siren"],
        )
        self.assertIn("light.hall", payload["excluded_entities"])
        self.assertFalse(device_capabilities.entity_discovery_is_excluded(
            data, "alarm_sensor", "light.hall"
        ))

        restored = device_capabilities.restore_discovered_entity(
            data, "action_target", "light.hall"
        )
        self.assertEqual(restored["name"], "Hall light")
        payload = device_capabilities.build_device_capability_registry(hass, data)
        self.assertEqual(
            {item["entity_id"] for item in payload["entities"]},
            {"light.hall", "switch.siren"},
        )

    def test_discovery_exclusion_rejects_invalid_identity(self):
        with self.assertRaisesRegex(ValueError, "invalid_discovery_category"):
            device_capabilities.exclude_discovered_entity({}, "unknown", "light.hall")
        with self.assertRaisesRegex(ValueError, "entity_id_required"):
            device_capabilities.exclude_discovered_entity({}, "action_target", "not_an_entity")

    def test_discovery_exclusion_can_be_permanently_purged(self):
        states = FakeStates({"light.hall": state("light.hall")})
        hass = types.SimpleNamespace(states=states)
        data = {}
        device_capabilities.exclude_discovered_entity(
            data, "action_target", "light.hall", name="Hall light"
        )

        purged = device_capabilities.purge_discovered_entity(
            data, "action_target", "light.hall"
        )

        self.assertEqual(purged["name"], "Hall light")
        self.assertFalse(device_capabilities.entity_discovery_is_excluded(
            data, "action_target", "light.hall"
        ))
        payload = device_capabilities.build_device_capability_registry(hass, data)
        self.assertEqual([item["entity_id"] for item in payload["entities"]], ["light.hall"])
        with self.assertRaisesRegex(KeyError, "discovery_exclusion_not_found"):
            device_capabilities.purge_discovered_entity(
                data, "action_target", "light.hall"
            )

    def test_action_target_recovery_snapshot_is_internal_and_disabled(self):
        data = {}
        record = device_capabilities.exclude_discovered_entity(
            data,
            "action_target",
            "light.hall",
            linked_target_ids=["target_hall"],
            linked_targets=[{
                "id": "target_hall",
                "entity_id": "light.hall",
                "name": "Hall light",
                "preferred_action": "turn_on",
                "default_parameters": {"brightness_pct": 100},
                "enabled": True,
            }],
        )
        self.assertFalse(record["linked_targets"][0]["enabled"])
        self.assertNotIn("default_parameters", record["linked_targets"][0])
        public = device_capabilities.discovery_exclusions(data)
        self.assertNotIn("linked_targets", public["action_target"]["light.hall"])

    def test_dependency_detachment_is_scoped_for_every_discovery_category(self):
        data = {
            "device_capability_registry": {
                "registered_targets": {
                    "one": {"id": "one", "entity_id": "switch.retired"},
                    "duplicate": {"id": "duplicate", "entity_id": "switch.retired"},
                    "keep": {"id": "keep", "entity_id": "switch.keep"},
                }
            },
            "sensor_manager": {
                "action_targets": [
                    {"id": "one", "entity_id": "switch.retired"},
                    {"id": "keep", "entity_id": "switch.keep"},
                ],
                "sensors": {
                    "door": {
                        "revision": 4,
                        "bindings": [
                            {"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.old"}},
                            {"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.keep"}},
                        ],
                    }
                },
                "recipes": {
                    "input_adapters": [
                        {"id": "old", "entity_id": "event.old"},
                        {"id": "keep", "entity_id": "event.keep"},
                    ]
                },
            },
        }

        actions = device_capabilities.detach_discovered_entity_links(
            data, "action_target", "switch.retired"
        )
        sensors = device_capabilities.detach_discovered_entity_links(
            data, "alarm_sensor", "binary_sensor.old"
        )
        events = device_capabilities.detach_discovered_entity_links(
            data, "event_source", "event.old"
        )

        self.assertEqual(actions["registered_targets"], 2)
        self.assertEqual(set(data["device_capability_registry"]["registered_targets"]), {"keep"})
        self.assertEqual(sensors["sensor_bindings"], 1)
        self.assertEqual(data["sensor_manager"]["sensors"]["door"]["revision"], 5)
        self.assertEqual(
            data["sensor_manager"]["sensors"]["door"]["bindings"][0]["config"]["entity_id"],
            "binary_sensor.keep",
        )
        self.assertEqual(events["event_adapters"], 1)
        self.assertEqual(
            data["sensor_manager"]["recipes"]["input_adapters"][0]["entity_id"],
            "event.keep",
        )

    def test_validation_rejects_unsupported_action(self):
        hass = types.SimpleNamespace(states=FakeStates({"light.hall": state("light.hall")}))

        result = device_capabilities.validate_action_target(hass, "light.hall", "unlock")

        self.assertFalse(result["ok"])
        self.assertIn("unsupported_action", result["errors"])

    def test_async_test_calls_home_assistant_service(self):
        services = FakeServices()
        hass = types.SimpleNamespace(states=FakeStates({"switch.siren": state("switch.siren")}), services=services)

        result = asyncio.run(device_capabilities.async_test_action_target(hass, "switch.siren", "turn_on"))

        self.assertTrue(result["ok"])
        self.assertEqual(services.calls[0][0], "switch")
        self.assertEqual(services.calls[0][1], "turn_on")

    def test_async_test_times_out_with_unknown_outcome(self):
        class HangingServices(FakeServices):
            async def async_call(self, domain, service, service_data, blocking=False):
                self.calls.append((domain, service, service_data, blocking))
                await asyncio.Event().wait()

        services = HangingServices()
        hass = types.SimpleNamespace(
            states=FakeStates({"switch.siren": state("switch.siren")}),
            services=services,
        )
        previous = device_capabilities.ACTION_TARGET_SERVICE_TIMEOUT_SECONDS
        device_capabilities.ACTION_TARGET_SERVICE_TIMEOUT_SECONDS = 0.01
        try:
            result = asyncio.run(
                device_capabilities.async_test_action_target(
                    hass, "switch.siren", "turn_on"
                )
            )
        finally:
            device_capabilities.ACTION_TARGET_SERVICE_TIMEOUT_SECONDS = previous

        self.assertFalse(result["ok"])
        self.assertEqual("outcome_unknown", result["result"])
        self.assertEqual(["service_call_timeout"], result["errors"])


if __name__ == "__main__":
    unittest.main()
