"""Fingerprint slots, module passwords and reader removal against a simulated Grow module."""
from __future__ import annotations

import asyncio
import contextlib
import copy
import hmac
import importlib
import logging
import sys
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_credential_reader_policy as reader_policy
from tests.rf_backup_test_support import Request, definitions

module = reader_policy.module
storage_module = reader_policy.storage_module
PANEL = reader_policy.PANEL
READER = {"reader_id": "reader_1", "owner_incarnation_id": "owner_1"}
FACTORY = (0, 0xFFFFFFFF)
vault_module = sys.modules[module.FingerprintModuleVault.__module__]


class SimulatedModule:
    """A Grow sensor with its reader firmware, behind the ESPHome manager API."""

    def __init__(self, method):
        self.method = method
        self.password, self.address = FACTORY
        self.slots = set()
        self.sequence = 1
        self.offline = False
        self.unanswered = set()
        self.calls = []
        self.credential_manager = None

    @property
    def locked(self):
        return (self.password, self.address) != FACTORY

    def fingerprint_runtime_contract(self, _device, owner_incarnation_id=None):
        enhanced = self.method.startswith("enhanced")
        online = not self.offline
        return {
            "online": online, "fresh_manifest": online, "ready": online,
            "firmware_ready": True, "reason": None,
            "manifest": {
                "security_method": self.method,
                "native_stage": 2 if self.method == "native_two_flash" else 1,
                "operations": ["enroll", "delete"] + (
                    ["inventory", "module_control", "runtime_verify"] if enhanced else []
                ),
                "boot_session": "boot", "sequence": self.sequence, "valid": True,
                "inventory_capability": "full" if enhanced else "count_only",
                "component_version": "4.0.0" if enhanced else "esphome-native",
                "protocol_version": 2,
            },
        }

    async def async_refresh_fingerprint_runtime(self, device, owner_incarnation_id=None):
        self.sequence += 1
        return self.fingerprint_runtime_contract(device)

    async def async_ensure_managed_incoming_service(self, *_args):
        return True

    def managed_device_service_available(self, *_args):
        return True

    def authenticates(self, password, address):
        return password == self.password and address in (self.address, FACTORY[1])

    async def async_call_managed_device_service(self, device, service, data):
        operation = data.get("operation")
        self.calls.append((service, operation or data.get("finger_id")))
        if self.offline:
            return False
        if service == "fingerprint_delete":
            self.slots.discard(int(data["finger_id"]))
        elif service == "fingerprint_delete_all":
            self.slots.clear()
        if service != "fingerprint_module_control" or operation in self.unanswered:
            return True
        password, address = int(data["password"], 16), int(data["module_address"], 16)
        state = "error"
        if operation == "verify_inventory":
            if self.authenticates(password, address):
                state = "protected_ready"
        elif operation == "reset_security":
            if self.authenticates(password, address):
                self.password, self.address = FACTORY
                state = "factory_default_ready"
        else:
            stage = data.get("stage") or "secret_staged"
            if stage == "secret_staged":
                if self.authenticates(*FACTORY):
                    state = "factory_authenticated"
                elif self.authenticates(password, address):
                    state = "persisted_pair_authenticated"
            elif stage in {"factory_authenticated", "persisted_pair_authenticated",
                           "password_write_pending"}:
                self.password, state = password, "password_written"
            elif stage in {"password_verified", "address_write_pending"}:
                self.address, state = address, "address_written"
            else:
                state = {
                    "password_written": "password_verified",
                    "address_written": "final_pair_verified",
                    "final_pair_verified": "inventory_verified",
                }.get(stage, "protected_ready")
        result = {
            "managed_device_id": device, "owner_incarnation_id": "owner_1",
            "operation_id": data["operation_id"],
            "result": "error" if state == "error" else "ok",
            "reason": "wrong_password" if state == "error" else "ok",
            "security_state": state, "generation": data.get("generation", ""),
            "boot_session": "boot", "manifest_sequence": str(self.sequence),
            "occupied_slots": ",".join(map(str, sorted(self.slots))),
            "module_address": f"{self.address:08x}", "capacity": "200",
            "security_level": "3", "protocol_version": "2",
            "component_protocol_version": "2", "firmware_protocol_version": "2",
        }
        asyncio.get_running_loop().call_soon(lambda: asyncio.ensure_future(
            self.credential_manager.async_handle_fingerprint_module_result(result)
        ))
        return True


class FingerprintModuleRecoveryTests(unittest.IsolatedAsyncioTestCase):
    build = reader_policy.ReaderPolicyTests.build
    end_session = reader_policy.ReaderPolicyTests.end_session
    identities = reader_policy.ReaderPolicyTests.identities

    def setUp(self):
        # Retries must not slow the tests down.
        self.enterContext(patch.object(
            module, "FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS", (0, 0, 0)))
        self.enterContext(patch.dict(
            module.CredentialManager._fingerprint_read_operation_with_retry.__kwdefaults__,
            {"backoff_seconds": (0, 0, 0)}))
        logging.disable(logging.CRITICAL)
        self.addCleanup(logging.disable, logging.NOTSET)

    async def asyncTearDown(self):
        tasks = [t for t in asyncio.all_tasks() if t is not asyncio.current_task()]
        for task in tasks:
            task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)

    @contextlib.contextmanager
    def unanswered(self, *operations):
        """The module gets these commands, but its answers never arrive."""
        self.hw.unanswered = set(operations)
        with patch.object(module, "FINGERPRINT_MODULE_OPERATION_TIMEOUT_SECONDS", 0.1):
            yield
        self.hw.unanswered = set()

    async def reader(self, method="enhanced_github", *, provision=True):
        enhanced = method.startswith("enhanced")
        self.build(fingerprint_module_protection={
            "enabled": method != "unprotected_native", "desired_method": method,
            "security_method": method,
            "native_stage": 2 if method == "native_two_flash" else 1,
        })
        self.storage.find_user_by_id("ana")["fingerprints"].clear()
        registry = self.storage.get_credential_identity_registry()
        registry["identities"][:] = [
            row for row in registry["identities"] if row["credential_type"] != "fingerprint"]
        self.storage.save = AsyncMock()
        self.storage.get_esphome_manager()["devices"][PANEL]["capabilities"] = {
            "credential_inputs": ["fingerprint"]}
        self.hw = SimulatedModule(method)
        self.hass.data["home_alarm"]["esphome_manager"] = self.hw
        await self.restart()
        if enhanced and provision:
            await self.manager.async_provision_fingerprint_module(PANEL)

    async def restart(self):
        self.manager._cancel_timeout_tasks()
        self.manager = module.CredentialManager(self.hass, self.storage)
        self.manager._log_credential_audit_best_effort = AsyncMock()
        self.hw.credential_manager = self.manager
        self.hass.data["home_alarm"]["credential_manager"] = self.manager
        await self.manager._fingerprint_vault.async_load()

    def protection(self):
        return self.storage.fingerprint_module_protection_for_device(PANEL)[1]

    async def start(self, user, **kwargs):
        result = await self.manager.async_start_enrollment(
            credential_type="fingerprint", user_id=user, managed_device_id=PANEL,
            initiated_by="test", **READER, **kwargs)
        return result["finger_id"]

    async def finish(self, slot):
        self.hw.slots.add(slot)
        token = self.storage.get_credential_runtime()["enrollment_token"]
        await self.manager._handle_keypad_intent(SimpleNamespace(context=None, data={
            "managed_id": PANEL, "payload": {
                "intent": "fingerprint_enrollment_done", "finger_id": slot,
                "enrollment_id": token,
            }}))

    async def enroll(self, user, **kwargs):
        slot = await self.start(user, **kwargs)
        await self.finish(slot)
        return slot

    async def reconcile(self):
        return await self.manager.async_reconcile_fingerprint_module_with_retry(PANEL)

    def owner_of(self, slot):
        protection = self.protection()
        user, _identity, _binding = self.storage.find_credential_identity_by_fingerprint_binding(
            PANEL, slot, module_binding_id=protection["module_binding_id"],
            module_generation=protection["generation"], owner_incarnation_id="owner_1")
        return (user or {}).get("id")

    def fingerprint(self, user, index=0):
        return self.storage.find_user_by_id(user)["fingerprints"][index]

    def identity(self, user, slot):
        return next(
            row for row in self.identities()
            if row["credential_type"] == "fingerprint" and row["user_id"] == user
            and row["bindings"][0]["template_slot"] == slot)

    def remove(self, user):
        return self.storage.remove_fingerprint_credential(user, self.fingerprint(user)["id"])

    async def share_slot(self):
        """Ana is disabled and Bob got her slot, as older versions allowed."""
        await self.reader()
        slot = await self.enroll("ana")
        self.storage.toggle_credential("ana", "fingerprint", self.fingerprint("ana")["id"], False)
        other = await self.enroll("bob")
        self.fingerprint("bob")["finger_id"] = slot
        self.identity("bob", other)["bindings"][0]["template_slot"] = slot
        self.identities()
        return slot

    async def test_stock_readers_can_enroll(self):
        for method in ("unprotected_native", "native_two_flash"):
            with self.subTest(method):
                await self.reader(method)
                first = await self.enroll("ana")
                self.storage.toggle_credential(
                    "ana", "fingerprint", self.fingerprint("ana")["id"], False)
                second = await self.enroll("bob")
                self.assertNotEqual(first, second)
                self.assertTrue(self.identity("bob", second)["enabled"])

    async def test_stock_readers_stop_at_a_safe_number_of_slots(self):
        await self.reader("unprotected_native")
        with patch.object(module, "FINGERPRINT_NATIVE_DEFAULT_CAPACITY", 1):
            await self.enroll("ana")
            with self.assertRaises(ValueError):
                await self.start("bob")
        self.assertTrue(self.fingerprint("ana")["enabled"])

    async def test_a_disabled_fingerprint_keeps_its_slot(self):
        await self.reader()
        slot = await self.enroll("ana")
        self.storage.toggle_credential("ana", "fingerprint", self.fingerprint("ana")["id"], False)
        inventory = await self.manager.async_fingerprint_slot_inventory(PANEL, **READER)
        self.assertEqual([(slot, True)], [(r["slot"], r["bound"]) for r in inventory["slots"]])
        with self.assertRaisesRegex(ValueError, "use_credential_manager"):
            await self.manager.async_delete_unbound_fingerprint_slot(PANEL, slot, **READER)
        self.assertNotEqual(slot, await self.enroll("bob"))
        self.storage.toggle_credential("ana", "fingerprint", self.fingerprint("ana")["id"], True)
        self.assertEqual("ana", self.owner_of(slot))

    async def test_no_path_enables_a_fingerprint_whose_slot_was_reused(self):
        slot = await self.share_slot()
        ana = self.identity("ana", slot)
        credential, binding = ana["credential_id"], ana["bindings"][0]["binding_id"]
        legacy = self.fingerprint("ana")["id"]
        for enable in (
            lambda: self.storage.toggle_credential("ana", "fingerprint", legacy, True),
            lambda: self.storage.update_credential_identity(credential, enabled=True),
            lambda: self.storage.set_credential_binding_enabled(binding, True),
        ):
            with self.assertRaisesRegex(ValueError, "fingerprint_slot_in_use"):
                enable()
            self.assertFalse(self.fingerprint("ana")["enabled"])
            self.assertFalse(self.identity("ana", slot)["bindings"][0]["enabled"])
            self.assertEqual("bob", self.owner_of(slot))

    async def test_a_slot_claimed_twice_identifies_nobody(self):
        slot = await self.share_slot()
        self.assertEqual("bob", self.owner_of(slot))
        ana = self.identity("ana", slot)
        ana["enabled"] = True
        ana["bindings"][0]["enabled"] = True
        self.fingerprint("ana")["enabled"] = True
        self.assertIsNone(self.owner_of(slot))

    async def test_only_a_security_reset_discards_the_module_password(self):
        for cleanup, calls, locked, kept in (
            (["delete_all", "reset_security"], ["delete_all", "reset"], False, 0),
            (["delete_all"], ["delete_all"], True, 1),
            ([], [], True, 1),
        ):
            with self.subTest(cleanup=cleanup):
                await self.reader()
                vault = self.manager._fingerprint_vault
                before = len(vault._entries)
                slot = await self.enroll("ana")
                self.hw.async_ensure_retired_fingerprint_callback = AsyncMock(return_value=True)

                async def retired(_device, service, data):
                    return await self.hw.async_call_managed_device_service(PANEL, service, data)

                self.hw.async_call_retired_fingerprint_service = retired
                device = self.storage.get_esphome_manager()["devices"].pop(PANEL)
                purged = self.storage.purge_esphome_fingerprint_reader_dependencies(
                    PANEL, owner_incarnation_id="owner_1", cleanup=cleanup)
                await self.manager.async_finalize_purged_fingerprint_reader(PANEL, purged)
                self.hw.calls.clear()
                await self.manager.async_process_fingerprint_cleanup_quarantine(
                    PANEL, reconnect=True, retired_device=device)
                self.assertEqual("delete_all" in calls,
                                 ("fingerprint_delete_all", None) in self.hw.calls)
                self.assertEqual("reset" in calls,
                                 ("fingerprint_module_control", "reset_security") in self.hw.calls)
                if not cleanup:
                    self.assertEqual([], self.hw.calls)
                    self.assertEqual({slot}, self.hw.slots)
                self.assertEqual(locked, self.hw.locked)
                self.assertEqual(before - 1 + kept, len(vault._entries))

    async def test_an_interrupted_enrollment_does_not_lock_everyone_out(self):
        for stored in (True, False):
            with self.subTest(template_stored=stored):
                await self.reader()
                ana = await self.enroll("ana")
                bob = await self.start("bob")
                if stored:
                    self.hw.slots.add(bob)
                await self.restart()
                await self.manager.async_cancel_enrollment(
                    cancelled_by="timeout", reason="enrollment_expired")
                self.assertEqual("ok", (await self.reconcile())["result"])
                self.assertEqual("ana", self.owner_of(ana))
                self.assertEqual({ana}, self.hw.slots)
                self.assertEqual([], self.protection()["pending_slots"])

    async def test_a_lost_answer_after_the_capture_recovers(self):
        await self.reader()
        ana = await self.enroll("ana")
        bob = await self.start("bob")
        with self.unanswered("verify_inventory"):
            await self.finish(bob)
        self.assertEqual("ok", (await self.reconcile())["result"])
        self.assertEqual("ana", self.owner_of(ana))
        self.assertEqual({ana}, self.hw.slots)

    async def test_other_inventory_changes_stay_suspended(self):
        for extra in ({7}, {1, 7}):
            with self.subTest(extra=extra):
                await self.reader()
                ana = await self.enroll("ana")
                await self.start("bob")
                self.hw.slots |= extra
                await self.restart()
                await self.reconcile()
                self.assertEqual("inventory_mismatch", self.protection()["state"])
                self.assertIsNone(self.owner_of(ana))

    async def test_unexpected_templates_can_be_reviewed_and_deleted(self):
        await self.reader()
        ana = await self.enroll("ana")
        self.hw.slots |= {5, 6}
        await self.reconcile()
        self.assertIsNone(self.owner_of(ana))
        inventory = await self.manager.async_fingerprint_slot_inventory(PANEL, **READER)
        self.assertFalse(inventory["inventory_matches"])
        self.assertEqual({ana: True, 5: False, 6: False},
                         {row["slot"]: row["bound"] for row in inventory["slots"]})
        await self.manager.async_delete_unbound_fingerprint_slot(PANEL, 5, **READER)
        # One stranger is left, so nobody has access yet.
        self.assertIsNone(self.owner_of(ana))
        await self.manager.async_delete_unbound_fingerprint_slot(PANEL, 6, **READER)
        self.assertEqual("protected_verified", self.protection()["state"])
        self.assertEqual("ana", self.owner_of(ana))

    async def test_a_forgotten_reader_works_again_after_registration(self):
        for templates_changed in (False, True):
            with self.subTest(templates_changed=templates_changed):
                await self.reader()
                await self.enroll("ana")
                view, request = self.forget_request()
                self.assertEqual("ok", (await view._post_locked(request))["result"])
                self.assertIsNone(self.storage.find_credential_reader("reader_1"))
                if templates_changed:
                    self.hw.slots |= {8}
                await self.restart()
                reader = await self.manager.async_register_managed_esphome_reader(
                    PANEL, persist=False)
                self.assertNotEqual(
                    "protected_verified", reader["fingerprint_module_protection"]["state"])
                result = await self.reconcile()
                self.assertTrue(self.hw.locked)
                self.assertEqual(
                    "inventory_mismatch" if templates_changed else "protected_verified",
                    self.protection()["state"], result)
                if not templates_changed:
                    await self.manager.async_verify_fingerprint_module(PANEL)

    async def test_a_reader_is_not_forgotten_when_its_password_cannot_be_kept(self):
        await self.reader()
        view, request = self.forget_request()
        with patch.object(self.manager._fingerprint_vault._vault_store, "async_save",
                          AsyncMock(side_effect=OSError("disk full"))):
            self.assertEqual(
                (503, "fingerprint_vault_unavailable"), await view._post_locked(request))
        self.assertIsNotNone(self.storage.find_credential_reader("reader_1"))

    def forget_request(self):
        self.storage.remove_credential_reader("reader_1")
        request = Request({"action": "forget", **READER, "managed_device_id": PANEL})
        request.app = {"hass": self.hass}
        return self.readers_view(), request

    def readers_view(self):
        async def save(*_args):
            return None

        namespace = {
            "HomeAssistantView": object, "DOMAIN": "home_alarm", "copy": copy,
            "_require_admin_session": lambda _request: None,
            "_get_storage": lambda _hass: self.storage,
            "_get_credential_manager": lambda _hass: self.manager,
            "_get_mqtt_manager": lambda _hass: None,
            "_request_json_object": lambda request: request.json(),
            "_error": lambda message, status: (status, message),
            "_no_cache_json": lambda payload: payload,
            "_credential_identity_public_payload": lambda *_args: {},
            "_save_specialized_mutation": save,
            "defer_post_commit": lambda *_args, **_kwargs: None,
            "FingerprintVaultError": vault_module.FingerprintVaultError,
            "hmac": hmac,
            "restore_configuration_snapshot": importlib.import_module(
                f"{storage_module.__package__}.config_lock").restore_configuration_snapshot,
        }
        definitions("api.py", {
            "AlarmCredentialReadersView", "_credential_reader_identity_error"}, namespace)
        return namespace["AlarmCredentialReadersView"]()

    async def test_a_failed_vault_write_stops_before_the_module_is_locked(self):
        # The class behind it is Home Assistant's own store, which only logs a
        # refused write.
        backend = vault_module.Store.__mro__[-2]

        async def save(instance, data):
            try:
                await instance._async_write_data(data)
            except RuntimeError:
                pass

        for broken in ("_key_store", "_vault_store"):
            with self.subTest(broken):
                await self.reader(provision=False)
                manager = self.manager = module.CredentialManager(self.hass, self.storage)
                self.hw.credential_manager = manager
                vault = manager._fingerprint_vault
                refused = getattr(vault, broken)

                async def write(instance, _data):
                    if instance is refused:
                        raise RuntimeError("disk full")

                with (
                    patch.object(backend, "async_load", AsyncMock(return_value=None)),
                    patch.object(backend, "async_save", save),
                    patch.object(backend, "_async_write_data", write, create=True),
                    self.assertRaises(OSError),
                ):
                    await vault.async_load()
                    await manager.async_provision_fingerprint_module(PANEL)
                self.assertFalse(self.hw.locked)

    async def test_new_enrollments_keep_existing_templates(self):
        await self.reader()
        await self.enroll("ana")
        self.hw.slots.add(9)
        await self.reconcile()
        await self.manager.async_disable_fingerprint_module_protection(PANEL)
        await self.manager.async_provision_fingerprint_module(PANEL, replacement=True)
        preflight = await self.manager.async_fingerprint_enrollment_preflight(PANEL, **READER)
        self.assertIn(9, preflight["unbound_slots"])
        self.assertEqual("fresh", preflight["default_template_policy"])
        self.assertFalse(preflight["template_policy_required"])
        before = set(self.hw.slots)
        slot = await self.enroll("bob")
        self.assertNotIn(slot, before)
        self.assertEqual(before | {slot}, self.hw.slots)

    async def test_an_erase_that_stops_halfway_withdraws_only_the_erased_finger(self):
        await self.reader()
        first, second = await self.enroll("ana"), await self.enroll("bob")
        stray = await self.enroll("bob")
        self.storage.remove_fingerprint_credential("bob", self.fingerprint("bob", 1)["id"])
        call = self.hw.async_call_managed_device_service

        async def flaky(device, service, data):
            if service == "fingerprint_delete" and int(data["finger_id"]) == second:
                return False
            return await call(device, service, data)

        with patch.object(self.hw, "async_call_managed_device_service", flaky):
            with self.assertRaisesRegex(ValueError, "fingerprint_template_erase_failed"):
                await self.start("ana", template_policy="erase")
        self.assertEqual({second, stray}, self.hw.slots)
        self.assertEqual("retired", self.identity("ana", first)["bindings"][0]["status"])
        self.assertFalse(self.fingerprint("ana")["enabled"])
        self.assertIsNone(self.owner_of(first))
        with self.assertRaises(ValueError):
            self.storage.toggle_credential(
                "ana", "fingerprint", self.fingerprint("ana")["id"], True)
        self.assertNotEqual("retired", self.identity("bob", second)["bindings"][0]["status"])

    async def test_an_offline_deletion_waits_for_the_reader(self):
        for method in ("enhanced_github", "unprotected_native"):
            with self.subTest(method):
                await self.reader(method)
                ana, bob = await self.enroll("ana"), await self.enroll("bob")
                removed = self.remove("bob")
                self.hw.offline = True
                result = await self.manager.async_remove_fingerprint_credential(removed)
                self.assertTrue(result["queued"])
                self.assertFalse(result["removed"])
                await self.restart()
                self.hw.offline = False
                self.manager.schedule_pending_fingerprint_slots(PANEL)
                await self.manager._fingerprint_reverify_tasks[PANEL]
                self.assertEqual({ana}, self.hw.slots)
                self.assertEqual([], self.protection()["pending_slots"])
                self.assertNotIn(bob, self.hw.slots)

    async def test_a_waiting_deletion_spares_a_slot_that_has_an_owner(self):
        await self.reader("unprotected_native")
        slot = await self.enroll("ana")
        self.manager._set_fingerprint_slot_pending(PANEL, slot, True)
        self.manager.schedule_pending_fingerprint_slots(PANEL)
        await self.manager._fingerprint_reverify_tasks[PANEL]
        self.assertEqual({slot}, self.hw.slots)
        self.assertEqual([], self.protection()["pending_slots"])

    async def test_setup_can_start_over_after_a_failed_first_attempt(self):
        await self.reader(provision=False)
        with self.unanswered("verify_inventory", "provision", "recover"):
            with self.assertRaises(ValueError):
                await self.manager.async_provision_fingerprint_module(PANEL)
        self.assertEqual("setup_new", (await self.reconcile())["recommended_action"])
        await self.manager.async_provision_fingerprint_module(PANEL, setup_new=True)
        self.assertEqual("protected_verified", self.protection()["state"])
        self.assertTrue(self.hw.locked)

    async def test_a_replacement_interrupted_by_a_restart_finishes(self):
        await self.reader()
        slot = await self.enroll("ana")
        # A new factory module takes the place of the old one, but the answer
        # to the final check is lost.
        self.hw.password, self.hw.address = FACTORY
        self.hw.slots = set()
        call = self.hw.async_call_managed_device_service

        async def interrupted(device, service, data):
            if data.get("stage") == "password_verified":
                await call(device, service, data)
                raise asyncio.CancelledError
            return await call(device, service, data)

        with patch.object(self.hw, "async_call_managed_device_service", interrupted):
            with self.assertRaises(asyncio.CancelledError):
                await self.manager.async_provision_fingerprint_module(PANEL, replacement=True)
        await self.restart()
        self.assertEqual("ok", (await self.reconcile())["result"])
        self.assertEqual("protected_verified", self.protection()["state"])
        self.assertIsNone(self.owner_of(slot))


class RebuiltRegistryRowTests(unittest.IsolatedAsyncioTestCase):
    build = reader_policy.ReaderPolicyTests.build
    end_session = reader_policy.ReaderPolicyTests.end_session
    identities = reader_policy.ReaderPolicyTests.identities

    async def test_an_edit_with_allowed_readers_is_saved(self):
        self.build()
        credential = self.identities()[0]["credential_id"]
        self.storage.update_credential_identity(
            credential, label="Keys", enabled=False, allowed_reader_ids=["reader_1"])
        stored = self.storage.get_credential_identity_by_id(credential)
        self.assertEqual(("Keys", False, ["reader_1"]),
                         (stored["label"], stored["enabled"], stored["allowed_reader_ids"]))

    async def test_a_removed_reader_does_not_undo_another_suspension(self):
        self.build()
        reader = copy.deepcopy(self.storage.find_credential_reader("reader_1"))
        devices = self.storage.get_esphome_manager()["devices"]
        devices["panel_2"] = {**devices.pop(PANEL), "managed_id": "panel_2", "enabled": False}
        self.storage.upsert_credential_reader({
            **reader, "reader_id": "reader_2",
            "source_binding": {**reader["source_binding"], "device_id": "panel_2"},
        })
        result = self.storage.reconcile_credential_reader_source_owners()
        self.assertEqual((["reader_1"], ["reader_2"]),
                         (result["retired_reader_ids"], result["suspended_reader_ids"]))
        suspended = self.storage.find_credential_reader("reader_2")
        self.assertEqual((False, "unavailable"),
                         (suspended["enabled"], suspended["lifecycle_state"]))


if __name__ == "__main__":
    unittest.main()
