from __future__ import annotations

import unittest
from unittest.mock import AsyncMock

from tests.test_setup_wizard_storage import storage_module
from storage_schema import normalize_canonical_storage


class _Hass:
    pass


class StoredBooleanFailClosedTests(unittest.TestCase):
    def setUp(self):
        self.storage = storage_module.AlarmStorage(_Hass())
        self.storage.data = {
            "users": [{"id": "user_1", "name": "User"}],
        }

    def test_malformed_reader_authority_flags_fail_closed(self):
        reader = self.storage._normalize_credential_reader(
            {
                "reader_id": "reader_1",
                "enabled": "false",
                "allow_unknown_scanner": "false",
                "enrollment_enabled": "false",
            }
        )

        self.assertFalse(reader["enabled"])
        self.assertFalse(reader["allow_unknown_scanner"])
        self.assertFalse(reader["enrollment_enabled"])

    def test_malformed_reader_security_enums_and_lists_disable_reader(self):
        reader = self.storage._normalize_credential_reader(
            {
                "reader_id": "reader_1",
                "enabled": True,
                "source_type": "future_transport",
                "operation_mode": "future_mode",
                "trust_level": "future_trust",
                "lifecycle_state": "future_state",
                "allowed_user_roles": "admin",
                "allowed_credential_kinds": "tag_identity",
            }
        )

        self.assertFalse(reader["enabled"])
        self.assertEqual(reader["trust_level"], "untrusted")
        self.assertEqual(reader["operation_mode"], "identity_only")
        self.assertEqual(reader["lifecycle_state"], "disabled")
        self.assertEqual(reader["allowed_user_roles"], [])
        self.assertEqual(reader["allowed_credential_kinds"], [])

    def test_malformed_identity_and_alias_flags_cannot_authorize(self):
        identity = self.storage._normalize_credential_identity(
            {
                "credential_id": "credential_1",
                "user_id": "user_1",
                "enabled": "false",
                "revoked": "false",
                "aliases": [
                    {
                        "alias_id": "alias_1",
                        "value_hash": "digest",
                        "enabled": "false",
                        "verified": "false",
                        "revoked": "false",
                    }
                ],
            },
            self.storage.data,
        )

        self.assertFalse(identity["enabled"])
        self.assertTrue(identity["revoked"])
        self.assertFalse(identity["aliases"][0]["enabled"])
        self.assertFalse(identity["aliases"][0]["verified"])
        self.assertTrue(identity["aliases"][0]["revoked"])

    def test_malformed_identity_reader_scope_does_not_expand_to_all_readers(self):
        identity = self.storage._normalize_credential_identity(
            {
                "credential_id": "credential_1",
                "user_id": "user_1",
                "reader_access_mode": "future_scope",
            },
            self.storage.data,
        )

        self.assertEqual(identity["reader_access_mode"], "selected")
        self.assertEqual(identity["allowed_reader_ids"], [])

    def test_missing_legacy_flags_keep_compatible_defaults(self):
        reader = self.storage._normalize_credential_reader(
            {"reader_id": "reader_1"}
        )
        identity = self.storage._normalize_credential_identity(
            {
                "credential_id": "credential_1",
                "user_id": "user_1",
                "aliases": [{"alias_id": "alias_1", "value_hash": "digest"}],
            },
            self.storage.data,
        )

        self.assertTrue(reader["enabled"])
        self.assertTrue(reader["enrollment_enabled"])
        self.assertTrue(identity["enabled"])
        self.assertFalse(identity["revoked"])
        self.assertTrue(identity["aliases"][0]["enabled"])
        self.assertTrue(identity["aliases"][0]["verified"])
        self.assertFalse(identity["aliases"][0]["revoked"])

    def test_malformed_notification_override_flags_cannot_enable_override(self):
        settings = {
            "allow_volume_override": "false",
            "override_severities": {
                "critical": "false",
                "emergency": "false",
            },
        }

        storage_module._normalize_notification_override_authority(settings)

        self.assertFalse(settings["allow_volume_override"])
        self.assertFalse(settings["override_severities"]["critical"])
        self.assertFalse(settings["override_severities"]["emergency"])

    def test_malformed_actionable_flags_fail_closed(self):
        notifications = {
            "actionable": {
                "enabled": "false",
                "alarm": {
                    "enabled": "false",
                    "show_disarm_with_pin": "false",
                    "require_device_unlock": "false",
                },
                "entry_delay": {
                    "enabled": "false",
                    "require_device_unlock": "false",
                },
                "sos": {
                    "enabled": "false",
                    "show_acknowledge": "false",
                    "show_clear": "false",
                    "require_device_unlock": "false",
                    "send_result_for_silent_duress": "false",
                },
            }
        }

        actionable = self.storage.ensure_notification_actionable_schema(notifications)

        self.assertFalse(actionable["enabled"])
        self.assertFalse(actionable["alarm"]["enabled"])
        self.assertFalse(actionable["alarm"]["show_disarm_with_pin"])
        self.assertTrue(actionable["alarm"]["require_device_unlock"])
        self.assertFalse(actionable["entry_delay"]["enabled"])
        self.assertTrue(actionable["entry_delay"]["require_device_unlock"])
        self.assertFalse(actionable["sos"]["enabled"])
        self.assertFalse(actionable["sos"]["show_acknowledge"])
        self.assertFalse(actionable["sos"]["show_clear"])
        self.assertTrue(actionable["sos"]["require_device_unlock"])
        self.assertFalse(actionable["sos"]["send_result_for_silent_duress"])

    def test_malformed_security_requirements_and_lock_state_fail_closed(self):
        self.storage.data["history"] = {
            "settings": {"require_admin_pin_for_history_changes": "false"}
        }
        self.storage.data["config_lock"] = {"enabled": "false"}

        history = self.storage._ensure_history_schema()
        config_lock = self.storage.get_config_lock()

        self.assertTrue(history["settings"]["require_admin_pin_for_history_changes"])
        self.assertTrue(config_lock["enabled"])

    def test_malformed_sos_authority_flags_fail_closed(self):
        self.storage.data["security"] = {
            "sos": {
                "enabled": "false",
                "pin_enabled": "false",
                "duress_pin_enabled": "false",
                "sos_pin_enabled": "false",
                "ack_clear_pin_enabled": "false",
                "allow_lockout_bypass": "false",
                "silent_success": "false",
                "require_admin_to_clear": "false",
                "log_to_history": "false",
                "incident_control_pin": {
                    "enabled": "false",
                    "default_pin_confirmed": "false",
                    "allow_during_lockout": "false",
                    "requires_active_incident": "false",
                },
                "notification_settings": {"escalation_enabled": "false"},
                "incident_policy": {
                    "require_admin_pin_to_clear": "false",
                    "allow_acknowledge_without_pin": "false",
                    "auto_clear_on_disarm": "false",
                    "log_incidents": "false",
                    "acknowledge_stops_escalation": "false",
                    "acknowledge_requires_pin": "false",
                },
            }
        }

        sos = self.storage.get_sos_config()

        self.assertFalse(sos["enabled"])
        self.assertFalse(sos["pin_enabled"])
        self.assertFalse(sos["duress_pin_enabled"])
        self.assertFalse(sos["sos_pin_enabled"])
        self.assertFalse(sos["incident_control_pin"]["enabled"])
        self.assertFalse(sos["incident_control_pin"]["allow_during_lockout"])
        self.assertTrue(sos["incident_control_pin"]["requires_active_incident"])
        self.assertFalse(sos["allow_lockout_bypass"])
        self.assertTrue(sos["silent_success"])
        self.assertTrue(sos["require_admin_to_clear"])
        self.assertTrue(sos["log_to_history"])
        self.assertFalse(sos["notification_settings"]["escalation_enabled"])
        self.assertTrue(sos["incident_policy"]["require_admin_pin_to_clear"])
        self.assertFalse(sos["incident_policy"]["allow_acknowledge_without_pin"])
        self.assertFalse(sos["incident_policy"]["auto_clear_on_disarm"])
        self.assertTrue(sos["incident_policy"]["log_incidents"])
        self.assertFalse(sos["incident_policy"]["acknowledge_stops_escalation"])
        self.assertTrue(sos["incident_policy"]["acknowledge_requires_pin"])

    def test_malformed_pin_lockout_values_are_repaired_without_disabling_it(self):
        self.storage.data["security"] = {
            "pin_lockout": {
                "enabled": "false",
                "log_failed_attempts": "false",
                "max_failures": "not-a-number",
                "initial_lockout_seconds": -100,
                "multiplier": float("nan"),
            }
        }

        security = self.storage._get_security()

        self.assertTrue(security["pin_lockout"]["enabled"])
        self.assertTrue(security["pin_lockout"]["log_failed_attempts"])
        self.assertEqual(
            security["pin_lockout"]["max_failures"],
            storage_module.PIN_LOCKOUT_DEFAULT_MAX_FAILURES,
        )
        self.assertEqual(security["pin_lockout"]["initial_lockout_seconds"], 1)
        self.assertEqual(
            security["pin_lockout"]["multiplier"],
            storage_module.PIN_LOCKOUT_DEFAULT_MULTIPLIER,
        )

    def test_progressive_pin_lockout_duration_is_safely_capped(self):
        self.storage.data["security"] = {
            "failed_attempts": 49,
            "lockout_count": 64,
            "users": {},
            "pin_lockout": {
                "enabled": True,
                "max_failures": 1,
                "initial_lockout_seconds": 86400,
                "multiplier": 100.0,
            },
        }
        self.storage.save = AsyncMock()

        triggered, duration = __import__("asyncio").run(
            self.storage.record_failed_attempt()
        )

        self.assertTrue(triggered)
        self.assertEqual(
            duration, storage_module.PIN_LOCKOUT_MAX_DURATION_SECONDS
        )
        self.assertEqual(self.storage.data["security"]["lockout_count"], 64)

    def test_legacy_credential_migration_does_not_enable_malformed_flags(self):
        registry = {"hmac_secret": "test-secret", "identities": []}
        self.storage.data["users"][0]["rfid_tags"] = [
            {"id": "tag_1", "uid": "01:02:03:04", "enabled": "false"}
        ]
        self.storage.data["users"][0]["fingerprints"] = [
            {
                "id": "finger_1",
                "managed_device_id": "panel_1",
                "finger_id": 1,
                "enabled": "false",
            }
        ]

        self.storage._sync_legacy_credential_identities(self.storage.data, registry)

        identities = {
            item["credential_type"]: item for item in registry["identities"]
        }
        self.assertFalse(identities["rfid"]["enabled"])
        self.assertFalse(identities["fingerprint"]["enabled"])
        self.assertFalse(identities["fingerprint"]["bindings"][0]["enabled"])

    def test_malformed_notification_dispatch_flags_cannot_enable_delivery(self):
        self.storage.data.update(
            {
                "notifications": {
                    "enabled": "false",
                    "devices": {
                        "notify.test": {
                            "target_type": "notify_entity",
                            "entity_id": "notify.test",
                            "enabled": "false",
                        }
                    },
                    "groups": {"all": []},
                    "group_labels": {},
                    "rules": {
                        "alarm_triggered": {
                            "enabled": "false",
                            "target": {"groups": [], "devices": []},
                        }
                    },
                    "reminder": {
                        "enabled": "false",
                        "actionable_reminder": "false",
                    },
                    "sensor_alerts": {
                        "enabled": "false",
                        "rules": [
                            {
                                "id": "rule_1",
                                "enabled": "false",
                                "notify_when_cleared": "false",
                                "fire_ha_event": "false",
                            }
                        ],
                    },
                }
            }
        )

        notifications = self.storage.data["notifications"]
        storage_module._normalize_notification_dispatch_authority(
            notifications,
            {"alarm_triggered": {"enabled": True}},
        )

        self.assertFalse(notifications["enabled"])
        self.assertFalse(notifications["devices"]["notify.test"]["enabled"])
        self.assertFalse(notifications["rules"]["alarm_triggered"]["enabled"])
        self.assertFalse(notifications["reminder"]["enabled"])
        self.assertFalse(notifications["reminder"]["actionable_reminder"])
        self.assertFalse(notifications["sensor_alerts"]["enabled"])
        self.assertFalse(notifications["sensor_alerts"]["rules"][0]["enabled"])
        self.assertFalse(
            notifications["sensor_alerts"]["rules"][0]["notify_when_cleared"]
        )
        self.assertFalse(
            notifications["sensor_alerts"]["rules"][0]["fire_ha_event"]
        )

    def test_canonical_ui_booleans_do_not_use_string_truthiness(self):
        canonical = storage_module.copy.deepcopy(storage_module.DEFAULT_STORAGE)
        canonical["schema_version"] = 1
        canonical["users"] = []
        canonical["modes"] = {}
        canonical["zones"] = {}
        canonical["alarm_triggers"] = []
        canonical["ui"]["hide_disabled_modes"] = "false"
        canonical["ui"]["ui_warnings"] = {
            "phone_departure_reliability_warning_dismissed": "false"
        }
        canonical["ui"]["overview_card"] = {
            "show_sos_button": "false",
            "show_duress_incidents": "true",
            "fast_feedback": "false",
        }

        normalized, repaired = normalize_canonical_storage(canonical)

        self.assertTrue(normalized["ui"]["hide_disabled_modes"])
        self.assertFalse(
            normalized["ui"]["ui_warnings"][
                "phone_departure_reliability_warning_dismissed"
            ]
        )
        self.assertFalse(normalized["ui"]["overview_card"]["show_sos_button"])
        self.assertFalse(normalized["ui"]["overview_card"]["show_duress_incidents"])
        self.assertTrue(normalized["ui"]["overview_card"]["fast_feedback"])
        self.assertIn("ui.overview_card.show_sos_button", repaired)

    def test_canonical_nested_runtime_booleans_are_repaired_before_startup(self):
        canonical = storage_module.copy.deepcopy(storage_module.DEFAULT_STORAGE)
        canonical["schema_version"] = 1
        canonical["users"] = []
        canonical["modes"] = {}
        canonical["zones"] = {}
        canonical["alarm_triggers"] = []
        canonical["audit_log"] = {"enabled": "false"}
        canonical["activity_coalescing"] = {"enabled": "false"}
        canonical["phone_departure_history"] = {
            "enabled": "true",
            "detailed_updates_enabled": "true",
        }
        canonical["security"] = {
            "pin_lockout": {"enabled": "false", "log_failed_attempts": "false"},
            "sos": {
                "incident_policy": {
                    "require_admin_pin_to_clear": "false",
                    "acknowledge_requires_pin": "false",
                }
            },
        }
        canonical["notifications"] = {
            "enabled": False,
            "message_templates": {"enabled": "false"},
            "history": {"store_message_preview": "true"},
            "actionable": {
                "enabled": False,
                "alarm": {"enabled": "false", "require_device_unlock": "false"},
                "confirmations": {
                    "enabled": "false",
                    "accepted": "false",
                    "also_notify_original_targets": "true",
                },
            },
        }

        normalized, repaired = normalize_canonical_storage(canonical)

        self.assertTrue(normalized["audit_log"]["enabled"])
        self.assertTrue(normalized["activity_coalescing"]["enabled"])
        self.assertFalse(normalized["phone_departure_history"]["enabled"])
        self.assertTrue(normalized["security"]["pin_lockout"]["enabled"])
        self.assertTrue(
            normalized["security"]["sos"]["incident_policy"]["require_admin_pin_to_clear"]
        )
        self.assertTrue(
            normalized["security"]["sos"]["incident_policy"]["acknowledge_requires_pin"]
        )
        actionable = normalized["notifications"]["actionable"]
        self.assertFalse(actionable["alarm"]["enabled"])
        self.assertTrue(actionable["alarm"]["require_device_unlock"])
        self.assertFalse(actionable["confirmations"]["enabled"])
        self.assertFalse(actionable["confirmations"]["also_notify_original_targets"])
        self.assertFalse(normalized["notifications"]["message_templates"]["enabled"])
        self.assertFalse(normalized["notifications"]["history"]["store_message_preview"])
        self.assertIn("security.pin_lockout.enabled", repaired)


if __name__ == "__main__":
    unittest.main()
