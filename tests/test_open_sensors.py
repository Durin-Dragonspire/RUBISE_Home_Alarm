import unittest
from types import SimpleNamespace

import open_sensors as osens


def _state(value, device_class=None):
    return SimpleNamespace(state=value, attributes={"device_class": device_class} if device_class else {})


def _data(*, allow_open=(), activity=None):
    return {
        "modes": {"armed_away": {"allow_open_sensors": list(allow_open)}},
        "sensor_manager": {"sensors": {
            "front_door": {"sensor_name": "Front Door", "sensor_type": "door",
                           "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.front_door"}}]},
            "bedroom_door": {"sensor_name": "Bedroom Door", "sensor_type": "door",
                             "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.bedroom"}}]},
            "hall_motion": {"sensor_name": "Hall Motion", "sensor_type": "motion",
                            "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.hall"}}]},
            "shed_door": {"sensor_name": "Shed Door", "sensor_type": "door",
                          "bindings": [{"kind": "mqtt_state", "config": {"topic": "shed"}}]},
            "generic": {"sensor_name": "Generic", "sensor_type": "unknown",
                        "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.patio"}}]},
            "garage": {"sensor_name": "Garage", "sensor_type": "garage_door",
                       "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.garage"}}]},
        }},
        "activity_log": activity or {},
    }


STATES = {
    "binary_sensor.front_door": _state("on", "door"),
    "binary_sensor.bedroom": _state("on", "door"),
    "binary_sensor.hall": _state("on", "motion"),
    "binary_sensor.patio": _state("on", "window"),
    "binary_sensor.garage": _state("unavailable", "garage_door"),
}


def _check(data, *, active=lambda sid, mode: True):
    return osens.find_open_sensors(
        data, "armed_away", is_active=active, zone_name=lambda sid: "Entrance", get_state=STATES.get,
    )


class OpenSensorTests(unittest.TestCase):
    def test_open_contacts_are_reported_and_motion_is_ignored(self):
        check = _check(_data())
        open_ids = [row["sensor_id"] for row in check["open"]]
        self.assertEqual(open_ids, ["bedroom_door", "front_door", "generic"])
        self.assertNotIn("hall_motion", open_ids)

    def test_device_class_marks_untyped_entities_as_contacts(self):
        self.assertIn("generic", [row["sensor_id"] for row in _check(_data())["open"]])

    def test_unavailable_contact_is_reported_separately(self):
        check = _check(_data())
        self.assertEqual([row["sensor_id"] for row in check["unavailable"]], ["garage"])
        self.assertEqual("unavailable", check["unavailable"][0]["state"])

    def test_allowed_open_sensors_are_not_reported(self):
        check = _check(_data(allow_open=["bedroom_door"]))
        self.assertNotIn("bedroom_door", [row["sensor_id"] for row in osens.needs_attention(check)])
        self.assertEqual([row["sensor_id"] for row in check["allowed_open"]], ["bedroom_door"])

    def test_sensors_inactive_in_the_mode_are_skipped(self):
        check = _check(_data(), active=lambda sid, mode: sid != "front_door")
        self.assertNotIn("front_door", [row["sensor_id"] for row in check["open"]])

    def test_non_ha_sources_use_last_reported_state(self):
        activity = {
            "2026-10-22": [{"sensor_id": "shed_door", "state": "open"}],
            "2026-10-23": [{"sensor_id": "shed_door", "state": "closed"}, {"sensor_id": "shed_door", "state": "open"}],
        }
        self.assertIn("shed_door", [row["sensor_id"] for row in _check(_data(activity=activity))["open"]])
        activity["2026-10-23"].append({"sensor_id": "shed_door", "state": "closed"})
        self.assertNotIn("shed_door", [row["sensor_id"] for row in _check(_data(activity=activity))["open"]])
        self.assertIsNone(osens.last_reported_contact_state({}, "shed_door"))

    def test_policy_normalization_and_patch_validation(self):
        self.assertEqual(osens.normalize_arming_policy(None), osens.DEFAULT_ARMING_POLICY)
        self.assertEqual(
            osens.normalize_arming_policy({"open_sensor_prompt": "warn", "open_sensor_armed": "bogus"}),
            {"open_sensor_prompt": "warn", "open_sensor_armed": "bypass"},
        )
        self.assertIsNone(osens.validate_arming_policy_patch({"open_sensor_armed": "violation"}))
        self.assertEqual(osens.validate_arming_policy_patch({}), "invalid_arming_policy")
        self.assertEqual(osens.validate_arming_policy_patch({"extra": 1}), "invalid_arming_policy")
        self.assertEqual(osens.validate_arming_policy_patch({"open_sensor_prompt": "maybe"}), "invalid_open_sensor_prompt")
        self.assertEqual(osens.validate_arming_policy_patch({"open_sensor_armed": True}), "invalid_open_sensor_armed")
        for key in ("open_sensor_prompt", "open_sensor_armed"):
            for value in ([], {}):
                with self.subTest(key=key, value=value):
                    self.assertEqual(osens.validate_arming_policy_patch({key: value}), f"invalid_{key}")

    def test_closed_ha_contact_is_not_reported(self):
        states = {**STATES, "binary_sensor.front_door": _state("off", "door")}
        check = osens.find_open_sensors(
            _data(), "armed_away", is_active=lambda s, m: True, zone_name=lambda s: None, get_state=states.get,
        )
        self.assertNotIn("front_door", [row["sensor_id"] for row in check["open"]])


def _single_sensor(sensor_type, bindings, *, allow_open=(), activity=None):
    return {
        "modes": {"armed_away": {"allow_open_sensors": list(allow_open)}},
        "sensor_manager": {"sensors": {"s1": {
            "sensor_name": "S1", "sensor_type": sensor_type, "bindings": bindings,
        }}},
        "activity_log": activity or {},
    }


def _run(data, states=None):
    return osens.find_open_sensors(
        data, "armed_away", is_active=lambda s, m: True, zone_name=lambda s: None,
        get_state=(states or {}).get,
    )


def _ids(check, key):
    return [row["sensor_id"] for row in check[key]]


class InvertedContactTests(unittest.TestCase):
    """Task 1.3: the binding's own active/inactive states define open."""

    @staticmethod
    def _binding(**extra):
        return [{"kind": "ha_entity_state",
                 "config": {"entity_id": "binary_sensor.nc", "active_states": ["off"], **extra}}]

    def test_inverted_contact_reading_on_is_closed(self):
        for extra in ({"inactive_states": ["on"]}, {}):
            with self.subTest(extra=extra):
                check = _run(_single_sensor("door", self._binding(**extra)),
                             {"binary_sensor.nc": _state("on", "door")})
                self.assertEqual([], _ids(check, "open"))
                self.assertEqual([], _ids(check, "unavailable"))

    def test_inverted_contact_that_is_really_open_is_reported(self):
        for extra in ({"inactive_states": ["on"]}, {}):
            with self.subTest(extra=extra):
                check = _run(_single_sensor("door", self._binding(**extra)),
                             {"binary_sensor.nc": _state("off", "door")})
                self.assertEqual(["s1"], _ids(check, "open"))

    def test_inverted_contact_outage_is_still_unavailable(self):
        check = _run(_single_sensor("door", self._binding(inactive_states=["on"])),
                     {"binary_sensor.nc": _state("unavailable", "door")})
        self.assertEqual(["s1"], _ids(check, "unavailable"))

    def test_custom_binding_states_are_honored(self):
        bindings = [{"kind": "ha_entity_state", "config": {
            "entity_id": "sensor.gate", "active_states": ["ajar"], "inactive_states": ["shut"],
        }}]
        data = _single_sensor("door", bindings)
        self.assertEqual(["s1"], _ids(_run(data, {"sensor.gate": _state("ajar")}), "open"))
        shut = _run(data, {"sensor.gate": _state("shut")})
        self.assertEqual(([], []), (_ids(shut, "open"), _ids(shut, "unavailable")))

    def test_normal_polarity_is_unchanged(self):
        bindings = [{"kind": "ha_entity_state",
                     "config": {"entity_id": "binary_sensor.d", "active_states": ["on"]}}]
        data = _single_sensor("door", bindings)
        self.assertEqual(["s1"], _ids(_run(data, {"binary_sensor.d": _state("on")}), "open"))
        self.assertEqual([], _ids(_run(data, {"binary_sensor.d": _state("off")}), "open"))


class OneWayDoorTests(unittest.TestCase):
    """Task 1.2: a door that can only say "open" never reads as left open."""

    OPEN_LOG = {"2026-11-20": [{"sensor_id": "s1", "state": "open"}]}

    @staticmethod
    def _binding(**config):
        return [{"kind": "mqtt_state", "config": {"topic": "rf/door", **config}}]

    def test_one_way_door_is_not_reported_open(self):
        for config in ({"payload_format": "text", "open_payloads": ["A1"]},
                       {"payload_format": "json", "json_state_path": "code", "json_sensor_id_path": "code",
                        "match_sensor_id": "A1", "open_payloads": ["A1"], "auto_clear_seconds": 5}):
            with self.subTest(config=config):
                check = _run(_single_sensor("door", self._binding(**config), activity=self.OPEN_LOG))
                self.assertEqual([], _ids(check, "open"))

    def test_retained_state_policy_does_not_make_an_rf_code_a_two_way_contact(self):
        binding = self._binding(
            payload_format="json", json_state_path="code", json_sensor_id_path="code",
            match_sensor_id="A1", open_payloads=["A1"], retained_policy="state_only",
        )
        self.assertEqual([], _ids(_run(_single_sensor("door", binding, activity=self.OPEN_LOG)), "open"))

    def test_one_way_door_on_the_allow_list_is_not_bypassed(self):
        check = _run(_single_sensor("door", self._binding(payload_format="text", open_payloads=["A1"]),
                                    allow_open=["s1"], activity=self.OPEN_LOG))
        self.assertEqual([], _ids(check, "allowed_open"))

    def test_two_way_door_is_still_reported_open(self):
        for config in ({"payload_format": "text", "open_payloads": ["A1"], "closed_payloads": ["A2"]}, {}):
            with self.subTest(config=config):
                check = _run(_single_sensor("door", self._binding(**config), activity=self.OPEN_LOG))
                self.assertEqual(["s1"], _ids(check, "open"))

    def test_json_door_that_has_reported_closed_is_two_way(self):
        activity = {"2026-11-19": [{"sensor_id": "s1", "state": "closed"}],
                    "2026-11-20": [{"sensor_id": "s1", "state": "open"}]}
        binding = self._binding(payload_format="json", json_state_path="state", open_payloads=["open"])
        self.assertEqual(["s1"], _ids(_run(_single_sensor("door", binding, activity=activity)), "open"))
        self.assertEqual([], _ids(_run(_single_sensor("door", binding, activity=self.OPEN_LOG)), "open"))

    def test_json_door_reporting_any_direct_clear_state_is_two_way(self):
        binding = self._binding(payload_format="json", json_state_path="state", open_payloads=["open"])
        for clear in ("inactive", "clear", "cleared", "normal", "restored", "idle"):
            with self.subTest(clear=clear):
                activity = {"2026-11-19": [{"sensor_id": "s1", "state": clear}],
                            "2026-11-20": [{"sensor_id": "s1", "state": "open"}]}
                self.assertEqual(["s1"], _ids(_run(_single_sensor("door", binding, activity=activity)), "open"))

    def test_door_with_another_binding_kind_is_not_one_way(self):
        bindings = [*self._binding(payload_format="text", open_payloads=["A1"]),
                    {"kind": "rf_bridge_event", "config": {}}]
        check = _run(_single_sensor("door", bindings, activity=self.OPEN_LOG))
        self.assertEqual(["s1"], _ids(check, "open"))

    def test_integrated_rf_single_code_door_is_unaffected(self):
        bindings = [{"kind": "rf_bridge_event", "config": {"source": "integrated"}}]
        activity = {"2026-11-20": [{"sensor_id": "s1", "state": None}]}
        check = _run(_single_sensor("door", bindings, activity=activity))
        self.assertEqual(([], []), (_ids(check, "open"), _ids(check, "unavailable")))


if __name__ == "__main__":
    unittest.main()
