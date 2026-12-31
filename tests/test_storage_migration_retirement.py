from __future__ import annotations

import ast
import asyncio
import copy
import json
import sys
import types
import unittest
from pathlib import Path

from storage_schema import (
    classify_storage_schema,
    normalize_canonical_storage,
    prepare_live_storage,
    stamp_canonical_schema,
    validate_canonical_storage,
)
from const import PERSISTED_ALARM_STATES


FIXTURES = Path(__file__).parent / "fixtures" / "storage_versions"


class _FakeStore:
    def __init__(self, value, corrupt_after_first_save=False):
        self.value = copy.deepcopy(value)
        self.saves = []
        self.corrupt_after_first_save = corrupt_after_first_save

    async def async_load(self):
        if self.corrupt_after_first_save and len(self.saves) == 1:
            value = copy.deepcopy(self.value)
            value["users"] = "corrupt"
            return value
        return copy.deepcopy(self.value)

    async def async_save(self, value):
        self.value = copy.deepcopy(value)
        self.saves.append(copy.deepcopy(value))


class StorageMigrationRetirementTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        helpers = types.ModuleType("homeassistant.helpers")
        storage_module = types.ModuleType("homeassistant.helpers.storage")
        storage_module.Store = object
        homeassistant = types.ModuleType("homeassistant")
        homeassistant.helpers = helpers
        helpers.storage = storage_module
        sys.modules.setdefault("homeassistant", homeassistant)
        sys.modules.setdefault("homeassistant.helpers", helpers)
        sys.modules.setdefault("homeassistant.helpers.storage", storage_module)
        global LegacyStorageBridge
        from legacy_storage_bridge import LegacyStorageBridge

    def fixture(self, name):
        return json.loads((FIXTURES / name).read_text(encoding="utf-8"))

    def test_canonical_normalization_is_non_mutating_and_matches_fixture(self):
        canonical = self.fixture("live_v1_canonical.json")
        source = copy.deepcopy(canonical)
        normalized, added = normalize_canonical_storage(canonical)
        self.assertEqual(canonical, source)
        self.assertTrue(added)
        normalized_again, added_again = normalize_canonical_storage(normalized)
        self.assertEqual(normalized_again, normalized)
        self.assertEqual(added_again, [])
        self.assertTrue(validate_canonical_storage(normalized, strict_references=True).valid)

    def test_canonical_startup_branch_is_write_free(self):
        source = ((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "storage.py").read_text(encoding="utf-8")
        branch = source.split('if source_classification == "canonical":', 1)[1]
        branch = branch.split("# First install", 1)[0]
        self.assertIn("prepare_live_storage", branch)
        self.assertNotIn("async_save", branch)

    def test_v0_fixture_has_evidence_backed_bridge_and_golden_result(self):
        legacy = self.fixture("live_v0_unversioned.json")
        self.assertEqual(classify_storage_schema(legacy), "legacy")
        normalized, added = normalize_canonical_storage(legacy)
        self.assertTrue(added)
        stamp_canonical_schema(normalized)
        self.assertEqual(normalized, self.fixture("golden_v0_to_v1.json"))
        self.assertTrue(validate_canonical_storage(normalized, strict_references=True).valid)

    def test_future_version_is_rejected(self):
        future = self.fixture("live_v1_canonical.json")
        future["schema_version"] = 999
        self.assertEqual(classify_storage_schema(future), "future")
        self.assertFalse(validate_canonical_storage(future).valid)

    def test_canonical_validator_accepts_exact_persisted_state_contract(self):
        value = self.fixture("live_v1_canonical.json")
        for state in PERSISTED_ALARM_STATES:
            with self.subTest(state=state):
                value["state"] = state
                self.assertTrue(validate_canonical_storage(value).valid)

        for state in ("arming", "unknown", "unavailable", "armed_custom_typo"):
            with self.subTest(rejected_state=state):
                value["state"] = state
                self.assertFalse(validate_canonical_storage(value).valid)

    def test_storage_health_and_save_use_identical_canonical_rules(self):
        source_path = (Path(__file__).parents[1] / "custom_components" / "home_alarm") / "storage.py"
        tree = ast.parse(source_path.read_text(encoding="utf-8"))
        alarm_storage = next(
            node
            for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "AlarmStorage"
        )

        def called_names(method_name):
            method = next(
                node
                for node in alarm_storage.body
                if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
                and node.name == method_name
            )
            return {
                node.func.id
                for node in ast.walk(method)
                if isinstance(node, ast.Call) and isinstance(node.func, ast.Name)
            }

        self.assertIn("prepare_live_storage", called_names("validate_live_storage"))
        self.assertIn(
            "prepare_live_storage",
            called_names("_save_system_restore_state_locked_impl"),
        )
        unchanged = self.fixture("live_v1_canonical.json")
        self.assertTrue(prepare_live_storage(unchanged)[2].valid)

        storage_source = source_path.read_text(encoding="utf-8")
        health_method = storage_source.split("    def validate_live_storage", 1)[1].split(
            "    def storage_write_health", 1
        )[0]
        scheduler = storage_source.split("    def schedule_save", 1)[1].split(
            "    async def async_shutdown", 1
        )[0]
        self.assertIn("self._scheduled_save_wakeup.set()", health_method)
        self.assertIn("self._scheduled_save_wakeup.wait()", scheduler)

    def test_invalid_state_reports_exact_safe_path_and_value_summary(self):
        value = self.fixture("live_v1_canonical.json")
        value["state"] = "arming_broken"
        report = validate_canonical_storage(value)
        self.assertFalse(report.valid)
        issue = next(item for item in report.errors if item["path"] == "state")
        self.assertEqual(issue["code"], "unknown_enum")
        self.assertEqual(issue["expected"], "supported alarm state")
        self.assertEqual(issue["actual"], "str:arming_broken")
        self.assertNotIn("users", issue["actual"])

    def test_dangling_references_fail_strict_validation(self):
        value = self.fixture("live_v1_canonical.json")
        value["notifications"]["groups"]["household"] = ["missing"]
        report = validate_canonical_storage(value, strict_references=True)
        self.assertFalse(report.valid)
        self.assertIn("dangling_reference", [item["code"] for item in report.errors])

    def test_current_runtime_reference_shapes_are_checked(self):
        value = self.fixture("live_v1_canonical.json")
        value["modes"]["armed_home"].pop("active_zones", None)
        value["modes"]["armed_home"]["zones"] = {"missing_zone": True}
        value["zones"]["perimeter"]["sensors"] = ["missing_sensor"]
        value["notifications"]["groups"] = {"household": ["missing_phone"]}
        value["notifications"]["rules"] = {
            "alarm_armed": {
                "target": {"groups": ["missing_group"], "devices": ["missing_phone"]}
            }
        }

        live = validate_canonical_storage(value, strict_references=False)
        self.assertTrue(live.valid)
        warning_paths = {item["path"] for item in live.warnings}
        self.assertIn("modes.armed_home.zones", warning_paths)
        self.assertIn("zones.perimeter.sensors", warning_paths)
        self.assertIn("notifications.groups.household", warning_paths)
        self.assertIn("notifications.rules.alarm_armed.target.groups", warning_paths)
        self.assertIn("notifications.rules.alarm_armed.target.devices", warning_paths)

        strict = validate_canonical_storage(value, strict_references=True)
        self.assertFalse(strict.valid)
        self.assertTrue(warning_paths <= {item["path"] for item in strict.errors})

    def test_malformed_current_runtime_shapes_are_blocking(self):
        value = self.fixture("live_v1_canonical.json")
        value["notifications"]["groups"] = {"household": "phone"}
        value["modes"]["armed_home"]["zones"] = []
        value["zones"]["perimeter"]["sensors"] = "front_contact"

        report = validate_canonical_storage(value)
        self.assertFalse(report.valid)
        paths = {item["path"] for item in report.errors}
        self.assertIn("notifications.groups.household", paths)
        self.assertIn("modes.armed_home.zones", paths)
        self.assertIn("zones.perimeter.sensors", paths)

    def test_zone_and_mode_integrity_errors_are_blocking(self):
        value = self.fixture("live_v1_canonical.json")
        value["zones"]["perimeter"]["sensors"] = [
            "front_contact",
            "front_contact",
        ]
        value["modes"]["armed_home"].update(
            {
                "enabled": "yes",
                "trigger_type": "eventually",
                "notification_severity": "loudest",
                "excluded_sensors": ["front_contact", "front_contact"],
            }
        )

        report = validate_canonical_storage(value)

        self.assertFalse(report.valid)
        paths = {item["path"] for item in report.errors}
        self.assertIn("zones.perimeter.sensors", paths)
        self.assertIn("modes.armed_home.enabled", paths)
        self.assertIn("modes.armed_home.trigger_type", paths)
        self.assertIn("modes.armed_home.notification_severity", paths)
        self.assertIn("modes.armed_home.excluded_sensors", paths)

    def test_hostile_zone_and_mode_shapes_report_errors_without_crashing(self):
        value = self.fixture("live_v1_canonical.json")
        value["zones"]["perimeter"]["sensors"] = [
            "front_contact",
            {"not": "an id"},
        ]
        value["modes"]["armed_home"].update(
            {
                "label_source": ["custom"],
                "trigger_type": {"kind": "instant"},
                "notification_severity": ["critical"],
                "excluded_sensors": ["front_contact", {"not": "an id"}],
            }
        )

        report = validate_canonical_storage(value)

        self.assertFalse(report.valid)
        paths = {item["path"] for item in report.errors}
        self.assertIn("zones.perimeter.sensors", paths)
        self.assertIn("modes.armed_home.label_source", paths)
        self.assertIn("modes.armed_home.trigger_type", paths)
        self.assertIn("modes.armed_home.notification_severity", paths)
        self.assertIn("modes.armed_home.excluded_sensors", paths)

    def test_embedded_history_defaults_off_and_preserves_existing_choices(self):
        value = self.fixture("live_v1_canonical.json")
        value["ui"]["hidden_tabs"] = ["mqtt_manager"]
        value.setdefault("ui_panels", {})["history_panel_enabled"] = True
        value["ui"].pop("history_tab_enabled", None)
        for setting, expected in [(None, False), (True, True), ("true", False)]:
            if setting is not None:
                value["ui"]["history_tab_enabled"] = setting
            normalized, _, report = prepare_live_storage(value)
            self.assertTrue(report.valid)
            self.assertIs(normalized["ui"]["history_tab_enabled"], expected)
            self.assertEqual(normalized["ui"]["hidden_tabs"], ["mqtt_manager"])
            self.assertIs(normalized["ui_panels"]["history_panel_enabled"], True)

    def test_optional_ui_repairs_and_unknown_fields_are_non_destructive(self):
        value = self.fixture("live_v1_canonical.json")
        value["ui"]["clock_format"] = "broken"
        value["ui"]["hidden_tabs"] = "broken"
        value["delays"] = {"legacy": True}
        value["future_additive_field"] = {"preserve": True}
        source = copy.deepcopy(value)

        normalized, paths, report = prepare_live_storage(value)

        self.assertTrue(report.valid)
        self.assertEqual(value, source)
        self.assertEqual(normalized["ui"]["clock_format"], "auto")
        self.assertEqual(normalized["ui"]["hidden_tabs"], [])
        self.assertEqual(normalized["delays"], {"legacy": True})
        self.assertEqual(normalized["future_additive_field"], {"preserve": True})
        self.assertIn("ui.clock_format", paths)
        self.assertIn("ui.hidden_tabs", paths)
        self.assertIn("deprecated_field", [item["code"] for item in report.warnings])

    def test_bridge_commits_once_and_preserves_exact_recovery(self):
        source = self.fixture("live_v0_unversioned.json")
        normalized, _ = normalize_canonical_storage(source)
        live = _FakeStore(source)
        recovery = _FakeStore(None)
        bridge = LegacyStorageBridge.__new__(LegacyStorageBridge)
        bridge._live_store = live
        bridge._recovery_store = recovery
        bridge.last_report = None
        candidate, report = asyncio.run(bridge.commit(source=source, normalized=normalized))
        self.assertTrue(report["committed"])
        self.assertEqual(len(live.saves), 1)
        self.assertEqual(recovery.value["snapshots"][0]["data"], source)
        self.assertEqual(classify_storage_schema(candidate), "canonical")

    def test_bridge_rolls_back_exact_source_when_verification_fails(self):
        source = self.fixture("live_v0_unversioned.json")
        normalized, _ = normalize_canonical_storage(source)
        live = _FakeStore(source, corrupt_after_first_save=True)
        recovery = _FakeStore(None)
        bridge = LegacyStorageBridge.__new__(LegacyStorageBridge)
        bridge._live_store = live
        bridge._recovery_store = recovery
        bridge.last_report = None
        with self.assertRaises(RuntimeError):
            asyncio.run(bridge.commit(source=source, normalized=normalized))
        self.assertEqual(live.value, source)
        self.assertEqual(live.saves[-1], source)

    def test_no_public_migration_endpoint_or_control(self):
        api = ((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8")
        system_ui = ((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "www/home_alarm/components/system.js").read_text(encoding="utf-8")
        self.assertNotIn("/api/home_alarm/storage_migration", api)
        self.assertNotIn("Run storage migration", system_ui)
        self.assertIn("storage_health", api)

    def test_backup_and_recovery_compatibility_remain_independent(self):
        backup = ((Path(__file__).parents[1] / "custom_components" / "home_alarm") / "system_backup_manager.py").read_text(encoding="utf-8")
        self.assertIn("recovery", backup.lower())
        self.assertIn("restore", backup.lower())
        self.assertNotIn("LegacyStorageBridge", backup)


    def test_malformed_entry_transition_is_recoverable_and_visible(self):
        value = self.fixture("live_v1_canonical.json")
        value["state"] = "pending"
        value["last_armed"] = "armed_home"
        value["entry_transition"] = "corrupt"

        normalized, paths, report = prepare_live_storage(value)

        self.assertTrue(report.valid)
        self.assertNotIn("entry_transition", paths)
        self.assertEqual(normalized["entry_transition"], "corrupt")
        warnings = {(item["code"], item["path"]) for item in report.warnings}
        self.assertIn(
            ("invalid_runtime_metadata", "entry_transition"),
            warnings,
        )

    def test_missing_transition_metadata_does_not_block_fail_safe_startup(self):
        value = self.fixture("live_v1_canonical.json")
        value["state"] = "arming_away"
        value["last_armed"] = "armed_away"
        value.pop("alarm_transition", None)

        report = validate_canonical_storage(value)

        self.assertTrue(report.valid)
        warnings = {(item["code"], item["path"]) for item in report.warnings}
        self.assertIn(
            ("missing_runtime_metadata", "alarm_transition"),
            warnings,
        )

    def test_valid_entry_transition_round_trips_without_normalization(self):
        value = self.fixture("live_v1_canonical.json")
        value["state"] = "pending"
        value["last_armed"] = "armed_home"
        value["entry_transition"] = {
            "transition_id": "entry_1",
            "kind": "entry_delay",
            "mode": "armed_home",
            "started_at": "2026-07-30T14:00:00+00:00",
            "deadline_at": "2026-07-30T14:01:00+00:00",
            "events": [{"sensor_id": "front_contact", "sensor": "Front"}],
            "status": "active",
        }
        source = copy.deepcopy(value)

        normalized, paths, report = prepare_live_storage(value)

        self.assertTrue(report.valid)
        self.assertNotIn("entry_transition", paths)
        self.assertEqual(normalized["entry_transition"], source["entry_transition"])
        self.assertFalse(any(
            item["code"] == "invalid_runtime_metadata"
            for item in report.warnings
        ))
if __name__ == "__main__":
    unittest.main()
