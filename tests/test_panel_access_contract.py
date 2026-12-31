"""Panel-access setting, catalogs, UI warnings and schema contracts."""
import ast
import json
import unittest
from pathlib import Path

from private_files import private

from storage_schema import normalize_canonical_storage, validate_canonical_storage

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class SettingTests(unittest.TestCase):
    def test_policy_is_revoked_before_the_setting_mutation(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        branch = source.split('elif section == "ui_panels":', 1)[1].split('elif section', 1)[0]
        self.assertIn('data["app_access"] != panels.get("app_access", "elevation")', branch)
        self.assertIn('data["app_allow_users_config"] != panels.get("app_allow_users_config", False)', branch)
        self.assertIn('data["app_allow_users_history"] != panels.get("app_allow_users_history", False)', branch)
        self.assertIn('data["history_panel_enabled"] != panels.get("history_panel_enabled", False)', branch)
        self.assertLess(branch.index("revoke_panel_access_policy(hass)"), branch.index("_deep_update("))

    def validator(self):
        names = {"_validate_config_update_shape", "_require_dict_payload", "_reject_unknown_keys"}
        nodes = [n for n in ast.parse((ROOT / "api.py").read_text(encoding="utf-8")).body
                 if getattr(n, "name", None) in names]
        namespace = {"_error": lambda message, status=400: (message, status)}
        exec(compile(ast.Module(body=nodes, type_ignores=[]), "api.py", "exec"), namespace)
        return namespace["_validate_config_update_shape"]

    def test_history_tab_accepts_only_an_explicit_boolean(self):
        validate = self.validator()
        for setting in (False, True):
            self.assertIsNone(validate("ui", {"history_tab_enabled": setting}))
        for invalid in ("true", 1, None):
            self.assertEqual(validate("ui", {"history_tab_enabled": invalid}),
                             ("invalid_history_tab_enabled", 400))

    def test_only_documented_settings_and_wire_types_are_accepted(self):
        validate = self.validator()
        for mode in ("all", "elevation", "disabled"):
            self.assertIsNone(validate("ui_panels", {"app_access": mode}))
        for mode in ("ALL", "unknown", None, True, 1, [], {}):
            with self.subTest(mode=mode):
                self.assertEqual(validate("ui_panels", {"app_access": mode}), ("invalid_app_access", 400))
        self.assertIsNone(validate("ui_panels", {"history_panel_enabled": False}))
        self.assertIsNotNone(validate("ui_panels", {"history_panel_enabled": "false"}))
        self.assertIsNotNone(validate("ui_panels", {"unknown": True}))
        self.assertIsNotNone(validate("ui_panels", []))
        for setting in ("app_allow_users_config", "app_allow_users_history"):
            for allowed in (True, False):
                self.assertIsNone(validate("ui_panels", {setting: allowed}))
            for invalid in ("true", 1, None, [], {}):
                self.assertEqual(validate("ui_panels", {setting: invalid}),
                                 (f"invalid_{setting}", 400))

    def test_history_permission_repairs_to_off_and_does_not_enable_the_panel(self):
        for invalid in (None, "true", 1, [], {}):
            source = {"schema_version": 1, "ui_panels": {"app_allow_users_history": invalid}}
            self.assertTrue(any(error["path"] == "ui_panels.app_allow_users_history"
                                for error in validate_canonical_storage(source).errors))
            normalized, repaired = normalize_canonical_storage(source)
            self.assertIs(normalized["ui_panels"]["app_allow_users_history"], False)
            self.assertIs(normalized["ui_panels"].get("history_panel_enabled", False), False)
            self.assertIn("ui_panels.app_allow_users_history", repaired)
            self.assertEqual(source["ui_panels"]["app_allow_users_history"], invalid)
        normalized, _ = normalize_canonical_storage({"schema_version": 1})
        self.assertIs(normalized["ui_panels"]["app_allow_users_history"], False)

    def test_default_and_invalid_modes_repair_without_mutating_source(self):
        for mode in (None, "wrong", [], {}, True):
            source = {"schema_version": 1, "ui_panels": {"app_access": mode}}
            normalized, repaired = normalize_canonical_storage(source)
            self.assertEqual(normalized["ui_panels"]["app_access"], "elevation")
            self.assertIn("ui_panels.app_access", repaired)
            self.assertEqual(source["ui_panels"]["app_access"], mode)
        normalized, _ = normalize_canonical_storage({"schema_version": 1, "ui_panels": {}})
        self.assertEqual(normalized["ui_panels"]["app_access"], "elevation")
        self.assertFalse(normalized["ui_panels"]["app_allow_users_config"])
        for allowed in (True, False):
            normalized, _ = normalize_canonical_storage({
                "schema_version": 1, "ui_panels": {"app_allow_users_config": allowed},
            })
            self.assertIs(normalized["ui_panels"]["app_allow_users_config"], allowed)
            self.assertFalse(any(error["path"] == "ui_panels.app_allow_users_config"
                                 for error in validate_canonical_storage(normalized).errors))
        for invalid in ("true", 1, None, [], {}):
            source = {"schema_version": 1, "ui_panels": {"app_allow_users_config": invalid}}
            self.assertTrue(any(error["path"] == "ui_panels.app_allow_users_config"
                                for error in validate_canonical_storage(source).errors))
            normalized, repaired = normalize_canonical_storage(source)
            self.assertIs(normalized["ui_panels"]["app_allow_users_config"], False)
            self.assertIn("ui_panels.app_allow_users_config", repaired)
            self.assertEqual(source["ui_panels"]["app_allow_users_config"], invalid)


class PanelUiTests(unittest.TestCase):
    def test_setting_saves_and_warnings_follow_selected_role(self):
        components = ROOT / "www/home_alarm/components"
        system = (components / "system.js").read_text(encoding="utf-8")
        self.assertIn('this._dispatch("ui_panels", { app_access: e.target.value })', system)
        self.assertIn('["all", "elevation", "disabled"]', system)
        self.assertIn('this._dispatch("ui_panels", { app_allow_users_config: e.target.checked })', system)
        self.assertIn('system.appAccess.configLockRecommendation', system)
        self.assertIn('this._dispatch("ui_panels", { app_allow_users_history: e.target.checked })', system)
        self.assertIn('.disabled=${!historyEnabled}', system)
        users = (components / "users.js").read_text(encoding="utf-8")
        self.assertEqual(users.count('f.role === "admin" ? html`<ha-alert alert-type="info">'), 2)
        wizard = (components / "setup_wizard.js").read_text(encoding="utf-8")
        self.assertIn('f.role === "admin" ? html`', wizard)
        self.assertIn('users.modern.adminManagementNote', wizard)

    def test_all_web_catalogs_contain_translated_policy_and_management_guidance(self):
        for path in (ROOT / "www/home_alarm/i18n").glob("*.js"):
            if path.stem in {"index", "registry"}:
                continue
            with self.subTest(locale=path.stem):
                text = path.read_text(encoding="utf-8-sig").strip()
                if not text.startswith("export default {"):
                    continue
                catalog = json.loads(text[len("export default "):].rstrip(";"))["panel"]
                access = catalog["system"]["appAccess"]
                self.assertEqual(set(access["options"]), {"all", "elevation", "disabled"})
                self.assertEqual(set(access["optionDescriptions"]), set(access["options"]))
                self.assertTrue(all(access["optionDescriptions"].values()))
                self.assertTrue(access["label"])
                self.assertTrue(access["help"])
                self.assertTrue(access["allowUsers"])
                self.assertTrue(access["usersHelp"])
                self.assertTrue(access["configLockRecommendation"])
                self.assertTrue(access["allowUsersHistory"])
                self.assertTrue(access["historyUsersHelp"])
                self.assertTrue(catalog["users"]["modern"]["adminManagementNote"])
                if path.stem != "en" and not path.stem.startswith("x-"):
                    self.assertNotEqual(access["label"], "Access from the RUBISE app")

    def test_grant_and_policy_schemas_validate_documented_responses(self):
        from jsonschema import Draft202012Validator
        from referencing import Registry, Resource

        schemas = {}
        registry = Registry()
        for path in private("Mobile_app/protocol/schemas").glob("mobile_panel_access*.json"):
            schema = json.loads(path.read_text(encoding="utf-8"))
            schemas[path.name] = schema
            registry = registry.with_resource(schema["$id"], Resource.from_contents(schema))
        schema = schemas["mobile_panel_access_state_v1.schema.json"]
        validator = Draft202012Validator(schema, registry=registry)
        validator.validate({"visible": False, "mode": "disabled"})
        validator.validate({
            "visible": True, "mode": "elevation",
            "panels": {"config": {"state": "available"}, "history": {"state": "not_enabled"}},
            "elevation_methods": ["device_unlock", "admin_pin"],
            "grant": {"active": True, "mode": "elevation", "method": "device_unlock", "expires_in": 600},
        })
        validator.validate({
            "visible": True, "mode": "all",
            "panels": {"config": {"state": "admin_required"}, "history": {"state": "available"}},
            "elevation_methods": [], "grant": {"active": False},
        })
        validator.validate({
            "visible": True, "mode": "all",
            "panels": {"config": {"state": "available"}, "history": {"state": "admin_required"}},
            "elevation_methods": [],
            "grant": {"active": True, "mode": "all", "method": "user_profile", "expires_in": 1800},
        })
        self.assertFalse(validator.is_valid({"visible": True, "mode": "disabled"}))


if __name__ == "__main__":
    unittest.main()
