from __future__ import annotations

import copy
import unittest

from storage_compat import (
    restore_mapping_in_place,
    restore_mapping_roots_in_place,
    snapshot_mapping_roots,
)


class StorageRollbackTests(unittest.TestCase):
    def test_full_restore_preserves_nested_container_identity(self):
        value = {"config": {"items": [1, 2], "flag": True}, "state": "ready"}
        snapshot = copy.deepcopy(value)
        config_ref = value["config"]
        items_ref = config_ref["items"]
        config_ref["items"].append(3)
        config_ref["extra"] = "uncommitted"

        restore_mapping_in_place(value, snapshot)

        self.assertIs(value["config"], config_ref)
        self.assertIs(value["config"]["items"], items_ref)
        self.assertEqual(value, snapshot)

    def test_full_restore_keeps_concurrent_mobile_app_registration(self):
        value = {
            "modes": {"armed_away": {}},
            "notifications": {"devices": {}},
            "state": "ready",
        }
        snapshot = copy.deepcopy(value)
        value["mobile_app"] = {
            "version": 1,
            "devices": {
                "mobile_pending": {
                    "device_id": "mobile_pending",
                    "status": "pending",
                    "profile_id": "profile-1",
                    "device_name": "sdk_gphone64_x86_64",
                }
            },
            "tombstones": {},
            "revision": 1,
        }

        restore_mapping_in_place(value, snapshot)

        self.assertEqual("pending", value["mobile_app"]["devices"]["mobile_pending"]["status"])
        self.assertEqual("ready", value["state"])

    def test_full_restore_rolls_back_existing_mobile_record_but_keeps_new_device(self):
        value = {
            "modes": {},
            "mobile_app": {
                "version": 1,
                "devices": {
                    "mobile_existing": {
                        "device_id": "mobile_existing",
                        "status": "pending",
                        "assigned_user_id": None,
                    }
                },
                "tombstones": {},
            },
        }
        snapshot = copy.deepcopy(value)
        value["mobile_app"]["devices"]["mobile_existing"]["status"] = "active"
        value["mobile_app"]["devices"]["mobile_existing"]["assigned_user_id"] = "alice"
        value["mobile_app"]["devices"]["mobile_new"] = {
            "device_id": "mobile_new",
            "status": "pending",
            "profile_id": "profile-2",
        }

        restore_mapping_in_place(value, snapshot)

        existing = value["mobile_app"]["devices"]["mobile_existing"]
        self.assertEqual("pending", existing["status"])
        self.assertIsNone(existing["assigned_user_id"])
        self.assertEqual("pending", value["mobile_app"]["devices"]["mobile_new"]["status"])

    def test_full_restore_keeps_companion_security_added_after_snapshot(self):
        value = {
            "notifications": {
                "devices": {
                    "mobile_app_pixel_9": {
                        "name": "Pixel 9",
                        "enabled": True,
                        "available": True,
                    }
                }
            }
        }
        snapshot = copy.deepcopy(value)
        value["notifications"]["devices"]["mobile_app_pixel_9"]["companion_security"] = {
            "assigned_user_id": "alice",
            "usage_profile": "personal",
            "secure_action_enabled": True,
        }

        restore_mapping_in_place(value, snapshot)

        security = value["notifications"]["devices"]["mobile_app_pixel_9"]["companion_security"]
        self.assertEqual("alice", security["assigned_user_id"])
        self.assertTrue(security["secure_action_enabled"])

    def test_full_restore_still_rolls_back_existing_companion_security_blob(self):
        value = {
            "notifications": {
                "devices": {
                    "mobile_app_pixel_9": {
                        "companion_security": {
                            "assigned_user_id": "alice",
                            "secure_action_enabled": False,
                        }
                    }
                }
            }
        }
        snapshot = copy.deepcopy(value)
        value["notifications"]["devices"]["mobile_app_pixel_9"]["companion_security"][
            "secure_action_enabled"
        ] = True

        restore_mapping_in_place(value, snapshot)

        security = value["notifications"]["devices"]["mobile_app_pixel_9"]["companion_security"]
        self.assertFalse(security["secure_action_enabled"])

    def test_scoped_restore_preserves_unrelated_concurrent_runtime_change(self):
        value = {
            "credential_identity": {"records": []},
            "state": "disarmed",
            "history": {"events": []},
        }
        roots = ("credential_identity",)
        snapshot = snapshot_mapping_roots(value, roots)
        value["credential_identity"]["records"].append({"id": "uncommitted"})
        value["state"] = "triggered"
        value["history"]["events"].append({"type": "alarm"})

        restore_mapping_roots_in_place(value, snapshot, roots)

        self.assertEqual(value["credential_identity"]["records"], [])
        self.assertEqual(value["state"], "triggered")
        self.assertEqual(value["history"]["events"], [{"type": "alarm"}])


if __name__ == "__main__":
    unittest.main()
