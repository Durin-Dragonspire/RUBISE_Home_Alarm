"""Zone saves accept Always on and two-sensor confirmation, and reject unsafe shapes."""
from __future__ import annotations

import ast
import copy
import unittest
from pathlib import Path

import zone_membership
from storage_schema import validate_canonical_storage

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def validator():
    names = {"_validate_config_update_shape", "_require_dict_payload", "_reject_unknown_keys",
             "_deep_update"}
    nodes = [n for n in ast.parse((ROOT / "api.py").read_text(encoding="utf-8")).body
             if getattr(n, "name", None) in names]
    namespace = {
        "copy": copy,
        "_error": lambda message, status=400: ("error", message),
        "_validation_error": lambda code, message, **_kwargs: ("validation", code),
        "_zone_overlap_conflict_error": lambda *_args: ("validation", "zone_overlap"),
        "SOS_ZONE": "_sos", "ALERT_ONLY_ZONE": "__alert_only__", "UNASSIGNED_ZONE": "_unassigned",
        **{name: getattr(zone_membership, name) for name in (
            "CONFIRMATION_WINDOW_MAX", "CONFIRMATION_WINDOW_MIN", "zone_confirmation_window",
            "zone_is_always_on", "zone_overlap_delay_conflicts")},
    }
    exec(compile(ast.Module(body=nodes, type_ignores=[]), "api.py", "exec"), namespace)
    return namespace["_validate_config_update_shape"]


class _Storage:
    def __init__(self):
        self.data = {
            "sensor_manager": {"sensors": {"a": {}, "b": {}, "gas": {}}},
            "zones": {"hall": {"name": "Hall", "sensors": ["a", "b"]},
                      "solo": {"name": "Solo", "sensors": ["a"]}},
            "modes": {"armed_away": {"trigger_type": "entry", "entry_delay": 30}},
        }


class ZoneOptionValidationTests(unittest.TestCase):
    def setUp(self):
        self.validate = validator()
        self.storage = _Storage()

    def check(self, data):
        return self.validate("zones", data, self.storage)

    def test_valid_options_are_accepted(self):
        self.assertIsNone(self.check({"hall": {"confirmation": {"enabled": True, "window_seconds": 45}}}))
        self.assertIsNone(self.check({"hazard": {"name": "Hazard", "always_on": True, "sensors": ["gas"]}}))
        self.assertIsNone(self.check({"solo": {"confirmation": {"enabled": False}}}))

    def test_a_zone_takes_an_alert_only_sensor_only_when_asked(self):
        self.storage.data["zones"]["__alert_only__"] = {"sensors": ["gas"]}
        zone = {"name": "Hazard", "always_on": True, "sensors": ["gas"]}
        self.assertEqual(self.check({"hazard": dict(zone)}), ("validation", "reserved_zone_membership_conflict"))
        self.assertIsNone(self.check({"hazard": {**zone, "from_alert_only": ["gas"]}}))
        # It can only take sensors the zone lists, and never an SOS source.
        self.assertEqual(self.check({"hazard": {**zone, "from_alert_only": ["b"]}})[0], "error")
        self.assertEqual(self.check({"hazard": {**zone, "from_alert_only": "gas"}})[0], "error")
        self.storage.data["zones"]["_sos"] = {"sensors": ["gas"]}
        self.assertEqual(
            self.check({"hazard": {**zone, "from_alert_only": ["gas"]}}),
            ("validation", "reserved_zone_membership_conflict"))

    def test_wrong_types_and_unknown_keys_are_rejected(self):
        for zone in (
            {"always_on": "yes"},
            {"confirmation": True},
            {"confirmation": {"enabled": "on"}},
            {"confirmation": {"enabled": True, "window_seconds": 5}},
            {"confirmation": {"enabled": True, "window_seconds": 601}},
            {"confirmation": {"enabled": True, "window_seconds": True}},
            {"confirmation": {"enabled": True, "extra": 1}},
            {"siren": True},
        ):
            with self.subTest(zone=zone):
                self.assertIsNotNone(self.check({"hall": zone}))

    def test_confirmation_needs_two_sensors(self):
        self.assertEqual(self.check({"solo": {"confirmation": {"enabled": True}}}),
                         ("validation", "zone_confirmation_needs_two_sensors"))

    def test_always_on_cannot_wait_for_a_second_sensor(self):
        self.assertEqual(
            self.check({"hall": {"always_on": True, "confirmation": {"enabled": True}}}),
            ("validation", "zone_always_on_confirmation_conflict"),
        )

    def test_stored_options_are_validated(self):
        def errors(zone):
            data = {"schema_version": 1, "zones": {"hall": {"name": "Hall", "sensors": [], **zone}}}
            return [error["path"] for error in validate_canonical_storage(data).errors
                    if error["path"].startswith("zones.hall.")]
        self.assertEqual(errors({"always_on": True, "confirmation": {"enabled": True, "window_seconds": 60}}), [])
        self.assertEqual(errors({"always_on": 1}), ["zones.hall.always_on"])
        self.assertEqual(errors({"confirmation": {"enabled": True, "window_seconds": 9}}),
                         ["zones.hall.confirmation"])


if __name__ == "__main__":
    unittest.main()
