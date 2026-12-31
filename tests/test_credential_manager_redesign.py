"""Regression coverage for the Credential Manager policy/UX redesign."""

import asyncio
import ast
import copy
from pathlib import Path
import unittest

from tests.test_setup_wizard_storage import storage_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
USERS_JS = (ROOT / "www/home_alarm/components/users.js").read_text(encoding="utf-8")
ESPHOME_MANAGER_JS = (ROOT / "www/home_alarm/components/esphome_manager.js").read_text(encoding="utf-8")
API_PY = (ROOT / "api.py").read_text(encoding="utf-8")
PANEL_JS = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")


class CredentialManagerStorageTests(unittest.TestCase):
    def setUp(self):
        self.storage = storage_module.AlarmStorage(None)
        self.storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        self.storage.data["users"] = [{
            "id": "user_1", "name": "Alex", "role": "admin", "enabled": True,
            "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": [],
        }]
        self.identity = self.storage.add_credential_identity("user_1", label="Front tag")

    def test_legacy_policy_terms_migrate_without_changing_enforcement(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "reader_1",
            "source_type": "esphome",
            "authorization_policy": {
                "behavior": "authorize_next_action",
                "trust_level": "trusted_authentication",
                "authentication_policy": "tag_then_pin",
            },
        })
        self.assertEqual("authentication", reader["security_capability"])
        self.assertEqual("credential_then_pin", reader["additional_verification"])
        self.assertEqual("tag_then_pin", reader["authentication_policy"])

    def test_companion_setup_is_not_exposed_by_credential_manager(self):
        self.assertIn("openCredentialManagerTab(tabId)", USERS_JS)
        self.assertIn('["credentials", "readers", "help"]', USERS_JS)
        self.assertNotIn('["companion", t("credentialManager.companion.title")]', USERS_JS)
        self.assertNotIn("home_alarm/companion_devices", USERS_JS)

    def test_fingerprint_operations_resolve_managed_owner_from_source_binding(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "fingerprint_reader",
            "name": "Fingerprint reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed_panel_7"},
            "capabilities": {"credential_inputs": ["fingerprint"]},
        })

        resolved, protection = self.storage.fingerprint_module_protection_for_device(
            "managed_panel_7"
        )
        public = self.storage._credential_reader_public_payload(reader)

        self.assertEqual(reader["reader_id"], resolved["reader_id"])
        self.assertIsInstance(protection, dict)
        self.assertEqual("managed_panel_7", public["managed_device_id"])

    def test_reader_retirement_preserves_and_orphans_overrides(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "reader_1",
            "source_type": "mqtt",
            "security_capability": "authentication",
        })
        binding = self.storage.upsert_credential_reader_binding({
            "credential_id": self.identity["credential_id"],
            "reader_id": reader["reader_id"],
            "behavior": "authorize_next_action",
        })
        self.storage.remove_credential_reader(reader["reader_id"])
        retired = self.storage.find_credential_reader(reader["reader_id"])
        self.assertEqual("removed", retired["lifecycle_state"])
        self.assertFalse(retired["enabled"])
        retained = self.storage.get_credential_reader_binding(
            self.identity["credential_id"], reader["reader_id"]
        )
        self.assertEqual(binding["binding_id"], retained["binding_id"])
        self.assertTrue(retained["orphaned"])
        self.assertFalse(retained["enabled"])

    def test_discovery_does_not_resurrect_retired_reader(self):
        self.storage.upsert_credential_reader({"reader_id": "reader_1", "source_type": "mqtt"})
        self.storage.remove_credential_reader("reader_1")
        rediscovered = self.storage.upsert_credential_reader({
            "reader_id": "reader_1", "source_type": "mqtt", "enabled": True,
        })
        self.assertEqual("removed", rediscovered["lifecycle_state"])
        self.assertFalse(rediscovered["enabled"])

    def test_removed_esphome_owner_purges_derived_reader_and_bindings(self):
        self.storage.get_esphome_manager().setdefault("devices", {})["panel_3"] = {
            "managed_id": "panel_3", "role": "alarm_panel", "enabled": True,
        }
        reader = self.storage.upsert_credential_reader({
            "reader_id": "panel_3_reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "panel_3"},
        })
        self.storage.upsert_credential_reader_binding({
            "credential_id": self.identity["credential_id"],
            "reader_id": reader["reader_id"],
            "behavior": "authorize_next_action",
        })
        self.storage.get_esphome_manager()["devices"].pop("panel_3")

        result = self.storage.reconcile_credential_reader_source_owners()

        removed = self.storage.find_credential_reader(reader["reader_id"])
        binding = self.storage.get_credential_reader_binding(
            self.identity["credential_id"], reader["reader_id"]
        )
        self.assertEqual([reader["reader_id"]], result["retired_reader_ids"])
        self.assertEqual("removed", removed["lifecycle_state"])
        self.assertTrue(binding["orphaned"])

    def test_disabled_owner_and_invalid_mqtt_binding_fail_closed(self):
        self.storage.get_esphome_manager().setdefault("devices", {})["panel_1"] = {
            "managed_id": "panel_1", "role": "credential_reader", "enabled": False,
        }
        esphome = self.storage.upsert_credential_reader({
            "reader_id": "panel_1_reader", "source_type": "esphome",
            "source_binding": {"device_id": "panel_1"},
        })
        mqtt = self.storage.upsert_credential_reader({
            "reader_id": "mqtt_reader", "source_type": "mqtt",
            "source_binding": {"topic": ""},
        })

        result = self.storage.reconcile_credential_reader_source_owners()

        self.assertCountEqual(
            [esphome["reader_id"], mqtt["reader_id"]],
            result["suspended_reader_ids"],
        )
        for reader_id in result["suspended_reader_ids"]:
            reader = self.storage.find_credential_reader(reader_id)
            self.assertEqual("unavailable", reader["lifecycle_state"])
            self.assertFalse(reader["enabled"])

    def test_removed_ha_device_purges_only_bound_reader(self):
        bound = self.storage.upsert_credential_reader({
            "reader_id": "phone_reader", "source_type": "companion_app",
            "source_binding": {"device_id": "phone_1"},
        })
        virtual = self.storage.find_credential_reader("ha_tag_default")

        result = self.storage.reconcile_credential_reader_source_owners(
            ha_device_ids={"another_device"}
        )

        self.assertEqual([bound["reader_id"]], result["retired_reader_ids"])
        self.assertEqual("removed", self.storage.find_credential_reader(bound["reader_id"])["lifecycle_state"])
        self.assertEqual("active", virtual["lifecycle_state"])

    def test_restoring_reader_is_disabled_and_does_not_restore_pair_authority(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "reader_1", "source_type": "home_assistant_tag", "enabled": True,
        })
        self.storage.upsert_credential_reader_binding({
            "credential_id": self.identity["credential_id"],
            "reader_id": reader["reader_id"], "behavior": "direct_action",
        })
        self.storage.remove_credential_reader(reader["reader_id"])
        restored = self.storage.restore_credential_reader(reader["reader_id"])
        binding = self.storage.get_credential_reader_binding(self.identity["credential_id"], reader["reader_id"])
        self.assertEqual("disabled", restored["lifecycle_state"])
        self.assertFalse(restored["enabled"])
        self.assertFalse(binding["enabled"])
        self.assertTrue(binding["orphaned"])

    def test_activity_retention_has_bounded_record_limit(self):
        settings = self.storage.update_credential_activity_settings(
            retention_days=30, max_records=50
        )
        self.assertEqual(50, settings["max_records"])
        with self.assertRaises(ValueError):
            self.storage.update_credential_activity_settings(
                retention_days=30, max_records=1001
            )

    def test_public_activity_whitelist_excludes_runtime_tokens(self):
        self.storage.log_credential_scan({
            "action": "credential_seen",
            "result": "success",
            "pending_action_id": "pending-secret",
            "enrollment_token": "enrollment-secret",
            "credential_id": self.identity["credential_id"],
        })
        public = self.storage.credential_identity_public_payload()["recent_scans"][-1]
        self.assertNotIn("pending_action_id", public)
        self.assertNotIn("enrollment_token", public)

    def test_public_reader_payload_recursively_excludes_secret_material(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "reader_secret_test",
            "source_type": "mqtt",
            "source_binding": {
                "topic": "alarm/reader/tag",
                "api_key": "never-public",
            },
            "capabilities": {
                "accepted_formats": ["mqtt_uid"],
                "admin_pin": "001234",
            },
        })
        reader["password"] = "never-public"
        reader.setdefault("fingerprint_module_protection", {})["secret_ref"] = "vault-ref"

        public = self.storage._credential_reader_public_payload(reader)

        self.assertNotIn("password", public)
        self.assertNotIn("api_key", public["source_binding"])
        self.assertNotIn("admin_pin", public["capabilities"])
        self.assertNotIn("secret_ref", public["fingerprint_module_protection"])
        self.assertEqual("alarm/reader/tag", public["source_binding"]["topic"])

    def test_invalid_identity_policy_update_is_atomic(self):
        before = copy.deepcopy(self.identity)

        with self.assertRaises(ValueError):
            self.storage.update_credential_identity(
                self.identity["credential_id"],
                label="Must not leak",
                authorization_window_seconds="not-a-number",
            )

        self.assertEqual(before, self.identity)

    def test_invalid_default_policy_update_is_atomic(self):
        defaults = self.storage.get_credential_identity_registry()["authorization_defaults"]
        before = copy.deepcopy(defaults)

        with self.assertRaises(ValueError):
            self.storage.update_credential_authorization_defaults({
                "behavior": "direct_action",
                "authorization_window_seconds": "not-a-number",
            })

        self.assertEqual(before, defaults)

    def test_unknown_identity_policy_values_are_rejected_atomically(self):
        invalid_updates = (
            {"reader_access_mode": "sometimes"},
            {"default_behavior": "unlock_everything"},
            {"grant_scope": "the_whole_network"},
            {"direct_action_type": "toggle_forever"},
            {"direct_action": "erase_alarm"},
            {"state_aware_arm_action": "disarm"},
        )
        for update in invalid_updates:
            before = copy.deepcopy(self.identity)
            with self.subTest(update=update), self.assertRaises(ValueError):
                self.storage.update_credential_identity(
                    self.identity["credential_id"], **update
                )
            self.assertEqual(before, self.identity)

    def test_unknown_default_policy_values_are_rejected_atomically(self):
        defaults = self.storage.get_credential_identity_registry()["authorization_defaults"]
        for update in (
            {"behavior": "unlock_everything"},
            {"grant_scope": "the_whole_network"},
        ):
            before = copy.deepcopy(defaults)
            with self.subTest(update=update), self.assertRaises(ValueError):
                self.storage.update_credential_authorization_defaults(update)
            self.assertEqual(before, defaults)

    def test_binding_toggle_only_updates_its_legacy_credential(self):
        user = self.storage.find_user_by_id("user_1")
        user["fingerprints"] = [
            {
                "id": "finger_legacy_1", "enabled": True,
                "managed_device_id": "panel_1", "finger_id": 1,
            },
            {
                "id": "finger_legacy_2", "enabled": True,
                "managed_device_id": "panel_1", "finger_id": 2,
            },
        ]
        self.identity["bindings"] = [
            {
                "binding_id": "binding_1",
                "binding_type": "fingerprint_template",
                "managed_device_id": "panel_1",
                "template_slot": 1,
                "legacy_user_credential_id": "finger_legacy_1",
                "enabled": True,
            },
            {
                "binding_id": "binding_2",
                "binding_type": "fingerprint_template",
                "managed_device_id": "panel_1",
                "template_slot": 2,
                "legacy_user_credential_id": "finger_legacy_2",
                "enabled": True,
            },
        ]

        self.storage.set_credential_binding_enabled("binding_1", False)

        self.assertFalse(user["fingerprints"][0]["enabled"])
        self.assertTrue(user["fingerprints"][1]["enabled"])

    def test_identity_default_label_matches_credential_type(self):
        rfid = self.storage.add_credential_identity("user_1", credential_type="rfid")
        fingerprint = self.storage.add_credential_identity(
            "user_1", credential_type="fingerprint"
        )

        self.assertEqual("RFID credential", rfid["label"])
        self.assertEqual("Fingerprint", fingerprint["label"])

    def test_revoked_identity_cannot_report_successful_reenable(self):
        self.identity["revoked"] = True

        with self.assertRaisesRegex(ValueError, "cannot be enabled"):
            self.storage.update_credential_identity(
                self.identity["credential_id"], enabled=True
            )

        self.assertTrue(self.identity["revoked"])

    def test_audit_can_join_an_enclosing_storage_transaction(self):
        save_calls = []

        async def fake_save(**kwargs):
            save_calls.append(kwargs)

        self.storage.save = fake_save
        asyncio.run(self.storage.log_credential_audit(
            "credential_identity_created", persist=False
        ))

        self.assertEqual([], save_calls)
        self.assertEqual(
            "credential_identity_created",
            self.storage.get_credential_audit_log()[-1]["action"],
        )


class CredentialManagerUiContractTests(unittest.TestCase):
    def test_read_only_credential_posts_use_the_command_lane(self):
        classifier = PANEL_JS[
            PANEL_JS.index("function panelWriteKind") :
            PANEL_JS.index("function immutableApiPayload")
        ]
        self.assertIn('normalizedPath === "home_alarm/credentials/fingerprint_module"', classifier)
        for action in (
            "preview", "detect", "inventory", "restore_credentials_preview",
            "test_identity", "test_effective_policy",
        ):
            self.assertIn(f'"{action}"', classifier)

    def test_enrollment_lifecycle_and_activity_cleanup_share_the_command_contract(self):
        classifier = PANEL_JS[
            PANEL_JS.index("const OPERATIONAL_PANEL_WRITES") :
            PANEL_JS.index("function immutableApiPayload")
        ]
        self.assertIn("enroll\\/(?:preflight|start|cancel)", classifier)
        self.assertIn("tag_enrollment\\/(?:start|cancel)", classifier)
        self.assertIn('normalizedPath === "home_alarm/credential_activity"', classifier)
        self.assertIn('action === "settings"', classifier)
        for view in (
            "AlarmCredentialEnrollStartView",
            "AlarmCredentialEnrollPreflightView",
            "AlarmCredentialEnrollCancelView",
            "AlarmCredentialTagEnrollmentStartView",
            "AlarmCredentialTagEnrollmentCancelView",
        ):
            self.assertIn(f"register({view}, protect=False)", API_PY)
        activity = API_PY[
            API_PY.index("class AlarmCredentialActivityView") :
            API_PY.index("def _rf_bridge_summary_payload")
        ]
        self.assertIn(
            'config_lock_exempt_actions = frozenset({"cleanup", "clear", "delete_filtered"})',
            activity,
        )
        # Every activity action (settings, cleanup, clear, delete_filtered) goes
        # through the same history-preserving specialized save path.
        self.assertIn("await _save_specialized_mutation(", activity)
        self.assertNotIn("await storage.save(emit_config_changed=False)", activity)

    def test_fingerprint_preflight_exposes_only_safe_inventory_controls(self):
        endpoint = API_PY[
            API_PY.index("class AlarmCredentialEnrollPreflightView"):
            API_PY.index("class AlarmCredentialEnrollCancelView")
        ]
        self.assertIn('"physical_delete_supported"', endpoint)
        self.assertIn('"fingerprint_capacity"', endpoint)
        self.assertNotIn('"protection": preflight', endpoint)

    def test_reader_policy_round_trip_preserves_server_owned_protection(self):
        tree = ast.parse(API_PY, filename=str(ROOT / "api.py"))
        function = next(
            node for node in tree.body
            if isinstance(node, ast.FunctionDef)
            and node.name == "_preserve_credential_reader_server_state"
        )
        namespace = {"copy": copy}
        exec(compile(ast.Module(body=[function], type_ignores=[]), "api.py", "exec"), namespace)

        protected = {
            "enabled": True,
            "state": "replacement_suspected",
            "secret_ref": "vault-ref",
            "staged_operation": {"operation_id": "pending-1"},
        }

        class Storage:
            def find_credential_reader(self, reader_id):
                self.reader_id = reader_id
                return {
                    "reader_id": "reader-1",
                    "fingerprint_module_protection": protected,
                }

        storage = Storage()
        incoming = {
            "reader_id": "reader-1",
            "authorization_policy": {"behavior": "identify_only"},
            "fingerprint_module_protection": {"enabled": True},
        }
        result = namespace["_preserve_credential_reader_server_state"](storage, incoming)

        self.assertEqual(storage.reader_id, "reader-1")
        self.assertEqual(result["fingerprint_module_protection"], protected)
        self.assertIsNot(result["fingerprint_module_protection"], protected)

    def test_reader_policy_round_trip_cannot_reassign_discovered_owner(self):
        tree = ast.parse(API_PY, filename=str(ROOT / "api.py"))
        function = next(
            node for node in tree.body
            if isinstance(node, ast.FunctionDef)
            and node.name == "_preserve_credential_reader_server_state"
        )
        namespace = {"copy": copy}
        exec(compile(ast.Module(body=[function], type_ignores=[]), "api.py", "exec"), namespace)

        existing = {
            "reader_id": "reader-1",
            "source_type": "esphome",
            "source_binding": {"device_id": "panel-1", "normalization": "upper_hex"},
            "owner_incarnation_id": "incarnation-1",
            "capabilities": {"accepted_formats": ["rfid_uid", "fingerprint_template"]},
        }

        class Storage:
            def find_credential_reader(self, _reader_id):
                return existing

        result = namespace["_preserve_credential_reader_server_state"](Storage(), {
            "reader_id": "reader-1",
            "source_type": "mqtt",
            "source_binding": {"topic": "attacker/reassignment"},
            "capabilities": {"accepted_formats": ["mqtt_uid"]},
        })

        self.assertEqual("esphome", result["source_type"])
        self.assertEqual(existing["source_binding"], result["source_binding"])
        self.assertEqual(existing["capabilities"], result["capabilities"])
        self.assertEqual("incarnation-1", result["owner_incarnation_id"])

    def test_generic_upsert_cannot_manufacture_managed_reader(self):
        endpoint = API_PY[
            API_PY.index('elif action == "upsert":', API_PY.index("class AlarmCredentialReadersView")):
            API_PY.index('elif action == "upsert_binding":', API_PY.index("class AlarmCredentialReadersView"))
        ]
        self.assertIn("credential_reader_registration_required", endpoint)
        for source_type in ("esphome", "home_assistant_tag", "companion_app"):
            self.assertIn(f'"{source_type}"', endpoint)

    def test_busy_policy_controls_are_disabled_in_every_panel_surface(self):
        renderer = USERS_JS[
            USERS_JS.index("_renderCredentialPolicyFields("):
            USERS_JS.index("async _discoverHaTagReaders")
        ]
        self.assertIn("disabled = false", renderer)
        self.assertGreaterEqual(renderer.count("?disabled=${disabled}"), 6)
        self.assertIn("disabled,", renderer)
        self.assertNotIn("fingerprint_module_protection: authorizationPolicy", USERS_JS)
        self.assertIn("delete payloadReader.fingerprint_module_protection", USERS_JS)

    def test_credential_api_audits_commit_with_the_enclosing_mutation(self):
        endpoint = API_PY[
            API_PY.index("class AlarmCredentialsView"):
            API_PY.index("class AlarmCredentialReadersView")
        ]
        self.assertEqual(3, endpoint.count("persist=False"))

    def test_credential_mutation_endpoints_are_serialized(self):
        for class_name, next_class in (
            ("AlarmCredentialsView", "AlarmCredentialReadersView"),
            ("AlarmCredentialReadersView", "AlarmCredentialPolicyTestView"),
        ):
            start = API_PY.index(f"class {class_name}")
            end = API_PY.index(f"class {next_class}", start)
            endpoint = API_PY[start:end]
            self.assertIn(
                "async with config_lock_transaction(request, storage)",
                endpoint,
            )
            self.assertIn("return await self._post_locked(request)", endpoint)

    def test_only_three_permanent_tabs_remain(self):
        navigation = USERS_JS[
            USERS_JS.index("_renderCredentialManagerNavigation()"):
            USERS_JS.index("_policyLabel(value)")
        ]
        self.assertIn('["credentials"', navigation)
        self.assertIn('["readers"', navigation)
        self.assertIn('["help"', navigation)
        self.assertNotIn('["companion"', navigation)
        self.assertNotIn('["enrollment"', navigation)
        self.assertNotIn('["activity"', navigation)

    def test_companion_configuration_exists_only_in_devices(self):
        for marker in (
            "_renderCompanionDeviceSecurity()",
            "_renderCompanionSecurityDialog()",
            "_loadCompanionDevices(",
            "_saveCompanionSecurity(",
            "home_alarm/companion_devices",
        ):
            self.assertNotIn(marker, USERS_JS)

    def test_enrollment_is_one_primary_action_with_fingerprint_progress(self):
        start = USERS_JS.index("  _renderCredentialsWorkspace() {")
        workspace = USERS_JS[start:USERS_JS.index("  _renderCredentialDialog() {", start)]
        self.assertIn('t("credentialManager.actions.addTag")', workspace)
        self.assertNotIn("_openManualCredentialDialog", workspace)
        self.assertIn('t("users.credentialsPanel.fingerprintProgress"', USERS_JS)
        self.assertIn('t("users.credentialsPanel.fingerprintReposition")', USERS_JS)
        self.assertIn('t("users.credentialsPanel.fingerprintSuccess")', USERS_JS)

    def test_fingerprint_inventory_and_operation_results_stay_visible(self):
        self.assertIn("_openFingerprintSlots(device", ESPHOME_MANAGER_JS)
        self.assertIn('requested_action: "delete_slot"', ESPHOME_MANAGER_JS)
        self.assertIn("response?.slot_inventory", ESPHOME_MANAGER_JS)
        self.assertIn("completed: true", ESPHOME_MANAGER_JS)
        self.assertIn("physical_delete_supported === false", USERS_JS)
        self.assertIn("form.occupied_slots?.length > 0", USERS_JS)

    def test_credentials_are_user_first_and_search_avoids_identifiers(self):
        self.assertIn("_renderCredentialUserGroup(user, identities)", USERS_JS)
        search = USERS_JS[USERS_JS.index("_credentialMatches(identity)"):USERS_JS.index("_testCredentialIdentity(identity)")]
        self.assertNotIn("identity?.credential_id", search)
        self.assertNotIn("alias?.masked_value", search)

    def test_activity_and_test_are_contained_non_mutating_dialogs(self):
        self.assertIn('_credentialUtilityDialog = "activity"', USERS_JS)
        self.assertIn('_credentialUtilityDialog = "test"', USERS_JS)
        self.assertIn('home_alarm/credential_policy_test', USERS_JS)
        self.assertIn("non_mutating", API_PY)
        self.assertIn("register(AlarmCredentialPolicyTestView, protect=False)", API_PY)

    def test_fingerprint_recovery_dialog_is_contained_and_capability_gated(self):
        start = USERS_JS.index('dialog.mode === "fingerprint_protection"')
        dialog = USERS_JS[start:USERS_JS.index('dialog.mode === "manual_identity"', start)]
        self.assertIn("fingerprint-protection-dialog", dialog)
        self.assertIn("fingerprint-dialog-device-copy", dialog)
        self.assertIn("module_control_available", dialog)
        self.assertIn("_renderCredentialAction", dialog)
        self.assertNotIn("binding-policy-card", dialog)
        self.assertIn("managed_device_service_available", API_PY)

    def test_readers_are_source_grouped_and_owner_routed(self):
        self.assertIn("_renderCredentialReadersModern()", USERS_JS)
        self.assertIn('return "esphome_manager"', USERS_JS)
        self.assertIn('return "mqtt_manager"', USERS_JS)
        self.assertIn("credentialManager.readers.inactiveGroup", USERS_JS)

    def test_general_defaults_scopes_discovery_and_responsive_activity_are_visible(self):
        for marker in (
            "credentialManager.defaults.title",
            'allowInherit: false',
            'extraClass: "behavior-choice"',
            'class="surface-picker"',
            "credentialManager.scope.manualCompatibility",
            "discover_ha_tag_readers",
            "register_ha_tag_reader",
            "discover_esphome_readers",
            "register_esphome_reader",
            'class="override-card"',
            'overflow-x: hidden',
            'class="activity-entry-copy"',
        ):
            self.assertIn(marker, USERS_JS)
        self.assertIn("discover_ha_tag_readers", API_PY)
        self.assertIn("register_ha_tag_reader", API_PY)
        self.assertIn("discover_esphome_readers", API_PY)
        self.assertIn("register_esphome_reader", API_PY)

    def test_policy_fields_are_not_rendered_from_enrollment_progress(self):
        start = USERS_JS.index('dialog.mode === "enrollment_wizard" && dialog.step === 4 && dialog.phase !== "tag_confirm"')
        progress = USERS_JS[start:USERS_JS.index('dialog.phase === "tag_confirm"', start)]
        self.assertNotIn('action === "policy"', progress)

    def test_enrollment_is_one_persistent_four_step_wizard(self):
        for marker in (
            'mode: "enrollment_wizard", step: 1',
            'mode: "enrollment_wizard", step: 2',
            'mode: "enrollment_wizard",\n      step: 4',
            '_renderCredentialWizardSteps(dialog.step)',
            'class="credential-wizard-footer"',
            '_credentialWizardContinue()',
            '_credentialWizardBack()',
            '_handleCredentialWizardClosed()',
        ):
            self.assertIn(marker, USERS_JS)
        for legacy_mode in ('mode: "add_picker"', 'mode: "tag_enroll"', 'mode: "enrollment_progress"', 'mode: "tag_confirm"'):
            self.assertNotIn(legacy_mode, USERS_JS)

    def test_credential_manager_render_paths_do_not_use_mwc_buttons(self):
        manager = USERS_JS[USERS_JS.index('_renderCredentialReadersModern()'):USERS_JS.index('_renderUserList()', USERS_JS.index('_renderCredentialReadersModern()'))]
        dialogs = USERS_JS[USERS_JS.index('_renderCredentialDialog()'):USERS_JS.index('_renderSosShortcut()', USERS_JS.index('_renderCredentialDialog()'))]
        self.assertNotIn('<mwc-button', manager)
        self.assertNotIn('<mwc-button', dialogs)
        policy = USERS_JS[USERS_JS.index('_renderCredentialPolicyFields('):USERS_JS.index('async _discoverHaTagReaders', USERS_JS.index('_renderCredentialPolicyFields('))]
        self.assertIn('extraClass: "behavior-choice"', policy)
        self.assertNotIn('<button', policy)
        self.assertIn('_renderCredentialConfirmationDialog()', USERS_JS)
        self.assertIn('role="menuitem"', USERS_JS)

    def test_bound_credentials_can_be_deleted_with_optional_fingerprint_cleanup(self):
        card = USERS_JS[USERS_JS.index('_renderCredentialCard(identity)'):USERS_JS.index('_renderCredentialUserGroup(', USERS_JS.index('_renderCredentialCard(identity)'))]
        self.assertIn('onClick: () => this._openIdentityAction(identity, "delete")', card)
        self.assertNotIn('bindings.length === 0 && { label: t("common.delete")', card)
        identity_action = USERS_JS[USERS_JS.index('async _saveIdentityAction()'):USERS_JS.index('_credentialTypeLabel(type)', USERS_JS.index('async _saveIdentityAction()'))]
        self.assertIn('payload.delete_physical_template = form.delete_physical_template !== false', identity_action)
        dialog = USERS_JS[USERS_JS.index('dialog.mode === "identity_action"'):USERS_JS.index('dialog.mode === "enrollment_wizard" && [2, 3]', USERS_JS.index('dialog.mode === "identity_action"'))]
        self.assertIn('credentialManager.fingerprintProtection.actions.delete_slot', dialog)
        self.assertIn('credentialManager.fingerprintProtection.previews.delete_slot', dialog)

    def test_missing_enrollment_stops_status_polling(self):
        refresh = USERS_JS[
            USERS_JS.index("async _refreshCredentialEnrollmentStatus"):
            USERS_JS.index("_startCredentialProgressTimer", USERS_JS.index("async _refreshCredentialEnrollmentStatus"))
        ]
        self.assertIn('runtime.state === "not_found"', refresh)
        self.assertIn("this._stopCredentialProgressTimer()", refresh)

    def test_identity_creation_is_one_atomic_storage_mutation(self):
        block = API_PY[
            API_PY.index('if action == "create_identity"'):
            API_PY.index('elif action == "add_alias"')
        ]
        self.assertEqual(1, block.count("add_credential_identity("))
        self.assertNotIn("update_credential_identity(", block)


if __name__ == "__main__":
    unittest.main()
