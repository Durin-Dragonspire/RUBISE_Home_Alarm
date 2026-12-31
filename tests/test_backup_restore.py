from __future__ import annotations

import json
import unittest

import backup_restore


def sample_config() -> dict:
    return {
        "users": [
            {
                "id": "admin",
                "name": "Admin",
                "role": "admin",
                "enabled": True,
                "pin_hash": "hashed-pin",
                "password": "must-not-export",
                "rfid_tags": [
                    {
                        "id": "tag1",
                        "label": "Front tag",
                        "uid": "raw-uid",
                        "uid_hash": "hashed-uid",
                        "uid_masked": "12****90",
                        "enabled": True,
                    }
                ],
            }
        ],
        "zones": {"entry": {"name": "Entry"}},
        "modes": {"armed_home": {"enabled": True}},
        "delays": {"entry": 30, "exit": 30},
        "sensor_manager": {
            "sensors": {"hall": {"id": "hall", "entity_id": "binary_sensor.hall"}},
            "external_event_sources": [],
            "action_targets": [{"id": "light_hall", "entity_id": "light.hall"}],
            "recipes": {
                "alarm_reactions": [{"id": "reaction1"}],
                "action_schedules": [],
                "vacation_schedules": [],
                "alarm_schedules": [],
                "smart_arm_triggers": {"enabled": True},
            },
        },
        "notifications": {
            "devices": {"phone": {"name": "Phone"}},
            "rules": {"default": {"targets": ["phone"]}},
            "sensor_alerts": {"rules": [{"id": "alert1"}]},
            "message_templates": {"language_overrides": {"en": {"alarm_triggered": {"title": "Alarm"}}}},
        },
        "security": {"sos": {"enabled": True, "duress_pin_hash": "duress-hash", "sos_pin_hash": "sos-hash"}},
        "rf_bridge": {
            "enabled": True,
            "consume_external_rf_bridge_events": True,
            "paired_sensors": {
                "rf1": {"id": "rf1", "name": "RF One", "signature": ["100", "200"]},
            },
            "excluded_sensors": {
                "rf_old": {"id": "rf_old", "name": "RF Old", "signature": ["300"], "enabled": False},
            },
            "suppression_tombstones": {
                "rf_gone": {"name": "RF Gone", "signature_fingerprint": "gone-fingerprint"},
            },
            "bursts": [{"code": "100"}],
        },
        "mqtt": {"enabled": True, "password": "must-not-export"},
        "esphome_builder": {
            "modules": [{
                "id": "panel",
                "config": {"api_key_value": "must-not-export-api-key"},
                "yaml_generated": "api:\n  encryption:\n    key: must-not-export-inline-key\n",
                "secrets_generated": "ota_password: must-not-export-ota\n",
            }],
        },
        "ui": {"language": "en", "clock_format": "24h", "hidden_tabs": [], "overview_card": {}},
        "config_lock": {"enabled": True, "password_hash": "config-password-hash"},
        "device_capability_registry": {
            "registered_targets": {
                "hall_siren": {
                    "id": "hall_siren",
                    "name": "Hall Siren",
                    "entity_id": "siren.hall",
                    "preferred_action": "turn_on",
                }
            },
            "overrides": {"siren.hall": {"tone_supported": False}},
            "discovery_exclusions": {
                "action_target": {
                    "switch.retired": {
                        "entity_id": "switch.retired",
                        "category": "action_target",
                        "name": "Retired switch",
                        "reason": "unavailable_entity_deleted",
                        "excluded_at": "2026-08-01T20:00:00+00:00",
                    }
                },
                "alarm_sensor": {},
                "event_source": {},
            },
        },
    }


class BackupRestoreTests(unittest.TestCase):
    def test_system_backup_preserves_independent_history_tab_choice(self):
        source = sample_config()
        source["ui"]["history_tab_enabled"] = True
        backup = backup_restore.build_backup(source, {"scope": "custom", "sections": ["system"]})
        target = sample_config()
        target["ui_panels"] = {"history_panel_enabled": False}
        result = backup_restore.apply_restore(target, backup, sections=["system"], mode="selective")
        self.assertTrue(result["ok"], result)
        self.assertIs(target["ui"]["history_tab_enabled"], True)
        self.assertIs(target["ui_panels"]["history_panel_enabled"], False)

    def test_system_backup_carries_the_absence_safeguard_choice(self):
        source = sample_config()
        source["absence_policy"] = {"household_safeguard": False}
        backup = backup_restore.build_backup(source, {"scope": "custom", "sections": ["system"]})
        target = sample_config()
        result = backup_restore.apply_restore(target, backup, sections=["system"], mode="selective")
        self.assertTrue(result["ok"], result)
        self.assertEqual({"household_safeguard": False}, target["absence_policy"])
        # An older backup without the choice leaves the current one alone.
        older = backup_restore.build_backup(sample_config(), {"scope": "custom", "sections": ["system"]})
        backup_restore.apply_restore(target, older, sections=["system"], mode="selective")
        self.assertEqual({"household_safeguard": False}, target["absence_policy"])

    def test_malformed_enrollment_policy_rejects_restore_without_mutation(self):
        for invalid in ("false", "true", None, 0, 1, [], {}):
            with self.subTest(invalid=invalid):
                backup = backup_restore.build_backup(sample_config(), {"scope": "full"})
                backup["sections"]["users"][0]["allow_personal_device_registration"] = invalid
                target = sample_config()
                before = sample_config()
                result = backup_restore.apply_restore(target, backup, sections=["users"], mode="selective")
                self.assertFalse(result["ok"])
                self.assertEqual(target, before)
                self.assertTrue(any(error["code"] == "invalid_user_enrollment_policy"
                                    for error in result["errors"]))

    def test_user_enrollment_policy_round_trip(self):
        for allowed in (False, True):
            for mode in ("selective", "full"):
                with self.subTest(allowed=allowed, mode=mode):
                    source = sample_config()
                    source["users"][0]["allow_personal_device_registration"] = allowed
                    backup = backup_restore.build_backup(source, {"scope": "full", "include_hashed_credentials": True})
                    self.assertIs(backup["sections"]["users"][0]["allow_personal_device_registration"], allowed)
                    target = sample_config()
                    target["users"][0]["allow_personal_device_registration"] = not allowed
                    result = backup_restore.apply_restore(target, backup, sections=["users"], mode=mode)
                    self.assertTrue(result["ok"])
                    self.assertIs(target["users"][0]["allow_personal_device_registration"], allowed)
                    self.assertTrue(target["users"][0]["enabled"])
                    self.assertEqual(target["users"][0]["pin_hash"], "hashed-pin")

    def test_legacy_user_restore_preserves_restrictions_and_denies_new_enrollment(self):
        backup = backup_restore.build_backup(sample_config(), {"scope": "full", "include_hashed_credentials": True})
        backup["sections"]["users"][0].pop("allow_personal_device_registration", None)
        for existing in (False, True, None):
            with self.subTest(existing=existing):
                target = sample_config()
                if existing is None:
                    target["users"] = []
                else:
                    target["users"][0]["allow_personal_device_registration"] = existing
                result = backup_restore.apply_restore(target, backup, sections=["users"], mode="selective")
                self.assertTrue(result["ok"])
                self.assertIs(target["users"][0]["allow_personal_device_registration"], existing is True)
                self.assertTrue(target["users"][0]["enabled"])

    def test_merge_safe_does_not_override_user_enrollment_prohibition(self):
        backup = backup_restore.build_backup(sample_config(), {"scope": "full"})
        target = sample_config()
        target["users"][0]["allow_personal_device_registration"] = False
        result = backup_restore.apply_restore(target, backup, sections=["users"], mode="merge_safe")
        self.assertTrue(result["ok"])
        self.assertFalse(target["users"][0]["allow_personal_device_registration"])

    def test_opt_in_history_round_trip_redacts_coordinates_and_messages(self):
        data = sample_config()
        data["phone_departure_history"] = {
            "version": 1,
            "enabled": True,
            "retention_days": 30,
            "records": [{
                "id": "departure-1",
                "created_at": "2026-09-09T10:00:00+00:00",
                "event_type": "departed",
                "category": "phone_departure",
                "outcome": "armed",
                "coordinate_snapshot": {"latitude": 38.1, "longitude": -9.4},
                "extra": {
                    "reason": "geofence_departure",
                    "position": {"lat": 38.1, "lng": -9.4},
                    "accuracy": 12.5,
                    "note": "latitude=38.1 token=private-value",
                },
            }],
        }
        data["notifications"]["history"] = {
            "version": 1,
            "enabled": True,
            "retention_days": 30,
            "records": [{
                "id": "delivery-1",
                "created_at": "2026-09-09T10:01:00+00:00",
                "status": "accepted",
                "event_type": "test",
                "category": "test",
                "message_preview": {"message": "token=secret latitude=38.1"},
            }],
        }

        backup = backup_restore.build_backup(data, {
            "scope": "ui",
            "include_history": True,
        })
        history = backup["sections"]["history"]
        self.assertNotIn(
            "coordinate_snapshot", history["phone_departure"]["records"][0]
        )
        departure_extra = history["phone_departure"]["records"][0]["extra"]
        self.assertEqual(departure_extra["reason"], "geofence_departure")
        self.assertNotIn("position", departure_extra)
        self.assertNotIn("accuracy", departure_extra)
        self.assertNotIn("38.1", departure_extra["note"])
        self.assertNotIn("private-value", departure_extra["note"])
        preview = history["notification_delivery"]["records"][0]["message_preview"]["message"]
        self.assertNotIn("secret", preview)
        self.assertNotIn("38.1", preview)

        restored = sample_config()
        result = backup_restore.apply_restore(
            restored, backup, sections=["history"], mode="selective"
        )
        self.assertTrue(result["ok"])
        self.assertEqual(
            restored["phone_departure_history"]["records"][0]["id"],
            "departure-1",
        )
        self.assertEqual(
            restored["notifications"]["history"]["records"][0]["id"],
            "delivery-1",
        )

    def test_full_backup_preserves_unified_lifecycle_registry(self):
        data = sample_config()
        data["resource_lifecycle"] = {
            "version": 1,
            "records": {
                "alarm_sensor:door": {
                    "resource_type": "alarm_sensor", "resource_id": "door",
                    "lifecycle_state": "excluded", "enabled": False, "revision": 2,
                }
            },
            "tombstones": {
                "event_source:event.old": {
                    "resource_type": "event_source", "resource_id": "event.old",
                    "revision": 3,
                }
            },
            "migration": {"legacy_v1_complete": True},
        }
        backup = backup_restore.build_backup(data, {"scope": "full"})
        self.assertIn("resource_lifecycle", backup["sections"])
        restored = sample_config()
        result = backup_restore.apply_restore(
            restored, backup, sections=["resource_lifecycle"], mode="selective"
        )
        self.assertTrue(result["ok"])
        self.assertIn("alarm_sensor:door", restored["resource_lifecycle"]["records"])
        self.assertIn("event_source:event.old", restored["resource_lifecycle"]["tombstones"])

    def test_full_backup_scrubs_plain_secrets_by_default(self):
        backup = backup_restore.build_backup(sample_config(), {"scope": "full"})
        payload = str(backup)

        self.assertEqual(backup["format"], backup_restore.BACKUP_FORMAT)
        self.assertIn("users", backup["sections"])
        self.assertIn("rf_bridge", backup["sections"])
        self.assertNotIn("must-not-export", payload)
        self.assertNotIn("raw-uid", payload)
        self.assertNotIn("config-password-hash", payload)
        self.assertNotIn("must-not-export-inline-key", payload)
        self.assertNotIn("must-not-export-ota", payload)
        self.assertNotIn("yaml_generated", payload)
        self.assertNotIn("hashed-pin", payload)
        self.assertTrue(backup_restore.validate_backup(backup)["ok"])

    def test_rf_lifecycle_round_trip_preserves_excluded_and_suppressed(self):
        source = sample_config()
        backup = backup_restore.build_backup(source, {"scope": "rf_bridge"})
        exported = backup["sections"]["rf_bridge"]
        self.assertNotIn("consume_external_rf_bridge_events", exported)
        self.assertIn("rf_old", exported["excluded_sensors"])
        self.assertIn("rf_gone", exported["suppression_tombstones"])
        restored = sample_config()
        restored["rf_bridge"] = {"paired_sensors": {}}
        result = backup_restore.apply_restore(restored, backup, sections=["rf_bridge"], mode="selective")
        self.assertTrue(result["ok"])
        self.assertFalse(restored["rf_bridge"]["excluded_sensors"]["rf_old"]["enabled"])
        self.assertIn("rf_gone", restored["rf_bridge"]["suppression_tombstones"])

    def test_backup_rejects_unsupported_lifecycle_and_rf_duplicate_ids(self):
        data = sample_config()
        data["resource_lifecycle"] = {"version": 1, "records": {}, "tombstones": {}}
        backup = backup_restore.build_backup(data, {"scope": "full"})
        backup["sections"]["resource_lifecycle"]["version"] = 0
        result = backup_restore.validate_backup(backup)
        self.assertFalse(result["ok"])
        self.assertIn("unsupported_lifecycle_registry_version", {item["code"] for item in result["errors"]})

        backup = backup_restore.build_backup(sample_config(), {"scope": "full"})
        backup["sections"]["resource_lifecycle"] = "corrupt"
        result = backup_restore.validate_backup(backup)
        self.assertFalse(result["ok"])
        self.assertIn("unsupported_lifecycle_registry_version", {item["code"] for item in result["errors"]})

        backup = backup_restore.build_backup(sample_config(), {"scope": "rf_bridge"})
        backup["sections"]["rf_bridge"]["excluded_sensors"]["rf1"] = {
            "id": "rf1", "signature": ["999"], "enabled": False,
        }
        result = backup_restore.validate_backup(backup)
        self.assertFalse(result["ok"])
        self.assertIn("rf_lifecycle_duplicate_id", {item["code"] for item in result["errors"]})

    def test_hashed_user_credentials_are_explicit_opt_in_only(self):
        without_hashes = backup_restore.build_backup(sample_config(), {"scope": "core"})
        with_hashes = backup_restore.build_backup(sample_config(), {
            "scope": "core",
            "include_hashed_credentials": True,
        })

        self.assertNotIn("pin_hash", without_hashes["sections"]["users"][0])
        self.assertEqual(with_hashes["sections"]["users"][0]["pin_hash"], "hashed-pin")
        self.assertNotIn("config-password-hash", str(with_hashes))

    def test_backup_options_reject_truthy_boolean_strings_and_bad_scope(self):
        with self.assertRaisesRegex(
            ValueError, "include_hashed_credentials_must_be_boolean"
        ):
            backup_restore.build_backup(
                sample_config(),
                {"scope": "core", "include_hashed_credentials": "false"},
            )
        with self.assertRaisesRegex(ValueError, "include_audit_log_must_be_boolean"):
            backup_restore.selected_sections(
                {"scope": "full", "include_audit_log": "false"}
            )
        with self.assertRaisesRegex(ValueError, "invalid_backup_scope"):
            backup_restore.selected_sections({"scope": "ful"})
        with self.assertRaisesRegex(ValueError, "backup_sections_must_be_list"):
            backup_restore.selected_sections({"scope": "custom", "sections": "users"})

    def test_custom_scope_exports_only_selected_sections(self):
        backup = backup_restore.build_backup(sample_config(), {
            "scope": "custom",
            "sections": ["zones", "rf_bridge", "unknown"],
        })

        self.assertEqual(set(backup["sections"]), {"zones", "rf_bridge"})

    def test_validation_rejects_raw_secret_like_fields(self):
        backup = backup_restore.build_backup(sample_config(), {"scope": "core"})
        backup["sections"]["users"][0]["password"] = "plain"

        result = backup_restore.validate_backup(backup)

        self.assertFalse(result["ok"])
        self.assertTrue(any(error["code"] == "raw_secret_field" for error in result["errors"]))

    def test_rf_bridge_signature_conflict_blocks_compare(self):
        current = sample_config()
        backup = backup_restore.build_backup(sample_config(), {"scope": "rf_bridge"})
        backup["sections"]["rf_bridge"]["paired_sensors"] = {
            "rf2": {"id": "rf2", "name": "Other", "signature": ["100", "200"]},
        }
        backup["checksum"] = backup_restore.checksum_backup(backup)

        result = backup_restore.compare_backup(current, backup)

        self.assertFalse(result["ok"])
        self.assertTrue(any(error["code"] == "rf_bridge_conflict" for error in result["blocking_errors"]))

    def test_merge_safe_rf_conflict_is_atomic(self):
        current = sample_config()
        current["users"] = []
        backup = backup_restore.build_backup(sample_config(), {
            "scope": "custom",
            "sections": ["users", "rf_bridge"],
            "include_hashed_credentials": True,
        })
        backup["sections"]["rf_bridge"]["paired_sensors"] = {
            "rf2": {"id": "rf2", "name": "Other", "signature": ["100", "200"]},
        }
        backup["checksum"] = backup_restore.checksum_backup(backup)

        result = backup_restore.apply_restore(current, backup, sections=["users", "rf_bridge"], mode="merge_safe")

        self.assertFalse(result["ok"])
        self.assertEqual(current["users"], [])

    def test_restoring_system_leaves_config_lock_as_it_is(self):
        current = sample_config()
        current["config_lock"] = {"enabled": True, "password_hash": "local"}
        backup = backup_restore.build_backup(sample_config(), {
            "scope": "custom",
            "sections": ["system"],
        })

        result = backup_restore.apply_restore(current, backup, sections=["system"], mode="selective")

        self.assertTrue(result["ok"])
        self.assertEqual({"enabled": True, "password_hash": "local"}, current["config_lock"])
        self.assertNotIn("config_lock_review", [item["code"] for item in result["warnings"]])

    def test_record_ids_that_sound_like_secrets_are_backed_up(self):
        current = sample_config()
        current["zones"]["secretary_office"] = {"name": "Office", "api_key": "hide-me"}
        current["sensor_manager"]["sensors"]["token_cabinet"] = {"id": "token_cabinet", "password": "hide-me"}
        current["notifications"]["groups"] = {"secret_santa": ["phone"]}
        current["notifications"]["group_labels"] = {"secret_santa": "Santa"}
        current["notifications"]["devices"]["phone"]["access_token"] = "hide-me"
        backup = backup_restore.build_backup(current, {"scope": "full"})
        self.assertTrue(backup_restore.validate_backup(backup)["ok"])
        self.assertNotIn("hide-me", json.dumps(backup))
        restored = sample_config()
        backup_restore.apply_restore(restored, backup, sections=["zones", "sensors", "notifications"])
        self.assertEqual({"name": "Office"}, restored["zones"]["secretary_office"])
        self.assertIn("token_cabinet", restored["sensor_manager"]["sensors"])
        self.assertEqual(["phone"], restored["notifications"]["groups"]["secret_santa"])
        self.assertEqual("Santa", restored["notifications"]["group_labels"]["secret_santa"])

    def test_secret_text_inside_a_record_map_is_still_removed(self):
        exported = backup_restore._sanitize({"devices": {"api_key": "hide-me", "phone": {"name": "Phone"}}})
        self.assertEqual({"devices": {"phone": {"name": "Phone"}}}, exported)

    def test_older_backup_without_access_windows_keeps_the_current_one(self):
        window = {"enabled": True, "starts_at": None, "ends_at": "2026-01-01T00:00:00+00:00"}
        current = sample_config()
        backup = backup_restore.build_backup(current, {"scope": "custom", "sections": ["users"]})
        for user in backup["sections"]["users"]:
            user.pop("temporary_access")
        backup["checksum"] = backup_restore.checksum_backup(backup)
        current["users"][0]["temporary_access"] = window
        backup_restore.apply_restore(current, backup, sections=["users"])
        self.assertEqual(window, current["users"][0]["temporary_access"])

    def test_access_window_that_cannot_be_enforced_is_rejected(self):
        for access in ("always", {"enabled": "yes"}, {"enabled": True}, {"enabled": True, "ends_at": "soon"},
                       {"enabled": True, "ends_at": "2026-01-01T00:00:00"}, {"enabled": True, "ends_at": 5}):
            with self.subTest(access=access):
                backup = backup_restore.build_backup(sample_config(), {"scope": "custom", "sections": ["users"]})
                backup["sections"]["users"][0]["temporary_access"] = access
                self.assertIn("invalid_user_temporary_access",
                              [item["code"] for item in backup_restore.validate_backup(backup)["errors"]])

    def test_device_capability_registry_exports_and_warns_on_missing_entities(self):
        backup = backup_restore.build_backup(sample_config(), {
            "scope": "custom",
            "sections": ["device_capabilities"],
        })

        self.assertIn("device_capabilities", backup["sections"])
        self.assertEqual(backup["summary"]["registered_action_targets"], 1)
        self.assertIn(
            "switch.retired",
            backup["sections"]["device_capabilities"]["discovery_exclusions"]["action_target"],
        )

        restored = sample_config()
        restored["device_capability_registry"]["discovery_exclusions"] = {}
        outcome = backup_restore.apply_restore(
            restored,
            backup,
            sections=["device_capabilities"],
            mode="selective",
        )
        self.assertTrue(outcome["ok"])
        self.assertIn(
            "switch.retired",
            restored["device_capability_registry"]["discovery_exclusions"]["action_target"],
        )

        result = backup_restore.compare_backup({}, backup, available_entities=set())
        warnings = result["sections"]["device_capabilities"]["warnings"]
        self.assertTrue(any(warning["code"] == "registered_action_targets_missing" for warning in warnings))

    def test_mode_export_projects_delays_from_canonical_modes_not_stale_storage(self):
        current = sample_config()
        current["modes"]["armed_home"]["exit_delay"] = 17
        current["delays"] = {"exit_home": 999}

        backup = backup_restore.build_backup(current, {
            "scope": "custom",
            "sections": ["modes"],
        })

        self.assertEqual(backup["sections"]["modes"]["delays"]["exit_home"], 17)

    def test_legacy_delay_restore_fills_canonical_modes_without_writing_delays(self):
        current = sample_config()
        current.pop("delays", None)
        backup = backup_restore.build_backup(current, {
            "scope": "custom",
            "sections": ["modes"],
        })
        backup["sections"]["modes"]["modes"]["armed_home"].pop("exit_delay", None)
        backup["sections"]["modes"]["delays"]["exit_home"] = 42
        backup["checksum"] = backup_restore.checksum_backup(backup)

        result = backup_restore.apply_restore(
            current,
            backup,
            sections=["modes"],
            mode="selective",
        )

        self.assertTrue(result["ok"])
        self.assertNotIn("delays", current)
        self.assertEqual(current["modes"]["armed_home"]["exit_delay"], 42)


if __name__ == "__main__":
    unittest.main()
