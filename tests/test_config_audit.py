from __future__ import annotations

import unittest
from datetime import datetime, timedelta, timezone

import backup_restore
import config_audit


class ConfigAuditTests(unittest.TestCase):
    def test_audit_enabled_requires_a_real_boolean(self):
        data = {}
        with self.assertRaisesRegex(ValueError, "audit_enabled_must_be_boolean"):
            config_audit.update_audit_settings(data, {"enabled": "false"})
        self.assertTrue(data["audit_log"]["enabled"])

    def test_corrupt_stored_audit_boolean_falls_back_safely(self):
        data = {"audit_log": {"enabled": "false"}}
        self.assertTrue(config_audit.ensure_audit_log(data)["enabled"])

    def test_sensitive_diff_redacts_pin_and_password_values(self):
        changes = config_audit.build_config_diff(
            {"pin_hash": "old-secret", "mqtt": {"password": "old"}},
            {"pin_hash": "new-secret", "mqtt": {"password": "new"}},
            path="users.admin",
        )

        self.assertEqual(len(changes), 2)
        self.assertTrue(all(change["sensitive"] for change in changes))
        self.assertNotIn("old-secret", str(changes))
        self.assertNotIn("new-secret", str(changes))
        self.assertNotIn("old", str(changes))
        self.assertNotIn("new", str(changes))

    def test_whole_record_change_redacts_nested_pin_hash(self):
        # Adding a user changes the list length, so the diff records the whole
        # list at the non-sensitive path "users"; nested secrets must not leak.
        before = [{"id": "admin", "name": "Admin", "pin_hash": "pbkdf2$admin-hash"}]
        after = before + [{"id": "dana", "name": "Dana", "pin_hash": "pbkdf2$dana-hash",
                           "profile_auth": {"password_hash": "pw-hash"}}]
        data = {}
        config_audit.record_config_audit(data, category="users", action="created", before=before, after=after)

        entries = config_audit.filter_audit_entries(data)["entries"]
        self.assertEqual(len(entries), 1)
        rendered = str(entries[0])
        self.assertNotIn("admin-hash", rendered)
        self.assertNotIn("dana-hash", rendered)
        self.assertNotIn("pw-hash", rendered)
        self.assertIn("Dana", rendered)

    def test_legacy_entries_with_nested_hash_are_redacted_on_read(self):
        data = {"audit_log": {"enabled": True, "entries": [{
            "id": "legacy", "created_at": "2026-10-01T00:00:00+00:00", "category": "users", "action": "created",
            "changes": [{"path": "users", "label": "Users", "before": [],
                         "after": [{"id": "dana", "pin_hash": "legacy-secret"}], "sensitive": False}],
        }]}}

        entries = config_audit.filter_audit_entries(data)["entries"]
        self.assertNotIn("legacy-secret", str(entries))
        config_audit.prune_audit_log(data)
        self.assertNotIn("legacy-secret", str(data["audit_log"]["entries"]))

    def test_noop_update_does_not_create_entry(self):
        data = {}
        entry = config_audit.record_config_audit(
            data,
            category="modes",
            before={"exit_delay": 30},
            after={"exit_delay": 30},
            actor={"ha_user_name": "Admin"},
        )

        self.assertIsNone(entry)
        self.assertEqual(data["audit_log"]["entries"], [])

    def test_update_creates_human_summary_and_change_details(self):
        data = {}
        entry = config_audit.record_config_audit(
            data,
            category="modes",
            target_type="mode",
            target_id="armed_away",
            target_name="Arm Away",
            before={"exit_delay": 30},
            after={"exit_delay": 45},
            actor={"ha_user_name": "Admin", "method": "ui"},
        )

        self.assertIsNotNone(entry)
        self.assertIn("Admin changed Arm Away Exit delay from 30s to 45s", entry["summary"])
        self.assertEqual(entry["changes"][0]["before_display"], "30s")
        self.assertEqual(entry["changes"][0]["after_display"], "45s")

    def test_retention_and_max_entries_are_enforced(self):
        data = {
            "audit_log": {
                "enabled": True,
                "retention_days": 30,
                "max_entries": 2,
                "entries": [
                    {"id": "old", "created_at": (datetime.now(timezone.utc) - timedelta(days=90)).isoformat(), "summary": "old"},
                    {"id": "one", "created_at": datetime.now(timezone.utc).isoformat(), "summary": "one"},
                    {"id": "two", "created_at": datetime.now(timezone.utc).isoformat(), "summary": "two"},
                    {"id": "three", "created_at": datetime.now(timezone.utc).isoformat(), "summary": "three"},
                ],
            }
        }

        config_audit.prune_audit_log(data)

        self.assertEqual([entry["id"] for entry in data["audit_log"]["entries"]], ["two", "three"])

    def test_purge_keeps_audit_evidence_of_purge(self):
        data = {
            "audit_log": {
                "enabled": True,
                "retention_days": 180,
                "max_entries": 2000,
                "entries": [
                    {"id": "old", "created_at": (datetime.now(timezone.utc) - timedelta(days=365)).isoformat(), "summary": "old"},
                ],
            }
        }

        purged, entry = config_audit.purge_audit_entries(data, older_than_days=180, actor={"ha_user_name": "Admin"})

        self.assertEqual(purged, 1)
        self.assertIsNotNone(entry)
        self.assertEqual(data["audit_log"]["entries"][-1]["action"], "purged")

    def test_legacy_naive_audit_timestamps_are_treated_as_utc(self):
        old_naive = (
            datetime.now(timezone.utc) - timedelta(days=365)
        ).replace(tzinfo=None).isoformat()
        data = {
            "audit_log": {
                "enabled": True,
                "retention_days": 30,
                "max_entries": 2000,
                "entries": [
                    {"id": "old", "created_at": old_naive, "summary": "old"},
                    {
                        "id": "current",
                        "created_at": datetime.now(timezone.utc).isoformat(),
                        "summary": "current",
                    },
                ],
            }
        }

        config_audit.prune_audit_log(data)
        self.assertEqual(
            [entry["id"] for entry in data["audit_log"]["entries"]],
            ["current"],
        )

        data["audit_log"]["entries"].insert(
            0, {"id": "old", "created_at": old_naive, "summary": "old"}
        )
        purged, _entry = config_audit.purge_audit_entries(
            data, older_than_days=180
        )
        self.assertEqual(1, purged)

    def test_filters_match_category_actor_and_search(self):
        data = {}
        config_audit.record_config_audit(
            data,
            category="notifications",
            target_name="Pixel 9",
            before={"severity": "critical"},
            after={"severity": "emergency"},
            actor={"ha_user_name": "Admin"},
        )

        result = config_audit.filter_audit_entries(data, {
            "category": "notifications",
            "actor": "admin",
            "search": "Pixel",
        })

        self.assertEqual(result["total"], 1)

    def test_date_filters_are_utc_aware_and_date_only_end_is_inclusive(self):
        data = {
            "audit_log": {
                "entries": [
                    {"id": "before", "created_at": "2026-07-31T23:59:59+00:00"},
                    {"id": "inside", "created_at": "2026-08-01T18:30:00+00:00"},
                    {"id": "after", "created_at": "2026-08-02T00:00:00+00:00"},
                ]
            }
        }
        result = config_audit.filter_audit_entries(
            data, {"from": "2026-08-01", "to": "2026-08-01"}
        )
        self.assertEqual([entry["id"] for entry in result["entries"]], ["inside"])

    def test_invalid_date_filter_fails_closed_instead_of_returning_everything(self):
        data = {
            "audit_log": {
                "entries": [
                    {"id": "entry", "created_at": "2026-08-01T18:30:00+00:00"},
                ]
            }
        }
        result = config_audit.filter_audit_entries(data, {"from": "not-a-date"})
        self.assertEqual(result["total"], 0)

    def test_backup_audit_log_is_opt_in(self):
        data = {
            "audit_log": {
                "enabled": True,
                "retention_days": 180,
                "max_entries": 2000,
                "entries": [{"id": "entry", "created_at": datetime.now(timezone.utc).isoformat(), "summary": "entry"}],
            }
        }

        normal = backup_restore.build_backup(data, {"scope": "full"})
        with_audit = backup_restore.build_backup(data, {"scope": "full", "include_audit_log": True})

        self.assertNotIn("audit_log", normal["sections"])
        self.assertIn("audit_log", with_audit["sections"])


if __name__ == "__main__":
    unittest.main()
