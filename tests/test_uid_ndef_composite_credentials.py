from __future__ import annotations

import copy
import asyncio
import unittest
from unittest.mock import AsyncMock

from tests.test_credential_identity_completion import credential_manager_module
from tests.test_setup_wizard_storage import storage_module


class _Bus:
    def async_fire(self, *_args, **_kwargs):
        return None


class _Hass:
    def __init__(self):
        self.bus = _Bus()
        self.data = {credential_manager_module.DOMAIN: {}}


def _manager():
    hass = _Hass()
    storage = storage_module.AlarmStorage(hass)
    storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
    return credential_manager_module.CredentialManager(hass, storage)


def _presentation(manager, *, uid="04A1B2C3", ndef_hex="D10103550161", uuid=""):
    return {
        "reader": {
            "reader_id": "reader_pn532",
            "capabilities": {
                "hardware_uid": True,
                "ndef_message": True,
                "ha_tag_uuid": True,
                "composite_tag_verification": True,
                "scan_contract_version": 2,
            },
        },
        "reader_id": "reader_pn532",
        "reader_channel": "pn532",
        "scan_contract_version": 2,
        "scan_nonce": "nonce-1",
        "value": uid,
        "ndef_status": "read",
        "ndef_hex": ndef_hex,
        "ndef_record_count": 1,
        "ha_tag_uuid": uuid,
        "tag_technology": "MIFARE Classic",
    }


class CompositeTagCredentialTests(unittest.TestCase):
    def test_composite_is_stable_and_every_material_change_is_significant(self):
        manager = _manager()
        first = manager._tag_material_candidate(_presentation(manager))
        same = manager._tag_material_candidate(_presentation(manager))
        changed = manager._tag_material_candidate(
            _presentation(manager, ndef_hex="D10103550162")
        )
        self.assertTrue(first["valid"])
        self.assertEqual("uid_ndef_composite", first["mode"])
        self.assertEqual(first["composite_hash"], same["composite_hash"])
        self.assertNotEqual(first["composite_hash"], changed["composite_hash"])

    def test_uid_lengths_and_home_assistant_uuid(self):
        manager = _manager()
        uuid = "2a52f0ef-cab0-4ecf-9439-0d022878e013"
        for uid in ("04A1B2C3", "04112233445566", "04112233445566778899"):
            result = manager._tag_material_candidate(
                _presentation(manager, uid=uid, uuid=uuid)
            )
            self.assertTrue(result["valid"], result)
            self.assertEqual(len(uid) // 2, result["uid_byte_length"])
            self.assertTrue(result["has_ha_tag_uuid"])

    def test_incomplete_reader_cannot_satisfy_composite(self):
        manager = _manager()
        presentation = _presentation(manager)
        presentation["scan_contract_version"] = 1
        result = manager._tag_material_candidate(presentation)
        self.assertEqual("uid_only", result["mode"])
        self.assertEqual("reader_cannot_verify_composite", result["reason"])

    def test_malformed_and_oversized_material_fail_closed(self):
        manager = _manager()
        malformed = manager._tag_material_candidate(
            _presentation(manager, ndef_hex="xyz")
        )
        self.assertFalse(malformed["valid"])
        oversized = _presentation(manager)
        oversized["ndef_status"] = "too_large"
        result = manager._tag_material_candidate(oversized)
        self.assertFalse(result["valid"])
        self.assertEqual("ndef_too_large", result["reason"])

    def test_storage_rejects_unknown_binding_version_and_redacts_hashes(self):
        manager = _manager()
        storage = manager.storage
        storage.data["users"] = [{"id": "user-1", "name": "User", "role": "user", "enabled": True}]
        identity = storage.add_credential_identity("user-1", credential_type="tag")
        material = manager._tag_material_candidate(_presentation(manager))
        alias = storage.add_credential_alias(
            identity["credential_id"], kind="hardware_uid", value_format="rfid_uid",
            value="04A1B2C3", normalization="upper_hex",
        )
        binding = storage.set_tag_material_binding(
            identity["credential_id"], material, alias_id=alias["alias_id"]
        )
        self.assertEqual("uid_ndef_composite", binding["mode"])
        public = storage.credential_identity_public_payload()
        safe = public["identities"][0]["tag_material_binding"]
        self.assertEqual(12, len(safe["composite_fingerprint"] or ""))
        self.assertNotIn("composite_hash", safe)
        with self.assertRaisesRegex(ValueError, "unsupported_tag_material_binding_version"):
            storage._normalize_tag_material_binding({**material, "version": 99})

    def test_authorization_denies_changed_content_and_incomplete_reader(self):
        manager = _manager()
        storage = manager.storage
        storage.data["users"] = [{
            "id": "user-1",
            "name": "User",
            "role": "admin",
            "enabled": True,
            "permissions": ["arm", "disarm"],
            "rfid_tags": [],
            "fingerprints": [],
        }]
        reader = storage.upsert_credential_reader({
            "reader_id": "reader_pn532",
            "name": "PN532",
            "enabled": True,
            "source_type": "esphome",
            "trust_level": "trusted",
            "security_capability": "authentication",
            "allowed_user_roles": ["admin", "user"],
            "allowed_credential_kinds": ["tag_identity"],
            "capabilities": _presentation(manager)["reader"]["capabilities"],
        })
        identity = storage.add_credential_identity(
            "user-1",
            credential_type="rfid",
            allowed_actions=["arm_home"],
        )
        uid = "04A1B2C3"
        alias_hash = storage.credential_value_hash(
            "hardware_uid", "rfid_uid", uid, "upper_hex"
        )
        alias = storage.add_credential_alias_hash(
            identity["credential_id"],
            kind="hardware_uid",
            value_format="rfid_uid",
            value_hash=alias_hash,
            masked_value="04****C3",
            normalization="upper_hex",
            source="esphome",
            reader_id=reader["reader_id"],
        )
        enrolled = manager._tag_material_candidate(_presentation(manager, uid=uid))
        storage.set_tag_material_binding(
            identity["credential_id"], enrolled, alias_id=alias["alias_id"]
        )
        manager._audit_identity_scan = AsyncMock()
        manager._send_reader_feedback = AsyncMock()
        manager.async_start_credential_auth_session = AsyncMock(return_value=True)

        changed = _presentation(manager, uid=uid, ndef_hex="D10103550162")
        changed.update({
            "reader": reader,
            "reader_id": reader["reader_id"],
            "source_type": "esphome",
            "alias_kind": "hardware_uid",
            "alias_format": "rfid_uid",
            "normalization": "upper_hex",
            "event_id": "changed-1",
        })
        asyncio.run(manager.async_process_credential_presentation(changed))
        manager.async_start_credential_auth_session.assert_not_awaited()
        self.assertEqual(
            "tag_content_changed",
            manager._send_reader_feedback.await_args.kwargs["reason"],
        )

        manager._send_reader_feedback.reset_mock()
        manager._credential_scan_cooldowns.clear()
        incomplete = {
            **changed,
            "reader": {
                **reader,
                "capabilities": {
                    "hardware_uid": True,
                    "scan_contract_version": 1,
                },
            },
            "reader_channel": "rc522",
            "scan_contract_version": 1,
            "scan_nonce": "legacy-reader",
            "event_id": "legacy-reader",
        }
        asyncio.run(manager.async_process_credential_presentation(incomplete))
        manager.async_start_credential_auth_session.assert_not_awaited()
        self.assertEqual(
            "reader_cannot_verify_composite",
            manager._send_reader_feedback.await_args.kwargs["reason"],
        )


if __name__ == "__main__":
    unittest.main()
