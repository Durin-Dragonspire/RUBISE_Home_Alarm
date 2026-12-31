"""Enrolling tags and fingerprints must not break or delay existing ones."""

from __future__ import annotations

import ast
import asyncio
import copy
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

from tests.test_credential_identity_completion import (
    _WritableAlarmStorage,
    credential_manager_module,
    storage_module,
)

UID_A, UID_B, UID_C = "04AABBCC", "04DDEEFF", "04112233"


def _reader(reader_id, composite=False):
    return {
        "reader_id": reader_id, "name": reader_id, "enabled": True,
        "lifecycle_state": "active", "enrollment_enabled": True,
        "source_type": "esphome",
        "source_binding": {"device_id": f"dev_{reader_id}", "normalization": "upper_hex"},
        "capabilities": {
            "accepted_formats": ["rfid_uid"], "normalization": "upper_hex",
            "composite_tag_verification": composite,
        },
        "scan_cooldown_seconds": 0, "security_capability": "authentication",
        "trust_level": "trusted",
    }


class _Bus:
    def __init__(self):
        self.events = []

    def async_fire(self, event, payload=None):
        self.events.append((event, payload))


class CredentialEnrollmentReviewFixTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = storage = _WritableAlarmStorage(None)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.data["users"] = [
            {"id": user, "name": user, "role": "admin", "enabled": True,
             "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": []}
            for user in ("ann", "bob")
        ]
        storage.save = AsyncMock(return_value=True)
        storage.log_credential_audit = AsyncMock()
        self.bus = _Bus()
        hass = SimpleNamespace(bus=self.bus, data={"home_alarm": {}}, async_create_task=asyncio.ensure_future)
        self.manager = manager = credential_manager_module.CredentialManager(hass, storage)
        manager._log_credential_audit_best_effort = AsyncMock()
        manager._call_panel_service = AsyncMock(return_value=True)
        manager._send_reader_feedback = AsyncMock()
        manager.async_invalidate_credential_auth_session = AsyncMock()
        manager.schedule_pending_fingerprint_slots = lambda *_args: None
        self.seen = []

        async def authorize(_presentation, **kwargs):
            self.seen.append(kwargs["user"]["id"])
            return True

        async def audit(**kwargs):
            self.seen.append(kwargs["reason"])

        manager._async_authorize_recognized_credential = authorize
        manager._audit_identity_scan = audit
        for reader in (_reader("wall"), _reader("door"), _reader("pn532", True)):
            storage.upsert_credential_reader(reader)
        self.count = 0

    async def asyncTearDown(self):
        tasks = self.manager._cancel_timeout_tasks()
        await asyncio.gather(*(tasks or ()), return_exceptions=True)

    def _scan(self, reader_id, uid, ndef=None):
        self.count += 1
        presentation = {
            "reader": self.storage.find_credential_reader(reader_id), "reader_id": reader_id,
            "source_type": "esphome", "alias_kind": "hardware_uid", "alias_format": "rfid_uid",
            "normalization": "upper_hex", "value": uid, "event_id": f"event-{self.count}",
            "scan_nonce": f"nonce-{self.count}", "source": "esphome_rfid",
            "source_device_id": f"dev_{reader_id}", "allow_legacy_fallback": True,
            "reader_channel": "rc522", "scan_contract_version": 1,
        }
        if ndef:
            presentation.update(
                reader_channel="pn532", scan_contract_version=2, ndef_status="read",
                ndef_hex=ndef, ndef_record_count=1, tag_technology="ntag",
            )
        return presentation

    async def _present(self, reader_id, uid, ndef=None):
        self.seen.clear()
        await self.manager.async_process_credential_presentation(self._scan(reader_id, uid, ndef))
        return list(self.seen)

    async def _start(self, user, reader_id, credential_id=None):
        return await self.manager.async_start_tag_enrollment(
            user_id=user, initiated_by="Admin", credential_id=credential_id,
            expected_reader_id=reader_id, expected_source_type="esphome",
            expected_alias_kind="hardware_uid", expected_alias_format="rfid_uid",
            expected_normalization="upper_hex",
        )

    async def _enroll(self, user, reader_id, uid, credential_id=None, ndef=None):
        await self._start(user, reader_id, credential_id)
        for _ in range(2):
            self.manager._enrollment_scan_debounce.clear()
            await self.manager.async_handle_enrollment_scan(self._scan(reader_id, uid, ndef))
        return dict(self.storage.get_credential_runtime())

    async def test_a_scan_that_could_never_work_later_is_not_registered(self):
        # An MQTT reader set to plain text takes the whole JSON message for the number.
        runtime = await self._enroll("ann", "wall", '{"tag_id": "04A1B2C3"}')
        self.assertEqual("credential_value_missing", runtime["last_error"])
        self.assertIsNone(runtime.get("first_scan_hash"))
        self.assertEqual([], self.storage.credential_identity_public_payload()["identities"])
        # The right message still works, without starting again.
        for _ in range(2):
            self.manager._enrollment_scan_debounce.clear()
            await self.manager.async_handle_enrollment_scan(self._scan("wall", "04A1B2C3"))
        self.assertEqual(["ann"], await self._present("wall", "04A1B2C3"))

    # --- one content check per tag ------------------------------------------

    async def test_linking_tags_keeps_every_tag_working_and_protected(self):
        first = await self._enroll("ann", "pn532", UID_A, ndef="d1010155")
        credential_id = first["credential_id"]
        await self._enroll("ann", "pn532", UID_B, credential_id, "d1010166")
        self.assertEqual(["ann"], await self._present("pn532", UID_A, "d1010155"))
        self.assertEqual(["ann"], await self._present("pn532", UID_B, "d1010166"))
        public = self.storage.credential_identity_public_payload()["identities"][0]
        self.assertEqual("uid_ndef_composite", public["tag_material_binding"]["mode"])

        await self._enroll("ann", "wall", UID_C, credential_id)
        self.assertEqual(["ann"], await self._present("wall", UID_C))
        # The protected tags still need their content.
        self.assertEqual(["tag_content_changed"], await self._present("pn532", UID_A, "d1010177"))
        self.assertEqual(["reader_cannot_verify_composite"], await self._present("wall", UID_B))
        public = self.storage.credential_identity_public_payload()["identities"][0]
        self.assertEqual("uid_only", public["tag_material_binding"]["mode"])
        self.assertEqual(
            ["uid_ndef_composite", "uid_ndef_composite", "uid_only"],
            [alias["tag_material_mode"] for alias in public["aliases"]],
        )
        self.assertNotIn("tag_material_binding", public["aliases"][0])

    async def test_plain_reader_cannot_switch_off_the_check_of_a_protected_tag(self):
        first = await self._enroll("ann", "pn532", UID_A, ndef="d1010155")
        again = await self._enroll("ann", "wall", UID_A, first["credential_id"])
        self.assertEqual("credential_already_assigned_same_user", again["last_error"])
        self.assertEqual(["reader_cannot_verify_composite"], await self._present("wall", UID_A))

    async def test_check_saved_before_tags_had_their_own_still_applies(self):
        first = await self._enroll("ann", "pn532", UID_A, ndef="d1010155")
        credential_id = first["credential_id"]
        identity = self.storage.get_credential_identity_by_id(credential_id)
        identity["tag_material_binding"] = identity["aliases"][0].pop("tag_material_binding")
        self.assertEqual(["ann"], await self._present("pn532", UID_A, "d1010155"))
        self.assertEqual(["tag_content_changed"], await self._present("pn532", UID_A, "d1010177"))
        # An older second tag was locked out by it; registering it again helps.
        value_hash = self.storage.credential_value_hash("hardware_uid", "rfid_uid", UID_B, "upper_hex")
        self.storage.add_credential_alias_hash(
            credential_id, kind="hardware_uid", value_format="rfid_uid",
            value_hash=value_hash, masked_value="x", normalization="upper_hex",
        ).pop("tag_material_binding")
        self.assertEqual(["reader_cannot_verify_composite"], await self._present("wall", UID_B))
        await self._enroll("ann", "wall", UID_B, credential_id)
        self.assertEqual(["ann"], await self._present("wall", UID_B))
        self.assertEqual(["tag_content_changed"], await self._present("pn532", UID_A, "d1010177"))

    async def test_registering_a_revoked_tag_again_makes_it_work(self):
        first = await self._enroll("ann", "wall", UID_A)
        self.storage.revoke_credential_alias(first["alias_id"])
        self.assertEqual([], await self._present("wall", UID_A))
        again = await self._enroll("ann", "wall", UID_A, first["credential_id"])
        self.assertEqual("completed", again["state"])
        self.assertEqual(["ann"], await self._present("wall", UID_A))

    # --- scans at other readers ---------------------------------------------

    async def test_known_tag_works_at_another_reader_during_an_enrollment(self):
        await self._enroll("bob", "door", UID_A)
        await self._start("ann", "wall")
        self.assertEqual(["bob"], await self._present("door", UID_A))
        self.assertIsNone(self.storage.get_credential_runtime()["last_error"])
        # An unknown tag there is most likely the new one on the wrong reader.
        self.assertEqual([], await self._present("door", UID_B))
        self.assertEqual("wrong_reader", self.storage.get_credential_runtime()["last_error"])
        # The panel names that reader, so a phone's owner knows what to choose.
        public = self.storage.credential_enrollment_public_payload()
        door = self.storage.find_credential_reader("door")
        self.assertEqual({"name": door["name"], "enabled": True}, public["last_error_reader"])
        # The panel reads this copy; a field left out here never reaches the wizard.
        source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8")
        function = next(
            node for node in ast.parse(source).body
            if isinstance(node, ast.FunctionDef) and node.name == "_sanitize_credential_runtime"
        )
        namespace = {"copy": copy}
        exec(compile("from __future__ import annotations\n" + ast.unparse(function), "api.py", "exec"), namespace)
        panel = namespace["_sanitize_credential_runtime"](self.storage.get_credential_runtime())
        for field in ("last_error_reader", "uid_read", "ndef_read", "ha_tag_uuid_present", "tag_material_mode"):
            self.assertEqual(public[field], panel[field], field)

    async def test_scan_does_not_wait_for_a_fingerprint_enrollment(self):
        await self._enroll("bob", "door", UID_A)
        async with asyncio.timeout(5):
            holding = asyncio.Event()
            release = asyncio.Event()

            async def hold():
                async with self.manager._enrollment_mutation_lock:
                    holding.set()
                    await release.wait()

            holder = asyncio.create_task(hold())
            await holding.wait()
            self.assertEqual(["bob"], await self._present("door", UID_A))
            release.set()
            await holder

    async def test_same_tag_on_a_tablet_and_a_reader_has_one_owner(self):
        identity = self.storage.add_credential_identity("bob", credential_type="tag")
        self.storage.add_credential_alias(
            identity["credential_id"], kind="hardware_uid", value_format="nfc_uid",
            value=UID_A, normalization="upper_hex",
        )
        self.assertEqual(
            "credential_already_assigned_other_user",
            (await self._enroll("ann", "wall", UID_A))["last_error"],
        )
        self.assertEqual("completed", (await self._enroll("bob", "wall", UID_A))["state"])

    # --- fingerprints -------------------------------------------------------

    def _fingerprint(self, **values):
        runtime = self.storage.get_credential_runtime()
        expires = credential_manager_module.utcnow() + credential_manager_module.timedelta(seconds=100)
        runtime.update({
            "active": True, "enrollment_token": "token", "enrollment_id": "token",
            "type": "fingerprint", "managed_device_id": "fp", "owner_incarnation_id": "owner",
            "num_scans": 2, "expires_at": expires.isoformat(),
            "fingerprint_component_version": "2.10.0", **values,
        })

    async def test_rejected_fingerprint_ends_the_enrollment(self):
        self.manager._async_adopt_managed_fingerprint_inventory_change = AsyncMock(
            side_effect=ValueError("fingerprint_inventory_mismatch")
        )
        self._fingerprint(state="finalizing", finger_id=3, user_id="ann")
        await self.manager._handle_fingerprint_enrollment_done(
            {"managed_id": "fp"}, {"finger_id": 3, "enrollment_id": "token"}
        )
        runtime = self.storage.get_credential_runtime()
        self.assertEqual((False, "failed"), (runtime["active"], runtime["state"]))
        event, payload = self.bus.events[-1]
        self.assertEqual("home_alarm_credential_enrollment_failed", event)
        self.assertEqual("fingerprint_inventory_mismatch", payload["reason"])
        self.assertTrue((await self._start("ann", "wall"))["active"])

    async def test_adopting_a_finger_that_has_an_owner_says_so(self):
        self.manager.async_ensure_esphome_reader = AsyncMock(return_value={"reader_id": "fp"})
        self.manager._allow_credential_scan = lambda *_args: True
        self.manager._fingerprint_slot_owner = lambda *_args: ({"id": "bob"}, {"id": "finger"})
        self._fingerprint(
            state="waiting_for_adopt_match", template_policy="adopt", finger_id=None, user_id=""
        )
        await self.manager._handle_fingerprint_auth({"managed_id": "fp"}, {"finger_id": 3})
        snapshot = self.manager.fingerprint_enrollment_snapshot("token")
        self.assertEqual(
            (False, "failed", "fingerprint_slot_owned"),
            (snapshot["active"], snapshot["state"], snapshot["last_error"]),
        )
        self.assertEqual(3, self.bus.events[-1][1]["finger_id"])


if __name__ == "__main__":
    unittest.main()
