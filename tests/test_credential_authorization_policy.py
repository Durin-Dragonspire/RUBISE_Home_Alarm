import copy
import unittest

from tests.test_setup_wizard_storage import storage_module


class CredentialAuthorizationPolicyTests(unittest.TestCase):
    def setUp(self):
        self.storage = storage_module.AlarmStorage(None)
        self.storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        self.storage.data["users"] = [{
            "id": "user_1",
            "name": "Credential user",
            "role": "admin",
            "enabled": True,
            "permissions": ["arm", "disarm"],
            "rfid_tags": [],
            "fingerprints": [],
        }]
        self.identity = self.storage.add_credential_identity("user_1")
        self.reader = self.storage.upsert_credential_reader({
            "reader_id": "reader_1",
            "name": "Reader",
            "enabled": True,
            "source_type": "mqtt",
            "authorization_policy": {
                "behavior": "inherit",
                "trust_level": "trusted_authentication",
            },
        })

    def test_system_default_applies_when_identity_and_binding_inherit(self):
        self.storage.update_credential_authorization_defaults({
            "behavior": "identify_only",
            "authorization_window_seconds": 44,
            "grant_scope": "any_rubise_control_surface",
        })
        policy = self.storage.credential_effective_authorization_policy(self.reader, self.identity)
        self.assertEqual("system_default", policy["source"])
        self.assertEqual("identify_only", policy["behavior"])
        self.assertEqual(44, policy["authorization_window_seconds"])

    def test_identity_policy_persists_and_overrides_system_default(self):
        updated = self.storage.update_credential_identity(
            self.identity["credential_id"],
            default_behavior="direct_action",
            authorization_window_seconds=75,
            grant_scope="selected_control_surfaces",
            control_surface_ids=["panel_front", "card_hall"],
            direct_action_type="state_aware",
            state_aware_arm_action="arm_night",
        )
        policy = self.storage.credential_effective_authorization_policy(self.reader, updated)
        self.assertEqual("credential", policy["source"])
        self.assertEqual("direct_action", policy["behavior"])
        self.assertEqual(75, policy["authorization_window_seconds"])
        self.assertEqual(["panel_front", "card_hall"], policy["control_surface_ids"])
        self.assertEqual("state_aware", policy["direct_action_type"])
        self.assertEqual("arm_night", policy["state_aware_arm_action"])

    def add_tag(self, reader_id="reader_1"):
        identity = self.storage.add_credential_identity("user_1")
        identity["aliases"] = [{
            "alias_id": "alias_1", "kind": "external_uid", "format": "external_uid",
            "normalization": "raw", "value_hash": "a" * 64, "reader_id": reader_id,
        }]
        return identity["credential_id"]

    def test_a_new_tag_follows_its_own_policy_not_a_hidden_override(self):
        self.storage.upsert_credential_reader({
            **copy.deepcopy(self.reader), "authorization_policy": {"behavior": "identify_only"},
        })
        credential_id = self.add_tag()
        self.assertIsNone(self.storage.get_credential_reader_binding(credential_id, "reader_1"))
        identity = self.storage.update_credential_identity(
            credential_id, default_behavior="direct_action", direct_action_type="state_aware",
        )
        policy = self.storage.credential_effective_authorization_policy(
            self.storage.find_credential_reader("reader_1"), identity
        )
        self.assertEqual(("credential", "direct_action"), (policy["source"], policy["behavior"]))

    def test_an_older_installation_keeps_its_reader_behavior_once(self):
        registry = self.storage.data["credential_identity"]
        credential_id = self.add_tag()
        registry.pop("reader_bindings_migrated")
        binding = self.storage.get_credential_reader_binding(credential_id, "reader_1")
        self.assertEqual("legacy_reader_alias", binding["migration_source"])
        # Removing it is final: it used to come back on the next read.
        self.storage.remove_credential_reader_binding(binding["binding_id"])
        self.assertIsNone(self.storage.get_credential_reader_binding(credential_id, "reader_1"))

    def test_an_mqtt_reader_that_authenticates_reaches_the_controls(self):
        reader = self.storage.upsert_credential_reader({
            "reader_id": "hall", "source_type": "mqtt", "operation_mode": "identity_only",
        })
        self.assertEqual("linked_control_surface", reader["authorization_policy"]["grant_scope"])
        saved = self.storage.upsert_credential_reader({
            **copy.deepcopy(reader), "operation_mode": "authenticate_pending_action",
        })
        self.assertEqual("any_rubise_control_surface", saved["authorization_policy"]["grant_scope"])
        # A narrower choice made later is kept.
        saved = self.storage.upsert_credential_reader({**copy.deepcopy(saved), "authorization_policy": {
            **saved["authorization_policy"], "grant_scope": "selected_control_surfaces",
            "control_surface_ids": ["panel_front"],
        }})
        self.assertEqual("selected_control_surfaces", saved["authorization_policy"]["grant_scope"])

    def test_the_last_reader_is_remembered(self):
        self.storage.mark_credential_identity_used(self.identity, None, "reader_1")
        stored = self.storage.get_credential_identity_by_id(self.identity["credential_id"])
        self.assertEqual("reader_1", stored["last_used_reader_id"])
        self.assertTrue(stored["last_used_at"])

    def test_enabled_binding_overrides_identity_and_disabled_binding_does_not(self):
        identity = self.storage.update_credential_identity(
            self.identity["credential_id"], default_behavior="identify_only"
        )
        binding = self.storage.upsert_credential_reader_binding({
            "credential_id": self.identity["credential_id"],
            "reader_id": self.reader["reader_id"],
            "enabled": True,
            "behavior": "authorize_next_action",
            "grant_scope": "selected_control_surfaces",
            "control_surface_ids": ["panel_1"],
        })
        policy = self.storage.credential_effective_authorization_policy(self.reader, identity)
        self.assertEqual("reader_binding", policy["source"])
        self.assertEqual("authorize_next_action", policy["behavior"])
        binding["enabled"] = False
        self.storage.upsert_credential_reader_binding(binding)
        policy = self.storage.credential_effective_authorization_policy(self.reader, identity)
        self.assertEqual("credential", policy["source"])
        self.assertEqual("identify_only", policy["behavior"])

    def test_invalid_identity_policy_values_are_rejected_atomically(self):
        before = copy.deepcopy(self.storage.get_credential_identity_by_id(
            self.identity["credential_id"]
        ))
        with self.assertRaises(ValueError):
            self.storage.update_credential_identity(
                self.identity["credential_id"],
                authorization_window_seconds=9999,
                grant_scope="outside_everywhere",
                control_surface_ids=["", "panel_1"] + [
                    f"panel_{index}" for index in range(60)
                ],
                direct_action_type="forever",
                direct_action="erase_alarm",
                state_aware_arm_action="disarm",
            )
        self.assertEqual(
            before,
            self.storage.get_credential_identity_by_id(self.identity["credential_id"]),
        )

    def test_reader_trust_remains_independent_from_behavior_owner(self):
        identity = self.storage.update_credential_identity(
            self.identity["credential_id"], default_behavior="direct_action"
        )
        reader_payload = copy.deepcopy(self.reader)
        reader_payload["authorization_policy"]["trust_level"] = "identity_only"
        reader = self.storage.upsert_credential_reader(reader_payload)
        policy = self.storage.credential_effective_authorization_policy(reader, identity)
        self.assertEqual("credential", policy["source"])
        self.assertEqual("direct_action", policy["behavior"])
        self.assertEqual("identity_only", policy["trust_level"])

    def test_credential_default_wins_over_reader_default(self):
        reader_payload = copy.deepcopy(self.reader)
        reader_payload["authorization_policy"]["behavior"] = "direct_action"
        reader = self.storage.upsert_credential_reader(reader_payload)
        identity = self.storage.update_credential_identity(
            self.identity["credential_id"], default_behavior="identify_only"
        )
        policy = self.storage.credential_effective_authorization_policy(reader, identity)
        self.assertEqual("credential", policy["source"])
        self.assertEqual("identify_only", policy["behavior"])

    def test_control_surface_catalog_contains_real_interactive_consumers(self):
        self.storage.data.setdefault("esphome_manager", {})["devices"] = {
            "panel_front": {"role": "alarm_panel", "label": "Front panel"},
            "relay_1": {"role": "relay", "label": "Relay"},
        }
        catalog = self.storage.credential_identity_public_payload()["metadata"]["control_surfaces"]
        ids = {row["id"] for row in catalog}
        self.assertTrue({"smart_alarm_card", "home_assistant_alarm_control_panel", "rubise_control_api", "panel_front"}.issubset(ids))
        self.assertNotIn("relay_1", ids)

    def test_control_surface_catalog_includes_only_active_mobile_panels(self):
        self.storage.data.setdefault("mobile_app", {})["devices"] = {
            "mobile_panel": {
                "profile_id": "profile_panel",
                "status": "active",
                "usage_profile": "shared_alarm_interface",
                "device_name": "Hall panel",
            },
            "mobile_personal": {
                "profile_id": "profile_personal",
                "status": "active",
                "usage_profile": "personal",
            },
            "mobile_disabled": {
                "profile_id": "profile_disabled",
                "status": "disabled",
                "usage_profile": "shared_alarm_interface",
            },
        }
        catalog = self.storage.credential_identity_public_payload()["metadata"]["control_surfaces"]
        by_id = {row["id"]: row for row in catalog}
        self.assertEqual("mobile_alarm_panel", by_id["profile_panel"]["type"])
        self.assertEqual("Hall panel", by_id["profile_panel"]["name"])
        self.assertEqual("mobile_panel", by_id["profile_panel"]["registration_id"])
        self.assertNotIn("profile_personal", by_id)
        self.assertNotIn("profile_disabled", by_id)

    def test_external_reader_mobile_panel_links_are_normalized_and_preserved(self):
        payload = copy.deepcopy(self.reader)
        payload["mobile_panel_device_ids"] = [
            "mobile_panel",
            "",
            "mobile_panel_2",
        ]
        updated = self.storage.upsert_credential_reader(payload)
        self.assertEqual(
            ["mobile_panel", "mobile_panel_2"],
            updated["mobile_panel_device_ids"],
        )
        self.assertFalse(updated["mobile_panel_link_policy_configured"])
        reloaded = self.storage.get_credential_identity_registry()["readers"]
        stored = next(row for row in reloaded if row["reader_id"] == "reader_1")
        self.assertEqual(updated["mobile_panel_device_ids"], stored["mobile_panel_device_ids"])


if __name__ == "__main__":
    unittest.main()
