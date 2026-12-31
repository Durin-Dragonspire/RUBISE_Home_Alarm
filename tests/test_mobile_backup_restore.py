from __future__ import annotations

import copy
import unittest

import backup_restore


def _mobile_source() -> dict:
    return {
        "mobile_app": {
            "version": 1,
            "server_generation": "server-secret-generation",
            "revision": 8,
            "devices": {
                "mobile-one": {
                    "device_id": "mobile-one",
                    "profile_id": "profile-secret",
                    "installation_id": "installation-secret",
                    "ha_user_id": "ha-user-secret",
                    "ha_registration_id": "webhook-secret",
                    "device_name": "Alice phone",
                    "platform": "android",
                    "app_version": "1.0.0",
                    "assigned_user_id": "alice",
                    "usage_profile": "personal",
                    "status": "active",
                    "identity_key": {
                        "algorithm": "ES256_DER",
                        "public_key": "identity-public-key-body",
                        "hardware_backed": True,
                        "authentication_required": False,
                        "registered_at": "2026-08-20T12:00:00Z",
                    },
                    "action_key": {
                        "algorithm": "ES256_DER",
                        "public_key": "action-public-key-body",
                        "hardware_backed": True,
                        "authentication_required": True,
                        "registered_at": "2026-08-20T12:00:00Z",
                    },
                    "push_status": {
                        "cloud_registration": True,
                        "notification_permission": "authorized",
                        "provider_token": "provider-secret",
                    },
                }
            },
            "tombstones": {"old": {"profile_id": "old-profile"}},
        }
    }


class MobileBackupRestoreTests(unittest.TestCase):
    def test_export_is_versioned_metadata_without_live_identity_or_secrets(self):
        exported = backup_restore.export_section(
            _mobile_source(), "mobile_app", {}
        )
        serialized = repr(exported)

        self.assertEqual(1, exported["schema_version"])
        self.assertEqual(1, len(exported["records"]))
        self.assertEqual("Alice phone", exported["records"][0]["device_name"])
        for forbidden in (
            "profile-secret",
            "installation-secret",
            "ha-user-secret",
            "webhook-secret",
            "identity-public-key-body",
            "action-public-key-body",
            "provider-secret",
            "server-secret-generation",
            "old-profile",
        ):
            self.assertNotIn(forbidden, serialized)

    def test_restore_creates_only_unresolved_metadata_not_live_devices(self):
        source = _mobile_source()
        backup = backup_restore.build_backup(
            source,
            {"scope": "custom", "sections": ["mobile_app"]},
        )
        destination = {
            "mobile_app": {
                "version": 1,
                "server_generation": "destination-generation",
                "revision": 3,
                "devices": {"live": {"device_id": "live", "status": "active"}},
                "tombstones": {},
            }
        }

        result = backup_restore.apply_restore(
            destination,
            backup,
            sections=["mobile_app"],
            mode="selective",
        )

        self.assertTrue(result["ok"])
        self.assertEqual({"live"}, set(destination["mobile_app"]["devices"]))
        self.assertEqual(
            "destination-generation",
            destination["mobile_app"]["server_generation"],
        )
        restored = destination["mobile_app"]["restore_records"][0]
        self.assertEqual("unresolved", restored["status"])
        self.assertTrue(restored["restore_reconciliation_required"])
        self.assertTrue(restored["home_assistant_registration_required"])
        self.assertTrue(restored["push_reregistration_required"])
        self.assertFalse(restored["secure_approval_available"])
        self.assertNotIn("profile_id", restored)
        self.assertNotIn("installation_id", restored)
        self.assertNotIn("ha_user_id", restored)

    def test_older_backup_without_mobile_section_remains_valid(self):
        backup = backup_restore.build_backup(
            {"zones": {"home": {"name": "Home"}}},
            {"scope": "custom", "sections": ["zones"]},
        )
        before = {"mobile_app": copy.deepcopy(_mobile_source()["mobile_app"])}

        result = backup_restore.apply_restore(
            before,
            backup,
            sections=["zones"],
            mode="selective",
        )

        self.assertTrue(result["ok"])
        self.assertEqual(
            _mobile_source()["mobile_app"],
            before["mobile_app"],
        )

    def test_mobile_section_rejects_unknown_fields_that_could_restore_trust(self):
        backup = backup_restore.build_backup(
            _mobile_source(),
            {"scope": "custom", "sections": ["mobile_app"]},
        )
        backup["sections"]["mobile_app"]["records"][0]["status"] = "active"
        backup["checksum"] = backup_restore.checksum_backup(backup)

        validation = backup_restore.validate_backup(backup)

        self.assertFalse(validation["ok"])
        self.assertIn(
            "unsafe_mobile_backup_record",
            {error["code"] for error in validation["errors"]},
        )


if __name__ == "__main__":
    unittest.main()
