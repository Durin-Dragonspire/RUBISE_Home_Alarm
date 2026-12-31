from __future__ import annotations

import copy
import json
import pathlib
import re
import unittest
from pathlib import Path

from notification_device_lifecycle import (
    drop_invalid_notification_targets,
    LIFECYCLE_ACTIVE,
    LIFECYCLE_EXCLUDED,
    exclude_notification_target,
    excluded_notification_target_references,
    normalize_notification_device_lifecycle,
    notification_target_is_active,
    notification_target_is_enabled,
    notification_target_inactive_reason,
    notification_target_id_is_valid,
    notification_target_is_tombstoned,
    preview_notification_target_lifecycle,
    purge_notification_target,
    reconcile_sensor_alert_dependency_suspensions,
    restore_notification_target,
)
from storage_schema import safe_storage_diagnostics, validate_canonical_storage


FIXTURE = Path(__file__).parent / "fixtures" / "storage_versions" / "live_v1_canonical.json"
TARGET_TYPES = (
    "mobile_app",
    "html5_push",
    "notify_entity",
    "legacy_notify_service",
    "event_output",
)


def _device(target_type: str = "mobile_app", *, enabled: bool = True) -> dict:
    return {
        "name": target_type,
        "target_type": target_type,
        "enabled": enabled,
        "settings": {"language": "pt-PT"},
        "template_overrides": {"alarm_triggered": {"title": "Preserve me"}},
    }


def _configured(target_type: str = "mobile_app") -> dict:
    target_id = "target_a"
    return {
        "notifications": {
            "devices": {
                target_id: _device(target_type),
                "target_b": _device("html5_push"),
            },
            "groups": {
                "all": [target_id, "target_b"],
                "security_admin": [target_id],
                "family": [target_id, target_id, "target_b"],
            },
            "rules": {
                "alarm_triggered": {"target": {"groups": [], "devices": [target_id, "target_b"]}},
                "sos": {"target": {"groups": [], "devices": [target_id]}},
            },
            "sensor_alerts": {
                "rules": [
                    {"targets": {"groups": [], "devices": [target_id, "target_b"]}},
                    {"target": {"groups": [], "devices": [target_id]}},
                ]
            },
            "actionable": {
                "sos": {"trusted_clear_devices": [target_id, "target_b"]},
                "runtime": {
                    "actions": {
                        "old": {"target_device_id": target_id},
                        "keep": {"target_device_id": "target_b"},
                    },
                    "incident_tags": {
                        "old": {"device_id": target_id},
                        "keep": {"device_id": "target_b"},
                    },
                },
            },
            "history": [{"device_id": target_id, "status": "sent"}],
            "message_templates": {"device_overrides": {target_id: {"language": "pt-PT"}}},
        },
        "sensor_alerts": {
            "rules": [{"target": {"groups": [], "devices": [target_id]}}]
        },
        "security": {
            "sos": {
                "notification_targets": {"groups": [], "devices": [target_id, "target_b"]},
                "notification_settings": {"escalate_to_devices": [target_id]},
                "trusted_clear_devices": [target_id],
            }
        },
        "escalation": {
            "alarm": {"targets": {"groups": [], "devices": [target_id]}},
            "sos": {"targets": {"groups": [], "devices": [target_id, "target_b"]}},
        },
        "sensor_manager": {
            "recipes": {
                "smart_arm_triggers": {
                    "location_aware_arming": {
                        "profiles": [
                            {
                                "notification_target": {"groups": [], "devices": [target_id, "target_b"]},
                                "primary_notification_target": {"groups": [], "devices": [target_id]},
                                "quick_arm_device_id": target_id,
                            }
                        ]
                    }
                }
            }
        },
    }


class NotificationDeviceRemovalTests(unittest.TestCase):
    def test_a_panel_gets_alerts_without_a_person_and_a_phone_does_not(self):
        panel = {
            "target_type": "rubise_native_app", "lifecycle_state": "active", "enabled": True,
            "rubise_mobile_status": "active", "rubise_mobile_device_id": "panel-1",
            "mobile_app_webhook_id": "webhook-1", "rubise_assigned_user_id": None,
            "rubise_usage_profile": "shared_alarm_interface",
        }
        self.assertTrue(notification_target_is_enabled(panel))
        for change in ({"enabled": False}, {"rubise_mobile_status": "signed_out"},
                       {"rubise_usage_profile": "personal"}, {"mobile_app_webhook_id": ""}):
            self.assertFalse(notification_target_is_enabled({**panel, **change}), change)

    def test_browser_event_stringification_is_never_a_target_id(self):
        self.assertFalse(notification_target_id_is_valid("[object PointerEvent]"))
        self.assertFalse(notification_target_id_is_valid("[object Event]"))
        self.assertTrue(notification_target_id_is_valid("mobile_app_pixel_9"))

    def test_a_browser_event_saved_as_a_device_is_forgotten_at_every_start(self):
        event, phone = "[object PointerEvent]", "mobile_app_pixel_9"
        stored = {
            "devices": {event: {"name": "x"}, phone: {"name": "Pixel"}},
            "groups": {"all": [phone, event], "odd": None},
            "rules": {"a": {"target": {"groups": [], "devices": [event]}}, "b": [], "c": {"target": None}},
        }
        self.assertTrue(drop_invalid_notification_targets(stored))
        self.assertEqual({phone: {"name": "Pixel"}}, stored["devices"])
        self.assertEqual([phone], stored["groups"]["all"])
        self.assertEqual([], stored["rules"]["a"]["target"]["devices"])
        self.assertFalse(drop_invalid_notification_targets(stored))
        self.assertFalse(drop_invalid_notification_targets(None))

        root = (pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
        storage_source = (root / "storage.py").read_text(encoding="utf-8")
        # Once for current storage and once for older versions of it.
        self.assertEqual(2, storage_source.count("drop_invalid_notification_targets("))
        api_source = (root / "api.py").read_text(encoding="utf-8")
        # Both group endpoints (add and patch) check the id before the record.
        checked = re.findall(r"if notification_target_id_is_valid\(device_id\)\s+and notification_target_is_active\(", api_source)
        self.assertEqual(len(checked), 2)

    def test_legacy_normalization_is_additive_and_keeps_enabled_state(self):
        for enabled in (True, False):
            with self.subTest(enabled=enabled):
                record = _device(enabled=enabled)
                self.assertTrue(normalize_notification_device_lifecycle(record))
                self.assertEqual(record["lifecycle_state"], LIFECYCLE_ACTIVE)
                self.assertEqual(record["enabled"], enabled)
                self.assertIsNone(record["excluded_at"])
                self.assertIsNone(record["exclusion_reason"])

    def test_every_supported_target_type_uses_one_reversible_lifecycle(self):
        for target_type in TARGET_TYPES:
            with self.subTest(target_type=target_type):
                data = _configured(target_type)
                counts = exclude_notification_target(
                    data, "target_a", excluded_at="2026-07-31T12:30:00+00:00"
                )
                record = data["notifications"]["devices"]["target_a"]
                self.assertEqual(record["lifecycle_state"], LIFECYCLE_EXCLUDED)
                self.assertFalse(record["enabled"])
                self.assertEqual(record["exclusion_reason"], "user_removed")
                self.assertFalse(notification_target_is_active(record))
                self.assertFalse(notification_target_is_enabled(record))
                self.assertGreater(sum(counts.values()), 0)

                restored = restore_notification_target(data, "target_a")
                self.assertEqual(restored["lifecycle_state"], LIFECYCLE_ACTIVE)
                self.assertFalse(restored["enabled"])
                self.assertIsNone(restored["excluded_at"])
                self.assertIsNone(restored["exclusion_reason"])

    def test_exclusion_detaches_all_live_references_but_preserves_history_and_preferences(self):
        data = _configured()
        before_history = copy.deepcopy(data["notifications"]["history"])
        before_templates = copy.deepcopy(data["notifications"]["message_templates"])
        before_settings = copy.deepcopy(data["notifications"]["devices"]["target_a"]["settings"])
        before_overrides = copy.deepcopy(data["notifications"]["devices"]["target_a"]["template_overrides"])

        counts = exclude_notification_target(
            data, "target_a", excluded_at="2026-07-31T12:30:00+00:00"
        )

        # Recovery and suspension metadata may retain the stable ID, but no
        # live delivery or authorization path may still reference it. Clears
        # owed to the phone (pending_clears) only ever remove alerts.
        self.assertEqual(excluded_notification_target_references(data), [])
        runtime = data["notifications"]["actionable"]["runtime"]
        self.assertEqual([record["device_id"] for record in runtime.pop("pending_clears")], ["target_a"])
        encoded_live_config = json.dumps({
            "groups": data["notifications"]["groups"],
            "rules": data["notifications"]["rules"],
            "security": data["security"],
            "escalation": data["escalation"],
            "recipes": data["sensor_manager"]["recipes"],
            "actionable": data["notifications"]["actionable"],
        })
        self.assertNotIn("target_a", encoded_live_config)
        self.assertIn("target_b", encoded_live_config)
        self.assertEqual(data["notifications"]["history"], before_history)
        self.assertEqual(data["notifications"]["message_templates"], before_templates)
        self.assertEqual(data["notifications"]["devices"]["target_a"]["settings"], before_settings)
        self.assertEqual(data["notifications"]["devices"]["target_a"]["template_overrides"], before_overrides)
        self.assertEqual(counts["pending_actions"], 1)
        self.assertEqual(counts["incident_tags"], 1)
        self.assertEqual(counts["smart_arm_profiles"], 1)
        self.assertGreaterEqual(counts["trusted_devices"], 2)

    def test_repeated_exclusion_preserves_the_first_recovery_snapshot_and_time(self):
        data = _configured()
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        device = data["notifications"]["devices"]["target_a"]
        recovery = copy.deepcopy(device["exclusion_recovery"])
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T14:00:00Z")
        self.assertEqual(device["excluded_at"], "2026-07-31T12:30:00Z")
        self.assertEqual(device["exclusion_recovery"], recovery)
    def test_duplicate_html5_names_remain_independently_excludable(self):
        data = _configured("html5_push")
        data["notifications"]["devices"]["target_a"]["name"] = "Firefox"
        data["notifications"]["devices"]["target_b"]["name"] = "Firefox"
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertFalse(notification_target_is_active(data["notifications"]["devices"]["target_a"]))
        self.assertTrue(notification_target_is_active(data["notifications"]["devices"]["target_b"]))
        self.assertTrue(notification_target_is_enabled(data["notifications"]["devices"]["target_b"]))

    def test_restore_requires_exclusion_and_skips_routes_edited_while_removed(self):
        data = _configured()
        with self.assertRaises(ValueError):
            restore_notification_target(data, "target_a")
        with self.assertRaises(KeyError):
            restore_notification_target(data, "missing")
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        data["notifications"]["groups"]["family"].append("target_a")  # External stale edit.
        result = restore_notification_target(data, "target_a")
        self.assertNotIn("target_a", data["notifications"]["groups"]["all"])
        self.assertNotIn("target_a", data["notifications"]["groups"]["family"])
        self.assertIn("target_a", data["notifications"]["groups"]["security_admin"])
        self.assertTrue(any(item["reason"] == "owner_edited_while_excluded" for item in result["conflicts"]))
        with self.assertRaises(ValueError):
            restore_notification_target(data, "target_a")
    def test_recovery_restores_safe_routes_but_never_security_authority(self):
        data = _configured()
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        recovery = data["notifications"]["devices"]["target_a"]["exclusion_recovery"]
        self.assertGreater(len(recovery["bindings"]), 0)
        self.assertIn("quick_arm_device", {item["kind"] for item in recovery["manual_dependencies"]})
        result = restore_notification_target(data, "target_a", restored_at="2026-07-31T13:00:00Z")
        self.assertTrue(result["restored_routed"])
        self.assertFalse(data["notifications"]["devices"]["target_a"]["enabled"])
        self.assertIn("target_a", data["notifications"]["groups"]["family"])
        self.assertIn("target_a", data["notifications"]["rules"]["alarm_triggered"]["target"]["devices"])
        self.assertNotIn("target_a", data["security"]["sos"]["trusted_clear_devices"])
        self.assertNotIn("target_a", data["notifications"]["actionable"]["sos"]["trusted_clear_devices"])
        profile = data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]["profiles"][0]
        self.assertEqual(profile["quick_arm_device_id"], "")
        self.assertNotIn("old", data["notifications"]["actionable"]["runtime"]["actions"])

    def test_sensor_alert_suspends_only_without_an_alternative_and_resumes_after_enable(self):
        data = _configured()
        rules = data["notifications"]["sensor_alerts"]["rules"]
        rules[0].update({"id": "has_alternative", "enabled": True})
        rules[1].update({"id": "only_removed", "enabled": True})
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertNotIn("dependency_suspension", rules[0])
        self.assertEqual(rules[1]["dependency_suspension"]["missing_target_ids"], ["target_a"])
        restore_notification_target(data, "target_a", restored_at="2026-07-31T13:00:00Z")
        self.assertIn("dependency_suspension", rules[1])
        data["notifications"]["devices"]["target_a"]["enabled"] = True
        result = reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertGreaterEqual(result["resumed"], 1)
        self.assertNotIn("dependency_suspension", rules[1])

    def test_multiple_removed_devices_remain_blockers_until_a_usable_route_returns(self):
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][0]
        rule.update({"id": "two_targets", "enabled": True})
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertNotIn("dependency_suspension", rule)
        exclude_notification_target(data, "target_b", excluded_at="2026-07-31T12:31:00Z")
        self.assertEqual(rule["dependency_suspension"]["missing_target_ids"], ["target_a", "target_b"])
        restore_notification_target(data, "target_a", restored_at="2026-07-31T13:00:00Z")
        self.assertEqual(rule["dependency_suspension"]["missing_target_ids"], ["target_b"])
        data["notifications"]["devices"]["target_a"]["enabled"] = True
        reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertNotIn("dependency_suspension", rule)
    def test_user_disabled_suspended_rule_is_not_automatically_enabled(self):
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][1]
        rule.update({"id": "only_removed", "enabled": True})
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        rule["enabled"] = False
        restore_notification_target(data, "target_a", restored_at="2026-07-31T13:00:00Z")
        data["notifications"]["devices"]["target_a"]["enabled"] = True
        reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertFalse(rule["enabled"])

    def test_preview_is_read_only_and_matches_the_mutation_summary(self):
        data = _configured()
        before = copy.deepcopy(data)
        preview = preview_notification_target_lifecycle(data, "target_a", "exclude", now="2026-07-31T12:30:00Z")
        self.assertEqual(data, before)
        actual = exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertEqual(preview["detached_references"], actual)
        self.assertTrue(preview["recoverable_bindings"])
        self.assertFalse(any("token" in json.dumps(item).lower() for item in preview["manual_dependencies"]))

    def test_purging_one_device_keeps_a_rule_recoverable_through_another(self):
        # Live case: the Companion and an old RUBISE phone were both excluded;
        # the old phone was purged; the Companion was restored and turned on.
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][0]
        rule.update({"id": "two_targets", "enabled": True})
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        exclude_notification_target(data, "target_b", excluded_at="2026-07-31T12:31:00Z")
        result = purge_notification_target(data, "target_b", purged_at="2026-07-31T12:40:00Z")
        self.assertNotIn("two_targets", result["sensor_alert_rules_needing_attention"])
        self.assertEqual(["target_a"], rule["dependency_suspension"]["missing_target_ids"])
        self.assertFalse(rule["dependency_suspension"]["requires_manual_retarget"])
        restore_notification_target(data, "target_a", restored_at="2026-07-31T13:00:00Z")
        self.assertIn("target_a", rule["targets"]["devices"])
        data["notifications"]["devices"]["target_a"]["enabled"] = True
        reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertNotIn("dependency_suspension", rule)

    def test_rule_stranded_by_a_purged_device_resumes_once_it_reaches_a_device(self):
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][1]
        rule.update({"id": "retargeted", "enabled": True, "dependency_suspension": {
            "reason": "notification_target_permanently_removed", "missing_target_ids": [],
            "missing_sensor_ids": [], "recovery_possible": False, "requires_manual_retarget": True,
        }})
        result = reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertGreaterEqual(result["resumed"], 1)
        self.assertNotIn("dependency_suspension", rule)

    def test_sensor_review_flags_are_not_cleared_by_a_working_device(self):
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][1]
        rule.update({"id": "sensor_review", "enabled": True, "dependency_suspension": {
            "reason": "rule_changed_while_suspended", "missing_target_ids": [],
            "missing_sensor_ids": [], "recovery_possible": False, "requires_manual_retarget": True,
        }})
        reconcile_sensor_alert_dependency_suspensions(data, now="2026-07-31T13:01:00Z")
        self.assertTrue(rule["dependency_suspension"]["requires_manual_retarget"])

    def test_purge_converts_suspension_to_needs_attention(self):
        data = _configured()
        rule = data["notifications"]["sensor_alerts"]["rules"][1]
        rule.update({"id": "only_removed", "enabled": True})
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        result = purge_notification_target(data, "target_a", purged_at="2026-07-31T13:00:00Z")
        self.assertIn("only_removed", result["sensor_alert_rules_needing_attention"])
        self.assertTrue(rule["dependency_suspension"]["requires_manual_retarget"])
        self.assertFalse(rule["dependency_suspension"]["recovery_possible"])
    def test_native_target_requires_active_assigned_exact_registration(self):
        native = _device(enabled=True)
        native.update(
            {
                "target_type": "rubise_native_app",
                "rubise_mobile_status": "active",
                "rubise_assigned_user_id": "alice",
                "rubise_mobile_device_id": "mobile-record-1",
                "mobile_app_webhook_id": "webhook-1",
            }
        )
        self.assertTrue(notification_target_is_enabled(native))

        for field, value, reason in (
            ("rubise_mobile_status", "disabled", "rubise_native_device_disabled"),
            ("rubise_assigned_user_id", None, "rubise_native_device_active"),
            ("mobile_app_webhook_id", None, "rubise_native_registration_unlinked"),
        ):
            candidate = copy.deepcopy(native)
            candidate[field] = value
            self.assertFalse(notification_target_is_enabled(candidate))
            self.assertEqual(reason, notification_target_inactive_reason(candidate))

    def test_inactive_reason_distinguishes_exclusion_disable_and_missing(self):
        excluded = _device(enabled=False)
        excluded["lifecycle_state"] = "excluded"
        self.assertEqual(notification_target_inactive_reason(excluded), "target_excluded")
        self.assertEqual(notification_target_inactive_reason(_device(enabled=False)), "device_disabled")
        self.assertEqual(notification_target_inactive_reason(None), "target_not_found")
    def test_exclusion_survives_restart_backup_and_restore_roundtrips(self):
        data = _configured("html5_push")
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        restored_backup = json.loads(json.dumps(data))
        record = restored_backup["notifications"]["devices"]["target_a"]
        normalize_notification_device_lifecycle(record)
        self.assertEqual(record["lifecycle_state"], LIFECYCLE_EXCLUDED)
        self.assertFalse(record["enabled"])
        self.assertEqual(record["settings"]["language"], "pt-PT")
        self.assertIn("alarm_triggered", record["template_overrides"])
        self.assertEqual(record["exclusion_recovery"]["version"], 1)
        self.assertTrue(record["exclusion_recovery"]["bindings"])

    def test_all_registered_rule_keys_are_detached_without_event_allowlist_gaps(self):
        data = _configured()
        data["notifications"]["rules"] = {
            f"event_{index}": {"target": {"groups": [], "devices": ["target_a", "target_b"]}}
            for index in range(40)
        }
        counts = exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertEqual(counts["rules"], 40)
        for rule in data["notifications"]["rules"].values():
            self.assertEqual(rule["target"]["devices"], ["target_b"])
    def test_excluded_target_cannot_be_reattached_by_another_config_surface(self):
        data = _configured()
        exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
        self.assertEqual(excluded_notification_target_references(data), [])
        data["notifications"]["groups"]["family"].append("target_a")
        references = excluded_notification_target_references(data)
        self.assertEqual(references, [{"path": "notifications.groups.family", "target_id": "target_a"}])
    def test_storage_validation_and_safe_counts_cover_excluded_records(self):
        data = json.loads(FIXTURE.read_text(encoding="utf-8"))
        data["notifications"]["devices"] = {
            "removed": {
                **_device("html5_push", enabled=False),
                "lifecycle_state": "excluded",
                "excluded_at": "2026-07-31T12:30:00+00:00",
                "exclusion_reason": "user_removed",
                "exclusion_recovery": {
                    "version": 1,
                    "created_at": "2026-07-31T12:30:00+00:00",
                    "bindings": [],
                    "manual_dependencies": [],
                    "affected_sensor_alert_rule_ids": [],
                },
            }
        }
        report = validate_canonical_storage(data)
        self.assertTrue(report.valid, report.errors)
        diagnostics = safe_storage_diagnostics(data, report)
        self.assertEqual(diagnostics["counts"]["notification_devices"], 1)
        self.assertEqual(diagnostics["counts"]["active_notification_devices"], 0)
        self.assertEqual(diagnostics["counts"]["excluded_notification_devices"], 1)
        self.assertEqual(diagnostics["counts"]["notification_devices_with_recovery"], 1)

        data["notifications"]["devices"]["removed"]["exclusion_recovery"]["version"] = 99
        invalid_recovery = validate_canonical_storage(data)
        self.assertIn("unsupported_schema_version", {item["code"] for item in invalid_recovery.errors})
        data["notifications"]["devices"]["removed"]["exclusion_recovery"]["version"] = 1

        data["notifications"]["devices"]["removed"]["enabled"] = True
        invalid = validate_canonical_storage(data)
        self.assertFalse(invalid.valid)
        self.assertIn("invalid_excluded_target", {item["code"] for item in invalid.errors})

        data["notifications"]["devices"]["removed"]["enabled"] = False
        data["notifications"]["groups"]["all"] = ["removed"]
        invalid_reference = validate_canonical_storage(data)
        self.assertIn("excluded_notification_target_reference", {item["code"] for item in invalid_reference.errors})


    def test_permanent_cleanup_deletes_record_and_templates_but_preserves_history(self):
        for target_type in TARGET_TYPES:
            with self.subTest(target_type=target_type):
                data = _configured(target_type)
                device = data["notifications"]["devices"]["target_a"]
                device["entity_id"] = "notify.target_a"
                device["service"] = "target_a"
                history = copy.deepcopy(data["notifications"]["history"])
                exclude_notification_target(data, "target_a", excluded_at="2026-07-31T12:30:00Z")
                result = purge_notification_target(data, "target_a", purged_at="2026-07-31T13:00:00Z")
                self.assertNotIn("target_a", data["notifications"]["devices"])
                self.assertNotIn("target_a", data["notifications"]["message_templates"]["device_overrides"])
                self.assertEqual(data["notifications"]["history"], history)
                discoverable = target_type in {"mobile_app", "html5_push", "notify_entity"}
                self.assertEqual(result["tombstone_created"], discoverable)
                self.assertEqual(notification_target_is_tombstoned(data, target_id="target_a", entity_id="notify.target_a", service="target_a"), discoverable)

    def test_permanent_cleanup_requires_prior_exclusion(self):
        data = _configured()
        with self.assertRaises(ValueError):
            purge_notification_target(data, "target_a", purged_at="2026-07-31T13:00:00Z")
        with self.assertRaises(KeyError):
            purge_notification_target(data, "missing", purged_at="2026-07-31T13:00:00Z")

    def test_tombstone_schema_and_safe_diagnostics(self):
        data = json.loads(FIXTURE.read_text(encoding="utf-8"))
        data["notifications"]["device_discovery_tombstones"] = {"removed": {"target_type": "html5_push", "match_keys": ["id:removed", "entity:notify.removed"], "purged_at": "2026-07-31T13:00:00Z"}}
        report = validate_canonical_storage(data)
        self.assertTrue(report.valid, report.errors)
        diagnostics = safe_storage_diagnostics(data, report)
        self.assertEqual(diagnostics["counts"]["notification_device_tombstones"], 1)
        data["notifications"]["device_discovery_tombstones"]["removed"]["match_keys"] = []
        invalid = validate_canonical_storage(data)
        self.assertIn("invalid_field_type", {item["code"] for item in invalid.errors})

class SecurityAdminFallbackSuspensionTests(unittest.TestCase):
    """Task 1.7: a rule with a working fallback route is not suspended."""

    @staticmethod
    def _data(role="admin", user_enabled=True, target_type="mobile_app"):
        return {
            "users": [{"id": "owner", "role": role, "enabled": user_enabled}],
            "notifications": {
                "devices": {
                    "old": {"enabled": True, "target_type": "mobile_app"},
                    "owner_phone": {"enabled": True, "target_type": target_type,
                                    "rubise_assigned_user_id": "owner"},
                },
                "groups": {"security_admin": ["old"]},
                "sensor_alerts": {"rules": [{"id": "leak", "enabled": True,
                                             "targets": {"groups": ["security_admin"], "devices": []}}]},
            },
        }

    def _after_exclusion(self, **kwargs):
        data = self._data(**kwargs)
        exclude_notification_target(data, "old", excluded_at="2026-07-31T12:30:00Z")
        return data["notifications"]["sensor_alerts"]["rules"][0]

    def test_assigned_admin_phone_keeps_the_rule_running(self):
        self.assertNotIn("dependency_suspension", self._after_exclusion())

    def test_companion_security_assignment_counts(self):
        data = self._data()
        phone = data["notifications"]["devices"]["owner_phone"]
        del phone["rubise_assigned_user_id"]
        phone["companion_security"] = {"assigned_user_id": "owner"}
        exclude_notification_target(data, "old", excluded_at="2026-07-31T12:30:00Z")
        self.assertNotIn("dependency_suspension", data["notifications"]["sensor_alerts"]["rules"][0])

    def test_non_admin_disabled_admin_or_non_phone_is_not_a_route(self):
        for kwargs in ({"role": "user"}, {"user_enabled": False}, {"target_type": "html5_push"}):
            with self.subTest(**kwargs):
                self.assertIn("dependency_suspension", self._after_exclusion(**kwargs))


if __name__ == "__main__":
    unittest.main()
