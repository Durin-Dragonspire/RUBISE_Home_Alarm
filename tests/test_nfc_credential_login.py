from __future__ import annotations

import asyncio
import copy
import unittest
from datetime import timedelta
from types import SimpleNamespace
from unittest.mock import AsyncMock

from tests.test_credential_identity_completion import credential_manager_module
from tests.test_setup_wizard_storage import storage_module


class _Bus:
    def __init__(self):
        self.events = []

    def async_fire(self, event, payload):
        self.events.append((event, payload))


class _Hass:
    def __init__(self):
        self.bus = _Bus()
        self.data = {credential_manager_module.DOMAIN: {}}


def _session_manager(*, allowed_actions=None):
    hass = _Hass()
    storage = storage_module.AlarmStorage(hass)
    storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
    user = {
        "id": "user_1",
        "name": "NFC user",
        "role": "admin",
        "enabled": True,
        "permissions": ["arm", "disarm"],
        "rfid_tags": [],
        "fingerprints": [],
    }
    storage.data["users"] = [user]
    identity = storage.add_credential_identity(
        user["id"],
        allowed_actions=allowed_actions or ["arm_home", "disarm"],
    )
    alias = storage.add_credential_alias_hash(
        identity["credential_id"],
        kind="hardware_uid",
        value_format="rfid_uid",
        value_hash="a" * 64,
        masked_value="04******A1",
        source="esphome",
        reader_id="reader_1",
    )
    storage.upsert_credential_reader({
        "reader_id": "reader_1",
        "name": "Front RC522",
        "enabled": True,
        "source_type": "esphome",
        "source_binding": {"device_id": "panel_1", "normalization": "upper_hex"},
        "trust_level": "trusted",
        "allowed_user_roles": ["admin", "user"],
        "allowed_credential_kinds": ["tag_identity"],
    })
    manager = credential_manager_module.CredentialManager(hass, storage)

    async def _no_audit(*_args, **_kwargs):
        return None

    manager._log_credential_audit_best_effort = _no_audit
    manager._credential_auth_session = {
        "session_id": "session_1",
        "user_id": user["id"],
        "user_name": user["name"],
        "credential_id": identity["credential_id"],
        "alias_id": alias["alias_id"],
        "reader_id": "reader_1",
        "reader_name": "Front RC522",
        "source_type": "esphome",
        "source_device_id": "panel_1",
        "grant_scope": "linked_control_surface",
        "control_surface_ids": ["panel_1", "reader_1"],
        "allowed_actions": list(identity["allowed_actions"]),
        "expires_at": (credential_manager_module.utcnow() + timedelta(seconds=30)).isoformat(),
    }
    return manager


class NfcCredentialLoginTests(unittest.TestCase):
    def test_stale_ha_tag_event_does_not_recreate_purged_reader(self):
        manager = _session_manager()
        reader = manager.storage.upsert_credential_reader({
            "reader_id": "removed_ha_reader",
            "source_type": "home_assistant_tag",
            "source_binding": {"device_id": "removed_ha_device"},
        })
        parity = manager.storage.reconcile_credential_reader_source_owners(
            ha_device_ids=set()
        )
        self.assertIn(reader["reader_id"], parity["retired_reader_ids"])
        manager._ha_device_registry_ids = lambda: set()
        manager._audit_identity_scan = AsyncMock()

        asyncio.run(manager._handle_tag_scanned(SimpleNamespace(
            data={"tag_id": "tag-1", "device_id": "removed_ha_device"},
            context=SimpleNamespace(user_id=None),
        )))

        self.assertEqual("removed", manager.storage.find_credential_reader(reader["reader_id"])["lifecycle_state"])
        self.assertEqual(
            "removed",
            manager.storage.find_credential_reader_by_source(
                "home_assistant_tag", "device_id", "removed_ha_device"
            )["lifecycle_state"],
        manager._audit_identity_scan.assert_awaited_once()
        )

    def test_companion_app_scan_is_accepted_only_for_local_owner_events(self):
        import sys
        import types

        manager = _session_manager()
        devices = {
            "phone": SimpleNamespace(id="phone", config_entry_id="mobile_entry"),
            "panel": SimpleNamespace(id="panel", config_entry_id="esphome_entry"),
        }
        entries = {
            "mobile_entry": SimpleNamespace(domain="mobile_app", data={"user_id": "alice"}),
            "esphome_entry": SimpleNamespace(domain="esphome", data={}),
        }
        manager.hass.config_entries = SimpleNamespace(async_get_entry=entries.get)
        registry = SimpleNamespace(async_get=devices.get)
        fake_dr = types.ModuleType("homeassistant.helpers.device_registry")
        fake_dr.async_get = lambda hass: registry
        helpers = sys.modules.get("homeassistant.helpers") or types.ModuleType("homeassistant.helpers")
        saved = {name: sys.modules.get(name) for name in ("homeassistant.helpers", "homeassistant.helpers.device_registry")}
        sys.modules["homeassistant.helpers"] = helpers
        sys.modules["homeassistant.helpers.device_registry"] = fake_dr
        previous_dr = getattr(helpers, "device_registry", None)
        helpers.device_registry = fake_dr
        try:
            def event(origin, device_id):
                return SimpleNamespace(origin=origin, data={"tag_id": "t", "device_id": device_id})

            self.assertTrue(manager._is_companion_app_scan(event("LOCAL", "phone"), "alice"))
            # REST/WebSocket/fire_event forgeries are fired with a remote origin.
            self.assertFalse(manager._is_companion_app_scan(event("REMOTE", "phone"), "alice"))
            # Another user cannot present a scan as someone else's phone.
            self.assertFalse(manager._is_companion_app_scan(event("LOCAL", "phone"), "mallory"))
            self.assertFalse(manager._is_companion_app_scan(event("LOCAL", "panel"), "alice"))
            self.assertFalse(manager._is_companion_app_scan(event("LOCAL", "unknown"), "alice"))
        finally:
            for name, module in saved.items():
                if module is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = module
            if previous_dr is None:
                if hasattr(helpers, "device_registry"):
                    delattr(helpers, "device_registry")
            else:
                helpers.device_registry = previous_dr

    def test_home_assistant_tag_ids_are_opaque_not_rfid_uids(self):
        manager = _session_manager()
        for tag_id in ("3f6c1b2a-9d4e-4f7a-8b21-5c0d9e8f7a61", "front_door_keyring", "04BEEF0012345678"):
            with self.subTest(tag_id=tag_id):
                material = manager._tag_material_candidate(
                    {"alias_format": "ha_tag_id", "value": tag_id})
                self.assertTrue(material["valid"])
                self.assertEqual("uid_only", material["mode"])
        uid = manager._tag_material_candidate({"alias_format": "ha_tag_id", "value": "04A1B2C3D4E5F6"})
        self.assertEqual(7, uid["uid_byte_length"])
        # Hardware RFID presentations keep strict ISO 14443 UID validation.
        rfid = manager._tag_material_candidate({"alias_format": "rfid_uid", "value": "not-a-uid"})
        self.assertFalse(rfid["valid"])
        self.assertEqual("invalid_rfid_uid", rfid["reason"])

    def test_rc522_uid_normalization_accepts_documented_uid_lengths(self):
        normalize = credential_manager_module.normalize_rc522_uid
        self.assertEqual("04A1B2C3", normalize("04:a1-b2 c3"))
        self.assertEqual("04112233445566", normalize("04-11-22-33-44-55-66"))
        self.assertEqual("04112233445566778899", normalize("04 11 22 33 44 55 66 77 88 99"))
        for malformed in ("", "04:11:22", "04:11:22:GG", "00112233445566778899AA"):
            self.assertEqual("", normalize(malformed))

    def test_pn532_uses_generic_uid_normalizer_and_updates_reader_capability(self):
        self.assertEqual(
            "04112233445566",
            credential_manager_module.normalize_nfc_uid("04:11:22:33:44:55:66"),
        )
        self.assertEqual(
            credential_manager_module.normalize_nfc_uid("04:11:22:33:44:55:66"),
            credential_manager_module.normalize_rc522_uid("04:11:22:33:44:55:66"),
        )

        async def scenario():
            hass = _Hass()
            storage = storage_module.AlarmStorage(hass)
            storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
            storage.get_esphome_manager().setdefault("devices", {})["panel_pn532"] = {
                "managed_id": "panel_pn532",
                "name": "Front door reader",
                "role": "credential_reader",
                "enabled": True,
            }

            async def _save(*_args, **_kwargs):
                return None

            storage.save = _save
            manager = credential_manager_module.CredentialManager(hass, storage)
            reader = await manager.async_ensure_esphome_reader(
                "panel_pn532",
                esphome_node_name="front-door-reader",
                credential_inputs={"pn532"},
                allow_create=True,
            )
            self.assertEqual(["pn532"], reader["capabilities"]["credential_inputs"])

            unchanged = await manager.async_ensure_esphome_reader("panel_pn532")
            self.assertEqual(["pn532"], unchanged["capabilities"]["credential_inputs"])

            updated = await manager.async_ensure_esphome_reader(
                "panel_pn532",
                credential_inputs={"rc522"},
            )
            self.assertEqual(["rc522"], updated["capabilities"]["credential_inputs"])
            self.assertEqual(reader["reader_id"], updated["reader_id"])

        asyncio.run(scenario())

    def test_noninteractive_sources_cannot_consume_session(self):
        async def scenario():
            manager = _session_manager()
            result = await manager.claim_credential_auth_session(
                "disarm", {"source": "mqtt", "credential_interactive": False}
            )
            self.assertEqual("absent", result["status"])
            self.assertIsNotNone(manager._credential_auth_session)

        asyncio.run(scenario())

    def test_allowed_action_is_claimed_once_atomically(self):
        async def scenario():
            manager = _session_manager()
            first, second = await asyncio.gather(
                manager.claim_credential_auth_session("disarm", {"credential_interactive": True, "control_surface_id": "panel_1"}),
                manager.claim_credential_auth_session("disarm", {"credential_interactive": True, "control_surface_id": "panel_1"}),
            )
            self.assertEqual(["absent", "accepted"], sorted([first["status"], second["status"]]))
            accepted = first if first["status"] == "accepted" else second
            self.assertEqual("user_1", accepted["user"]["id"])

        asyncio.run(scenario())

    def test_dedicated_reader_links_session_to_builtin_alarm_controls(self):
        async def scenario():
            manager = _session_manager()
            manager.storage.get_esphome_manager().setdefault("devices", {})["panel_1"] = {
                "managed_id": "panel_1",
                "role": "credential_reader",
                "enabled": True,
            }
            manager.storage.save = AsyncMock()
            manager._send_reader_feedback = AsyncMock(return_value=True)
            reader = manager.storage.find_credential_reader("reader_1")
            identity = manager.storage.get_credential_identity_by_id(
                manager._credential_auth_session["credential_id"]
            )
            alias = identity["aliases"][0]
            user = manager.storage.find_user_by_id("user_1")

            session = await manager.async_start_credential_auth_session(
                reader=reader,
                user=user,
                identity=identity,
                alias=alias,
                source_type="esphome",
                source_device_id="panel_1",
                sequence_id="scan_1",
                authorization_policy={"grant_scope": "linked_control_surface"},
            )

            self.assertTrue(
                {
                    "smart_alarm_card",
                    "home_assistant_alarm_control_panel",
                    "rubise_control_api",
                }.issubset(set(session["control_surface_ids"]))
            )
            claim = await manager.claim_credential_auth_session(
                "disarm",
                {
                    "credential_interactive": True,
                    "control_surface_id": "smart_alarm_card",
                },
            )
            self.assertEqual("accepted", claim["status"])

        asyncio.run(scenario())

    def test_selected_control_surfaces_do_not_gain_builtin_links(self):
        async def scenario():
            manager = _session_manager()
            manager.storage.get_esphome_manager().setdefault("devices", {})["panel_1"] = {
                "managed_id": "panel_1",
                "role": "credential_reader",
                "enabled": True,
            }
            manager.storage.save = AsyncMock()
            manager._send_reader_feedback = AsyncMock(return_value=True)
            reader = manager.storage.find_credential_reader("reader_1")
            identity = manager.storage.get_credential_identity_by_id(
                manager._credential_auth_session["credential_id"]
            )
            alias = identity["aliases"][0]
            user = manager.storage.find_user_by_id("user_1")

            session = await manager.async_start_credential_auth_session(
                reader=reader,
                user=user,
                identity=identity,
                alias=alias,
                source_type="esphome",
                source_device_id="panel_1",
                authorization_policy={
                    "grant_scope": "selected_control_surfaces",
                    "control_surface_ids": ["panel_front"],
                },
            )

            self.assertNotIn("smart_alarm_card", session["control_surface_ids"])
            claim = await manager.claim_credential_auth_session(
                "disarm",
                {
                    "credential_interactive": True,
                    "control_surface_id": "smart_alarm_card",
                },
            )
            self.assertEqual("denied", claim["status"])
            self.assertEqual("credential_control_surface_not_allowed", claim["reason"])

        asyncio.run(scenario())

    def test_source_reconciliation_does_not_revoke_an_unrelated_session(self):
        async def scenario():
            manager = _session_manager()
            self.assertFalse(await manager.async_invalidate_credential_auth_session_for_readers(
                {"another_reader"}, "source_removed"
            ))
            self.assertIsNotNone(manager._credential_auth_session)
            self.assertTrue(await manager.async_invalidate_credential_auth_session_for_readers(
                {"reader_1"}, "source_removed"
            ))
            self.assertIsNone(manager._credential_auth_session)

        asyncio.run(scenario())

    def test_common_reader_lifecycle_reconciliation_revokes_live_session(self):
        async def scenario():
            manager = _session_manager()
            reader = manager.storage.find_credential_reader("reader_1")
            reader.update({"enabled": False, "lifecycle_state": "disabled"})
            result = await manager.async_reconcile_resource_lifecycle()
            self.assertEqual(1, result["inactive_reader_count"])
            self.assertTrue(result["authorization_session_invalidated"])
            self.assertFalse(result["enrollment_cancelled"])
            self.assertIsNone(manager._credential_auth_session)

        asyncio.run(scenario())

    def test_credential_and_alias_changes_only_revoke_matching_session(self):
        async def scenario():
            manager = _session_manager()
            manager._credential_auth_session["alias_id"] = "alias_1"
            self.assertFalse(
                await manager.async_invalidate_credential_auth_session_for_credentials(
                    {"another_credential"}, "credential_changed"
                )
            )
            self.assertFalse(
                await manager.async_invalidate_credential_auth_session_for_aliases(
                    {"another_alias"}, "alias_changed"
                )
            )
            self.assertIsNotNone(manager._credential_auth_session)
            self.assertTrue(
                await manager.async_invalidate_credential_auth_session_for_aliases(
                    {"alias_1"}, "alias_changed"
                )
            )
            self.assertIsNone(manager._credential_auth_session)

        asyncio.run(scenario())

    def test_disallowed_action_consumes_and_denies_session(self):
        async def scenario():
            manager = _session_manager(allowed_actions=["arm_home"])
            denied = await manager.claim_credential_auth_session(
                "disarm", {"credential_interactive": True, "control_surface_id": "panel_1"}
            )
            self.assertEqual("denied", denied["status"])
            self.assertEqual("credential_action_not_allowed", denied["reason"])
            self.assertIsNone(manager._credential_auth_session)

        asyncio.run(scenario())


if __name__ == "__main__":
    unittest.main()
