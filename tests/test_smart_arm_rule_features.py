"""Smart Arm rule revisions, explicit deletion, run once, nobody home and the
per-rule mutation used by the RUBISE app."""

from __future__ import annotations

import asyncio
import importlib.util
import unittest
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_smart_arm_trigger_tests_for_rules", Path(__file__).with_name("test_smart_arm_triggers.py")
)
_TESTS = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_TESTS)
smart_arm = _TESTS.smart_arm

_HH_SPEC = importlib.util.spec_from_file_location(
    "_household_tests_for_rules", Path(__file__).with_name("test_phone_departure_household_guard.py")
)
_HH = importlib.util.module_from_spec(_HH_SPEC)
assert _HH_SPEC.loader is not None
_HH_SPEC.loader.exec_module(_HH)


def _rule(rule_id="front", **extra):
    return {
        "id": rule_id,
        "name": "Front door",
        "enabled": True,
        "source": {"kind": "sensor", "id": "front_door"},
        "trigger": {"type": "closes"},
        "action": {"alarm_action": "arm_away"},
        **extra,
    }


def _config(*rules):
    return smart_arm.normalize_smart_arm_config({"enabled": True, "rules": list(rules)})


class RevisionTests(unittest.TestCase):
    def test_new_rules_start_at_one_and_content_changes_bump(self):
        saved = smart_arm.validate_smart_arm_config_update({"rules": [_rule()]}, _config())
        self.assertEqual(saved["rules"][0]["revision"], 1)
        unchanged = smart_arm.validate_smart_arm_config_update({"rules": saved["rules"]}, saved)
        self.assertEqual(unchanged["rules"][0]["revision"], 1)
        renamed = smart_arm.validate_smart_arm_config_update(
            {"rules": [{**saved["rules"][0], "name": "Renamed"}]}, saved)
        self.assertEqual(renamed["rules"][0]["revision"], 2)

    def test_a_stale_panel_save_cannot_overwrite_a_newer_edit(self):
        current = _config({**_rule(), "revision": 3})
        with self.assertRaisesRegex(ValueError, "smart_arm_rule_revision_conflict"):
            smart_arm.validate_smart_arm_config_update(
                {"rules": [{**_rule(), "name": "Stale", "revision": 2}]}, current)

    def test_a_stale_page_keeps_rules_it_did_not_know_about(self):
        current = _config(_rule("front"), _rule("garage"))
        kept = smart_arm.validate_smart_arm_config_update({"rules": [_rule("front")]}, current)
        self.assertEqual({item["id"] for item in kept["rules"]}, {"front", "garage"})
        deleted = smart_arm.validate_smart_arm_config_update(
            {"rules": [_rule("front")], "deleted_rule_ids": ["garage"]}, current)
        self.assertEqual([item["id"] for item in deleted["rules"]], ["front"])

    def test_existing_rules_keep_their_stored_shape(self):
        stored = smart_arm.storage_smart_arm_rule_from_normalized(smart_arm.inspect_smart_arm_rule(_rule()))
        self.assertNotIn("run_once", stored)
        self.assertNotIn("completed_at", stored)
        self.assertNotIn("require_nobody_home", stored["conditions"])


class RuleMutationTests(unittest.TestCase):
    def test_upsert_set_enabled_and_delete(self):
        config, result = smart_arm.apply_smart_arm_rule_mutation(
            _config(), {"action": "upsert", "id": "front", "record": _rule()})
        self.assertEqual(result["record"]["revision"], 1)
        config, result = smart_arm.apply_smart_arm_rule_mutation(
            config, {"action": "set_enabled", "id": "front", "enabled": False, "expected_revision": 1})
        self.assertFalse(result["record"]["enabled"])
        config, _ = smart_arm.apply_smart_arm_rule_mutation(
            config, {"action": "delete", "id": "front", "expected_revision": result["record"]["revision"]})
        self.assertEqual(config["rules"], [])

    def test_expected_revision_is_enforced(self):
        config = _config({**_rule(), "revision": 4})
        with self.assertRaisesRegex(RuntimeError, "smart_arm_rule_revision_conflict"):
            smart_arm.apply_smart_arm_rule_mutation(
                config, {"action": "set_enabled", "id": "front", "enabled": False, "expected_revision": 3})

    def test_invalid_rules_are_refused_like_the_panel(self):
        with self.assertRaises(ValueError):
            smart_arm.apply_smart_arm_rule_mutation(
                _config(), {"action": "upsert", "id": "bad", "record": _rule("bad", action={"alarm_action": "disarm"})})

    def test_location_profiles_are_untouched(self):
        existing = {"enabled": True, "rules": [], "location_aware_arming": {
            "enabled": True, "profiles": [{"id": "p", "name": "P", "enabled": False, "entities": ["person.a"],
                                           "primary_entity": "person.a", "owner_device_id": "phone"}]}}
        config, _ = smart_arm.apply_smart_arm_rule_mutation(
            existing, {"action": "upsert", "id": "front", "record": _rule()})
        self.assertEqual([item["id"] for item in config["location_aware_arming"]["profiles"]], ["p"])


class RunOnceTests(unittest.TestCase):
    def test_run_once_completes_after_an_accepted_arm_request_only(self):
        manager = _TESTS.SmartArmTriggerTests._manager(_TESTS.SmartArmTriggerTests())
        config = manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]
        config["rules"].append(smart_arm.storage_smart_arm_rule_from_normalized(
            smart_arm.inspect_smart_arm_rule(_rule(run_once=True))))
        rule = manager._get_rule("front")
        asyncio.run(manager._record_rule_result(rule, {"ok": False}, fired=False))
        self.assertTrue(config["rules"][0]["enabled"])
        asyncio.run(manager._record_rule_result(rule, {"ok": True}, fired=True))
        rules = config["rules"]
        self.assertFalse(rules[0]["enabled"])
        self.assertTrue(rules[0]["completed_at"])
        self.assertEqual(smart_arm.inspect_smart_arm_rule(rules[0])["scheduler_status"], "completed")

    def test_turning_a_completed_rule_back_on_rearms_it(self):
        completed = _config({**_rule(run_once=True), "enabled": False, "completed_at": "2026-10-01T20:00:00+00:00"})
        kept = smart_arm.validate_smart_arm_config_update({"rules": completed["rules"]}, completed)
        self.assertEqual(kept["rules"][0]["completed_at"], "2026-10-01T20:00:00+00:00")
        rearmed = smart_arm.validate_smart_arm_config_update(
            {"rules": [{**completed["rules"][0], "enabled": True}]}, completed)
        self.assertNotIn("completed_at", rearmed["rules"][0])


class NobodyHomeTests(_HH._DepartureHarness, unittest.TestCase):
    def test_someone_home_blocks_a_rule_that_requires_nobody_home(self):
        manager, _ = self._manager(
            {"person.maria": ("not_home",), "person.joao": ("home",)},
            [_HH._profile("maria", "person.maria"), _HH._profile("joao", "person.joao")],
        )
        rule = smart_arm.inspect_smart_arm_rule(_rule(conditions={"require_nobody_home": True}))
        result = manager._conditions_allow(rule)
        self.assertEqual(result["reason"], "household_home")

    def test_everyone_away_passes(self):
        manager, _ = self._manager(
            {"person.maria": ("not_home",), "person.joao": ("not_home",)},
            [_HH._profile("maria", "person.maria"), _HH._profile("joao", "person.joao")],
        )
        self.assertTrue(manager.nobody_home_check()["ok"])

    def test_unknown_follows_the_household_policy(self):
        manager, _ = self._manager(
            {"person.maria": ("not_home",), "person.joao": ("unknown",)},
            [_HH._profile("maria", "person.maria"), _HH._profile("joao", "person.joao")],
            guard={"enabled": False, "unknown_policy": "treat_as_home"},
        )
        self.assertEqual(manager.nobody_home_check()["reason"], "household_unknown")

    def test_without_departure_rules_every_person_counts(self):
        manager, _ = self._manager({"person.maria": ("not_home",), "person.ana": ("home",)}, [])
        self.assertEqual(manager.nobody_home_check()["reason"], "household_home")
        manager, _ = self._manager({}, [])
        self.assertEqual(manager.nobody_home_check()["reason"], "household_unavailable")


if __name__ == "__main__":
    unittest.main()
