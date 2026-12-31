"""Reader rules through real credential, storage and alarm code."""
from __future__ import annotations

import copy
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_companion_action_authorization as companion
from tests import test_fingerprint_module_protection as fingerprint_tests
from tests.test_credential_identity_completion import credential_manager_module as module
from tests.test_sos_refinement import storage_module

PANEL = "panel_1"
UID = "04A1B2C3"
DURESS_PIN = "4444"
# Hashing is slow on purpose; do it once per PIN.
HASHES = {pin: storage_module.hash_pin(pin) for pin in ("7890", "0012", DURESS_PIN)}


class ReaderPolicyTests(unittest.IsolatedAsyncioTestCase):
    def build(self, *, policy=None, state="armed_home", **reader):
        fixture = companion.CompanionActionAuthorizationTests().fixture()
        self.storage, self.alarm = fixture.storage, fixture.alarm
        self.hass = self.alarm.hass
        self.storage.data["users"] = [
            {"id": "ana", "name": "Ana", "role": "user", "enabled": True,
             "pin_hash": HASHES["7890"], "rfid_tags": [], "fingerprints": []},
            {"id": "bob", "name": "Bob", "role": "user", "enabled": True,
             "pin_hash": HASHES["0012"], "rfid_tags": [], "fingerprints": []},
        ]
        self.storage.data["modes"] = {"armed_home": {"enabled": True, "exit_delay": 0}}
        self.storage.get_sos_config().update(
            enabled=True, duress_pin_enabled=True, sos_pin_enabled=False,
            duress_pin_hash=HASHES[DURESS_PIN],
        )
        self.alarm._state = self.storage.data["state"] = state
        self.alarm._trigger_sos = AsyncMock(return_value=True)
        self.storage.get_esphome_manager().setdefault("devices", {})[PANEL] = {
            "managed_id": PANEL, "role": "alarm_panel", "enabled": True,
            "esphome_node_name": "panel", "owner_incarnation_id": "owner_1", "name": "Panel",
        }
        self.storage.upsert_credential_reader({
            "reader_id": "reader_1", "name": "Hall", "enabled": True, "lifecycle_state": "active",
            "source_type": "esphome", "owner_incarnation_id": "owner_1",
            "source_binding": {"device_id": PANEL, "normalization": "upper_hex"},
            "capabilities": {
                "accepted_formats": ["rfid_uid", "fingerprint_template"],
                "credential_inputs": ["rc522", "fingerprint"],
            },
            "security_capability": "authentication",
            "allowed_user_roles": ["admin", "user"],
            "allowed_credential_kinds": ["tag_identity", "fingerprint"],
            "scan_cooldown_seconds": 0,
            "fingerprint_module_protection": {
                "enabled": False, "desired_method": "unprotected_native",
                "security_method": "unprotected_native", "state": "unprotected",
            },
            **reader,
            "authorization_policy": {
                "behavior": "authorize_next_action", "trust_level": "trusted_authentication",
                **(policy or {}),
            },
        })
        manager = module.CredentialManager(self.hass, self.storage)
        manager._call_panel_service = AsyncMock(return_value=True)
        self.manager = manager
        self.hass.data["home_alarm"]["credential_manager"] = manager
        self.addAsyncCleanup(self.end_session, manager)
        tag = self.storage.add_credential_identity("ana", credential_type="tag")
        self.storage.add_credential_alias(
            tag["credential_id"], kind="hardware_uid", value_format="rfid_uid",
            value=UID, normalization="upper_hex", source="test",
        )
        self.storage.add_fingerprint_credential(
            self.storage.find_user_by_id("ana"), PANEL, 3, label="Index", owner_incarnation_id="owner_1",
        )

    async def end_session(self, manager):
        manager._clear_credential_auth_session("test_done")

    def identities(self):
        return self.storage.get_credential_identity_registry()["identities"]

    async def scan(self, kind, *, action=None, scan_id="scan_1"):
        payload = {"event_id": scan_id}
        if action:
            payload.update(requested_action=action, pending_action_id="pending_" + scan_id)
        payload.update(
            {"intent": "rfid_tag", "tag_uid": UID, "reader_type": "rc522"}
            if kind == "tag"
            else {"intent": "fingerprint_matched", "finger_id": 3, "confidence": 120}
        )
        await self.manager._handle_keypad_intent(SimpleNamespace(
            context=None,
            data={"managed_id": PANEL, "esphome_node_name": "panel", "payload": payload},
        ))

    async def command(self, action="disarm", code=None):
        return await self.alarm.async_execute_card_command(
            action, code=code, source="esphome_alarm_panel", request_id="request",
            source_context={
                "source": "esphome_alarm_panel", "credential_interactive": True,
                "managed_device_id": PANEL,
            },
        )

    def keypad_results(self):
        return [
            (call.args[2]["result"], call.args[2]["reason"])
            for call in self.manager._call_panel_service.await_args_list
            if call.args[1] == "command_result"
        ]

    async def test_a_scan_that_needs_a_pin_authorizes_nothing_alone(self):
        for kind in ("tag", "fingerprint"):
            for action in (None, "disarm"):
                with self.subTest(kind=kind, action=action):
                    self.build(policy={"additional_verification": "credential_then_pin"})
                    await self.scan(kind, action=action)
                    self.assertEqual("armed_home", self.alarm._state)
                    self.assertIsNone(self.manager.credential_auth_session_public_payload())
                    self.assertEqual("number", self.alarm.code_format)
                    self.assertEqual(
                        [("pin_required", "credential_then_pin")] if action else [],
                        self.keypad_results(),
                    )
                    result = await self.command()
                    self.assertFalse(result["accepted"])
                    self.assertEqual("missing_code", result["reason"])
                    self.assertEqual("armed_home", self.alarm._state)
                    # The scan is still waiting: the right PIN completes it.
                    result = await self.command(code="7890")
                    self.assertTrue(result["accepted"], result)
                    self.assertEqual("disarmed", self.alarm._state)
                    self.assertIsNone(self.manager._credential_auth_session)

    async def test_direct_action_waits_for_the_pin_too(self):
        for kind in ("tag", "fingerprint"):
            with self.subTest(kind=kind):
                self.build(
                    policy={
                        "behavior": "direct_action", "trust_level": "trusted_direct_action",
                        "additional_verification": "credential_then_pin",
                    },
                    security_capability="direct_action", direct_action="disarm",
                )
                await self.scan(kind)
                self.assertEqual("armed_home", self.alarm._state)
                self.assertTrue((await self.command(code="7890"))["accepted"])

    async def test_the_pin_must_belong_to_the_person_who_scanned(self):
        self.build(policy={"additional_verification": "credential_then_pin"})
        await self.scan("tag")
        wrong = await self.command(code="1234")
        self.assertEqual("invalid_code", wrong["reason"])
        self.assertIsNotNone(self.manager._credential_auth_session)
        other = await self.command(code="0012")
        self.assertEqual("credential_pin_mismatch", other["reason"])
        self.assertEqual("armed_home", self.alarm._state)
        # The refused scan is used up, so Bob's PIN works as usual again.
        self.assertTrue((await self.command(code="0012"))["accepted"])

    async def test_a_duress_pin_gets_through_after_a_scan(self):
        self.build(policy={"additional_verification": "credential_then_pin"})
        await self.scan("tag")
        await self.command(code=DURESS_PIN)
        self.alarm._trigger_sos.assert_awaited_once()

    async def test_credential_only_still_needs_no_pin(self):
        for kind in ("tag", "fingerprint"):
            with self.subTest(kind=kind):
                self.build()
                await self.scan(kind)
                self.assertTrue((await self.command())["accepted"])
                self.assertEqual("disarmed", self.alarm._state)

    async def test_fingerprints_follow_the_same_reader_rules_as_tags(self):
        elsewhere = {"reader_access_mode": "selected", "allowed_reader_ids": ["reader_2"]}
        cases = (
            ("identify only", {"policy": {"behavior": "identify_only"}}, None),
            ("another reader selected", {}, elsewhere),
            ("admins only", {"allowed_user_roles": ["admin"]}, None),
            ("disabled", {"enabled": False, "lifecycle_state": "disabled"}, None),
            ("untrusted", {"policy": {"trust_level": "untrusted"}, "security_capability": "untrusted"}, None),
        )
        for name, options, identity in cases:
            for kind in ("tag", "fingerprint"):
                for action in (None, "disarm"):
                    with self.subTest(rule=name, kind=kind, action=action):
                        self.build(**copy.deepcopy(options))
                        for row in self.identities():
                            row.update(identity or {})
                        await self.scan(kind, action=action)
                        self.assertIsNone(self.manager._credential_auth_session)
                        self.assertEqual("armed_home", self.alarm._state)
                        self.assertFalse((await self.command())["accepted"])

    async def test_an_older_tag_follows_the_rules_on_a_reader_with_another_format(self):
        raw = {"source_binding": {"device_id": PANEL, "normalization": "raw"}}
        self.build(**raw)
        await self.scan("tag", action="disarm")
        self.assertEqual("disarmed", self.alarm._state)
        self.build(allowed_user_roles=["admin"], **raw)
        await self.scan("tag", action="disarm")
        self.assertEqual("armed_home", self.alarm._state)
        self.build(policy={"additional_verification": "credential_then_pin"}, **raw)
        await self.scan("tag")
        self.assertFalse((await self.command())["accepted"])

    async def test_action_first_scan_runs_once_and_records_last_use(self):
        for kind in ("tag", "fingerprint"):
            with self.subTest(kind=kind):
                self.build()
                await self.scan(kind, action="disarm")
                self.assertEqual("disarmed", self.alarm._state)
                wanted = "fingerprint" if kind == "fingerprint" else "tag"
                used = [r["credential_type"] for r in self.identities() if r.get("last_used_at")]
                self.assertEqual([wanted], used)
                self.assertEqual([], self.storage._active_credential_pending_actions())

    async def test_protected_module_accepts_an_action_chosen_before_the_scan(self):
        self.build()
        protection = {
            "enabled": True, "security_method": "enhanced_protected", "state": "protected_verified",
            "module_binding_id": "module_1", "generation": 2, "secret_ref": "ref",
            "expected_inventory": {"occupied_slots": [3], "digest": "digest", "capacity": 200},
        }
        for row in self.identities():
            for binding in row.get("bindings") or []:
                binding.update(module_binding_id="module_1", module_generation=2)
        real_reader = self.manager.async_ensure_esphome_reader

        async def protected_reader(*args, **kwargs):
            reader = await real_reader(*args, **kwargs)
            return {**reader, "fingerprint_module_protection": protection}

        async def verify(_device, _operation, payload):
            return {"generation": 2, "scan_nonce": payload["scan_nonce"]}

        self.manager.async_ensure_esphome_reader = protected_reader
        self.manager._fingerprint_vault = SimpleNamespace(
            async_get=AsyncMock(return_value=SimpleNamespace(password=1, address=2))
        )
        self.manager._fingerprint_hardware_operation_locked = verify
        self.manager._fingerprint_inventory_from_result = lambda _result: {"digest": "digest"}
        self.storage.fingerprint_module_protection_for_device = lambda *_a, **_k: (
            self.storage.find_credential_reader("reader_1"), protection
        )
        enhanced = lambda method: method == "enhanced_protected"  # noqa: E731
        with (
            patch.object(module, "uses_enhanced_fingerprint_component", enhanced),
            patch.dict(
                type(self.storage).find_credential_identity_by_fingerprint_binding.__globals__,
                {"uses_enhanced_fingerprint_component": enhanced},
            ),
        ):
            await self.scan("fingerprint", action="disarm")
        self.assertEqual([("accepted", "")], self.keypad_results())
        self.assertEqual("disarmed", self.alarm._state)

    async def test_state_aware_reader_cancels_arming_during_the_exit_delay(self):
        for state, action in (
            ("disarmed", "arm_home"), ("arming_home", "disarm"), ("arming_away", "disarm"),
            ("armed_home", "disarm"), ("pending", "disarm"), ("triggered", "disarm"),
        ):
            with self.subTest(state=state):
                self.build(state=state)
                self.assertEqual(action, self.manager._resolve_direct_credential_action(
                    {"direct_action_type": "state_aware", "state_aware_arm_action": "arm_home"}
                ))


class ReaderSettingsTests(unittest.TestCase):
    def setUp(self):
        self.storage = storage_module.AlarmStorage(None)
        self.storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        self.reader = copy.deepcopy(self.storage.upsert_credential_reader({
            "reader_id": "gate", "source_type": "mqtt", "security_capability": "authentication",
            "authorization_policy": {
                "behavior": "authorize_next_action", "trust_level": "trusted_authentication",
            },
        }))

    def save(self, **patch_values):
        return self.storage.upsert_credential_reader({**copy.deepcopy(self.reader), **patch_values})

    def test_settings_from_the_mqtt_page_reach_the_enforced_policy(self):
        saved = self.save(authentication_policy="tag_then_pin")
        self.assertEqual("tag_then_pin", saved["authorization_policy"]["authentication_policy"])
        self.reader = copy.deepcopy(saved)
        saved = self.save(operation_mode="identity_only")
        self.assertEqual("identify_only", saved["authorization_policy"]["behavior"])
        self.assertEqual("tag_then_pin", saved["authentication_policy"])
        self.reader = copy.deepcopy(saved)
        saved = self.save(authentication_policy="tag_only")
        self.assertEqual("credential_only", saved["authorization_policy"]["additional_verification"])

    def test_the_mode_shown_follows_a_change_made_on_the_credentials_page(self):
        saved = self.save(authorization_policy={
            **self.reader["authorization_policy"], "behavior": "identify_only",
        })
        self.assertEqual("identity_only", saved["operation_mode"])

    def stored_reader(self, **values):
        """Load a reader row as an older version wrote it."""
        self.storage.find_credential_reader("gate").update(values)
        self.storage._ensure_credential_schema()
        return copy.deepcopy(self.storage.find_credential_reader("gate"))

    def test_a_mode_an_older_version_ignored_is_kept_for_review(self):
        self.reader = self.stored_reader(operation_mode="identity_only")
        self.assertEqual("authorize_next_action", self.reader["authorization_policy"]["behavior"])
        self.assertEqual("authenticate_pending_action", self.reader["operation_mode"])
        self.assertEqual("identity_only", self.reader["unapplied_operation_mode"])
        # It survives reloads and unrelated edits, and the page receives it.
        self.storage._ensure_credential_schema()
        self.reader = copy.deepcopy(self.save(name="Gate 2"))
        public = next(
            row for row in self.storage.credential_identity_public_payload()["readers"]
            if row["reader_id"] == "gate"
        )
        self.assertEqual("identity_only", public["unapplied_operation_mode"])

        kept = self.save(unapplied_operation_mode=None)
        self.assertEqual("authorize_next_action", kept["authorization_policy"]["behavior"])
        self.assertIsNone(kept["unapplied_operation_mode"])
        self.storage._ensure_credential_schema()
        self.assertIsNone(self.storage.find_credential_reader("gate")["unapplied_operation_mode"])

    def test_choosing_any_mode_settles_the_review(self):
        for mode in ("identity_only", "direct_action"):
            with self.subTest(mode=mode):
                self.setUp()
                self.reader = self.stored_reader(operation_mode="identity_only")
                saved = self.save(operation_mode=mode)
                self.assertEqual(mode, saved["operation_mode"])
                self.assertIsNone(saved["unapplied_operation_mode"])

    def test_only_a_real_mqtt_choice_is_reviewed(self):
        policy = {**self.reader["authorization_policy"], "behavior": "identify_only"}
        row = self.stored_reader(
            authorization_policy=policy, operation_mode="authenticate_pending_action",
        )
        self.assertIsNone(row["unapplied_operation_mode"])
        self.setUp()
        row = self.stored_reader(source_type="home_assistant_tag", operation_mode="identity_only")
        self.assertIsNone(row["unapplied_operation_mode"])


class FingerprintAdoptionTests(unittest.IsolatedAsyncioTestCase):
    async def test_assigning_an_existing_fingerprint_completes_on_every_firmware(self):
        cls = next(
            value for value in vars(fingerprint_tests).values()
            if isinstance(value, type) and hasattr(value, "_enrollment_manager")
        )
        helper = cls("test_completed_capture_commits_the_verified_slot_binding")
        for version in ("2.9.0", "2.10.0", "4.0.0"):
            with self.subTest(version=version):
                manager, storage, _calls = helper._enrollment_manager(
                    occupied=[1, 2], unbound=[2], component_version=version,
                )
                manager._async_adopt_managed_fingerprint_inventory_change = AsyncMock()
                try:
                    await manager.async_start_enrollment(
                        credential_type="fingerprint", user_id=None, managed_device_id="managed-1",
                        initiated_by="Admin", reader_id="reader-1", owner_incarnation_id="owner-1",
                        template_policy="adopt",
                    )
                    runtime = storage.get_credential_runtime()
                    runtime.update(finger_id=2, matched_slot=2, state="waiting_for_adopt_assignment")
                    done = await manager.async_complete_fingerprint_adoption(
                        user_id="user-1", initiated_by="Admin",
                        expected_enrollment_token=runtime["enrollment_token"],
                    )
                    self.assertEqual("completed", done["state"])
                    self.assertEqual(2, storage.added[0]["finger_id"])
                finally:
                    await helper._retire_enrollment_task(manager)


if __name__ == "__main__":
    unittest.main()
